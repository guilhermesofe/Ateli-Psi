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
    <div class="linha" style="margin:8px 0">${orf.length ? `<button class="pri" data-limp="orfas">Apagar as ${orf.length} imagens de posts excluídos</button>` : ''}${ks.length ? '<button class="sec" data-limp="tudo">Apagar todas as imagens</button>' : ''}</div>
    ${Object.entries(grupos).map(([id, l]) => `<div style="margin-top:10px"><div class="linha" style="justify-content:space-between"><b class="peq">${esc(nome(id))}</b><button class="mini sec" data-limp="post" data-id="${esc(id)}">Apagar as ${l.length} deste post</button></div>
      <div class="linha" style="gap:6px;flex-wrap:wrap;margin-top:4px">${l.map(k => `<span style="position:relative;display:inline-block"><img data-limpk="${esc(k)}" style="width:72px;height:90px;object-fit:cover;border-radius:6px;background:#222"><button class="mini sec" data-limp="uma" data-k="${esc(k)}" title="Apagar esta imagem" style="position:absolute;top:2px;right:2px;padding:0 5px">✕</button></span>`).join('')}</div></div>`).join('')}`;
  for (const im of box.querySelectorAll('img[data-limpk]')) kvGet(im.dataset.limpk).then(u => { if (u) im.src = u; });
}
const _apaga = async l => { for (const k of l) { await kvSet(k, undefined); IMG.delete(k); } };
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
