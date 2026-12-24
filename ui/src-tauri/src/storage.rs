// Memo's journal and its recovery (AWAI-4117). On Android the notes are kept by Awai Drive when it is
// installed; everywhere else, and without it, they stay in this app's own file.
use base64::{engine::general_purpose::STANDARD, Engine};
use awai_app_store::{Error, KeyBox, Link, RecoveryKey, Transport};
use memo_storage::Notes;
use std::sync::{Mutex, PoisonError};

#[derive(Clone)]
pub struct Android {
    #[cfg(target_os = "android")]
    pub plugin: std::sync::Arc<tauri::plugin::PluginHandle<tauri::DynRuntime>>,
}
type Json = serde_json::Value;
impl Android {
    #[cfg(target_os = "android")]
    fn run(&self, command: &str, payload: Json) -> Result<Json, String> {
        let codes = ["key-unreadable", "cancelled", "backup-not-written", "backup-not-read"];
        self.plugin.run_mobile_plugin(command, payload).map_err(|e| {
            let e = e.to_string();
            codes.iter().find(|c| e.contains(**c)).unwrap_or(&"unavailable").to_string()
        })
    }
    #[cfg(not(target_os = "android"))]
    fn run(&self, command: &str, _payload: Json) -> Result<Json, String> {
        match command {
            "storageInstalled" => Ok(serde_json::json!({ "installed": false })),
            "keyLoad" => Ok(serde_json::json!({})),
            _ => Err("unavailable".into()),
        }
    }
}
fn encode(bytes: &[u8]) -> String {
    STANDARD.encode(bytes)
}
fn decode(text: &Json) -> Option<Vec<u8>> {
    STANDARD.decode(text.as_str()?).ok()
}
impl Transport for Android {
    fn call(&mut self, request: &str, bytes: &[u8]) -> Result<(String, Vec<u8>), String> {
        let r = self.run("storageCall", serde_json::json!({ "request": request, "bytes": encode(bytes) }))?;
        let out = decode(&r["bytes"]).ok_or("the answer is not readable")?;
        Ok((r["answer"].as_str().ok_or("the answer is not readable")?.to_owned(), out))
    }
}
impl Link for Android {
    fn installed(&mut self) -> bool {
        self.run("storageInstalled", serde_json::json!({})).is_ok_and(|r| r["installed"] == true)
    }
}
impl KeyBox for Android {
    fn load(&mut self) -> Result<Option<RecoveryKey>, Error> {
        let unreadable = |detail: &str| Error { code: "key-unreadable", detail: detail.into() };
        let r = self.run("keyLoad", serde_json::json!({})).map_err(|e| unreadable(&e))?;
        if r["key"].is_null() {
            return Ok(None);
        }
        RecoveryKey::from_bytes(&decode(&r["key"]).ok_or_else(|| unreadable("not base64"))?).map(Some)
    }
    fn keep(&mut self, key: &RecoveryKey) -> Result<(), Error> {
        self.run("keyKeep", serde_json::json!({ "key": encode(key.as_bytes()) })).map(drop).map_err(|detail| Error { code: "unavailable", detail })
    }
}

