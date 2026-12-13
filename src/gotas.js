/* Ateliê Psi · conta-gotas
   Clicou no conta-gotas ao lado de uma bolinha de cor: o cursor vira uma mira e o próximo clique,
   em qualquer ponto da página em que você está (a lâmina, a obra, um botão, o fundo), pega aquela cor.
   A cor vai para a bolinha e se aplica na hora. Esc cancela.
   Uma lupa redonda acompanha a mira: mostra ampliado o redor do ponto, com o ponto do centro marcado. */
function poeGotasTodas(raiz = document) {
  raiz.querySelectorAll?.('input[type="color"]:not([data-gota])').forEach(i => {
    i.dataset.gota = 1;
    i.insertAdjacentHTML('afterend', `<button type="button" class="mini sec gota" title="Conta-gotas: clique aqui e depois no ponto da página com a cor que quer">${_gota}</button>`);
  });
}
new MutationObserver(() => poeGotasTodas()).observe(document.body, { childList: true, subtree: true });
setTimeout(poeGotasTodas, 0);
const GT = { inp: null, on: false, chip: null };
function gtAplica(inp, hex) {
  if (!inp || !/^#[0-9a-f]{6}$/i.test(hex || '')) return;
  inp.value = hex.toLowerCase();
  inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
}
const _hx = v => '#' + v.slice(0, 3).map(t => Math.round(t).toString(16).padStart(2, '0')).join('');
/* a cor do ponto da página: pixel do canvas ou da imagem; senão, a cor de fundo (ou do texto) do elemento */
function gtCorEm(x, y) {
  const els = document.elementsFromPoint(x, y).filter(el => !el.classList?.contains('gtchip'));
  for (const el of els) {
    if (el.tagName === 'CANVAS' || el.tagName === 'IMG') {
      try {
        const r = el.getBoundingClientRect(), w = el.tagName === 'IMG' ? el.naturalWidth : el.width, h = el.tagName === 'IMG' ? el.naturalHeight : el.height;
        if (!w || !h || !r.width || !r.height) continue;
        let px = (x - r.left) / r.width, py = (y - r.top) / r.height;
        if (el.tagName === 'IMG' && getComputedStyle(el).objectFit === 'contain') { /* imagem inteira dentro da caixa: desconta as margens */
          const k = Math.min(r.width / w, r.height / h), dw = w * k, dh = h * k, ox = (r.width - dw) / 2, oy = (r.height - dh) / 2;
          px = (x - r.left - ox) / dw; py = (y - r.top - oy) / dh; if (px < 0 || py < 0 || px > 1 || py > 1) continue;
        }
        const ix = Math.min(w - 1, Math.max(0, Math.floor(px * w))), iy = Math.min(h - 1, Math.max(0, Math.floor(py * h)));
        let d;
        if (el.tagName === 'CANVAS') d = el.getContext('2d', { willReadFrequently: true }).getImageData(ix, iy, 1, 1).data;
        else { const c = gtCorEm._c || (gtCorEm._c = document.createElement('canvas')); c.width = c.height = 1; const cx = c.getContext('2d', { willReadFrequently: true }); cx.clearRect(0, 0, 1, 1); cx.drawImage(el, ix, iy, 1, 1, 0, 0, 1, 1); d = cx.getImageData(0, 0, 1, 1).data; }
        if (d[3] > 10) return _hx([...d]);
      } catch (e) { /* imagem de outro site sem permissão de leitura: segue para o fundo */ }
      continue;
    }
    const cs = getComputedStyle(el), bg = cs.backgroundColor.match(/[\d.]+/g);
    if (bg && (bg[3] === undefined || +bg[3] > .5)) return _hx(bg.map(Number));
  }
  const b = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g); return b ? _hx(b.map(Number)) : null;
}
function gtLiga(inp) {
  GT.inp = inp; GT.on = true; document.documentElement.classList.add('gtmira');
  GT.ultima = null;
  GT.chip = Object.assign(document.createElement('div'), { className: 'gtchip', innerHTML: '<canvas width="110" height="110"></canvas><span>Clique no ponto com a cor · Esc cancela</span>' });
  document.body.appendChild(GT.chip);
}
function gtDesliga() { GT.on = false; document.documentElement.classList.remove('gtmira'); GT.chip?.remove(); GT.chip = null; }
window.addEventListener('click', async e => {
  if (GT.on) { /* o clique da mira: pega a cor e não aciona o que estiver embaixo */
    e.preventDefault(); e.stopImmediatePropagation();
    const h = GT.ultima || gtCorEm(e.clientX, e.clientY), inp = GT.inp; gtDesliga(); if (h) { gtAplica(inp, h); toast?.(`Cor ${h} aplicada.`); } return;
  }
  const g = e.target.closest?.('.gota'); if (!g) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const inp = g.previousElementSibling; if (inp?.type !== 'color') return;
  gtLiga(inp);
}, true);
['mousedown', 'pointerdown', 'mouseup', 'pointerup'].forEach(t => window.addEventListener(t, e => { if (GT.on) { e.preventDefault(); e.stopImmediatePropagation(); } }, true));
/* lupa: 11 × 11 pontos em volta da mira, cada um ampliado 10 vezes */
const GT_N = 11, GT_Z = 10;
let _gtRaf = 0, _gtXY = null;
function gtLupa() {
  _gtRaf = 0; if (!GT.on || !GT.chip || !_gtXY) return; const [x, y] = _gtXY, cv = GT.chip.querySelector('canvas'), cx = cv.getContext('2d'), m = GT_N >> 1;
  for (let j = 0; j < GT_N; j++) for (let i = 0; i < GT_N; i++) { cx.fillStyle = gtCorEm(x + i - m, y + j - m) || '#000'; cx.fillRect(i * GT_Z, j * GT_Z, GT_Z, GT_Z); }
  cx.lineWidth = 2; cx.strokeStyle = '#fff'; cx.strokeRect(m * GT_Z, m * GT_Z, GT_Z, GT_Z); cx.lineWidth = 1; cx.strokeStyle = '#000'; cx.strokeRect(m * GT_Z - 1.5, m * GT_Z - 1.5, GT_Z + 3, GT_Z + 3);
  const h = gtCorEm(x, y); GT.ultima = h;
  const sp = GT.chip.querySelector('span'); if (h) { sp.textContent = h; sp.style.background = h; sp.style.color = (typeof escuraOuClara === 'function' && escuraOuClara(h)) || '#fff'; }
}
window.addEventListener('mousemove', e => {
  if (!GT.on || !GT.chip) return; _gtXY = [e.clientX, e.clientY];
  const fora = e.clientX + 150 > innerWidth, baixo = e.clientY + 160 > innerHeight;
  GT.chip.style.left = (fora ? e.clientX - 140 : e.clientX + 22) + 'px'; GT.chip.style.top = (baixo ? e.clientY - 150 : e.clientY + 22) + 'px';
  if (!_gtRaf) _gtRaf = requestAnimationFrame(gtLupa);
}, true);
window.addEventListener('keydown', e => { if (GT.on && e.key === 'Escape') { e.stopImmediatePropagation(); gtDesliga(); } }, true);
(() => {
  const s = document.createElement('style'); s.textContent = `
html.gtmira, html.gtmira *{cursor:crosshair!important}
.gtchip{position:fixed;left:50%;top:12px;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:6px}
.gtchip canvas{width:110px;height:110px;border-radius:50%;border:3px solid #fff;box-shadow:0 3px 14px rgba(0,0,0,.55);image-rendering:pixelated;background:#222}
.gtchip span{padding:4px 9px;border-radius:12px;border:2px solid #fff;background:#222;color:#fff;font:600 12px/1 monospace;box-shadow:0 2px 8px rgba(0,0,0,.5);white-space:nowrap}`;
  document.head.appendChild(s);
})();
