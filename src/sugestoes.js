/* Ateliê Psi · Sugestões que tocam no ponto
   1. Texto curto (uma palavra, um tema): o motor amplia a busca com o tema, o conceito, a emoção,
      o símbolo, o mito e a situação que a palavra nomeia. Antes, abaixo de 8 letras, não vinha nada.
   2. Foco: cada sugestão é pontuada pelas palavras que ele escreveu (as que mais se repetem pesam mais),
      pelos temas e emoções do post e pela obra escolhida; o que não toca em nada sai da lista.
   3. Em cada lâmina (Arte e Montagem): "Sugestões" abre uma janela por cima, com frases da própria legenda,
      frases, trechos e perguntas; dá para buscar por palavra, tema ou frase. */
const _PARADA = new Set(('a o e as os um uma uns umas de da do das dos em na no nas nos por para pra com sem que se nao ja mais muito muita '
  + 'como quando onde ainda isso isto essa esse esta este aquilo aquela aquele ela ele elas eles voce voces nos seu sua seus suas meu minha '
  + 'mas ou tambem so ate entre sobre depois antes sempre nunca cada todo toda todos todas outro outra outros outras mesmo mesma ser estar '
  + 'ter foi era sao esta estao tem pode podem fazer faz vez vezes coisa coisas algo alguem ninguem nada tudo aqui ali la entao porque pois '
  + 'qual quais quem seja sendo sido havia haver hoje agora assim apenas tao tanto quanto dela dele deles delas num numa pelo pela pelos pelas').split(' '));
