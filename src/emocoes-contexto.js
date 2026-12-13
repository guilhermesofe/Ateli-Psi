/* Emoções do post com um pouco de contexto: a palavra não conta quando vem negada
   ("não sinto raiva", "já não tenho medo", "nunca mais senti culpa", "sem raiva").
   Também lê a emoção dos trechos dos livros quando o banco de emoções por trecho estiver carregado. */
const _NEG = ['nao', 'nunca', 'jamais', 'sem', 'nem', 'nenhum', 'nenhuma', 'deixei de', 'deixou de', 'parei de', 'parou de', 'ja nao', 'nunca mais', 'longe de', 'livre de', 'livre da', 'livre do', 'perdi o', 'perdi a', 'acabou o', 'acabou a', 'passou o', 'passou a'];
function _negada(oracao, pos) {
  let ws = oracao.slice(Math.max(0, pos - 40), pos).trim().split(' ');
  const k = Math.max(ws.lastIndexOf('e'), ws.lastIndexOf('mas'), ws.lastIndexOf('porem'));
  if (k >= 0) ws = ws.slice(k + 1);
  const antes = ws.slice(-3).join(' ');
  return _NEG.some(n => (' ' + antes + ' ').includes(' ' + n + ' '));
}
emocoesDoPost = function (p, n = 3) {
  if (p.emocoesSel?.length) return p.emocoesSel.map(x => EMOCOES.find(e => e[0] === x)).filter(Boolean);
  const tx = textoDoPost(p), tm = p.temas || [], quer = p.intencao?.emo;
  const oracoes = String(tx || '').split(/[.!?;:,\n]+/).map(normT);
  const negFam = new Set(), pontos = new Map();
  for (const e of EMOCOES) { let s = 0, neg = 0;
    for (const w of e[3]) { const ww = normT(w).trim(); if (ww.length <= 2) continue;
      for (const o of oracoes) { let i = o.indexOf(' ' + ww);
        while (i >= 0) { if (_negada(o, i)) { s -= 1; neg++; } else s += 2; i = o.indexOf(' ' + ww, i + 1); } } }
    if (neg && s <= 0) e[2].split(' ').concat(e[1]).forEach(k => negFam.add(k));
    pontos.set(e, s); }
  /* só entra emoção com prova no texto (palavra dela, não negada) ou pedida na intenção; o tema apenas desempata */
  return EMOCOES.map(e => { let s = pontos.get(e); const prova = s > 0 || quer === e[0];
    e[2].split(' ').forEach(k => { const j = tm.indexOf(k); if (j >= 0 && !negFam.has(k)) s += .5 - j * .1; });
    if (quer === e[0]) s += 10; return [e, prova ? s : 0]; }).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
};
