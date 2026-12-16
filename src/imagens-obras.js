/* Obras sem imagem: as miniaturas vêm no instalador (baixadas no build, de várias fontes).
   A lista miniaturas/sem-imagem.json traz as obras que nenhuma fonte entrega: essas não aparecem.
   Se faltar a miniatura de alguma outra, tenta o museu na hora; se também falhar, fica um quadro com o título
   no lugar da imagem (a obra não some da lista). */
let SEM_IMG = new Set();
fetch('miniaturas/sem-imagem.json').then(r => r.ok ? r.json() : []).catch(() => []).then(l => { if (Array.isArray(l) && l.length) { SEM_IMG = new Set(l); if (typeof render === 'function') render(); } });
const semImagem = q => !!q && SEM_IMG.has(q);
const ampSemImg = i => typeof AMP !== 'undefined' && semImagem(AMP[i]?.q);
/* o Art Institute of Chicago só entrega bem a largura 843 */
const urlConserta = u => String(u || '').replace(/(www\.artic\.edu\/iiif\/2\/[^/]+\/full\/)\d+,/, '$1843,');
const cardDaObra = im => im.closest('.obra, .edcard, .curit') || im;

window.addEventListener('error', e => {
  const im = e.target; if (im?.tagName !== 'IMG' || (im.dataset.amp == null && !im.classList.contains('mini-obra'))) return;
  e.stopImmediatePropagation();
  const remoto = urlConserta(im.dataset.remoto || im.dataset.remoto2);
  if (!im.dataset.fase && remoto) { im.dataset.fase = 'remoto'; if (!/upload\.wikimedia\.org/.test(remoto)) im.removeAttribute('crossorigin'); im.src = remoto; return; }
  /* recusa por excesso de pedidos (Wikimedia, erro 429): espera e tenta de novo, até 5 vezes, antes de pôr o quadro com o título */
  const n = +(im.dataset.tentou || 0), src = im.src;
  if (/^https:\/\//.test(src) && n < 5) { im.dataset.tentou = n + 1; setTimeout(() => { if (im.isConnected) { im.removeAttribute('src'); im.src = src; } }, Math.min(30000, 2000 * 2 ** n) + Math.random() * 1500); return; }
  if (typeof quadroSemImagem === 'function') quadroSemImagem(im); else cardDaObra(im).remove();
}, true);

/* as listas não oferecem obra sem imagem */
/* obrasAmpDoTexto: a obra sem imagem já sai na definição única, em motor-busca.js */
if (typeof obrasDoEixo === 'function') { const _e = obrasDoEixo; obrasDoEixo = function (p, e, n = 3, fora = []) { return _e.call(this, p, e, n + 6, fora).filter(x => !ampSemImg(x.i)).slice(0, n); }; }

/* depois de cada tela: some com as obras sabidas sem imagem */
function varreObras() {
  if (!SEM_IMG.size) return;
  document.querySelectorAll('img[data-amp], img.mini-obra').forEach(im => {
    const q = im.dataset.amp != null ? AMP[+im.dataset.amp]?.q : (im.getAttribute('src') || '').match(/miniaturas\/([^/.]+)\.webp/)?.[1];
    if (semImagem(q)) cardDaObra(im).remove();
  });
}
{ const _r = render; render = function (...a) { const r = _r.apply(this, a); Promise.resolve(r).then(() => setTimeout(varreObras, 0)); return r; }; }
