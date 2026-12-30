/* Ateliê Psi · as obras do acervo num post são guardadas pela posição na lista ('a345'). Se o acervo ganha ou perde obras numa versão nova,
   a posição muda. Por isso cada post guarda também o código de cada uma (p.ampQ = { 345: 'Q…' }) e, ao abrir, as posições são refeitas por ele.
   Posts antigos, sem o código: conferidos pelo título e artista que já ficavam em p.obrasExt; sem certeza, nada muda. */
const posNum = r => r?.i ?? r;
const posUsadas = p => { const l = new Set((p.ampRefs || []).map(posNum)), k = v => { if (typeof v === 'string' && /^a\d+$/.test(v)) l.add(+v.slice(1)); };
  k(p.obraFixa); k(p.daObra); for (const s of [...(p.slides || []), p.story, p.reels]) k(s?.obraI); (p.cur?.tira?.amp || []).forEach(i => l.add(i)); return [...l]; };
function carimbaPosicoes() {
  if (typeof AMP === 'undefined' || ampEstado !== 'ok' || !conferePosicoes.feito) return;
  for (const p of S.posts || []) { const l = posUsadas(p); if (!l.length) { delete p.ampQ; continue; } p.ampQ = Object.fromEntries(l.filter(i => AMP[i]?.q).map(i => [i, AMP[i].q])); }
}
/* de → para, de um post; vazio se está tudo no lugar */
function posTrocas(p, onde) {
  const m = {}, us = posUsadas(p), semQ = [];
  for (const i of us) { const q = p.ampQ?.[i]; if (!q) { semQ.push(i); continue; } if (AMP[i]?.q !== q && onde.q.has(q)) m[i] = onde.q.get(q); }
  if (!p.ampQ && semQ.length) { const ch = o => (o.t || o.titulo) + '|' + o.artista, ext = (p.obrasExt || []).map(ch), refs = (p.ampRefs || []).map(posNum), soltas = refs.filter(i => !AMP[i] || !ext.includes(ch(AMP[i]))), sobra = ext.filter(e => !refs.some(i => AMP[i] && ch(AMP[i]) === e));
    if (soltas.length && soltas.length === sobra.length && sobra.every(e => onde.t.get(e) >= 0)) soltas.forEach((i, n) => { m[i] = onde.t.get(sobra[n]); }); }
  return m;
}
async function conferePosicoes() {
  if (!estadoLido || ampEstado !== 'ok') return setTimeout(conferePosicoes, 300);
  const onde = { q: new Map(AMP.map((o, i) => [o.q, i])), t: new Map() }; AMP.forEach((o, i) => { const k = o.t + '|' + o.artista; onde.t.set(k, onde.t.has(k) ? -1 : i); });
  let mudou = 0;
  for (const p of S.posts || []) { const m = posTrocas(p, onde); if (!Object.keys(m).length) continue; mudou++;
    /* as imagens já baixadas acompanham: lê todas antes de gravar, pois as posições podem se cruzar */
    const im = []; for (const [de, para] of Object.entries(m)) { const v = await kvGet(`img:${p.id}:obraa${de}`); im.push([`img:${p.id}:obraa${para}`, v || '']); }
    const n = i => m[i] ?? i, k = v => typeof v === 'string' && /^a\d+$/.test(v) ? 'a' + n(+v.slice(1)) : v;
    if (p.ampRefs) p.ampRefs = [...new Set(p.ampRefs.map(r => n(posNum(r))))]; for (const f of ['obraFixa', 'daObra']) if (p[f]) p[f] = k(p[f]);
    for (const s of [...(p.slides || []), p.story, p.reels]) if (s && s.obraI != null) s.obraI = k(s.obraI); if (p.cur?.tira?.amp) p.cur.tira.amp = p.cur.tira.amp.map(n);
    if (im.length) { await kvLote(im); im.forEach(x => IMG.delete(x[0])); } }
  conferePosicoes.feito = true; carimbaPosicoes(); if (mudou) { save(); render(); }
}
