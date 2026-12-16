/* Ateliê Psi · prévia flutuante do Feed (só em Montar e no editor de lâminas, o "Continuar editando").
   Uma aba discreta presa na borda direita. Com o mouse em cima, abre a grade do Feed do Instagram
   (3 colunas, recorte 3:4 do perfil): primeiro o post que está sendo editado, depois os já publicados,
   do mais recente ao mais antigo. Fecha quando o mouse sai. */
(function () {
  const caixa = document.createElement('div');
  caixa.id = 'pvfeed'; caixa.className = 'pvfeed'; caixa.hidden = true;
  caixa.innerHTML = '<div class="pvf-painel" role="dialog" aria-label="Prévia do Feed"><div class="pvf-topo"><b>Feed</b><span class="peq mut">como fica no perfil</span></div><div class="pvf-grade"></div></div>'
    + '<div class="pvf-aba" aria-label="Prévia do Feed" title="Prévia do Feed"><span>▦</span><span>Feed</span></div>';
  document.body.appendChild(caixa);
  const grade = caixa.querySelector('.pvf-grade');
  const MAX_PUB = 17; /* com o atual, 6 linhas de 3 */
  let ger = 0, tAbre = null;

  const noEditor = () => !!document.getElementById('editor');
  const vale = () => noEditor() || view === 'montagem';
  function atualiza() {
    const v = vale();
    if (caixa.hidden === v) caixa.hidden = !v;
    if (!v) fecha();
  }

  /* recorte central 3:4, como no grid do perfil */
  function recorta(off, cv) {
    if (!off.width || !off.height) return;
    const r = 3 / 4; let w = off.width, h = off.height;
    if (w / h > r) w = h * r; else h = w / r;
    cv.width = Math.round(w); cv.height = Math.round(h);
    cv.getContext('2d').drawImage(off, (off.width - w) / 2, (off.height - h) / 2, w, h, 0, 0, cv.width, cv.height);
  }
  async function capa(p, cv) {
    const off = document.createElement('canvas');
    /* no editor, a 1ª lâmina aparece como está agora, antes mesmo de concluir */
    if (typeof ED !== 'undefined' && ED && ED.post === p && ED.slot === 0 && typeof renderDoc === 'function') await renderDoc(off, .3);
    else if (p.slides?.length) await desenhar(off, p, 0, .3);
    else return;
    recorta(off, cv);
  }
  const quando = p => p.data || p.publicadoEm || '';
  function abre() {
    if (!vale()) return;
    caixa.classList.add('on');
    const g = ++ger;
    const atual = (typeof ED !== 'undefined' && ED?.post) || (typeof P === 'function' ? P() : null);
    const pubs = (S.posts || []).filter(p => p.status === 'publicado' && p !== atual)
      .sort((a, b) => quando(b).localeCompare(quando(a)) || (b.criado || 0) - (a.criado || 0)).slice(0, MAX_PUB);
    const lista = [...(atual ? [atual] : []), ...pubs];
    grade.innerHTML = lista.length
      ? lista.map((p, i) => `<div class="pvf-cel${p === atual ? ' atual' : ''}"><canvas></canvas>${p === atual ? '<span class="pvf-tag">Este post</span>' : ''}</div>`).join('')
      : '<p class="peq mut" style="grid-column:1/-1;padding:8px">Nenhum post ainda.</p>';
    if (atual && !pubs.length) grade.insertAdjacentHTML('beforeend', '<p class="peq mut" style="grid-column:1/-1;padding:6px 2px 0">Os posts marcados como publicados aparecem aqui, depois deste.</p>');
    const cvs = grade.querySelectorAll('canvas');
    (async () => { for (const [i, p] of lista.entries()) { if (g !== ger) return; try { await capa(p, cvs[i]); } catch (e) { console.warn(e); } } })();
  }
  function fecha() { clearTimeout(tAbre); ger++; caixa.classList.remove('on'); }
  caixa.addEventListener('mouseenter', () => { clearTimeout(tAbre); tAbre = setTimeout(abre, 120); });
  caixa.addEventListener('mouseleave', fecha);

  /* aparece e some com a tela: Montar, editor aberto ou fechado */
  const _renderPvf = render;
  render = function (...a) { const r = _renderPvf.apply(this, a); atualiza(); return r; };
  new MutationObserver(atualiza).observe(document.body, { childList: true });
  atualiza();
})();
