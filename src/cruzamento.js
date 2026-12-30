/* Ateliê Psi · ordem por cruzamento
   Toda busca (frase, tema, emoções escolhidas) devolve obras e trechos do que mais cruza para o que menos cruza.
   Critérios: palavras, temas, emoções, símbolos. Primeiro conta quantos critérios batem; no empate, a força de cada um. */
let EMO_OBRAS = null, ampEmo = '';
fetch('emocoes-obras.json').then(r => r.json()).then(d => { EMO_OBRAS = d; if (view === 'acervo') render(); }).catch(() => {});
const emoDaObra = (o, i) => {
  if (!EMO_OBRAS) return [];
  if (o.cur != null && EMO_OBRAS.obras[o.cur]) return EMO_OBRAS.obras[o.cur];
  /* por Q-id da Wikidata (antes era pela posição na lista, que mudava quando entravam obras novas) */
  return (o.q && EMO_OBRAS.q?.[o.q]) || [];
};
/* trechos dos livros (com emoções e classes), Índice cruzado (obra → verbetes e trechos) e sinônimos de grafia */
let TL = null, TL_ID = new Map(), SINON = new Map();
fetch('trechos-livros.json').then(r => r.json()).then(d => {
  /* A Psicologia das Cores (Eva Heller) não serve para trechos: fica fora da lista, da busca e do índice */
  d.trechos = d.trechos.filter(t => t.l !== 'hel'); delete d.livros?.hel;
  for (const v of Object.values(d.indice || {})) if (v.t) v.t = v.t.filter(id => !id.startsWith('hel:'));
  TL = d; for (const t of d.trechos) TL_ID.set(t.id, t);
  for (const g of d.sinonimos.grupos || []) { const c = normT(g[0]).trim(); for (const v of g.slice(1)) SINON.set(normT(v).trim(), c); }
  unificaCitacoes();
  if (typeof ED_SUG !== 'undefined') ED_SUG.chave = ''; if (['atelie', 'acervo'].includes(view)) render(); }).catch(() => {});
/* troca cada grafia variante pela canônica (Ganesha → ganeça); o texto mostrado não muda */
const canon = s => { const n = normT(s); if (!SINON.size) return n; return n.split(' ').map(w => SINON.get(w) || w).join(' '); };
/* o trecho dos livros que contém esta citação (pelo começo ou pelo fim, sem acento e sem pontuação) */
const _nCit = x => normT(x).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function trechoQueContem(f) {
  if (!TL || !f) return null; const q = _nCit(f.replace(/^[“"]|[”"]$/g, '')); if (q.length < 30) return null;
  const ps = q.length > 70 ? [q.slice(0, 70), q.slice(-70)] : [q];
  for (const t of TL.trechos) { if (!t._c) t._c = _nCit(t.cit); if (ps.some(x => t._c.includes(x))) return t; }
  return null;
}
/* os trechos dos livros entram na mesma lista de citações do app (Ateliê, ligações, Biblioteca, lâminas):
   formato [texto, título, obra, referência, edição, conferência, temas]; a fonte completa vai em .ref.
   Citação do app que já está num trecho sai, e fica o trecho (citação inteira, fonte, emoções). */
function unificaCitacoes() {
  if (!TL || typeof CITACOES0 === 'undefined' || CITACOES0._tl) return;
  const tira = new Set(); CITACOES0.forEach((c, i) => { if (trechoQueContem(c[0])) tira.add(i); });
  for (const i of [...tira].sort((a, b) => b - a)) CITACOES0.splice(i, 1);
  for (const t of [...TL.trechos].sort((a, b) => (a.l === 'dic') - (b.l === 'dic'))) {
    if (!t._tm) t._tm = pontuaTemas(canon(t.tit + ' ' + t.anc + ' ' + t.cit)).filter(x => x[1] > 1).map(x => x[0]);
    const c = [t.cit.replace(/^\s*["“]|["”]\s*$/g, ''), t.tit, TL.livros[t.l] || '', t.f.split(' — ').slice(1).join(' — ') || t.f, '', 'alta', t._tm.join(' ')];
    c.ref = t.f; c.tl = t; CITACOES0.push(c);
  }
  CITACOES0._tl = true;
}
const obrasDoPost = p => !p || typeof AMP === 'undefined' ? [] : [...(p.obras || []).map(i => AMP[OBRAS_AMP[i]]), ...(p.ampRefs || []).map(r => AMP[r?.i ?? r])].filter(Boolean);
const idxDaObra = o => (TL && o.q && TL.indice[o.q]) || null;
const _raizSimb = q => { const n = normT(q); return SIMB_N.filter(([s, r]) => r.length > 2 && n.includes(' ' + r)).map(([s]) => s[0]); };
const _emoDoTexto = q => { const n = normT(q); return EMOCOES.filter(e => n.includes(' ' + normT(e[0]).trim()) || e[3].some(w => { const ww = normT(w).trim(); return ww.length > 2 && n.includes(' ' + ww); })).map(e => e[0]); };

