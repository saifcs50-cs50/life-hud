pub fn run() {
    tauri::Builder::default()
        // Dialog and fs are only for "export my data": web views can't download files.
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .run(tauri::generate_context!())
        .expect("failed to start the app");
}