pub struct Storage {
    android: Android,
    notes: Mutex<Option<Notes<Android, Android>>>,
}
impl Storage {
    pub fn new(android: Android) -> Self {
        Storage { android, notes: Mutex::new(None) }
    }
    fn with<T>(&self, app: &tauri::AppHandle, f: impl FnOnce(&mut Notes<Android, Android>) -> Result<T, String>) -> Result<T, String> {
        use tauri::Manager;
        let mut notes = self.notes.lock().unwrap_or_else(PoisonError::into_inner);
        if notes.is_none() {
            let data = app.path().app_data_dir().map_err(|_| "journal-io-failed")?;
            // What this device has seen must not travel to another one, so it lies where no backup goes.
            let private = self.android.run("storageInstalled", serde_json::json!({})).ok().and_then(|r| r["directory"].as_str().map(std::path::PathBuf::from));
            let seen = private.unwrap_or_else(|| data.clone()).join("storage-seen.v1.json");
            *notes = Some(Notes::new(data.join("journal"), &seen, self.android.clone(), self.android.clone()));
        }
        f(notes.as_mut().ok_or("journal-io-failed")?)
    }
}
/// The calls wait for the storage, so they run away from the threads that serve the screen.
async fn wait<T: Send + 'static>(app: tauri::AppHandle, f: impl FnOnce(&Storage, &tauri::AppHandle) -> Result<T, String> + Send + 'static) -> Result<T, String> {
    use tauri::Manager;
    tauri::async_runtime::spawn_blocking(move || f(&app.state::<Storage>(), &app)).await.map_err(|_| "journal-io-failed".to_string())?
}

#[tauri::command]
pub async fn awai_journal_read(app: tauri::AppHandle) -> Result<Option<String>, String> {
    wait(app, |s, app| s.with(app, |n| n.read())).await
}
/// Returns only after the journal is on disk (AWAI-4391).
#[tauri::command]
pub async fn awai_journal_write(app: tauri::AppHandle, journal: String) -> Result<(), String> {
    wait(app, move |s, app| s.with(app, |n| n.write(&journal))).await
}
#[tauri::command]
pub async fn memo_storage_status(app: tauri::AppHandle) -> Result<Json, String> {
    wait(app, |s, app| s.with(app, |n| {
        let status = n.status();
        Ok(serde_json::json!({ "installed": status.installed, "inStorage": status.in_storage, "compared": status.compared, "used": status.usage.map(|u| u.0), "quota": status.usage.map(|u| u.1) }))
    })).await
}
#[tauri::command]
pub async fn memo_recovery_key(app: tauri::AppHandle) -> Result<Option<String>, String> {
    wait(app, |s, app| s.with(app, |n| n.key_text())).await
}
#[tauri::command]
pub async fn memo_unlock(app: tauri::AppHandle, key: String) -> Result<(), String> {
    wait(app, move |s, app| s.with(app, |n| n.unlock(&key))).await
}
#[tauri::command]
pub async fn memo_accept_stored(app: tauri::AppHandle) -> Result<(), String> {
    wait(app, |s, app| s.with(app, |n| n.accept_stored())).await
}
#[tauri::command]
pub async fn memo_start_without_key(app: tauri::AppHandle) -> Result<(), String> {
    wait(app, |s, app| s.with(app, |n| n.start_without_key())).await
}
/// Writes the encrypted backup to the place that the person chooses in the system's picker.
#[tauri::command]
pub async fn memo_backup(app: tauri::AppHandle) -> Result<(), String> {
    wait(app, |s, app| {
        let backup = s.with(app, |n| n.backup())?;
        let path = s.android.run("backupPath", serde_json::json!({}))?;
        std::fs::write(path["path"].as_str().ok_or("backup-not-written")?, backup).map_err(|_| "backup-not-written")?;
        s.android.run("backupSave", serde_json::json!({ "name": "memo.awai-backup" })).map(drop)
    }).await
}
#[tauri::command]
pub async fn memo_choose_backup(app: tauri::AppHandle) -> Result<(), String> {
    wait(app, |s, app| {
        let path = s.android.run("backupChoose", serde_json::json!({}))?;
        let path = path["path"].as_str().ok_or("backup-not-read")?;
        let file = std::fs::read(path).map_err(|_| "backup-not-read")?;
        let _ = std::fs::remove_file(path);
        s.with(app, |n| { n.choose_backup(file); Ok(()) })
    }).await
}
#[tauri::command]
pub async fn memo_restore(app: tauri::AppHandle, key: String, accept_older: bool) -> Result<(), String> {
    wait(app, move |s, app| s.with(app, |n| n.restore(&key, accept_older))).await
}
