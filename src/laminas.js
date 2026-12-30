/* Ateliê Psi · lâminas
   1. Bordas com prévia (como os modelos), disponíveis em qualquer lâmina, inclusive no panorama e nas editadas.
   2. Editor: trocar de lâmina sem sair (a atual é salva se mudou) e copiar/colar objetos entre lâminas (Ctrl+C / Ctrl+V). */

/* ---------- 1. bordas com prévia ---------- */
const BORDA_MINI = {};
let bordaFila = Promise.resolve();
/* cor da borda (Arthur, 30/12): bolinhas prontas, com as cores da própria obra, e a roda para qualquer outra. Escolher a cor sem borda já põe a fina */
function coresDaBorda(p, si) {
  const at = String(si.corBorda || p.corBorda || '#f4ecdd').toLowerCase(), l = [['#f4ecdd', 'Creme'], ['#ffffff', 'Branco'], ['#15120f', 'Preto'], ['#c9a45c', 'Dourado'], ...((typeof CORES_OBRA !== 'undefined' && CORES_OBRA[p.id]) || []).slice(0, 4).map(c => [c, 'Cor da obra'])].filter(([c], i, a) => a.findIndex(x => x[0].toLowerCase() === c.toLowerCase()) === i);
  const tem = !!(si.borda ?? p.borda), on = c => tem && at === c.toLowerCase();
  return `<div class="linha cvar corbor"><span class="peq mut">Cor da borda:</span>${l.map(([c, n]) => `<button class="corb ${on(c) ? 'on' : ''}" data-corbor="${c}" title="${n}" aria-label="${n}" style="background:${c}"></button>`).join('')}<input type="color" data-corborda value="${/^#[0-9a-f]{6}$/i.test(at) ? at : '#f4ecdd'}" title="Escolher outra cor" class="${tem && !l.some(([c]) => on(c)) ? 'on' : ''}"></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-corbor]'); if (!b) return; const p = P(), si = slotInfo(p, mSlot); if (!si || p.trancado) return; si.corBorda = b.dataset.corbor; if (!(si.borda ?? p.borda)) si.borda = 'fina'; save(); render(); });
document.addEventListener('change', e => { if (!e.target.matches?.('[data-corborda]')) return; const p = P(), si = slotInfo(p, mSlot); if (!si || p.trancado) return; si.corBorda = e.target.value; if (!(si.borda ?? p.borda)) si.borda = 'fina'; save(); render(); });
function painelBordas(p) {
  const si = slotInfo(p, mSlot) || {}, b = si.borda ?? p.borda ?? '';
  return `<div class="borda-pan"><label>Borda</label><div class="seg crow">${BORDAS.map(([v, n]) => `<button data-borda="${v}" class="${b === v ? 'on' : ''}" title="${esc(n)}"><img class="cmini" alt=""><span>${esc(n)}</span></button>`).join('')}</div>
    ${coresDaBorda(p, si)}</div>`;
}
/* prévia: a lâmina é desenhada uma vez, sem borda; cada botão mostra a borda por cima, engrossada para se ver no tamanho pequeno */
function bordaNaPrevia(ctx, W, H, b, cor) {
  if (!b) return; const u = W / 1080; ctx.save(); ctx.strokeStyle = cor; ctx.fillStyle = cor;
  if (b === 'passe') { const m = 46 * u; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.fill('evenodd'); }
  else { const m = 34 * u, lw = Math.max(1, ({ fina: 2, dupla: 1.6, grossa: 10 }[b] || 2) * u * 2.4); ctx.lineWidth = lw; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); if (b === 'dupla') ctx.strokeRect(m + 14 * u, m + 14 * u, W - 2 * m - 28 * u, H - 2 * m - 28 * u); }
  ctx.restore();
}
function bordaMiniaturas(p) {
  const si = slotInfo(p, mSlot) || {}, cor = si.corBorda || p.corBorda || '#f4ecdd';
  const base = JSON.stringify([p.id, mSlot, si.texto, si.rotulo, si.autor, si.casa ?? p.casa, si.corCasa || p.corCasa, cor, si.usa || p.usa, si.fpos || p.fpos, p.base, p.slides.length, (p.editadas || []).includes(String(mSlot)), p.sigArte?.[mSlot]]);
  const bts = [...document.querySelectorAll('.borda-pan [data-borda]')]; if (!bts.length) return;
  const pinta = fundo => bts.forEach(bt => { const im = bt.querySelector('img.cmini'), k = base + '|' + bt.dataset.borda; if (!im) return;
    if (!BORDA_MINI[k]) { const c = document.createElement('canvas'); c.width = fundo.width; c.height = fundo.height; const x = c.getContext('2d'); x.drawImage(fundo, 0, 0); bordaNaPrevia(x, c.width, c.height, bt.dataset.borda, cor); BORDA_MINI[k] = c.toDataURL('image/jpeg', .85); }
    im.src = BORDA_MINI[k]; });
  if (BORDA_MINI[base]) return pinta(BORDA_MINI[base]);
  bordaFila = bordaFila.then(async () => {
    try { const q = JSON.parse(JSON.stringify(p)); q._semBorda = true;
      const cv = document.createElement('canvas'); await desenhar(cv, q, mSlot, .2); BORDA_MINI[base] = cv; if (bts[0].isConnected) pinta(cv); } catch (e) {}
  });
}
function poeBordas() {
  if (view !== 'montagem' || !P()?.slides?.length || typeof BORDAS === 'undefined') return;
  /* o seletor antigo (só texto) sai: fica um só, com prévia */
  document.querySelectorAll('.casa-pan [data-borda]').forEach(b => b.closest('div[style*="margin-top:8px"]')?.remove());
  if (document.querySelector('.borda-pan')) return bordaMiniaturas(P());
  const ap = document.querySelector('.casa-pan') || document.querySelector('.mont .abas'); if (!ap) return;
  ap.insertAdjacentHTML('afterend', painelBordas(P())); bordaMiniaturas(P());
}
const _renderBordas = render;
render = function (...a) { const r = _renderBordas.apply(this, a); Promise.resolve(r).then(() => setTimeout(poeBordas, 0)); return r; };

/* ---------- 2. editor: lâminas no topo ---------- */
const edSerialDoc = () => { try { return typeof edSerial === 'function' ? edSerial(ED.doc) : JSON.stringify(ED.doc); } catch (e) { return ''; } };
const _abrirEdLam = abrirEditor;
abrirEditor = async function (post, slot) {
  const r = await _abrirEdLam.apply(this, arguments);
  setTimeout(() => { if (ED) ED._ini = edSerialDoc(); poeLaminasEd(); }, 400);
  return r;
};
function poeLaminasEd() {
  const tit = document.querySelector('#editor .edtit'); if (!tit || !ED?.post?.slides || document.querySelector('#editor .edlams')) return;
  const n = ED.post.slides.length; if (n < 2 && typeof ED.slot === 'number') return;
  tit.insertAdjacentHTML('afterend', `<span class="edlams" title="Trocar de lâmina (a atual é salva se mudou)">${ED.post.slides.map((s, i) => `<button class="${ED.slot === i ? 'on' : ''}" data-edlam="${i}">${i + 1}</button>`).join('')}</span>`);
}
new MutationObserver(() => { if (document.querySelector('#editor .edtit') && !document.querySelector('#editor .edlams')) poeLaminasEd(); })
  .observe(document.documentElement, { childList: true, subtree: true });
window.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-edlam]'); if (!b || !ED) return; e.stopImmediatePropagation(); e.preventDefault();
  const k = +b.dataset.edlam; if (k === ED.slot) return;
  const mudou = ED._ini != null && ED._ini !== edSerialDoc();
  if (mudou) { if (await salvarArte() === false) return; } else fecharEditor();
  mSlot = k; await render(); await abrirEditor(P(), k);
}, true);

/* ---------- 3. copiar e colar objetos (também de uma lâmina para outra) ---------- */
let ED_CLIP = null;
document.addEventListener('keydown', e => {
  if (!ED || !document.getElementById('editor') || !(e.ctrlKey || e.metaKey)) return;
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
  const k = e.key.toLowerCase();
  if (k === 'c') {
    const c = ED.doc.camadas[ED.sel]; if (!c) return; e.preventDefault(); e.stopImmediatePropagation();
    ED_CLIP = { c: JSON.parse(JSON.stringify(c)), de: ED.post.id + ':' + ED.slot, W: ED.doc.W, H: ED.doc.H };
    return toast(`Copiado: ${c.nome || 'objeto'}. Ctrl+V cola nesta ou em outra lâmina.`);
  }
  if (k === 'v' && ED_CLIP) {
    e.preventDefault(); e.stopImmediatePropagation();
    const x = JSON.parse(JSON.stringify(ED_CLIP.c)); x.id = edId(); delete x.base;
    const sx = ED.doc.W / (ED_CLIP.W || ED.doc.W), sy = ED.doc.H / (ED_CLIP.H || ED.doc.H);
    x.x = (x.x || 0) * sx; x.y = (x.y || 0) * sy; if (x.w) x.w *= sx; if (x.h) x.h *= sy;
    if (ED_CLIP.de === ED.post.id + ':' + ED.slot) { x.x += 30; x.y += 30; }
    ED.doc.camadas.push(x); ED.sel = ED.doc.camadas.length - 1; edMudou(true);
    return toast(`Colado: ${x.nome || 'objeto'}`);
  }
}, true);

/* a borda também na lâmina editada: a arte salva é desenhada pronta, então a borda vai por cima dela
   (quando a arte está desatualizada, o caminho normal já desenha a borda: não duplica) */
function desenhaBorda(cv, post, slot) {
  const si = slotInfo(post, slot) || {}, b = si.borda ?? post.borda; if (!b) return;
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height, cor = si.corBorda || post.corBorda || '#f4ecdd', u = W / 1080;
  ctx.save(); ctx.strokeStyle = cor; ctx.fillStyle = cor;
  if (b === 'passe') { const m = 46 * u; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.fill('evenodd'); ctx.globalAlpha = .35; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5 * u; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); }
  else { const m = 34 * u, lw = ({ fina: 2, dupla: 1.6, grossa: 10 }[b] || 2) * u; ctx.lineWidth = lw; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); if (b === 'dupla') ctx.strokeRect(m + 12 * u, m + 12 * u, W - 2 * m - 24 * u, H - 2 * m - 24 * u); }
  ctx.restore();
}
const _desenharBordaEd = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  const r = await _desenharBordaEd.apply(this, arguments);
  try {
    if (!(post.editadas || []).includes(String(slot))) return r;
    const velha = post.sigArte?.[slot] && typeof sigLam === 'function' && post.sigArte[slot] !== sigLam(post, slot);
    if (!velha && cv.width && !post._semBorda) desenhaBorda(cv, post, slot);
  } catch (e) {}
  return r;
};
