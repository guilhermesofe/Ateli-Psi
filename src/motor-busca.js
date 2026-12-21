/* Ateliê Psi · motor de busca: busca curta x texto do post, emoções contrárias, velocidade
   - Busca curta (até 3 palavras, sem frase), como o Arthur faz no Acervo e na Biblioteca: a palavra sozinha vale.
     Vêm primeiro as obras com a palavra no título, depois com um sinônimo no título, depois com a palavra na descrição.
   - Texto do post (frase ou parágrafo), nas sugestões da Arte:
     · o tom da frase: em "meu casamento acabou", "perdi minha mãe", "sem fé", a palavra é da perda, não da coisa;
       ela deixa de puxar obras pelo nome (casamento → festas de casamento);
     · obra cuja emoção é contrária à do post (Alegria para um post de Luto) perde um critério;
     · palavra sozinha não basta: a obra precisa cruzar também em tema, emoção, símbolo, conceito ou vivência.
   - Velocidade: só as 120 obras que mais cruzam passam pela leitura detalhada (símbolos e cores);
     e, com o programa parado, as obras já são preparadas aos poucos para a primeira busca sair rápida. */
const ehBuscaCurta = q => { const t = String(q || '').trim(); return !!t && !/[.!?;\n]/.test(t) && t.split(/\s+/).length <= 3; };

/* sinônimos: grupos da planilha (variante → forma principal) */
let _GRUPOS = null;
function _gruposSin() {
  if (_GRUPOS && _GRUPOS.n === SINON.size) return _GRUPOS.m;
  const m = new Map(); for (const [v, c] of SINON) { if (!m.has(c)) m.set(c, new Set([c])); m.get(c).add(v); }
  _GRUPOS = { n: SINON.size, m }; return m;
}
function variantesBusca(q) {
  const lit = normT(q).trim().split(' ').filter(w => w.length > 2 && !(typeof PARE_TX !== 'undefined' && PARE_TX.has(w)));
  const g = _gruposSin(), sin = new Set();
  for (const w of lit) { const c = SINON.get(w) || w; (g.get(c) || []).forEach(x => x !== w && sin.add(x)); }
  return { lit, sin: [...sin].filter(w => w.length > 2) };
}
/* palavra curta (até 4 letras) só vale inteira, no plural ou numa derivação comum: mar → mares, marinha, marítimo; mãe → mães, mãezinha.
   Assim "mar" não casa com Marte, Maria, mármore, Mars. */
const _DERIV = ['', 'es', 'inh', 'itim', 'zinh', 'zit'];
const _NAO_DIM = /^(sombrinh|camisinh|calcinh|folhinh)/;
const _temW = (n, w) => {
  /* palavra longa: inteira, no plural ou em -inho/-zinho ("sombra" → sombras; "anima" não casa com animal, "persona" não casa com personagem) */
  if (w.length > 4) { const r = w.replace(/[aeo]$/, ''); if (new RegExp(' ' + w + '(s|es)? ').test(n)) return true; if (r === w) return false;
    /* diminutivo que é outra palavra não vale: sombrinha (guarda-sol) não é sombra pequena */
    const m = n.match(new RegExp(' (' + r + '(?:inh|zinh)[aeo]s?) ', 'g')) || []; return m.some(x => !_NAO_DIM.test(x.trim())); }
  const fim = /[aeiou]$/.test(w) ? ['s', 'zinh', 'zit'] : _DERIV;
  return n.includes(' ' + w + ' ') || fim.some(d => d && new RegExp(' ' + w + d + (d === 's' || d === 'es' ? ' ' : '')).test(n));
};

