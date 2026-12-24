package network.awai.memo

import android.app.Activity
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.ServiceConnection
import android.content.pm.PackageManager
import android.os.IBinder
import android.os.ParcelFileDescriptor
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import androidx.activity.result.ActivityResult
import app.tauri.annotation.ActivityCallback
import app.tauri.annotation.Command
import app.tauri.annotation.TauriPlugin
import app.tauri.plugin.Invoke
import app.tauri.plugin.JSObject
import app.tauri.plugin.Plugin
import java.io.File
import java.io.FileOutputStream
import java.security.KeyStore
import java.util.concurrent.CountDownLatch
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec
import network.awai.drive.host.IDriveHost

/**
 * What memo-storage needs from Android (AWAI-4117): the way to the storage host of Awai Drive, a
 * sealed place for the recovery key, and the system's file picker for backups. Only the native part
 * of this app calls it; the screen cannot.
 */
@TauriPlugin
class MemoStoragePlugin(private val owner: Activity) : Plugin(owner) {
    private companion object {
        const val DRIVE = "network.awai.hozon"
        const val ACTION = "network.awai.drive.action.HOST"
        const val PERMISSION = "network.awai.drive.permission.HOST_IPC"
        const val ALIAS = "awai.memo.recovery-key.v1"
        const val MAX_BLOCK = 262_144
        const val MAX_BACKUP = 64L * 1024 * 1024
        const val BIND_SECONDS = 10L
    }

    /** One request at a time and never on the main thread, which has to deliver the connection. */
    private val worker = Executors.newSingleThreadExecutor()
    private val pipes = Executors.newCachedThreadPool()
    private val keyFile get() = File(owner.noBackupFilesDir, "recovery-key.v1")

    private class Connection : ServiceConnection {
        val ready = CountDownLatch(1)
        @Volatile var host: IDriveHost? = null
        override fun onServiceConnected(name: ComponentName, service: IBinder) { host = IDriveHost.Stub.asInterface(service); ready.countDown() }
        override fun onServiceDisconnected(name: ComponentName) { host = null }
        override fun onBindingDied(name: ComponentName) { host = null; ready.countDown() }
        override fun onNullBinding(name: ComponentName) { ready.countDown() }
    }
    private var connection: Connection? = null

    private fun work(invoke: Invoke, code: String, body: () -> JSObject) = worker.execute {
        try {
            invoke.resolve(body())
        } catch (e: Exception) {
            invoke.reject(code)
        }
    }
    private fun encode(bytes: ByteArray) = Base64.encodeToString(bytes, Base64.NO_WRAP)

    // ---- Awai Drive ----

    /** The service exists, this app may use it, and it was signed with the same key as this app. */
    private fun installed(): Boolean {
        val pm = owner.packageManager
        return pm.resolveService(Intent(ACTION).setPackage(DRIVE), 0) != null &&
            owner.checkSelfPermission(PERMISSION) == PackageManager.PERMISSION_GRANTED &&
            pm.checkSignatures(owner.packageName, DRIVE) == PackageManager.SIGNATURE_MATCH
    }
    private fun release() {
        connection?.let { try { owner.unbindService(it) } catch (e: IllegalArgumentException) { /* was never bound */ } }
        connection = null
    }
    private fun host(): IDriveHost {
        connection?.host?.let { return it }
        release()
        val next = Connection()
        connection = next
        check(owner.bindService(Intent(ACTION).setPackage(DRIVE), next, Context.BIND_AUTO_CREATE))
        next.ready.await(BIND_SECONDS, TimeUnit.SECONDS)
        return checkNotNull(next.host)
    }

    @Command
    fun storageInstalled(invoke: Invoke) = work(invoke, "unavailable") { JSObject().put("installed", installed()).put("directory", owner.noBackupFilesDir.path) }

    @Command
    fun storageCall(invoke: Invoke) = work(invoke, "unavailable") {
        val args = invoke.getArgs()
        val block = Base64.decode(args.getString("bytes"), Base64.NO_WRAP)
        val host = host()
        var pipe: Array<ParcelFileDescriptor>? = null
        if (block.isNotEmpty()) {
            pipe = ParcelFileDescriptor.createPipe()
            val to = pipe[1]
            // The host closes its end early when it refuses a block.
            pipes.execute { try { ParcelFileDescriptor.AutoCloseOutputStream(to).use { it.write(block) } } catch (e: java.io.IOException) { } }
        }
        val answer = try { host.call(args.getString("request"), pipe?.get(0)) } finally { pipe?.get(0)?.close() }
        answer.classLoader = ParcelFileDescriptor::class.java.classLoader
        val length = answer.getInt("length", 0)
        @Suppress("DEPRECATION") val from = answer.getParcelable<ParcelFileDescriptor>("bytes")
        val bytes = if (from == null) ByteArray(0) else ParcelFileDescriptor.AutoCloseInputStream(from).use { it.readBytes() }
        check(bytes.size == length && length <= MAX_BLOCK)
        JSObject().put("answer", checkNotNull(answer.getString("answer"))).put("bytes", encode(bytes))
    }

