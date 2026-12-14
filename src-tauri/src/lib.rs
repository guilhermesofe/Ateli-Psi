mod bib;
use base64::{engine::general_purpose::STANDARD, Engine};
use std::io::Read;
use std::path::PathBuf;
use std::time::SystemTime;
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

/// Biblioteca: procura em Documentos e no OneDrive (Documentos/Documents), com subpastas.
/// A pasta ATIVA (onde se copia, grava o OCR e que o botão abre) é a que tem mais livros; sem livros, a de Documentos.
const EXT_LIVRO: [&str; 7] = ["pdf", "epub", "mobi", "azw3", "azw", "prc", "txt"];
fn raizes_biblioteca(app: &AppHandle) -> Vec<PathBuf> {
    let mut c: Vec<PathBuf> = Vec::new();
    if let Ok(d) = app.path().document_dir() { c.push(d.join("Ateliê Psi").join("Biblioteca")); }
    let mut od: Vec<PathBuf> = Vec::new();
    for v in ["OneDrive", "OneDriveConsumer", "OneDriveCommercial"] { if let Ok(p) = std::env::var(v) { od.push(PathBuf::from(p)); } }
    if let Ok(h) = app.path().home_dir() { od.push(h.join("OneDrive")); }
    for o in od { for doc in ["Documentos", "Documents"] { c.push(o.join(doc).join("Ateliê Psi").join("Biblioteca")); } }
    let mut vistos = std::collections::HashSet::new(); let mut out = Vec::new();
    for p in c { let k = std::fs::canonicalize(&p).unwrap_or(p.clone()).to_string_lossy().to_lowercase(); if vistos.insert(k) && (out.is_empty() || p.is_dir()) { out.push(p); } }
    out
}
fn conta_livros(dir: &PathBuf) -> usize { let mut v = Vec::new(); varre(dir, dir, &mut v, 0); v.len() }
fn varre(raiz: &PathBuf, dir: &PathBuf, v: &mut Vec<(String, u64, u64)>, nivel: u32) {
    if nivel > 6 { return; }
    let Ok(rd) = std::fs::read_dir(dir) else { return };
    for e in rd.flatten() {
        let nome = e.file_name().to_string_lossy().to_string();
        let Ok(m) = e.metadata() else { continue };
        if m.is_dir() { if !nome.starts_with('_') && !nome.starts_with('.') { varre(raiz, &e.path(), v, nivel + 1); } continue; }
        let ext = nome.rsplit('.').next().unwrap_or("").to_lowercase();
        if !EXT_LIVRO.contains(&ext.as_str()) || !m.is_file() { continue; }
        let rel = e.path().strip_prefix(raiz).map(|p| p.to_string_lossy().replace('\\', "/")).unwrap_or(nome);
        let modificado = m.modified().ok().and_then(|t| t.duration_since(SystemTime::UNIX_EPOCH).ok()).map(|d| d.as_secs()).unwrap_or(0);
        v.push((rel, m.len(), modificado));
    }
}
fn pasta_biblioteca(app: &AppHandle) -> Result<PathBuf, String> {
    let r = raizes_biblioteca(app);
    let ativa = r.iter().filter(|p| p.is_dir()).max_by_key(|p| conta_livros(p)).filter(|p| conta_livros(p) > 0).cloned()
        .or_else(|| r.first().cloned()).ok_or("sem pasta Documentos")?;
    std::fs::create_dir_all(&ativa).map_err(|e| e.to_string())?;
    Ok(ativa)
}
fn caminho_seguro(raiz: &PathBuf, rel: &str) -> Result<PathBuf, String> {
    if rel.contains("..") || rel.starts_with('/') || rel.starts_with('\\') || rel.contains(':') { return Err("nome inválido".into()); }
    let mut p = raiz.clone(); for parte in rel.split(['/', '\\']) { if !parte.is_empty() { p.push(parte); } } Ok(p)
}

#[derive(serde::Serialize)]
struct ArquivoLivro { nome: String, tamanho: u64, modificado: u64, raiz: usize, pasta: String }

#[tauri::command]
fn listar_biblioteca(app: AppHandle) -> Result<Vec<ArquivoLivro>, String> {
    let _ = pasta_biblioteca(&app)?;
    let mut out = Vec::new();
    for (i, r) in raizes_biblioteca(&app).iter().enumerate() {
        if !r.is_dir() { continue; }
        let mut v = Vec::new(); varre(r, r, &mut v, 0);
        for (nome, tamanho, modificado) in v { out.push(ArquivoLivro { nome, tamanho, modificado, raiz: i, pasta: r.to_string_lossy().to_string() }); }
    }
    out.sort_by(|a, b| a.nome.cmp(&b.nome));
    Ok(out)
}

