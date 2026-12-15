/* Ateliê Psi · o ponto de contato (regra do Arthur, 15/12): cada mito e cada símbolo liga os trechos dos livros
   às obras do acervo que de fato o retratam. Fontes: o que o Wikidata diz que a obra retrata, a descrição pela
   imagem, a ficha do museu e, conferidos um a um, textos da Wikipédia; nunca o título da obra.
   Arquivos: mitos-obras.json e simbolos-obras.json (dados/ferramentas/liga_obras_mitos_simbolos.py).
   As ligações que já existiam (inclusive as que vêm só do título) continuam como estavam. */
let MIT_OB = {}, SIM_OB = {}; const OBRA_SIM = new Map(), OBRA_MIT = new Map(); let _pcIdx = false, _pcAmpQ = null;
const _pcAdd = (mp, q, k) => { const l = mp.get(q); l ? l.push(k) : mp.set(q, [k]); };
Promise.all(['mitos-obras.json', 'simbolos-obras.json'].map(f => fetch(f).then(r => r.json()).catch(() => ({})))).then(([m, s]) => {
  MIT_OB = m; SIM_OB = s;
  for (const [k, qs] of Object.entries(s)) for (const q of qs) _pcAdd(OBRA_SIM, q, k);
  for (const [k, qs] of Object.entries(m)) for (const q of qs) _pcAdd(OBRA_MIT, q, k);
  if (typeof AMP !== 'undefined') for (const o of AMP) delete o._simbV;
  pcIndice(); if (typeof view !== 'undefined' && ['mitos', 'simbolos'].includes(view)) render();
});
/* Índice Cruzado com todos os livros: a obra recebe os trechos (de qualquer livro) ligados aos símbolos e mitos que ela retrata */
function pcIndice(tent = 0) {
  if (_pcIdx || (!OBRA_SIM.size && !OBRA_MIT.size)) return;
  const pronto = typeof TL !== 'undefined' && TL && typeof SIM_TR !== 'undefined' && Object.keys(SIM_TR).length && typeof MIT_TR !== 'undefined' && Object.keys(MIT_TR).length;
  if (!pronto) { if (tent < 120) setTimeout(() => pcIndice(tent + 1), 500); return; }
  _pcIdx = true;
  for (const q of new Set([...OBRA_SIM.keys(), ...OBRA_MIT.keys()])) {
    const ids = [...(OBRA_SIM.get(q) || []).flatMap(k => SIM_TR[k] || []), ...(OBRA_MIT.get(q) || []).flatMap(k => MIT_TR[k] || [])].filter(i => TL_ID.has(i));
    if (!ids.length) continue;
    const v = TL.indice[q] || (TL.indice[q] = { v: [], t: [] }), tem = new Set(v.t);
    for (const i of ids) if (!tem.has(i)) { v.t.push(i); tem.add(i); }
  }
}
/* símbolos de uma obra: os conferidos (imagem e Wikidata) e os que o Wikidata diz que ela retrata.
   O título (em português ou em inglês) não liga mais símbolo a obra (Arthur, 15/12). */
simbolosDaObra = function (o) {
  if (o._simbV) return o._simbV;
  const n = normT(o.r || '');
  const r = [...new Set([...(OBRA_SIM.get(o.q) || []), ...SIMB_N.filter(([s, x]) => x.length > 2 && n.includes(' ' + x)).map(([s]) => s[0])])];
  if (OBRA_SIM.size) o._simbV = r; return r;
};
/* obras que retratam um mito ou símbolo, na ordem do acervo (curadas primeiro) */
function pcObras(qs) {
  if (typeof AMP === 'undefined' || !AMP.length || !qs?.length) return [];
  if (!_pcAmpQ || _pcAmpQ.n !== AMP.length) { _pcAmpQ = new Map(); _pcAmpQ.n = AMP.length; AMP.forEach((o, i) => { if (o.q && (!_pcAmpQ.has(o.q) || o.cur != null)) _pcAmpQ.set(o.q, i); }); }
  return qs.map(q => _pcAmpQ.get(q)).filter(i => i != null).map(i => [AMP[i], i]).sort((a, b) => (b[0].cur != null) - (a[0].cur != null));
}
const pcFiguras = (ob, max = 24) => `<div class="mitobras">${ob.slice(0, max).map(([o, i]) => `<figure data-act="ampVer" data-i="${i}" title="${esc(o.t)}"><img src="miniaturas/${esc(o.q)}.webp" alt="${esc(o.t)}" loading="lazy"><figcaption class="peq">${esc(o.t)}</figcaption></figure>`).join('')}</div>${ob.length > max ? `<p class="peq mut">e mais ${ob.length - max}</p>` : ''}`;
/* Símbolos: obras que retratam o símbolo */
const _simbPC = V.simbolos;
V.simbolos = () => _simbPC().replace(/<div class="obra"><b>([^<]+)<\/b>/g, (m, nome) => {
  const s = SIMBOLOS.find(x => esc(x[1]) === nome); if (!s) return m;
  const ob = pcObras(SIM_OB[s[0]]);
  return m + (ob.length ? `<details style="margin-top:6px"><summary class="peq"><b>Obras que retratam (${ob.length})</b></summary>${pcFiguras(ob)}</details>` : '');
});
