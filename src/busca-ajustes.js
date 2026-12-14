/* Ateliê Psi · ajustes do motor de busca (auditoria)
   1) Afixos: só deriva palavras quando o afixo tem sentido de verdade (sincericídio, claustrofobia, necrofilia…).
      Antes, "casamento" virava "casa", "inimiga" virava "imiga…", "interior" virava "terior…" e "reprime" virava "prime…",
      e essas palavras falsas puxavam obras sem relação (ex.: casas para um texto sobre o fim do casamento).
   2) Emoção negada não entra na busca ("não sinto medo" não procura obras de medo).
   3) "Obra escolhida" só vale para a obra que a pessoa escolheu (principal ou referências), não para as que o próprio
      motor sugeriu sozinho: senão o motor dava ponto a si mesmo e quase tudo "cruzava" em mais um critério.
   4) Memória das sugestões: o mesmo texto não recalcula as 7 mil obras e os 4,6 mil trechos a cada desenho da tela. */
const AFX_RAROS_SUF = new Set(['cidio', 'cida', 'fobia', 'fobico', 'filia', 'mania', 'maniaco', 'latria', 'fagia', 'cracia', 'patia', 'algia', 'mancia', 'gonia']);
const AFX_RAROS_PRE = new Set(['anti', 'auto', 'hiper', 'hipo', 'ultra', 'pseudo', 'proto', 'arqui', 'neo', 'pan', 'poli', 'mono', 'multi', 'meta', 'retro', 'necro', 'psico', 'teo', 'andro', 'gine', 'gino']);
derivaPalavras = function (txt) {
  const extra = new Set();
  for (const w of String(txt || '').split(/[^A-Za-zÀ-ÿ]+/)) {
    if (w.length < 7) continue;
    let d = _afxCache.get(w); if (!d) { d = decompoe(w); _afxCache.set(w, d); }
    const suf = AFX_RAROS_SUF.has(d.suf), pre = AFX_RAROS_PRE.has(d.pre);
    if (!suf && !pre) continue;
    /* só a família da palavra (sincericídio → sinceridade, sincero); o "sentido" do afixo (cídio = morte) não entra na busca:
       puxava quadros de morte para um texto sobre sinceridade */
    if (suf) { _AFX_FIM.forEach(f => extra.add(d.base + f)); extra.add(d.base); }
  }
  return [...extra];
};
/* emoção que só aparece negada no texto */
function _emoSoNegada(texto, nome) {
  const e = EMOCOES.find(x => x[0] === nome); if (!e) return false;
  const oracoes = String(texto || '').split(/[.!?;:,\n]+/).map(normT); let sim = 0, nao = 0;
  for (const w of [e[0], ...e[3]]) { const ww = normT(w).trim(); if (ww.length <= 2) continue;
    for (const o of oracoes) { let i = o.indexOf(' ' + ww); while (i >= 0) { _negada(o, i) ? nao++ : sim++; i = o.indexOf(' ' + ww, i + 1); } } }
  return nao > 0 && sim === 0;
}
/* as obras que a pessoa escolheu de fato */
function obrasEscolhidas(p) {
  if (!p || typeof AMP === 'undefined') return [];
  const l = (p.ampRefs || []).map(r => AMP[r?.i ?? r]);
  if (p.obraFixa) { const k = p.obraFixa, i = +k.slice(1); l.push(k[0] === 'c' ? AMP[OBRAS_AMP[i]] : AMP[i]); }
  return l.filter(Boolean);
}
const _ctxCruzAud = ctxCruz;
ctxCruz = function (o = {}) {
  let obras = o.obras || [];
  if (obras.length && typeof P === 'function' && P()) { const ok = new Set(obrasEscolhidas(P())); obras = obras.filter(x => ok.has(x)); }
  const c = _ctxCruzAud({ ...o, obras });
  if (o.texto) c.emocoes = c.emocoes.filter(e => !_emoSoNegada(o.texto, e));
  return c;
};
/* memória curta das sugestões (mesmo post, mesmo texto, mesmas escolhas = mesmo resultado) */
const _chaveSug = (p, n) => JSON.stringify([p?.id, textoDoPost(p), p?.temas, p?.obraFixa, p?.ampRefs, p?.emocoesSel, p?.intencao, n, typeof TL !== 'undefined' && !!TL, typeof AMP !== 'undefined' && AMP.length]);
function _memo(fn) { const m = new Map(); return function (p, n) { const k = _chaveSug(p, n); if (m.has(k)) return m.get(k); const r = fn.call(this, p, n); m.set(k, r); if (m.size > 30) m.delete(m.keys().next().value); return r; }; }
/* obra que não cruza em nada (0 critérios) não aparece como sugestão */
const _obAud = obrasAmpDoTexto;
obrasAmpDoTexto = _memo(function (p, n) { return _obAud(p, n).filter(x => x.c?.n > 0); });
/* trechos: a "obra do post" também só conta a obra escolhida de fato */
if (typeof trechosDoTexto === 'function') { const _trAud = trechosDoTexto;
  trechosDoTexto = _memo(function (p, n) { if (!p) return _trAud(p, n); const k = p.obraFixa;
    return _trAud({ ...p, obras: k && k[0] === 'c' ? [+k.slice(1)] : [], ampRefs: [...(p.ampRefs || []), ...(k && k[0] === 'a' ? [+k.slice(1)] : [])] }, n); }); }