#[tauri::command]
fn ler_biblioteca(app: AppHandle, nome: String, raiz: Option<usize>) -> Result<String, String> {
    let rs = raizes_biblioteca(&app);
    let ordem: Vec<&PathBuf> = match raiz { Some(i) if i < rs.len() => vec![&rs[i]], _ => rs.iter().collect() };
    for r in ordem { let p = caminho_seguro(r, &nome)?; if p.is_file() { return Ok(STANDARD.encode(std::fs::read(p).map_err(|e| e.to_string())?)); } }
    Err("arquivo não encontrado na Biblioteca".into())
}

#[tauri::command]
fn pasta_biblioteca_ativa(app: AppHandle) -> Result<String, String> { Ok(pasta_biblioteca(&app)?.to_string_lossy().to_string()) }

/// Livro importado de fora (ex.: Downloads) vai para a pasta Biblioteca ativa; devolve o nome usado.
#[tauri::command]
fn copiar_para_biblioteca(app: AppHandle, nome: String, base64: String) -> Result<String, String> {
    let dir = pasta_biblioteca(&app)?; let bytes = STANDARD.decode(base64.as_bytes()).map_err(|e| e.to_string())?;
    let limpo = limpa(&nome); let mut alvo = dir.join(&limpo);
    if alvo.is_file() && std::fs::metadata(&alvo).map(|m| m.len()).unwrap_or(0) == bytes.len() as u64 { return Ok(limpo); }
    let mut n = 2; while alvo.exists() { alvo = dir.join(format!("{} ({}){}", limpo.rsplit_once('.').map(|x| x.0).unwrap_or(&limpo), n, limpo.rsplit_once('.').map(|x| format!(".{}", x.1)).unwrap_or_default())); n += 1; }
    std::fs::write(&alvo, bytes).map_err(|e| e.to_string())?;
    Ok(alvo.file_name().unwrap().to_string_lossy().to_string())
}

/// Texto do OCR em .txt legível (UTF-8): Biblioteca\_OCR_Extraido\<título>_OCR.txt
#[tauri::command]
fn salvar_ocr_txt(app: AppHandle, nome: String, texto: String, antigo: Option<String>) -> Result<String, String> {
    let dir = pasta_biblioteca(&app)?.join("_OCR_Extraido"); std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    if let Some(a) = antigo { let a = limpa(&a); if a != limpa(&nome) { let _ = std::fs::remove_file(dir.join(a)); } }
    let p = dir.join(limpa(&nome)); std::fs::write(&p, texto.as_bytes()).map_err(|e| e.to_string())?;
    Ok(p.to_string_lossy().to_string())
}

/// Transcrições prontas (OCR já feito em outro computador ou recebidas prontas): "raiz\tnome\tsha\torigem" de cada .txt.
#[tauri::command]
fn transcricoes_prontas(app: AppHandle) -> Vec<String> {
    let mut out = Vec::new();
    for (i, r) in raizes_biblioteca(&app).iter().enumerate() {
        let Ok(rd) = std::fs::read_dir(r.join("_OCR_Extraido")) else { continue };
        for e in rd.flatten() {
            let p = e.path(); if p.extension().map(|x| x.to_string_lossy().to_lowercase()) != Some("txt".into()) { continue; }
            let Ok(b) = std::fs::read(&p) else { continue }; let cab = String::from_utf8_lossy(&b[..b.len().min(3000)]).to_string();
            let sha = cab.lines().find(|l| l.starts_with("SHA-256: ")).map(|l| l[9..].trim().to_string()).unwrap_or_default();
            let origem = cab.lines().find(|l| l.starts_with("Arquivo de origem: ")).map(|l| l[19..].trim().to_string()).unwrap_or_default();
            out.push(format!("{}\t_OCR_Extraido/{}\t{}\t{}", i, p.file_name().unwrap().to_string_lossy(), sha, origem));
        }
    }
    out
}

#[tauri::command]
fn abrir_biblioteca(app: AppHandle) -> Result<(), String> {
    let dir = pasta_biblioteca(&app)?;
    let programa = if cfg!(target_os = "windows") { "explorer" } else if cfg!(target_os = "macos") { "open" } else { "xdg-open" };
    std::process::Command::new(programa).arg(&dir).spawn().map_err(|e| e.to_string())?;
    Ok(())
}

