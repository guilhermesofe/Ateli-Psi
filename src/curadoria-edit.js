/* Ateliê Psi · Curadoria do post: sempre aberta e editável (tirar ✕, acrescentar +), sem repetições.
   O que ele tira ou acrescenta entra no cruzamento: símbolos e conceitos mudam as obras e os trechos sugeridos. */
const curDe = p => { p.cur ||= {}; p.cur.tira ||= { simb: [], conc: [], obra: [], amp: [] }; p.cur.add ||= { simb: [], conc: [] }; p.cur.tira.sent ||= []; p.cur.add.sent ||= []; return p.cur; };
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
  /* obras não aparecem no Escrever: escolher e ver obras é na Arte */
  h = h.replace(/<div><span class="rot">(Obras do acervo|Mais obras)<\/span><div class="linha">[\s\S]*?<\/div><\/div>/g, '');
  return h;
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

/* "+ símbolo", "+ conceito", "+ emoção": escrever para achar na lista */
const _semAc = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
function selectsBuscaveis() {
  document.querySelectorAll('select.curadd:not([data-busca]), select#relEmoAdd:not([data-busca])').forEach((sel, n) => {
    sel.dataset.busca = 1; sel.style.display = 'none';
    const ops = [...sel.options].filter(o => o.value), id = 'dlBusca' + Date.now() + n;
    const rot = (sel.options[0]?.textContent || '+').replace(/^\+\s*(escolher\s*)?/, '');
    const inp = document.createElement('input'); inp.type = 'search'; inp.className = 'curbusca'; inp.setAttribute('list', id);
    inp.placeholder = '+ buscar ' + rot + '…'; inp.style.width = '230px';
    const dl = document.createElement('datalist'); dl.id = id; dl.innerHTML = ops.map(o => `<option value="${esc(o.textContent)}"></option>`).join('');
    const escolhe = () => { const t = _semAc(inp.value); if (!t) return; const o = ops.find(o => _semAc(o.textContent) === t); if (!o) return;
      sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); };
    inp.addEventListener('input', escolhe); inp.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault();
      const t = _semAc(inp.value), o = ops.find(o => _semAc(o.textContent).startsWith(t)) || ops.find(o => _semAc(o.textContent).includes(t)); if (o) { inp.value = o.textContent; escolhe(); } });
    sel.after(inp, dl);
  });
}
new MutationObserver(selectsBuscaveis).observe(document.documentElement, { childList: true, subtree: true });

/* sentidos do corpo (visão, audição, tato…) também na Curadoria do post: tirar ou acrescentar, e entram no cruzamento */
const _atelieSent = V.atelie;
V.atelie = () => {
  const h = _atelieSent(); const p = P(); if (!p || (p.passo && p.passo !== 'escrever') || typeof SENTIDOS === 'undefined' || !h.includes('data-curadd="conc"')) return h;
  const C = curDe(p); C.tira.sent ||= []; C.add.sent ||= [];
  const lidos = (typeof sentidosDoTexto === 'function' ? sentidosDoTexto(textoDoPost?.(p) || p.legenda || p.texto || '') : []).map(s => s[0]).filter(n => !C.tira.sent.includes(n));
  const todos = [...new Set([...lidos, ...C.add.sent])];
  const bloco = `<div><span class="rot">Sentidos</span><div class="linha">${todos.map(n => _par(`<button class="mini sec" data-act="jProcuraTema" data-q="${esc(n)}">${esc(n)}</button>`, lidos.includes(n) ? 'sent' : 'sentAdd', n)).join('')}`
    + `<select class="curadd" data-curadd="sent" style="width:auto"><option value="">+ sentido</option>${SENTIDOS.map(s => s[0]).filter(n => !todos.includes(n)).map(n => `<option>${esc(n)}</option>`).join('')}</select></div></div>`;
  const i = h.indexOf('data-curadd="conc"'), fim = h.indexOf('</div></div>', i);
  return fim < 0 ? h : h.slice(0, fim + 12) + bloco + h.slice(fim + 12);
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-curtira="sentAdd"]'); if (!b) return; e.stopImmediatePropagation(); const C = curDe(P()); C.add.sent = (C.add.sent || []).filter(x => x !== b.dataset.v); save(); render();
}, true);
const _ctxSent = ctxCruz;
ctxCruz = function (o = {}) { const c = _ctxSent(o), p = typeof P === 'function' ? P() : null; if (!p?.cur || !o.texto || typeof SENTIDOS === 'undefined') return c;
  const pal = n => (SENTIDOS.find(s => s[0] === n)?.[1] || []).map(w => normT(w).trim()), fora = (p.cur.tira?.sent || []).map(pal).map(String);
  c.sentidos = [...c.sentidos.filter(ws => !fora.includes(String(ws))), ...(p.cur.add?.sent || []).map(pal)]; return c; };
