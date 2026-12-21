/* Ateliê Psi · Acervo › Mitos e Arquétipos: cada mito mostra os trechos dos livros que o narram ou interpretam
   (o primeiro em destaque), símbolos e obras ligadas. "Usar no Ateliê" leva a frase para um post novo. */
let mitQ = '', MIT_TR = {};
fetch('mitos-trechos.json').then(r => r.json()).then(d => { MIT_TR = d; if (typeof view !== 'undefined' && view === 'mitos') render(); }).catch(() => {});
const MIT_JUNG = ['oc3', 'oc5', 'oc6', 'oc71', 'oc72', 'oc83', 'oc9', 'oc12', 'hom'];
const mitTrechos = m => (MIT_TR[m.id] || []).map(i => typeof TL_ID !== 'undefined' && TL_ID.get(i)).filter(Boolean);
/* trecho de livro em cartão: citação (com 'ler inteiro' se longa), título e fonte, botão de uso */
const trechoCartao = (t, nome) => { const lg = t.cit.length > 420; return `<div class="mittr"><blockquote class="peq ${lg ? 'trlongo' : ''}" style="margin:6px 0 0">${esc(t.cit)}</blockquote>${lg ? '<button class="mini sec trmais" data-trmais>Ler o trecho inteiro</button>' : ''}<p class="peq mut" style="margin-top:4px"><b>${esc(t.tit)}</b> · ${esc((TL.livros[t.l] || '') + ' — ' + t.f)}</p><div class="linha"><button class="mini sec" data-act="mitUsar" data-id="${esc(t.id)}" data-t="${esc(nome)}">Usar no Ateliê</button></div></div>`; };
/* Obras ligadas ao mito pelo Índice (aos mesmos trechos), fora as que já aparecem como obras que retratam o mito (ponto-contato.js). */
const mitObras = m => {
  if (typeof TL === 'undefined' || !TL || typeof AMP === 'undefined') return [];
  const ids = new Set(MIT_TR[m.id] || []); if (!ids.size) return [];
  const r = [];
  AMP.forEach((o, i) => { const t = o.q && TL.indice[o.q] && TL.indice[o.q].t; if (!t) return; const n = t.filter(x => ids.has(x)).length; if (n) r.push([o, i, n]); });
  const ja = new Set((typeof MIT_OB !== 'undefined' && MIT_OB[m.id]) || []);
  return r.filter(x => !ja.has(x[0].q)).sort((a, b) => ((b[0].cur != null) - (a[0].cur != null)) || b[2] - a[2]).slice(0, 8);
};
V.mitos = () => {
  if (!BANCO) return '<div class="vazio-st"><h2>Carregando…</h2></div>';
  const nomeS = id => (SIMBOLOS.find(s => s[0] === id) || [id, id])[1];
  /* o mito com a palavra no nome vem primeiro; depois os que só a têm nos temas ou nos trechos */
  const nH = x => norm(x).replace(/-/g, ' '), q = nH(mitQ).trim(), lista = BANCO.mit.filter(m => !q || nH([m.t, ...(m.temas || []), ...mitTrechos(m).map(t => t.tit)].join(' ')).includes(q))
    .map((m, k) => [m, k, q && nH(m.t).includes(q) ? 0 : 1]).sort((a, b) => a[2] - b[2] || a[1] - b[1]).map(x => x[0]);
  return `<div class="topo"><div><h1>Mitos e Arquétipos</h1><p style="max-width:none">${BANCO.mit.length} mitos, cada um com os trechos dos livros que o narram ou interpretam.</p></div>
    <div class="linha"><input id="mitQ" placeholder="Buscar mito, tema ou símbolo…" value="${esc(mitQ)}" style="width:280px"></div></div>
  <div class="mitos">${lista.map(m => { const tr = mitTrechos(m); return `<section class="pan mito"><h3>${esc(m.t)}</h3>
    ${tr.length ? trechoCartao(tr[0], m.t) : '<p class="peq mut">Ainda sem trecho nos livros do app.</p>'}
    ${(m.simb || []).length ? `<div class="linha" style="margin-top:6px">${m.simb.map(s => `<span class="chip">${esc(nomeS(s))}</span>`).join('')}</div>` : ''}
    ${tr.length > 1 ? `<details style="margin-top:8px"><summary class="peq"><b>Mais trechos dos livros (${tr.length - 1})</b></summary>${tr.slice(1).map(t => trechoCartao(t, m.t)).join('')}</details>` : ''}
    ${(ob => ob.length ? `<details style="margin-top:6px"><summary class="peq"><b>Obras que retratam o mito (${ob.length})</b></summary>${pcFiguras(ob)}</details>` : '')(typeof pcObras === 'function' ? pcObras(MIT_OB[m.id]) : [])}
    ${(ob => ob.length ? `<details style="margin-top:6px"><summary class="peq"><b>Outras obras ligadas pelo Índice (${ob.length})</b></summary><div class="mitobras">${ob.map(([o, i]) => `<figure data-act="ampVer" data-i="${i}" title="${esc(o.t)}"><img src="miniaturas/${esc(o.q)}.webp" alt="${esc(o.t)}" loading="lazy"><figcaption class="peq">${esc(o.t)}</figcaption></figure>`).join('')}</div></details>` : '')(mitObras(m))}</section>`; }).join('') || '<p class="mut">Nenhum mito com esse termo.</p>'}</div>`;
};
let SIM_TR = {}; fetch('simbolos-trechos.json').then(r => r.json()).then(d => { SIM_TR = d; if (typeof view !== 'undefined' && view === 'simbolos') render(); }).catch(() => {});
const simTrechos = id => (SIM_TR[id] || []).map(i => typeof TL_ID !== 'undefined' && TL_ID.get(i)).filter(Boolean);
(function () { const g = GRUPOS.find(x => x[0] === 'acervo'); if (g && !g[3].some(([v]) => v === 'mitos')) { g[3].push(['mitos', 'Mitos e Arquétipos']); g[2] = 'obras, artistas, símbolos e mitos'; } })();
document.addEventListener('input', e => { if (e.target.id !== 'mitQ') return; mitQ = e.target.value; const pos = e.target.selectionStart; render(); const n = document.getElementById('mitQ'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="mitUsar"]'); if (!b) return;
  /* o trecho vira o texto do post e entra na legenda uma vez só, entre aspas e com a fonte (como "Usar" na Biblioteca) */
  const t = typeof TL_ID !== 'undefined' && TL_ID.get(b.dataset.id); if (!t) return toast('Não achei esse trecho nos livros do app');
  const cit = typeof _limpaAsp === 'function' ? _limpaAsp(t.cit) : t.cit.replace(/^\s*["“]|["”]\s*$/g, '');
  const n = criaPostFrase(cit, t.f); S.atual = n.id; save();
  toast(lamCurtas(n) ? `Post novo com o trecho de “${b.dataset.t}”. O trecho inteiro está na legenda; as lâminas levam só o começo.` : `Post novo com o trecho de “${b.dataset.t}”, com a fonte na legenda`); ir('atelie');
});
