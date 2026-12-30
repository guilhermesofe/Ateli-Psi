/* ============ utilidades ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').replace(/(?<![\p{L}])pa[íÍ]s(es)?(?![\p{L}])/gu, (m, pl) => pl ? 'nações' : 'nação').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtD = s => s ? parseD(s).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' }) : '';
const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const seedOf = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return h || 1; };
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'post';
let tt;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };
const copiar = async txt => { try { await navigator.clipboard.writeText(txt); toast('Copiado'); } catch (e) { toast('Não foi possível copiar'); } };
const SIMB = Object.fromEntries(SIMBOLOS.map(s => [s[0], s]));

/* ============ armazenamento (IndexedDB, com memória de reserva) ============ */
let db = null;
const mem = new Map();
const idbOpen = () => new Promise(res => { try { const r = indexedDB.open('ateliepsi', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } });
/* tudo espera o banco abrir: antes, quem lia cedo (a lista de livros, ao carregar o script) recebia vazio e depois gravava esse vazio por cima do disco */
const dbPronto = idbOpen().then(d => (db = d));
const kvGetIdb = async k => { await dbPronto; return new Promise(res => { if (!db) return res(mem.get(k)); try { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); } catch (e) { res(undefined); } }); };
/* uma janela do programa por vez: cada uma guarda o estado inteiro na memória, e a segunda apagaria o que a primeira gravou.
   A segunda avisa, não grava nada e se abre sozinha, já atualizada, quando a primeira fecha. */
let janelaExtra = false;
const telaAviso = (t, x) => { const el = document.createElement('div'); el.id = 'telaAviso'; el.style.cssText = 'position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:rgba(10,9,8,.94);color:#f4eee2;text-align:center;padding:24px'; el.innerHTML = `<div style="max-width:460px"><h2>${t}</h2><p>${x}</p></div>`; document.body.appendChild(el); };
if (navigator.locks) (async () => {
  /* pergunta se outra janela segura a vez; insiste um pouco porque, ao recarregar, a página velha demora a soltar */
  const tenta = () => new Promise(res => navigator.locks.request('atelie-aberto', { ifAvailable: true }, l => { res(!!l); return l ? new Promise(() => { }) : undefined; }).catch(() => res(true)));
  for (let i = 0; i < 5; i++) { if (await tenta()) return; await new Promise(r => setTimeout(r, 300)); }
  janelaExtra = true; telaAviso('O Ateliê Psi já está aberto', 'Continue na outra janela. Se fechar a outra, esta se abre sozinha com tudo o que foi salvo.');
  navigator.locks.request('atelie-aberto', () => location.reload()).catch(() => { });
})();
dbPronto.then(d => { if (!d) toast('Atenção: o programa não abriu o disco. O que fizer agora não ficará salvo; feche e abra de novo.'); });
/* antes de ler o que está no disco, S está vazio: gravar nessa hora (fechar ou minimizar enquanto abre) apagava todos os posts */
let estadoLido = false;
const kvSetIdb = async (k, v) => { await dbPronto; if (janelaExtra || (k === 'state' && !estadoLido)) return false; return new Promise(res => { if (!db) { mem.set(k, v); return res(false); } /* a memória é só a reserva de quando não há disco: antes, toda imagem gravada ficava também na RAM */ const falha = () => { try { toast('Não consegui gravar no disco. Feche outras janelas do programa e tente de novo.'); } catch (e) { } res(false); }; try { const tx = db.transaction('kv', 'readwrite'); v === undefined ? tx.objectStore('kv').delete(k) : tx.objectStore('kv').put(v, k); tx.oncomplete = () => res(true); tx.onerror = tx.onabort = falha; } catch (e) { falha(); } }); };
/* biblioteca (livros e páginas) no SQLite do programa, com gravação atômica e busca FTS5;
   no navegador (sem Tauri) continua no IndexedDB. Na primeira vez, copia uma única vez o que já estava gravado. */
const bibSql = () => !!window.__TAURI__?.core;
const bibInv = (c, a) => window.__TAURI__.core.invoke(c, a);
let bibMig = null;
function bibMigra() {
  return bibMig ||= (async () => {
    const l = await bibInv('bib_livros');
    if (l) return l;
    const velho = (await kvGetIdb('jung:livros')) || [];
    for (const x of velho) { const t = await kvGetIdb('jung:txt:' + x.id); if (t?.length) await bibInv('bib_salvar_paginas', { id: x.id, paginas: t.map(String), extra: { ocr: t.ocr, meta: t.meta } }); }
    await bibInv('bib_salvar_livros', { lista: velho });
    return velho;
  })().catch(e => { bibMig = null; throw e; });
}
const kvGet = async k => {
  if (!bibSql() || !(k === 'jung:livros' || k.startsWith('jung:txt:'))) return kvGetIdb(k);
  try {
    if (k === 'jung:livros') return await bibMigra();
    await bibMigra(); const r = await bibInv('bib_paginas', { id: k.slice(9) }); if (!r) return undefined;
    const [p, x] = r; if (x?.ocr) p.ocr = x.ocr; if (x?.meta) p.meta = x.meta; return p;
  } catch (e) { try { toast('Não consegui ler a biblioteca: ' + e); } catch (er) { } return undefined; }
};
const kvSet = async (k, v) => {
  if (!bibSql() || !(k === 'jung:livros' || k.startsWith('jung:txt:'))) return kvSetIdb(k, v);
  try {
    await bibMigra();
    if (k === 'jung:livros') await bibInv('bib_salvar_livros', { lista: v || [] });
    else if (v === undefined) await bibInv('bib_apagar_paginas', { id: k.slice(9) });
    else await bibInv('bib_salvar_paginas', { id: k.slice(9), paginas: v.map(String), extra: (v.ocr || v.meta) ? { ocr: v.ocr, meta: v.meta } : null });
    return true;
  } catch (e) { try { toast('Não consegui gravar a biblioteca: ' + e); } catch (er) { } return false; }
};
/* gravação junta: o estado do post e as imagens dele entram numa transação só (ou tudo, ou nada) */
const kvLote = (pares, comEstado = true) => dbPronto.then(() => new Promise(res => {
  if (janelaExtra) return res(false);
  if (comEstado && estadoLido && typeof S !== 'undefined' && S) { clearTimeout(tSave); if (typeof carimbaPosicoes === 'function') carimbaPosicoes(); pares = [...pares, ['state', JSON.stringify(S)]]; }
  if (!db) { for (const [k, v] of pares) v === undefined ? mem.delete(k) : mem.set(k, v); return res(true); }
  let tx; try {
    tx = db.transaction('kv', 'readwrite'); const st = tx.objectStore('kv');
    for (const [k, v] of pares) v === undefined ? st.delete(k) : st.put(v, k);
    tx.oncomplete = () => res(true);
    tx.onerror = tx.onabort = () => { try { toast('Não foi possível gravar agora. Nada foi perdido: tente de novo.'); } catch (e) { } res(false); };
  } catch (e) { try { tx?.abort(); } catch (er) { } res(false); } /* tudo ou nada: o que já tinha entrado também sai */
}));
const kvKeys = () => new Promise(res => { if (!db) return res([...mem.keys()]); const q = db.transaction('kv').objectStore('kv').getAllKeys(); q.onsuccess = () => res(q.result); q.onerror = () => res([]); });
const IMG = new Map();
async function getImg(key) {
  if (IMG.has(key)) return IMG.get(key);
  const url = await kvGet(key);
  if (!url) { IMG.set(key, null); return null; }
  const im = new Image(); im.src = url;
  try { await im.decode(); } catch (e) { IMG.set(key, null); return null; }
  IMG.set(key, im); return im;
}
async function setImg(key, file) {
  const url = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); });
  const im = new Image(); im.src = url; await im.decode();
  const k = Math.min(1, 2160 / Math.max(im.width, im.height));
  const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  const out = c.toDataURL('image/jpeg', .92);
  await kvLote([[key, out]]); IMG.delete(key);
}

/* ============ ponte com o Tauri (janelas internas e arquivos) ============ */
const T = window.__TAURI__;
const inv = (c, a) => T.core.invoke(c, a);
const URLS = { gemini: ['gemini', 'https://gemini.google.com/app', 'Gemini'], insta: ['instagram', 'https://www.instagram.com/', 'Instagram'], arts: ['arts', 'https://artsandculture.google.com/?hl=pt-BR', 'Google Arts & Culture'] };
async function abrir(rotulo, url, titulo) {
  if (T) { try { await inv('abrir_janela', { rotulo, url, titulo, ladoALado: S.perfil.ladoALado !== false }); return; } catch (e) { toast('Erro ao abrir janela: ' + e); } }
  window.open(url, '_blank');
}
const artsBusca = q => `https://artsandculture.google.com/search?q=${encodeURIComponent(q)}&hl=pt-BR`;
async function salvar(pasta, nome, base64) {
  if (T) return inv('salvar_arquivo', { pasta, nome, base64 });
  const a = document.createElement('a'); a.href = 'data:application/octet-stream;base64,' + base64; a.download = nome; a.click(); return nome;
}
const b64txt = s => { const b = new TextEncoder().encode(s); let r = ''; for (let i = 0; i < b.length; i += 8192) r += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(r); };

/* ============ estado ============ */
const PERFIL0 = {
  nome: 'Arthur Rinco Fagundes', usuario: 'psi.arthurrincof', crp: '04/87503', cidade: 'On-line e presencial em Juiz de Fora (MG)', modalidade: 'On-line e presencial',
  bioIG: 'Psicólogo - CRP 04/87503\n🐚 Abordagem Junguiana', bio: 'Psicologia analítica (Jung)\nIndividual, casal e família\nArte, símbolos e o sentido da vida',
  fonte: 'Cormorant Garamond', dias: [2, 5], hora: '19:00', cta: CTAS[0], series: [...SERIES0], seriesCfg: {}, geminiKey: '', modeloImg: 'gemini-2.5-flash-image', modeloTxt: 'gemini-2.5-flash',
  ancora: 'Identidade constante da série: óleo sobre tela com qualidade de museu, pinceladas visíveis, pigmentos profundos e ricos, claro-escuro, enquadramento de galeria contemporânea com composição ousada e descentrada, um único ponto focal claro, profundidade de cinema.'
};
let S = { perfil: { ...PERFIL0 }, posts: [], atual: null };
let tSave, saveDesde = 0;
/* grava 350 ms depois da última mudança; quem digita sem parar tem o texto gravado a cada 2 s, no máximo */
const save = () => { clearTimeout(tSave); const ag = Date.now(); saveDesde ||= ag; tSave = setTimeout(() => { saveDesde = 0; if (typeof carimbaPosicoes === 'function') carimbaPosicoes(); kvSet('state', JSON.stringify(S)); }, Math.max(0, Math.min(350, 2000 - (ag - saveDesde)))); };
const P = () => S.posts.find(p => p.id === S.atual) || S.posts[0] || (() => { const n = novoPost(); S.posts.unshift(n); S.atual = n.id; save(); return n; })();

/* ============ pintura-gesto (prévia quando ainda não há imagem do Gemini) ============ */
function pintar(ctx, w, h, pal, seed) {
  let s = seed % 2147483646 + 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 240; i++) {
    ctx.globalAlpha = .05 + r() * .22; ctx.fillStyle = pal[1 + Math.floor(r() * (pal.length - 1))];
    ctx.beginPath(); ctx.ellipse(r() * w, r() * h, w * (.04 + r() * .22), h * (.008 + r() * .05), r() * Math.PI, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  const l = ctx.createRadialGradient(w * .3, h * .25, 0, w * .3, h * .25, w * .8); l.addColorStop(0, hexA(pal[3] || pal[2], .4)); l.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = l; ctx.fillRect(0, 0, w, h);
  const v = ctx.createRadialGradient(w / 2, h / 2, w * .3, w / 2, h / 2, w * .95); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
}
function miniDir(ctx, b, t, seed) {
  const W = 240, H = 300;
  if (b === 'col') {
    ctx.fillStyle = MOVS.col.pal[0]; ctx.fillRect(0, 0, W, H);
    const pcs = [[70, 40, 110, 150, -6, 'arco'], [150, 120, 80, 100, 8, 'ret'], [40, 170, 90, 90, 3, 'ret']];
    pcs.forEach(([x, y, w, h, r, f], n) => { ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(r * Math.PI / 180); ctx.beginPath(); if (f === 'arco') { ctx.moveTo(-w / 2, -h / 2 + w / 2); ctx.arc(0, -h / 2 + w / 2, w / 2, Math.PI, 0); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath(); } else ctx.rect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.clip(); ctx.translate(-w / 2, -h / 2); pintar(ctx, w, h, MOVS[t]?.pal || MOVS.bar.pal, seed + n); ctx.restore(); });
    return;
  }
  if (b === 'man') {
    ctx.fillStyle = '#121119'; ctx.fillRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2, R = 100, ouro = '#c9a440';
    ctx.strokeStyle = ouro; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    for (let k = 0; k < 8; k++) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(k * Math.PI / 4); ctx.beginPath(); ctx.ellipse(0, -52, 20, 40, 0, 0, 7); ctx.fillStyle = k % 2 ? '#2b4f8f' : '#a8322a'; ctx.fill(); ctx.stroke(); ctx.restore(); }
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, 7); ctx.fillStyle = '#2f5a3f'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = ouro; ctx.beginPath(); for (let k = 0; k < 16; k++) { const rr = k % 2 ? 7 : 18, an = k * Math.PI / 8 - Math.PI / 2; ctx.lineTo(cx + rr * Math.cos(an), cy + rr * Math.sin(an)); } ctx.fill();
    return;
  }
  pintar(ctx, W, H, palDe(b, t), seed);
}
const palDe = (b, t) => [...MOVS[b].pal.slice(0, 3), ...MOVS[t || b].pal.slice(2, 4)];

/* ============ motor de análise (offline) ============ */
/* o texto manda: tudo o que ele escreveu (texto do post + o que quer dizer + pensamento central) */
const PARE_TX = new Set('para pela pelo pelos pelas como mais menos muito muita quando onde porque porem pois entao assim isso isto esse essa este esta aquele aquela seus suas meus minhas nossa nosso voce voces ainda sempre nunca tambem depois antes entre sobre sendo seria pode podem deve devem quero queria fazer falar dizer coisa coisas cada todo toda todos todas outro outra mesmo mesma apenas qual quais tudo nada algo alguem dele dela deles delas'.split(' '));
function textoDoPost(p) { const I = p.intencao || {}, d = String(I.desc || '').replace(/\b(eu )?(quero|queria|gostaria de|vou|preciso)( falar| mostrar| dizer| trazer| abordar| escrever)?( (sobre|de|da|do|que))?\b/gi, ' '); return [p.texto, d, I.pens].filter(Boolean).join('. '); }
function palavrasDoTexto(t) { return [...new Set(normT(comAfixos(t)).split(/\s+/).filter(w => w.length >= 4 && !PARE_TX.has(w)))]; }
/* afinidade de um item com o texto: palavras do texto no nome (vale 3) ou na descrição (vale 1), pelo radical */
const _IDX_TX = new Map();
function afinidade(item, chave, nome, resto, pals) {
  let ix = _IDX_TX.get(chave); if (!ix) { ix = [' ' + normT(nome).trim() + ' ', ' ' + normT(resto).trim() + ' ']; _IDX_TX.set(chave, ix); }
  let s = 0; for (const w of pals) { const r = w.length <= 5 ? ' ' + w + ' ' : ' ' + w.slice(0, Math.min(6, w.length - 1)); if (ix[0].includes(r)) s += 3; else if (ix[1].includes(r)) s += 1; } return s;
}
const MOOD = { sombra: 'misterioso, de confronto, noturno', persona: 'teatral, ambíguo, de revelação silenciosa', anima: 'gracioso, luminoso, mítico', self: 'sagrado, harmonioso, centrado', individuacao: 'solitário, resoluto, expansivo', inconsciente: 'profundo, líquido, enigmático', sonho: 'inquietante, onírico, noturno', arquetipo: 'mítico, monumental', complexo: 'claustrofóbico, repetitivo, tenso', mae: 'ancestral, terno e terrível', crianca: 'terno, luminoso, nostálgico', morte: 'elegíaco, solene, imóvel', transformacao: 'alquímico, nascente, incandescente', amor: 'caloroso, íntimo, luminoso', desejo: 'sensual, exuberante, secreto', angustia: 'ansioso, vertiginoso, cru', solidao: 'melancólico, vasto, silencioso', raiva: 'violento, ardente, carregado', verdade: 'revelador, de luz penetrante e assombro', autoconhecimento: 'introspectivo, contemplativo, silencioso', narcisismo: 'hipnótico, de reflexos, parado', inercia: 'cintilante, iridescente, à beira do movimento', alma: 'transcendente, numinoso, sereno', instinto: 'selvagem, terroso, primitivo', culpa: 'penitente, pesado, à luz de velas', hipocrisia: 'tenso, de duas faces, teatral', tempo: 'nostálgico, de desgaste, suspenso', liberdade: 'aberto, ventoso, esperançoso', conflito: 'fraturado, tenso, dual', cura: 'gentil, seguro, de luz quente', criatividade: 'inspirado, vibrante' };
const CLASS = ['ren', 'bar', 'rom'];

