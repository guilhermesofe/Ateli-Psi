/* Ateliê Psi · editor em camadas de verdade, em todos os modelos
   - o texto (rótulo, texto, autor) é sempre uma camada de TEXTO editável (letra, cor, tamanho), nunca imagem;
   - nos modelos de forma simples (obra + texto, faixa, cartão, trecho, só cor) a obra, o fundo e o cartão/faixa
     são camadas separadas, cada uma com a sua cor;
   - nos demais modelos, fundo e obra são camadas de imagem e o texto continua editável por cima. */
const SIMPLES = new Set(['', 'faixa', 'cartao', 'citacao', 'cor']);
async function _dimDe(src) { const im = new Image(); im.src = src; try { await im.decode(); } catch (e) {} return im; }
function _corMedia(im) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.min(200, im.width)); c.height = Math.max(1, Math.round(c.width * im.height / Math.max(1, im.width))); const g = c.getContext('2d'); g.drawImage(im, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height).data; let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; }
  if (!n) return '#f4eee2'; const h = v => Math.round(v / n).toString(16).padStart(2, '0'); return '#' + h(r) + h(gg) + h(b); }
const _txtCam = (nome, texto, x, y, larg, tam, cor, extra = {}) => ({ id: edId(), t: 'txt', nome, texto, fonte: CASA_FONTE, peso: 300, ital: false, tam, cor, alin: 'center', fundo: 'nenhum', corFundo: '#15120f', sombra: false, esp: 0, lh: 1.32, larg, x, y, s: 1, rot: 0, vis: true, aj: {}, base: true, ...extra });
/* modelos simples: tudo vetorial */
async function docSimples(post, slot, m) {
  if (m !== '') { const d = await docCasa(post, slot); if (d) {
    /* textos no tamanho e no lugar exatos em que a lâmina os desenha (texto longo encolhe; antes o editor abria com ele maior) */
    try { const t = blocosDeTexto(await capturaTextos(post, slot), slotInfo(post, slot) || {}); if (t.length) d.camadas = [...d.camadas.filter(c => c.t !== 'txt'), ...t]; } catch (e) { console.warn(e); }
    d.camadas.forEach(c => { c.base = true; }); return d; } }
  const [W, H] = FMT[typeof slot === 'number' ? 'slide' : slot], si = slotInfo(post, slot) || {}, L = si.layout || {};
  const img = await imagemDaLamina(post, slot); const cam = [];
  cam.push({ id: edId(), t: 'forma', nome: 'Fundo', forma: 'retangulo', cor: post.corFundo || '#15120f', w: W, h: H, x: W / 2, y: H / 2, s: 1, rot: 0, aj: {}, vis: true, base: true });
  if (img) cam.push({ id: edId(), t: 'img', nome: 'Obra', src: cobre(img, W, H), x: W / 2, y: H / 2, s: 1, rot: 0, aj: {}, vis: true, base: true });
  const txt = si.texto || (slot === 'story' ? post.slides[0]?.texto : '') || ''; if (txt) {
    /* texto e véu medidos no próprio desenho da lâmina: o editor abre igual à prévia */
    const calls = await capturaTextos(post, slot), blocos = blocosDeTexto(calls, si); if (!calls.length) return { W, H, camadas: cam };
    const y0 = Math.min(...calls.map(c => c.yt)), pos = L.pos, bh = Math.max(...calls.map(c => c.yt)) - y0 + (L.tam || 64) * 1.16;
    const pan = typeof slot === 'number' && post.formato !== 'unico' && unica(post) && !seq(post) && (post.carModo || 'panorama') === 'panorama' && post.base !== 'col' && img;
    const veu = (a, b, grad, op) => cam.push({ id: edId(), t: 'forma', nome: 'Véu', forma: 'retangulo', grad, cor: '#000000', w: W, h: b - a, x: W / 2, y: (a + b) / 2, s: 1, rot: 0, aj: { op }, vis: true, base: true });
    if (pan) { if (post.slides.some(x => x.layout?.veu)) veu(0, H, '', 32); }
    else if (L.veu) pos === 'base' ? veu(y0 - H * .22, H, 'base', 72) : pos === 'topo' ? veu(0, y0 + bh + H * .18, 'topo', 72) : veu(y0 - H * .15, y0 + bh + H * .15, 'centro', 60);
    cam.push(...blocos);
  }
  return { W, H, camadas: cam };
}
/* registra cada texto que a lâmina escreve (letra, tamanho, cor, alinhamento, posição) */
async function capturaTextos(post, slot, mudar = () => {}) {
  const calls = [], P0 = CanvasRenderingContext2D.prototype, orig = P0.fillText;
  P0.fillText = function (t, x, yo, ...r) { let y = yo; const m = this.getTransform(), yt = m.b * x + m.d * y + m.f;
    /* tudo passa para a linha de base das letras, seja qual for o alinhamento vertical usado no desenho */
    if (this.textBaseline !== 'alphabetic') { const b = this.textBaseline, a = this.measureText('x').fontBoundingBoxAscent; this.textBaseline = 'alphabetic'; y += this.measureText('x').fontBoundingBoxAscent - a; this.textBaseline = b; }
    if (String(t).trim()) calls.push({ t: String(t), yt, rot: Math.round(Math.atan2(m.b, m.a) * 180 / Math.PI), lx: x, ly: y, m, sombra: this.shadowBlur > 0, x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, sc: Math.hypot(m.a, m.b), font: this.font, cor: this.fillStyle, al: this.textAlign, ls: parseFloat(this.letterSpacing) || 0, ga: this.globalAlpha, w: this.measureText(String(t)).width, cv: this.canvas }); return orig.call(this, t, x, yo, ...r); };
  let cv; try { cv = await variante(post, slot, mudar); } finally { P0.fillText = orig; }
  return calls.filter(c => c.cv === cv || c.cv.width === cv.width);
}
async function semTextoNenhum(post, slot) { const P0 = CanvasRenderingContext2D.prototype, orig = P0.fillText; P0.fillText = function () {}; try { return await variante(post, slot, () => {}); } finally { P0.fillText = orig; } }
function _fonteDe(font) { const m = font.match(/^(italic\s+)?(?:(normal|bold|\d{3})\s+)?(?:small-caps\s+)?([\d.]+)px\s+(.+)$/i) || []; const GEN = { monospace: 'Courier New', serif: 'Georgia', 'sans-serif': 'Arial', cursive: 'Georgia' };
  const fams = (m[4] || 'serif').split(',').map(x => x.replace(/["']/g, '').trim()).filter(Boolean);
  let fam = fams.find(x => !GEN[x] && document.fonts.check(`12px "${x}"`)); if (!fam) { const g = fams.find(x => GEN[x]); fam = g ? GEN[g] : fams[0]; }
  return { ital: !!m[1], peso: m[2] === 'bold' ? 700 : +(m[2] || 400) || 400, tam: +(m[3] || 40), fonte: fam }; }
function _hex(c) { if (/^#[0-9a-f]{6}$/i.test(c)) return c; if (/^#[0-9a-f]{3}$/i.test(c)) return '#' + [...c.slice(1)].map(x => x + x).join(''); const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return '#f4eee2'; const v = m[1].split(',').map(x => +x); return '#' + v.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join(''); }
/* junta as linhas em blocos (mesma letra e cor, linhas seguidas) e faz uma camada de texto para cada bloco */
function blocosDeTexto(calls, si) {
  const bl = []; for (const c of calls) { const f = _fonteDe(c.font), k = c.font + '|' + c.cor; const ult = bl[bl.length - 1];
    const linhaNova = ult && ult.k === k && !c.rot && !ult.c0.rot && (Math.abs(c.y - ult.ys[ult.ys.length - 1]) < 2 || (c.y > ult.ys[ult.ys.length - 1] && c.y - ult.ys[ult.ys.length - 1] < f.tam * c.sc * 2.2));
    if (linhaNova) { const mesma = Math.abs(c.y - ult.ys[ult.ys.length - 1]) < 2; if (mesma) { ult.lin[ult.lin.length - 1].push(c); } else { ult.lin.push([c]); ult.ys.push(c.y); } }
    else bl.push({ k, f, c0: c, lin: [[c]], ys: [c.y] }); }
  const nome = t => { const n = normT(t); if (si.rotulo && n === normT(si.rotulo)) return 'Rótulo'; if (si.autor && n.includes(normT(si.autor).trim())) return 'Autor'; return 'Texto'; };
  return bl.map(b => { const { f, c0 } = b, sc = c0.sc, tam = f.tam * sc;
    const linhas = b.lin.map(l => { l.sort((a, z) => a.x - z.x); return l.map(x => x.t).join(l.length > 1 && !/\s$/.test(l[0].t) ? ' ' : '').replace(/\s+/g, ' ').trim(); });
    const larguras = b.lin.map(l => { const a = l[0], z = l[l.length - 1]; const x0 = a.al === 'center' ? a.x - a.w * sc / 2 : a.al === 'right' || a.al === 'end' ? a.x - a.w * sc : a.x; const x1 = z.al === 'center' ? z.x + z.w * sc / 2 : z.al === 'right' || z.al === 'end' ? z.x : z.x + z.w * sc; return [x0, x1]; });
    const x0 = Math.min(...larguras.map(x => x[0])), x1 = Math.max(...larguras.map(x => x[1]));
    const lh = b.ys.length > 1 ? (b.ys[b.ys.length - 1] - b.ys[0]) / (b.ys.length - 1) : tam * 1.25;
    const al = b.lin.length === 1 && b.lin[0].length > 1 ? 'center' : (c0.al === 'start' ? 'left' : c0.al === 'end' ? 'right' : c0.al || 'left');
    const lhF = Math.max(.9, lh / tam), linhaH = lhF * tam, desce = b.ys.length * linhaH / 2 - linhaH * .78; /* da 1ª linha de base ao centro da camada, como o editor desenha */
    let cx = (x0 + x1) / 2, cy = b.ys[0] + desce, larg = x1 - x0 + 3 + Math.abs(c0.ls * sc);
    if (c0.rot) { const w = c0.w, xi = c0.al === 'center' ? c0.lx : c0.al === 'right' || c0.al === 'end' ? c0.lx - w / 2 : c0.lx + w / 2, yi = c0.ly + desce / sc, m = c0.m; cx = m.a * xi + m.c * yi + m.e; cy = m.b * xi + m.d * yi + m.f; larg = w * sc + 3; }
    const txt = linhas.join(' ').replace(/\s+/g, ' ').trim(), nm = nome(txt);
    return _txtCam(nm, txt, cx, cy, larg, tam, _hex(c0.cor), { fonte: f.fonte, peso: f.peso, ital: f.ital, esp: +(c0.ls * sc).toFixed(1), lh: lhF, alin: al, rot: c0.rot || 0, sombra: c0.sombra, aj: { op: Math.round((c0.ga ?? 1) * 100) } }); });
}
const _baseLamCam = baseDaLamina;
baseDaLamina = async function (post, slot) {
  const m = casaModelo(post, slot) ?? '';
  if (SIMPLES.has(m) && post.base !== 'col') { try { const d = await docSimples(post, slot, m); if (d) return d; } catch (e) { console.warn(e); } }
  /* sem texto, alguns modelos (mosaico) mudam o arranjo: então a base é montada com o arranjo do texto */
  let sem = null, vaz = null, mk = null, mudaArranjo = false;
  try { sem = await semTextoNenhum(post, slot); vaz = await variante(post, slot, s => { s.texto = ''; s.rotulo = ''; s.autor = ''; }); mk = mascara(sem, vaz, 30);
    let n = 0; for (let i = 0; i < mk.length; i += 7) if (mk[i]) n++; mudaArranjo = n / (mk.length / 7) > .25; } catch (e) { console.warn(e); }
  let d;
  if (mudaArranjo) { const _v = variante, P0 = CanvasRenderingContext2D.prototype, ft = P0.fillText;
    variante = async (p, sl, mudar) => { const t = { texto: 'a', rotulo: 'a', autor: 'a' }; mudar(t); if (t.texto || t.rotulo || t.autor) return _v(p, sl, mudar);
      P0.fillText = function () {}; try { return await _v(p, sl, () => {}); } finally { P0.fillText = ft; } };
    try { d = await _baseLamCam(post, slot); } finally { variante = _v; } }
  else d = await _baseLamCam(post, slot);
  const si = slotInfo(post, slot) || {};
  const ehTx = c => c.t === 'img' && /^(Rótulo|Texto( \d+)?|Autor)$/.test(c.nome);
  let calls = []; try { calls = await capturaTextos(post, slot); } catch (e) { console.warn(e); }
  if (!calls.length) return d;
  /* placas, faixas e véus que só aparecem junto do texto: uma camada própria */
  if (sem && !mudaArranjo) try { const el = recortaMasc(sem, mk, 'Elementos do texto'); if (el) { el.base = true; d.camadas.splice(d.camadas.findIndex(ehTx) >= 0 ? d.camadas.findIndex(ehTx) : d.camadas.length, 0, el); } } catch (e) { console.warn(e); }
  d.camadas = d.camadas.filter(c => !ehTx(c)).concat(blocosDeTexto(calls, si));
  return d;
};

/* grupo: mover o cartão leva junto o que está dentro dele (o texto ainda se move sozinho) */
const _ligaPalcoGrupo = ligaPalco;
ligaPalco = function () {
  _ligaPalcoGrupo(); const so = $('#edSobre'); if (!so) return;
  so.addEventListener('pointerdown', () => { const A = ED?.arr; if (!A || A.m !== 'move' || A.c.t === 'txt' || !A.c.grupo) return;
    A.filhos = ED.doc.camadas.filter(k => k !== A.c && k.grupo === A.c.grupo).map(k => [k, k.x - A.c.x, k.y - A.c.y]); });
  so.addEventListener('pointermove', () => { const A = ED?.arr; if (!A?.filhos) return; for (const [k, dx, dy] of A.filhos) { k.x = A.c.x + dx; k.y = A.c.y + dy; } desenhaEd(); });
};

/* painel do editor organizado: tocou numa camada, aparecem só as opções dela (texto, forma ou imagem) */
const _painelEdCtx = painelEd;
painelEd = function () {
  if (!ED) return _painelEdCtx();
  const c = ED.doc.camadas[ED.sel], ab = ED.aba;
  if (ab !== 'mover' || !c) return _painelEdCtx();
  ED.aba = c.t === 'txt' ? 'texto' : c.t === 'forma' ? 'imagem' : 'ajustar';
  try { _painelEdCtx(); } finally { ED.aba = 'mover'; }
  const el = $('#edPainel'); if (!el) return;
  if (c.t === 'forma') { el.querySelector('h3')?.remove(); el.querySelector('[data-ed="addArq"]')?.remove(); el.querySelectorAll('.edsub').forEach(x => x.remove()); el.querySelectorAll('h4').forEach(x => x.remove()); el.querySelector('[data-ed="addForma"]')?.parentElement?.remove(); }
  if (c.t === 'txt') el.querySelector('[data-ed="novoTxt"]')?.remove(); el.querySelector('.edpronto')?.remove();
  el.insertAdjacentHTML('afterbegin', `<div class="edcamtopo"><b>${esc(c.t === 'txt' ? 'Texto' : c.nome || 'Camada')}</b><span class="peq mut">${c.t === 'txt' ? 'camada de texto' : c.t === 'forma' ? 'forma: cor e tamanho' : 'imagem: cores e luz'}</span></div>`);
  document.querySelectorAll('#editor .edbarra [data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === 'mover'));
};
/* conta-gotas em toda escolha de cor (pega a cor de qualquer ponto da tela) */
const _gota = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/></svg>';
function poeGotas(raiz = document) {
  if (!window.EyeDropper) return;
  raiz.querySelectorAll?.('input[type="color"]:not([data-gota])').forEach(i => { i.dataset.gota = 1; i.insertAdjacentHTML('afterend', `<button type="button" class="mini sec gota" title="Conta-gotas: pegar uma cor da tela">${_gota}</button>`); });
}
new MutationObserver(() => poeGotas()).observe(document.body, { childList: true, subtree: true });
document.addEventListener('click', async e => {
  const b = e.target.closest('.gota'); if (!b) return; e.preventDefault(); e.stopPropagation();
  const inp = b.previousElementSibling; if (!inp || inp.type !== 'color') return;
  try { const r = await new EyeDropper().open(); inp.value = r.sRGBHex; inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true })); } catch (x) {}
}, true);
/* a barrinha (Duplicar · Frente · Trás) aparece logo depois do clique: o mesmo clique não pode acioná-la */
let _edToqueT = 0;
document.addEventListener('pointerdown', e => { if (e.target.id === 'edSobre') _edToqueT = Date.now(); }, true);
['pointerup', 'mouseup', 'click'].forEach(t => document.addEventListener(t, e => { if (e.target.closest?.('#edFlut') && Date.now() - _edToqueT < 450) { e.stopImmediatePropagation(); e.preventDefault(); } }, true));
/* o editor abre sem nada selecionado (nada de barrinha no meio da arte) */
const _abrirEdSel = abrirEditor;
abrirEditor = async function (...a) { const r = await _abrirEdSel.apply(this, a); if (ED) { ED.sel = -1; try { painelEd(); desenhaSobre(); } catch (e) {} } return r; };

/* ===== montagem passo a passo: o modelo começa pela camada de trás; as outras entram uma de cada vez ===== */
const ATRAS = new Set(['Fundo', 'Fundo (faixa)', 'Obra']);
const nomePasso = c => c.t === 'txt' ? (c.nome === 'Texto' ? 'Texto: “' + (c.texto || '').slice(0, 28) + ((c.texto || '').length > 28 ? '…”' : '”') : (c.nome === 'Rótulo' ? 'Rótulo (palavra-tema acima do texto): ' : c.nome === 'Autor' ? 'Autor: ' : '') + (c.texto || c.nome).slice(0, 30)) : c.t === 'forma' ? (c.nome === 'Cartão' ? 'Retângulo (cartão)' : c.nome) : c.nome;
const _abrirEdPasso = abrirEditor;
abrirEditor = async function (post, slot) {
  const r = await _abrirEdPasso.apply(this, arguments);
  if (!ED || (post.editadas || []).includes(String(slot)) || ED.doc.passos) return r;
  const L = ED.doc.camadas, k = L.findIndex(c => !ATRAS.has(c.nome)); /* as de trás: tudo até a primeira que não é fundo/obra */
  const atras = k < 0 ? L : L.slice(0, Math.max(1, k)), resto = k < 0 ? [] : L.slice(Math.max(1, k));
  if (!resto.length) return r;
  ED.doc.camadas = atras; ED.doc.passos = resto.map(c => ({ c, feito: false })); ED.doc.passoBase = atras.map(c => c.nome);
  ED.sel = -1; edHist(); desenhaEd(); painelEd(); return r;
};
function blocoPassos() {
  const P0 = ED?.doc.passos; if (!P0?.length) return '';
  const falta = P0.filter(x => !x.feito).length;
  return `<div class="edpassos2"><b>Montar passo a passo</b><p class="edsub">Começa pela camada de trás. Acrescente as outras na ordem, só as que quiser.</p>
    <ol><li class="feito"><span>${esc((ED.doc.passoBase || []).join(' + ') || 'Fundo')}</span><i>✓ na arte</i></li>
    ${P0.map((x, i) => `<li class="${x.feito ? 'feito' : ''}"><span>${esc(nomePasso(x.c))}</span>${x.feito ? '<i>✓ na arte</i>' : `<button class="mini" data-passo="${i}">+ acrescentar</button>`}</li>`).join('')}</ol>
    ${falta ? `<div class="edlinha"><button data-passo="todos">+ Acrescentar todas (${falta})</button></div>` : '<p class="edsub">Todas as camadas do modelo estão na arte.</p>'}</div>`;
}
const _painelEdPasso = painelEd;
painelEd = function () { _painelEdPasso(); const el = $('#edPainel'); if (!el || !ED?.doc.passos?.length || ED.sel >= 0 || ED.aba !== 'mover') return;
  const h3 = [...el.querySelectorAll('h3')].find(x => /Montar a arte/.test(x.textContent)); el.querySelector('.edpassos')?.remove();
  (h3 || el.firstElementChild || el).insertAdjacentHTML(h3 ? 'afterend' : 'beforebegin', blocoPassos()); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-passo]'); if (!b || !ED?.doc.passos) return; e.stopPropagation();
  const add = x => { if (x.feito) return; x.feito = true; ED.doc.camadas.push(x.c); };
  if (b.dataset.passo === 'todos') ED.doc.passos.forEach(add); else add(ED.doc.passos[+b.dataset.passo]);
  ED.sel = b.dataset.passo === 'todos' ? -1 : ED.doc.camadas.length - 1; edHist(); edMudou(true);
}, true);

// Fechar o editor logo após uma mudança não pode deixar o histórico pendente
{ const _h = edHist; edHist = function () { if (!ED) return; return _h.apply(this, arguments); };
  const _f = fecharEditor; fecharEditor = function () { clearTimeout(edT); return _f.apply(this, arguments); }; }

/* "Datilografado" era só cor sólida + letra de máquina: sai da lista de modelos (posts antigos continuam iguais)
   e a letra de máquina de escrever passa a ser uma fonte do texto, em qualquer modelo */
if (!ED_FONTES.some(f => f[1] === 'Courier Prime')) ED_FONTES.push(['Máquina de escrever', 'Courier Prime', 400, false]);
CASA_GRUPOS.forEach(g => { const i = g[1].indexOf('datilo'); if (i >= 0) g[1].splice(i, 1); });

/* panorama contínuo: no editor da lâmina a obra vem travada (mover aqui quebraria a emenda com as vizinhas);
   o enquadramento do panorama se ajusta arrastando a lâmina na Montagem ou na faixa da Arte */
{ const _ab = abrirEditor; abrirEditor = async function (post, slot, ...r) { const out = await _ab.call(this, post, slot, ...r);
  try { if (ED && typeof panAtivo === 'function' && panAtivo(post) && typeof slot === 'number' && naPanL(post.slides[slot])) {
    const ob = ED.doc.camadas.find(c => c.t === 'img' && /^Obra/.test(c.nome)); if (ob && !ob.trav) { ob.trav = true; ob.nome = 'Obra (panorama)'; }
    toast('Panorama contínuo: a obra está travada aqui. Para enquadrar, arraste a lâmina na Montagem; todas mudam juntas.'); painelEd(); } } catch (e) {}
  return out; }; }
