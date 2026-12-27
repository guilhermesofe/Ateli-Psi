/* Ateliê Psi · séries no Feed: marcar a série de qualquer post (também os importados) e criar um post da série sugerida.
   Marcar muda só a etiqueta; arte, texto e legenda ficam como estão. O estilo da série entra quando o post é criado (montar, em app.js). */
document.addEventListener('click', e => {
  const m = document.getElementById('serMenu'), op = e.target.closest?.('#serMenu [data-ser]'), b = e.target.closest?.('[data-act="poeSerie"],[data-act="novoSerie"]');
  if (op) { e.stopImmediatePropagation(); const q = S.posts.find(x => x.id === m.dataset.id); m.remove(); if (q) { q.serie = op.dataset.ser; save(); render(); } return; }
  if (m && !e.target.closest('#serMenu')) m.remove();
  if (!b) return;
  e.stopImmediatePropagation(); e.preventDefault();
  if (b.dataset.act === 'novoSerie') { const n = novoPost(); n.serie = b.dataset.s; S.posts.unshift(n); S.atual = n.id; save(); toast(`Novo post da série “${n.serie}”. O estilo dela entra quando você montar a arte.`); return ir('atelie'); }
  const q = S.posts.find(x => x.id === b.dataset.id), r = b.getBoundingClientRect(), l = S.perfil.series, h = Math.min(320, 34 * (l.length + 1) + 20);
  document.body.insertAdjacentHTML('beforeend', `<div id="serMenu" class="sermenu" data-id="${esc(q.id)}" style="left:${Math.max(8, Math.min(r.left, innerWidth - 260))}px;top:${Math.max(8, Math.min(r.bottom + 4, innerHeight - h - 8))}px;max-height:${h}px">
    <button data-ser="" class="${q.serie ? '' : 'on'}">Sem série</button>${l.map(x => `<button data-ser="${esc(x)}" class="${q.serie === x ? 'on' : ''}">${esc(x)}</button>`).join('')}</div>`);
}, true);
