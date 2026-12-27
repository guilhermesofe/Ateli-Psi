/* Ateliê Psi · Biblioteca: pastas (Documentos e OneDrive), importação em lote sem duplicatas (SHA-256),
   OCR exportado em .txt legível e paginação blindada (arquivo x impressa). */

const sha256 = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');
const b64DeBuf = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const limpaNomeArq = s => String(s || 'livro').replace(/[<>:"/\\|?*\x00-\x1f]/g, '-').replace(/\s+/g, ' ').trim().slice(0, 120);
let PASTA_ATIVA = '';
const pastaAtiva = async () => { if (!T?.core) return ''; try { PASTA_ATIVA = await T.core.invoke('pasta_biblioteca_ativa'); } catch (e) {} return PASTA_ATIVA; };

/* ---------- .txt do OCR na pasta Biblioteca\_OCR_Extraido ---------- */
async function exportaTxt(l) {
  if (!T?.core || !l) return;
  const pags = await textoLivro(l.id); if (!pags?.length) return;
  const nome = limpaNomeArq(l.titulo) + (l.vol ? ' (' + limpaNomeArq(l.vol).replace(/\//g, '-') + ')' : '') + '_OCR.txt';
  const cab = ['Título: ' + (l.titulo || ''), 'Autor: ' + (l.autor || ''), 'Volume: ' + (l.vol || ''), 'Edição: ' + (l.edicao || ''), 'Ano: ' + (l.ano || ''),
    'Deslocamento de página (impressa = arquivo + n): ' + (+l.offset || 0), 'Arquivo de origem: ' + (l.arquivo || ''), 'Páginas: ' + pags.length, 'Tipo: ' + (l.tipo || ''), ...(l.sha ? ['SHA-256: ' + l.sha] : []),
    l.ocr ? `Lido com OCR (confiança média ${l.ocr.media ?? '?'}%)` : 'Texto extraído do próprio arquivo', '=' .repeat(60), ''];
  const corpo = pags.map((t, i) => {
    const imp = l.tipo === 'epub' || l.tipo === 'txt' ? `Parte: ${i + 1}` : `[Pág. PDF: ${i + 1} | Pág. Impressa: ${pagImpressa(l, i) > 0 ? pagImpressa(l, i) : 'pré-textual'}]`;
    return imp + '\n' + String(t || '').replace(/\r/g, '').replace(/[^\S\n]+/g, ' ').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f�]/g, '').trim() + '\n';
  }).join('\n');
  try { await T.core.invoke('salvar_ocr_txt', { nome, texto: cab.join('\n') + '\n' + corpo, antigo: l.txtNome && l.txtNome !== nome ? l.txtNome : null }); l.txtNome = nome; await kvSet('jung:livros', LIVROS); } catch (e) {}
}
/* mudou título, autor, volume, edição, ano ou deslocamento: o .txt acompanha (sem novo OCR) */
let txtT; document.addEventListener('change', e => { const t = e.target; if (t.dataset?.liv == null) return; clearTimeout(txtT); txtT = setTimeout(() => exportaTxt(LIVROS[+t.dataset.liv]), 600); });
const _salvaPagTxt = salvaPaginaTexto;
salvaPaginaTexto = async function (l, ...r) { const x = await _salvaPagTxt(l, ...r); clearTimeout(txtT); txtT = setTimeout(() => exportaTxt(l), 1500); return x; };

/* ---------- importação em lote, sem duplicatas ---------- */
const _importarOrig = importarLivros;
importarLivros = async function (files, opt = {}) {
  await carregaLivros(); const imgs = files.filter(f => /\.(png|jpe?g|webp|bmp)$/i.test(f.name)), docs = files.filter(f => !imgs.includes(f));
  if (imgs.length) await _importarOrig(imgs, opt.manter);
  const dup = [];
  for (const [k, f] of docs.entries()) {
    window.LOTE = docs.length > 1 ? `Livro ${k + 1} de ${docs.length} — ` : '';
    let buf; try { buf = await f.arrayBuffer(); } catch (e) { toast(`Não consegui ler ${f.name}`); continue; }
    const hash = await sha256(buf);
    const ja = LIVROS.find(l => l.sha === hash);
    if (ja && !opt.forcar) { dup.push(ja.titulo); if (f.daPasta && !ja.arquivo) { ja.arquivo = f.name; ja.raiz = f.raiz; } continue; }
    let g = { name: f.name, size: f.size ?? buf.byteLength, daPasta: !!f.daPasta, arrayBuffer: async () => buf };
    /* de fora (Downloads etc.): copia para a pasta Biblioteca, que passa a refletir o acervo */
    /* o livro não é copiado para pasta nenhuma: o original fica guardado no próprio programa */
    const pr = await transcricaoPronta(hash, f.name); if (pr) { window.PRE_PAGS = pr.pags; window.LOTE = (window.LOTE || '') + 'transcrição pronta — '; }
    const antes = LIVROS.length; try { await _importarOrig([g]); } finally { window.PRE_PAGS = null; }
    const novo = LIVROS.length > antes ? LIVROS[LIVROS.length - 1] : null;
    if (novo) { novo.sha = hash; if (f.raiz != null) novo.raiz = f.raiz; if (opt.manter) Object.assign(novo, opt.manter); if (pr) { Object.assign(novo, pr.meta); novo.txtNome = pr.arq; } await kvSet('jung:livros', LIVROS); if (!pr) await exportaTxt(novo); }
  }
  window.LOTE = '';
  if (dup.length) toast(dup.length === 1 ? `“${dup[0]}” já está na biblioteca (mesmo conteúdo). Para ler de novo, use ↻ Reindexar no livro.` : `${dup.length} livros já estavam na biblioteca (mesmo conteúdo): não foram indexados de novo.`);
  render();
};
/* pasta: passa a raiz de cada arquivo adiante */
const _sincOrig = sincronizarPasta;
sincronizarPasta = async function (avisar) { await pastaAtiva(); return _sincOrig(avisar); };

/* ---------- reindexar (novo OCR) mantendo os dados que ele preencheu ---------- */
async function reindexar(i) {
  const l = LIVROS[i]; if (!l) return;
  let buf = null;
  try { if (l.daPasta && T?.core) { const b = atob(await T.core.invoke('ler_biblioteca', { nome: l.arquivo, raiz: l.raiz ?? null })); const u = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k); buf = u.buffer; }
    else { const a = await kvGet('jung:arq:' + l.id); buf = a instanceof ArrayBuffer ? a : a?.buffer || null; } } catch (e) {}
  if (!buf) return toast('Não encontrei o arquivo deste livro para ler de novo');
  if (!confirm(`Ler “${l.titulo}” de novo (novo OCR)? Título, autor, volume, edição, ano e deslocamento serão mantidos.`)) return;
  const manter = { titulo: l.titulo, autor: l.autor, vol: l.vol, edicao: l.edicao, ano: l.ano, offset: l.offset, txtNome: l.txtNome };
  /* lê primeiro; o livro antigo só sai se o novo entrou (antes ele saía antes, e uma leitura que falhasse fazia o livro sumir) */
  const antes = new Set(LIVROS.map(x => x.id));
  await importarLivros([{ name: l.arquivo || l.titulo + '.pdf', size: buf.byteLength, daPasta: !!l.daPasta, raiz: l.raiz, arrayBuffer: async () => buf }], { forcar: true, manter });
  const novo = LIVROS.find(x => !antes.has(x.id)); if (!novo) return;
  const k = LIVROS.findIndex(x => x.id === l.id); if (k >= 0) { LIVROS.splice(k, 1); LIVROS.splice(LIVROS.indexOf(novo), 1); LIVROS.splice(k, 0, novo); }
  await kvSet('jung:livros', LIVROS); await kvSet('jung:txt:' + l.id, undefined); await kvSet('jung:arq:' + l.id, undefined); TXT.delete(l.id); TXTN?.delete?.(l.id); if (typeof IDX !== 'undefined') IDX = null;
  jRes = null; jUltimos = []; if (view === 'jung') { if (jQ) await fazBusca(); else render(); }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-act="jReindex"]'); if (b) reindexar(+b.dataset.i); });

/* ---------- tela: caminho da pasta ativa, botão Reindexar, página do arquivo x impressa no leitor ---------- */
const _vJungBibl = V.jung;
V.jung = () => {
  let h = _vJungBibl();
  if (PASTA_ATIVA) h = h.replace('Coloque todos os livros em Documentos › Ateliê Psi › Biblioteca:', `Pasta ativa: <b>${esc(PASTA_ATIVA)}</b> (também leio Documentos e OneDrive, com subpastas). Coloque os livros lá:`);
  h = h.replace(/<button class="mini sec" data-act="jRmLivro" data-i="(\d+)"/g, '<button class="mini sec" data-act="jReindex" data-i="$1" title="Ler de novo (novo OCR), mantendo os dados">↻ Reindexar</button><button class="mini sec" data-act="jRmLivro" data-i="$1"');
  return h;
};
const _desPagBibl = desenhaPagina;
desenhaPagina = async function (...a) {
  const r = await _desPagBibl.apply(this, a); const inp = $('#lPag'); if (!inp || !LEITOR) return r;
  let el = $('#lPagImp'); if (!el) { inp.insertAdjacentHTML('afterend', '<span id="lPagImp" class="peq mut" style="margin-left:8px"></span>'); el = $('#lPagImp'); }
  const l = LEITOR.l, i = LEITOR.pag; el.textContent = l.tipo === 'pdf' || l.tipo === 'img' ? `arquivo p. ${i + 1} · ${pagRef(l, i)}` : '';
  return r;
};
pastaAtiva();

/* ---------- transcrições prontas: o OCR feito num computador vale em todos ----------
   O .txt em Biblioteca\_OCR_Extraido leva o SHA-256 do livro. Quem abre o programa com a mesma
   pasta (ex.: OneDrive compartilhado) usa a transcrição pronta: nada de OCR de novo. */
let PRONTAS = null;
const chaveNome = n => normT(String(n || '').replace(/(_OCR)?\.[a-z0-9]{2,5}$/i, '').replace(/[_\-]+/g, ' ')).trim();
async function transcricaoPronta(hash, arqNome) {
  return null;   /* desligado: nada de reaproveitar OCR da pasta; o OCR só roda no livro importado à mão */
  if (!T?.core) return null;
  try {
    if (!PRONTAS) { PRONTAS = new Map(); for (const x of await T.core.invoke('transcricoes_prontas')) { const [r, nome, sha, origem] = x.split('\t'); const v = { raiz: +r, nome };
      if (sha) PRONTAS.set(sha, v); PRONTAS.set('n:' + chaveNome(origem || nome.split('/').pop()), v); } }
    const t = PRONTAS.get(hash) || (arqNome ? PRONTAS.get('n:' + chaveNome(arqNome)) : null); if (!t) return null;
    const b = atob(await T.core.invoke('ler_biblioteca', { nome: t.nome, raiz: t.raiz })); const u = new Uint8Array(b.length); for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k);
    return lerTranscricao(new TextDecoder().decode(u), t.nome.split('/').pop());
  } catch (e) { return null; }
}
function lerTranscricao(txt, arq) {
  const k = txt.indexOf('\n' + '='.repeat(60));
  if (k < 0) { /* transcrição simples, sem cabeçalho: marcas de página, quebras de página ou blocos */
    let pg = txt.split(/^\s*(?:\[\s*P[áa]g(?:ina)?\.?[^\]\n]*\]|-{2,}\s*P[áa]gina\s+\d+\s*-{2,}|P[áa]gina\s+\d+)\s*$/im).map(x => x.trim()).filter(Boolean);
    if (pg.length < 2) pg = txt.includes('\f') ? txt.split('\f') : txt.match(/[\s\S]{1,3500}(\n|$)/g) || [txt];
    return txt.replace(/\s/g, '').length > 200 ? { pags: pg, meta: {}, arq } : null; }
  const cab = Object.fromEntries(txt.slice(0, k).split('\n').map(l => { const i = l.indexOf(': '); return i > 0 ? [l.slice(0, i), l.slice(i + 2).trim()] : null; }).filter(Boolean));
  const corpo = txt.slice(k + 61), partes = corpo.split(/^(?:\[Pág\. PDF: \d+ \|[^\]\n]*\]|Parte: \d+)\n/m).slice(1).map(x => x.replace(/\n+$/, ''));
  if (!partes.length) return null;
  const meta = { titulo: cab['Título'] || undefined, autor: cab['Autor'] || undefined, vol: cab['Volume'] || undefined, edicao: cab['Edição'] || undefined, ano: cab['Ano'] || undefined, offset: +(cab['Deslocamento de página (impressa = arquivo + n)'] || 0) };
  Object.keys(meta).forEach(x => meta[x] === undefined && delete meta[x]);
  if (/OCR/.test(txt.slice(0, k))) meta.ocr = { media: +((txt.slice(0, k).match(/confiança média (\d+)/) || [])[1]) || null, pronto: true };
  return { pags: partes, meta, arq };
}
for (const nome of ['lerPDF', 'lerEPUB', 'lerMOBI']) { const orig = window[nome]; if (typeof orig !== 'function') continue;
  window[nome] = function (...a) { if (window.PRE_PAGS) { const p = window.PRE_PAGS; p.meta ||= {}; return nome === 'lerMOBI' ? p : Promise.resolve(p); } return orig.apply(this, a); }; }
