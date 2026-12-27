/* Ateliê Psi · imagens guardadas: ver e apagar (Perfil e ajustes)
   As imagens ficam no banco interno do programa e não somem ao instalar versão nova.
   Excluir um post apaga as imagens dele; as de posts já excluídos podem ser apagadas aqui. */
const _imgPost = k => (String(k).match(/^img:([^:]+):/) || [])[1];
async function limpImgs() {
  const box = document.getElementById('limpImgs'); if (!box) return;
  const ids = new Set(S.posts.map(p => String(p.id))), ks = (await kvKeys()).filter(k => String(k).startsWith('img:'));
  const orf = ks.filter(k => !ids.has(_imgPost(k))), grupos = {};
  for (const k of ks) (grupos[_imgPost(k)] ||= []).push(k);
  const nome = id => { const p = S.posts.find(x => String(x.id) === id); return p ? (p.slides?.[0]?.texto || p.texto || 'Post sem texto').slice(0, 60) : 'Post excluído'; };
  box.innerHTML = `<p class="peq mut">${ks.length} imagens guardadas${orf.length ? ` · ${orf.length} de posts que já foram excluídos` : ''}.</p>
    <div class="linha" style="margin:8px 0">${orf.length ? `<button class="pri" data-limp="orfas">Apagar as ${orf.length} imagens de posts excluídos</button>` : ''}${ks.length ? '<button class="sec" data-limp="tudo">Apagar as imagens de todos os posts</button>' : ''}</div>
    ${Object.entries(grupos).map(([id, l]) => `<div style="margin-top:10px"><div class="linha" style="justify-content:space-between"><b class="peq">${esc(nome(id))}</b><button class="mini sec" data-limp="post" data-id="${esc(id)}">${l.length === 1 ? 'Apagar a imagem' : `Apagar as ${l.length} imagens`} deste post</button></div>
      <div class="linha" style="gap:6px;flex-wrap:wrap;margin-top:4px">${l.map(k => `<span style="position:relative;display:inline-block"><img data-limpk="${esc(k)}" style="width:72px;height:90px;object-fit:cover;border-radius:6px;background:#222"><button class="mini sec" data-limp="uma" data-k="${esc(k)}" title="Apagar esta imagem" style="position:absolute;top:2px;right:2px;padding:0 5px">✕</button></span>`).join('')}</div></div>`).join('')}`;
  for (const im of box.querySelectorAll('img[data-limpk]')) kvGet(im.dataset.limpk).then(u => { if (u) im.src = u; });
}
const _apaga = async l => { await kvLote(l.map(k => [k, undefined]), false); l.forEach(k => IMG.delete(k)); };
const _perfilLimp = V.perfil;
V.perfil = () => _perfilLimp() + `<section class="pan" style="margin-top:14px"><h2>Imagens guardadas</h2><p class="peq mut">Elas ficam guardadas mesmo quando você instala uma versão nova. Apague aqui as que não quer mais.</p><div id="limpImgs"><p class="peq mut">Carregando…</p></div></section>`;
const _renderLimp = render;
render = function (...a) { const r = _renderLimp.apply(this, a); if (view === 'perfil') setTimeout(limpImgs, 0); return r; };
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-limp]'); if (!b) return; const t = b.dataset.limp;
  const ks = (await kvKeys()).filter(k => String(k).startsWith('img:')), ids = new Set(S.posts.map(p => String(p.id)));
  let l = [];
  if (t === 'uma') l = [b.dataset.k];
  if (t === 'post') l = ks.filter(k => _imgPost(k) === b.dataset.id);
  if (t === 'orfas') l = ks.filter(k => !ids.has(_imgPost(k)));
  if (t === 'tudo') { if (!confirm('Apagar todas as imagens guardadas? As artes dos posts terão de ser refeitas.')) return; l = ks; }
  await _apaga(l); toast(l.length + (l.length === 1 ? ' imagem apagada' : ' imagens apagadas')); limpImgs();
});
/* excluir um post apaga as imagens dele */
document.addEventListener('click', e => {
  if (!e.target.closest('[data-act="fxExcluir"]')) return; const id = String(P()?.id || '');
  setTimeout(async () => { if (id && !S.posts.some(p => String(p.id) === id)) _apaga((await kvKeys()).filter(k => _imgPost(k) === id)); }, 400);
}, true);
/* lixeirinha ao lado do cartão do post: exclui aqui mesmo, depois de confirmar */
window.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-act="postExclui"]'); if (!b) return; e.stopImmediatePropagation(); e.preventDefault();
  const p = b.dataset.id ? S.posts.find(x => String(x.id) === b.dataset.id) : P(); if (!p) return; const nome = (frase1(p) || 'este post').slice(0, 60);
  if (!confirm(`Excluir o post “${nome}”?\n\nO texto, a arte e as imagens dele serão apagados. Isso não pode ser desfeito.`)) return;
  const i = S.posts.findIndex(x => x.id === p.id); S.posts.splice(i, 1);
  if (S.atual === p.id || !S.posts.some(x => x.id === S.atual)) S.atual = (S.posts[i] || S.posts[i - 1] || {}).id;
  const ks = (await kvKeys()).filter(k => _imgPost(k) === String(p.id) || String(k).startsWith(`arte:${p.id}:`));
  await kvLote(ks.map(k => [k, undefined])); ks.forEach(k => IMG.delete(k));
  toast('Post excluído'); render();
}, true);