/* Acervo: busca curta ordenada pela palavra */
const _filtraAmpCurta = filtraAmp;
filtraAmp = function () {
  window._ampInfo = null; const l = _filtraAmpCurta();
  /* só filtro, sem palavra: o tema escolhido como tema principal da obra vem primeiro */
  if (!ampQ && ampTema) return l.map((x, k) => ({ x, k, v: x[0].temas.indexOf(ampTema) })).sort((a, b) => a.v - b.v || a.k - b.k).map(y => y.x);
  if (!ampQ || !ehBuscaCurta(ampQ)) return l;
  const ws = variantesBusca(ampQ); if (!ws.lit.length) return l;
  /* o que a obra retrata (mitos e símbolos ligados por fonte) entra na busca: "Ícaro" acha as quedas de Ícaro */
  const msN = o => { if (o._msn != null) return o._msn; const sim = (typeof OBRA_SIM !== 'undefined' && OBRA_SIM.get(o.q)) || [], mit = (typeof OBRA_MIT !== 'undefined' && OBRA_MIT.get(o.q)) || [];
    if (!sim.length && !mit.length && typeof OBRA_SIM !== 'undefined' && !OBRA_SIM.size) return ' ';
    return (o._msn = ' ' + normT([...mit.map(k => pcNomeMS(['m', k])), ...sim.map(k => pcNomeMS(['s', k]))].join(' ')).trim() + ' '); };
  /* frase de 2 ou 3 palavras ("mãe com filho"): vêm primeiro as obras com todas as palavras (ou sinônimos) */
  const gr = ws.lit.map(w => [w, ...((_gruposSin().get(SINON.get(w) || w)) || [])].filter(x => x.length > 2));
  /* palavra com maiúscula que é nome de museu (Prado, Louvre, Uffizi): as obras desse museu vêm primeiro */
  const museu = /^\p{Lu}/u.test(ampQ.trim()) && ws.lit.length === 1 && l.filter(x => _temW(' ' + normT(x[0].m || '').trim() + ' ', ws.lit[0])).length >= 3;
  const nivel = o => {
    const t = o._tn || (o._tn = ' ' + normT(o.t + ' ' + (o.en || '')).trim() + ' '), b = o._bn || (o._bn = ' ' + normT(o.busca || '').trim() + ' '), m = msN(o);
    const tudo = t + b + m, todas = gr.length > 1 && gr.every(g => g.some(w => _temW(tudo, w)));
    let v = 0;
    if (ws.lit.some(w => _temW(t, w))) v = 4; else if (ws.lit.some(w => _temW(m, w))) v = 3.5; else if (ws.sin.some(w => _temW(t, w))) v = 3;
    else if (ws.lit.some(w => _temW(b, w))) v = 2; else if (ws.sin.some(w => _temW(b + m, w))) v = 1;
    if (museu && ws.lit.some(w => _temW(' ' + normT(o.m || '').trim() + ' ', w))) v = Math.max(v, 5);
    if (gr.length > 1) return todas ? 10 + v : v ? .5 : 0;
    return v;
  };
  /* fica de fora o que só casou por pedaço de outra palavra ("mar" dentro de Marte, Maria, mármore);
     o que veio pelo tema que a palavra puxa (mar → Inconsciente) fica, mas depois das que têm a palavra */
  const xq = expandeBusca(ampQ), r = l.map((x, k) => ({ x, k, v: nivel(x[0]) }))
    .filter(y => y.v || y.x[0].temas.some(t => xq.temas.includes(t)))
    .filter((y, _, l) => !(gr.length > 1 && (l._n ??= l.filter(z => z.v >= 10).length) >= 5) || y.v >= 10)
    .sort((a, b) => b.v - a.v || a.k - b.k);
  window._ampInfo = { q: ampQ, lit: r.filter(y => y.v).length, tema: r.filter(y => !y.v).length, temas: xq.temas };
  return r.map(y => y.x);
};

