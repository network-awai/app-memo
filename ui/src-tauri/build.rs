fn main() {
    // Android 15+ devices may use 16 KB memory pages: align the native library's LOAD segments.
    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("android") {
        println!("cargo:rustc-link-arg=-Wl,-z,max-page-size=16384");
    }
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&["awai_open_object", "awai_pick_person", "awai_incoming_object", "awai_journal_read", "awai_journal_write", "memo_storage_status", "memo_recovery_key", "memo_unlock", "memo_accept_stored", "memo_start_without_key", "memo_backup", "memo_choose_backup", "memo_restore"]),
    )).expect("Memo build");
}