/* contexto de uma busca: o que o texto traz em cada critério */
function ctxCruz({ texto = '', temas = [], emocoes = [], obras = [] } = {}) {
  texto = texto ? canon(texto) : '';
  /* conceitos de Jung citados no texto (o nome do conceito) e sentidos do corpo (ver, ouvir, tocar…) */
  /* o nome do conceito ou o outro nome entre parênteses: "Si-mesmo (Self)" vale por "si-mesmo" e por "self" */
  const conceitos = texto ? JUNG_CONCEITOS.filter(c => [c[0].replace(/\s*\(.*\)/, ''), ...((c[0].match(/\(([^)]+)\)/) || [])[1] || '').split(/\s*[,;]\s*/)].map(x => canon(x).trim()).some(w => w.length > 3 && (texto.includes(' ' + w + ' ') || texto.includes(' ' + w + 's ')))) : [];
  const sentidos = []; /* os sentidos do corpo saíram do cruzamento: puxavam obras sem relação */
  /* obras escolhidas: os verbetes do Índice e os símbolos delas também entram na busca */
  const verbObras = new Set(obras.flatMap(o => [...((idxDaObra(o) || {}).v || []).map(v => canon(v).trim()), ...simbolosDaObra(o).map(k => canon((SIMB_N.find(([x]) => x[0] === k) || [[, k]])[0][1] || k).trim())]));
  return { tn: texto, conceitos: conceitos.map(c => canon(c[0].replace(/\s*\(.*\)/, '')).trim()), sentidos: sentidos.map(x => x[1].map(w => normT(w).trim())), verbObras, idObras: new Set(obras.map(o => o.q).filter(Boolean)),
    pals: texto ? palavrasDoTexto(texto) : [], temas: [...new Set([...temas, ...conceitos.flatMap(c => c[1].split(' ')), ...(texto ? expandeBusca(texto).temas : [])])],
    emocoes: [...new Set([...emocoes, ...(texto ? _emoDoTexto(texto) : [])])], simbolos: texto ? _raizSimb(texto) : [] };
}
/* critérios extras, comuns a obras e trechos: conceito, sentido e obra escolhida */
function cruzaExtra(n, c, nc = n) {
  const r = { n: 0, s: 0, crit: [] };
  const k = c.conceitos.filter(w => nc.includes(' ' + w + ' ') || nc.includes(' ' + w + 's ')).length; if (k) { r.n++; r.s += k * 3; r.crit.push('conceitos'); }
  const se = c.sentidos.filter(ws => ws.some(w => _tem(n, w))).length; if (se) { r.n++; r.s += se; r.crit.push('sentidos'); }
  const ob = c.verbObras.size ? [...c.verbObras].filter(w => w.length > 2 && n.includes(' ' + w)).length : 0; if (ob) { r.n++; r.s += ob * 2; r.crit.push('obra escolhida'); }
  return r;
}
/* palavra inteira (com plural) para nomes curtos; começo de palavra só para radicais longos: evita sombra ~ sombrinha, som ~ sombra, cor ~ coração */
const _tem = (n, w) => w.length <= 4 || /[aeiou]$/.test(w) ? (n.includes(' ' + w + ' ') || n.includes(' ' + w + 's ')) : n.includes(' ' + w);
const _junta = (a, b) => ({ n: a.n + b.n, s: a.s + b.s, crit: [...(a.crit || []), ...b.crit] });
const ctxVazio = c => !c.pals.length && !c.temas.length && !c.emocoes.length && !c.simbolos.length && !c.verbObras.size;