/* Biblioteca: busca curta, primeiro os trechos que têm a palavra (ou um sinônimo) */
const _jListaCitCurta = jListaCit, _citN = new WeakMap();
jListaCit = function () {
  if (typeof jQ === 'undefined' || !jQ.trim()) return _jListaCitCurta();
  if (!ehBuscaCurta(jQ)) return jListaCitFrase();
  const ws = variantesBusca(jQ), c = ctxCruz({ texto: jQ });
  const conta = (n, w) => { let k = 0, i = n.indexOf(' ' + w); while (i >= 0 && k < 6) { k++; i = n.indexOf(' ' + w, i + 1); } return k; };
  const r = todasCitacoes().map((cit, i) => { const x = [cit, i]; let n = _citN.get(cit); if (!n) { n = ' ' + normT(cit[0]).trim() + ' '; _citN.set(cit, n); }
    const lit = ws.lit.some(w => _temW(n, w)), v = lit ? 2 + ws.lit.reduce((s, w) => s + conta(n, w), 0) / 10 : ws.sin.some(w => _temW(n, w)) ? 1 : 0;
    return { x, v, c: cit.tl ? cruzaTrechoLivro(cit.tl, c, null) : cruzaTrecho(cit, c) }; })
    .sort((a, b) => b.v - a.v || ordemTrecho(a, b));
  jListaCit.n = r.filter(y => y.v || y.c.n).length;
  const l = r.map(y => y.x); jListaCit.mais = l.length > jMaxCit; return l.slice(0, jMaxCit);
};

/* Biblioteca: busca por frase ("culpa de quem cuida dos pais idosos").
   Cada palavra pesa pela raridade nos trechos (palavra que aparece em poucos trechos pesa mais);
   o sinônimo vale metade; cobrir mais palavras da frase sobe o trecho; casos e sonhos de pacientes descem. */
const _DF = new Map(); let _dfN = 0;
const _radB = w => w.length > 6 ? w.slice(0, w.length > 8 ? 6 : 5) : w.replace(/s$/, '');
const _PACIENTE = / (paciente|pacientes|analisand[ao]s?|sonhou|sonhadora?|sonho de um|sonho de uma|minha cliente|meu cliente) /;
function jListaCitFrase() {
  const todas = todasCitacoes(), ws = variantesBusca(jQ);
  const nt = cit => { let n = _citN.get(cit); if (!n) { n = ' ' + normT(cit[0]).trim() + ' '; _citN.set(cit, n); } return n; };
  if (_dfN !== todas.length) { _DF.clear(); _dfN = todas.length; }
  const df = r => { if (!_DF.has(r)) { let k = 0; for (const c of todas) if (nt(c).includes(' ' + r)) k++; _DF.set(r, k); } return _DF.get(r); };
  const N = todas.length, idf = r => Math.log(1 + (N - df(r) + .5) / (df(r) + .5));
  const lit = [...new Set(ws.lit.map(_radB))], sin = [...new Set(ws.sin.map(_radB))].filter(r => !lit.includes(r));
  const pesos = [...lit.map(r => [r, 1, idf(r)]), ...sin.map(r => [r, .5, idf(r)])].filter(x => df(x[0]) > 0);
  const c = ctxCruz({ texto: jQ });
  const r = todas.map((cit, i) => {
    const n = nt(cit); let sc = 0; const cob = new Set();
    for (const [w, p, f] of pesos) if (n.includes(' ' + w)) { sc += p * f; if (p === 1) cob.add(w); }
    if (sc) { sc *= 1 + .5 * cob.size / Math.max(1, lit.length); if (_PACIENTE.test(n)) sc *= .3; }
    return { x: [cit, i], v: sc, c: cit.tl ? cruzaTrechoLivro(cit.tl, c, null) : cruzaTrecho(cit, c) };
  }).sort((a, b) => b.v - a.v || ordemTrecho(a, b));
  jListaCit.n = r.filter(y => y.v || y.c.n).length;
  const l = r.map(y => y.x); jListaCit.mais = l.length > jMaxCit; return l.slice(0, jMaxCit);
}