// Todo botão de exclusão usa o mesmo ícone de lixeira
const LIXO_SVG = '<svg class="ic-lixo" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg>';
const LIXO_SO = ['[data-act="rmSerie"]', '[data-act="carTira"]', '[data-curtira]', '[data-ed="rmSel"]', '[data-ed="rmCam"]', '[data-edlam="del"]', '[data-act="jRmLivro"]', '[data-limp="uma"]', '[data-act="relEmoTira"]', '[data-act="temaTira"]', '[data-act="jTiraCit"]'].join(',');
const LIXO_TXT = ['[data-act="rmSl"]', '[data-act="tiraImg"]', '[data-act="rDel"]', '[data-act="limparEx"]', '[data-act="fxExcluir"]', '[data-act="jRmCit"]', '[data-limp="orfas"]', '[data-limp="tudo"]', '[data-limp="post"]'].join(',');
function poeLixeiras(raiz = document) {
  raiz.querySelectorAll?.(LIXO_SO).forEach(b => { if (b.dataset.lixo || /^[−-]$/.test(b.textContent.trim())) return; b.dataset.lixo = 1;
    const t = (b.textContent || '').trim(), sem = t.replace(/\s*[✕×🗑]\s*$/u, '').trim();
    if (sem && sem !== t) { b.textContent = sem; b.insertAdjacentHTML('beforeend', LIXO_SVG); b.classList.add('com-lixo'); return; }
    if (sem.length > 2) { b.insertAdjacentHTML('afterbegin', LIXO_SVG); b.classList.add('com-lixo'); return; }
    if (!b.title) b.title = b.getAttribute('aria-label') || 'Excluir'; b.innerHTML = LIXO_SVG; b.classList.add('so-lixo'); });
  raiz.querySelectorAll?.(LIXO_TXT).forEach(b => { if (b.dataset.lixo) return; b.dataset.lixo = 1; b.insertAdjacentHTML('afterbegin', LIXO_SVG); b.classList.add('com-lixo'); });
  raiz.querySelectorAll?.('[data-ed="usaSel"][data-v="apagar"] b').forEach(b => { if (b.dataset.lixo) return; b.dataset.lixo = 1; b.innerHTML = LIXO_SVG + ' ' + b.textContent.replace(/^⌫\s*/, ''); });
}
new MutationObserver(() => poeLixeiras()).observe(document.documentElement, { childList: true, subtree: true });
poeLixeiras();

/* Feed: lixeira em cada post da grade (aparece ao passar o mouse) */
{ const _rf = render; render = function (...a) { const r = _rf.apply(this, a); if (view === 'feed') setTimeout(() => document.querySelectorAll('.grade .cel[data-id]').forEach(c => {
    if (c.querySelector('.fxlixo')) return; c.insertAdjacentHTML('beforeend', `<button class="fxlixo" data-act="postExclui" data-id="${esc(c.dataset.id)}" title="Excluir este post">${LIXO_SVG}</button>`); }), 0); return r; }; }