/* uma obra contra o contexto: n = critérios que batem (0 a 4); s = força (desempate) */
/* no "o que retrata" (Wikidata), "sombra" é a sombra da luz: não vira o tema nem o símbolo Sombra, a não ser que o título ou o texto falem dela */
const LITERAL_R = ['sombra'];
/* palavras que começam como um tema mas são outra coisa (sombrinha = guarda-sol) */
const FALSO_RADICAL = { sombra: /\bsombrinhas?\b/g };
function _limpaLiteral(o) {
  if (o._lit) return; o._lit = 1; const nt = normT([o.t, o.en, o.d].join(' '));
  for (const w of LITERAL_R) if (normT(o.r || '').includes(' ' + w) && !nt.includes(' ' + w)) {
    o.r = String(o.r).split(/,\s*/).filter(x => normT(x).trim() !== w).join(', ');
    if (o.temas) o.temas = o.temas.filter(k => k !== w); if (o.simb) delete o.simb;
  }
  for (const [k, re] of Object.entries(FALSO_RADICAL)) { const tx = normT([o.t, o.en, o.d, o.r].join(' ')); if (re.test(tx) && !tx.replace(re, ' ').includes(' ' + k.slice(0, 5))) { if (o.temas) o.temas = o.temas.filter(x => x !== k); if (o.simb) delete o.simb; o._semRad = re; } re.lastIndex = 0; }
}
function cruzaObra(o, i, c) {
  _limpaLiteral(o);
  let n = 0, s = 0;
  const _sr = x => o._semRad ? canon(x).replace(o._semRad, ' ') : canon(x);
  const a = c.pals.length ? afinidade(o, 'x' + i, _sr(o.t + ' ' + (o.en || '')), _sr([o.r, o.d, o.g].join(' ')), c.pals) : 0; if (a) { n++; s += a; }
  const t = (o.temas || []).filter(k => c.temas.includes(k)).length; if (t) { n++; s += t * 2; }
  const e = emoDaObra(o, i).filter(x => c.emocoes.includes(x)).length; if (e) { n++; s += e * 3; }
  let y = c.simbolos.length ? simbolosDaObra(o).filter(x => c.simbolos.includes(x)).length : 0;
  /* Índice cruzado: os verbetes ligados à obra também contam como símbolo */
  const ix = idxDaObra(o); if (ix && c.tn) y += ix.v.filter(v => { const w = canon(v).trim(); return w.length > 2 && c.tn.includes(' ' + w); }).length;
  if (y) { n++; s += y * 2; }
  const base = { n, s, crit: [a && 'palavras', t && 'temas', e && 'emoções', y && 'símbolos'].filter(Boolean) };
  if (c.idObras.has(o.q)) return base;
  if (!o._cn) o._cn = canon([o.t, o.en, o.r, o.d, o.g, ...((idxDaObra(o) || {}).v || [])].join(' '));
  /* conceito só pelo título e pelo texto sobre a obra: no "o que retrata" (Wikidata), sombra é a sombra da luz */
  if (!o._cnc) o._cnc = canon([o.t, o.en, o.d].join(' '));
  return _junta(base, cruzaExtra(o._cn, c, o._cnc));
}
const ordemCruz = (a, b) => b.c.n - a.c.n || b.c.s - a.c.s;
/* Trechos: em empate de cruzamento, os livros do Jung vêm antes (preferência, não filtro). */
const LIVROS_JUNG = new Set(['oc3', 'oc5', 'oc6', 'oc71', 'oc72', 'oc83', 'oc9', 'oc12', 'hom']);
const livroDoItem = y => y?.l || (y?.t || y?.tl || y?.x?.tl || y?.x?.[0]?.tl || (y?.id && TL_ID.get(y.id)) || {}).l || '';
const ehJung = y => LIVROS_JUNG.has(livroDoItem(y)) ? 1 : 0;
const ordemTrecho = (a, b) => b.c.n - a.c.n || ehJung(b) - ehJung(a) || b.c.s - a.c.s;

/* um trecho (citação) contra o contexto */
function cruzaTrecho(cit, c) {
  let n = 0, s = 0; const nt = normT(cit[0]);
  const a = c.pals.filter(w => nt.includes(' ' + (w.length <= 5 ? w : w.slice(0, Math.min(6, w.length - 1))))).length; if (a) { n++; s += a; }
  const t = String(cit[6] || '').split(' ').filter(k => c.temas.includes(k)).length; if (t) { n++; s += t * 2; }
  const e = EMOCOES.filter(x => c.emocoes.includes(x[0]) && x[3].some(w => { const ww = normT(w).trim(); return ww.length > 2 && nt.includes(' ' + ww); })).length; if (e) { n++; s += e * 3; }
  const y = c.simbolos.filter(k => { const r = (SIMB_N.find(([x]) => x[0] === k) || [])[1]; return r && nt.includes(' ' + r); }).length; if (y) { n++; s += y * 2; }
  return _junta({ n, s, crit: [] }, cruzaExtra(canon(cit[0]), c));
}

