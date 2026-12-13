/* Ateliê Psi · ordem por cruzamento
   Toda busca (frase, tema, emoções escolhidas) devolve obras e trechos do que mais cruza para o que menos cruza.
   Critérios: palavras, temas, emoções, símbolos. Primeiro conta quantos critérios batem; no empate, a força de cada um. */
let EMO_OBRAS = null, ampEmo = '';
fetch('emocoes-obras.json').then(r => r.json()).then(d => { EMO_OBRAS = d; if (view === 'acervo') render(); }).catch(() => {});
const emoDaObra = (o, i) => {
  if (!EMO_OBRAS) return [];
  if (o.cur != null && EMO_OBRAS.obras[o.cur]) return EMO_OBRAS.obras[o.cur];
  return EMO_OBRAS.amp[i] || [];
};
const _raizSimb = q => { const n = normT(q); return SIMB_N.filter(([s, r]) => r.length > 2 && n.includes(' ' + r)).map(([s]) => s[0]); };
const _emoDoTexto = q => { const n = normT(q); return EMOCOES.filter(e => n.includes(' ' + normT(e[0]).trim()) || e[3].some(w => { const ww = normT(w).trim(); return ww.length > 2 && n.includes(' ' + ww); })).map(e => e[0]); };

/* contexto de uma busca: o que o texto traz em cada critério */
function ctxCruz({ texto = '', temas = [], emocoes = [] } = {}) {
  return { pals: texto ? palavrasDoTexto(texto) : [], temas: [...new Set([...temas, ...(texto ? expandeBusca(texto).temas : [])])],
    emocoes: [...new Set([...emocoes, ...(texto ? _emoDoTexto(texto) : [])])], simbolos: texto ? _raizSimb(texto) : [] };
}
const ctxVazio = c => !c.pals.length && !c.temas.length && !c.emocoes.length && !c.simbolos.length;

/* uma obra contra o contexto: n = critérios que batem (0 a 4); s = força (desempate) */
function cruzaObra(o, i, c) {
  let n = 0, s = 0;
  const a = c.pals.length ? afinidade(o, 'x' + i, o.t + ' ' + (o.en || ''), [o.r, o.d, o.g].join(' '), c.pals) : 0; if (a) { n++; s += a; }
  const t = (o.temas || []).filter(k => c.temas.includes(k)).length; if (t) { n++; s += t * 2; }
  const e = emoDaObra(o, i).filter(x => c.emocoes.includes(x)).length; if (e) { n++; s += e * 3; }
  const y = c.simbolos.length ? simbolosDaObra(o).filter(x => c.simbolos.includes(x)).length : 0; if (y) { n++; s += y * 2; }
  return { n, s, crit: [a && 'palavras', t && 'temas', e && 'emoções', y && 'símbolos'].filter(Boolean) };
}
const ordemCruz = (a, b) => b.c.n - a.c.n || b.c.s - a.c.s;

/* um trecho (citação) contra o contexto */
function cruzaTrecho(cit, c) {
  let n = 0, s = 0; const nt = normT(cit[0]);
  const a = c.pals.filter(w => nt.includes(' ' + (w.length <= 5 ? w : w.slice(0, Math.min(6, w.length - 1))))).length; if (a) { n++; s += a; }
  const t = String(cit[6] || '').split(' ').filter(k => c.temas.includes(k)).length; if (t) { n++; s += t * 2; }
  const e = EMOCOES.filter(x => c.emocoes.includes(x[0]) && x[3].some(w => { const ww = normT(w).trim(); return ww.length > 2 && nt.includes(' ' + ww); })).length; if (e) { n++; s += e * 3; }
  const y = c.simbolos.filter(k => { const r = (SIMB_N.find(([x]) => x[0] === k) || [])[1]; return r && nt.includes(' ' + r); }).length; if (y) { n++; s += y * 2; }
  return { n, s };
}

/* 1) Acervo: a busca passa a vir ordenada, e há filtro de emoção */
const _filtraAmpCru = filtraAmp;
filtraAmp = function () {
  const l = _filtraAmpCru().filter(([o, i]) => !ampEmo || emoDaObra(o, i).includes(ampEmo));
  const c = ctxCruz({ texto: ampQ, temas: ampTema ? [ampTema] : [], emocoes: ampEmo ? [ampEmo] : [] });
  if (ctxVazio(c) || (!ampQ && !ampEmo)) return l;
  return l.map(x => ({ x, c: cruzaObra(x[0], x[1], c) })).sort(ordemCruz).map(y => y.x);
};
const _vistaAmpCru = vistaAmp;
vistaAmp = function () {
  const h = _vistaAmpCru();
  const sel = `<select id="ampemo"><option value="">Todas as emoções</option>${EMOCOES.filter(e => e[3]?.length).map(e => `<option ${ampEmo === e[0] ? 'selected' : ''}>${esc(e[0])}</option>`).join('')}</select>`;
  let r = h.replace('<select id="amptema">', sel + '<select id="amptema">');
  if (ampQ || ampEmo) r = r.replace(/(<p class="mut peq" style="margin-bottom:10px">[^<]*)/, '$1 · do que mais cruza para o que menos cruza');
  return r;
};
document.addEventListener('change', e => { if (e.target.id === 'ampemo') { ampEmo = e.target.value; ampPag = 1; render(); } });

/* 2) Ateliê, "Do acervo:": o texto, os temas, as emoções do post e os símbolos cruzam juntos */
const _obrasAmpCru = obrasAmpDoTexto;
obrasAmpDoTexto = function (p, n = 6) {
  if (typeof AMP === 'undefined' || !AMP.length) return [];
  const base = new Map(_obrasAmpCru(p, 400).map(x => [x.i, x.l]));
  const c = ctxCruz({ texto: textoDoPost(p), temas: p.temas || [], emocoes: emocoesDoPost(p).map(e => e[0]) });
  return AMP.map((o, i) => ({ i, o, c: cruzaObra(o, i, c) })).filter(x => x.o.livre && (x.c.n >= 2 || base.has(x.i)))
    .map(x => { const l = base.get(x.i) || { s: 0, simb: [], leit: [] }; x.c.s += l.s; return { i: x.i, l, c: x.c }; })
    .sort(ordemCruz).slice(0, n);
};

/* 3) trechos: as citações sugeridas também vêm do que mais cruza */
const _relacionarCru = relacionar;
relacionar = function (opt = {}) {
  const R = _relacionarCru(opt);
  const c = ctxCruz({ texto: opt.texto || '', temas: (opt.temas || []).slice(0, 3), emocoes: (R.emocoes || []).map(e => e[0]) });
  if (!ctxVazio(c)) R.citacoes = todasCitacoes().map(x => ({ x, c: cruzaTrecho(x, c) })).filter(y => y.c.n).sort(ordemCruz).slice(0, 3).map(y => y.x);
  return R;
};