    // ---- the recovery key ----

    private fun sealingKey(create: Boolean): SecretKey {
        val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (store.getKey(ALIAS, null) as SecretKey?)?.let { return it }
        check(create)
        return KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore").apply {
            init(KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                .setKeySize(256).setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build())
        }.generateKey()
    }

    @Command
    fun keyLoad(invoke: Invoke) = work(invoke, "key-unreadable") {
        val out = JSObject()
        if (keyFile.exists()) {
            val sealed = keyFile.readBytes()
            val cipher = Cipher.getInstance("AES/GCM/NoPadding")
            cipher.init(Cipher.DECRYPT_MODE, sealingKey(false), GCMParameterSpec(128, sealed, 0, 12))
            cipher.updateAAD(ALIAS.toByteArray())
            out.put("key", encode(cipher.doFinal(sealed, 12, sealed.size - 12)))
        }
        out
    }

    @Command
    fun keyKeep(invoke: Invoke) = work(invoke, "unavailable") {
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, sealingKey(true))
        cipher.updateAAD(ALIAS.toByteArray())
        val sealed = cipher.iv + cipher.doFinal(Base64.decode(invoke.getArgs().getString("key"), Base64.NO_WRAP))
        val pending = File(keyFile.path + ".pending")
        FileOutputStream(pending).use { it.write(sealed); it.fd.sync() }
        check(pending.renameTo(keyFile))
        val dir = android.system.Os.open(owner.noBackupFilesDir.path, android.system.OsConstants.O_RDONLY, 0)
        try { android.system.Os.fsync(dir) } finally { android.system.Os.close(dir) }
        JSObject()
    }

    // ---- backup files ----

    private fun passing() = File(owner.cacheDir, "memo-backup")

    /** The native part has put the encrypted backup at the path that backupPath returned. */
    @Command
    fun backupPath(invoke: Invoke) = invoke.resolve(JSObject().put("path", passing().path))

    @Command
    fun backupSave(invoke: Invoke) = startActivityForResult(invoke, Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
        .setType("application/octet-stream").putExtra(Intent.EXTRA_TITLE, invoke.getArgs().getString("name")), "backupPlaceChosen")

    @ActivityCallback
    fun backupPlaceChosen(invoke: Invoke, result: ActivityResult) {
        val uri = result.data?.data
        if (result.resultCode != Activity.RESULT_OK || uri == null) { passing().delete(); return invoke.reject("cancelled") }
        work(invoke, "backup-not-written") {
            try {
                checkNotNull(owner.contentResolver.openFileDescriptor(uri, "wt")).use { fd ->
                    FileOutputStream(fd.fileDescriptor).use { out -> passing().inputStream().use { it.copyTo(out) }; out.fd.sync() }
                }
                // What was written is read back, so that "saved" is true.
                check(checkNotNull(owner.contentResolver.openInputStream(uri)).use { it.readBytes() }.contentEquals(passing().readBytes()))
            } finally { passing().delete() }
            JSObject()
        }
    }

    @Command
    fun backupChoose(invoke: Invoke) = startActivityForResult(invoke, Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), "backupChosen")

    @ActivityCallback
    fun backupChosen(invoke: Invoke, result: ActivityResult) {
        val uri = result.data?.data
        if (result.resultCode != Activity.RESULT_OK || uri == null) return invoke.reject("cancelled")
        work(invoke, "backup-not-read") {
            checkNotNull(owner.contentResolver.openInputStream(uri)).use { from ->
                passing().outputStream().use { to ->
                    val buffer = ByteArray(65_536)
                    var total = 0L
                    while (true) {
                        val n = from.read(buffer)
                        if (n < 0) break
                        total += n
                        check(total <= MAX_BACKUP)
                        to.write(buffer, 0, n)
                    }
                }
            }
            JSObject().put("path", passing().path)
        }
    }

    override fun onDestroy(activity: androidx.appcompat.app.AppCompatActivity) {
        worker.execute { release() }
        super.onDestroy(activity)
    }
}
