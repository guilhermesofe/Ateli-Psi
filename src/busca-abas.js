/* Ateliê Psi · a busca que entende, nas outras abas (Arthur, 30/12: "e as demais abas?")
   Artistas, Símbolos, Mitos e Arquétipos, "Adicionar outra obra de referência", a busca de obra do editor e as
   sugestões de texto da lâmina usam o mesmo entendimento da Biblioteca e do Acervo (busca-entende.js):
   erro de escrita, pedido em volta do assunto, outro nome da mesma coisa (cobra = serpente) e o sentido da frase. */

/* obras do acervo para uma busca feita fora da aba Obras: sem os filtros de lá e sem mexer na busca de lá */
function procuraObras(q, max = 40) {
  if (typeof AMP === 'undefined' || !AMP.length || !String(q || '').trim()) return [];
  const g = [ampQ, ampArt, ampTema, ampMov, ampEmo, window._ampInfo, window._ampSmart, window._ampEnt, window._ampPerto, window._ampSo, CRUZ_AMP];
  try { ampQ = String(q); ampArt = ampTema = ampMov = ampEmo = ''; return filtraAmp().slice(0, max); }
  finally { [ampQ, ampArt, ampTema, ampMov, ampEmo, window._ampInfo, window._ampSmart, window._ampEnt, window._ampPerto, window._ampSo, CRUZ_AMP] = g; }
}