/* texto do post: palavras da perda ("X acabou", "perdi X", "fim do X", "sem X") não puxam obras pelo nome */
const PERDA_DEPOIS = /^(acab|termin|morr|morre|parti|foi|se foi|desmoron|ruiu|desfez|esfri)/;   /* X acabou */
const PERDA_ANTES = /^(perdi|perdeu|perdemos|perda|fim|sem|terminei|terminar|acabei|deixei|larguei|abandonei|separ|divorc)/; /* perdi X */
function palavrasDaPerda(texto) {
  const fora = new Set();
  for (const o of String(texto || '').split(/[.!?;:,\n]+/)) {
    const ws = normT(o).trim().split(' ').filter(Boolean), cont = i => ws[i] && ws[i].length > 3 && !(typeof PARE_TX !== 'undefined' && PARE_TX.has(ws[i]));
    ws.forEach((w, i) => {
      if (PERDA_DEPOIS.test(w)) for (let k = i - 1, n = 0; k >= 0 && k >= i - 3 && n < 2; k--) if (cont(k)) { fora.add(ws[k]); n++; }
      if (PERDA_ANTES.test(w)) for (let k = i + 1, n = 0; k < ws.length && k <= i + 4 && n < 2; k++) if (cont(k)) { fora.add(ws[k]); n++; }
    });
  }
  return fora;
}
const _ctxCruzMotor = ctxCruz;
ctxCruz = function (o = {}) {
  const c = _ctxCruzMotor(o);
  if (o.texto && !ehBuscaCurta(o.texto)) {
    const fora = palavrasDaPerda(o.texto);
    if (fora.size) { c.perda = [...fora]; c.pals = c.pals.filter(w => ![...fora].some(f => f === w || (f.length > 5 && w.startsWith(f.slice(0, 6))))); }
  }
  return c;
};

/* emoções contrárias */
const _OPOSTAS_BASE = [
  ['Alegria', ['Tristeza', 'Luto', 'Melancolia', 'Vazio']], ['Plenitude', ['Vazio', 'Desamparo']],
  ['Paz', ['Angústia', 'Ansiedade', 'Pânico', 'Raiva']], ['Esperança', ['Desamparo', 'Impotência']],
  ['Encantamento', ['Tédio', 'Nojo']], ['Confiança', ['Desconfiança', 'Insegurança']],
  ['Pertencimento', ['Rejeição', 'Solidão']], ['Coragem', ['Medo', 'Pânico']], ['Aceitação', ['Ressentimento', 'Frustração']],
  ['Orgulho saudável', ['Vergonha']], ['Alívio', ['Angústia', 'Ansiedade']], ['Ternura', ['Raiva', 'Nojo']]];
const EMO_OPOSTAS = new Map();
for (const [a, l] of _OPOSTAS_BASE) for (const b of l) { (EMO_OPOSTAS.get(a) || EMO_OPOSTAS.set(a, new Set()).get(a)).add(b); (EMO_OPOSTAS.get(b) || EMO_OPOSTAS.set(b, new Set()).get(b)).add(a); }
function emocoesContrarias(emos) { const s = new Set(); emos.forEach(e => (EMO_OPOSTAS.get(e) || []).forEach(x => s.add(x))); emos.forEach(e => s.delete(e)); return s; }

/* sugestões de obras para o texto do post: DEFINIÇÃO ÚNICA (antes havia camadas em relacoes.js, cruzamento.js,
   curadoria-edit.js, imagens-obras.js e busca-ajustes.js; as regras delas estão todas aqui):
   - obra liberada no programa (desde 15/12 todas são), com imagem, que não seja repetida e que ele não tenha tirado na curadoria;
   - pelo menos um critério; no texto longo, palavra sozinha não basta; emoção contrária perde um critério;
   - as 120 que mais cruzam passam pela leitura de símbolos e cores; fica quem cruza em 2 ou tem leitura forte. */
obrasAmpDoTexto = _memo(function (p, n = 6) {
  if (typeof AMP === 'undefined' || !AMP.length) return [];
  const tirou = new Set(p?.cur?.tira?.amp || []);
  const texto = textoDoPost(p), emoP = emocoesDoPost(p).map(e => e[0]);
  const c = ctxCruz({ texto, temas: p.temas || [], emocoes: emoP, obras: obrasDoPost(p) });
  const curto = ehBuscaCurta(texto), contra = emocoesContrarias(c.emocoes), r = [];
  AMP.forEach((o, i) => {
    if (!o.livre || o.dup || tirou.has(i) || (typeof ampSemImg === 'function' && ampSemImg(i))) return; const x = cruzaObra(o, i, c); if (!x.n) return;
    if (!curto && x.n === 1 && x.crit[0] === 'palavras') return;
    if (contra.size && emoDaObra(o, i).some(e => contra.has(e))) { x.n -= 1; x.s -= 2; }
    if (x.n > 0) r.push({ i, c: x });
  });
  r.sort(ordemCruz);
  const L = leituraTexto(p), top = r.slice(0, 120);
  for (const y of top) { const o = AMP[y.i]; y.l = ligaObra('a' + y.i, o.t + ' ' + (o.en || ''), [o.r, o.g].join(' '), o.pal, L, critTxt(o.q)); y.c.s += y.l.s; }
  return top.filter(y => y.c.n >= 2 || y.l.s >= 4).sort(ordemCruz).slice(0, n);
});

