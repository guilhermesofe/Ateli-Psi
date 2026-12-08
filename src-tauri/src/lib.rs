use base64::{engine::general_purpose::STANDARD, Engine};
use std::io::Read;
use std::path::PathBuf;
use tauri::{AppHandle, Manager, WebviewUrl, WebviewWindowBuilder};

/// Remove caracteres proibidos em nomes de arquivo do Windows.
fn limpa(s: &str) -> String {
    let t: String = s
        .chars()
        .map(|c| if "<>:\"/\\|?*".contains(c) || c.is_control() { '-' } else { c })
        .collect();
    let t = t.trim().trim_end_matches('.').to_string();
    if t.is_empty() { "arquivo".into() } else { t }
}

/// Pasta base: Documentos\Ateliê Psi
fn pasta_base(app: &AppHandle) -> Result<PathBuf, String> {
    Ok(app.path().document_dir().map_err(|e| e.to_string())?.join("Ateliê Psi"))
}

#[tauri::command]
fn salvar_arquivo(app: AppHandle, pasta: String, nome: String, base64: String) -> Result<String, String> {
    let dir = pasta_base(&app)?.join(limpa(&pasta));
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let bytes = STANDARD.decode(base64.as_bytes()).map_err(|e| e.to_string())?;
    let caminho = dir.join(limpa(&nome));
    std::fs::write(&caminho, bytes).map_err(|e| e.to_string())?;
    Ok(caminho.to_string_lossy().to_string())
}

#[tauri::command]
fn abrir_pasta(app: AppHandle) -> Result<(), String> {
    let dir = pasta_base(&app)?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let programa = if cfg!(target_os = "windows") { "explorer" } else if cfg!(target_os = "macos") { "open" } else { "xdg-open" };
    std::process::Command::new(programa).arg(&dir).spawn().map_err(|e| e.to_string())?;
    Ok(())
}

/// Abre (ou reaproveita) uma janela interna com um site: Gemini, Instagram, Arts & Culture...
#[tauri::command]
async fn abrir_janela(app: AppHandle, rotulo: String, url: String, titulo: String) -> Result<(), String> {
    if !url.starts_with("https://") {
        return Err("endereço inválido".into());
    }
    let destino: tauri::Url = url.parse().map_err(|e| format!("{e}"))?;
    if let Some(janela) = app.get_webview_window(&rotulo) {
        let _ = janela.navigate(destino);
        let _ = janela.unminimize();
        let _ = janela.show();
        let _ = janela.set_focus();
        return Ok(());
    }
    WebviewWindowBuilder::new(&app, &rotulo, WebviewUrl::External(destino))
        .title(titulo)
        .inner_size(1240.0, 880.0)
        .build()
        .map_err(|e| e.to_string())?;
    Ok(())
}

/// Baixa uma imagem de um acervo aberto (Wikimedia, museus) sem esbarrar em CORS.
#[tauri::command]
async fn baixar_url(url: String) -> Result<String, String> {
    if !url.starts_with("https://") {
        return Err("endereço inválido".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let resp = ureq::get(&url)
            .set("User-Agent", "AtelierPsi/1.0 (aplicativo desktop educativo)")
            .call()
            .map_err(|e| e.to_string())?;
        let mut bytes = Vec::new();
        resp.into_reader()
            .take(60_000_000)
            .read_to_end(&mut bytes)
            .map_err(|e| e.to_string())?;
        Ok::<String, String>(STANDARD.encode(bytes))
    })
    .await
    .map_err(|e| e.to_string())?
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![salvar_arquivo, abrir_pasta, abrir_janela, baixar_url])
        .run(tauri::generate_context!())
        .expect("erro ao iniciar o Ateliê Psi");
}