/* o sentido leva uma fração de segundo: sai quando se para de digitar, e fica guardado */
const _abaMemo = new Map(); let _abaT = 0; const _ABA_IN = { simbolos: 'fs', mitos: 'mitQ', artistas: 'fart' };
function _abaSentido(tipo, q) {
  const ch = tipo + '|' + q; if (_abaMemo.has(ch)) return _abaMemo.get(ch);
  clearTimeout(_abaT); if (q.length < 3 || typeof TL === 'undefined' || !TL || !AMP.length || !Object.keys(MIT_TR).length || !Object.keys(SIM_TR).length) return null;
  _abaT = setTimeout(async () => {
    let m = new Map();
    if (tipo === 'artistas') { /* quem mais pintou isso, em proporção às obras que tem no acervo */
      const tot = new Map(); AMP.forEach(o => tot.set(o.artista, (tot.get(o.artista) || 0) + 1));
      const ws = nB(q).trim().split(' ').filter(w => w.length > 3 && !_VAZIAS.has(w)), c = new Map();
      /* a palavra no título da obra diz mais do que na descrição */
      procuraObras(q, 80).forEach(([o], k) => { const x = c.get(o.artista) || [0, 0], tt = ws.some(w => _temW(nB(o.t + ' ' + (o.en || '')), w)), pp = tt ? 2 : !ws.length || ws.some(w => _temW(o._bn || (o._bn = nB(o.busca || '')), w)) ? 1 : .35; c.set(o.artista, [x[0] + pp / (1 + k / 25), x[1] + pp]); });
      for (const [a, [v, n]] of c) if (n > 1) m.set(a, v / Math.sqrt(4 + tot.get(a)));
    } else { const x = entendeBusca(q); m = new Map([...(tipo === 'mitos' ? x.M : x.S)].filter(y => y[1] >= .9));
      /* mito buscado por uma palavra ("cobra"): conta mais aquele cujos trechos falam dela */
      const v = tipo === 'mitos' && !/\s/.test(q) ? variantesBusca(q) : null, ws = v ? [...v.lit, ...v.sin] : [];
      if (ws.length) for (const [k, ids] of Object.entries(MIT_TR)) { const tr = ids.map(i => TL_ID.get(i)).filter(Boolean), h = tr.filter(t => { const n = t._nb || (t._nb = nB(t.tit + ' ' + (t.anc || '') + ' ' + t.cit)); return ws.some(w => _temW(n, w)); }).length; const p = (m.get(k) || 0) * .4 + (h > 1 ? 5 * h / (tr.length + 4) : 0); p >= .9 ? m.set(k, p) : m.delete(k); } }
    if (_abaMemo.size > 200) _abaMemo.clear(); _abaMemo.set(ch, m);
    const id = _ABA_IN[tipo], e = document.getElementById(id); if (!m.size || view !== tipo || !e) return;
    const foco = document.activeElement === e, pos = e.selectionStart; await render(); const n = document.getElementById(id); if (n && foco) { n.focus(); n.setSelectionRange(pos, pos); }
  }, 350);
  return null;
}
/* "pintor holandês", "surrealista espanhola": o perfil diz o país, a busca diz o adjetivo */
const _GENTIL = [['(?:paises|nacoes) baixos|holanda', /* nB lê "países" como "nações" */ 'holandes holandesa neerlandes'], ['belgica|flandres', 'belga flamengo flamenga'], ['espanha', 'espanhol espanhola'], ['italia', 'italiano italiana'], ['franca', 'frances francesa'], ['alemanha', 'alemao alema'], ['austria', 'austriaco austriaca'], ['noruega', 'noruegues norueguesa'], ['mexico', 'mexicano mexicana'], ['brasil', 'brasileiro brasileira'], ['inglaterra|reino unido', 'ingles inglesa britanico'], ['russia', 'russo russa'], ['suica', 'suico suica'], ['estados unidos|eua', 'americano americana'], ['japao', 'japones japonesa'], ['grecia', 'grego'], ['suecia', 'sueco sueca'], ['cuba', 'cubano cubana'], ['dinamarca', 'dinamarques'], ['polonia', 'polones polonesa'], ['portugal', 'portugues portuguesa'], ['romenia', 'romeno'], ['argentina', 'argentino'], ['hungria', 'hungaro'], ['tchequia|tchecoslovaquia|chequia|republica tcheca', 'tcheco checo']];
const _gentilDe = pais => { const n = nB(pais); return _GENTIL.filter(([re]) => new RegExp(' (' + re + ') ').test(n)).map(x => x[1]).join(' '); };
/* itens: [{ x, id, nome, texto }] → { l: os que respondem à busca, na ordem, nota: o que foi entendido } */
function buscaAba(tipo, q0, itens) {
  const cru = String(q0 || '').trim(); if (!cru) return { l: itens.map(i => i.x), nota: '' };
  const acha = q => {
    const n = nB(q).trim(), ws = n.split(' ').filter(w => w.length > 2 && !_VAZIAS.has(w) && !PARE_TX.has(w)); if (!n) return [];
    return itens.map((it, k) => {
      const nome = it._n || (it._n = nB(it.nome)), tx = it._t || (it._t = nB(it.texto)); let v = 0;
      if (nome.trim() === n) v = 9; else if (nome.includes(' ' + n + ' ')) v = 8; else if (ws.length && ws.every(w => _temW(nome, w))) v = 7;
      else if (nome.includes(' ' + n)) v = 4; /* o nome ainda sendo digitado */
      else if (ws.length === 1 && nome.trim().split(' ').some(p => p.length > 2 && _outroNome(ws[0], p))) v = 6;
      else if (ws.length && ws.every(w => _temW(tx, w) || (w.length > 5 && _acha(tx, _radB(w)).length))) v = 2;
      else if (ws.length === 1 && tx.trim().split(' ').some(p => p.length > 3 && _outroNome(ws[0], p))) v = 2.7;
      return { it, v, k };
    }).filter(y => y.v);
  };
  let r = acha(cru), q = cru, nota = '';
  if (!r.some(y => y.v >= 4) && cru.length > 3) { const E = entendeEscrita(cru.replace(/^(um |uma |os |as )?(pintor|pintora|pintores|artista|artistas|s[ií]mbolos?|mitos?) (que pint\S+ |d[eoa]s? |sobre )/i, ''), true); q = E.q || cru; if (E.corr && nB(E.corr) !== nB(cru)) nota = `<p class="mut peq entnota">Procurei por <b>“${esc(E.corr)}”</b>.</p>`; if (q !== cru) r = acha(q); }
  const peloNome = r.some(y => y.v >= 7), s = tipo === 'artistas' && peloNome ? null : _abaSentido(tipo, q);
  if (s && s.size) { const topo = Math.max(...s.values()), ja = new Map(r.map(y => [y.it.id, y]));
    for (const [k, it] of itens.entries()) { const p = s.get(it.id); if (!p || p < topo * .3) continue; const y = ja.get(it.id), v = tipo === 'artistas' ? 2.5 + 3 * p / topo : 1.5 + .8 * Math.min(p, 5); if (y) y.v = Math.max(y.v, v); else r.push({ it, v, k }); }
    if (tipo === 'artistas' && !peloNome) { const m = r.sort((a, b) => b.v - a.v).filter(y => y.v > 2.2 || r.length < 13); r = m.slice(0, 24); } }
  return { l: r.sort((a, b) => b.v - a.v || a.k - b.k).map(y => y.it.x), nota };
}

