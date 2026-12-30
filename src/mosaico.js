/* Ateliê Psi · Mosaico: escolher que parte da obra aparece em cada quadro (Arthur, 30/12).
   Em Montar, na lâmina grande: arrastar dentro de um quadro move a obra só nele; clicar num quadro mostra − + (aproximar) e ↺ (volta à parte automática).
   Os recortes ficam em slide.mosq; o desenho está em casa.js (mosGrade, mosCorte). */
let MOS = null, mosOcup = false, mosDe = null;
const mosVale = () => view === 'montagem' && P() && !P().trancado && !document.getElementById('editor') && casaModelo(P(), mSlot) === 'mosaico';
const mosTexto = (p, si) => mSlot === 'story' ? (si.texto || p.slides[0]?.texto || '') : (si.texto || '');
/* a grade, em pixels da tela, e o quadro sob o ponto */
function mosMede() {
  const cv = document.getElementById('cv'), p = P(), si = slotInfo(p, mSlot) || {}; if (!cv) return null;
  const r = cv.getBoundingClientRect(), g = mosGrade(1080, 1080 * cv.height / cv.width, si, mosTexto(p, si)), e = r.width / 1080; return { cv, r, g, e, si, p };
}
function mosAcha(x, y) {
  const m = mosMede(); if (!m) return -1; const c = Math.floor((x - m.r.left) / m.e / (m.g.cw + m.g.gap)), l = Math.floor((y - m.r.top) / m.e / (m.g.chh + m.g.gap));
  return x < m.r.left || y < m.r.top || c < 0 || c > 2 || l < 0 || l > 2 ? -1 : l * 3 + c;
}
/* enquanto arrasta, desenha uma cópia, uma vez por vez; ao soltar, grava */
async function mosDesenha(fim) {
  if (fim) { clearTimeout(mosDesenha.t); save(); return redesenhar(); }
  if (mosOcup) { mosDe = true; return; } mosOcup = true;
  try { const p = P(), cv = document.getElementById('cv'); await desenhar(cv, { ...p, editadas: [] }, mSlot, cv.width / FMT[typeof mSlot === 'number' ? 'slide' : mSlot][0], true); } catch (e) { console.warn(e); }
  mosOcup = false; if (mosDe) { mosDe = null; if (MOS?.arr) mosDesenha(); }
}
async function mosMuda(k, f) {
  const m = mosMede(), img = MOS?.img || await imagemDaLamina(m.p, mSlot); if (!m || !img) return;
  const c = mosCorte(img, m.si, k, m.g.cw, m.g.chh), n = f(c, img, m); const t = mosCorte(img, { mosq: { [k]: n } }, k, m.g.cw, m.g.chh);
  (m.si.mosq ||= {})[k] = { x: +t.x.toFixed(4), y: +t.y.toFixed(4), z: +t.z.toFixed(3) };
}
function mosBarra() {
  document.querySelector('.mosq')?.remove(); if (!MOS || !mosVale()) return; const m = mosMede(); if (!m) return;
  const w = m.g.cw * m.e, h = m.g.chh * m.e, d = document.createElement('div'); d.className = 'mosq'; d.style.width = '100px'; document.body.appendChild(d); const z = d.getBoundingClientRect().width / 100 || 1; /* zoom da tela */
  d.style.cssText = `left:${(m.r.left + (MOS.k % 3) * (w + m.g.gap * m.e)) / z}px;top:${(m.r.top + Math.floor(MOS.k / 3) * (h + m.g.gap * m.e)) / z}px;width:${w / z}px;height:${h / z}px`;
  d.innerHTML = '<div><button data-mos="menos" title="Afastar (mostrar mais da obra)">−</button><button data-mos="mais" title="Aproximar">+</button><button data-mos="auto" title="Voltar à parte automática">↺</button></div>';
  d.querySelector('[data-mos=auto]').disabled = !m.si.mosq?.[MOS.k];
}
document.addEventListener('pointermove', e => {
  const A = MOS?.arr; if (A) { const m = mosMede(); if (!m || !MOS.img) return; if (!A.foi && Math.hypot(e.clientX - A.x, e.clientY - A.y) < 4) return; A.foi = true;
    const dx = (e.clientX - A.ux) / m.e / m.g.cw, dy = (e.clientY - A.uy) / m.e / m.g.chh; A.ux = e.clientX; A.uy = e.clientY;
    mosMuda(MOS.k, (c, img) => ({ z: c.z, x: c.x - dx * c.sw / img.width, y: c.y - dy * c.sh / img.height })).then(() => mosDesenha()); return; }
  if (e.target.id === 'cv') { const k = mosVale() ? mosAcha(e.clientX, e.clientY) : -1; e.target.style.cursor = k >= 0 ? 'grab' : ''; e.target.title = k >= 0 ? 'Arraste para escolher a parte da obra neste quadro; clique para aproximar' : ''; }
});
document.addEventListener('pointerdown', async e => {
  if (e.target.closest?.('.mosq')) return; const k = e.target.id === 'cv' && !e.button && mosVale() ? mosAcha(e.clientX, e.clientY) : -1;
  if (k < 0) { if (MOS) { MOS = null; mosBarra(); } return; }
  e.preventDefault(); const eu = MOS = { k, img: null, arr: { x: e.clientX, y: e.clientY, ux: e.clientX, uy: e.clientY } }; mosBarra(); const i = await imagemDaLamina(P(), mSlot); eu.img = i; if (!i && MOS === eu) { MOS = null; mosBarra(); }
});
document.addEventListener('pointerup', () => { const A = MOS?.arr; if (!A) return; MOS.arr = null; if (A.foi) setTimeout(() => mosDesenha(true), 0); mosBarra(); });
document.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-mos]'); if (!b || !MOS || !mosVale()) return; const a = b.dataset.mos, si = slotInfo(P(), mSlot);
  if (a === 'auto') { delete si.mosq[MOS.k]; if (!Object.keys(si.mosq).length) delete si.mosq; } else await mosMuda(MOS.k, c => ({ ...c, z: Math.min(12, c.z * (a === 'mais' ? 1.25 : .8)) }));
  mosDesenha(true); mosBarra();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && MOS) { MOS = null; mosBarra(); } });
{ const r0 = render; render = function (...a) { MOS = null; document.querySelector('.mosq')?.remove(); return r0.apply(this, a); }; }
window.addEventListener('resize', mosBarra); document.addEventListener('scroll', mosBarra, true);
/* a explicação no painel, só no Mosaico */
{ const p0 = painelCasa; painelCasa = p => { const h = p0(p); return casaModelo(p, mSlot) === 'mosaico' ? h.replace(/<\/div>\s*$/, '<p class="peq mut" style="margin:8px 0 0">Mosaico: arraste dentro de cada quadro da lâmina para escolher a parte da obra. Clique num quadro para aproximar.</p></div>') : h; }; }