const _raiz = w => w.length > 6 ? w.slice(0, w.length - 2) : w;
function palavrasFoco(txt) {
  const m = new Map(); normT(txt || '').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !_PARADA.has(w)).forEach(w => { const r = _raiz(w); m.set(r, (m.get(r) || 0) + 1); });
  return m;
}
/* o que uma palavra ou um tema curto nomeia */
function ampliaCurto(q) {
  const n = ' ' + normT(q).replace(/[^a-z0-9 ]+/g, ' ').trim() + ' ', ws = n.trim().split(/\s+/).filter(w => w.length >= 3 && !_PARADA.has(w));
  const bate = nome => { const x = normT(nome || '').trim(); return x && ws.some(w => x.split(/[^a-z0-9]+/).some(y => y.length >= 3 && (y.startsWith(_raiz(w)) || w.startsWith(_raiz(y))))); };
  const parts = [q], tem = [];
  const tx = typeof expandeBusca === 'function' ? expandeBusca(q).temas : [];
  Object.entries(TEMAS).forEach(([k, t]) => { if (tx.includes(k) || bate(t.n) || bate(k)) { tem.push(k); parts.push(t.n); } });
  (typeof JUNG_CONCEITOS !== 'undefined' ? JUNG_CONCEITOS : []).filter(c => bate(c[0].replace(/\s*\(.*\)/, ''))).slice(0, 3).forEach(c => { parts.push(`${c[0]}: ${c[2]}`); c[1].split(' ').forEach(k => TEMAS[k] && !tem.includes(k) && tem.push(k)); });
  (typeof EMOCOES !== 'undefined' ? EMOCOES : []).filter(e => bate(e[0])).slice(0, 2).forEach(e => parts.push(e[0] + ': ' + (e[3] || []).slice(0, 6).join(', ')));
  (typeof SIMBOLOS !== 'undefined' ? SIMBOLOS : []).filter(s => bate(s[1])).slice(0, 2).forEach(s => { parts.push(s[1]); String(s[2] || '').split(' ').forEach(k => TEMAS[k] && !tem.includes(k) && tem.push(k)); });
  if (typeof BANCO !== 'undefined' && BANCO) {
    BANCO.mit.filter(m => bate(m.t) || (m.w || []).some(bate)).slice(0, 2).forEach(m => parts.push(`${m.t}. ${m.sint}`));
    BANCO.sit.filter(s => bate(s.n) || s.ex.some(x => bate(x))).slice(0, 2).forEach(s => parts.push(s.n + '. ' + s.ex.slice(0, 4).join(', ')));
  }
  return { texto: [...new Set(parts)].join('. '), temas: tem.slice(0, 4) };
}
const _curto = t => normT(t || '').trim().split(/\s+/).filter(Boolean).length <= 5;
/* um "post de consulta": lê do post, mas com outro texto (não grava nada no post) */
function postConsulta(p, q) {
  const o = Object.create(p), a = ampliaCurto(q);
  o.texto = a.texto; o.legenda = ''; o.edLams = undefined; o._foco = q;
  o.cur = { ...(p.cur || {}), _q: q }; /* entra na chave do memo (memo.js): a consulta não reaproveita o resultado do post */
  if (a.temas.length) o.temas = a.temas;
  o.intencao = { ...(p.intencao || {}), desc: '', pens: '' };
  return o;
}
const _edMotorFoco = edMotor;
edMotor = async function (p, ...r) {
  if (!p) return _edMotorFoco.call(this, p, ...r);
  const I = intDe(p), base = [I.desc, I.pens, p.texto].filter(Boolean).join('. ').trim();
  let D, foco = p._foco || base;
  if (!p._foco && base.length >= 2 && _curto(base)) { /* uma palavra ou um tema: amplia, sem mexer no post */
    const q = postConsulta(p, base); q._foco = base; D = await _edMotorFoco.call(this, q, ...r);
    if (D) ED_SUG.chave = [base, I.tom, p.fecho, p.formato, (typeof LIVROS !== 'undefined' && LIVROS) ? LIVROS.length : 0].join('|');
  } else D = await _edMotorFoco.call(this, p, ...r);
  if (!D || D._foco === foco) return D;
  focaSugestoes(D, p, foco); D._foco = foco; return D;
};
/* pontua e limpa: o que não toca no que foi escrito sai */
/* só o que tem fonte: citação literal de livro, carta ou dicionário, com autor e obra */
const COM_FONTE = new Set(['livro', 'cit', 'tl']);
const temFonte = o => COM_FONTE.has(o?.k) && !!(o.ref || '').trim() && !/^(Banco|Mito|Fase|Desenvolvimento|Fechamento|Convite|Do cotidiano|Para aprofundar|Jung ·|Texto do Ateliê)/.test(o.ref || '');
function focaSugestoes(D, p, foco) {
  for (const tipo of ['frases', 'trechos', 'leg']) D[tipo] = (D[tipo] || []).filter(temFonte);
  const pal = palavrasFoco(foco), curto = _curto(foco), a = curto ? ampliaCurto(foco) : null;
  if (curto) palavrasFoco(a.texto.split('. ').slice(1, 4).join(' ')).forEach((v, k) => !pal.has(k) && pal.set(k, .5));
  /* o que ele escolheu na curadoria do Escrever também puxa as sugestões */
  const C = p.cur || {}, nomeS = k => (SIMBOLOS.find(x => x[0] === k) || [])[1] || k;
  if (!p._foco) [...(C.add?.simb || []).map(nomeS), ...(C.add?.conc || [])].forEach(n => palavrasFoco(n).forEach((v, k) => pal.set(k, Math.max(pal.get(k) || 0, 1.5))));
  const temas = [...new Set([...(p.temas || []), ...(a?.temas || []), ...(D.temas || [])])].slice(0, 6);
  const tTer = temas.flatMap((k, j) => (typeof termosDoTema === 'function' ? termosDoTema(k) : TEMAS[k]?.kw || []).filter(w => w.length >= 4).map(w => [w, j < 2 ? .8 : .4]));
  const emo = (typeof emocoesDoPost === 'function' && !p._foco ? emocoesDoPost(p) : []).flatMap(e => [e[0], ...(e[3] || []).slice(0, 4)]).map(w => normT(w).trim()).filter(w => w.length >= 4);
  const ob = (typeof obrasDoPost === 'function' ? obrasDoPost(p) : []).flatMap(o => [o.t, o.r].filter(Boolean)).join(' ');
  const obW = [...palavrasFoco(ob).keys()].filter(w => w.length >= 5).slice(0, 12);
  /* o tema principal (o primeiro que o texto nomeia) também conta como "tocar no ponto" */
  const t0 = (a?.temas || p.temas || [])[0], t0Ter = t0 ? (typeof termosDoTema === 'function' ? termosDoTema(t0) : TEMAS[t0]?.kw || []).filter(w => w.length >= 3) : [];
  const _ha = (t, w) => w.length <= 4 ? (t.includes(' ' + w + ' ') || t.includes(' ' + w + 's ')) : t.includes(' ' + w);
  const forte = o => { const t = ' ' + normT(o.f).replace(/[^a-z0-9 ]+/g, ' ') + ' '; let n = 0;
    pal.forEach((v, w) => { if (v >= 1 && _ha(t, w)) n += Math.min(v, 3); }); t0Ter.forEach(w => { if (_ha(t, w)) n += .5; }); return n; };
  /* busca direta em todo o acervo com fonte (citações, trechos dos livros, citações do banco) pelo que foi escrito */
  const corpus = [...(typeof todasCitacoes === 'function' ? todasCitacoes() : []).map(c => ({ f: c[0], ref: c.tl ? c.tl.f : refCit(c), k: c.tl ? 'tl' : 'cit', _c: c })),
    ...(typeof BANCO !== 'undefined' && BANCO?.cit ? BANCO.cit.map(c => ({ f: c[0], ref: `${c[1]}, ${c[2]}${c[3] ? ', ' + c[3] : ''}`, k: 'cit', _c: c })) : [])];
  corpus.forEach(o => { o._c._nt ??= ' ' + normT(o.f).replace(/[^a-z0-9 ]+/g, ' ') + ' '; });
  /* peso de cada palavra = quanto ela se repete no texto × quão rara ela é no acervo (palavra comum quase não conta);
     num texto longo, só as 15 palavras mais características entram */
  const N = corpus.length || 1, idf = new Map();
  pal.forEach((v, w) => { if (v < 1) return; let df = 0; for (const o of corpus) if (_ha(o._c._nt, w)) df++; idf.set(w, Math.log((N + 1) / (df + 1))); });
  const chave = [...idf].map(([w, i]) => [w, Math.min(pal.get(w), 3) * i]).filter(([, x]) => x > .8).sort((a, b) => b[1] - a[1]).slice(0, 15);
  const achados = corpus.map(o => { const c = o._c;
      let n = 0; chave.forEach(([w, x]) => { if (_ha(c._nt, w)) n += x; }); t0Ter.forEach(w => { if (_ha(c._nt, w)) n += .5; });
      const np = _np(o.f); return { o, n: n / (np > 40 ? Math.sqrt(np / 40) : 1), np }; })
    .filter(x => x.n >= 2 && x.np >= 5).sort((a, b) => b.n - a.n).slice(0, 40);
  const _k = f => normT(f).replace(/[^a-z0-9]+/g, '').slice(0, 50);
  ['frases', 'trechos', 'leg'].forEach(t => { const v = new Set(); D[t] = (D[t] || []).filter(o => { const k = _k(o.f); if (v.has(k)) return false; v.add(k); return true; }); });
  const ja = new Set(['frases', 'trechos', 'leg'].flatMap(t => (D[t] || []).map(o => _k(o.f))));
  /* texto longo: a busca literal traz ruído (cansaço ~ cansativo); ali valem os cruzamentos por tema, conceito e emoção */
  if (_np(foco) <= 30) achados.forEach(({ o, np }) => { const k = _k(o.f); if (ja.has(k)) return; ja.add(k); (np <= 30 ? D.frases ||= [] : D.trechos ||= []).push({ f: np > 30 ? `“${o.f}”` : o.f, ref: o.ref, k: o.k }); });
  const curado = o => /^(Banco|Mito|Fase|Desenvolvimento ·|Texto do Ateliê|Fechamento|Convite)/.test(o.ref || '') || ['ban', 'mito', 'fase', 'fim', 'cta'].includes(o.k);
  const nota = o => {
    const t = ' ' + normT(o.f + ' ' + (o.ref || '')).replace(/[^a-z0-9 ]+/g, ' ') + ' ';
    let s = forte(o) * 1.5; chave.forEach(([w, x]) => { if (_ha(t, w)) s += 1.5 * x; });
    tTer.forEach(([w, v]) => { if (t.includes(' ' + w)) s += v; });
    emo.forEach(w => { if (t.includes(' ' + w)) s += 1.2; });
    obW.forEach(w => { if (t.includes(' ' + w)) s += 1; });
    if (/^(Banco|Mito|Fase|Desenvolvimento ·|Texto do Ateliê|Fechamento|Convite)/.test(o.ref || '') || ['ban', 'mito', 'fase', 'fim', 'cta'].includes(o.k)) s += 2.5; /* curadoria do banco: já foi escolhida pela situação do texto */
    if (o.c?.n) s += o.c.n * .6;
    return s;
  };
  for (const tipo of ['frases', 'trechos', 'leg']) {
    const l = (D[tipo] || []).map((o, i) => ({ o, s: nota(o), i }));
    const top = Math.max(0, ...l.map(x => x.s)), corte = Math.max(1, top * .22);
    const fixos = tipo === 'leg' ? l.filter(x => ['fim', 'cta'].includes(x.o.k)) : [];
    /* se há o que toque no ponto (a palavra dele ou o tema principal), o que não toca sai */
    const tocam = l.filter(x => !fixos.includes(x) && (forte(x.o) >= 1 || curado(x.o)));
    const base = tocam.length >= 3 ? tocam : l.filter(x => !fixos.includes(x));
    let bons = base.filter(x => x.s >= corte).sort((a, b) => b.s - a.s || a.i - b.i);
    if (bons.length < 4) bons = [...bons, ...base.filter(x => !bons.includes(x) && x.s > 0).sort((a, b) => b.s - a.s)].slice(0, Math.max(bons.length, 4));
    D[tipo] = [...bons, ...fixos].map(x => (x.o._s = Math.round(x.s * 10) / 10, x.o));
  }
  /* deixa claro de onde vem: o que não é citação de livro é texto escrito para o Ateliê (sem autor) */
  const rot = { 'Banco · ': 'Texto do Ateliê (sem fonte) · ', 'Mito · ': 'Texto do Ateliê sobre o mito · ', 'Fase · ': 'Texto do Ateliê sobre a fase · ', 'Desenvolvimento · ': 'Texto do Ateliê (legenda) · ' };
  for (const tipo of ['frases', 'trechos', 'leg']) (D[tipo] || []).forEach(o => { for (const [a, b] of Object.entries(rot)) if ((o.ref || '').startsWith(a)) { o.ref = b + o.ref.slice(a.length); break; } if (o.ref === 'Desenvolvimento') o.ref = 'Texto do Ateliê (legenda)'; });
}