function analisar(txt) {
  const n = normT(comAfixos(txt));
  let temas = pontuaTemas(n).map(([k, sc]) => ({ k, sc })).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc);
  if (!temas.length) temas = [{ k: 'autoconhecimento', sc: 1 }, { k: 'alma', sc: 1 }];
  const top = temas.slice(0, 4);
  const ms = {}; for (const m in MOVS) ms[m] = 0;
  top.forEach((t, i) => { const w = t.sc * (1 - i * .15); for (const [m, v] of Object.entries(TEMAS[t.k].mov)) ms[m] += v * w; });
  ms.ren += .8; ms.bar += .6; // preferência declarada: base renascentista / Caravaggio
  const movs = Object.keys(ms).filter(m => m !== 'man' && m !== 'col').sort((a, b) => ms[b] - ms[a]);
  const bA = movs.find(m => CLASS.includes(m));
  const tA = movs.find(m => m !== bA);
  const bB = movs.find(m => CLASS.includes(m) && m !== bA);
  const tB = movs.find(m => m !== bB && m !== tA && m !== bA) || tA;
  const bC = movs.find(m => !CLASS.includes(m) && m !== tA) || 'imp';
  const dirs = [
    { base: bA, toque: tA, por: 'Maior afinidade com os temas do texto' },
    { base: bB, toque: tB, por: 'Alternativa clássica, outro clima' },
    { base: bC, toque: bA, por: 'Mais ousada: o moderno lidera' },
    { base: 'col', toque: bA, por: 'Contemporânea: cor sólida e recortes de obras' },
    { base: 'man', toque: bA, por: ms.man >= 3 ? 'Recomendada: o texto fala de totalidade e centro' : 'Mandala, para variar o feed ou compor uma série' }
  ];
  return { temas: top, ms, dirs };
}
function sugerirObras(temas, base, toque, n = 8, texto) {
  const tk = temas.map(t => t.k || t), pals = palavrasDoTexto(texto || P()?.texto && textoDoPost(P()) || '');
  return OBRAS.map((o, i) => {
    const ot = o[4].split(' '); let s = pals.length ? afinidade(o, 'o' + i, o[0], [o[5], (CUR[o[0]] || {}).d, (CUR[o[0]] || {}).en].join(' '), pals) * 2.5 : 0;
    tk.forEach((k, j) => { if (ot.includes(k)) s += 4 - j; });
    if (o[3] === base) s += 1.5; if (o[3] === toque) s += 1;
    if (/Caravaggio|Monet|Botticelli|Goya|Bosch|Renoir|Dalí/.test(o[1])) s += .6;
    return { i, s };
  }).filter(x => x.s > 1.5).sort((a, b) => b.s - a.s).slice(0, n).map(x => x.i);
}
function trechos(txt) {
  const base = txt.replace(/\s+/g, ' ').trim().split(/(?<=[.!?;])\s+/).filter(Boolean);
  const out = [];
  for (const c of base) {
    if (c.length <= 130) { out.push(c); continue; }
    const p = c.split(/\s+(?=(?:pois|porque|mas|portanto|assim como|ou todos|enquanto|e sim)\s)/i);
    for (const q of p) {
      if (q.length <= 160) { out.push(q); continue; }
      const m = q.indexOf(',', Math.floor(q.length / 2) - 30);
      if (m > 0) out.push(q.slice(0, m + 1), q.slice(m + 1).trim()); else out.push(q);
    }
  }
  return out;
}
const LAY = (pos = 'base', tam = 64) => ({ pos, tam, alin: 'center', cor: 'auto', veu: true, ital: false });
function gerarSlides(post) {
  /* cada parágrafo que ele escreveu vira uma lâmina, na ordem dele; nada é inventado */
  const t = post.texto.trim(), k0 = post.temas[0];
  const simbs = [...new Set(post.temas.flatMap(k => TEMAS[k].simb))].filter(s => SIMB[s]);
  /* Enter e linha em branco = parágrafo na MESMA lâmina; nova lâmina só com uma linha "---" */
  let partes = t.split(/\n\s*-{3,}\s*(?:\n|$)/).map(x => x.trim()).filter(Boolean);
  if (post.formato === 'unico') partes = [partes[0].length > 170 && !/\n/.test(partes[0]) ? trechos(partes[0])[0] : partes[0]];
  else if (partes.length === 1 && partes[0].length > 260) { /* sem "---": agrupa parágrafos inteiros em lâminas de até ~260 caracteres */
    const out = []; let cur = '';
    for (const par of partes[0].split(/\n\s*\n/).map(x => x.trim()).filter(Boolean)) {
      if (par.length > 260) { if (cur) out.push(cur), cur = ''; out.push(...trechos(par)); continue; }
      if (cur && (cur + '\n\n' + par).length > 260) { out.push(cur); cur = par; } else cur = cur ? cur + '\n\n' + par : par;
    }
    if (cur) out.push(cur); partes = out;
  }
  return partes.slice(0, 10).map((x, i) => ({ tipo: 'Lâmina ' + (i + 1), texto: x, cena: '', simb: i === 0 ? simbs[0] || '' : '', layout: LAY(i === 0 ? 'base' : i % 2 ? 'topo' : 'base', i === 0 && x.length <= 170 ? 62 : 54) }));
}
function gerarTags(post) {
  const t = [...HASHTAGS_BASE.slice(0, 5), ...post.temas.flatMap(k => TEMAS[k].tags)];
  return [...new Set(t)].slice(0, 9).join(' ');
}
function assinatura() { const p = S.perfil; return (p.nome || 'Seu nome') + ' · Psicólogo' + (p.crp ? ' · CRP ' + p.crp : ''); }
/* põe o trecho na legenda já existente (antes da assinatura), sem apagar o que o usuário editou */
function poeCitacao(post, texto, ref) {
  const velho = post.citacao?.texto ? `“${post.citacao.texto}”${post.citacao.ref ? ` (${post.citacao.ref})` : ''}` : '';
  post.citacao = { texto, ref };
  const novo = `“${texto}”${ref ? ` (${ref})` : ''}`;
  if (!post.legenda) { post.legenda = gerarLegenda(post); return; }
  if (velho && post.legenda.includes(velho)) { post.legenda = post.legenda.replace(velho, novo); return; }
  const i = post.legenda.lastIndexOf('\n\n— ');
  post.legenda = i >= 0 ? post.legenda.slice(0, i) + '\n\n' + novo + post.legenda.slice(i) : post.legenda + '\n\n' + novo;
}
function gerarLegenda(post) {
  const ob = post.obras.map(i => OBRAS[i]).filter(Boolean);
  const imp = post.slides[0]?.texto || '';
  const partes = [];
  const dia = post.slides.find(x => x.tipo === 'No dia a dia');
  if (imp && !post.texto.replace(/\s+/g, ' ').trim().startsWith(imp.replace(/\s+/g, ' ').trim())) partes.push(imp);
  partes.push(post.texto.trim().replace(/\n\s*-{3,}\s*(\n|$)/g, '\n\n'));
  if (dia) partes.push(dia.texto);
  if (post.citacao?.texto && !post.texto.includes(post.citacao.texto)) partes.push(`“${post.citacao.texto}”${post.citacao.ref ? ` (${post.citacao.ref})` : ''}`);
  partes.push(TEMAS[post.temas[0]].perg[0]);
  partes.push(S.perfil.cta || CTAS[0]);
  const cred = [...ob.map(o => `"${o[0]}", de ${o[1]} (${o[2]})`), ...(post.obrasExt || []).map(e => `"${e.titulo}", de ${e.artista}${e.ano ? ' (' + e.ano + ')' : ''}`)];
  if (cred.length) partes.push(post.caminho === 'gemini' ? 'Arte: imagem criada com IA, inspirada em ' + cred.join('; ') + '.' : 'Arte: ' + cred.join('; ') + '.');
  partes.push('— ' + assinatura());
  partes.push(post.hashtags);
  return partes.join('\n\n');
}
/* cena em branco: a imagem interpreta o texto da lâmina */
const cenaDe = s => s?.cena?.trim() || `um momento visual que expresse: "${(s?.texto || '').replace(/\s+/g, ' ').trim().slice(0, 160)}"`;
function promptSlide(post, i) {
  const B = MOVS[post.base], Tq = MOVS[post.toque], sl = post.slides[i], n = post.slides.length, sy = SIMB[sl.simb];
  const ob = post.obras.map(j => OBRAS[j]).filter(Boolean)[0];
  const area = { topo: 'Deixe o terço de cima calmo, escuro e sem detalhes, para o texto que vai por cima.', centro: 'Deixe uma faixa calma no meio, com luz suave e sem detalhes, para o texto que vai por cima.', base: 'Deixe o terço de baixo calmo e sem detalhes, para o texto que vai por cima.' }[sl.layout.pos];
  return [
    `${B.en}${post.toque && post.toque !== post.base ? `, com toques sutis de ${Tq.t}` : ''}.`,
    post.base === 'col' ? `Fundo: uma única cor sólida e lisa, ${post.corFundo || post.pal[0]}. Conteúdo da colagem: ${cenaDe(sl)}${sy ? '; inclua ' + sy[4] : ''}.${post.obras.length || post.obrasExt?.length ? ' Fragmentos tirados de detalhes de: ' + [...post.obras.map(j => OBRAS[j][0] + ', de ' + OBRAS[j][1]), ...(post.obrasExt || []).map(e => e.titulo + ', de ' + e.artista)].slice(0, 3).join('; ') + '.' : ''}` : post.base === 'man' ? `Desenho da mandala: ${(MANDALAS.find(m => m[0] === post.mandala) || MANDALAS[0])[2]}. Conteúdo simbólico dentro da mandala: ${cenaDe(sl)}${sy ? '; ' + sy[4] : ''}. O círculo fica centrado e ocupa cerca de 75% da largura.` : `Cena: ${cenaDe(sl)}.`,
    sy && post.base !== 'man' ? `Elemento simbólico: ${sy[4]}.` : '',
    post.serie ? `Esta imagem faz parte da série "${post.serie}": mantenha a mesma identidade das outras imagens da série (mesmo enquadramento, fundo, técnica e detalhes em ouro).` : '',
    `Clima: ${post.temas.slice(0, 2).map(k => MOOD[k]).join('; ')}.`,
    !ob && i === 0 && post.obrasExt?.length ? `Homenagem à composição de "${post.obrasExt[0].titulo}", de ${post.obrasExt[0].artista}: reinterprete livremente o espírito da obra, sem copiar.` : '',
    ob && i === 0 ? `Homenagem à composição de "${ob[0]}", de ${ob[1]} (${ob[2]}): reinterprete livremente o espírito da obra, sem copiar.` : '',
    `Paleta: ${post.pal.join(', ')}.`,
    S.perfil.ancora,
    n > 1 ? `Esta é a imagem ${i + 1} de ${n} de um carrossel do Instagram: mantenha exatamente a mesma paleta, luz, pincelada e mundo visual das outras.` : '',
    area,
    'Formato vertical, proporção 4:5 (1080x1350 px).',
    'Absolutamente nenhum texto, letra, palavra, número, assinatura, marca-d\'água ou moldura na imagem.'
  ].filter(Boolean).join('\n');
}
function promptSerie(post) {
  return `${post.serie ? `Série: "${post.serie}". ` : ''}Estou criando um carrossel de Instagram coeso, com ${post.slides.length} pinturas, para um psicólogo junguiano. Estilo: ${MOVS[post.base].en}${post.toque !== post.base ? `, com toques sutis de ${MOVS[post.toque].t}` : ''}. Paleta: ${post.pal.join(', ')}. ${S.perfil.ancora}\nVou mandar um pedido por imagem. Mantenha em todas o mesmo mundo visual, paleta, luz e pincelada. Nunca ponha texto, letras ou assinaturas. Formato vertical 4:5. Responda sempre só com a imagem.`;
}
function promptFormato(post, f) {
  const s0 = post.slides[0];
  const base = `${MOVS[post.base].en}${post.toque !== post.base ? `, com toques sutis de ${MOVS[post.toque].t}` : ''}.\nCena: ${cenaDe(s0)}.\nPaleta: ${post.pal.join(', ')}.\n${S.perfil.ancora}`;
  return f === 'story'
    ? `${base}\nO mesmo mundo visual do carrossel, recomposto para um Story do Instagram. Deixe a área central escura e calma, onde vai o adesivo do post, e o quinto de cima calmo para um título curto.\nFormato vertical, proporção 9:16 (1080x1920 px).\nAbsolutamente nenhum texto, letra, palavra, assinatura ou marca-d'água.`
    : `${base}\nCapa de Reels: mantenha a figura principal e todo detalhe importante dentro da área central 3:4, porque a grade do perfil corta em cima e embaixo. Um único ponto focal forte.\nFormato vertical, proporção 9:16 (1080x1920 px).\nAbsolutamente nenhum texto, letra, palavra, assinatura ou marca-d'água.`;
}
function montar(post) {
  const a = analisar(textoDoPost(post));
  post.temas = a.temas.map(t => t.k); post.dirs = a.dirs; post.dirSel = 0;
  post.base = a.dirs[0].base; post.toque = a.dirs[0].toque; post.pal = palDe(post.base, post.toque);
  /* a identidade da série (mandala, artista, movimento, tema, cor…) entra aqui: antes só valia a etiqueta */
  if (post.serie && typeof aplicarSerie === 'function') aplicarSerie(post);
  post.obras = (typeof obrasDaSerie === 'function' && obrasDaSerie(post)) || sugerirObras(post.temas, post.base, post.toque, 1, textoDoPost(post));
  post.slides = gerarSlides(post);
  post.story = { texto: '', layout: { ...LAY('topo', 66), ital: true } };
  post.reels = { texto: post.slides[0].texto, layout: LAY('centro', 72) };
  post.hashtags = gerarTags(post); post.legenda = gerarLegenda(post);
}
function novoPost(texto = '', exemplo = false) {
  const p = { id: uid(), criado: Date.now(), texto, formato: 'carrossel', data: '', status: 'rascunho', notas: '', exemplo };
  if (texto) montar(p); else Object.assign(p, { temas: [], dirs: [], slides: [], obras: [], pal: MOVS.ren.pal, base: 'ren', toque: 'bar', legenda: '', hashtags: '', story: { texto: '', layout: LAY('topo') }, reels: { texto: '', layout: LAY('centro') } });
  return p;
}
function alertas(post) {
  const out = []; const tudo = norm([post.texto, post.legenda, ...post.slides.map(s => s.texto)].join(' '));
  for (const [w, m] of ALERTAS_CFP) if (tudo.includes(norm(w))) out.push(['al', m]);
  if (!S.perfil.crp) out.push(['al', 'Preencha seu CRP em Perfil: a publicidade do psicólogo deve trazer nome e número de registro.']);
  if (!out.length) out.push(['ok', 'Nada de sensível encontrado. Confira sempre: sem promessa de resultado, sem preço, sem expor pacientes (Código de Ética, art. 20).']);
  return [...new Map(out.map(x => [x[1], x])).values()];
}
function dicas(post) {
  const d = [];
  if (post.legenda.length > 2200) d.push(['al', `Legenda com ${post.legenda.length} caracteres: o limite do Instagram é 2.200.`]);
  post.slides.forEach((s, i) => { if (s.texto.length > 220) d.push(['al', `O slide ${i + 1} tem ${s.texto.length} caracteres. Na arte, tente ficar abaixo de 200.`]); });
  if (post.formato === 'unico' && post.texto.length > 170) d.push(['', 'O texto é longo para post único: o carrossel valoriza mais a leitura.']);
  if (post.formato === 'carrossel' && post.slides.length < 3) d.push(['', 'Carrosséis de 3 a 7 imagens costumam reter mais a atenção.']);
  const nt = post.hashtags.split(/\s+/).filter(Boolean).length;
  if (nt > 5) d.push(['', `Você tem ${nt} hashtags. Hoje o Instagram valoriza de 3 a 5, bem específicas.`]);
  d.push(['', 'No Gemini, envie primeiro o "prompt de abertura da série" e gere todas as imagens na mesma conversa: isso mantém a coerência visual.']);
  if (!post.data) d.push(['', 'Este post ainda não tem data. Na Agenda, encaixe-o no próximo horário livre.']);
  return d;
}

