/* Ateliê Psi · Banco de conhecimento embarcado (banco.json, gerado por tools/banco/build.py)
   Não contém livros: só texto autoral e citações curtas com referência exata.
   Três camadas:
   1. lâmina  → frases curtas (8–25 palavras) para a imagem e o carrossel;
   2. legenda → micro-ensaios, comentários clínicos/míticos e citações com obra, autor e § / página;
   3. relações → situação do cotidiano ↔ emoções ↔ símbolos ↔ mitos ↔ eixos/ramos ↔ fase alquímica ↔ obras.
   As transcrições integrais ficam só na pasta Biblioteca/_OCR_Extraido do computador do Arthur. */
let BANCO = null;
const BANCO_PRONTO = fetch('banco.json').then(r => r.json()).then(d => {
  BANCO = d; BANCO.M = Object.fromEntries(d.mit.map(m => [m.id, m])); BANCO.F = Object.fromEntries(d.fas.map(f => [f.id, f]));
  ED_SUG.chave = ''; if (typeof edPinta === 'function') edPinta();
}).catch(() => { BANCO = null; });

const palavrasN = s => ' ' + normT(s || '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
const txtBanco = p => { const I = typeof intDe === 'function' ? intDe(p) : {}; return palavrasN([I.desc, I.pens, p.texto].filter(Boolean).join(' ')); };
const temasDe = p => [...new Set([...(p.temas || []), ...(typeof analisar === 'function' && p.texto ? analisar(p.texto).temas.map(t => t.k) : [])])].slice(0, 4);

/* situações humanas reconhecidas no texto (expressões do dia a dia + temas + emoções) */
function situacoesDoTexto(p, n = 3) {
  if (!BANCO) return [];
  const t = txtBanco(p), tm = temasDe(p), em = (typeof emocoesDoPost === 'function' ? emocoesDoPost(p) : []).map(e => e[0]);
  return BANCO.sit.map(s => {
    const hits = s.ex.filter(x => t.includes(x.length <= 4 ? ' ' + x + ' ' : x.startsWith(' ') ? x : ' ' + x)).length;
    let v = hits * 3; s.temas.forEach(k => { const j = tm.indexOf(k); if (j >= 0) v += .9 - j * .15; }); s.emo.forEach(e => { if (em.includes(e)) v += 1; });
    return { s, v, hits };
  }).filter(x => x.hits || x.v >= 2.4).sort((a, b) => b.v - a.v).slice(0, n);
}
/* mitos e arquétipos: nome citado no texto, ligação com a situação, temas e símbolos */
function mitosDoTexto(p, n = 3, sits) {
  if (!BANCO) return [];
  sits = sits || situacoesDoTexto(p); const t = txtBanco(p), tm = temasDe(p);
  return BANCO.mit.map(m => {
    let v = m.w.some(w => t.includes(' ' + w.slice(0, Math.max(4, w.length - 1)))) ? 4 : 0;
    sits.forEach(({ s }, j) => { if (s.mitos.includes(m.id)) v += 2.2 - j * .5; });
    m.temas.forEach(k => { const j = tm.indexOf(k); if (j >= 0) v += .6 - j * .1; });
    m.simb.forEach(k => { if (t.includes(' ' + normT(k).slice(0, 5))) v += .7; });
    return { m, v };
  }).filter(x => x.v >= 2).sort((a, b) => b.v - a.v).slice(0, n).map(x => x.m);
}
/* fase alquímica: pelo texto (situações e temas) e, se houver, pelas cores da obra */
function corFase(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null;
  const n = parseInt(m[1], 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
  let h = 0; if (mx !== mn) h = mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4; h = (h * 60 + 360) % 360;
  if (l < .22) return 'nigredo'; if (l > .78 && s < .35) return 'albedo';
  if (s > .25 && (h >= 35 && h < 70)) return 'citrinitas'; if (s > .3 && (h < 20 || h >= 330)) return 'rubedo'; return null;
}
function faseDoPost(p, cores) {
  if (!BANCO) return null;
  const v = {}, sits = situacoesDoTexto(p), tm = temasDe(p);
  sits.forEach(({ s }, j) => { if (s.fase) v[s.fase] = (v[s.fase] || 0) + 2 - j * .5; });
  BANCO.fas.forEach(f => f.temas.forEach(k => { if (tm.includes(k)) v[f.id] = (v[f.id] || 0) + .6; }));
  let pc = 0; (cores || []).forEach((c, i) => { const f = corFase(c); if (f) { v[f] = (v[f] || 0) + (i ? .5 : 1); pc++; } });
  const id = Object.keys(v).sort((a, b) => v[b] - v[a])[0]; return id ? { f: BANCO.F[id], porCor: pc > 0 } : null;
}

/* leitura do texto: os símbolos e eixos da situação e do mito ajudam a escolher as obras */
const _leituraBanco = leituraTexto;
leituraTexto = function (p) {
  const L = _leituraBanco(p); if (!BANCO || !p) return L;
  const sits = situacoesDoTexto(p), mts = mitosDoTexto(p, 3, sits);
  L.sits = sits.map(x => x.s); L.mitos = mts;
  sits.forEach(({ s }, j) => s.simb.forEach(k => { L.simbT[k] = Math.max(L.simbT[k] || 0, 2 - j * .4); }));
  mts.forEach((m, j) => m.simb.forEach(k => { L.simbT[k] = Math.max(L.simbT[k] || 0, 1.6 - j * .3); }));
  if (!p.ramoSel && typeof RAMO !== 'undefined') {
    L.ramos = L.ramos || [];
    [...sits.flatMap(x => x.s.ramos), ...mts.flatMap(m => m.ramos)].forEach((id, j) => { if (RAMO[id] && !L.ramos.some(x => x.r.id === id)) L.ramos.push({ r: RAMO[id], s: Math.max(1, 2.5 - j * .3) }); });
  }
  return L;
};

/* ===== Editorial: as três camadas entram nos trilhos ===== */
const refB = c => `${c[1]}, ${c[2]}${c[3] ? ', ' + c[3] : ''}`;
const citDoBanco = (temas, max = 6) => !BANCO ? [] : BANCO.cit.map(c => ({ c, v: c[5].reduce((a, k) => a + (temas.includes(k) ? 2 - temas.indexOf(k) * .4 : 0), 0) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v).slice(0, max).map(x => x.c);
const _edMotorBanco = edMotor;
edMotor = async function (p) {
  const D = await _edMotorBanco(p); if (!D || !BANCO || D.banco) return D;
  const sits = situacoesDoTexto(p), mts = mitosDoTexto(p, 3, sits), fz = faseDoPost(p), temas = [...new Set([...(D.temas || []), ...sits.flatMap(x => x.s.temas)])].slice(0, 5), fecho = p.fecho || 'pergunta';
  const lam = [], tre = [], leg = [];
  /* 1. lâmina */
  sits.forEach(({ s }, j) => s.lam.slice(0, j ? 2 : 4).forEach(f => lam.push({ f, ref: 'Banco · ' + s.n, k: 'ban' })));
  mts.forEach(m => m.lam.slice(0, 2).forEach(f => lam.push({ f, ref: 'Mito · ' + m.t, k: 'ban' })));
  if (fz) fz.f.lam.slice(0, 1).forEach(f => lam.push({ f, ref: 'Fase · ' + fz.f.n, k: 'ban' }));
  const cits = citDoBanco(temas);
  cits.filter(c => c[0].split(/\s+/).length <= 25).slice(0, 3).forEach(c => lam.push({ f: c[0], ref: refB(c), k: 'cit' }));
  /* 2. legenda / ampliação */
  cits.forEach(c => tre.push({ f: `“${c[0]}”`, ref: refB(c), k: 'cit' }));
  mts.forEach(m => tre.push({ f: `${m.t}. ${m.sint} ${m.clin}`, ref: 'Para aprofundar: ' + m.ref, k: 'mito' }));
  if (fz) tre.push({ f: `${fz.f.n}. ${fz.f.sint}`, ref: 'Fase alquímica', k: 'fase' });
  sits.forEach(({ s }, j) => s.leg.slice(0, j ? 1 : 2).forEach(f => leg.push({ f, ref: 'Desenvolvimento · ' + s.n, k: 'dev' })));
  mts.slice(0, 2).forEach(m => m.leg.slice(0, 1).forEach(f => leg.push({ f, ref: 'Desenvolvimento · ' + m.t, k: 'dev' })));
  if (fz) fz.f.leg.slice(0, 1).forEach(f => leg.push({ f, ref: 'Desenvolvimento · ' + fz.f.n, k: 'dev' }));
  /* encerramento escolhido */
  if (fecho === 'pergunta') sits.flatMap(x => x.s.perg).slice(0, 3).forEach(f => leg.push({ f, ref: 'Fechamento · pergunta', k: 'fim' }));
  if (fecho === 'silencio') { cits.filter(c => c[0].split(/\s+/).length <= 20).slice(0, 2).forEach(c => leg.push({ f: `“${c[0]}”\n— ${refB(c)}`, ref: 'Fechamento · aforismo', k: 'fim' }));
    [...sits.flatMap(x => x.s.lam), ...mts.flatMap(m => m.lam), ...(fz ? fz.f.lam : [])].filter(f => f.split(/\s+/).length <= 14).slice(0, 4).forEach(f => leg.push({ f, ref: 'Fechamento · aforismo', k: 'fim' })); }
  if (fecho === 'nota') { mts.slice(0, 2).forEach(m => leg.push({ f: `Nota de curadoria: ${m.t}. ${m.sint}`, ref: 'Fechamento · nota · ' + m.ref, k: 'fim' }));
    if (fz) leg.push({ f: `Nota de curadoria: ${fz.f.linha}`, ref: 'Fechamento · nota', k: 'fim' }); }
  const vis = new Set([...D.frases, ...D.trechos, ...D.leg].map(o => normT(o.f).slice(0, 60))), tx = normT(p.texto || '');
  const un = a => a.filter(o => { const n = normT(o.f).slice(0, 60); if (vis.has(n) || tx.includes(n.slice(0, 40))) return false; vis.add(n); return true; });
  /* o banco vem primeiro (é o mais específico), depois o que veio dos livros e do resto */
  D.frases = [...un(lam), ...D.frases].slice(0, 18); D.trechos = [...un(tre), ...D.trechos].slice(0, 16);
  const fim = D.leg.filter(o => o.k === 'fim' || o.k === 'cta'), meio = D.leg.filter(o => o.k !== 'fim' && o.k !== 'cta'), nl = un(leg.filter(o => o.k !== 'fim')), vf = new Set(fim.map(o => normT(o.f).slice(0, 50)));
  const nf = leg.filter(o => o.k === 'fim' && !vf.has(normT(o.f).slice(0, 50)) && vf.add(normT(o.f).slice(0, 50)));
  D.leg = [...nl.filter(o => o.k === 'dev').slice(0, 5), ...meio.slice(0, 4), ...nf, ...fim].slice(0, 16);
  D.banco = { sits: sits.map(x => x.s), mts, fz }; D.temas = temas;
  return D;
};
/* uma linha que mostra o que o programa entendeu */
const _edPintaBanco = edPinta;
edPinta = async function () {
  await _edPintaBanco(); const box = document.getElementById('edTrilhos'); if (!box || !ED_SUG.dados?.banco) return;
  const B = ED_SUG.dados.banco, par = [];
  if (B.sits.length) par.push('situação: ' + B.sits.slice(0, 2).map(s => s.n.toLowerCase()).join('; '));
  if (B.mts.length) par.push('mitos: ' + B.mts.map(m => m.t.split(/[,(]/)[0].trim()).join(', '));
  if (B.fz) par.push('fase: ' + B.fz.f.n);
  if (par.length && !box.querySelector('.edbanco')) box.insertAdjacentHTML('afterbegin', `<p class="peq edbanco" style="color:var(--ouro);margin:0 0 6px">O programa leu: ${esc(par.join(' · '))}</p>`);
};

/* ===== Montagem: o sentido da fase alquímica logo abaixo das cores ===== */
const _renderBanco = render;
render = function (...a) {
  const r = _renderBanco.apply(this, a);
  try { if (view === 'montagem' && BANCO && P()) {
    const p = P(), cores = [...(CORES_OBRA[p.id] || []), ...(p.pal || [])].slice(0, 6), fz = faseDoPost(p, cores);
    const cor = [...document.querySelectorAll('.casa-pan .peq.mut, .pan .peq.mut')].find(e => e.textContent.trim() === 'Cor:')?.parentElement;
    if (fz && cor && !document.querySelector('.edfase')) cor.insertAdjacentHTML('afterend', `<p class="peq mut edfase" style="margin:6px 0 2px"><span style="display:inline-block;width:11px;height:11px;border-radius:50%;vertical-align:-1px;background:${fz.f.cor};border:1px solid #8886"></span> ${esc(fz.f.linha)} <span style="opacity:.7">(${fz.porCor ? 'pelas cores e pelo texto' : 'pelo texto'})</span></p>`);
  } } catch (e) { }
  return r;
};