/// Abre (ou reaproveita) uma janela interna com um site: Gemini, Instagram, Arts & Culture...
#[tauri::command]
async fn abrir_janela(app: AppHandle, rotulo: String, url: String, titulo: String, lado_a_lado: Option<bool>) -> Result<(), String> {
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
    let nova = WebviewWindowBuilder::new(&app, &rotulo, WebviewUrl::External(destino))
        .title(titulo)
        .inner_size(1240.0, 880.0)
        .build()
        .map_err(|e| e.to_string())?;
    // Deixa o navegador interno oferecer "salvar usuário e senha" e preencher sozinho no próximo login.
    #[cfg(windows)]
    {
        let _ = nova.with_webview(|w| unsafe {
            use webview2_com::Microsoft::Web::WebView2::Win32::ICoreWebView2Settings4;
            use windows::core::Interface;
            if let Ok(cw) = w.controller().CoreWebView2() {
                if let Ok(s) = cw.Settings() {
                    if let Ok(s4) = s.cast::<ICoreWebView2Settings4>() {
                        let _ = s4.SetIsPasswordAutosaveEnabled(true);
                        let _ = s4.SetIsGeneralAutofillEnabled(true);
                    }
                }
            }
        });
    }
    // Lado a lado: o app à esquerda, o site à direita, para copiar e colar sem trocar de janela.
    if lado_a_lado.unwrap_or(true) {
        if let (Some(main), Ok(Some(mon))) = (app.get_webview_window("main"), nova.current_monitor()) {
            let tam = mon.size();
            let pos = mon.position();
            let metade = tam.width / 2;
            let altura = tam.height.saturating_sub(48 * mon.scale_factor() as u32);
            let _ = main.unmaximize();
            let _ = main.set_position(tauri::PhysicalPosition::new(pos.x, pos.y));
            let _ = main.set_size(tauri::PhysicalSize::new(metade, altura));
            let _ = nova.set_position(tauri::PhysicalPosition::new(pos.x + metade as i32, pos.y));
            let _ = nova.set_size(tauri::PhysicalSize::new(metade, altura));
        }
    }
    Ok(())
}

