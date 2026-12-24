mod awai_apps;
mod storage;
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .runtime(tauri_runtime_wry::Wry::default())
        .plugin(tauri::plugin::Builder::<tauri::DynRuntime, ()>::new("awai-shell").setup(|_app, _api| {
            #[cfg(target_os = "android")]
            {
                use tauri::Manager;
                let apps = _api.register_android_plugin("network.awai.shell", "AwaiAppsPlugin")?;
                _app.manage(awai_apps::AwaiApps(apps));
            }
            Ok(())
        }).build())
        .plugin(tauri::plugin::Builder::<tauri::DynRuntime, ()>::new("memo-storage").setup(|_app, _api| {
            use tauri::Manager;
            _app.manage(storage::Storage::new(storage::Android {
                #[cfg(target_os = "android")]
                plugin: std::sync::Arc::new(_api.register_android_plugin("network.awai.memo", "MemoStoragePlugin")?),
            }));
            Ok(())
        }).build())
        .invoke_handler(tauri::generate_handler![awai_apps::awai_open_object, awai_apps::awai_pick_person, awai_apps::awai_incoming_object, storage::awai_journal_read, storage::awai_journal_write, storage::memo_storage_status, storage::memo_recovery_key, storage::memo_unlock, storage::memo_accept_stored, storage::memo_start_without_key, storage::memo_backup, storage::memo_choose_backup, storage::memo_restore])
        .run(tauri::generate_context!())
        .expect("Memo initialization failed");
}
