/* Ateliê Psi · Curadoria do post: sempre aberta e editável (tirar ✕, acrescentar +), sem repetições.
   O que ele tira ou acrescenta entra no cruzamento: símbolos e conceitos mudam as obras e os trechos sugeridos. */
const curDe = p => { p.cur ||= {}; p.cur.tira ||= { simb: [], conc: [], obra: [], amp: [] }; p.cur.add ||= { simb: [], conc: [] }; return p.cur; };
const _xb = (k, v) => `<button class="mini sec curx" data-curtira="${k}" data-v="${esc(String(v))}" title="Tirar da curadoria">✕</button>`;
const _par = (btn, k, v) => `<span class="curit">${btn}${_xb(k, v)}</span>`;
function curSecao(h, rot, fn) { return h.replace(new RegExp(`(<span class="rot">${rot}</span><div class="linha">)([\\s\\S]*?)(</div>)`), (m, a, mid, z) => a + fn(mid) + z); }
const _atelieCur = V.atelie;
V.atelie = () => {
  let h = _atelieCur(); const p = P(); if (!p || (p.passo && p.passo !== 'escrever')) return h; const C = curDe(p);
  h = h.replace(/<details class="relbox">\s*<summary>[\s\S]*?<\/summary>/, '<section class="pan relbox curbox"><h3 style="margin-bottom:6px">Curadoria do post <span class="peq mut" style="font-weight:400">tudo o que entrou na leitura do texto: tire (lixeira) ou acrescente (+)</span></h3>');
  /* o que se repete ou complica sai */
  h = h.replace(/<div><span class="rot">O que as cores exprimem<\/span>[\s\S]*?Usar esta paleta no post<\/button><\/div>/, '')
    .replace(/<div><span class="rot">Para ler<\/span>[\s\S]*?<\/div>/, '')
    .replace(/<div><span class="rot">Combina com a série<\/span><div class="linha">[\s\S]*?<\/div><\/div>/, '')
    .replace(/<div class="linha"><button class="mini" data-act="relTrechos"[\s\S]*?<\/div>/, '')
    .replace(/<h3 style="margin-top:12px">Leitura simbólica e referências<\/h3>[\s\S]*?<\/details>/, '</section>')
    .replace(/<label>Temas do post[\s\S]*?<\/label><div class="linha">[\s\S]*?<\/select><\/div>/, '');
  /* símbolos */
  h = curSecao(h, 'Símbolos', mid => mid.replace(/<button class="mini sec" data-act="relSimb" data-k="([^"]+)"[^>]*>[^<]*<\/button>/g, (b, k) => C.tira.simb.includes(k) ? '' : _par(b, 'simb', k))
    + C.add.simb.map(k => { const s = SIMBOLOS.find(x => x[0] === k); return s ? _par(`<button class="mini sec" data-act="relSimb" data-k="${esc(k)}">${esc(s[1])}</button>`, 'simbAdd', k) : ''; }).join('')
    + `<select class="curadd" data-curadd="simb" style="width:auto"><option value="">+ símbolo</option>${[...SIMBOLOS].sort((a, b) => a[1].localeCompare(b[1], 'pt')).map(s => `<option value="${esc(s[0])}">${esc(s[1])}</option>`).join('')}</select>`);
  /* conceitos */
  h = curSecao(h, 'Conceitos', mid => mid.replace(/<button class="mini sec" data-act="jProcuraTema" data-q="([^"]+)"[^>]*>[^<]*<\/button>/g, (b, k) => C.tira.conc.includes(k) ? '' : _par(b, 'conc', k))
    + C.add.conc.map(k => _par(`<button class="mini sec" data-act="jProcuraTema" data-q="${esc(k)}">${esc(k)}</button>`, 'concAdd', k)).join('')
    + `<select class="curadd" data-curadd="conc" style="width:auto"><option value="">+ conceito</option>${[...new Set(JUNG_CONCEITOS.map(c => c[0].replace(/\s*\(.*\)/, '')))].sort((a, b) => a.localeCompare(b, 'pt')).map(c => `<option>${esc(c)}</option>`).join('')}</select>`);
  /* obras: curadas e do acervo numa linha só */
  h = curSecao(h, 'Obras do acervo', mid => mid.replace(/<button class="mini sec" data-act="ficha" data-i="(\d+)">[^<]*<\/button>/g, (b, i) => C.tira.obra.includes(+i) ? '' : _par(b, 'obra', i)));
  h = h.replace(/<div><span class="rot">Mais obras<\/span><div class="linha">([\s\S]*?)<\/div><\/div>/, (m, mid) => {
    const l = mid.replace(/<button class="mini sec" data-act="ampVer" data-i="(\d+)">[^<]*<\/button>/g, (b, i) => C.tira.amp.includes(+i) ? '' : _par(b, 'amp', i));
    return h.includes('<span class="rot">Obras do acervo</span>') ? `<!--amp-->${l}` : `<div><span class="rot">Obras</span><div class="linha">${l}</div></div>`; });
  h = h.replace(/(<span class="rot">Obras do acervo<\/span><div class="linha">[\s\S]*?)(<\/div>)([\s\S]*?)<!--amp-->([\s\S]*?)(?=<\/div>|$)/, (m, a, z, meio, l) => a + l + z + meio);
  return h.replace('<span class="rot">Obras do acervo</span>', '<span class="rot">Obras</span>');
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-curtira]'); if (!b) return; e.stopPropagation(); const p = P(), C = curDe(p), k = b.dataset.curtira, v = b.dataset.v;
  if (k === 'simbAdd') C.add.simb = C.add.simb.filter(x => x !== v);
  else if (k === 'concAdd') C.add.conc = C.add.conc.filter(x => x !== v);
  else C.tira[k] = [...new Set([...C.tira[k], ['obra', 'amp'].includes(k) ? +v : v])];
  save(); render();
}, true);
document.addEventListener('change', e => {
  const s = e.target.closest?.('[data-curadd]'); if (!s || !s.value) return; const p = P(), C = curDe(p), k = s.dataset.curadd;
  C.add[k] = [...new Set([...C.add[k], s.value])]; C.tira[k] = C.tira[k].filter(x => x !== s.value); save(); render();
});
/* o que ele tirou ou acrescentou entra no cruzamento */
const _leituraCur = leituraTexto;
leituraTexto = function (p) { const L = _leituraCur(p); if (!p?.cur) return L; for (const k of p.cur.tira?.simb || []) delete L.simbT[k]; for (const k of p.cur.add?.simb || []) { L.simbT[k] = 3; (L.simbPor ||= {})[k] = 'escolhido na curadoria'; } return L; };
const _ctxCur = ctxCruz;
ctxCruz = function (o = {}) { const c = _ctxCur(o), p = typeof P === 'function' ? P() : null; if (!p?.cur || !o.texto) return c;
  const n = x => canon(x).trim(); const fora = new Set((p.cur.tira?.conc || []).map(n));
  c.conceitos = [...new Set([...c.conceitos.filter(x => !fora.has(x)), ...(p.cur.add?.conc || []).map(n)])];
  c.simbolos = [...new Set([...c.simbolos.filter(x => !(p.cur.tira?.simb || []).includes(x)), ...(p.cur.add?.simb || [])])]; return c; };
const _ampCurEd = obrasAmpDoTexto;
obrasAmpDoTexto = function (p, n = 6) { const t = p?.cur?.tira?.amp || []; return _ampCurEd(p, n + t.length).filter(x => !t.includes(x.i)).slice(0, n); };
const _sugCurEd = sugerirObras;
sugerirObras = function (...a) { const t = P()?.cur?.tira?.obra || []; return _sugCurEd(...a).filter(i => !t.includes(i)); };
