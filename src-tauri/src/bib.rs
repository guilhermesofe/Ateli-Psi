//! Biblioteca em SQLite (arquivo `biblioteca.sqlite` na pasta de dados do programa).
//! Cada gravação é uma transação: ou entra tudo, ou nada. Modo WAL: um fechamento
//! no meio da gravação não corrompe o arquivo.
//! Tabelas: `livros` (metadados em JSON, na ordem da lista), `paginas` (texto de cada
//! página) e `paginas_fts` (índice de busca sem acento, FTS5).

use rusqlite::{params, Connection, OptionalExtension};
use serde_json::Value;
use std::path::Path;
use std::sync::Mutex;

pub struct Bib(pub Mutex<Connection>);

const ESQUEMA: &str = "
PRAGMA journal_mode=WAL;
PRAGMA synchronous=NORMAL;
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS livros (id TEXT PRIMARY KEY, ordem INTEGER NOT NULL, meta TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS paginas (livro TEXT NOT NULL, n INTEGER NOT NULL, texto TEXT NOT NULL, PRIMARY KEY (livro, n));
CREATE TABLE IF NOT EXISTS livros_extra (livro TEXT PRIMARY KEY, extra TEXT NOT NULL);
CREATE VIRTUAL TABLE IF NOT EXISTS paginas_fts USING fts5(texto, livro UNINDEXED, n UNINDEXED, tokenize = 'unicode61 remove_diacritics 2');
CREATE TABLE IF NOT EXISTS ajustes (chave TEXT PRIMARY KEY, valor TEXT NOT NULL);
";

pub fn abrir(caminho: &Path) -> Result<Connection, String> {
    if let Some(d) = caminho.parent() { std::fs::create_dir_all(d).map_err(|e| e.to_string())?; }
    let c = Connection::open(caminho).map_err(|e| e.to_string())?;
    c.execute_batch(ESQUEMA).map_err(|e| e.to_string())?;
    Ok(c)
}

/// Lista de livros, na ordem gravada. `None` quando a biblioteca nunca foi gravada
/// (o programa então traz os livros do armazenamento antigo, uma vez só).
pub fn livros(c: &Connection) -> Result<Option<Value>, String> {
    let migrado: Option<String> = c.query_row("SELECT valor FROM ajustes WHERE chave='migrado'", [], |r| r.get(0)).optional().map_err(|e| e.to_string())?;
    let mut st = c.prepare("SELECT meta FROM livros ORDER BY ordem").map_err(|e| e.to_string())?;
    let v: Vec<Value> = st.query_map([], |r| r.get::<_, String>(0)).map_err(|e| e.to_string())?
        .filter_map(|m| m.ok()).filter_map(|m| serde_json::from_str(&m).ok()).collect();
    if v.is_empty() && migrado.is_none() { return Ok(None); }
    Ok(Some(Value::Array(v)))
}

/// Grava a lista inteira de livros (metadados) numa transação.
/// Livro que saiu da lista perde também as páginas.
pub fn salvar_livros(c: &mut Connection, lista: &Value) -> Result<(), String> {
    let arr = lista.as_array().ok_or("lista de livros inválida")?;
    let tx = c.transaction().map_err(|e| e.to_string())?;
    let ids: Vec<String> = arr.iter().filter_map(|l| l.get("id").and_then(|x| x.as_str()).map(String::from)).collect();
    if ids.len() != arr.len() { return Err("livro sem id".into()); }
    {
        let mut velhos = tx.prepare("SELECT id FROM livros").map_err(|e| e.to_string())?;
        let fora: Vec<String> = velhos.query_map([], |r| r.get::<_, String>(0)).map_err(|e| e.to_string())?
            .filter_map(|x| x.ok()).filter(|x| !ids.contains(x)).collect();
        for id in fora { apagar_paginas(&tx, &id)?; tx.execute("DELETE FROM livros WHERE id=?1", [&id]).map_err(|e| e.to_string())?; }
    }
    for (i, l) in arr.iter().enumerate() {
        tx.execute("INSERT INTO livros (id, ordem, meta) VALUES (?1, ?2, ?3) ON CONFLICT(id) DO UPDATE SET ordem=excluded.ordem, meta=excluded.meta",
            params![ids[i], i as i64, l.to_string()]).map_err(|e| e.to_string())?;
    }
    tx.execute("INSERT OR REPLACE INTO ajustes (chave, valor) VALUES ('migrado', '1')", []).map_err(|e| e.to_string())?;
    tx.commit().map_err(|e| e.to_string())
}

fn apagar_paginas(tx: &rusqlite::Transaction, id: &str) -> Result<(), String> {
    tx.execute("DELETE FROM paginas WHERE livro=?1", [id]).map_err(|e| e.to_string())?;
    tx.execute("DELETE FROM paginas_fts WHERE livro=?1", [id]).map_err(|e| e.to_string())?;
    tx.execute("DELETE FROM livros_extra WHERE livro=?1", [id]).map_err(|e| e.to_string())?;
    Ok(())
}

/// Grava as páginas de um livro (substitui as anteriores) numa transação.
/// `extra`: dados que acompanham o texto (ex.: confiança do OCR).
pub fn salvar_paginas(c: &mut Connection, id: &str, paginas: &[String], extra: Option<&Value>) -> Result<(), String> {
    let tx = c.transaction().map_err(|e| e.to_string())?;
    apagar_paginas(&tx, id)?;
    {
        let mut p = tx.prepare("INSERT INTO paginas (livro, n, texto) VALUES (?1, ?2, ?3)").map_err(|e| e.to_string())?;
        let mut f = tx.prepare("INSERT INTO paginas_fts (texto, livro, n) VALUES (?1, ?2, ?3)").map_err(|e| e.to_string())?;
        for (n, t) in paginas.iter().enumerate() {
            p.execute(params![id, n as i64, t]).map_err(|e| e.to_string())?;
            f.execute(params![t, id, n as i64]).map_err(|e| e.to_string())?;
        }
    }
    if let Some(x) = extra { tx.execute("INSERT INTO livros_extra (livro, extra) VALUES (?1, ?2)", params![id, x.to_string()]).map_err(|e| e.to_string())?; }
    tx.commit().map_err(|e| e.to_string())
}

pub fn apagar_livro_paginas(c: &mut Connection, id: &str) -> Result<(), String> {
    let tx = c.transaction().map_err(|e| e.to_string())?;
    apagar_paginas(&tx, id)?;
    tx.commit().map_err(|e| e.to_string())
}

/// Páginas de um livro, na ordem, e os dados extras. `None` se o livro não tem páginas gravadas.
pub fn paginas(c: &Connection, id: &str) -> Result<Option<(Vec<String>, Option<Value>)>, String> {
    let mut st = c.prepare("SELECT texto FROM paginas WHERE livro=?1 ORDER BY n").map_err(|e| e.to_string())?;
    let v: Vec<String> = st.query_map([id], |r| r.get(0)).map_err(|e| e.to_string())?.filter_map(|x| x.ok()).collect();
    if v.is_empty() { return Ok(None); }
    let extra: Option<String> = c.query_row("SELECT extra FROM livros_extra WHERE livro=?1", [id], |r| r.get(0)).optional().map_err(|e| e.to_string())?;
    Ok(Some((v, extra.and_then(|e| serde_json::from_str(&e).ok()))))
}

/// Busca de palavras ou frase exata (entre aspas) em todos os livros, sem acento e sem caixa.
/// Devolve livro, página (índice no arquivo) e o trecho com a parte encontrada entre ⟦ ⟧.
pub fn buscar(c: &Connection, consulta: &str, limite: i64) -> Result<Vec<Value>, String> {
    let q = consulta_fts(consulta);
    if q.is_empty() { return Ok(vec![]); }
    let mut st = c.prepare("SELECT livro, n, snippet(paginas_fts, 0, '⟦', '⟧', '…', 40) FROM paginas_fts WHERE paginas_fts MATCH ?1 ORDER BY rank LIMIT ?2")
        .map_err(|e| e.to_string())?;
    let r = st.query_map(params![q, limite], |r| Ok(serde_json::json!({ "livro": r.get::<_, String>(0)?, "pagina": r.get::<_, i64>(1)?, "trecho": r.get::<_, String>(2)? })))
        .map_err(|e| e.to_string())?.filter_map(|x| x.ok()).collect();
    Ok(r)
}

/// Converte o que a pessoa digitou numa consulta FTS5 segura: palavras viram termos
/// entre aspas (nada de operadores soltos); o que estiver entre aspas vira frase exata.
fn consulta_fts(s: &str) -> String {
    let mut partes = Vec::new();
    for (i, bloco) in s.split('"').enumerate() {
        if i % 2 == 1 {
            let palavras: Vec<&str> = bloco.split(|c: char| !c.is_alphanumeric()).filter(|w| !w.is_empty()).collect();
            if !palavras.is_empty() { partes.push(format!("\"{}\"", palavras.join(" "))); }
        } else {
            // palavra terminada em * vira prefixo (ex.: sombr* acha sombra, sombras, sombrio)
            for w in bloco.split(|c: char| !(c.is_alphanumeric() || c == '*')) {
                let nucleo: String = w.chars().filter(|c| c.is_alphanumeric()).collect();
                if nucleo.is_empty() { continue; }
                partes.push(if w.ends_with('*') { format!("\"{}\"*", nucleo) } else { format!("\"{}\"", nucleo) });
            }
        }
    }
    partes.join(" ")
}

#[cfg(test)]
mod testes {
    use super::*;
    use serde_json::json;

    fn banco() -> Connection { static N: std::sync::atomic::AtomicUsize = std::sync::atomic::AtomicUsize::new(0); let d = std::env::temp_dir().join(format!("bibteste-{}-{}.sqlite", std::process::id(), N.fetch_add(1, std::sync::atomic::Ordering::SeqCst))); let _ = std::fs::remove_file(&d); abrir(&d).unwrap() }

    #[test]
    fn grava_le_e_reabre() {
        let d = std::env::temp_dir().join(format!("bibreabre-{}.sqlite", std::process::id())); let _ = std::fs::remove_file(&d);
        { let c = abrir(&d).unwrap(); assert!(livros(&c).unwrap().is_none()); }
        { let mut c = abrir(&d).unwrap(); salvar_livros(&mut c, &json!([{"id":"a","titulo":"Aion"},{"id":"b","titulo":"Psicologia e alquimia"}])).unwrap();
          salvar_paginas(&mut c, "a", &["Página um da sombra".into(), "Página dois".into()], Some(&json!({"ocr":{"media":91}}))).unwrap(); }
        let c = abrir(&d).unwrap();
        let l = livros(&c).unwrap().unwrap(); assert_eq!(l.as_array().unwrap().len(), 2); assert_eq!(l[1]["titulo"], "Psicologia e alquimia");
        let (p, x) = paginas(&c, "a").unwrap().unwrap(); assert_eq!(p, vec!["Página um da sombra", "Página dois"]); assert_eq!(x.unwrap()["ocr"]["media"], 91);
    }

    #[test]
    fn lista_vazia_gravada_nao_e_none() {
        let mut c = banco(); salvar_livros(&mut c, &json!([])).unwrap(); assert_eq!(livros(&c).unwrap(), Some(json!([])));
    }

    #[test]
    fn remover_da_lista_apaga_paginas() {
        let mut c = banco();
        salvar_livros(&mut c, &json!([{"id":"a"},{"id":"b"}])).unwrap(); salvar_paginas(&mut c, "a", &["x sombra".into()], None).unwrap();
        salvar_livros(&mut c, &json!([{"id":"b"}])).unwrap();
        assert!(paginas(&c, "a").unwrap().is_none()); assert!(buscar(&c, "sombra", 10).unwrap().is_empty());
    }

    #[test]
    fn busca_sem_acento_e_frase() {
        let mut c = banco(); salvar_livros(&mut c, &json!([{"id":"a"}])).unwrap();
        salvar_paginas(&mut c, "a", &["Nada aqui".into(), "O confronto com a SOMBRA é o primeiro passo da individuação.".into()], None).unwrap();
        let r = buscar(&c, "individuacao", 10).unwrap(); assert_eq!(r.len(), 1); assert_eq!(r[0]["pagina"], 1);
        assert!(r[0]["trecho"].as_str().unwrap().contains("⟦individuação⟧"));
        assert_eq!(buscar(&c, "\"com a sombra\"", 10).unwrap().len(), 1);
        assert_eq!(buscar(&c, "\"sombra com\"", 10).unwrap().len(), 0);
        assert_eq!(buscar(&c, "sombra) OR (* NEAR", 10).unwrap().len(), 0); // operadores soltos não quebram
        assert_eq!(buscar(&c, "individ* confro*", 10).unwrap().len(), 1); // prefixo, todas as palavras
        assert_eq!(buscar(&c, "individ* nadaass*", 10).unwrap().len(), 0);
    }

    #[test]
    fn regravar_paginas_substitui() {
        let mut c = banco(); salvar_livros(&mut c, &json!([{"id":"a"}])).unwrap();
        salvar_paginas(&mut c, "a", &["velho".into(), "velho 2".into()], None).unwrap();
        salvar_paginas(&mut c, "a", &["novo".into()], None).unwrap();
        assert_eq!(paginas(&c, "a").unwrap().unwrap().0, vec!["novo"]); assert!(buscar(&c, "velho", 10).unwrap().is_empty());
    }
}
