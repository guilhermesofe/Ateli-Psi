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
/* símbolos criados em 16/12: no "retrata" do Wikidata valem só como palavra inteira ("casa" não pega "casaco") */
const SIMB_NOVOS = new Set(['ceu', 'nuvem', 'noite', 'casa', 'cidade', 'flor', 'maca', 'pao', 'vinho', 'livro', 'cruz', 'anjo', 'cao', 'gato', 'leao', 'musica', 'danca', 'nudez', 'coluna', 'mae', 'banho', 'beijo', 'neve', 'templo', 'coracao', 'circulo', 'quadrado', 'espiral', 'lirio', 'trigo', 'boi']);
/* símbolos de uma obra: os conferidos (imagem e Wikidata) e os que o Wikidata diz que ela retrata.
   O título (em português ou em inglês) não liga mais símbolo a obra (Arthur, 15/12). */
simbolosDaObra = function (o) {
  if (o._simbV) return o._simbV;
  const n = normT(o.r || '');
  const r = [...new Set([...(OBRA_SIM.get(o.q) || []), ...SIMB_N.filter(([s, x]) => x.length > 2 && (SIMB_NOVOS.has(s[0]) ? new RegExp('(^| )' + x + '( |$)').test(n) : s[0] === 'roma' ? / romãs?([ ,]|$)/i.test(' ' + (o.r || '')) : temSimb(n, s[0]))).map(([s]) => s[0])])];
  if (OBRA_SIM.size) o._simbV = r; return r;
};
/* obras que retratam um mito ou símbolo, na ordem do acervo (curadas primeiro) */
function pcObras(qs) {
  if (typeof AMP === 'undefined' || !AMP.length || !qs?.length) return [];
  if (!_pcAmpQ || _pcAmpQ.n !== AMP.length) { _pcAmpQ = new Map(); _pcAmpQ.n = AMP.length; AMP.forEach((o, i) => { if (o.q && (!_pcAmpQ.has(o.q) || o.cur != null)) _pcAmpQ.set(o.q, i); }); }
  return qs.map(q => _pcAmpQ.get(q)).filter(i => i != null).map(i => [AMP[i], i]).filter(([o]) => typeof ampVisivel !== 'function' || ampVisivel(o)).sort((a, b) => (b[0].cur != null) - (a[0].cur != null));
}
const pcFiguras = (ob, max = 24) => `<div class="mitobras">${ob.slice(0, max).map(([o, i]) => `<figure data-act="ampVer" data-i="${i}" title="${esc(o.t)}"><img src="miniaturas/${esc(o.q)}.webp" alt="${esc(o.t)}" loading="lazy"><figcaption class="peq">${esc(o.t)}</figcaption></figure>`).join('')}</div>${ob.length > max ? `<p class="peq mut">e mais ${ob.length - max}</p>` : ''}`;
/* Símbolos: obras que retratam o símbolo */
const _simbPC = V.simbolos;
V.simbolos = () => _simbPC().replace(/(<div class="obra"><b>([^<]+)<\/b>)( <button[^>]*data-act="relSimb"[^>]*>[^<]*<\/button>)?/g, (tudo, m, nome, bt = '') => {
  const s = SIMBOLOS.find(x => esc(x[1]) === nome); if (!s) return tudo;
  const ob = pcObras(SIM_OB[s[0]]);
  return m + (ob.length ? `<details style="margin-top:6px"><summary class="peq"><b>Obras que retratam (${ob.length})</b></summary>${pcFiguras(ob)}${bt}</details>` : bt); /* um botão só: a busca no Acervo fica dentro da lista das obras */
});

/* Cartão do trecho na Biblioteca (pedido do Arthur, 16/12): obras que retratam o mito ou o símbolo do trecho,
   com miniatura (abre a ficha) e "Ver mais", que leva à tela do mito ou do símbolo. */
let _pcTrMS = null;
function pcMSdoTrecho(id) {
  if (!_pcTrMS && typeof MIT_TR !== 'undefined' && typeof SIM_TR !== 'undefined' && Object.keys(SIM_TR).length && Object.keys(MIT_TR).length) {
    _pcTrMS = new Map();
    for (const [k, ids] of Object.entries(MIT_TR)) for (const i of ids) _pcAdd(_pcTrMS, i, ['m', k]);
    for (const [k, ids] of Object.entries(SIM_TR)) for (const i of ids) _pcAdd(_pcTrMS, i, ['s', k]);
  }
  return (_pcTrMS && _pcTrMS.get(id)) || [];
}
const pcNomeMS = ([t, k]) => t === 'm' ? ((typeof BANCO !== 'undefined' && BANCO?.mit?.find(m => m.id === k)) || {}).t || k : (SIMBOLOS.find(s => s[0] === k) || [k, k])[1];
if (typeof cartaoTrecho === 'function') {
  const _ctPC = cartaoTrecho;
  cartaoTrecho = function (c, i, p) {
    const h = _ctPC.call(this, c, i, p), t = c.tl; if (!t) return h;
    const ms = pcMSdoTrecho(t.id).filter(([tp, k]) => ((tp === 'm' ? MIT_OB : SIM_OB)[k] || []).length); if (!ms.length) return h;
    const qs = [...new Set(ms.flatMap(([tp, k]) => (tp === 'm' ? MIT_OB : SIM_OB)[k] || []))], ob = pcObras(qs); if (!ob.length) return h;
    const mais = ms.slice(0, 4).map(x => `<button class="mini sec" data-act="pcVerMS" data-t="${x[0]}" data-k="${esc(x[1])}">Ver mais: ${esc(pcNomeMS(x))}</button>`).join('');
    const bloco = `<details class="trobras" style="margin-top:6px"><summary class="peq"><b>Obras do mesmo ${ms.every(x => x[0] === 'm') ? 'mito' : ms.every(x => x[0] === 's') ? 'símbolo' : 'mito ou símbolo'} (${ob.length})</b></summary>${pcFiguras(ob, 4)}<div class="linha" style="margin-top:4px">${mais}</div></details>`;
    const k = h.indexOf('<div class="linha trpe">'); return k < 0 ? h + bloco : h.slice(0, k) + bloco + h.slice(k);
  };
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="pcVerMS"]'); if (!b) return;
  if (b.dataset.t === 'm') { mitQ = pcNomeMS(['m', b.dataset.k]); ir('mitos'); } else { fS = pcNomeMS(['s', b.dataset.k]); ir('simbolos'); }
});