/* ============ desenho da arte final ============ */
function recortesDe(post, slot) {
  const si = slotInfo(post, slot); const pos = si?.layout?.pos || 'base';
  if (si?.recortes?.length) return si.recortes;
  return [{ k: '', forma: post.recorte || 'arco', x: .5, y: pos === 'base' ? .42 : pos === 'topo' ? .58 : .5, w: .68, rot: 0 }];
}
function garanteRecortes(post, slot) { const si = slotInfo(post, slot); if (!si.recortes?.length) si.recortes = recortesDe(post, slot).map(r => ({ ...r })); return si.recortes; }
function arranjo(post, slot) {
  const rs = garanteRecortes(post, slot); const pos = slotInfo(post, slot).layout.pos; let sd = seedOf(post.id + slot + Date.now()); const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const zona = pos === 'base' ? [.08, .62] : pos === 'topo' ? [.38, .92] : [.1, .9];
  const n = rs.length;
  rs.forEach((x, i) => { x.w = n === 1 ? .68 : n === 2 ? .48 - i * .06 : .42 - i * .05; x.x = n === 1 ? .5 : .22 + (i % 2) * .56 + (r() - .5) * .08; x.y = zona[0] + (zona[1] - zona[0]) * (n === 1 ? .5 : (i + .5) / n) + (r() - .5) * .05; x.rot = n === 1 ? 0 : Math.round((r() - .5) * 14); });
}
let rAt = 0;
const FMT = { slide: [1080, 1350], story: [1080, 1920], reels: [1080, 1920] };
const slotInfo = (post, slot) => slot === 'story' ? post.story : slot === 'reels' ? post.reels : post.slides[slot];
function quebrar(ctx, txt, max) {
  const out = [];
  for (const par of String(txt).split('\n')) {
    let l = '';
    for (const w of par.split(' ')) { const t = l ? l + ' ' + w : w; if (ctx.measureText(t).width > max && l) { out.push(l); l = w; } else l = t; }
    out.push(l);
  }
  return out;
}
/* carrossel de imagem única: todas as lâminas saem da mesma imagem (a da capa, guardada no slot 0) */
const unica = p => p.formato !== 'unico' && p.unica !== false;
const seq = p => p.formato !== 'unico' && p.carModo === 'sequencia';
const slotImg = (p, slot) => typeof slot === 'number' && unica(p) && !seq(p) && !['versao', 'propria'].includes(p.slides[slot]?.fonte) ? 0 : slot;
const RATIO_CAR = n => n <= 1 ? '4:5' : n === 2 ? '16:9' : '21:9';
async function imagemDaLamina(post, slot) {
  if (typeof slot !== 'number' || !unica(post)) return getImg(`img:${post.id}:${slot}`);
  if (seq(post)) { const o = await getImg(`img:${post.id}:${slot}`); if (o || slot === 0) return o; }
  const m = (await getImg(`img:${post.id}:0`)) || (await getImg(`img:${post.id}:obra`)); /* a obra escolhida também é a imagem do panorama */ if (!m) return null;
  /* o panorama atravessa só as lâminas que usam a obra principal; uma lâmina com outra obra, detalhe, cor ou imagem própria fica fora e o panorama continua nas outras */
  const naPan = x => !x?.fonte && (x?.obraI ?? '') === '', pan = post.slides.map((x, i) => naPan(x) ? i : -1).filter(i => i >= 0);
  const n = Math.max(1, pan.length), s = post.slides[slot] || {}, q = s.quadro || {}, modo = post.carModo || 'panorama', pos = pan.indexOf(slot);
  const W = m.width, H = m.height, ar = 1080 / 1350; let sx, sy, sw, sh;
  if (modo === 'panorama' && !q.modo && pos >= 0) { /* faixas contíguas e exatas; enquadramento livre (post.panQ: z = aproximação, x/y = centro) */
    const pq = post.panQ || {}, R0 = Math.min(W, H * ar * n), z = pq.z || 1, Rw = R0 / z, Rh = Rw / (ar * n);
    let cx = (pq.x ?? .5) * W, cy = (pq.y ?? .5) * H;
    cx = Rw <= W ? Math.max(Rw / 2, Math.min(W - Rw / 2, cx)) : W / 2; cy = Rh <= H ? Math.max(Rh / 2, Math.min(H - Rh / 2, cy)) : H / 2;
    sw = Rw / n; sh = Rh; sx = cx - Rw / 2 + pos * sw; sy = cy - Rh / 2;
    if (sx < -0.01 || sy < -0.01 || sx + sw > W + 0.01 || sy + sh > H + 0.01) { /* afastado além da obra: completa com a cor de fundo */
      const k = Math.min(1, 1600 / sh), c = document.createElement('canvas'); c.width = Math.round(sw * k); c.height = Math.round(sh * k); const x = c.getContext('2d');
      x.fillStyle = post.corFundo || post.pal?.[0] || '#1c1a18'; x.fillRect(0, 0, c.width, c.height); x.drawImage(m, -sx * k, -sy * k, W * k, H * k); return c; } }
  else { const inteira = (q.modo || (slot === 0 ? 'inteira' : 'detalhe')) === 'inteira', z = inteira ? 1 : (q.z || 2);
    sh = Math.min(H, W / ar) / z; sw = sh * ar; const cx = (q.x ?? DET_POS[slot % DET_POS.length][0]) * W, cy = (q.y ?? DET_POS[slot % DET_POS.length][1]) * H;
    sx = Math.max(0, Math.min(W - sw, cx - sw / 2)); sy = Math.max(0, Math.min(H - sh, cy - sh / 2)); }
  const c = document.createElement('canvas'); c.width = Math.round(sw); c.height = Math.round(sh); c.getContext('2d').drawImage(m, sx, sy, sw, sh, 0, 0, c.width, c.height); return c;
}
const DET_POS = [[.5, .5], [.3, .35], [.7, .4], [.35, .7], [.65, .7], [.5, .3], [.5, .65], [.2, .5]];
async function desenhar(cv, post, slot, escala = 1, guia = false) {
  const [W0, H0] = FMT[typeof slot === 'number' ? 'slide' : slot]; const W = Math.round(W0 * escala), H = Math.round(H0 * escala);
  cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  let img = await imagemDaLamina(post, slot);
  if (!img && typeof slot !== 'number') img = await getImg(`img:${post.id}:0`);
  const si = slotInfo(post, slot);
  if (post.base === 'col' && (post.recorte || 'arco') !== 'livre') {
    ctx.fillStyle = post.corFundo || post.pal[0]; ctx.fillRect(0, 0, W, H);
    for (const [n, r] of recortesDe(post, slot).entries()) {
      const im = r.k ? await getImg(`img:${post.id}:${slot}:${r.k}`) : img;
      const fw = r.w * W, fh = r.forma === 'circulo' ? fw : fw * 1.28;
      ctx.save(); ctx.translate(r.x * W, r.y * H); ctx.rotate((r.rot || 0) * Math.PI / 180);
      ctx.beginPath();
      if (r.forma === 'arco') { ctx.moveTo(-fw / 2, -fh / 2 + fw / 2); ctx.arc(0, -fh / 2 + fw / 2, fw / 2, Math.PI, 0); ctx.lineTo(fw / 2, fh / 2); ctx.lineTo(-fw / 2, fh / 2); ctx.closePath(); }
      else if (r.forma === 'circulo') ctx.arc(0, 0, fw / 2, 0, 7);
      else if (r.forma === 'rasgado') { let sd = seedOf(post.id + slot + n); const rr = () => (sd = sd * 16807 % 2147483647) / 2147483647; ctx.moveTo(-fw / 2, -fh / 2); for (let x = -fw / 2; x <= fw / 2; x += fw / 14) ctx.lineTo(x, -fh / 2 + rr() * fh * .03); for (let y = -fh / 2; y <= fh / 2; y += fh / 16) ctx.lineTo(fw / 2 - rr() * fw * .03, y); for (let x = fw / 2; x >= -fw / 2; x -= fw / 14) ctx.lineTo(x, fh / 2 - rr() * fh * .03); for (let y = fh / 2; y >= -fh / 2; y -= fh / 16) ctx.lineTo(-fw / 2 + rr() * fw * .03, y); ctx.closePath(); }
      else ctx.rect(-fw / 2, -fh / 2, fw, fh);
      ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30 * escala; ctx.shadowOffsetY = 12 * escala; ctx.fillStyle = '#000'; ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.clip();
      if (im) { const k = Math.max(fw / im.width, fh / im.height); ctx.drawImage(im, -im.width * k / 2 + (r.dx || 0) * fw, -im.height * k / 2 + (r.dy || 0) * fh, im.width * k, im.height * k); }
      else { ctx.translate(-fw / 2, -fh / 2); pintar(ctx, fw, fh, MOVS[post.toque]?.pal || post.pal, seedOf(post.id + slot + n)); }
      ctx.restore();
    }
  } else if (img) { const k = Math.max(W / img.width, H / img.height); ctx.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k); }
  else pintar(ctx, W, H, post.pal, seedOf(post.id + slot));
  const panC = typeof slot === 'number' && post.formato !== 'unico' && unica(post) && !seq(post) && (post.carModo || 'panorama') === 'panorama' && post.base !== 'col' && img;
  if (panC && post.slides.some(x => x.layout?.veu)) { ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.fillRect(0, 0, W, H); } /* panorama: véu uniforme em todas as lâminas, para a emenda não aparecer */
  if (!si) return;
  const txt = slot === 'story' ? (si.texto || post.slides[0]?.texto || '') : si.texto;
  const L = si.layout; if (!txt) return guiaReels();
  const fs = L.tam * W / 1080; const fonte = S.perfil.fonte;
  try { await document.fonts.load(`${L.ital ? 'italic ' : ''}500 ${Math.round(fs)}px "${fonte}"`); } catch (e) {}
  ctx.font = `${L.ital ? 'italic ' : ''}500 ${fs}px "${fonte}", Georgia, serif`;
  const mx = W * .1, lines = quebrar(ctx, txt, W - mx * 2), lh = fs * 1.16, bh = lines.length * lh;
  const y0 = L.pos === 'topo' ? H * (slot === 'story' ? .1 : .08) : L.pos === 'centro' ? (H - bh) / 2 : H * .92 - bh;
  if (L.veu && !panC) {
    let g;
    if (L.pos === 'base') { g = ctx.createLinearGradient(0, y0 - H * .22, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.72)'); ctx.fillStyle = g; ctx.fillRect(0, y0 - H * .22, W, H); }
    else if (L.pos === 'topo') { g = ctx.createLinearGradient(0, 0, 0, y0 + bh + H * .18); g.addColorStop(0, 'rgba(0,0,0,.72)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y0 + bh + H * .18); }
    else { g = ctx.createLinearGradient(0, y0 - H * .15, 0, y0 + bh + H * .15); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, y0 - H * .15, W, bh + H * .3); }
  }
  let cor = { claro: '#f4eee2', escuro: '#15120f', ouro: '#e6c47c' }[L.cor];
  if (!cor) {
    if (L.veu) cor = '#f4eee2';
    else { const d = ctx.getImageData(mx, Math.max(0, y0), W - mx * 2, Math.max(1, Math.min(bh, H - y0))).data; let s = 0, n = 0; for (let i = 0; i < d.length; i += 64) { s += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]; n++; } cor = s / n / 255 > .58 ? '#15120f' : '#f4eee2'; }
  }
  ctx.fillStyle = cor; ctx.textBaseline = 'top'; ctx.textAlign = L.alin === 'left' ? 'left' : 'center';
  if (cor !== '#15120f') { ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = fs * .25; }
  const x = L.alin === 'left' ? mx : W / 2;
  lines.forEach((l, i) => ctx.fillText(l, x, y0 + i * lh));
  ctx.shadowBlur = 0;
  guiaReels();
  function guiaReels() {
    if (!guia || slot !== 'reels') return;
    const gh = W * 4 / 3; ctx.setLineDash([12 * escala, 10 * escala]); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3 * escala;
    ctx.strokeRect(4, (H - gh) / 2, W - 8, gh); ctx.setLineDash([]);
  }
}
async function exportar(post, slots) {
  const pasta = `${post.data || 'sem-data'} ${slug(post.slides[0]?.texto || post.texto)}`;
  const cv = document.createElement('canvas'); let ult = '';
  for (const s of slots) {
    await desenhar(cv, post, s, 1);
    const nome = typeof s === 'number' ? `${String(s + 1).padStart(2, '0')}-carrossel.png` : `${s}.png`;
    try { ult = await salvar(pasta, nome, cv.toDataURL('image/png').split(',')[1]); } catch (e) { toast('Erro ao salvar: ' + e); return; }
  }
  try { await salvar(pasta, 'legenda.txt', b64txt(post.legenda)); } catch (e) {}
  toast(T ? 'Salvo em Documentos › Ateliê Psi › ' + pasta : 'Arquivos baixados');
  return ult;
}

/* ============ agenda ============ */
function slots(semanas = 8) {
  const out = []; const d = new Date(); d.setHours(0, 0, 0, 0);
  for (let i = 0; i < semanas * 7; i++) { const x = new Date(d); x.setDate(d.getDate() + i); if (S.perfil.dias.includes(x.getDay())) out.push(ymd(x)); }
  return out;
}
const proximoLivre = () => slots(26).find(s => !S.posts.some(p => p.data === s));

/* ============ views ============ */
const V = {};
const chipsTemas = post => post.temas.map(k => `<span class="chip">${esc(TEMAS[k].n)}</span>`).join('');
/* miniatura da obra INTEIRA (sem cortar); usada em todo lugar onde uma obra aparece */
function miniObra(titulo, amp) {
  let c = amp || (typeof CUR !== 'undefined' && CUR[titulo]) || null;
  /* curada sem dados próprios: usa a mesma obra no acervo (OBRAS_AMP), que já tem miniatura embutida */
  if (!c?.q) { const i = OBRAS.findIndex(o => o[0] === titulo), j = i < 0 || typeof OBRAS_AMP === 'undefined' ? null : OBRAS_AMP[i]; if (j != null && typeof AMP !== 'undefined' && AMP[j]?.q) c = AMP[j]; }
  if (!c?.q) { const i = OBRAS.findIndex(o => o[0] === titulo); return i < 0 ? '' : `<img class="mini-obra" data-busca-obra="${i}" alt="${esc(titulo)}" style="background:#0a090b">`; }
  return `<img class="mini-obra" src="miniaturas/${esc(c.q)}.webp" data-remoto2="${esc(typeof urlCommons === 'function' ? urlCommons(c, 330) : '')}" alt="${esc(titulo)}" loading="lazy" style="background:${esc(c.bg || '#0a090b')}">`;
}
/* imagem que não carregou: fica um quadro com o título no lugar, e a obra continua na lista */
function quadroSemImagem(im, titulo) {
  if (!im?.isConnected) return;
  const t = titulo || im.getAttribute('alt') || (im.dataset.amp != null && typeof AMP !== 'undefined' ? AMP[+im.dataset.amp]?.t : '') || 'Obra sem imagem';
  const q = document.createElement('div'); q.className = (im.className || '') + ' mini-falta'; q.setAttribute('role', 'img'); q.setAttribute('aria-label', t); q.title = t;
  for (const k of Object.keys(im.dataset)) if (!/^(remoto2?|fase|tentou|t2|buscando)$/.test(k)) q.dataset[k] = im.dataset[k];
  q.innerHTML = `<span>${esc(t)}</span>`; im.replaceWith(q);
}
/* obras curadas sem miniatura embutida: pede ao Wikimedia a miniatura em 330 px (não a imagem em alta),
   no máximo 2 por vez, um pedido só por obra; o endereço fica guardado. Se não vier, fica o quadro com o título. */
