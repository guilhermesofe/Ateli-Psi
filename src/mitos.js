/* Ateliê Psi · Acervo › Mitos e Arquétipos: os mitos do banco embarcado, com síntese, leitura clínica,
   símbolos, frases prontas para lâminas e referência. "Usar no Ateliê" leva a frase para um post novo. */
let mitQ = '', MIT_TR = {};
fetch('mitos-trechos.json').then(r => r.json()).then(d => { MIT_TR = d; }).catch(() => {});
const MIT_JUNG = ['oc3', 'oc5', 'oc6', 'oc71', 'oc72', 'oc83', 'oc9', 'oc12', 'hom'];
const mitTrechos = m => (MIT_TR[m.id] || []).map(i => typeof TL_ID !== 'undefined' && TL_ID.get(i)).filter(Boolean)
  .map((t, k) => [t, k]).sort((a, b) => (MIT_JUNG.includes(b[0].l) - MIT_JUNG.includes(a[0].l)) || a[1] - b[1]).map(x => x[0]);
/* Obras ligadas ao mito: as que o Índice Cruzado liga aos mesmos trechos; curadas primeiro, depois as que mais cruzam. */
const mitObras = m => {
  if (typeof TL === 'undefined' || !TL || typeof AMP === 'undefined') return [];
  const ids = new Set(MIT_TR[m.id] || []); if (!ids.size) return [];
  const r = [];
  AMP.forEach((o, i) => { const t = o.q && TL.indice[o.q] && TL.indice[o.q].t; if (!t) return; const n = t.filter(x => ids.has(x)).length; if (n) r.push([o, i, n]); });
  return r.sort((a, b) => ((b[0].cur != null) - (a[0].cur != null)) || b[2] - a[2]).slice(0, 8);
};
V.mitos = () => {
  if (!BANCO) return '<div class="vazio-st"><h2>Carregando…</h2></div>';
  const nomeS = id => (SIMBOLOS.find(s => s[0] === id) || [id, id])[1];
  const q = norm(mitQ), lista = BANCO.mit.filter(m => !q || norm([m.t, m.sint, m.clin, ...(m.temas || [])].join(' ')).includes(q));
  return `<div class="topo"><div><h1>Mitos e Arquétipos</h1><p>${BANCO.mit.length} mitos lidos pela psicologia analítica. Cada um traz a história, o que ele ilumina na clínica, símbolos e frases prontas para lâminas.</p></div>
    <div class="linha"><input id="mitQ" placeholder="Buscar mito, tema ou símbolo…" value="${esc(mitQ)}" style="width:280px"></div></div>
  <div class="mitos">${lista.map(m => `<section class="pan mito"><h3>${esc(m.t)}</h3>
    <p class="peq">${esc(m.sint)}</p>
    <p class="peq mut" style="margin-top:6px"><b>Na clínica:</b> ${esc(m.clin)}</p>
    ${(m.simb || []).length ? `<div class="linha" style="margin-top:6px">${m.simb.map(s => `<span class="chip">${esc(nomeS(s))}</span>`).join('')}</div>` : ''}
    ${(m.lam || []).slice(0, 2).map(l => `<div class="mitlam"><i>“${esc(l)}”</i><button class="mini sec" data-act="mitUsar" data-v="${esc(l)}" data-t="${esc(m.t)}">Usar no Ateliê</button></div>`).join('')}
    <p class="peq mut" style="margin-top:6px;font-style:italic">${esc(m.ref)}</p>
    ${(tr => tr.length ? `<details style="margin-top:8px"><summary class="peq"><b>Trechos dos livros (${tr.length})</b></summary>${tr.map(t => `<div class="mitlam"><div><b class="peq">${esc(t.tit)}</b><br><i class="peq">${esc(t.cit)}</i><br><span class="peq mut">${esc((TL.livros[t.l] || '') + ' — ' + t.f)}</span></div><button class="mini sec" data-act="mitUsar" data-v="${esc(t.cit)}" data-t="${esc(m.t)}">Usar no Ateliê</button></div>`).join('')}</details>` : '')(mitTrechos(m))}
    ${(ob => ob.length ? `<details style="margin-top:6px"><summary class="peq"><b>Obras ligadas (${ob.length})</b></summary><div class="mitobras">${ob.map(([o, i]) => `<figure data-act="ampVer" data-i="${i}" title="${esc(o.t)}"><img src="miniaturas/${esc(o.q)}.webp" alt="${esc(o.t)}" loading="lazy"><figcaption class="peq">${esc(o.t)}</figcaption></figure>`).join('')}</div></details>` : '')(mitObras(m))}</section>`).join('') || '<p class="mut">Nenhum mito com esse termo.</p>'}</div>`;
};
(function () { const g = GRUPOS.find(x => x[0] === 'acervo'); if (g && !g[3].some(([v]) => v === 'mitos')) { g[3].push(['mitos', 'Mitos e Arquétipos']); g[2] = 'obras, artistas, símbolos e mitos'; } })();
document.addEventListener('input', e => { if (e.target.id !== 'mitQ') return; mitQ = e.target.value; const pos = e.target.selectionStart; render(); const n = document.getElementById('mitQ'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="mitUsar"]'); if (!b) return;
  const n = novoPost(); n.texto = b.dataset.v; S.posts.unshift(n); S.atual = n.id; save(); toast(`Post novo com a frase de “${b.dataset.t}”`); ir('atelie');
});