/* 1) Acervo: a busca passa a vir ordenada, e há filtro de emoção */
let CRUZ_AMP = new Map();
const _filtraAmpCru = filtraAmp;
filtraAmp = function () {
  const l = _filtraAmpCru().filter(([o, i]) => !ampEmo || emoDaObra(o, i).includes(ampEmo));
  const c = ctxCruz({ texto: ampQ, temas: ampTema ? [ampTema] : [], emocoes: ampEmo ? [ampEmo] : [] });
  CRUZ_AMP = new Map();
  if (ctxVazio(c) || (!ampQ && !ampEmo)) return l;
  /* do que mais cruza para o que menos cruza; no fim, o restante que só casou com a busca */
  const r = l.map(x => ({ x, c: cruzaObra(x[0], x[1], c) })).sort(ordemCruz);
  r.forEach(y => CRUZ_AMP.set(y.x[1], y.c));
  return r.map(y => y.x);
};
const _vistaAmpCru = vistaAmp;
vistaAmp = function () {
  const h = _vistaAmpCru();
  const sel = `<select id="ampemo"><option value="">Todas as emoções</option>${EMOCOES.filter(e => e[3]?.length).map(e => `<option ${ampEmo === e[0] ? 'selected' : ''}>${esc(e[0])}</option>`).join('')}</select>`;
  let r = h.replace('<select id="amptema">', sel + '<select id="amptema">');
  if (ampQ || ampEmo) {
    r = r.replace(/(<p class="mut peq" style="margin-bottom:10px">[^<]*)/, '$1 · do que mais cruza para o que menos cruza; no fim, o restante');
    /* em cada cartão: em quantos critérios cruza e quais */
    r = r.replace(/data-amp="(\d+)"([\s\S]*?)<div class="linha slotcor">/g, (m, i, meio) => { const c = CRUZ_AMP.get(+i); return `data-amp="${i}"${meio}<span class="peq" style="color:var(--ouro)">${c && c.n ? 'cruza em ' + c.n + ': ' + esc(c.crit.join(', ')) : 'não cruza: só casou com a busca'}</span><div class="linha slotcor">`; });
  }
  return r;
};
document.addEventListener('change', e => { if (e.target.id === 'ampemo') { ampEmo = e.target.value; ampPag = 1; render(); } });

/* 2) Ateliê, "Do acervo:": definição única de obrasAmpDoTexto em motor-busca.js */

/* 3) trechos: as citações sugeridas também vêm do que mais cruza */
const _relacionarCru = relacionar;
relacionar = function (opt = {}) {
  const R = _relacionarCru(opt);
  const c = ctxCruz({ texto: opt.texto || '', temas: (opt.temas || []).slice(0, 3), emocoes: (R.emocoes || []).map(e => e[0]), obras: obrasDoPost(P()) });
  if (!ctxVazio(c)) R.citacoes = todasCitacoes().map(x => ({ x, c: x.tl ? cruzaTrechoLivro(x.tl, c, null) : cruzaTrecho(x, c) })).filter(y => y.c.n).sort(ordemTrecho).slice(0, 3).map(y => y.x);
  return R;
};

