/* ============ afixos: prefixos e sufixos para a leitura contextual ============
   Ex.: "sincericídio" (sinceridade desmedida) → radical "sincer" + "-cídio" → acrescenta ao texto analisado
   "sinceridade sincero sincera" e o sentido do sufixo ("excesso morte destruicao").
   Assim a busca e a análise entendem que sincericídio vem de sinceridade. */
const AFX_PRE = { anti: 'contra oposicao', contra: 'oposicao', des: 'negacao perda', in: 'negacao', im: 'negacao', ir: 'negacao',
  auto: 'si mesmo', hiper: 'excesso', super: 'excesso', sobre: 'excesso', hipo: 'falta', sub: 'falta inferior', ultra: 'excesso alem',
  pre: 'antes', pos: 'depois', re: 'retorno repeticao', trans: 'travessia alem', inter: 'entre relacao', intra: 'interior', co: 'junto uniao', con: 'junto uniao',
  semi: 'metade', pseudo: 'falso mascara', proto: 'origem primordial', arqui: 'origem primordial', neo: 'novo renascimento', pan: 'totalidade',
  poli: 'multiplicidade', mono: 'unidade', uni: 'unidade', multi: 'multiplicidade', meta: 'alem reflexao', dis: 'dificuldade separacao',
  mal: 'mal sombra', ex: 'fora', retro: 'passado', necro: 'morte', psico: 'alma mente', teo: 'deus sagrado', andro: 'masculino', gine: 'feminino', gino: 'feminino' };
const AFX_SUF = { cidio: 'desmedida excesso morte destruicao', cida: 'morte destruicao', fobia: 'medo aversao', fobico: 'medo', filia: 'amor desejo atracao', filo: 'amor',
  mania: 'obsessao excesso compulsao', maniaco: 'obsessao', latria: 'adoracao idolatria', logia: 'estudo', grafia: 'escrita', ismo: 'excesso tendencia',
  ista: 'adepto', ite: 'excesso', ose: 'doenca estado', ice: 'qualidade', idade: 'qualidade', eza: 'qualidade', ura: 'estado', mento: 'acao processo',
  cao: 'acao processo', agem: 'acao', ancia: 'estado', encia: 'estado', vel: 'possibilidade', oso: 'excesso', osa: 'excesso', udo: 'excesso',
  inho: 'pequeno afeto', inha: 'pequeno afeto', zinho: 'pequeno afeto', issimo: 'excesso', izar: 'transformacao', ificar: 'transformacao',
  ecer: 'transformacao', fagia: 'devorar', cracia: 'poder', patia: 'sentimento sofrimento', algia: 'dor', mancia: 'adivinhacao oraculo', gonia: 'origem nascimento' };
const _AFX_SUF_K = Object.keys(AFX_SUF).sort((a, b) => b.length - a.length), _AFX_PRE_K = Object.keys(AFX_PRE).sort((a, b) => b.length - a.length);
const _AFX_FIM = ['idade', 'o', 'a', 'eza', 'ia', 'ismo', 'ar', 'cia'];
const _afxN = w => String(w || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
function decompoe(palavra) {
  let w = _afxN(palavra), pre = '', suf = '';
  for (const s of _AFX_SUF_K) if (w.endsWith(s) && w.length - s.length >= 4) { suf = s; w = w.slice(0, -s.length); break; }
  for (const p of _AFX_PRE_K) if (w.startsWith(p) && w.length - p.length >= 4) { pre = p; w = w.slice(p.length); break; }
  if (suf && w.length > 4) w = w.replace(/[ie]$/, '');   // sincer-i-cídio → sincer
  return { pre, base: w, suf, sentido: [AFX_PRE[pre], AFX_SUF[suf]].filter(Boolean).join(' ') };
}
/* palavras extras derivadas de um texto: só quando o afixo é raro e tem sentido de verdade
   (sincericídio, claustrofobia, necrofilia…), e só a família da palavra (sincericídio → sinceridade, sincero).
   Afixos comuns geravam palavras falsas ("casamento" → "casa", "interior" → "terior") que puxavam obras sem relação;
   o "sentido" do afixo (cídio = morte) também não entra: puxava quadros de morte para um texto sobre sinceridade. */
const AFX_RAROS_SUF = new Set(['cidio', 'cida', 'fobia', 'fobico', 'filia', 'mania', 'maniaco', 'latria', 'fagia', 'cracia', 'patia', 'algia', 'mancia', 'gonia']);
const AFX_RAROS_PRE = new Set(['anti', 'auto', 'hiper', 'hipo', 'ultra', 'pseudo', 'proto', 'arqui', 'neo', 'pan', 'poli', 'mono', 'multi', 'meta', 'retro', 'necro', 'psico', 'teo', 'andro', 'gine', 'gino']);
const _afxCache = new Map();
function derivaPalavras(txt) {
  const extra = new Set();
  for (const w of String(txt || '').split(/[^A-Za-zÀ-ÿ]+/)) {
    if (w.length < 7) continue;
    let d = _afxCache.get(w); if (!d) { d = decompoe(w); _afxCache.set(w, d); }
    if (!AFX_RAROS_SUF.has(d.suf) && !AFX_RAROS_PRE.has(d.pre)) continue;
    if (AFX_RAROS_SUF.has(d.suf)) { _AFX_FIM.forEach(f => extra.add(d.base + f)); extra.add(d.base); }
  }
  return [...extra];
}
/* texto + derivações, para a análise e a busca */
const comAfixos = t => { const x = derivaPalavras(t); return x.length ? t + ' ' + x.join(' ') : t; };
if (typeof module !== 'undefined') module.exports = { decompoe, derivaPalavras, comAfixos };