const _miniCur = { ativos: 0, fila: [], emCurso: new Map() };
const _miniVez = () => new Promise(ok => { if (_miniCur.ativos < 2) { _miniCur.ativos++; ok(); } else _miniCur.fila.push(ok); });
const _miniSai = () => { const n = _miniCur.fila.shift(); if (n) n(); else _miniCur.ativos--; };
function miniaturaCurada(o) {
  if (_miniCur.emCurso.has(o[0])) return _miniCur.emCurso.get(o[0]);
  const pr = (async () => {
    const c = (typeof CUR !== 'undefined' && CUR[o[0]]) || {};
    if (c.f && c.h) return urlCommons(c, 330);
    const ck = 'wmm:' + o[0], g = await kvGet(ck); if (g) return g;
    await _miniVez();
    try {
      const sob = norm(o[1].split(' ').pop());
      const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(o[5] + ' ' + o[1].split(' ').pop())}&prop=imageinfo&iiprop=url&iiurlwidth=330`;
      const j = await (await fetch(u)).json();
      /* só aceita arquivo que traga o sobrenome do artista no nome, para não pegar outra obra */
      const pg = Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index).find(p => norm(p.title).includes(sob));
      const url = pg?.imageinfo?.[0]?.thumburl;
      if (!url || !/^https:\/\//.test(url)) throw new Error('sem imagem');
      await kvSet(ck, url); return url;
    } finally { _miniSai(); }
  })();
  _miniCur.emCurso.set(o[0], pr); pr.catch(() => _miniCur.emCurso.delete(o[0]));
  return pr;
}
new MutationObserver(() => { for (const im of document.querySelectorAll('img[data-busca-obra]:not([data-buscando])')) { im.dataset.buscando = 1; const o = OBRAS[+im.dataset.buscaObra]; if (!o) { quadroSemImagem(im); continue; } miniaturaCurada(o).then(u => { im.dataset.fase = 'remoto'; im.src = u; }).catch(() => quadroSemImagem(im, o[0])); } }).observe(document.body, { childList: true, subtree: true });
document.addEventListener('error', e => { const im = e.target; if (!im.classList?.contains('mini-obra')) return; if (im.dataset.remoto2 && !im.dataset.t2) { im.dataset.t2 = 1; im.src = im.dataset.remoto2; } else quadroSemImagem(im); }, true);
const sw = pal => `<div class="sw">${pal.map(c => `<span style="background:${c}"></span>`).join('')}</div>`;
const optPosts = () => S.posts.map(p => `<option value="${p.id}" ${p.id === P()?.id ? 'selected' : ''}>${esc((p.data ? fmtD(p.data) + ' · ' : '') + (p.slides[0]?.texto || p.texto || 'Post sem texto').slice(0, 60))}</option>`).join('');
/* Cartão do post: miniatura da 1ª lâmina, primeira frase, data e status; ‹ › passa de post; clique abre a lista com miniaturas */
let cpAberto = false;
const frase1 = p => { const t = (p.slides[0]?.texto || p.texto || '').trim(); if (!t) return 'Post sem texto'; const m = t.match(/^[^.!?\n]+[.!?]?/); return (m ? m[0] : t).slice(0, 90); };
const etqStatus = p => `<span class="etq st-${esc(p.status || 'rascunho')}">${esc(p.status || 'rascunho')}</span>`;
function cartaoPost() {
  const p = P(); if (!p) return '';
  const i = S.posts.findIndex(x => x.id === p.id), n = S.posts.length;
  return `<div class="cpost">
    <button class="cp-seta" data-act="postPassa" data-d="-1" title="Post anterior">‹</button>
    <button class="cp-corpo" data-act="postLista" title="Escolher outro post">${p.slides.length ? `<canvas data-capa="${p.id}"></canvas>` : '<span class="cp-vazio"></span>'}
      <span class="cp-txt"><b>${esc(frase1(p))}</b><span class="peq mut">${p.data ? esc(fmtD(p.data)) + ' · ' : 'sem data · '}${etqStatus(p)} <span class="cp-n">${i + 1}/${n}</span></span></span><span class="cp-abre">▾</span></button>
    <button class="cp-seta" data-act="postPassa" data-d="1" title="Próximo post">›</button>
    <button class="cp-seta cp-lixo" data-act="postExclui" title="Excluir este post"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg></button>
    ${cpAberto ? `<div class="cp-lista">${S.posts.map(x => `<button class="cp-item ${x.id === p.id ? 'on' : ''}" data-act="postEscolhe" data-id="${x.id}">${x.slides.length ? `<canvas data-capa="${x.id}"></canvas>` : '<span class="cp-vazio"></span>'}<span class="cp-txt"><b>${esc(frase1(x))}</b><span class="peq mut">${x.data ? esc(fmtD(x.data)) + ' · ' : 'sem data · '}${etqStatus(x)}</span></span></button>`).join('')}</div>` : ''}
  </div>`;
}

V.inicio = () => {
  const hj = ymd(new Date());
  const prox = S.posts.filter(p => p.data && p.data >= hj && p.status !== 'publicado').sort((a, b) => a.data.localeCompare(b.data));
  const p = prox[0];
  const sl = slots(1).concat(slots(2)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
  const pend = S.posts.filter(x => x.status === 'rascunho' && x.texto).length;
  const nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  return `<div class="topo"><div><h1>Bom trabalho, ${esc((S.perfil.nome || '').split(' ')[0] || 'Arthur')}</h1><p>Arte e psicologia mais perto das pessoas. Aqui está o que vem pela frente.</p></div>
    <div class="linha"><button class="pri" data-act="novoIr">Novo post</button></div></div>
  <div class="inicio">
    <section class="pan destaque">${p ? `<canvas data-capa="${p.id}" class="capaG"></canvas><div><span class="chip"><b>Próximo post</b> ${esc(fmtD(p.data))} · ${esc(S.perfil.hora)}</span>
      <h2 style="margin:12px 0 6px">${esc(p.slides[0]?.texto || p.texto)}</h2><p class="mut peq">${esc(MOVS[p.base].n)}${p.serie ? ' · série ' + esc(p.serie) : ''} · ${p.slides.length} ${p.slides.length > 1 ? 'imagens' : 'imagem'}</p>
      <ul class="check" id="chk" data-id="${p.id}"><li class="ok">Texto escrito</li><li data-k="img">Imagens</li><li class="${p.legenda ? 'ok' : ''}">Legenda</li><li class="${alertas(p).some(x => x[0] === 'al') ? '' : 'ok'}">Checagem ética</li><li class="${p.status === 'pronto' ? 'ok' : ''}">Marcado como pronto</li></ul>
      <div class="linha" style="margin-top:14px"><button class="pri" data-act="abrePost" data-id="${p.id}">Continuar na montagem</button><button data-act="abreAtelie" data-id="${p.id}">Editar texto</button></div></div>`
      : `<div><h2>Nenhum post agendado</h2><p class="mut" style="margin-top:6px">Crie um post no Ateliê e encaixe-o na Agenda.</p></div>`}</section>
    <section class="pan"><h3>Próximos horários</h3>${sl.map(d => { const x = S.posts.find(y => y.data === d); return `<div class="slot ${x ? '' : 'vazio'}" style="margin-top:8px">${x ? `<canvas data-capa="${x.id}"></canvas>` : ''}<span class="dt">${esc(nomes[parseD(d).getDay()])}, ${esc(parseD(d).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }))}</span><span class="peq mut corta">${x ? esc(x.slides[0]?.texto || x.texto) : 'livre'}</span></div>`; }).join('')}
      <div class="linha" style="margin-top:12px"><button class="mini" data-act="irPara" data-v="agenda">Abrir agenda</button></div></section>
    <section class="pan"><h3>Números do ateliê</h3><div class="nums2"><div><b>${S.posts.filter(x => x.status === 'publicado').length}</b><span>publicados</span></div><div><b>${pend}</b><span>rascunhos</span></div><div><b>${(typeof AMP !== 'undefined' && AMP.length ? ampTotal() : OBRAS.length).toLocaleString('pt-BR')}</b><span>obras no acervo</span></div></div>
      <p class="peq mut" style="margin-top:12px">Ritmo: ${S.perfil.dias.map(d => nomes[d]).join(' e ')}, às ${esc(S.perfil.hora)}.</p></section>
  </div>`;
};
V.atelie = () => {
  const p = P();
  const sug = p.texto ? sugerirObras(p.temas, p.base, p.toque, 8) : [];
  const obrasSel = [...new Set([...p.obras, ...sug])];
  return `
  <div class="topo"><div><h1>Ateliê</h1><p>Do texto à arte, em quatro passos.</p></div>
    <div class="linha">${cartaoPost()}<button data-act="novo">Novo post</button></div></div>
  <div class="grid2">
    <div>
      <section class="pan">
        <div class="passo"><i>1.</i><h2>O texto</h2></div>
        <div class="seg" style="margin-bottom:10px">${['carrossel', 'unico'].map(f => `<button data-act="formato" data-v="${f}" class="${p.formato === f ? 'on' : ''}">${f === 'unico' ? 'Post único' : 'Carrossel'}</button>`).join('')}</div>
        <div class="linha" style="margin-bottom:10px"><label for="serie" style="margin:0">Série</label><select id="serie" style="width:auto;flex:1"><option value="">Post avulso</option>${S.perfil.series.map(x => `<option ${p.serie === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>${p.serie && p.texto ? `<button class="mini sec" data-act="fixaSerie" title="Os próximos posts desta série nascem com o mesmo estilo, paleta e fundo">Fixar estilo na série</button>` : ''}</div>
        ${p.serie ? `<p class="peq mut" style="margin:-4px 0 10px">Série de ${esc(SERIE_TIPOS[cfgSerie(p.serie).tipo][0].toLowerCase())}${nomeValor(cfgSerie(p.serie)) ? ': ' + esc(nomeValor(cfgSerie(p.serie))) : ''}${p.fundoObra ? ` · fundo de “${esc(p.fundoObra.titulo)}”` : ''}</p>` : ''}
        <textarea id="texto" rows="9" spellcheck="true" lang="pt-BR" placeholder="Escreva aqui a reflexão, a poesia ou a frase...">${esc(p.texto)}</textarea>
        <div class="linha" style="margin-top:10px"><button class="pri" data-act="analisar">Extrair temas e obras</button><button data-act="corrigir">Corrigir português</button>${S.perfil.geminiKey ? '<button data-act="ideias">Ideias do Gemini</button>' : ''}<span class="mut peq" id="cont">${p.texto.length} caracteres</span></div>
        <div class="corr" id="corr"></div>
        ${p.texto ? `<label>Temas do post <span class="peq mut">(${p.temasFix ? 'escolhidos por você' : 'encontrados no texto'}; edite à vontade)</span></label><div class="linha">${p.temas.map(k => TEMAS[k] ? `<button class="mini sec" data-act="temaTira" data-k="${k}">${esc(TEMAS[k].n)} ✕</button>` : '').join('')}<select id="temaAdd" style="width:auto"><option value="">+ tema</option>${Object.entries(TEMAS).filter(([k]) => !p.temas.includes(k)).sort((x, y) => x[1].n.localeCompare(y[1].n, 'pt')).map(([k, t]) => `<option value="${k}">${esc(t.n)}</option>`).join('')}</select>${p.temasFix ? `<button class="mini sec" data-act="temaAuto">↻ do texto</button>` : ''}</div>` : ''}
        <label for="notas">Anotações deste post</label>
        <textarea id="notas" rows="3" placeholder="Ideias, referências, lembretes...">${esc(p.notas)}</textarea>
      </section>
      ${p.texto ? `<section class="pan"><div class="passo"><i>5.</i><h2>Legenda</h2></div>
        <textarea id="legenda" rows="12">${esc(p.legenda)}</textarea>
        <div class="linha" style="margin-top:8px"><button data-act="copLeg">Copiar legenda</button><button class="sec" data-act="refLeg">Refazer com os dados atuais</button></div>
        <label for="tags">Hashtags</label><input id="tags" value="${esc(p.hashtags)}">
      </section>
      <section class="pan"><div class="passo"><i>6.</i><h2>Dicas e ética</h2></div>
        ${[...alertas(p), ...dicas(p)].map(([c, m]) => `<div class="dica ${c}">${esc(m)}</div>`).join('')}
      </section>` : ''}
    </div>
    <div>${p.texto ? `
      <section class="pan"><div class="passo"><i>2.</i><h2>Direção artística</h2></div>
        <div class="dirs">${p.dirs.map((d, i) => `<button class="dir ${p.dirSel === i ? 'on' : ''}" data-act="dir" data-i="${i}"><canvas data-pint="${d.base}|${d.toque}|${i}"></canvas><div><b>${esc(MOVS[d.base].n)}</b><span class="peq mut">com toque ${esc(MOVS[d.toque].n.toLowerCase())}</span><p class="peq mut" style="margin-top:4px">${esc(d.por)}</p></div></button>`).join('')}</div>
        <div class="linha" style="margin-top:12px"><label style="margin:0">Ajuste livre:</label>
          <select id="base" style="width:auto">${Object.entries(MOVS).map(([k, m]) => `<option value="${k}" ${p.base === k ? 'selected' : ''}>Base: ${esc(m.n)}</option>`).join('')}</select>
          <select id="toque" style="width:auto">${Object.entries(MOVS).map(([k, m]) => `<option value="${k}" ${p.toque === k ? 'selected' : ''}>Toque: ${esc(m.n)}</option>`).join('')}</select></div>
        <p class="peq mut" style="margin-top:8px">${esc(MOVS[p.base].d)}. Referências: ${esc(MOVS[p.base].artistas)}.</p>
        ${p.base === 'man' ? `<label>Tipo de mandala</label><div class="linha">${MANDALAS.map(m => `<button class="mini ${(p.mandala || 'flor') === m[0] ? 'pri' : ''}" data-act="mandala" data-v="${m[0]}">${esc(m[1])}</button>`).join('')}</div>` : ''}
      </section>
      <section class="pan"><div class="passo"><i>3.</i><h2>Obras de referência</h2></div>
        <p class="peq mut" style="margin-bottom:10px">Marque as que inspiram este post: entram no prompt (como homenagem, sem cópia) e nos créditos da legenda. Abra no Arts &amp; Culture para ver em alta resolução.</p>
        <div class="obras">${obrasSel.map(i => { const o = OBRAS[i]; return `<div class="obra ${p.obras.includes(i) ? 'on' : ''}"><b>${esc(o[0])}</b><span class="peq mut">${esc(o[1])}, ${o[2]}</span><div class="linha"><button class="mini ${p.obras.includes(i) ? 'pri' : ''}" data-act="obra" data-i="${i}">${p.obras.includes(i) ? 'Usando' : 'Usar'}</button><button class="mini sec" data-act="ficha" data-i="${i}">Ver detalhes</button><button class="mini sec" data-act="arts" data-q="${esc(o[5])}">Arts &amp; Culture</button></div></div>`; }).join('')}</div>
      </section>
      <section class="pan"><div class="passo"><i>4.</i><h2>Roteiro para o Gemini</h2></div>
        <div class="tira">${p.slides.map((s, i) => `<figure><canvas data-tira="${i}"></canvas><figcaption>${i + 1}. ${esc(s.tipo)}</figcaption></figure>`).join('')}</div>
        <div class="linha" style="margin-bottom:12px">${T ? '<button class="pri" data-act="envSerie">1. Enviar abertura da série ao Gemini</button><button data-act="copSerie">Copiar abertura</button>' : '<button class="pri" data-act="copSerie">1. Copiar prompt de abertura da série</button>'}<button data-act="gemini">Abrir Gemini</button></div>
        ${p.slides.map((s, i) => `<div class="slide"><header><b>${i + 1}. ${esc(s.tipo)}</b><span class="linha">${T ? `<button class="mini pri" data-act="envSl" data-i="${i}">Enviar ao Gemini</button>` : ''}<button class="mini" data-act="copSl" data-i="${i}">Copiar prompt ${i + 1}</button></span></header>
          <label style="margin-top:0">Texto na arte</label><textarea rows="2" data-sl="${i}" data-f="texto">${esc(s.texto)}</textarea>
          <label>O que aparece na imagem <span class="peq mut">(opcional; em branco, a imagem interpreta o texto)</span></label><input data-sl="${i}" data-f="cena" value="${esc(s.cena)}">
          <label>Símbolo</label><select data-sl="${i}" data-f="simb"><option value="">nenhum</option>${[...SIMBOLOS].sort((x, y) => x[1].localeCompare(y[1], 'pt')).map(y => `<option value="${y[0]}" ${s.simb === y[0] ? 'selected' : ''}>${esc(y[1])}</option>`).join('')}</select>
          <details><summary>Ver prompt</summary><div class="prompt" id="pr${i}">${esc(promptSlide(p, i))}</div></details></div>`).join('')}
        <div class="linha" style="margin-top:12px"><button data-act="copStory">Copiar prompt do Story</button><button data-act="copReels">Copiar prompt da capa de Reels</button><button data-act="addSl">Adicionar slide</button>${p.slides.length > 1 ? '<button class="sec" data-act="rmSl">Remover último</button>' : ''}</div>
        <div class="linha" style="margin-top:16px"><button class="pri" data-act="irMont">Ir para a montagem</button></div>
      </section>` : ''}
    </div>
  </div>`;
};

let mSlot = 0;
V.montagem = () => {
  const p = P(); if (!p.slides.length) return `<div class="vazio-st"><h2>Nenhum slide ainda</h2><p>Crie o post no Ateliê primeiro.</p></div>`;
  if (typeof mSlot === 'number' && mSlot >= p.slides.length) mSlot = 0;
  const si = slotInfo(p, mSlot), L = si.layout;
  const abas = [...p.slides.map((s, i) => [i, `${i + 1}`]), ['story', 'Story'], ['reels', 'Capa Reels']];
  return `<div class="topo"><div><h1>Montagem</h1><p>A arte final de cada lâmina.</p></div>
    <div class="linha">${cartaoPost()}
    <select id="status" style="width:auto">${['rascunho', 'publicado'].map(s => `<option ${p.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select><button data-act="novo">Novo post</button></div></div>
  <div class="mont">
    <div class="palco"><canvas id="cv"></canvas></div>
    <div class="pan">
      <div class="abas">${abas.map(([k, n]) => `<button class="mini ${k === mSlot ? 'on' : ''}" data-act="slot" data-k="${k}" title="${typeof k === 'number' || /^\d+$/.test(k) ? 'Ver a lâmina ' + n : k === 'story' ? 'Versão para o Story' : 'Capa para o Reels'}">${n}</button>`).join('')}</div>
      <div class="solta" id="solta" tabindex="0">Solte aqui a imagem do Gemini<br><span class="peq">ou clique para escolher</span><input type="file" id="arq" accept="image/*" hidden></div>
      <div class="linha" style="margin-top:8px">${S.perfil.geminiKey ? '<button class="mini pri" data-act="gerarImg">Gerar aqui com Gemini</button>' : ''}${T ? '<button class="mini pri" data-act="trazerImg">Trazer imagem do Gemini</button>' : ''}${T ? '<button class="mini" data-act="envAtual">Enviar prompt ao Gemini</button>' : ''}<button class="mini" data-act="copAtual">Copiar prompt</button><button class="mini" data-act="gemini">Abrir Gemini</button><button class="mini sec" data-act="tiraImg">Remover imagem</button></div>
      ${p.base === 'col' ? `<label>Cor do fundo</label><div class="linha">${[...new Set([...CORES_SOLIDAS, ...p.pal])].map(c => `<button class="corb ${p.corFundo === c ? 'on' : ''}" data-act="corFundo" data-v="${c}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('')}<input type="color" id="corLivre" value="${esc(p.corFundo || '#b8452f')}" style="width:44px;height:36px;padding:2px"></div>
      ${(p.recorte || 'arco') === 'livre' ? `<div class="linha" style="margin-top:10px"><button class="mini" data-act="recorte" data-v="arco">Voltar à colagem</button></div>` : (() => { const rs = recortesDe(p, mSlot); if (rAt >= rs.length) rAt = 0; const r = rs[rAt]; return `
      <label>Recortes da colagem</label><div class="linha">${rs.map((x, i) => `<button class="mini ${i === rAt ? 'pri' : ''}" data-act="rSel" data-i="${i}">${i === 0 && !x.k ? 'Principal' : 'Recorte ' + (i + 1)}</button>`).join('')}<button class="mini sec" data-act="rAdd">+ Arquivo</button><input type="file" id="arqRec" accept="image/*" hidden></div>
      ${[...p.obras.map(j => ['c', j, OBRAS[j][0]]), ...(p.obrasExt || []).map((e, j) => ['e', j, e.titulo])].length ? `<div class="linha" style="margin-top:6px"><span class="peq mut">+ obra real:</span>${p.obras.map(j => `<button class="mini sec" data-act="rObra" data-i="${j}">${esc(OBRAS[j][0].slice(0, 26))}</button>`).join('')}</div>` : ''}
      <label>Forma</label><div class="seg">${[['arco', 'Arco'], ['retangulo', 'Retângulo'], ['circulo', 'Círculo'], ['rasgado', 'Rasgado']].map(([v, n]) => `<button data-act="rForma" data-v="${v}" class="${r.forma === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <div class="sl4">${[['x', 'Horizontal', 0, 100], ['y', 'Vertical', 0, 100], ['w', 'Tamanho', 15, 100], ['rot', 'Rotação', -30, 30], ['dx', 'Enquadrar ↔', -40, 40], ['dy', 'Enquadrar ↕', -40, 40]].map(([k, n, a, b]) => `<label>${n}<input type="range" data-rec="${k}" min="${a}" max="${b}" value="${k === 'rot' ? (r.rot || 0) : Math.round((r[k] || 0) * 100)}"></label>`).join('')}</div>
      <div class="linha" style="margin-top:8px"><button class="mini" data-act="rArranjo">Arranjo automático</button>${rs.length > 1 ? '<button class="mini sec" data-act="rDel">Remover este recorte</button>' : ''}<button class="mini sec" data-act="recorte" data-v="livre">Tela cheia</button></div>`; })()}` : ''}
      <label for="mtxt">Texto</label><textarea id="mtxt" rows="4">${esc(si.texto)}</textarea>
      <label>Posição</label><div class="seg">${[['topo', 'Topo'], ['centro', 'Centro'], ['base', 'Base']].map(([v, n]) => `<button data-act="lay" data-f="pos" data-v="${v}" class="${L.pos === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label>Alinhamento</label><div class="seg">${[['center', 'Centro'], ['left', 'Esquerda']].map(([v, n]) => `<button data-act="lay" data-f="alin" data-v="${v}" class="${L.alin === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label>Cor do texto</label><div class="seg">${[['auto', 'Automática'], ['claro', 'Marfim'], ['escuro', 'Escura'], ['ouro', 'Ouro']].map(([v, n]) => `<button data-act="lay" data-f="cor" data-v="${v}" class="${L.cor === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label for="tam">Tamanho da letra: <span id="tamv">${L.tam}</span></label><input type="range" id="tam" min="30" max="120" value="${L.tam}">
      <div class="linha" style="margin-top:12px"><label class="linha" style="margin:0;color:var(--ink)"><input type="checkbox" id="veu" style="width:auto" ${L.veu ? 'checked' : ''}> Véu escuro atrás do texto</label>
      <label class="linha" style="margin:0;color:var(--ink)"><input type="checkbox" id="ital" style="width:auto" ${L.ital ? 'checked' : ''}> Itálico</label></div>
      <div class="linha" style="margin-top:18px"><button class="pri" data-act="expUm" title="Salva a imagem desta lâmina em Documentos › Ateliê Psi">Salvar esta imagem</button><button data-act="expTodos" title="Salva todas as imagens e a legenda em Documentos › Ateliê Psi">Salvar todas as imagens</button></div>
      <div class="linha" style="margin-top:8px"><button data-act="copLeg">Copiar legenda</button><button data-act="insta">Abrir Instagram</button>${T ? '<button class="sec" data-act="pasta">Abrir pasta</button>' : ''}</div>
      <p class="peq mut" style="margin-top:10px">${mSlot === 'reels' ? 'A linha tracejada mostra o recorte 3:4 que aparece no grid do perfil.' : mSlot === 'story' ? 'Sem imagem própria, o Story usa a imagem do slide 1. Ao compartilhar o post no Story, o Instagram coloca o adesivo no centro.' : 'Formato 4:5 (1080 × 1350), o maior espaço no feed.'}</p>
    </div>
  </div>`;
};

let fSerie = '';
V.feed = () => {
  const pf = S.perfil;
  const chave = p => p.data || (p.status === 'publicado' ? '0000' : '9999');
  const lista = [...S.posts].filter(p => (!fSerie || p.serie === fSerie) && (p.status === 'publicado' || (p.texto || '').trim() || p.slides.some(s => (s.texto || '').trim()))).sort((a, b) => chave(b).localeCompare(chave(a)) || b.criado - a.criado);
  return `<div class="topo"><div><h1>Feed</h1><p>Simulação do perfil: veja como cada novo post conversa com os outros antes de publicar. Clique numa imagem para editar.</p></div>
    <div class="linha"><select id="fSerie" style="width:auto"><option value="">Todas as séries</option>${S.perfil.series.map(x => `<option ${fSerie === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select><button data-act="importar">Importar posts já publicados</button><input type="file" id="arqPub" accept="image/*" multiple hidden><button class="pri" data-act="perfilReal">Ver meu perfil real</button></div></div>
  <p class="mut peq" style="margin:-8px 0 16px">Importe os posts que já estão no Instagram: escolha todas as imagens de uma vez. Na tela seguinte você junta as de cada carrossel e define a ordem das imagens e dos posts. O simulador mostra os novos por cima, como ficará de verdade.</p>
  <div class="perfilIG igm">
    <div class="igbar"><span class="igmais">＋</span><b>${esc(pf.usuario || 'seu.usuario')} <small>⌄</small></b><span class="igic">☰</span></div>
    <div class="igtopo"><div class="av" data-act="fotoPerfil" title="Clique para escolher a foto do perfil" style="cursor:pointer">${pf.foto ? `<img src="${pf.foto}" alt="">` : `<div>${esc((pf.nome || 'Ψ').trim()[0])}</div>`}</div>
      <div><div class="ignome">${esc(pf.nome || 'Seu nome')}</div><div class="nums"><span><b>${lista.length}</b>posts</span><span><b>👥</b>seguidores</span><span><b>🤝</b>seguindo</span></div></div></div>
    <div class="bio" data-act="igBio" title="Clique para editar a bio como está no Instagram">${esc(pf.bioIG ?? ('Psicólogo - CRP ' + (pf.crp || '')))}${pf.linkIG ? `\n<span class="iglink">🔗 ${esc(pf.linkIG)}</span>` : ''}</div>
    <div class="igbts"><span>Editar perfil</span><span>Compartilhar perfil</span><span class="igq">👤＋</span></div>
    <div class="igabas"><span class="on">▦</span><span>◫</span></div>
    <div class="grade">${lista.map(p => `<div class="cel" data-act="abrePost" data-id="${p.id}"><canvas data-capa="${p.id}"></canvas>${p.status !== 'publicado' ? `<span class="tag">${p.data ? esc(fmtD(p.data)) : 'sem data'}${p.exemplo ? ' · exemplo' : ''}</span>` : ''}${p.slides.length > 1 ? '<span class="car"><svg viewBox="0 0 24 24" width="20" height="20"><rect x="7" y="3" width="14" height="14" rx="2.5" fill="#fff"/><path d="M4 7v11.5A2.5 2.5 0 0 0 6.5 21H17" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg></span>' : ''}<button class="tag fserie ${p.serie ? '' : 'sem'}" data-act="poeSerie" data-id="${p.id}" title="Escolher a série deste post">${p.serie ? esc(p.serie) : '＋ série'}</button></div>`).join('')}</div>
  </div>`;
};

V.agenda = () => {
  const sl = slots(8); const semanas = {};
  sl.forEach(d => { const x = parseD(d); const ini = new Date(x); ini.setDate(x.getDate() - x.getDay()); (semanas[ymd(ini)] ||= []).push(d); });
  const livres = S.posts.filter(p => !p.data || !sl.includes(p.data)).filter(p => p.status !== 'publicado').sort((a, b) => (a.criado || 0) - (b.criado || 0));
  const nomes = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  return `<div class="topo"><div><h1>Agenda</h1><p>Postagens em ${S.perfil.dias.map(d => nomes[d]).join(' e ')}, às ${esc(S.perfil.hora)}. Mude os dias em Perfil.</p></div>
    <div class="linha"><button class="pri" data-act="distribuir" ${livres.length ? '' : 'disabled'}>Distribuir rascunhos nos horários livres</button></div></div>
  <div class="grid2"><section class="pan">${Object.entries(semanas).map(([ini, ds]) => `<div class="sem"><h3>Semana de ${parseD(ini).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</h3><div>${ds.map(d => { const p = S.posts.find(x => x.data === d); return p ? `<div class="slot"><canvas data-capa="${p.id}"></canvas><span class="dt">${esc(fmtD(d))} · ${esc(S.perfil.hora)}</span><span class="corta2">${esc(p.slides[0]?.texto || p.texto)}</span><span class="chip">${esc(p.status)}</span><button class="mini" data-act="abrePost" data-id="${p.id}">Abrir</button><button class="mini sec" data-act="desagendar" data-id="${p.id}">Tirar</button></div>` : `<div class="slot vazio"><span class="dt">${esc(fmtD(d))} · ${esc(S.perfil.hora)}</span><select data-agendar="${d}" style="width:auto;flex:1"><option value="">Escolher post…</option>${livres.map(x => `<option value="${x.id}">${esc((x.slides[0]?.texto || x.texto || 'sem texto').slice(0, 60))}</option>`).join('')}</select></div>`; }).join('')}</div></div>`).join('')}</section>
  <section class="pan"><h2>Sem data</h2><p class="mut peq" style="margin:6px 0 12px">Posts criados que ainda não entraram na agenda.</p>
  ${livres.length ? livres.map(p => `<div class="slot"><canvas data-capa="${p.id}"></canvas><span class="corta2">${esc(p.slides[0]?.texto || p.texto || 'sem texto')}</span><label class="agq" title="Escolha o dia">Colocar na agenda<input type="date" data-agdata="${p.id}"></label><button class="mini sec" data-act="abrePost" data-id="${p.id}">Abrir</button></div>`).join('') : '<p class="mut">Tudo agendado.</p>'}</section></div>`;
};

let fA = { q: '', m: '', t: '' };
V.acervo = () => {
  const q = norm(fA.q), xq = q ? expandeBusca(fA.q) : null;
  const l = OBRAS.map((o, i) => [o, i]).filter(([o]) => (!fA.m || o[3] === fA.m) && (!fA.t || o[4].split(' ').includes(fA.t)) && (!q || norm(o[0] + ' ' + o[1] + ' ' + o[4] + ' ' + (FICHAS[o[0]] || []).join(' ')).includes(q) || o[4].split(' ').some(k => xq.temas.includes(k))));
  const p = P(), cardA = ([o, i]) => `<div class="obra ${p?.obras.includes(i) ? 'on' : ''}">${miniObra(o[0])}<b>${esc(o[0])}</b><span class="peq mut">${esc(o[1])}, ${o[2]} · ${esc(MOVS[o[3]].n)}</span><div class="linha">${o[4].split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div><div class="linha"><button class="mini pri" data-act="ficha" data-i="${i}">Ficha completa</button><button class="mini" data-act="arts" data-q="${esc(o[5])}">Arts &amp; Culture</button>${p?.texto ? `<button class="mini ${p.obras.includes(i) ? 'pri' : ''}" data-act="obra" data-i="${i}">${p.obras.includes(i) ? 'No post' : 'Usar no post'}</button>` : ''}</div></div>`;
  return `<div class="topo"><div><h1>Acervo</h1><p>${OBRAS.length} obras, classificadas por movimento e tema junguiano. Na ficha, baixe a imagem em alta resolução ou leve direto para o editor e para colagens.</p></div></div>
  <div class="filtros"><input id="fq" placeholder="Buscar obra, artista ou tema..." value="${esc(fA.q)}">
  <select id="fm"><option value="">Todos os movimentos</option>${Object.entries(MOVS).map(([k, m]) => `<option value="${k}" ${fA.m === k ? 'selected' : ''}>${esc(m.n)}</option>`).join('')}</select>
  <select id="ft"><option value="">Todos os temas</option>${Object.entries(TEMAS).map(([k, t]) => `<option value="${k}" ${fA.t === k ? 'selected' : ''}>${esc(t.n)}</option>`).join('')}</select></div>
  <p class="mut peq" style="margin-bottom:10px">${l.length} obras</p>
  ${!q && !fA.m && !fA.t ? Object.entries(MOVS).map(([k, m]) => { const xs = l.filter(([o]) => o[3] === k); return xs.length ? `<div class="nfrow"><div class="nftit"><b>${esc(m.n)}</b><span class="peq mut">${xs.length}</span><button class="mini sec" data-acmov="${k}">Ver todas</button></div><div class="obras nf">${xs.map(cardA).join('')}</div></div>` : ''; }).join('') : `<div class="obras">${l.map(cardA).join('')}</div>`}`;
};

let fS = '';
V.simbolos = () => {
  const p = P();
  const B = buscaAba('simbolos', fS, SIMBOLOS.map(s => ({ x: s, id: s[0], nome: s[1], texto: s[3] + ' ' + s[2].split(' ').map(k => TEMAS[k]?.n || k).join(' ') }))), l = B.l; /* busca-abas.js */
  return `<div class="topo"><div><h1>Símbolos</h1><p style="max-width:none">Cada símbolo com os trechos dos livros que o explicam.</p></div></div>
  <div class="filtros" style="grid-template-columns:minmax(0,1fr)"><input id="fs" placeholder="Buscar símbolo ou tema..." value="${esc(fS)}"></div>${B.nota}
  <div class="simbs">${l.map(s => `<div class="obra"><b>${esc(s[1])}</b>${(tr => tr.length ? trechoCartao(tr[0], s[1]) + (tr.length > 1 ? `<details style="margin-top:6px"><summary class="peq"><b>Mais trechos (${tr.length - 1})</b></summary>${tr.slice(1).map(t => trechoCartao(t, s[1])).join('')}</details>` : '') : '<p class="peq mut">Ainda sem trecho nos livros do app.</p>')(typeof simTrechos === 'function' ? simTrechos(s[0]) : [])}<div class="linha">${s[2].split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div>
  <div class="linha">${p?.caminho === 'gemini' && p.slides.length ? `<select class="mini" data-simbslide="${s[0]}" style="width:auto;min-height:32px;padding:4px 8px"><option value="">Usar no slide…</option>${p.slides.map((x, i) => `<option value="${i}">Slide ${i + 1}</option>`).join('')}</select>` : ''}</div></div>`).join('') || '<p class="mut">Nenhum símbolo com esse nome ou tema.</p>'}</div>`;
};

V.perfil = () => {
  const pf = S.perfil; const nomes = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const f = (id, n, ph = '') => `<label for="pf_${id}">${n}</label><input id="pf_${id}" data-pf="${id}" value="${esc(pf[id])}" placeholder="${esc(ph)}">`;
  return `<div class="topo"><div><h1>Perfil</h1><p>Dados do perfil, identidade visual fixa e cópias de segurança.</p></div></div>
  <div class="grid2"><section class="pan"><h2>Quem assina</h2>
    ${f('nome', 'Nome profissional', 'Ex.: Nome Sobrenome')}${f('usuario', 'Usuário do Instagram', 'ex.: psi.nome')}${f('crp', 'CRP (obrigatório na publicidade)', '00/000000')}${f('cidade', 'Cidade / atendimento', 'Ex.: Juiz de Fora · online')}
    <label for="pf_bio">Bio (até 150 caracteres)</label><textarea id="pf_bio" data-pf="bio" rows="4" maxlength="150">${esc(pf.bio)}</textarea>
    <label for="pf_cta">Frase-convite padrão da legenda</label><select id="pf_cta" data-pf="cta">${CTAS.map(c => `<option ${pf.cta === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
  </section>
  <div><section class="pan"><h2>Identidade fixa</h2>
    <label for="pf_fonte">Fonte das artes (igual em todos os posts)</label><select id="pf_fonte" data-pf="fonte">${opcoesLetra(pf.fonte)}</select>
    <p style="font-family:'${esc(pf.fonte)}',serif;font-size:30px;margin-top:10px;font-style:italic">Assim como o raio, a verdade…</p>
    <label for="pf_ancora">Âncora visual (vai em todos os pedidos de imagem ao Gemini)</label><textarea id="pf_ancora" data-pf="ancora" rows="5">${esc(pf.ancora)}</textarea>
  </section>
  <section class="pan"><h2>Rotina de postagem</h2>
    <label>Dias</label><div class="linha">${nomes.map((n, i) => `<button class="mini ${pf.dias.includes(i) ? 'pri' : ''}" data-act="dia" data-i="${i}">${n}</button>`).join('')}</div>
    <label for="pf_hora">Horário</label><input type="time" id="pf_hora" data-pf="hora" value="${esc(pf.hora)}" style="width:auto">
  </section>
  ${painelSeries()}
  <section class="pan"><h2>Sites integrados</h2><p class="peq mut">Gemini, Instagram e Arts &amp; Culture abrem em janelas internas, lado a lado com o app. Faça login uma vez em cada um pelo próprio programa: o login fica salvo para as próximas vezes.</p>
    <div class="linha" style="margin-top:10px"><button data-abrir="gemini">Entrar no Gemini</button><button data-abrir="insta">Entrar no Instagram</button><button data-abrir="arts">Abrir Arts &amp; Culture</button></div></section>
  <section class="pan"><h2>Integração com o Gemini</h2><p class="peq mut">Opcional. Com uma chave de API (criada de graça no Google AI Studio; gerar imagens pode ser cobrado pelo Google), o app gera as imagens e ideias aqui dentro. Sem chave, use o botão "Abrir Gemini" e cole os prompts.</p>
    <label for="pf_geminiKey">Chave de API do Gemini</label><input id="pf_geminiKey" data-pf="geminiKey" type="password" value="${esc(pf.geminiKey)}" placeholder="AIza...">
    <label for="pf_modeloImg">Modelo de imagem</label><input id="pf_modeloImg" data-pf="modeloImg" value="${esc(pf.modeloImg)}">
    <label for="pf_modeloTxt">Modelo de texto</label><input id="pf_modeloTxt" data-pf="modeloTxt" value="${esc(pf.modeloTxt)}">
    <div class="linha" style="margin-top:10px"><button data-act="abreAiStudio">Obter chave no AI Studio</button></div>
    <p class="peq mut" style="margin-top:8px">A chave fica só neste computador e não entra nas cópias de segurança.</p></section>
  <section class="pan"><h2>Cópia de segurança</h2><p class="peq mut">Os dados ficam neste computador. Salve uma cópia de vez em quando (inclui as imagens).</p>
    <div class="linha" style="margin-top:10px"><button data-act="backup">Salvar cópia em arquivo</button><button data-act="restaurar">Restaurar de um arquivo</button><input type="file" id="arqBk" accept=".json" hidden></div>
    <div class="linha" style="margin-top:10px"><button class="sec" data-act="limparEx">Apagar posts de exemplo</button></div></section></div></div>`;
};

async function enviarGemini(texto) {
  /* copia antes (a janela do Gemini toma o foco): se ele ainda não entrou na conta, é só colar */
  const cop = await navigator.clipboard.writeText(texto).then(() => true, () => false);
  try { toast('Abrindo o Gemini…'); await inv('enviar_ao_gemini', { texto, enviar: true }); toast(cop ? 'Enviado ao Gemini. Se o texto não aparecer lá, cole com Ctrl+V' : 'Enviado ao Gemini'); }
  catch (e) { toast(cop ? 'Não consegui colar sozinho: o prompt está copiado, cole com Ctrl+V' : 'Não consegui enviar ao Gemini'); }
}
/* ============ Gemini (API opcional) ============ */
/* o Google aposenta modelos: se o do Perfil sair do ar, usa o sucessor e guarda a troca */
const GEM_SUC = { 'gemini-2.5-flash-image': 'gemini-3.1-flash-lite-image', 'gemini-2.5-flash': 'gemini-3.5-flash-lite' };
const erroGemini = (st, m = '') => /api key/i.test(m) || st === 401 ? 'a chave não foi aceita. Confira em Perfil e ajustes' : st === 403 ? 'esta chave não tem permissão para este modelo' : st === 404 ? 'este modelo não existe mais. Troque em Perfil e ajustes' : st === 429 ? 'limite de uso da chave atingido (ou este modelo exige cobrança ativa no Google). Tente mais tarde' : st >= 500 ? 'o serviço do Google está instável. Tente de novo em instantes' : m || 'erro ' + st;
async function gemini(modelo, corpo) {
  const k = S.perfil.geminiKey?.trim(); if (!k) throw new Error('chave não configurada em Perfil');
  const ab = new AbortController(), tm = setTimeout(() => ab.abort(), 180000);
  try {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelo)}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': k }, body: JSON.stringify(corpo), signal: ab.signal }).catch(e => { throw new Error(e.name === 'AbortError' ? 'demorou demais e foi cancelado. Tente de novo' : 'sem conexão com o Google. Verifique a internet'); });
  const j = await r.json().catch(() => ({}));
  if (r.status === 404 && GEM_SUC[modelo]) { const n = GEM_SUC[modelo]; for (const c of ['modeloImg', 'modeloTxt']) if (S.perfil[c] === modelo) S.perfil[c] = n; save(); return await gemini(n, corpo); }
  if (!r.ok) throw new Error(erroGemini(r.status, j.error?.message));
  const c = j.candidates?.[0], ps = (c?.content?.parts || []).filter(x => !x.thought);
  if (!ps.length && (j.promptFeedback?.blockReason || /SAFETY|PROHIBITED|BLOCK|RECITATION/.test(c?.finishReason || ''))) throw new Error('o Google recusou este pedido pelo filtro de conteúdo. Mude o texto da cena e tente de novo');
  return ps;
  } finally { clearTimeout(tm); }
}
async function geminiTexto(prompt) { const ps = await gemini(S.perfil.modeloTxt, { contents: [{ parts: [{ text: prompt }] }] }); return ps.map(x => x.text || '').join('').trim() || (() => { throw new Error('veio uma resposta vazia. Tente de novo'); })(); }
async function geminiImagem(prompt, ratio) {
  const ps = await gemini(S.perfil.modeloImg, { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: ratio } } });
  const im = ps.find(x => x.inlineData || x.inline_data); if (!im) throw new Error('o modelo não devolveu imagem (confira o modelo em Perfil)');
  const d = im.inlineData || im.inline_data;
  return b64blob(d.data, d.mimeType || d.mime_type || 'image/png');
}
function b64blob(b64, tipo) { const bin = atob(b64); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: tipo }); }
/* baixa imagens de museus sem esbarrar em CORS: no app usa o Rust; no navegador, fetch */
async function baixarBlob(url) {
  if (T && /^https?:\/\//i.test(url)) { const r = await inv('baixar_url', { url }); return b64blob(r, 'image/jpeg'); }
  return (await fetch(url)).blob();
}
const semHtml = h => { try { return new DOMParser().parseFromString(String(h || ''), 'text/html').body.textContent.trim(); } catch (e) { return ''; } };
/* Regra do Arthur (15/12): "quero todas as obras liberadas no programa". Toda obra conta como livre, qualquer que seja
   o ano de morte do artista (antes, só artista morto há mais de 70 anos). */
const ANO_PD = 9999;

/* ============ imagens reais das obras do acervo curado (Wikimedia Commons) ============ */
async function imagemObra(o) {
  /* a curada já sabe qual é o seu arquivo no Commons: pede esse arquivo pelo nome (nunca o 1º resultado de uma busca) */
  const c = (typeof CUR !== 'undefined' && CUR[o[0]]) || {};
  if (c.f) {
    const ck = 'wm4:' + c.f, g = await kvGet(ck); if (g) return g;
    try {
      const j = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&titles=${encodeURIComponent('File:' + c.f)}&prop=imageinfo&iiprop=url&iiurlwidth=3840`)).json();
      const ii = Object.values(j.query?.pages || {})[0]?.imageinfo?.[0], url = ii?.thumburl || ii?.url;
      if (url && /^https:\/\//.test(url)) { await kvSet(ck, url); return url; }
    } catch (e) {}
    if (c.h) return urlCommons(c, 1920);
  }
  if (c.img) return new URL(c.img, location.href).href;
  const ck = 'wm3:' + o[0]; const g = await kvGet(ck); if (g) return g;
  const sob = norm(o[1].split(' ').pop());
  const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(o[5] + ' ' + o[1].split(' ').pop())}&prop=imageinfo&iiprop=url|size&iiurlwidth=3840`;
  const j = await (await fetch(u)).json();
  const pg = Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index).find(p => norm(p.title).includes(sob)); const url = pg?.imageinfo?.[0]?.thumburl || pg?.imageinfo?.[0]?.url;
  if (!url || !/^https:\/\//.test(url)) throw new Error('sem imagem');
  await kvSet(ck, url); return url;
}
function modal(html) {
  fecharFicha();
  const m = document.createElement('div'); m.id = 'ficha'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = `<div class="fcaixa"><button class="fx" data-act="fechaFicha" aria-label="Fechar">×</button>${html}</div>`;
  document.body.appendChild(m); m.addEventListener('click', e => { if (e.target === m) fecharFicha(); });
  return m;
}
function mostraImg(url, alt, mini) {
  /* a miniatura do programa aparece na hora (e fica, se não houver internet); a imagem grande entra quando chega */
  if (mini) { const m = new Image(); m.alt = alt; m.className = 'fmini'; m.onload = () => { const b = $('#ficha .fimg'); if (b && !b.querySelector('img') && b.querySelector('#fload')) b.prepend(m); if (b) { const l = $('#fload'); if (l && l.textContent !== 'Carregando imagem…') l.textContent = 'Sem internet: esta é a miniatura'; } }; m.src = mini; }
  const falhou = () => { const l = $('#fload'); if (l) l.textContent = $('#ficha .fmini') ? 'Sem internet: esta é a miniatura' : 'Imagem indisponível'; };
  if (!url || !/^https:\/\//.test(url)) return falhou();
  const im = new Image(); im.alt = alt; im.src = url;
  im.onload = () => { const b = $('#ficha .fimg'); if (b) { b.innerHTML = ''; b.appendChild(im); } };
  im.onerror = falhou;
}
function abrirFicha(i) {
  const o = OBRAS[i], f = FICHAS[o[0]] || [], ar = ARTISTAS[o[1]] || [], p = P();
  modal(`<div class="fimg"><div class="mut peq" id="fload">Buscando a imagem no Wikimedia Commons…</div></div>
    <div class="ftxt"><h2>${esc(o[0])}</h2><p class="mut">${esc(o[1])}, ${o[2]} · ${esc(MOVS[o[3]].n)}</p>${sw(MOVS[o[3]].pal)}
      <dl><dt>Onde está</dt><dd>${esc(f[0] || '—')}</dd><dt>Técnica</dt><dd>${esc(f[1] || '—')}</dd>
      <dt>História</dt><dd>${esc(f[2] || '—')}</dd><dt>Tons e paleta</dt><dd>${esc(f[3] || '—')}</dd>
      <dt>Sobre a obra: recepção</dt><dd>${esc(f[4] || '—')}</dd><dt>Leitura junguiana</dt><dd>${esc(f[5] || '—')}</dd>
      <dt>Temas</dt><dd>${o[4].split(' ').map(k => TEMAS[k] ? esc(TEMAS[k].n) : '').filter(Boolean).join(' · ')}</dd>
      <dt>O artista</dt><dd>${esc(o[1])} (${esc(ar[0] || '')}, ${esc(ar[1] || '')}). ${esc(ar[3] || '')} <button class="mini sec" data-act="artista" data-n="${esc(o[1])}">Ver artista</button></dd></dl>
      <div class="linha" style="margin-top:14px">${p?.texto ? `<button class="mini pri" data-act="usarObraImg" data-i="${i}">Usar esta obra no post</button>${p.obras.includes(i) ? `<button class="mini sec" data-act="obra" data-i="${i}">Tirar do post</button>` : ''}` : ''}<button class="mini ${p?.texto ? 'sec' : 'pri'}" data-act="postDaObra" data-i="${i}">Criar post a partir desta obra</button></div>
      <p class="peq mut" style="margin-top:10px">Resumo de referência. Antes de citar um dado histórico, confira no museu ou no Arts &amp; Culture.</p></div>`);
  imagemObra(o).then(u => mostraImg(u, o[0])).catch(() => { const l = $('#fload'); if (l) l.textContent = 'Sem conexão para a imagem. Use o Arts & Culture.'; });
}
function fecharFicha() { $('#ficha')?.remove(); }
/* importar posts já publicados: cada grupo é um post (com 2 ou mais imagens, carrossel). Escolhe-se a ordem dos posts e a das imagens dentro de cada um */
let impGr = [], impOrd = null; /* impOrd: ordem marcada com cliques. {g: post ou -1 para os posts, seq: [posições já marcadas]} */
const impMuda = (l, de, para) => { const [x] = l.splice(de, 1); l.splice(para, 0, x); };
const impSolta = () => { impGr.forEach(g => g.ims.forEach(x => URL.revokeObjectURL(x.u))); impGr = []; impOrd = null; };
/* guarda o que já foi escrito nas legendas antes de redesenhar a tela */
function impGuarda() { impGr.forEach((g, i) => { const t = $('#impLeg' + i); if (t) g.leg = t.value; }); }
function impJunta(gs) { return { leg: gs.map(g => (g.leg || '').trim()).filter(Boolean).join('\n\n'), ims: gs.flatMap(g => g.ims) }; }
document.addEventListener('change', e => {
  const s = e.target.closest?.('[data-impos],[data-impost],[data-impvai]'); if (!s) return; impGuarda();
  if (s.dataset.impost != null) impMuda(impGr, +s.dataset.impost, +s.value);
  else if (s.dataset.impos != null) impMuda(impGr[+s.dataset.g].ims, +s.dataset.impos, +s.value);
  else { const g = +s.dataset.g, [x] = impGr[g].ims.splice(+s.dataset.impvai, 1);
    if (s.value === 'novo') impGr.splice(g + 1, 0, { leg: '', ims: [x] }); else impGr[+s.value].ims.push(x);
    if (!impGr[g].ims.length) { const alvo = s.value === 'novo' ? impGr[g + 1] : impGr[+s.value]; if (!(alvo.leg || '').trim()) alvo.leg = impGr[g].leg; else if ((impGr[g].leg || '').trim()) alvo.leg = alvo.leg.trim() + '\n\n' + impGr[g].leg.trim(); impGr.splice(g, 1); } }
  impTela();
});
function impClica(g, i) {
  const k = impOrd.g < 0 ? g : i, l = impOrd.g < 0 ? impGr : impGr[impOrd.g].ims, n = impOrd.seq.indexOf(k);
  if (n >= 0) impOrd.seq.splice(n, 1); else impOrd.seq.push(k);
  if (impOrd.seq.length === l.length) impOrdena(); else impTela();
}
/* os marcados vêm primeiro, na ordem dos cliques; os outros ficam depois, como estavam */
function impOrdena() { const l = impOrd.g < 0 ? impGr : impGr[impOrd.g].ims, nova = [...impOrd.seq.map(k => l[k]), ...l.filter((_, k) => !impOrd.seq.includes(k))]; l.splice(0, l.length, ...nova); impOrd = null; impTela(); }
function impTela() {
  const n = impGr.length, tot = impGr.reduce((s, g) => s + g.ims.length, 0), rol = $('#ficha .impposts')?.scrollTop || 0, op = (t, i) => Array.from({ length: t }, (_, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${j + 1}</option>`).join('');
  const marca = (g, i) => { if (!impOrd || (impOrd.g >= 0 && impOrd.g !== g)) return ''; const k = impOrd.seq.indexOf(impOrd.g < 0 ? g : i); return `<button class="impmarca ${k >= 0 ? 'on' : ''}" data-act="impClica" data-g="${g}" data-i="${i}" aria-label="Marcar a ordem">${k >= 0 ? k + 1 : ''}</button>`; };
  const cel = (x, g, i) => { const m = impGr[g].ims.length; return `<div class="impcel"><img src="${x.u}" alt="">${marca(g, i)}
    ${m > 1 ? `<div class="linha"><button class="mini sec" data-act="impMove" data-g="${g}" data-i="${i}" data-d="-1" ${i ? '' : 'disabled'} aria-label="Mover imagem para antes">◀</button><select data-impos="${i}" data-g="${g}" aria-label="Posição da imagem no carrossel">${op(m, i)}</select><button class="mini sec" data-act="impMove" data-g="${g}" data-i="${i}" data-d="1" ${i < m - 1 ? '' : 'disabled'} aria-label="Mover imagem para depois">▶</button></div>` : ''}
    ${n > 1 || m > 1 ? `<select data-impvai="${i}" data-g="${g}" aria-label="Passar esta imagem para outro post"><option value="">Passar para…</option>${impGr.map((_, k) => k === g ? '' : `<option value="${k}">Post ${k + 1}</option>`).join('')}${m > 1 ? '<option value="novo">Um post novo</option>' : ''}</select>` : ''}
    <button class="mini sec" data-act="impTira" data-g="${g}" data-i="${i}">Não importar</button></div>`; };
  modal(`<div class="imppub"><h2>Importar posts já publicados</h2>
    <p class="peq mut">${n > 1 ? 'Post 1 é o mais antigo; o último é o mais recente e fica no alto do feed. ' : ''}Cada quadro é um post; com duas ou mais imagens, é um carrossel, e a imagem 1 é a capa.</p>
    <div class="linha" style="margin:10px 0">${tot > 1 ? `<button class="mini ${n === 1 ? 'pri' : 'sec'}" data-act="impTudo">Tudo num carrossel só</button><button class="mini ${n === tot ? 'pri' : 'sec'}" data-act="impSepara">Cada imagem, um post</button>` : ''}${n > 1 ? '<button class="mini sec" data-act="impInverte" title="O último post passa a ser o primeiro">Inverter a ordem dos posts</button><button class="mini sec" data-act="impMarca" data-g="-1">Ordenar os posts clicando</button>' : ''}</div>
    ${impOrd ? `<div class="linha impaviso"><span style="flex:1">${impOrd.g < 0 ? 'Clique nos posts, do mais antigo para o mais recente.' : `Clique nas imagens do post ${impOrd.g + 1} na ordem do Instagram, começando pela capa.`}</span><button class="mini pri" data-act="impPronto">Pronto</button><button class="mini sec" data-act="impDesiste">Cancelar</button></div>` : ''}
    <div class="impposts">${impGr.map((g, k) => `<section class="imppost"><div class="linha"><b style="flex:1">Post ${k + 1}${g.ims.length > 1 ? ` · carrossel com ${g.ims.length} imagens` : ''}</b>
      ${n > 1 ? `<button class="mini sec" data-act="impSobe" data-g="${k}" data-d="-1" ${k ? '' : 'disabled'} aria-label="Post para antes">▲</button><select data-impost="${k}" aria-label="Posição do post">${op(n, k)}</select><button class="mini sec" data-act="impSobe" data-g="${k}" data-d="1" ${k < n - 1 ? '' : 'disabled'} aria-label="Post para depois">▼</button>` : ''}
      ${k ? `<button class="mini sec" data-act="impUne" data-g="${k}">Juntar ao post ${k}</button>` : ''}${g.ims.length > 1 ? `<button class="mini sec" data-act="impMarca" data-g="${k}">Ordenar clicando</button>` : ''}</div>
      <div class="impgrade">${g.ims.map((x, i) => cel(x, k, i)).join('')}</div>
      <textarea id="impLeg${k}" rows="3" placeholder="Legenda deste post (cole a do Instagram)">${esc(g.leg || '')}</textarea></section>`).join('')}</div>
    <div class="linha" style="margin-top:12px"><button class="pri" data-act="impOk">Importar ${n > 1 ? n + ' posts' : 'o post'}</button><button class="sec" data-act="fechaFicha">Cancelar</button></div></div>`);
  const r = $('#ficha .impposts'); if (r) r.scrollTop = rol;
}
async function importaPub(grupos, msg, legs = []) {
  let base = Date.now() - 1e9;
  for (const [gi, fs] of grupos.entries()) {
    const n = novoPost(); n.status = 'publicado'; n.criado = base++; n.texto = ''; n.legenda = (legs[gi] || '').trim();
    if (fs.length > 1) { n.formato = 'carrossel'; n.carModo = 'sequencia'; }
    n.slides = fs.map(() => ({ tipo: 'Publicado', texto: '', cena: '', simb: '', layout: LAY('base') }));
    for (let i = 0; i < fs.length; i++) await setImg(`img:${n.id}:${i}`, fs[i]);
    S.posts.push(n);
  }
  save(); render(); toast(msg);
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharFicha(); });

function inspirarExt(p, e) {
  p.obrasExt ||= [];
  if (!p.obrasExt.some(x => x.titulo === e.titulo && x.artista === e.artista)) p.obrasExt.push({ titulo: e.titulo, artista: e.artista, ano: e.ano });
  p.legenda = gerarLegenda(p); save();
}

/* ============ artistas: curados + milhares do Wikidata ============ */
let EXT = [];
function abrirExt(e) {
  const p = P();
  modal(`<div class="fimg"><div class="mut peq" id="fload">Carregando imagem…</div></div>
    <div class="ftxt"><h2>${esc(e.titulo)}</h2><p class="mut">${esc(e.artista)}${e.ano ? ', ' + esc(e.ano) : ''}</p>
      <dl>${e.local ? `<dt>Acervo</dt><dd>${esc(e.local)}</dd>` : ''}${e.tecnica ? `<dt>Técnica</dt><dd>${esc(e.tecnica)}</dd>` : ''}${e.origem ? `<dt>Origem</dt><dd>${esc(e.origem)}</dd>` : ''}
      ${e.desc ? `<dt>Sobre a obra</dt><dd>${esc(e.desc)}</dd>` : ''}<dt>Direitos</dt><dd>${e.livre ? 'Liberada no programa: pode ser usada como imagem do post.' : 'Pode estar protegida por direitos autorais: use só como inspiração.'}</dd><dt>Fonte</dt><dd>${esc(e.fonte)}</dd></dl>
      <div class="linha" style="margin-top:14px"><button class="mini" data-act="arts" data-q="${esc(e.titulo + ' ' + e.artista)}">Arts &amp; Culture</button><button class="mini" data-act="wiki" data-q="${esc(e.titulo + ' ' + e.artista)}">Wikipédia</button>
      ${p?.texto ? `<button class="mini" data-act="extInsp" data-i="${EXT.indexOf(e)}">Inspirar o post</button>${e.livre ? `<button class="mini pri" data-act="extUsar" data-i="${EXT.indexOf(e)}">Usar a obra real no slide 1</button>` : ''}` : ''}</div></div>`);
  mostraImg(e.img, e.titulo);
}
const gradeExt = () => `<div class="obras">${EXT.map((e, i) => `<div class="obra"><img src="${esc(/^https:\/\//.test(e.mini) ? e.mini : '')}" alt="${esc(e.titulo)}" loading="lazy" style="width:100%;aspect-ratio:4/5;object-fit:contain;border-radius:6px;background:#0a090b"><b>${esc(e.titulo)}</b><span class="peq mut">${esc(e.artista)}${e.ano ? ', ' + esc(e.ano) : ''}</span><div class="linha"><button class="mini pri" data-act="extVer" data-i="${i}">Ver</button>${P()?.texto ? `<button class="mini sec" data-act="extInsp" data-i="${i}">Inspirar</button>` : ''}</div></div>`).join('')}</div>`;
const MOV_WD = [['Q4692', 'Renascimento'], ['Q131808', 'Maneirismo'], ['Q37853', 'Barroco'], ['Q37068', 'Romantismo'], ['Q164800', 'Simbolismo'], ['Q207103', 'Pré-rafaelitas'], ['Q34636', 'Art Nouveau'], ['Q40415', 'Impressionismo'], ['Q166713', 'Pós-impressionismo'], ['Q80113', 'Expressionismo'], ['Q186030', 'Fauvismo'], ['Q42934', 'Cubismo'], ['Q39427', 'Surrealismo']];
let fArt = '', fArtQ = '', wMov = 'Q37853', wArtistas = null, wSel = null, wEstado = '';
const sparql = async q => (await (await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: { Accept: 'application/sparql-results+json' } })).json()).results.bindings;
async function carregarArtistasMundo() {
  wEstado = 'Consultando o Wikidata…'; wSel = null; render();
  try {
    const ck = 'wd:art:' + wMov; let l = await kvGet(ck);
    if (!l) {
      const r = await sparql(`SELECT ?a ?aLabel ?n ?m ?pLabel WHERE { ?a wdt:P135 wd:${wMov}. OPTIONAL{?a wdt:P569 ?n} OPTIONAL{?a wdt:P570 ?m} OPTIONAL{?a wdt:P27 ?p} SERVICE wikibase:label { bd:serviceParam wikibase:language "pt,en". } } LIMIT 4000`);
      const mp = new Map();
      for (const x of r) { const id = x.a.value.split('/').pop(); if (!mp.has(id) && !/^Q\d+$/.test(x.aLabel?.value || '')) mp.set(id, { id, nome: x.aLabel?.value || id, n: (x.n?.value || '').slice(0, 4), m: (x.m?.value || '').slice(0, 4), pais: x.pLabel?.value || '' }); }
      l = [...mp.values()].sort((a, b) => a.nome.localeCompare(b.nome)); await kvSet(ck, l);
    }
    wArtistas = l; wEstado = `${l.length} artistas`;
  } catch (er) { wArtistas = []; wEstado = 'Sem conexão com o Wikidata.'; }
  render();
}
async function carregarObrasArtista() {
  wEstado = `Buscando obras de ${wSel.nome}…`; EXT = []; render();
  try {
    const r = await sparql(`SELECT ?w ?wLabel ?img ?d ?colLabel ?ds WHERE { ?w wdt:P170 wd:${wSel.id}; wdt:P18 ?img. OPTIONAL{?w wdt:P571 ?d} OPTIONAL{?w wdt:P195 ?col} OPTIONAL{?w schema:description ?ds FILTER(lang(?ds)="pt")} SERVICE wikibase:label { bd:serviceParam wikibase:language "pt,en". } } LIMIT 400`);
    const mp = new Map(); const livre = wSel.m && +wSel.m <= ANO_PD;
    for (const x of r) { const id = x.w.value; if (mp.has(id)) continue; const img = x.img.value.replace(/^http:/, 'https:'); mp.set(id, { titulo: x.wLabel?.value || 'Sem título', artista: wSel.nome, ano: (x.d?.value || '').slice(0, 4), img: img + '?width=1400', mini: img + '?width=420', local: x.colLabel?.value || '', desc: x.ds?.value || '', livre, fonte: 'Wikidata / Wikimedia Commons' }); }
    EXT = [...mp.values()]; wEstado = `${EXT.length} obras de ${wSel.nome}${livre ? '' : ' (verifique direitos: use como inspiração)'}`;
  } catch (er) { wEstado = 'Sem conexão com o Wikidata.'; }
  render();
}
V.artistas = () => {
  const q = norm(fArtQ);
  const B = buscaAba('artistas', fArtQ, Object.keys(ARTISTAS).sort((a, b) => (a === fArt ? -1 : b === fArt ? 1 : a.localeCompare(b))).map(n => ({ x: n, id: n, nome: n, texto: ARTISTAS[n].join(' ') + ' ' + (MOVS[ARTISTAS[n][2]]?.n || '') + ' ' + _gentilDe(ARTISTAS[n][1]) }))), nomes = B.l;
  const wl = (wArtistas || []).filter(a => !q || norm(a.nome + ' ' + a.pais).includes(q)).slice(0, 400);
  return `<div class="topo"><div><h1>Artistas</h1><p>${Object.keys(ARTISTAS).length} artistas com perfil detalhado e milhares de outros, por movimento, direto do Wikidata.</p></div></div>
  <div class="filtros" style="grid-template-columns:minmax(0,1fr)"><input id="fart" placeholder="Buscar artista, país, estilo..." value="${esc(fArtQ)}"></div>${B.nota}
  <section class="pan" style="margin-bottom:18px"><div class="linha"><h2 style="flex:1">Artistas do mundo</h2><select id="wmov" style="width:auto">${MOV_WD.map(([k, n]) => `<option value="${k}" ${wMov === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>${wArtistas ? '' : '<button class="pri" data-act="wCarregar" title="Busca na internet (Wikidata) artistas do movimento escolhido">Buscar artistas</button>'}</div>
    <p class="mut peq" style="margin:8px 0">${esc(wEstado || 'Escolha um movimento e carregue a lista.')}</p>
    ${wArtistas ? `<div class="linha" style="max-height:220px;overflow:auto">${wl.map(a => `<button class="mini ${wSel?.id === a.id ? 'pri' : 'sec'}" data-act="wMundoArt" data-id="${esc(a.id)}">${esc(a.nome)}${a.n ? ` (${esc(a.n)}–${esc(a.m)})` : ''}</button>`).join('')}</div>` : ''}
    ${wSel ? `<div style="margin-top:14px">${gradeExt()}</div>` : ''}</section>
  <div class="simbs">${nomes.map(n => { const a = ARTISTAS[n]; const obs = OBRAS.map((o, i) => [o, i]).filter(([o]) => o[1] === n);
    return `<div class="obra ${n === fArt ? 'on' : ''}">${sw(MOVS[a[2]].pal)}<b>${esc(n)}</b><span class="peq mut">${esc(a[0])} · ${esc(a[1])} · ${esc(MOVS[a[2]].n)}</span><p class="peq">${esc(a[3])}</p><p class="peq"><span class="mut">Estilo:</span> ${esc(a[4])}</p><p class="peq"><span class="mut">Tons:</span> ${esc(a[5])}</p>
    <div class="linha">${obs.map(([o, i]) => `<button class="mini sec" data-act="ficha" data-i="${i}">${esc(o[0])}</button>`).join('')}</div>
    <div class="linha"><button class="mini" data-act="arts" data-q="${esc(n)}">Arts &amp; Culture</button><button class="mini sec" data-act="wiki" data-q="${esc(n)}">Wikipédia</button></div></div>`; }).join('') || '<p class="mut">Nenhum artista com esse termo.</p>'}</div>`;
};

/* ============ render e eventos ============ */
let view = 'atelie';
async function render() {
  const el = $('#view'); el.innerHTML = V[view]();
  $$('#menu a').forEach(a => a.classList.toggle('on', a.dataset.v === view));
  for (const c of $$('canvas[data-pint]', el)) { const [b, t, i] = c.dataset.pint.split('|'); c.width = 240; c.height = 300; miniDir(c.getContext('2d'), b, t, seedOf(P().id + i)); }
  for (const c of $$('canvas[data-capa]', el)) {
    const p = S.posts.find(x => x.id === c.dataset.capa); if (!p || !p.slides.length) continue;
    const off = document.createElement('canvas'); await desenhar(off, p, 0, .5);
    const w = off.height * .75; c.width = w; c.height = off.height; c.getContext('2d').drawImage(off, (off.width - w) / 2, 0, w, off.height, 0, 0, w, off.height);
  }
  if (view === 'montagem' && $('#cv')) desenhar($('#cv'), P(), mSlot, .5, true);
  const ck = $('#chk'); if (ck && S.posts.some(x => x.id === ck.dataset.id)) { const p = S.posts.find(x => x.id === ck.dataset.id); let n = 0; for (let i = 0; i < p.slides.length; i++) if (await getImg(`img:${p.id}:${i}`)) n++; const li = $('[data-k=img]', ck); const acervo = p.obraFixa || p.obras?.length || p.ampRefs?.length; if (acervo && n < p.slides.length) { li.textContent = 'Imagem: obra do acervo'; li.classList.add('ok'); } else { li.textContent = `Imagens do Gemini (${n}/${p.slides.length})`; if (n === p.slides.length) li.classList.add('ok'); } }
  for (const c of $$('canvas[data-tira]', el)) await desenhar(c, P(), +c.dataset.tira, .32);
}
const redesenhar = () => { if ($('#cv')) desenhar($('#cv'), P(), mSlot, .5, true); };
function ir(v) { if (!V[v]) v = 'inicio'; view = v; if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v); render(); $('#view').scrollTop = 0; }

async function corrigir() {
  const p = P(); const box = $('#corr'); if (!p.texto.trim()) return;
  box.innerHTML = '<p class="mut peq">Verificando…</p>';
  try {
    const r = await fetch('https://api.languagetool.org/v2/check', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ text: p.texto, language: 'pt-BR' }) });
    if (!r.ok) throw new Error(r.status);
    const ms = (await r.json()).matches;
    if (!ms.length) { box.innerHTML = '<div class="dica ok">Nenhum erro encontrado.</div>'; return; }
    box.innerHTML = ms.map((m, i) => { const errado = p.texto.substr(m.offset, m.length); return `<div><s>${esc(errado)}</s> · ${esc(m.message)}<br>${m.replacements.slice(0, 4).map(r => `<button class="mini" data-act="aplica" data-o="${m.offset}" data-l="${m.length}" data-r="${esc(r.value)}">${esc(r.value || '(apagar)')}</button>`).join('')}</div>`; }).join('');
  } catch (e) { box.innerHTML = '<div class="dica al">Sem conexão com o corretor (LanguageTool). O sublinhado vermelho do próprio campo continua funcionando.</div>'; }
}
function atualizaPrompt(i) { const el = $('#pr' + i); if (el) el.textContent = promptSlide(P(), i); }

document.addEventListener('click', async e => {
  const ab = e.target.closest('[data-abrir]'); if (ab) { const [r, u, t] = URLS[ab.dataset.abrir]; return abrir(r, u, t); }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const p = P(); const a = b.dataset.act;
  if (a === 'postLista') { cpAberto = !cpAberto; return render(); }
  if (a === 'postPassa') { /* setas sempre ativas: do último volta ao primeiro e vice-versa */ const n = S.posts.length; if (n < 2) { toast('Este é o único post.'); return; } const i = (S.posts.findIndex(x => x.id === p.id) + +b.dataset.d + n) % n; S.atual = S.posts[i].id; mSlot = 0; cpAberto = false; save(); return render(); }
  if (a === 'postEscolhe') { S.atual = b.dataset.id; mSlot = 0; cpAberto = false; save(); return render(); }
  if (a === 'novo') { const n = novoPost(); S.posts.unshift(n); S.atual = n.id; save(); return ir('atelie'); }
  if (a === 'mandala') { p.mandala = b.dataset.v; save(); return render(); }
  if (a === 'ficha') return abrirFicha(+b.dataset.i);
  if (a === 'fechaFicha') return fecharFicha();
  if (a === 'postDaObra') { const i = +b.dataset.i, o = OBRAS[i], n = novoPost(); n.obras = [i]; n.texto = ''; S.posts.unshift(n); S.atual = n.id;
    try { await setImg(`img:${n.id}:0`, await baixarBlob(await imagemObra(o))); } catch (er) {}
    n.intencao = { ...(n.intencao || {}), desc: `Partir da obra "${o[0]}", de ${o[1]}: ${(FICHAS[o[0]] || [])[5] || ''}` }; save(); fecharFicha(); ir('atelie'); toast('Post criado com a obra. Escreva o texto: as sugestões já partem dela.'); return; }
  if (a === 'usarObraImg') { const i = +b.dataset.i; try { const u = await imagemObra(OBRAS[i]); const bl = await baixarBlob(u); await setImg(`img:${p.id}:0`, bl); await setImg(`img:${p.id}:obra`, bl); if (!p.obras.includes(i)) p.obras.push(i); p.legenda = gerarLegenda(p); save(); fecharFicha(); mSlot = 0; ir('montagem'); toast('Obra aplicada ao slide 1'); } catch (er) { toast('Não consegui baixar a imagem'); } return; }
  if (a === 'artista') { fArt = b.dataset.n; fecharFicha(); return ir('artistas'); }
  if (a === 'wiki') return abrir('wiki', 'https://pt.wikipedia.org/w/index.php?search=' + encodeURIComponent(b.dataset.q), 'Wikipédia');
  if (a === 'abreAiStudio') return abrir('aistudio', 'https://aistudio.google.com/apikey', 'Google AI Studio');
  if (a === 'addSerie') { const v = $('#novaSerie').value.trim(); if (v && !S.perfil.series.includes(v)) S.perfil.series.push(v); save(); return render(); }
  if (a === 'rmSerie') { S.perfil.series.splice(+b.dataset.i, 1); save(); return render(); }
  if (a === 'wMundoArt') { wSel = wArtistas.find(x => x.id === b.dataset.id); return carregarObrasArtista(); }
  if (a === 'extVer') return abrirExt(EXT[+b.dataset.i]);
  if (a === 'extUsar') { const e = EXT[+b.dataset.i]; try { await setImg(`img:${p.id}:0`, await baixarBlob(e.img)); inspirarExt(p, e); fecharFicha(); mSlot = 0; ir('montagem'); toast('Obra aplicada ao slide 1'); } catch (er) { toast('Não consegui baixar a imagem'); } return; }
  if (a === 'extInsp') { inspirarExt(p, EXT[+b.dataset.i]); return toast('Obra adicionada como inspiração do post'); }
  if (a === 'gerarImg') {
    const pr = typeof mSlot === 'number' ? promptSlide(p, mSlot) : promptFormato(p, mSlot);
    b.disabled = true; b.textContent = 'Gerando…';
    try { const bl = typeof mSlot === 'number' && seq(p) && mSlot > 0 ? await geminiComCapa(p, mSlot) : await geminiImagem(pr, typeof mSlot === 'number' ? (unica(p) && (p.carModo || 'panorama') === 'panorama' ? RATIO_CAR(p.slides.length) : '4:5') : '9:16'); await setImg(`img:${p.id}:${slotImg(p, mSlot)}`, bl); marcaGem(p, slotImg(p, mSlot)); render(); toast('Imagem gerada pelo Gemini'); }
    catch (er) { toast('Gemini: ' + er.message); b.disabled = false; b.textContent = 'Gerar aqui com Gemini'; }
    return;
  }
  if (a === 'ideias') {
    const box = $('#corr'); box.innerHTML = '<p class="mut peq">Pedindo ideias ao Gemini…</p>';
    try {
      const t = await geminiTexto(`Você ajuda um psicólogo clínico de abordagem junguiana (psicologia analítica) a criar posts de Instagram que aproximam a arte e a psicologia do dia a dia das pessoas, levando o consultório para mais perto delas: linguagem simples, sem jargão, sem promessas de resultado e respeitando o Código de Ética do psicólogo.\nTexto do post: «${p.texto}»\nTemas: ${p.temas.map(k => TEMAS[k].n).join(', ')}. Estilo visual: ${MOVS[p.base].n}.\nResponda em português, em tópicos curtos:\n1) três frases de impacto alternativas (até 12 palavras);\n2) dois exemplos do cotidiano que ilustrem o tema;\n3) três cenas para pintura, em português, uma linha cada, sem texto na imagem;\n4) uma obra de arte em domínio público que dialogue com o texto, com artista e ano;\n5) uma pergunta de reflexão para a legenda;\n6) correções de português, se houver.`);
      box.innerHTML = `<div class="dica" style="white-space:pre-wrap">${esc(t)}</div>`;
    } catch (er) { box.innerHTML = `<div class="dica al">Gemini: ${esc(er.message)}</div>`; }
    return;
  }
  if (a === 'wCarregar') return carregarArtistasMundo();
  if (a === 'importar') return $('#arqPub').click();
  if (/^imp(Tudo|Separa|Inverte|Marca|Clica|Pronto|Desiste|Sobe|Une|Move|Tira)$/.test(a)) {
    impGuarda(); const g = +b.dataset.g, i = +b.dataset.i, d = +b.dataset.d;
    if (a === 'impClica') return impClica(g, i);
    if (a === 'impPronto') return impOrdena();
    impOrd = a === 'impMarca' ? { g, seq: [] } : null;
    if (a === 'impTudo') impGr = [impJunta(impGr)];
    if (a === 'impSepara') impGr = impGr.flatMap(x => x.ims.map((y, k) => ({ leg: k ? '' : x.leg, ims: [y] })));
    if (a === 'impInverte') impGr.reverse();
    if (a === 'impSobe') impMuda(impGr, g, g + d);
    if (a === 'impMove') impMuda(impGr[g].ims, i, i + d);
    if (a === 'impUne') impGr.splice(g - 1, 2, impJunta(impGr.slice(g - 1, g + 1)));
    if (a === 'impTira') { URL.revokeObjectURL(impGr[g].ims[i].u); impGr[g].ims.splice(i, 1); if (!impGr[g].ims.length) impGr.splice(g, 1); if (!impGr.length) return fecharFicha(); }
    return impTela();
  }
  if (a === 'impOk') { impGuarda(); const gs = impGr.map(g => g.ims.map(x => x.f)), legs = impGr.map(g => g.leg || ''); fecharFicha(); impSolta(); return importaPub(gs, gs.length > 1 ? `${gs.length} posts importados` : gs[0].length > 1 ? `Carrossel com ${gs[0].length} imagens importado` : 'Post importado', legs); }
  if (a === 'perfilReal') return abrir('instagram', 'https://www.instagram.com/' + encodeURIComponent((S.perfil.usuario || '').replace(/^@/, '')) + '/', 'Instagram');
  if (a === 'irPara') return ir(b.dataset.v);
  if (a === 'novoIr') { const n = novoPost(); S.posts.unshift(n); S.atual = n.id; save(); return ir('atelie'); }
  if (a === 'abreAtelie') { S.atual = b.dataset.id; save(); return ir('atelie'); }
  if (a === 'envSerie') return enviarGemini(promptSerie(p));
  if (a === 'envSl') return enviarGemini(promptSlide(p, +b.dataset.i));
  if (a === 'envAtual') return enviarGemini(typeof mSlot === 'number' ? promptSlide(p, mSlot) : promptFormato(p, mSlot));
  if (a === 'trazerImg') { try { const b64 = await inv('ultima_imagem_baixada'); await setImg(`img:${p.id}:${slotImg(p, mSlot)}`, b64blob(b64, 'image/png')); marcaGem(p, slotImg(p, mSlot)); render(); toast('Imagem do Gemini aplicada'); } catch (er) { toast(String(er)); } return; }
  if (a === 'corFundo') { p.corFundo = b.dataset.v; save(); return render(); }
  if (a === 'recorte') { p.recorte = b.dataset.v; save(); return render(); }
  if (a === 'rSel') { rAt = +b.dataset.i; return render(); }
  if (a === 'rAdd') return $('#arqRec').click();
  if (a === 'rForma') { garanteRecortes(p, mSlot)[rAt].forma = b.dataset.v; save(); return render(); }
  if (a === 'rArranjo') { arranjo(p, mSlot); save(); return render(); }
  if (a === 'rDel') { const rs = garanteRecortes(p, mSlot); rs.splice(rAt, 1); rAt = 0; save(); return render(); }
  if (a === 'rObra') { const i = +b.dataset.i; try { toast('Baixando a obra…'); const bl = await baixarBlob(await imagemObra(OBRAS[i])); const rs = garanteRecortes(p, mSlot); const k = 'c' + uid(); await setImg(`img:${p.id}:${mSlot}:${k}`, bl); rs.push({ k, forma: 'retangulo', x: .5, y: .5, w: .4, rot: 0 }); rAt = rs.length - 1; arranjo(p, mSlot); save(); render(); } catch (er) { toast('Não consegui baixar a obra'); } return; }
  if (a === 'formato') { p.formato = b.dataset.v; if (p.texto) { p.slides = gerarSlides(p); p.legenda = gerarLegenda(p); } save(); return render(); }
  if (a === 'analisar') { p.texto = $('#texto').value; if (!p.texto.trim()) return toast('Escreva o texto primeiro'); montar(p); save(); render(); return toast('Direção, obras e roteiro criados'); }
  if (a === 'corrigir') { p.texto = $('#texto').value; return corrigir(); }
  if (a === 'aplica') { const o = +b.dataset.o, l = +b.dataset.l; p.texto = p.texto.slice(0, o) + b.dataset.r + p.texto.slice(o + l); $('#texto').value = p.texto; save(); return corrigir(); }
  if (a === 'dir') { const d = p.dirs[+b.dataset.i]; p.dirSel = +b.dataset.i; p.base = d.base; p.toque = d.toque; if (d.base === 'man') p.mandala ||= 'flor'; p.slides = gerarSlides(p); if (d.base === 'col') { p.corFundo ||= MOVS.col.pal[0]; p.recorte ||= 'arco'; p.slides.forEach(x => x.layout.veu = false); } p.pal = palDe(p.base, p.toque); p.obras = sugerirObras(p.temas, p.base, p.toque, 1); p.legenda = gerarLegenda(p); save(); return render(); }
  if (a === 'obra') { const i = +b.dataset.i; p.obras = p.obras.includes(i) ? p.obras.filter(x => x !== i) : [...p.obras, i]; p.legenda = gerarLegenda(p); save(); return render(); }
  if (a === 'arts') return abrir('arts', artsBusca(b.dataset.q), 'Google Arts & Culture');
  if (a === 'gemini') return abrir(...URLS.gemini);
  if (a === 'insta') return abrir(...URLS.insta);
  if (a === 'copSerie') return copiar(promptSerie(p));
  if (a === 'copSl') return copiar(promptSlide(p, +b.dataset.i));
  if (a === 'copStory') return copiar(promptFormato(p, 'story'));
  if (a === 'copReels') return copiar(promptFormato(p, 'reels'));
  if (a === 'copAtual') return copiar(typeof mSlot === 'number' ? promptSlide(p, mSlot) : promptFormato(p, mSlot));
  if (a === 'addSl') { p.slides.splice(p.slides.length - 1, 0, { tipo: 'Destaque', texto: '', cena: '', simb: '', layout: LAY('base', 56) }); save(); return render(); }
  if (a === 'rmSl') { p.slides.pop(); save(); return render(); }
  if (a === 'copLeg') return copiar(p.legenda);
  if (a === 'refLeg') { p.legenda = gerarLegenda(p); save(); return render(); }
  if (a === 'irMont') { mSlot = 0; return ir('montagem'); }
  if (a === 'slot') { mSlot = isNaN(+b.dataset.k) ? b.dataset.k : +b.dataset.k; rAt = 0; return render(); }
  if (a === 'lay') { slotInfo(p, mSlot).layout[b.dataset.f] = b.dataset.v; save(); $$(`[data-act=lay][data-f=${b.dataset.f}]`).forEach(x => x.classList.toggle('on', x === b)); return redesenhar(); }
  if (a === 'tiraImg') { const kk = `img:${p.id}:${slotImg(p, mSlot)}`; await kvLote([[kk, undefined]]); IMG.delete(kk); return render(); }
  if (a === 'expUm') return exportar(p, [mSlot]);
  if (a === 'expTodos') return exportar(p, [...p.slides.map((_, i) => i), 'story', 'reels']);
  if (a === 'pasta') { try { await inv('abrir_pasta'); } catch (er) { toast(String(er)); } return; }
  if (a === 'abrePost') { S.atual = b.dataset.id; mSlot = 0; save(); return ir('montagem'); }
  if (a === 'desagendar') { const x = S.posts.find(y => y.id === b.dataset.id); x.data = ''; save(); return render(); }
  if (a === 'distribuir') { for (const x of S.posts.filter(y => !y.data && y.status !== 'publicado')) x.data = proximoLivre() || ''; save(); render(); return toast('Rascunhos distribuídos'); }
  if (a === 'dia') { const i = +b.dataset.i; const d = S.perfil.dias; S.perfil.dias = d.includes(i) ? d.filter(x => x !== i) : [...d, i].sort(); save(); return render(); }
  if (a === 'limparEx') { S.posts = S.posts.filter(x => !x.exemplo); if (!S.posts.length) S.posts.push(novoPost()); S.atual = S.posts[0].id; save(); render(); return toast('Exemplos apagados'); }
  if (a === 'backup') {
    const imgs = {}; for (const k of await kvKeys()) if (/^(img|arte):/.test(k)) imgs[k] = await kvGet(k); /* arte: = as camadas do editor, para continuar editando depois de restaurar */
    try { await salvar('Backups', `backup-${ymd(new Date())}.json`, b64txt(JSON.stringify({ S: { ...S, perfil: { ...S.perfil, geminiKey: '' } }, imgs }))); toast('Cópia salva em Documentos › Ateliê Psi › Backups'); } catch (er) { toast('Erro: ' + er); }
    return;
  }
  if (a === 'restaurar') return $('#arqBk').click();
});

document.addEventListener('input', e => {
  const t = e.target; const p = P();
  if (t.id === 'texto') { p.texto = t.value; $('#cont').textContent = t.value.length + ' caracteres'; return save(); }
  if (t.id === 'notas') { p.notas = t.value; return save(); }
  if (t.id === 'legenda') { p.legenda = t.value; return save(); }
  if (t.id === 'tags') { p.hashtags = t.value; return save(); }
  if (t.dataset.sl) { p.slides[+t.dataset.sl][t.dataset.f] = t.value; atualizaPrompt(+t.dataset.sl); return save(); }
  if (t.id === 'mtxt') { slotInfo(p, mSlot).texto = t.value; save(); return redesenhar(); }
  if (t.dataset.rec) { const r = garanteRecortes(p, mSlot)[rAt]; r[t.dataset.rec] = t.dataset.rec === 'rot' ? +t.value : +t.value / 100; save(); return redesenhar(); }
  if (t.id === 'tam') { slotInfo(p, mSlot).layout.tam = +t.value; $('#tamv').textContent = t.value; save(); return redesenhar(); }
  if (t.dataset.pf) { S.perfil[t.dataset.pf] = t.value; return save(); }
  if (t.id === 'fq') { fA.q = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#fq'); n.focus(); n.setSelectionRange(pos, pos); }); }
  if (t.id === 'fart') { fArtQ = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#fart'); n.focus(); n.setSelectionRange(pos, pos); }); }
  if (t.id === 'fs') { fS = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#fs'); n.focus(); n.setSelectionRange(pos, pos); }); }
});
document.addEventListener('change', async e => {
  const t = e.target; const p = P();
  if (t.id === 'serie') { p.serie = t.value; aplicarSerie(p); if (p.texto) { p.slides = gerarSlides(p); p.legenda = gerarLegenda(p); } save(); return render(); }
  if (t.id === 'corLivre') { p.corFundo = t.value; save(); return render(); }
  if (t.id === 'mfonte') { mundoFonte = t.value; return; }
  if (t.id === 'fSerie') { fSerie = t.value; return render(); }
  if (t.id === 'wmov') { wMov = t.value; wArtistas = null; return carregarArtistasMundo(); }
  if (t.id === 'selPost') { S.atual = t.value; mSlot = 0; save(); return render(); }
  if (t.id === 'base' || t.id === 'toque') { p[t.id] = t.value; if (p.base === 'man') p.mandala ||= 'flor'; p.dirSel = -1; p.pal = palDe(p.base, p.toque); save(); return render(); }
  if (t.id === 'status') { if (typeof marcaPublicado === 'function') return marcaPublicado(p, t.value === 'publicado'); p.status = t.value; return save(); }
  if (t.id === 'veu' || t.id === 'ital') { slotInfo(p, mSlot).layout[t.id] = t.checked; save(); return redesenhar(); }
  if (t.id === 'fm') { fA.m = t.value; return render(); }
  if (t.id === 'ft') { fA.t = t.value; return render(); }
  if (t.dataset.agendar !== undefined && t.value) { S.posts.find(x => x.id === t.value).data = t.dataset.agendar; save(); return render(); }
  if (t.id === 'dataMan') { p.data = t.value; save(); return render(); }
  if (t.dataset.agdata && t.value) { const x = S.posts.find(y => y.id === t.dataset.agdata); if (x) { x.data = t.value; save(); toast?.('Agendado para ' + fmtD(t.value)); } return render(); }
  if (t.dataset.simbslide && t.value !== '') { p.slides[+t.value].simb = t.dataset.simbslide; save(); return toast(`Símbolo aplicado ao slide ${+t.value + 1}`); }
  if (t.dataset.pf) { S.perfil[t.dataset.pf] = t.value; save(); if (t.dataset.pf === 'fonte') render(); return; }
  if (t.id === 'arqRec' && t.files[0]) { const rs = garanteRecortes(p, mSlot); const k = 'c' + uid(); await setImg(`img:${p.id}:${mSlot}:${k}`, t.files[0]); rs.push({ k, forma: 'retangulo', x: .5, y: .5, w: .4, rot: 0 }); rAt = rs.length - 1; arranjo(p, mSlot); save(); return render(); }
  if (t.id === 'arq' && t.files[0]) { await setImg(`img:${p.id}:${slotImg(p, mSlot)}`, t.files[0]); marcaGem(p, slotImg(p, mSlot)); render(); return toast('Imagem aplicada'); }
  if (t.id === 'arqPub' && t.files.length) {
    const fs = [...t.files].sort((a, b) => a.name.localeCompare(b.name, 'pt', { numeric: true })); t.value = '';
    if (fs.length === 1) return importaPub([fs], 'Post importado');
    impSolta(); impGr = [{ leg: '', ims: fs.map(f => ({ f, u: URL.createObjectURL(f) })) }]; return impTela();
  }
  if (t.id === 'arqBk' && t.files[0]) {
    const arq = t.files[0]; t.value = '';
    try {
      const d = JSON.parse(await arq.text()); if (!Array.isArray(d?.S?.posts) || !d.S.posts.length) throw new Error('sem posts');
      if (!confirm(`Restaurar esta cópia (${d.S.posts.length} ${d.S.posts.length === 1 ? 'post' : 'posts'})? Os posts atuais serão trocados pelos dela. Antes, uma cópia de agora fica guardada em Perfil › Cópias de segurança.`)) return;
      await kvSet('bak:state:antes-de-restaurar-' + Date.now(), JSON.stringify(S)); const chave = S.perfil?.geminiKey;
      for (const [k, v] of Object.entries(d.imgs || {})) await kvSet(k, v); IMG.clear(); S = d.S; S.perfil = { ...PERFIL0, ...S.perfil }; S.perfil.geminiKey ||= chave || '';
      if (!S.posts.some(x => x.id === S.atual)) S.atual = S.posts[0].id; save(); render(); toast('Cópia restaurada');
    } catch (er) { toast('Este arquivo não é uma cópia do Ateliê Psi. Nada foi mudado.'); }
  }
});
document.addEventListener('click', e => { if (e.target.closest('#solta')) $('#arq')?.click(); });
document.addEventListener('dragover', e => { const z = e.target.closest?.('#solta, .palco'); if (z) { e.preventDefault(); $('#solta')?.classList.add('on'); } });
document.addEventListener('dragleave', e => { if (e.target.closest?.('#solta')) $('#solta').classList.remove('on'); });
document.addEventListener('drop', async e => {
  const z = e.target.closest?.('#solta, .palco'); if (!z) return; e.preventDefault();
  const f = [...e.dataTransfer.files].find(x => x.type.startsWith('image/')); if (!f) return;
  await setImg(`img:${P().id}:${slotImg(P(), mSlot)}`, f); render(); toast('Imagem aplicada');
});
document.addEventListener('paste', async e => {
  if (view !== 'montagem') return; const f = [...(e.clipboardData?.files || [])].find(x => x.type.startsWith('image/')); if (!f) return;
  e.preventDefault(); await setImg(`img:${P().id}:${slotImg(P(), mSlot)}`, f); render(); toast('Imagem colada');
});
window.addEventListener('hashchange', () => ir(location.hash.slice(1)));

/* ============ início ============ */
(async () => {
  await dbPronto;
  /* só começa com todos os arquivos do programa carregados (senão: "CUR is not defined") */
  if (document.readyState === 'loading') await new Promise(ok => document.addEventListener('DOMContentLoaded', ok, { once: true }));
  try {
    /* leitura que falha não é o mesmo que não ter nada: sem ler, não começa do zero por cima do que existe */
    const raw = db ? await new Promise((ok, no) => { const q = db.transaction('kv').objectStore('kv').get('state'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }) : mem.get('state');
    if (raw) { S = JSON.parse(raw); S.perfil = { ...PERFIL0, ...S.perfil }; }
  } catch (e) { console.error(e); janelaExtra = true; /* nada se grava nem se limpa */ return telaAviso('Não consegui ler o que está salvo', 'Nada foi apagado nem alterado. Feche o programa e abra de novo.'); }
  estadoLido = true;
  /* 'pronto' não existe mais: só rascunho ou publicado */
  for (const x of S.posts || []) if (x.status === 'pronto') { x.status = 'publicado'; x.publicadoEm = x.publicadoEm || x.data || ''; }
  if (!S.posts.length) {
    const ex = [
      'Assim como o raio, a verdade deve ofuscar gradualmente ou todos serão cegados.',
      'Se não fosse a mobilidade e iridescência da alma o homem estagnaria na sua maior paixão: a inércia.',
      'Uma diminuição da hipocrisia e um aumento do autoconhecimento só podem resultar numa maior consideração para com o próximo pois somos facilmente levados a transferir para nossos semelhantes a falta de respeito e a violência que praticamos contra nossa própria natureza.'
    ];
    ex.forEach(t => { const p = novoPost(t, true); p.data = proximoLivre() || ''; S.posts.push(p); });
    S.atual = S.posts[0].id; save();
  }
  ir(location.hash.slice(1) || 'inicio');
})();
document.addEventListener('click', e => { if (cpAberto && !e.target.closest('.cpost')) { cpAberto = false; render(); } });