/* 4) trechos dos livros: palavras, temas, emoções marcadas, símbolos e Índice cruzado (ligação com as obras do post) */
function cruzaTrechoLivro(t, c, obrasQ) {
  let n = 0, s = 0;
  if (!t._n) t._n = canon(t.tit + ' ' + t.anc + ' ' + t.cit);
  /* o texto do trecho não muda: normalizado uma vez só (refazer os 12 mil a cada obra trocada custava 1 segundo) */
  if (!t._nt) { t._nt = canon(t.tit); t._nc = canon(t.anc + ' ' + t.cit); }
  const a = c.pals.length ? afinidade(t, 't' + t.id, t._nt, t._nc, c.pals) : 0; if (a) { n++; s += a; }
  if (!t._tm) t._tm = pontuaTemas(t._n).filter(x => x[1] > 1).map(x => x[0]);
  const tm = t._tm.filter(k => c.temas.includes(k)).length; if (tm) { n++; s += tm * 2; }
  const y = c.simbolos.filter(k => { const r = (SIMB_N.find(([x]) => x[0] === k) || [])[1]; return r && t._nt.includes(' ' + r); }).length; if (y) { n++; s += y * 2; }
  const ix = obrasQ && obrasQ.has(t.id) ? 1 : 0; if (ix) { n++; s += 3; }
  return _junta({ n, s, crit: [a && 'palavras', tm && 'temas', y && 'símbolos', ix && 'obra do post'].filter(Boolean) }, ix ? { n: 0, s: 0, crit: [] } : cruzaExtra(t._n, c));
}
function trechosDoTexto(p, n = 6) {
  if (!TL) return [];
  const c = ctxCruz({ texto: textoDoPost(p), temas: p.temas || [], emocoes: emocoesDoPost(p).map(e => e[0]), obras: obrasDoPost(p) }); if (ctxVazio(c)) return [];
  /* trechos que o Índice liga às obras escolhidas para o post */
  const qs = [...(p.obras || []).map(i => { const j = OBRAS_AMP[i]; return j != null && AMP[j]?.q; }), ...(p.ampRefs || []).map(r => AMP[r?.i ?? r]?.q), p.fundoObra?.q].filter(Boolean);
  const obrasQ = new Set(qs.flatMap(q => (TL.indice[q] || {}).t || []));
  return TL.trechos.map(t => ({ t, c: cruzaTrechoLivro(t, c, obrasQ) })).filter(x => x.c.n >= 2).sort(ordemTrecho).slice(0, n);
}
/* os "Trechos dos livros" do Ateliê passam a juntar os trechos dos livros e as citações, do que mais cruza para o que menos cruza */
const _edMotorCru = edMotor;
edMotor = async function (p) {
  const D = await _edMotorCru(p); if (!D || !p) return D;
  if (D._cruz === (TL ? 2 : 1)) return D;
  const c = ctxCruz({ texto: textoDoPost(p), temas: p.temas || D.temas || [], emocoes: emocoesDoPost(p).map(e => e[0]), obras: obrasDoPost(p) });
  const tl = TL ? trechosDoTexto(p, 10).map(({ t, c: x }) => ({ id: t.id, f: t.cit, ref: t.f, k: 'tl', c: x })) : [];
  /* unifica: citação do app que já está num trecho dos livros vira esse trecho (citação inteira, fonte e emoções); nada aparece duas vezes */
  const outros = (D.trechos || []).filter(o => o.k !== 'tl').map(o => { const t = trechoQueContem(o.f);
    return t ? { f: t.cit, ref: t.f, k: 'tl', id: t.id, c: cruzaTrechoLivro(t, c, null) }
      : { ...o, c: cruzaTrecho([o.f, , , , , , pontuaTemas(canon(o.f)).filter(x => x[1] > 0).map(x => x[0]).join(' ')], c) }; });
  const vistos = new Set();
  D.trechos = [...tl, ...outros].filter(o => { const k = _nCit(o.f).slice(0, 80); if (vistos.has(k)) return false; vistos.add(k); return true; }).sort(ordemTrecho).slice(0, 14); D._cruz = TL ? 2 : 1;
  const tf = f => { const t = trechoQueContem(f); return t ? cruzaTrechoLivro(t, c, null) : cruzaTrecho([f, , , , , , pontuaTemas(canon(f)).filter(x => x[1] > 0).map(x => x[0]).join(' ')], c); };
  if (D.frases) { const vf = new Set(); D.frases = D.frases.map(o => { const t = trechoQueContem(o.f); return { ...o, ref: t ? t.f : o.ref, c: tf(o.f) }; }).filter(o => { const k = _nCit(o.f).slice(0, 80); if (vf.has(k)) return false; vf.add(k); return true; }).sort(ordemTrecho); }
  return D;
};
document.addEventListener('click', e => { const b = e.target.closest('[data-tl-copia]'); if (!b) return; const t = TL_ID.get(b.dataset.tlCopia); if (!t) return;
  navigator.clipboard?.writeText(t.cit + '\n— ' + t.f); b.textContent = 'Copiado'; setTimeout(() => (b.textContent = 'Copiar trecho'), 1500); });

/* Biblioteca: uma aba só de trechos (busca + lista); com busca, do que mais cruza; sem busca, os primeiros */
let jMaxCit = 60;
function jListaCit() {
  const todas = todasCitacoes().map((c, i) => [c, i]);
  let l = todas;
  jListaCit.n = 0;
  if (typeof jQ !== 'undefined' && jQ.trim()) { const c = ctxCruz({ texto: jQ }); const r = todas.map(x => ({ x, c: x[0].tl ? cruzaTrechoLivro(x[0].tl, c, null) : cruzaTrecho(x[0], c) })).sort(ordemTrecho);
    jListaCit.n = r.filter(y => y.c.n).length; l = r.map(y => y.x); /* os que cruzam primeiro; depois, o restante */ }
  jListaCit.mais = l.length > jMaxCit; return l.slice(0, jMaxCit);
}
document.addEventListener('click', e => { if (!e.target.closest('[data-act="jMaisCit"]')) return; jMaxCit += 60; render(); });