/* "Adicionar outra obra de referência" (Criar): as obras do banco pelo título ou artista e as do acervo pela busca que entende */
const _resultadosRef0 = resultadosRef;
resultadosRef = function (p) {
  const q = normT(refQ).trim(); if (q.length < 3 || !AMP.length) return _resultadosRef0(p);
  const E = entendeEscrita(refQ, true), ws = nB(E.q).trim().split(' ').filter(w => w.length > 2 && !_VAZIAS.has(w)), out = [];
  if (ws.length) OBRAS.forEach((o, i) => { const n = nB(o[0] + ' ' + o[1]); if (out.length < 8 && ws.every(w => n.includes(' ' + w))) out.push('c' + i); });
  procuraObras(refQ, 30).forEach(x => out.push('a' + x[1]));
  if (!out.length) return '<p class="peq mut">Nenhuma obra encontrada.</p>';
  return _notaEnt(E) + out.slice(0, 30).map(k => { const f = refInfo(k), tem = temRef(p, k); return `<div>${f.q ? `<img src="miniaturas/${f.q}.webp" loading="lazy" onerror="this.style.visibility='hidden'">` : '<img>'}<span><b>${esc(f.t)}</b> · ${esc(f.ar)}${f.ano ? ', ' + esc(String(f.ano)) : ''}${f.livre ? '' : ' <i class="mut">(protegida)</i>'}</span>
    <button class="mini sec" data-ref-ficha="${k}">Ver detalhes</button>${tem ? '<span class="peq ok" style="color:var(--ouro)">✓ no post</span>' : `<button class="mini pri" data-ref-add="${k}">+ Adicionar</button>`}</div>`; }).join('');
};

/* sugestões da lâmina: uma palavra ou um tema buscado ali traz antes os trechos que a Biblioteca acha para a mesma busca.
   Texto de lâmina (mais de 6 palavras, ou com pontuação) continua só no motor de sugestões. */
const _lmBuscaAba = lmBusca;
lmBusca = async function () {
  await _lmBuscaAba(); const q = LM && LM.q.trim(); if (!q || !LM.D || LM.D._bib === q || typeof TL === 'undefined' || !TL || q.split(/\s+/).length > 6 || /[.!?;\n]/.test(q)) return;
  const g = [jQ, jMaxCit, jListaCit.n, jListaCit.mais, jListaCit.perto, jListaCit.semPalavra, jListaCit.ent]; let l = [], sem = false;
  try { jQ = q; jMaxCit = 8; l = jListaCit(); sem = jListaCit.semPalavra; } finally { [jQ, jMaxCit, jListaCit.n, jListaCit.mais, jListaCit.perto, jListaCit.semPalavra, jListaCit.ent] = g; }
  if (sem) return; const b = l.filter(([c]) => c.tl).map(([c], k) => ({ id: c.tl.id, f: c.tl.cit, ref: c.tl.f, k: 'tl', bib: 20 - k }));
  if (!b.length || !LM || LM.q.trim() !== q) return; const ja = new Set(b.map(x => x.id));
  LM.D = { ...LM.D, _bib: q, trechos: [...b, ...(LM.D.trechos || []).filter(x => !ja.has(x.id))] }; lmPinta();
};
