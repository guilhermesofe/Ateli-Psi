/* Ateliê Psi · Tamanho da interface: tudo menor (padrão 85%), com A− / A+ na barra lateral. Ctrl + / Ctrl − também funcionam. */
const ZOOMS = [.7, .75, .8, .85, .9, 1, 1.1];
function aplicaZoom() {
  const z = S.perfil.zoom || .85, wv = window.__TAURI__?.webview?.getCurrentWebview?.();
  if (wv?.setZoom) { document.documentElement.style.zoom = ''; wv.setZoom(z).catch(() => { document.documentElement.style.zoom = z; }); }
  else document.documentElement.style.zoom = z;
  const r = document.getElementById('zoomVal'); if (r) r.textContent = Math.round(z * 100) + '%';
}
(function () {
  const side = document.querySelector('aside'); if (side) side.insertAdjacentHTML('beforeend', `<div class="zoomctl" title="Tamanho da interface"><button data-zoom="-1">A−</button><span id="zoomVal"></span><button data-zoom="1">A+</button></div>`);
  document.addEventListener('click', e => { const b = e.target.closest('[data-zoom]'); if (!b) return;
    const z = S.perfil.zoom || .85, i = ZOOMS.reduce((m, v, k) => Math.abs(v - z) < Math.abs(ZOOMS[m] - z) ? k : m, 0);
    S.perfil.zoom = ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, i + +b.dataset.zoom))]; save(); aplicaZoom(); });
  aplicaZoom();
})();