/// Baixa uma imagem de um acervo aberto (Wikimedia, museus) sem esbarrar em CORS.
#[tauri::command]
async fn baixar_url(url: String) -> Result<String, String> {
    if !url.starts_with("https://") {
        return Err("endereço inválido".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        // o Wikimedia limita pedidos seguidos (429): espera e tenta de novo, sem desistir na primeira recusa
        let mut espera = 1u64;
        let mut tentativa = 0;
        let resp = loop {
            tentativa += 1;
            match ureq::get(&url)
                .set("User-Agent", "AteliePsi/1.0 (aplicativo desktop educativo; https://github.com/guilhermesofe/Ateli-Psi)")
                .call()
            {
                Ok(r) => break r,
                Err(ureq::Error::Status(code, r)) if (code == 429 || code == 503) && tentativa < 6 => {
                    let ra = r.header("Retry-After").and_then(|v| v.trim().parse::<u64>().ok()).unwrap_or(espera);
                    std::thread::sleep(std::time::Duration::from_secs(ra.clamp(1, 20)));
                    espera = (espera * 2).min(20);
                }
                Err(e) => return Err(e.to_string()),
            }
        };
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

/// Cola um prompt na caixa de mensagem do Gemini (janela interna) e, se pedido, envia.
#[tauri::command]
async fn enviar_ao_gemini(app: AppHandle, texto: String, enviar: bool) -> Result<(), String> {
    let nova = app.get_webview_window("gemini").is_none();
    if nova {
        abrir_janela(app.clone(), "gemini".into(), "https://gemini.google.com/app".into(), "Gemini".into(), Some(true)).await?;
        tauri::async_runtime::spawn_blocking(|| std::thread::sleep(std::time::Duration::from_secs(5)))
            .await
            .map_err(|e| e.to_string())?;
    }
    let janela = app.get_webview_window("gemini").ok_or("janela do Gemini não encontrada")?;
    let _ = janela.set_focus();
    let texto_js = serde_json::to_string(&texto).map_err(|e| e.to_string())?;
    let clique = if enviar {
        "setTimeout(function(){var b=document.querySelector('button.send-button, button[aria-label*=\"Enviar\"], button[aria-label*=\"Send\"]');if(b&&!b.disabled)b.click();},900);"
    } else {
        ""
    };
    let js = String::from("(function(){var t=")
        + &texto_js
        + ";var n=0;function go(){var e=document.querySelector('rich-textarea .ql-editor, div.ql-editor[contenteditable=\"true\"], [contenteditable=\"true\"][role=\"textbox\"], textarea');if(!e){if(n++<60)return setTimeout(go,500);return;}e.focus();if(e.tagName==='TEXTAREA'){e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}));}else{document.execCommand('selectAll',false);document.execCommand('insertText',false,t);}"
        + clique
        + "}go();})();";
    janela.eval(&js).map_err(|e| e.to_string())
}

/// Lê a imagem mais recente da pasta Downloads (ex.: a que acabou de ser baixada do Gemini).
#[tauri::command]
fn ultima_imagem_baixada(app: AppHandle) -> Result<String, String> {
    let dir = app.path().download_dir().map_err(|e| e.to_string())?;
    let mut melhor: Option<(SystemTime, PathBuf)> = None;
    for item in std::fs::read_dir(&dir).map_err(|e| e.to_string())? {
        let item = item.map_err(|e| e.to_string())?;
        let caminho = item.path();
        let ext = caminho.extension().and_then(|x| x.to_str()).unwrap_or("").to_lowercase();
        if !["png", "jpg", "jpeg", "webp"].contains(&ext.as_str()) {
            continue;
        }
        let quando = item.metadata().and_then(|m| m.modified()).map_err(|e| e.to_string())?;
        if melhor.as_ref().map_or(true, |(t, _)| quando > *t) {
            melhor = Some((quando, caminho));
        }
    }
    let (quando, caminho) = melhor.ok_or("Nenhuma imagem na pasta Downloads")?;
    if quando.elapsed().map(|d| d.as_secs() > 7200).unwrap_or(false) {
        return Err("A imagem mais recente em Downloads tem mais de 2 horas".into());
    }
    Ok(STANDARD.encode(std::fs::read(caminho).map_err(|e| e.to_string())?))
}

/* ---------- biblioteca em SQLite (bib.rs) ---------- */
fn conn<'a>(st: &'a tauri::State<bib::Bib>) -> Result<std::sync::MutexGuard<'a, rusqlite::Connection>, String> { st.0.lock().map_err(|_| "banco ocupado".to_string()) }
#[tauri::command]
fn bib_livros(st: tauri::State<bib::Bib>) -> Result<Option<serde_json::Value>, String> { bib::livros(&*conn(&st)?) }
#[tauri::command]
fn bib_salvar_livros(st: tauri::State<bib::Bib>, lista: serde_json::Value) -> Result<(), String> { bib::salvar_livros(&mut *conn(&st)?, &lista) }
#[tauri::command]
fn bib_salvar_paginas(st: tauri::State<bib::Bib>, id: String, paginas: Vec<String>, extra: Option<serde_json::Value>) -> Result<(), String> { bib::salvar_paginas(&mut *conn(&st)?, &id, &paginas, extra.as_ref()) }
#[tauri::command]
fn bib_apagar_paginas(st: tauri::State<bib::Bib>, id: String) -> Result<(), String> { bib::apagar_livro_paginas(&mut *conn(&st)?, &id) }
#[tauri::command]
fn bib_paginas(st: tauri::State<bib::Bib>, id: String) -> Result<Option<(Vec<String>, Option<serde_json::Value>)>, String> { bib::paginas(&*conn(&st)?, &id) }
#[tauri::command]
fn bib_buscar(st: tauri::State<bib::Bib>, consulta: String, limite: Option<i64>) -> Result<Vec<serde_json::Value>, String> { bib::buscar(&*conn(&st)?, &consulta, limite.unwrap_or(50)) }

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let arq = app.path().app_data_dir().map_err(|e| e.to_string())?.join("biblioteca.sqlite");
            app.manage(bib::Bib(std::sync::Mutex::new(bib::abrir(&arq)?)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![salvar_arquivo, abrir_pasta, abrir_janela, baixar_url, enviar_ao_gemini, ultima_imagem_baixada, listar_biblioteca, ler_biblioteca, abrir_biblioteca, pasta_biblioteca_ativa, copiar_para_biblioteca, salvar_ocr_txt, transcricoes_prontas, bib_livros, bib_salvar_livros, bib_salvar_paginas, bib_apagar_paginas, bib_paginas, bib_buscar])
        .run(tauri::generate_context!())
        .expect("erro ao iniciar o Ateliê Psi");
}