/* preparo com o programa parado: lê cada obra uma vez, para a primeira busca já sair rápida */
(function prepara() {
  const vazio = { tn: ' ', conceitos: [], sentidos: [], verbObras: new Set(), idObras: new Set(), pals: [], temas: [], emocoes: [], simbolos: [] };
  let k = 0; const idle = window.requestIdleCallback || (f => setTimeout(() => f({ timeRemaining: () => 8 }), 50));
  const passo = d => {
    if (typeof AMP === 'undefined' || !AMP.length || (typeof ampEstado !== 'undefined' && ampEstado !== 'ok')) return setTimeout(() => idle(passo), 1500);
    while (k < AMP.length && d.timeRemaining() > 2) { try { cruzaObra(AMP[k], k, vazio); } catch (e) { } k++; }
    if (k < AMP.length) idle(passo);
  };
  setTimeout(() => idle(passo), 3000);
})();

/* "Trechos sobre isso" na ficha da obra: primeiro os trechos dos mitos e símbolos que a obra retrata,
   depois os que o Índice Cruzado liga à obra; em seguida, a busca normal pelo texto (nomes dos mitos, símbolos e temas). */
let jObraTr = null;
function jTrechosDaObra(q, temas) {
  jObraTr = null; if (!q || typeof OBRA_SIM === 'undefined') return '';
  const sim = OBRA_SIM.get(q) || [], mit = OBRA_MIT.get(q) || [];
  const ids = [...new Set([...mit.flatMap(k => (typeof MIT_TR !== 'undefined' && MIT_TR[k]) || []), ...sim.flatMap(k => (typeof SIM_TR !== 'undefined' && SIM_TR[k]) || []),
    ...((typeof TL !== 'undefined' && TL?.indice?.[q]?.t) || [])])];
  const nomes = [...mit, ...sim].map(k => typeof pcNomeMS === 'function' ? pcNomeMS([mit.includes(k) ? 'm' : 's', k]) : k);
  const jq = [...nomes, temas || ''].join(' ').trim() || temas;
  if (ids.length) jObraTr = { jq, ids: new Map(ids.map((id, k) => [id, k])) };
  return jq;
}
const _jListaCitObra = jListaCit;
jListaCit = function () {
  const O = jObraTr; if (!O || typeof jQ === 'undefined' || jQ !== O.jq) return _jListaCitObra();
  const pri = todasCitacoes().map((c, i) => [c, i]).filter(([c]) => c.tl && O.ids.has(c.tl.id)).sort((a, b) => O.ids.get(a[0].tl.id) - O.ids.get(b[0].tl.id));
  const ja = new Set(pri.map(x => x[1])), max = jMaxCit; jMaxCit = max + pri.length;
  const resto = _jListaCitObra().filter(x => !ja.has(x[1])); jMaxCit = max;
  jListaCit.n = pri.length + (jListaCit.n || 0); jListaCit.mais = jListaCit.mais || pri.length > max;
  return [...pri, ...resto].slice(0, max);
};

/* Biblioteca: com busca, só os trechos que cruzam com ela (antes vinha "o restante" e, sem nenhum resultado,
   60 trechos sem relação). Os que cruzam já vêm primeiro na ordem; aqui a lista só é cortada nesse ponto. */
const _jListaCitTudo = jListaCit;
jListaCit = function () {
  const l = _jListaCitTudo();
  if (typeof jQ === 'undefined' || !jQ.trim()) return l;
  const n = jListaCit.n || 0; jListaCit.mais = n > jMaxCit;
  return l.slice(0, Math.min(n, jMaxCit));
};