/* ===== janela de sugestões para o texto de uma lâmina ===== */
let LM = null;
const _frasesDaLegenda = p => (p.legenda || '').replace(/\n*Referências:[\s\S]*$/, '').replace(/#[^\s#]+/g, '').split(/\n+/).flatMap(par => par.match(/[^.!?…]+[.!?…]+["”»)]?|[^.!?…]+$/g) || [])
  .map(s => s.replace(/\s+/g, ' ').trim()).filter(s => s.split(' ').length >= 3 && s.split(' ').length <= 40);
const _np = t => (t || '').trim().split(/\s+/).filter(Boolean).length;
function lmCartoes() {
  const p = P(), D = LM.D || {}, q0 = LM.q.trim(), q = q0 && typeof entendeEscrita === 'function' && !/[.!?;\n]/.test(q0) ? entendeEscrita(q0).q : q0;
  const leg = q ? [] : _frasesDaLegenda(p).map(f => ({ f, ref: 'Da sua legenda', k: 'sua' }));
  const usadas = q ? [] : (p.sugUsadas || []).filter(temFonte).slice().reverse();
  const grupos = { usadas, sua: leg, frases: [], trechos: (typeof soTrechos === 'function' ? soTrechos(D).trechos : (D.trechos || [])).map(o => ({ ...o, f: o.f.replace(/^["“]|["”]$/g, '') })), perg: (D.leg || []).filter(o => o.k === 'fim' && !/^Nota/.test(o.f)) };
  /* texto de lâmina: curto. De um trecho longo, fica só a frase que mais toca no ponto (até ~25 palavras) */
  const foco = palavrasFoco(q || [p.legenda, p.texto].filter(Boolean).join(' ')), t0 = q ? ampliaCurto(q).temas[0] : (p.temas || [])[0];
  const t0Ter = t0 && typeof termosDoTema === 'function' ? termosDoTema(t0).filter(w => w.length >= 4) : [];
  const pts = f => { const t = ' ' + normT(f).replace(/[^a-z0-9 ]+/g, ' ') + ' '; let n = 0; foco.forEach((v, w) => { if (t.includes(' ' + w)) n += q ? 3 : Math.min(v, 2); }); t0Ter.forEach(w => { if (t.includes(' ' + w)) n += .6; }); return n; };
  const curta = f => { f = String(f).replace(/^["“]|["”]$/g, '').replace(/\s+/g, ' ').trim(); if (_np(f) <= 25) return f;
    /* "[...]", "(...)" e abreviações (p., cf., i. e.) não terminam frase: protege antes de cortar e devolve depois (citação literal) */
    const g = f.replace(/\[\.\.\.\]|\[…\]|\(\.\.\.\)|\b(p|pp|cf|ed|vol|cap|i\. e|e\. g|séc|Sr|Dr|S)\./g, m => m.replace(/\./g, '\u0001'));
    const fr = (g.match(/[^.!?;]+[.!?;]+["”»)]?/g) || [g]).map(x => x.trim().replace(/;$/, '.').replace(/\u0001/g, '.')).filter(x => _np(x) >= 5 && _np(x) <= 28 && !/^[\]\)]/.test(x));
    const ini = fr.filter(x => /^[\p{Lu}“"«\[]/u.test(x) && !/^\[\.\.\.\]\s*\p{Ll}/u.test(x)); /* frase começada no meio (depois de ponto e vírgula) só quando não há outra */
    return (ini.length ? ini : fr).sort((a, b) => pts(b) - pts(a) || _np(a) - _np(b))[0] || ''; };
  const vistos = new Set();
  LM.itens = Object.entries(grupos).flatMap(([g, a]) => a.map(o => { const f = g === 'sua' ? o.f : curta(o.f); return { ...o, f, g, longo: o.f, _p: pts(f) + (/^(Banco|Mito|Fase|Texto do Ateliê)/.test(o.ref || '') ? 1.5 : 0) + (q && o.bib || 0) }; }))
    .filter(o => { const k = normT(o.f).slice(0, 50); if (!o.f || vistos.has(k)) return false; vistos.add(k); return true; });
  /* busca assertiva: só o que toca na palavra buscada (ou no tema dela), do mais forte ao mais fraco, no máximo 14 */
  if (q) { const ok = LM.itens.filter(o => o._p >= 1); LM.itens = (ok.length >= 3 ? ok : LM.itens).sort((a, b) => b._p - a._p).slice(0, 14); }
  else { const lim = { frases: 8, trechos: 6, perg: 4 }; const c = {}; LM.itens = LM.itens.filter(o => !lim[o.g] || (c[o.g] = (c[o.g] || 0) + 1) <= lim[o.g]); }
  const nomes = { usadas: 'Escolhidas na Legenda', sua: 'Da sua legenda', frases: 'Trechos', trechos: 'Trechos', perg: 'Perguntas' };
  if (LM.fil && !LM.itens.some(x => x.g === LM.fil)) LM.fil = '';
  const vis = LM.itens.map((o, i) => [o, i]).filter(([o]) => !LM.fil || o.g === LM.fil);
  return `${lmContexto(p)}<div class="seg lmfil">${['', ...Object.keys(nomes)].map(g => { const n = g ? LM.itens.filter(x => x.g === g).length : LM.itens.length; return n ? `<button class="mini${LM.fil === g ? ' on' : ''}" data-lmfil="${g}">${g ? nomes[g] : 'Todas'} (${n})</button>` : ''; }).join('')}</div>
    <div class="lmlista">${vis.length ? vis.map(([o, i]) => `<div class="lmcard"><span class="edtipo">${nomes[o.g]}${_np(o.f) > 30 ? ' · longo para lâmina' : ''}</span><p${o.longo !== o.f ? ` title="${esc(o.longo)}"` : ''}>${esc(o.f)}</p><span class="peq mut">${esc(o.ref || '')} · ${_np(o.f)} palavras</span>
      <div class="linha" style="gap:6px"><button class="mini pri" data-lmusa="${i}" title="Substitui o texto desta lâmina">Usar</button><button class="mini sec" data-lmmais="${i}" title="Junta ao fim do texto desta lâmina">Acrescentar</button></div></div>`).join('')
      : `<p class="peq mut">${LM.carregando ? 'Procurando…' : 'Nada encontrado. Tente outra palavra.'}</p>`}</div>`;
}
/* o que ele escolheu no Escrever: as sugestões partem disso, e cada item vira uma busca com um clique */
function lmContexto(p) {
  const C = p.cur || {}, tira = C.tira || {}, ch = [];
  const esc1 = p.emocoesSel?.length ? p.emocoesSel : null, addS = (C.add?.simb || []);
  /* o que ele escolheu à mão vem primeiro, com ★; o resto é o que o programa leu no texto */
  (esc1 || (typeof emocoesDoPost === 'function' ? emocoesDoPost(p).map(e => e[0]) : [])).slice(0, 3).forEach(e => ch.push([esc1 ? 'Emoção escolhida por você' : 'Emoção lida no texto', e, !!esc1]));
  addS.forEach(k => { const x = SIMBOLOS.find(y => y[0] === k); if (x) ch.push(['Símbolo escolhido por você', x[1], true]); });
  try { const L = leituraTexto(p); Object.entries(L.simbT || {}).sort((a, b) => b[1] - a[1]).map(([k]) => k).filter(k => !(tira.simb || []).includes(k) && !addS.includes(k)).slice(0, 4)
    .forEach(k => { const x = SIMBOLOS.find(y => y[0] === k); if (x) ch.push(['Símbolo lido no texto', x[1]]); }); } catch (e) { }
  (C.add?.conc || []).slice(0, 3).forEach(c => ch.push(['Conceito escolhido por você', c, true]));
  (p.temas || []).slice(0, 2).forEach(k => TEMAS[k] && ch.push(['Tema', TEMAS[k].n]));
  const ob = typeof obrasDoPost === 'function' ? obrasDoPost(p)[0] : null; if (ob?.t) ch.push(['Obra escolhida por você', ob.t, true]);
  ch.sort((x, y) => !!y[2] - !!x[2]);
  if (!ch.length) return '';
  return `<div class="lmctx"><span class="peq mut">${LM.q.trim() ? 'Buscando por “' + esc(LM.q.trim().slice(0, 50)) + (LM.q.trim().length > 50 ? '…' : '') + '”. ' : (ch.some(c => c[2]) ? 'Pelo que você escolheu (★) e pelo que o programa leu na legenda. ' : 'Pelo que o programa leu no seu texto. ')}Clique para buscar só por um deles:</span>
    <div class="linha" style="gap:4px;margin-top:4px">${LM.q.trim() ? '<button class="chip x" data-lmq="">↺ O post inteiro</button>' : ''}${ch.map(([t, v, eu]) => `<button class="chip x${normT(LM.q) === normT(v) ? ' on' : ''}" data-lmq="${esc(v)}" title="${t}">${eu ? '★ ' : ''}${esc(v)}</button>`).join('')}</div></div>`;
}
function lmPinta() { const b = document.querySelector('.lmodal .lmcorpo'); if (b) b.innerHTML = lmCartoes(); }
async function lmBusca() {
  const p = P(); if (!p || !LM) return; const q = LM.q.trim(); LM.carregando = true; lmPinta();
  const D = q ? await edMotor(postConsulta(p, typeof entendeEscrita === 'function' && !/[.!?;\n]/.test(q) ? entendeEscrita(q).q : q)) : await edMotor(p);
  if (!LM || LM.q.trim() !== q) return; LM.D = D; LM.carregando = false; lmPinta();
}
function abreLamSug(i, campo) {
  const p = P(); if (!p) return; document.querySelector('.lmodal')?.remove();
  LM = { i, campo, q: '', fil: '', D: ED_SUG.dados && ED_SUG.dados._foco ? ED_SUG.dados : null };
  const unico = p.formato === 'unico', tit = unico ? 'Texto da imagem' : `Texto da Lâmina ${i + 1}${i === 0 ? ' (capa)' : ''}`;
  const m = document.createElement('div'); m.className = 'lmodal';
  m.innerHTML = `<div class="lmcaixa" role="dialog" aria-label="${esc(tit)}"><div class="lmtopo"><b>${esc(tit)}</b><button class="mini sec" data-lmfecha title="Fechar">✕</button></div>
    <textarea class="lmatual" rows="2" placeholder="Escreva o texto da lâmina, ou só uma palavra ou um tema para buscar">${esc(campo.value)}</textarea>
    <p class="peq mut" style="margin:2px 0 8px">O que você escreve aqui já vai para a lâmina e guia as sugestões abaixo.</p>
    <div class="lmcorpo"></div><p class="peq mut" style="margin:8px 0 0">Lâmina lê melhor com até 25 palavras. “Usar” troca o texto; “Acrescentar” junta ao fim.</p></div>`;
  document.body.appendChild(m); lmPinta(); if (!LM.D) lmBusca();
  setTimeout(() => { const t = m.querySelector('.lmatual'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } }, 50);
}
const lmAplica = v => { const c = LM?.campo; if (!c) return; const alvo = document.body.contains(c) ? c : null; const t = document.querySelector('.lmodal .lmatual'); if (t) t.value = v;
  if (alvo) { alvo.value = v; alvo.dispatchEvent(new Event('input', { bubbles: true })); alvo.dispatchEvent(new Event('change', { bubbles: true })); } };
let lmT = 0;
document.addEventListener('input', e => {
  if (e.target.matches?.('.lmodal .lmatual')) { lmAplica(e.target.value); LM.q = e.target.value; clearTimeout(lmT); lmT = setTimeout(lmBusca, 650); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && LM) { document.querySelector('.lmodal')?.remove(); LM = null; } });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lamsug]');
  if (b) { e.preventDefault(); const c = b.dataset.lamsug === 'm' ? document.getElementById('mtxt') : document.querySelector(`textarea[data-sl="${b.dataset.lamsug}"][data-f="texto"]`); if (c) abreLamSug(b.dataset.lamsug === 'm' ? (typeof mSlot !== 'undefined' ? +mSlot || 0 : 0) : +b.dataset.lamsug, c); return; }
  if (!LM) return;
  if (e.target.closest('[data-lmfecha]') || e.target.classList.contains('lmodal')) { document.querySelector('.lmodal')?.remove(); LM = null; return; }
  const f = e.target.closest('[data-lmfil]'); if (f) { LM.fil = f.dataset.lmfil; return lmPinta(); }
  const qb = e.target.closest('[data-lmq]'); if (qb) { LM.q = qb.dataset.lmq; LM.fil = ''; return lmBusca(); }
  const u = e.target.closest('[data-lmusa],[data-lmmais]'); if (!u) return; const o = LM.itens[+(u.dataset.lmusa ?? u.dataset.lmmais)]; if (!o) return;
  const atual = (document.querySelector('.lmodal .lmatual')?.value || '').trim();
  lmAplica(u.dataset.lmusa != null ? o.f : (atual ? atual + ' ' + o.f : o.f));
  if (o.k === 'livro' || o.k === 'cit' || o.k === 'tl') { const p = P(); p.fontesEd = [...new Set([...(p.fontesEd || []), o.ref])];
    const autor = String(o.ref).split(/\s+—\s+|,\s*/)[0].trim(), s = LM.campo.id === 'mtxt' ? (typeof slotInfo === 'function' ? slotInfo(p, mSlot) : null) : p.slides?.[LM.i];
    if (s && autor && (u.dataset.lmusa != null || !s.autor)) { s.autor = autor; const ai = document.querySelector(`[data-sl="${LM.i}"][data-f="autor"]`); if (ai) ai.value = autor; }
    save(); if (LM.campo.id === 'mtxt' && typeof redesenhar === 'function') redesenhar(); }
  u.textContent = '✓'; setTimeout(() => { if (document.body.contains(u)) u.textContent = u.dataset.lmusa != null ? 'Usar' : 'Acrescentar'; }, 1200);
  toast(`Texto ${u.dataset.lmusa != null ? 'trocado' : 'acrescentado'} na ${LM.campo.id === 'mtxt' ? 'lâmina' : (P().formato === 'unico' ? 'imagem' : 'Lâmina ' + (LM.i + 1))}`);
});
/* o botão ao lado de cada "Texto da lâmina" (Arte) e do "Texto" (Montagem) */
function poeBotoesLam() {
  document.querySelectorAll('textarea[data-sl][data-f="texto"]').forEach(t => { const l = t.previousElementSibling;
    if (l && l.tagName === 'LABEL' && !l.querySelector('[data-lamsug]')) l.insertAdjacentHTML('beforeend', ` <button class="mini sec lmbot" data-lamsug="${t.dataset.sl}" title="Abrir sugestões de texto para esta lâmina">✦ Sugestões</button>`); });
  const m = document.querySelector('label[for="mtxt"]'); if (m && !m.querySelector('[data-lamsug]')) m.insertAdjacentHTML('beforeend', ' <button class="mini sec lmbot" data-lamsug="m" title="Abrir sugestões de texto para esta lâmina">✦ Sugestões</button>');
}
const _renderLm = render;
render = function (...a) { const r = _renderLm.apply(this, a); Promise.resolve(r).then(() => setTimeout(poeBotoesLam, 0)); return r; };
new MutationObserver(() => { if (document.querySelector('textarea[data-sl][data-f="texto"], #mtxt')) poeBotoesLam(); }).observe(document.documentElement, { childList: true, subtree: true });

/* guarda o que ele escolheu nas sugestões do Escrever (para a janela da lâmina) */
window.addEventListener('click', e => {
  const b = e.target.closest('[data-edins][data-lam], [data-edins][data-dest="leg"], [data-edins][data-dest="gem"]'); if (!b || b.closest('.edmenu') && !b.dataset.lam) return;
  const [tipo, i] = b.dataset.edins.split(':'), o = ED_SUG.dados?.[tipo]?.[+i], p = P(); if (!o || !p || p.trancado) return;
  p.sugUsadas = [...(p.sugUsadas || []).filter(x => x.f !== o.f), { f: o.f, ref: o.ref, k: o.k }].slice(-30);
}, true);
