/* ============================================================
   EDITOR DE ARTE — camadas, texto, ajustes, filtros e seleção
   de objetos (clique inteligente, varinha, pincel e laço).
   Feito para ser simples como o editor do Instagram e preciso
   como um editor profissional.
   ============================================================ */
let ED = null;
const ED_FONTES = [['Clássica', 'Cormorant Garamond', 500, false], ['Elegante', 'Playfair Display', 500, true], ['Romana', 'Cinzel', 700, false], ['Livro', 'EB Garamond', 400, false], ['Moderna', 'Inter', 500, false], ['Forte', 'Inter', 600, false]];
const ED_CORES = ['#ffffff', '#f4eee2', '#15120f', '#e6c47c', '#b8452f', '#8c2f24', '#2f4a6b', '#4d6b4a', '#c98a6b', '#6b4a7a', '#d9a441', '#000000'];
const ED_FILTROS = [
  ['Original', {}], ['Renascença', { bril: 4, cont: 8, sat: -8, calor: 18 }], ['Barroco', { bril: -10, cont: 28, sat: 6, calor: 10, vinh: 45 }],
  ['Afresco', { bril: 10, cont: -12, sat: -30, calor: 14 }], ['Ouro', { bril: 6, cont: 10, sat: 12, calor: 35 }], ['Noturno', { bril: -14, cont: 18, sat: -18, calor: -25, vinh: 35 }],
  ['Pergaminho', { sat: -55, calor: 30, cont: 6 }], ['Grafite', { sat: -100, cont: 18 }], ['Aurora', { bril: 8, sat: 20, calor: 12, matiz: -6 }], ['Névoa', { bril: 14, cont: -22, sat: -15, desf: 0 }]
];
const ED_AJ = [['bril', 'Brilho', -50, 50], ['cont', 'Contraste', -50, 60], ['sat', 'Saturação', -100, 80], ['calor', 'Temperatura', -60, 60], ['matiz', 'Matiz', -180, 180], ['desf', 'Desfoque', 0, 20], ['vinh', 'Vinheta', 0, 100], ['op', 'Opacidade', 0, 100]];
const edId = () => 'c' + Math.random().toString(36).slice(2, 9);

/* ---------- abrir / montar o documento ---------- */
async function abrirEditor(post, slot) {
  const [W, H] = FMT[typeof slot === 'number' ? 'slide' : slot];
  let doc = await kvGet(`arte:${post.id}:${slot}`);
  if (!doc) {
    /* começa com a arte atual (sem o texto) + o texto como camada editável */
    const base = document.createElement('canvas'), si = slotInfo(post, slot);
    const p2 = JSON.parse(JSON.stringify(post));
    if (typeof slot === 'number') p2.slides[slot].texto = ''; else { (p2.slides[0] || {}).texto = ''; if (p2[slot]) p2[slot].texto = ''; }
    await _desenharBase(base, p2, slot, 1);
    doc = { W, H, camadas: [{ id: edId(), t: 'img', nome: 'Fundo', src: base.toDataURL('image/jpeg', .95), x: W / 2, y: H / 2, s: 1, rot: 0, aj: {}, vis: true }] };
    const txt = slot === 'story' ? (si?.texto || post.slides[0]?.texto || '') : si?.texto;
    if (txt) {
      const L = si.layout, cor = { claro: '#f4eee2', escuro: '#15120f', ouro: '#e6c47c' }[L.cor] || '#f4eee2';
      doc.camadas.push({ id: edId(), t: 'txt', nome: 'Texto', texto: txt, fonte: S.perfil.fonte, peso: 500, ital: !!L.ital, tam: L.tam, cor, alin: 'center', fundo: L.veu ? 'veu' : 'nenhum', corFundo: '#15120f', sombra: true, esp: 0, lh: 1.16, larg: W * .8, x: W / 2, y: L.pos === 'topo' ? H * .18 : L.pos === 'centro' ? H / 2 : H * .8, s: 1, rot: 0, vis: true, aj: {} });
    }
  }
  ED = { post, slot, doc, sel: doc.camadas.length - 1, aba: 'mover', hist: [], fut: [], cache: new Map(), imgs: new Map(), arr: null, guias: [], selc: null, zoom: 1 };
  ED.doc.camadas.forEach(c => (c.aj ||= {}));
  montaEditor(); await desenhaEd(); edHist();
}
function montaEditor() {
  $('#editor')?.remove();
  const el = document.createElement('div'); el.id = 'editor'; el.className = 'ed'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Editor de arte');
  el.innerHTML = `<header class="edtopo"><button class="edlink" data-ed="cancelar">Cancelar</button>
      <div class="edmeio"><button class="edic" data-ed="desfazer" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button><button class="edic" data-ed="refazer" title="Refazer (Ctrl+Y)" aria-label="Refazer">↷</button><span class="edtit">${esc(typeof ED.slot === 'number' ? 'Slide ' + (ED.slot + 1) : ED.slot === 'story' ? 'Story' : 'Capa do Reels')}</span><button class="edic" data-ed="baixar" title="Baixar a imagem (PNG)" aria-label="Baixar">⤓</button></div>
      <button class="edok" data-ed="concluir">Concluir</button></header>
    <div class="edcorpo"><div class="edpalco" id="edPalco"><canvas id="edCv"></canvas><canvas id="edSobre"></canvas><div class="edaviso" id="edAviso" hidden></div><div class="eddica" id="edDica"></div><div class="edflut" id="edFlut" hidden><button data-ed="dupSel" title="Duplicar">⧉ Duplicar</button><button data-ed="frente" title="Trazer para frente">⬆ Frente</button><button data-ed="tras" title="Mandar para trás">⬇ Trás</button><button data-ed="rmSel" title="Apagar">🗑</button></div></div>
      <aside class="edpainel" id="edPainel"></aside></div>
    <nav class="edbarra">${[['mover', '✥', 'Mover'], ['ajustar', '☀', 'Ajustar'], ['texto', 'Aa', 'Texto'], ['selecao', '✂', 'Recortar'], ['obra', '▣', 'Obra'], ['imagem', '＋', 'Imagem'], ['camadas', '☰', 'Camadas']].map(([k, i, n]) => `<button data-ed="aba" data-k="${k}" class="${ED.aba === k ? 'on' : ''}"><i>${i}</i>${n}</button>`).join('')}</nav>
    <input type="file" id="edArq" accept="image/*" hidden>`;
  document.body.appendChild(el); document.body.style.overflow = 'hidden';
  ligaPalco(); painelEd();
}
function fecharEditor() { $('#editor')?.remove(); document.body.style.overflow = ''; ED = null; }

/* ---------- desenho ---------- */
async function imgDe(c) {
  if (ED.imgs.has(c.src)) return ED.imgs.get(c.src);
  const im = new Image(); im.src = c.src; await im.decode(); ED.imgs.set(c.src, im); return im;
}
function filtroCss(aj) {
  const f = [];
  if (aj.bril) f.push(`brightness(${1 + aj.bril / 100})`); if (aj.cont) f.push(`contrast(${1 + aj.cont / 100})`);
  if (aj.sat) f.push(`saturate(${Math.max(0, 1 + aj.sat / 100)})`); if (aj.matiz) f.push(`hue-rotate(${aj.matiz}deg)`); if (aj.desf) f.push(`blur(${aj.desf}px)`);
  return f.join(' ') || 'none';
}
/* camada de imagem já com ajustes (cache por conteúdo) */
async function rasterImg(c) {
  const chave = c.src.length + ':' + c.src.slice(-40) + JSON.stringify(c.aj);
  if (ED.cache.get(c.id)?.k === chave) return ED.cache.get(c.id).cv;
  const im = await imgDe(c), cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
  const g = cv.getContext('2d'); g.filter = filtroCss(c.aj); g.drawImage(im, 0, 0); g.filter = 'none';
  if (c.aj.calor) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = Math.abs(c.aj.calor) / 220; g.fillStyle = c.aj.calor > 0 ? '#ff9a3c' : '#3c8cff'; g.fillRect(0, 0, cv.width, cv.height); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  if (c.aj.vinh) { const r = Math.hypot(cv.width, cv.height) / 2, gr = g.createRadialGradient(cv.width / 2, cv.height / 2, r * .45, cv.width / 2, cv.height / 2, r); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${c.aj.vinh / 110})`); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over'; }
  ED.cache.set(c.id, { k: chave, cv }); return cv;
}
function linhasTexto(g, c) {
  g.font = `${c.ital ? 'italic ' : ''}${c.peso || 500} ${c.tam}px "${c.fonte}", Georgia, serif`;
  if ('letterSpacing' in g) g.letterSpacing = (c.esp || 0) + 'px';
  const out = [];
  for (const par of String(c.texto || '').split('\n')) { let l = ''; for (const w of par.split(' ')) { const t = l ? l + ' ' + w : w; if (g.measureText(t).width > c.larg && l) { out.push(l); l = w; } else l = t; } out.push(l); }
  return out;
}
/* tamanho da camada (sem escala) */
function medidas(c, g) {
  if (c.t === 'img') { const im = ED.imgs.get(c.src); return im ? [im.width, im.height] : [100, 100]; }
  if (c.t === 'forma') return [c.w, c.h];
  const ls = linhasTexto(g, c), lh = c.tam * (c.lh || 1.16); return [c.larg + c.tam * .6, ls.length * lh + c.tam * .5];
}
async function desenhaCamada(g, c, W, H) {
  if (!c.vis) return;
  g.save(); g.globalAlpha = (c.aj.op ?? 100) / 100; g.translate(c.x, c.y); g.rotate((c.rot || 0) * Math.PI / 180); g.scale(c.s * (c.flip ? -1 : 1), c.s);
  if (c.blend) g.globalCompositeOperation = c.blend;
  if (c.t === 'img') { const r = await rasterImg(c); if (c.sombra) { g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 18; } g.drawImage(r, -r.width / 2, -r.height / 2); }
  else if (c.t === 'forma') {
    g.fillStyle = c.cor; g.strokeStyle = c.cor; g.lineWidth = c.borda || 0; g.beginPath();
    if (c.forma === 'circulo') g.ellipse(0, 0, c.w / 2, c.h / 2, 0, 0, 7);
    else if (c.forma === 'linha') g.rect(-c.w / 2, -2, c.w, 4);
    else if (c.forma === 'triangulo') { g.moveTo(0, -c.h / 2); g.lineTo(c.w / 2, c.h / 2); g.lineTo(-c.w / 2, c.h / 2); g.closePath(); }
    else if (c.forma === 'separador') { const y = 0, lw = 2; g.rect(-c.w / 2, -lw / 2, c.w * .38, lw); g.rect(c.w / 2 - c.w * .38, -lw / 2, c.w * .38, lw); g.save(); g.translate(0, 0); g.rotate(Math.PI / 4); const d = 6; g.rect(-d, -d, d * 2, d * 2); g.restore(); }
    else g.roundRect(-c.w / 2, -c.h / 2, c.w, c.h, c.raio || 0);
    if (c.grad && !c.vazado) { const gr = g.createLinearGradient(0, -c.h / 2, 0, c.h / 2), cheia = c.cor, vazia = hexA(c.cor, 0); (c.grad === 'base' ? [[0, vazia], [1, cheia]] : c.grad === 'topo' ? [[0, cheia], [1, vazia]] : [[0, vazia], [.5, cheia], [1, vazia]]).forEach(x => gr.addColorStop(...x)); g.fillStyle = gr; } /* véu em degradê */
    c.vazado ? g.stroke() : g.fill();
  } else {
    try { await document.fonts.load(`${c.ital ? 'italic ' : ''}${c.peso || 500} ${Math.round(c.tam)}px "${c.fonte}"`); } catch (e) {}
    const ls = linhasTexto(g, c), lh = c.tam * (c.lh || 1.16), h = ls.length * lh, y0 = -h / 2 + lh * .78;
    const larg = Math.max(...ls.map(l => g.measureText(l).width)), ax = c.alin === 'left' ? -c.larg / 2 : c.alin === 'right' ? c.larg / 2 : 0;
    if (c.fundo === 'solido' || c.fundo === 'suave') {
      g.fillStyle = c.corFundo || '#15120f'; g.globalAlpha *= c.fundo === 'suave' ? .62 : 1;
      ls.forEach((l, i) => { const w = g.measureText(l).width, x = c.alin === 'left' ? ax : c.alin === 'right' ? ax - w : -w / 2; g.beginPath(); g.roundRect(x - c.tam * .3, y0 + i * lh - lh * .82, w + c.tam * .6, lh * 1.04, c.tam * .18); g.fill(); });
      g.globalAlpha = (c.aj.op ?? 100) / 100;
    } else if (c.fundo === 'veu') {
      const gr = g.createLinearGradient(0, -h / 2 - H * .15, 0, h / 2 + H * .15); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(-W, -h / 2 - H * .15, W * 2, h + H * .3);
    }
    g.textAlign = c.alin || 'center'; g.fillStyle = c.cor;
    if (c.sombra) { g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = c.tam * .25; g.shadowOffsetY = c.tam * .05; }
    if (c.brilho) { g.shadowColor = c.cor; g.shadowBlur = c.tam * .6; g.shadowOffsetY = 0; }
    ls.forEach((l, i) => g.fillText(l, ax, y0 + i * lh));
  }
  g.restore();
}
async function renderDoc(cv, escala = 1, ate = Infinity) {
  const { W, H } = ED.doc; cv.width = Math.round(W * escala); cv.height = Math.round(H * escala);
  const g = cv.getContext('2d'); g.scale(escala, escala); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  for (const [i, c] of ED.doc.camadas.entries()) { if (i > ate) break; if (c.t === 'img') await imgDe(c); await desenhaCamada(g, c, W, H); }
  return cv;
}
let edPend = false;
async function desenhaEd() {
  if (!ED || edPend) return; edPend = true; await new Promise(requestAnimationFrame); edPend = false;
  const pal = $('#edPalco'), cv = $('#edCv'); if (!pal || !cv) return;
  const { W, H } = ED.doc, z = Math.min((pal.clientWidth - 40) / W, (pal.clientHeight - 40) / H) * (ED.vz || 1); ED.z = z;
  const tmp = document.createElement('canvas'); await renderDoc(tmp, z * (window.devicePixelRatio || 1));
  cv.width = tmp.width; cv.height = tmp.height; cv.style.width = W * z + 'px'; cv.style.height = H * z + 'px'; cv.getContext('2d').drawImage(tmp, 0, 0);
  edVista(); desenhaSobre(); edZoomUI();
}
/* moldura de seleção, guias e máscara */
function caixa(c) { const g = $('#edCv').getContext('2d'); const [w, h] = medidas(c, g); return { w: w * c.s, h: h * c.s }; }
function desenhaSobre() {
  const so = $('#edSobre'), cv = $('#edCv'); if (!so || !cv) return;
  const d = window.devicePixelRatio || 1, z = ED.z; so.width = cv.width; so.height = cv.height; so.style.width = cv.style.width; so.style.height = cv.style.height;
  const g = so.getContext('2d'); g.scale(z * d, z * d);
  if (ED.selc && ED.selc.mask) desenhaMascara(g);
  for (const [k, v] of ED.guias) { g.strokeStyle = '#ff2fa8'; g.lineWidth = 1.5 / z; g.beginPath(); k === 'x' ? (g.moveTo(v, 0), g.lineTo(v, ED.doc.H)) : (g.moveTo(0, v), g.lineTo(ED.doc.W, v)); g.stroke(); }
  if (ED.laco?.length > 1) { g.strokeStyle = '#fff'; g.lineWidth = 2 / z; g.setLineDash([6 / z, 4 / z]); g.beginPath(); ED.laco.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.setLineDash([]); }
  const c = ED.doc.camadas[ED.sel]; atualizaDica(c);
  const fl = $('#edFlut'); if (fl) fl.hidden = !c || ED.aba === 'selecao' || ED.arr;
  if (!c || ED.aba === 'selecao' || c.trav) return;
  const { w, h } = caixa(c);
  if (fl && !fl.hidden) { const r = $('#edCv').getBoundingClientRect(), pr = $('#edPalco').getBoundingClientRect(), k = edEsc(r) / ED.z, ys = [...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => paraTela(c, sx * w / 2, sy * h / 2)[1]), paraTela(c, 0, -h / 2 - 34 / ED.z)[1]];
    /* a barrinha fica acima da bolinha de girar; sem espaço em cima, vai para baixo da camada; sem espaço nenhum, para o pé da arte */
    const oy = (r.top - pr.top) / k, alt = fl.offsetHeight || 40, cima = oy + Math.min(...ys) * ED.z - alt - 16, baixo = oy + Math.max(...ys) * ED.z + 18, lim = $('#edPalco').clientHeight - alt - 8, meia = (fl.offsetWidth || 240) / 2 + 6;
    fl.style.left = Math.max(meia, Math.min($('#edPalco').clientWidth - meia, (r.left - pr.left) / k + c.x * ED.z)) + 'px';
    fl.style.top = (cima >= 54 ? cima : Math.min(baixo, lim)) + 'px'; }
  g.save(); g.translate(c.x, c.y); g.rotate((c.rot || 0) * Math.PI / 180);
  g.strokeStyle = '#fff'; g.lineWidth = 2 / z; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 4 / z; g.strokeRect(-w / 2, -h / 2, w, h);
  const r = 9 / z; g.fillStyle = '#fff';
  for (const [x, y] of [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(0, -h / 2); g.lineTo(0, -h / 2 - 34 / z); g.stroke(); g.beginPath(); g.arc(0, -h / 2 - 34 / z, r, 0, 7); g.fill();
  g.restore();
}

function paraTela(c, lx, ly) { const a = (c.rot || 0) * Math.PI / 180; return [c.x + lx * Math.cos(a) - ly * Math.sin(a), c.y + lx * Math.sin(a) + ly * Math.cos(a)]; }
function atualizaDica(c) {
  const d = $('#edDica'); if (!d) return; let t = '';
  if (ED.aba === 'selecao') {
    const S0 = ED.selc;
    if (!c || c.t !== 'img') t = 'Toque numa imagem em <b>Camadas</b> para escolher de onde recortar';
    else if (!S0?.temAlgo) t = { ia: '<b>Toque no objeto</b> que você quer usar. Ele fica azul.', varinha: '<b>Toque numa área</b>: a varinha pega as cores parecidas', pincel: '<b>Pinte</b> sobre o que quer selecionar', laco: '<b>Contorne</b> o objeto segurando o botão do mouse', ret: '<b>Arraste</b> para desenhar o retângulo', quad: '<b>Arraste</b> para desenhar o quadrado', circ: '<b>Arraste</b> do centro para fora (Shift: oval)', tri: '<b>Arraste</b> para desenhar o triângulo', mao: '<b>Arraste</b> para mover a visão; roda do mouse aproxima' }[ED.ferr || 'ia'];
    else t = ED.modo === '-' ? 'Toque ou pinte o que <b>sobrou</b> para tirar da seleção' : 'Faltou um pedaço? <b>Toque nele</b> para somar. Sobrou? Use <b>－ Remover</b>. Pronto? Escolha abaixo à direita.';
  } else if (c) t = c.t === 'txt' ? 'Arraste para mover · <b>dois cliques</b> para editar o texto · bolinha de cima gira' : 'Arraste para mover · <b>cantos</b> mudam o tamanho · <b>bolinha de cima</b> gira · roda do mouse aproxima';
  else t = 'Toque num elemento da arte para editar, ou use a barra de baixo para acrescentar';
  d.innerHTML = t;
}
/* ---------- histórico ---------- */
function edHist() { ED.hist.push(JSON.stringify(ED.doc)); if (ED.hist.length > 60) ED.hist.shift(); ED.fut = []; }
function edDesfazer() { if (ED.hist.length < 2) return; ED.fut.push(ED.hist.pop()); ED.doc = JSON.parse(ED.hist.at(-1)); ED.sel = Math.min(ED.sel, ED.doc.camadas.length - 1); ED.cache.clear(); painelEd(); desenhaEd(); }
function edRefazer() { if (!ED.fut.length) return; const s = ED.fut.pop(); ED.hist.push(s); ED.doc = JSON.parse(s); ED.cache.clear(); painelEd(); desenhaEd(); }
let edT = null; const edMudou = (painel = false) => { clearTimeout(edT); edT = setTimeout(edHist, 350); if (painel) painelEd(); desenhaEd(); };

/* ---------- mouse no palco: mover, redimensionar, girar, ferramentas de seleção ---------- */
/* a escala vem do tamanho que a arte tem de fato na tela: com o tamanho da interface em 85%, ED.z sozinho errava a posição do mouse */
const edEsc = r => r.width / ED.doc.W || ED.z;
function ptDoc(e) { const r = $('#edCv').getBoundingClientRect(), k = edEsc(r); return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; }
function local(c, x, y) { const a = -(c.rot || 0) * Math.PI / 180, dx = x - c.x, dy = y - c.y; return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; }
function acerta(x, y) {
  for (let i = ED.doc.camadas.length - 1; i >= 0; i--) { const c = ED.doc.camadas[i]; if (!c.vis || c.trav) continue; const { w, h } = caixa(c), [lx, ly] = local(c, x, y); if (Math.abs(lx) <= w / 2 && Math.abs(ly) <= h / 2) return i; }
  return -1;
}
function ligaPalco() {
  const so = $('#edSobre');
  so.addEventListener('pointerdown', e => {
    if (!ED) return; so.setPointerCapture(e.pointerId); const [x, y] = ptDoc(e);
    if (e.button === 1 || ED.espaco || (ED.aba === 'selecao' && ED.ferr === 'mao')) { e.preventDefault(); ED.pan = { x: e.clientX, y: e.clientY, vx: ED.vx || 0, vy: ED.vy || 0 }; so.style.cursor = 'grabbing'; return; }
    if (ED.aba === 'selecao' && FORMAS_SEL[ED.ferr]) return formaDown(e, x, y);
    if (ED.aba === 'selecao') return selPointerDown(e, x, y);
    const c = ED.doc.camadas[ED.sel];
    if (c && !c.trav) {
      const { w, h } = caixa(c), [lx, ly] = local(c, x, y), tol = 16 / ED.z;
      if (Math.hypot(lx, ly + h / 2 + 34 / ED.z) < tol) { ED.arr = { m: 'gira', c }; return; }
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) if (Math.hypot(lx - sx * w / 2, ly - sy * h / 2) < tol) { ED.arr = { m: 'escala', c, s0: c.s, d0: Math.hypot(lx, ly) }; return; }
    }
    const i = acerta(x, y);
    if (i >= 0) { if (i !== ED.sel) { ED.sel = i; painelEd(); } const k = ED.doc.camadas[i]; ED.arr = { m: 'move', c: k, dx: x - k.x, dy: y - k.y }; }
    else { ED.sel = -1; painelEd(); }
    desenhaSobre();
  });
  so.addEventListener('pointermove', e => {
    if (!ED) return; const [x, y] = ptDoc(e);
    if (ED.pan) { const k = edEsc($('#edCv').getBoundingClientRect()) / ED.z; ED.vx = ED.pan.vx + (e.clientX - ED.pan.x) / k; ED.vy = ED.pan.vy + (e.clientY - ED.pan.y) / k; return edVista(); }
    if (ED.aba === 'selecao' && FORMAS_SEL[ED.ferr]) { so.style.cursor = 'crosshair'; return formaMove(e, x, y); }
    if (ED.aba === 'selecao') return selPointerMove(e, x, y);
    const A = ED.arr; if (!A) { const c = ED.doc.camadas[ED.sel]; so.style.cursor = acerta(x, y) >= 0 ? 'move' : 'default'; if (c) { const { w, h } = caixa(c), [lx, ly] = local(c, x, y), tol = 16 / ED.z; if (Math.hypot(lx, ly + h / 2 + 34 / ED.z) < tol) so.style.cursor = 'grab'; else if ([[-1, -1], [1, -1], [1, 1], [-1, 1]].some(([sx, sy]) => Math.hypot(lx - sx * w / 2, ly - sy * h / 2) < tol)) so.style.cursor = 'nwse-resize'; } return; }
    const c = A.c, { W, H } = ED.doc; ED.guias = [];
    if (A.m === 'move') {
      let nx = x - A.dx, ny = y - A.dy; const t = 10 / ED.z;
      /* encaixe: centro, terços, margens de 8% e bordas/centros das outras camadas; o centro e as bordas da camada se encaixam */
      const { w: cw, h: ch } = caixa(c), ox = [0, -cw / 2, cw / 2], oy = [0, -ch / 2, ch / 2];
      const lx = [W / 2, W / 3, 2 * W / 3, W * .08, W * .92], ly = [H / 2, H / 3, 2 * H / 3, H * .08, H * .92];
      for (const o of ED.doc.camadas) if (o !== c && o.vis !== false && !o.base) { const b = caixa(o); lx.push(o.x, o.x - b.w / 2, o.x + b.w / 2); ly.push(o.y, o.y - b.h / 2, o.y + b.h / 2); }
      const enc = (v, L, O) => { let m = null; for (const l of L) for (const d of O) { const e = Math.abs(v + d - l); if (e < t && (!m || e < m.e)) m = { e, v: l - d, l }; } return m; };
      const ex = enc(nx, lx, ox), ey = enc(ny, ly, oy);
      if (ex) { nx = ex.v; ED.guias.push(['x', ex.l]); } if (ey) { ny = ey.v; ED.guias.push(['y', ey.l]); }
      c.x = nx; c.y = ny;
    } else if (A.m === 'escala') { const [lx, ly] = local(c, x, y); c.s = Math.max(.03, A.s0 * Math.hypot(lx, ly) / A.d0); }
    else if (A.m === 'gira') { let a = Math.atan2(y - c.y, x - c.x) * 180 / Math.PI + 90; for (const s of [0, 90, 180, -90, -180, 270]) if (Math.abs(a - s) < 4) a = s; c.rot = Math.round(a * 10) / 10; }
    desenhaEd();
  });
  const solta = e => { if (!ED) return; if (ED.pan) { ED.pan = null; so.style.cursor = ''; return; } if (ED.aba === 'selecao' && ED.forma) return formaUp(e); if (ED.aba === 'selecao') return selPointerUp(e); if (ED.arr) { ED.arr = null; ED.guias = []; edMudou(); painelEd(); } };
  so.addEventListener('pointerup', solta); so.addEventListener('pointercancel', solta);
  so.addEventListener('dblclick', e => { const c = ED?.doc.camadas[ED.sel]; if (c?.t === 'txt') { ED.aba = 'texto'; painelEd(); setTimeout(() => $('#edTxt')?.focus(), 30); } });
  so.addEventListener('wheel', e => { if (ED && (ED.aba === 'selecao' || e.ctrlKey)) { e.preventDefault(); return edZoomEm(e.deltaY < 0 ? 1.15 : 1 / 1.15, e); } if (!ED || ED.aba === 'selecao') return; const c = ED.doc.camadas[ED.sel]; if (!c || c.trav) return; e.preventDefault(); c.s = Math.max(.03, c.s * (e.deltaY < 0 ? 1.05 : .95)); edMudou(); }, { passive: false });
  new ResizeObserver(() => desenhaEd()).observe($('#edPalco'));
}

/* ============================================================
   SELEÇÃO DE OBJETOS
   máscara = clique inteligente (pontos + e −) seguido dos
   retoques (varinha, pincel, laço) — tudo refeito em ordem,
   para poder desfazer qualquer passo e ajustar a qualquer hora.
   ============================================================ */
/* a IA mora em src/recorte-ia.js e roda num processo à parte: enquanto ela olha a imagem, o programa continua respondendo */
const SAM = { ia: null, n: 0, esp: new Map(), chaves: new Map(), emb: new Map() };
function samLiga() {
  return SAM.ia ||= new Promise(res => {
    const direto = () => import('./recorte-ia.js').then(m => (f, a) => m[f](a));
    try {
      const W = new Worker(urlAbs('recorte-ia.js'), { type: 'module' }); let abriu = false;
      const cai = () => { W.terminate(); clearTimeout(SAM.prazo); if (!abriu) { abriu = true; return res(direto()); } SAM.ia = null; SAM.emb.clear(); SAM.esp.forEach(p => p[1](new Error('a IA parou'))); SAM.esp.clear(); };
      W.onerror = cai; setTimeout(() => { if (!abriu) cai(); }, 15000);
      W.onmessage = ({ data }) => {
        clearTimeout(SAM.prazo);
        if (data.id === -1) { if (data.placa) SAM.prazo = setTimeout(() => { localStorage.recorteSemPlaca = '1'; cai(); }, 25000); return; } /* a placa não respondeu: recomeça no processador, e fica assim */
        if (!data.id) { if (abriu) return; abriu = true; return res((f, a) => new Promise((ok, no) => { SAM.esp.set(++SAM.n, [ok, no]); W.postMessage({ id: SAM.n, f, a }); })); }
        const p = SAM.esp.get(data.id); SAM.esp.delete(data.id); if (p) data.erro ? p[1](new Error(data.erro)) : p[0](data.r); };
    } catch (e) { res(direto()); }
  });
}
const samPede = async (f, a) => (await samLiga())(f, a);
function aviso(t) { const a = $('#edAviso'); if (!a) return; a.hidden = !t; a.innerHTML = t || ''; }
/* prepara a camada para seleção: cópia de trabalho com no máximo 1600 px */
async function iniciaSelecao() {
  const c = ED.doc.camadas[ED.sel];
  if (!c || c.t !== 'img') { ED.selc = null; return; }
  if (ED.selc?.id === c.id && ED.selc.src === c.src) return;
  const im = await imgDe(c), k = Math.min(1, 1600 / Math.max(im.width, im.height)), w = Math.round(im.width * k), h = Math.round(im.height * k);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h);
  ED.selc = { id: c.id, src: c.src, w, h, k, cv, px: g.getImageData(0, 0, w, h).data, pts: [], ops: [], inv: false, suave: 0, borda: 0, mask: null, ia: null };
  /* o "olhar" da IA sobre a imagem é calculado uma vez e fica guardado */
  if (ED.ferr === 'ia') preparaIA();
}
async function preparaIA(outra) {
  const S0 = ED.selc; if (!S0 || S0.embs) return S0?.embs;
  if (!SAM.chaves.has(S0.src)) SAM.chaves.set(S0.src, SAM.chaves.size + 1);
  S0.chave = SAM.chaves.get(S0.src);
  aviso('<b>Preparando a seleção inteligente…</b><br><span>Alguns segundos na primeira vez de cada imagem. Pode clicar no objeto ou usar outra ferramenta enquanto isso.</span>');
  try {
    if (!SAM.emb.has(S0.src)) SAM.emb.set(S0.src, samPede('olhar', { chave: S0.chave, px: S0.px, w: S0.w, h: S0.h, semPlaca: localStorage.recorteSemPlaca === '1' }));
    const r = await SAM.emb.get(S0.src); S0.embs = true; if (r?.falhou) localStorage.recorteSemPlaca = '1'; /* não perde tempo com ela da próxima vez */
  } catch (e) { console.warn(e); SAM.emb.delete(S0.src); if (!outra && ED?.selc === S0) return preparaIA(true); toast('A seleção inteligente não carregou; use a varinha, o pincel ou o laço'); }
  if (ED?.selc === S0) aviso('');
  return S0.embs;
}
async function iaMascara() {
  const S0 = ED.selc; if (!S0.pts.length) { S0.ia = null; S0.opcoes = null; S0.nivel = null; return; }
  if (!(await preparaIA()) || ED?.selc !== S0 || !S0.pts.length) return;
  const vez = S0.vez = (S0.vez || 0) + 1; let r;
  try {
    const pede = () => samPede('clicar', { chave: S0.chave, pts: S0.pts, w: S0.w, h: S0.h });
    r = await pede(); if (!r) { S0.embs = null; SAM.emb.delete(S0.src); if (!(await preparaIA())) return; r = await pede(); } /* a imagem já tinha saído da memória da IA */
  } catch (e) { console.warn(e); S0.embs = null; SAM.emb.delete(S0.src); toast('O recorte inteligente falhou; tente de novo ou use a varinha'); return; }
  if (!r || ED?.selc !== S0 || vez !== S0.vez || !S0.pts.length) return; /* chegou outro clique depois deste */
  S0.opcoes = r.opcoes; S0.notas = r.notas;
  if (S0.nivel == null || S0.pts.length === 1) S0.nivel = r.notas.indexOf(Math.max(...r.notas));
  S0.ia = S0.opcoes[S0.nivel];
}
/* varinha: cresce a partir do clique pela cor parecida (Lab), parando nas bordas fortes */
function varinha(S0, x0, y0, tol) {
  const { w, h, px } = S0, n = w * h, out = new Uint8Array(n), lab = i => { const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2]; return [.299 * r + .587 * g + .114 * b, r - g, (r + g) / 2 - b]; };
  const s = y0 * w + x0, L0 = lab(s), lim = tol * tol * 3.2, fila = [s]; out[s] = 255;
  while (fila.length) {
    const i = fila.pop(), x = i % w, y = (i / w) | 0;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]) {
      if (j < 0 || out[j]) continue; const L = lab(j), dd = (L[0] - L0[0]) ** 2 + (L[1] - L0[1]) ** 2 * .6 + (L[2] - L0[2]) ** 2 * .6;
      if (dd <= lim) { out[j] = 255; fila.push(j); }
    }
  }
  return out;
}
function pincel(m, w, h, pts, r, val) {
  for (let k = 0; k < pts.length; k++) {
    const [ax, ay] = pts[k], [bx, by] = pts[Math.max(0, k - 1)], passos = Math.max(1, Math.ceil(Math.hypot(ax - bx, ay - by) / (r / 3)));
    for (let p = 0; p <= passos; p++) { const cx = bx + (ax - bx) * p / passos, cy = by + (ay - by) * p / passos;
      for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(h - 1, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(w - 1, cx + r); x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) m[y * w + x] = val; }
  }
}
function laco(m, w, h, pts, val) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill();
  const d = g.getImageData(0, 0, w, h).data; for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 127) m[i] = val;
}
function morfo(m, w, h, r, cresce) {
  if (!r) return m; let o = m;
  for (let k = 0; k < r; k++) { const n = new Uint8Array(o); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, v = o[i]; if (cresce ? v : !v) continue; const viz = (x && o[i - 1]) || (x < w - 1 && o[i + 1]) || (y && o[i - w]) || (y < h - 1 && o[i + w]); const viz0 = (x && !o[i - 1]) || (x < w - 1 && !o[i + 1]) || (y && !o[i - w]) || (y < h - 1 && !o[i + w]); if (cresce && viz) n[i] = 255; if (!cresce && viz0) n[i] = 0; } o = n; }
  return o;
}
/* aplica tudo em ordem e gera a máscara final (0–255, com borda suave) */
function recalcula() {
  const S0 = ED.selc; if (!S0) return; const { w, h } = S0;
  let m = S0.ia ? new Uint8Array(S0.ia) : new Uint8Array(w * h);
  for (const op of S0.ops) {
    const val = op.modo === '-' ? 0 : 255;
    if (op.tipo === 'varinha') { const v = varinha(S0, op.x, op.y, op.tol); for (let i = 0; i < v.length; i++) if (v[i]) m[i] = val; }
    else if (op.tipo === 'pincel') pincel(m, w, h, op.pts, op.r, val);
    else if (op.tipo === 'laco') laco(m, w, h, op.pts, val);
  }
  if (S0.borda) m = morfo(m, w, h, Math.abs(S0.borda), S0.borda > 0);
  if (S0.inv) for (let i = 0; i < m.length; i++) m[i] = 255 - m[i];
  S0.mask = m; S0.temAlgo = m.some(v => v);
  /* versão com borda suave para recortar */
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), id = g.createImageData(w, h);
  for (let i = 0; i < m.length; i++) { id.data[i * 4 + 3] = m[i]; } g.putImageData(id, 0, 0);
  { /* mesmo sem suavizar, a borda sai sem serrilhado */ const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const g2 = c2.getContext('2d'); g2.filter = `blur(${S0.suave || .7}px)`; g2.drawImage(c, 0, 0); S0.alfa = c2; }
  /* desenho da máscara na tela: interior azulado e contorno */
  const v = document.createElement('canvas'); v.width = w; v.height = h; const gv = v.getContext('2d'), iv = gv.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, on = m[i]; const borda = on && ((x && !m[i - 1]) || (x < w - 1 && !m[i + 1]) || (y && !m[i - w]) || (y < h - 1 && !m[i + w]));
    if (borda) { const q = ((x + y) >> 2) & 1; iv.data.set(q ? [255, 255, 255, 255] : [20, 20, 20, 255], i * 4); } else if (on) iv.data.set([70, 150, 255, 95], i * 4); else iv.data.set([0, 0, 0, 115], i * 4); }
  gv.putImageData(iv, 0, 0); S0.ver = v;
}
function desenhaMascara(g) {
  const S0 = ED.selc, c = ED.doc.camadas.find(x => x.id === S0.id); if (!c || !S0.ver) return;
  g.save(); g.translate(c.x, c.y); g.rotate((c.rot || 0) * Math.PI / 180); g.scale(c.s * (c.flip ? -1 : 1), c.s);
  const im = ED.imgs.get(c.src); g.imageSmoothingEnabled = false; g.drawImage(S0.ver, -im.width / 2, -im.height / 2, im.width, im.height); g.restore();
  for (const [x, y, l] of S0.pts) { const [dx, dy] = paraDoc(c, x, y); g.fillStyle = l ? '#2fd07a' : '#ff4d4d'; g.strokeStyle = '#fff'; g.lineWidth = 2 / ED.z; g.beginPath(); g.arc(dx, dy, 7 / ED.z, 0, 7); g.fill(); g.stroke(); }
}
function paraCamada(c, x, y) { const im = ED.imgs.get(c.src), S0 = ED.selc, [lx, ly] = local(c, x, y); return [((lx / c.s) * (c.flip ? -1 : 1) + im.width / 2) * S0.k, (ly / c.s + im.height / 2) * S0.k]; }
function paraDoc(c, px, py) { const im = ED.imgs.get(c.src), S0 = ED.selc, lx = (px / S0.k - im.width / 2) * c.s * (c.flip ? -1 : 1), ly = (py / S0.k - im.height / 2) * c.s, a = (c.rot || 0) * Math.PI / 180; return [c.x + lx * Math.cos(a) - ly * Math.sin(a), c.y + lx * Math.sin(a) + ly * Math.cos(a)]; }
async function selPointerDown(e, x, y) {
  const c = ED.doc.camadas[ED.sel]; if (!c || c.t !== 'img') return toast('Escolha uma imagem em Camadas para selecionar');
  await iniciaSelecao(); const S0 = ED.selc; const [px, py] = paraCamada(c, x, y).map(Math.round);
  if (px < 0 || py < 0 || px >= S0.w || py >= S0.h) return;
  const modo = (e.altKey || ED.modo === '-') ? '-' : '+';
  if (ED.ferr === 'ia') { S0.pts.push([px, py, modo === '+' ? 1 : 0]); S0.passos = [...(S0.passos || []), 'p']; aviso('<b>Selecionando…</b>'); await iaMascara(); if (ED?.selc !== S0) return; aviso(''); recalcula(); desenhaSobre(); painelEd(); }
  else if (ED.ferr === 'varinha') { S0.ops.push({ tipo: 'varinha', x: px, y: py, tol: ED.tol, modo }); S0.passos = [...(S0.passos || []), 'o']; recalcula(); desenhaSobre(); painelEd(); }
  else if (ED.ferr === 'pincel') { ED.traco = { tipo: 'pincel', pts: [[px, py]], r: ED.raio * S0.k / c.s, modo }; S0.ops.push(ED.traco); S0.passos = [...(S0.passos || []), 'o']; recalcula(); desenhaSobre(); }
  else if (ED.ferr === 'laco') { ED.laco = [[x, y]]; ED.traco = { tipo: 'laco', pts: [[px, py]], modo }; }
}
function selPointerMove(e, x, y) {
  const so = $('#edSobre'); so.style.cursor = ED.ferr === 'pincel' ? 'none' : 'crosshair';
  if (ED.ferr === 'pincel') { desenhaSobre(); const g = so.getContext('2d'), d = window.devicePixelRatio || 1; g.save(); g.setTransform(ED.z * d, 0, 0, ED.z * d, 0, 0); g.strokeStyle = '#fff'; g.lineWidth = 1.5 / ED.z; g.beginPath(); g.arc(x, y, ED.raio, 0, 7); g.stroke(); g.restore(); }
  if (!ED.traco || !(e.buttons & 1)) return; const c = ED.doc.camadas[ED.sel], [px, py] = paraCamada(c, x, y);
  ED.traco.pts.push([px, py]);
  if (ED.traco.tipo === 'laco') { ED.laco.push([x, y]); desenhaSobre(); }
  else if (!ED.tPin) ED.tPin = setTimeout(() => { if (!ED) return; ED.tPin = 0; if (ED.selc) { recalcula(); desenhaSobre(); } }, 40); /* a pintura aparece enquanto o mouse anda */
}
function selPointerUp() { if (!ED.traco) return; if (ED.traco.tipo === 'laco') { if (ED.traco.pts.length > 2) { ED.selc.ops.push(ED.traco); ED.selc.passos = [...(ED.selc.passos || []), 'o']; } ED.laco = null; } ED.traco = null; recalcula(); desenhaSobre(); painelEd(); }
async function desfazPasso() { const S0 = ED.selc; if (!S0?.passos?.length) return; const p = S0.passos.pop(); if (p === 'p') { S0.pts.pop(); await iaMascara(); if (ED?.selc !== S0) return; } else S0.ops.pop(); recalcula(); desenhaSobre(); painelEd(); }
/* resultado da seleção */
async function usarSelecao(acao) {
  const S0 = ED.selc, c = ED.doc.camadas.find(x => x.id === S0?.id); if (!c || !S0.temAlgo) return toast('Selecione algo primeiro');
  const im = await imgDe(c), W = im.width, H = im.height;
  const alfa = document.createElement('canvas'); alfa.width = W; alfa.height = H; const ga = alfa.getContext('2d'); ga.imageSmoothingQuality = 'high'; ga.drawImage(S0.alfa, 0, 0, W, H);
  const corta = manter => { const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = manter ? 'destination-in' : 'destination-out'; g.drawImage(alfa, 0, 0); return o; };
  const apara = cv => { const g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data; let x0 = cv.width, y0 = cv.height, x1 = 0, y1 = 0; for (let y = 0; y < cv.height; y += 2) for (let x = 0; x < cv.width; x += 2) if (d[(y * cv.width + x) * 4 + 3] > 8) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 <= x0) return { cv, ox: 0, oy: 0 }; x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(cv.width, x1 + 4); y1 = Math.min(cv.height, y1 + 4); const o = document.createElement('canvas'); o.width = x1 - x0; o.height = y1 - y0; o.getContext('2d').drawImage(cv, -x0, -y0); return { cv: o, ox: (x0 + o.width / 2) - cv.width / 2, oy: (y0 + o.height / 2) - cv.height / 2 }; };
  const novaDe = (cv, nome) => { const { cv: o, ox, oy } = apara(cv), a = (c.rot || 0) * Math.PI / 180, dx = ox * c.s * (c.flip ? -1 : 1), dy = oy * c.s; return { id: edId(), t: 'img', nome, src: o.toDataURL('image/png'), x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a), s: c.s, rot: c.rot || 0, flip: c.flip, aj: {}, vis: true, sombra: false }; };
  const i = ED.doc.camadas.indexOf(c);
  if (acao === 'copiar' || acao === 'ajustar') { const n = novaDe(corta(true), 'Objeto ' + (ED.doc.camadas.filter(x => /^Objeto/.test(x.nome)).length + 1)); ED.doc.camadas.splice(i + 1, 0, n); ED.sel = i + 1; }
  else if (acao === 'recortar') { const n = novaDe(corta(true), 'Objeto recortado'); c.src = corta(false).toDataURL('image/png'); ED.doc.camadas.splice(i + 1, 0, n); ED.sel = i + 1; }
  else if (acao === 'fundo') { const n = novaDe(corta(true), c.daObra ? (c.nome || 'Objeto') : 'Objeto'); ED.doc.camadas.splice(i, 1, n); ED.sel = i; }
  else if (acao === 'apagar') { c.src = corta(false).toDataURL('image/png'); }
  else if (acao === 'circulo') {
    /* adesivo: a figura sai de um círculo da cor do fundo da obra, com contorno branco */
    const ob = corta(true), { cv: tr, ox, oy } = apara(ob), bw = tr.width, bh = tr.height;
    const fu = corta(false).getContext('2d').getImageData(0, 0, W, H).data; let r = 0, g2 = 0, b = 0, n = 0; for (let k = 0; k < fu.length; k += 4 * 37) if (fu[k + 3] > 200) { r += fu[k]; g2 += fu[k + 1]; b += fu[k + 2]; n++; }
    const cor = n ? `rgb(${r / n | 0},${g2 / n | 0},${b / n | 0})` : '#2f6fb0';
    const L0 = ox + W / 2 - bw / 2, T0 = oy + H / 2 - bh / 2, R = Math.min(bw * .56, bh * .42), cx = L0 + bw / 2, cy = T0 + bh - R, pad = Math.ceil(Math.max(W, H) * .03);
    const F = document.createElement('canvas'); F.width = W + pad * 2; F.height = H + pad * 2; const gf = F.getContext('2d'); gf.translate(pad, pad);
    gf.fillStyle = cor; gf.beginPath(); gf.arc(cx, cy, R, 0, 7); gf.fill();
    gf.save(); gf.beginPath(); gf.arc(cx, cy, R, 0, 7); gf.rect(-pad, -pad, W + pad * 2, cy - R * .55 + pad); gf.clip(); gf.drawImage(ob, 0, 0); gf.restore();
    const sil = document.createElement('canvas'); sil.width = F.width; sil.height = F.height; const gs = sil.getContext('2d'); gs.drawImage(F, 0, 0); gs.globalCompositeOperation = 'source-in'; gs.fillStyle = '#fff'; gs.fillRect(0, 0, F.width, F.height);
    const O = document.createElement('canvas'); O.width = F.width; O.height = F.height; const go = O.getContext('2d'), e = Math.max(3, Math.max(W, H) * .012);
    for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; go.drawImage(sil, Math.cos(a) * e, Math.sin(a) * e); }
    go.drawImage(F, 0, 0);
    const big = document.createElement('canvas'); big.width = W; big.height = H; /* novaDe espera as medidas da imagem: compensamos a margem */
    const { cv: o2, ox: ox2, oy: oy2 } = apara(O), a = (c.rot || 0) * Math.PI / 180, dx = ox2 * c.s * (c.flip ? -1 : 1), dy = oy2 * c.s;
    const nv = { id: edId(), t: 'img', nome: 'Figura no círculo', src: o2.toDataURL('image/png'), x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a), s: c.s, rot: c.rot || 0, flip: c.flip, aj: {}, vis: true, sombra: true };
    ED.doc.camadas.splice(i + 1, 0, nv); ED.sel = i + 1;
  }
  ED.cache.delete(c.id); ED.selc = null; ED.aba = acao === 'ajustar' ? 'ajustar' : 'mover'; edHist();
  $$('.edbarra button').forEach(b => b.classList.toggle('on', b.dataset.k === ED.aba)); painelEd(); desenhaEd();
  toast({ copiar: 'Objeto copiado para uma nova camada: mova, aumente ou ajuste à vontade', ajustar: 'Agora os ajustes valem só para o objeto', recortar: 'Objeto recortado para uma nova camada', fundo: 'Pronto! Arraste o objeto, mude o tamanho nos cantos e gire na bolinha de cima', apagar: 'Seleção apagada', circulo: 'Figura no círculo criada: arraste, aumente ou esconda a obra de trás em Camadas' }[acao]);
}

/* ---------- painel lateral ---------- */
const sl = (k, n, a, b, v, f = 'aj') => `<label class="edsl"><span>${n}<b>${v > 0 && f === 'aj' && k !== 'op' && k !== 'desf' && k !== 'vinh' ? '+' : ''}${v}</b></span><input type="range" min="${a}" max="${b}" value="${v}" data-edv="${f}:${k}"></label>`;
function painelEd() {
  const el = $('#edPainel'); if (!el || !ED) return;
  const c = ED.doc.camadas[ED.sel], A = ED.aba; let h = '';
  const precisa = t => !c || (t && c.t !== t) ? `<p class="edvazio">${t === 'img' ? 'Toque numa imagem da arte (ou escolha em Camadas) para editar.' : t === 'txt' ? 'Toque num texto da arte, ou crie um novo.' : 'Toque num elemento da arte.'}</p>` : '';
  if (A === 'mover') {
    const passosAberto = ED.passosAberto ?? true;
    h = `<h3>Montar a arte</h3><p class="edsub">As linhas rosa mostram o centro.</p>
      <details class="edpassos"${passosAberto ? ' open' : ''}><summary><b>Colagem em 3 passos</b></summary><ol><li><button data-ed="aba" data-k="obra">▣ Escolha uma obra</button></li><li>Toque no objeto dentro dela</li><li>Clique em <b>Usar só este objeto</b> e posicione</li></ol></details>
      ${c ? `<p class="edsub">Selecionado: <b>${esc(c.t === 'txt' ? (c.texto || '').slice(0, 30) : c.nome || 'Imagem')}</b></p><div class="edlinha"><button data-ed="aba" data-k="${c.t === 'txt' ? 'texto' : 'ajustar'}">${c.t === 'txt' ? 'Editar texto' : 'Ajustar cores'}</button>${c.t === 'img' ? '<button data-ed="aba" data-k="selecao">Recortar parte</button>' : ''}<button data-ed="centralizar">Centralizar</button></div>` : ''}`;
  } else if (A === 'ajustar') {
    h = `<h3>Ajustar</h3>` + (precisa() || `<p class="edsub">${esc(c.nome || '')}</p>${c.t === 'img' ? `<h4>Filtros</h4><div class="edfiltros linha1">${ED_FILTROS.map(([n], i) => `<button data-ed="filtro" data-i="${i}" class="${ED.ultFiltro === i ? 'on' : ''}"><canvas data-edfil="${i}" width="84" height="84"></canvas><span>${n}</span></button>`).join('')}</div><h4>Ajustes finos</h4>` : ''}${ED_AJ.filter(([k]) => c.t === 'img' || k === 'op').map(([k, n, a, b]) => sl(k, n, a, b, c.aj[k] ?? (k === 'op' ? 100 : 0))).join('')}
      <div class="edlinha"><button data-ed="girar" data-v="-90">⟲ 90°</button><button data-ed="girar" data-v="90">⟳ 90°</button><button data-ed="espelhar">⇋ Espelhar</button></div>
      <div class="edlinha"><button data-ed="centralizar">Centralizar</button><button data-ed="preencher">Preencher a arte</button>${c.t === 'img' ? `<button data-ed="sombraImg" class="${c.sombra ? 'on' : ''}">Sombra</button>` : ''}</div>
      <label class="edsl"><span>Mistura</span><select data-edv="c:blend">${[['', 'Normal'], ['multiply', 'Multiplicar'], ['screen', 'Clarear'], ['overlay', 'Sobrepor'], ['soft-light', 'Luz suave'], ['luminosity', 'Luminosidade']].map(([v, n]) => `<option value="${v}" ${(c.blend || '') === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="edzerar" data-ed="zerarAj">Voltar ao original</button>`);
  } else if (A === 'filtros') {
    h = `<h3>Filtros</h3>` + (precisa('img') || `<div class="edfiltros">${ED_FILTROS.map(([n], i) => `<button data-ed="filtro" data-i="${i}"><canvas data-edfil="${i}" width="84" height="84"></canvas><span>${n}</span></button>`).join('')}</div>${sl('forca', 'Intensidade', 0, 100, ED.forca ?? 100, 'ed')}`);
  } else if (A === 'texto') {
    const t = c?.t === 'txt' ? c : null;
    h = `<h3>Texto</h3><button class="edpri" data-ed="novoTxt">+ Novo texto</button><div class="edmodelos"><button data-ed="modeloTxt" data-m="titulo">T Título</button><button data-ed="modeloTxt" data-m="citacao">❝ Citação</button><button data-ed="modeloTxt" data-m="credito">— Crédito</button></div>` + (!t ? '<p class="edvazio">Toque num texto da arte para editá-lo.</p>' : `
      <textarea id="edTxt" data-edv="c:texto" rows="4" spellcheck="true" lang="pt-BR">${esc(t.texto)}</textarea>
      <div class="edfontes">${ED_FONTES.map(([n, f, p, it, g]) => (g ? `<b class="edfg">${g}</b>` : '') + `<button data-ed="fonte" data-f="${f}" data-p="${p}" data-it="${it ? 1 : ''}" class="${t.fonte === f && (t.peso || 500) === p ? 'on' : ''}" style="font-family:'${f}';font-weight:${p};${it ? 'font-style:italic' : ''}">${n}</button>`).join('')}</div>
      <div class="edcores">${ED_CORES.map(x => `<button data-ed="corTxt" data-v="${x}" style="background:${x}" class="${t.cor === x ? 'on' : ''}" aria-label="Cor ${x}"></button>`).join('')}<input type="color" data-edv="c:cor" value="${t.cor}"></div>
      <div class="edseg"><button data-ed="alin" data-v="left" class="${t.alin === 'left' ? 'on' : ''}">≡ Esq.</button><button data-ed="alin" data-v="center" class="${(t.alin || 'center') === 'center' ? 'on' : ''}">≡ Centro</button><button data-ed="alin" data-v="right" class="${t.alin === 'right' ? 'on' : ''}">≡ Dir.</button></div>
      <div class="edseg">${[['nenhum', 'Sem fundo'], ['suave', 'Fundo suave'], ['solido', 'Fundo sólido'], ['veu', 'Véu']].map(([v, n]) => `<button data-ed="fundoTxt" data-v="${v}" class="${(t.fundo || 'nenhum') === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      ${t.fundo === 'suave' || t.fundo === 'solido' ? `<div class="edcores">${ED_CORES.map(x => `<button data-ed="corFundoTxt" data-v="${x}" style="background:${x}" class="${t.corFundo === x ? 'on' : ''}"></button>`).join('')}<input type="color" data-edv="c:corFundo" value="${/^#[0-9a-f]{6}$/i.test(t.corFundo || '') ? t.corFundo : '#ffffff'}"></div>` : ''}
      ${sl('tam', 'Tamanho', 24, 220, Math.round(t.tam), 'c')}${sl('larg', 'Largura da caixa', 200, 1080, Math.round(t.larg), 'c')}${sl('esp', 'Espaço entre letras', -4, 30, t.esp || 0, 'c')}${sl('lh', 'Entrelinha', 90, 180, Math.round((t.lh || 1.16) * 100), 'c')}
      <div class="edlinha"><button data-ed="italico" class="${t.ital ? 'on' : ''}"><i>Itálico</i></button><button data-ed="sombraTxt" class="${t.sombra ? 'on' : ''}">Sombra</button><button data-ed="brilhoTxt" class="${t.brilho ? 'on' : ''}">Brilho</button></div>`);
  } else if (A === 'selecao') {
    const S0 = ED.selc, ok = c?.t === 'img';
    h = `<h3>Recortar um objeto</h3>` + (!ok ? '<p class="edvazio">Escolha uma imagem (toque nela em Camadas) para selecionar um objeto dentro dela.</p>' : `
      <p class="edsub">1. Escolha como selecionar · 2. Toque no objeto · 3. Use o resultado</p>
      <div class="edferr">${[['ia', '✦', 'Clique inteligente', 'Toque no objeto: ele é selecionado inteiro'], ['varinha', '⁂', 'Varinha', 'Seleciona a área de cor parecida'], ['pincel', '●', 'Pincel', 'Pinte para acrescentar ou tirar'], ['laco', '◌', 'Laço', 'Contorne à mão'], ['ret', '▭', 'Retângulo', 'Arraste para recortar um retângulo'], ['quad', '□', 'Quadrado', 'Arraste para recortar um quadrado'], ['circ', '○', 'Círculo', 'Arraste para recortar um círculo (Shift: oval)'], ['tri', '△', 'Triângulo', 'Arraste para recortar um triângulo'], ['mao', '✋', 'Mão', 'Arraste para mover a visão (ou segure Espaço)']].map(([k, i, n, d]) => `<button data-ed="ferr" data-k="${k}" class="${ED.ferr === k ? 'on' : ''}" title="${d}"><i>${i}</i><b>${n}</b><span>${d}</span></button>`).join('')}</div>
      <div class="edseg grande"><button data-ed="modo" data-v="+" class="${ED.modo !== '-' ? 'on mais' : ''}">＋ Adicionar</button><button data-ed="modo" data-v="-" class="${ED.modo === '-' ? 'on menos' : ''}">－ Remover</button></div>
      <p class="edsub">Dica: segure <b>Alt</b> para remover sem trocar o modo.</p>
      ${ED.ferr === 'pincel' ? sl('raio', 'Tamanho do pincel', 4, 160, ED.raio, 'ed') : ''}${ED.ferr === 'varinha' ? sl('tol', 'Tolerância de cor', 4, 90, ED.tol, 'ed') : ''}
      ${S0?.opcoes ? `<div class="edsub">Tamanho da seleção</div><div class="edseg">${['Parte', 'Objeto', 'Tudo'].map((n, i) => `<button data-ed="nivel" data-i="${i}" class="${S0.nivel === i ? 'on' : ''}">${n}</button>`).join('')}</div>` : ''}
      ${S0 ? `${sl('suave', 'Suavizar a borda', 0, 12, S0.suave || 0, 'sel')}${sl('borda', 'Encolher ↔ crescer', -10, 10, S0.borda || 0, 'sel')}
      <div class="edlinha"><button data-ed="passoAtras" ${S0.passos?.length ? '' : 'disabled'}>↶ Desfazer passo</button><button data-ed="inverter" class="${S0.inv ? 'on' : ''}">Inverter</button><button data-ed="limparSel">Limpar</button></div>` : ''}
      <h4>Usar a seleção</h4>
      <div class="edacoes eduso ${S0?.temAlgo ? '' : 'off'}"><button data-ed="usaSel" data-v="copiar" class="edpri"><b>⧉ Destacar o objeto</b><span>Copia para uma camada nova, por cima; a imagem continua inteira. Depois mova, aumente ou ajuste a cor em Ajustar.</span></button><button data-ed="usaSel" data-v="fundo"><b>✂ Só o objeto, sem o fundo</b><span>Fica apenas o objeto; o resto da imagem some (colagem).</span></button><button data-ed="usaSel" data-v="apagar"><b>⌫ Apagar o objeto</b><span>Tira o objeto da imagem e deixa o resto.</span></button><button data-ed="usaSel" data-v="circulo"><b>◯ Figura saindo do círculo</b><span>Efeito: a imagem num círculo, com o objeto ultrapassando a borda.</span></button></div>`);
  } else if (A === 'obra') {
    const p = ED.post, doPost = ED.qObra ? [] : p.obras || [], jaQ = new Set(doPost.map(i => AMP[OBRAS_AMP[i]]?.q)), lista = [...doPost.map(i => { const q = AMP[OBRAS_AMP[i]]?.q; return { n: OBRAS[i][0], a: OBRAS[i][1], k: 'c' + i, mini: q && `miniaturas/${q}.webp` }; }), ...(typeof AMP !== 'undefined' ? (ED.qObra ? procuraObras(ED.qObra).map(x => x[0]) : AMP.filter(o => !o.dup && !jaQ.has(o.q) && (p.temas || []).some(t => o.temas.includes(t))).slice(0, 40)).map(o => ({ n: o.t, a: o.artista, k: 'a' + o.q, mini: `miniaturas/${o.q}.webp` })) : [])];
    h = `<h3>Obra do acervo</h3><input id="edQObra" placeholder="Buscar obra, artista ou tema…" value="${esc(ED.qObra || '')}"><p class="edsub">Toque para pôr na arte. Depois use <b>Recortar</b> para recortar um objeto da obra.</p>
      <div class="edobras">${lista.map(o => `<button data-ed="addObra" data-k="${esc(o.k)}" class="${infoObra(o.k).livre ? '' : 'protegida'}" title="${esc(o.n + ' — ' + o.a)}${infoObra(o.k).livre ? '' : ' (protegida: só inspiração)'}">${o.mini ? `<img src="${o.mini}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'semimg',textContent:'▣'}))">` : '<span class="semimg">▣</span>'}<b>${esc(o.n.slice(0, 40))}</b><span>${esc(o.a)}</span></button>`).join('') || '<p class="edvazio">Nada encontrado.</p>'}</div>`;
  } else if (A === 'imagem') {
    h = `<h3>Imagem</h3><button class="edpri" data-ed="addArq">Escolher imagem do computador</button><p class="edsub">Também dá para arrastar uma imagem para cima da arte. Fotos, ilustrações do Gemini e PNG sem fundo viram camadas.</p><h4>Formas</h4><div class="edlinha">${[['retangulo', '▭ Retângulo'], ['circulo', '◯ Círculo'], ['triangulo', '△ Triângulo'], ['linha', '— Linha'], ['separador', '─✦─ Separador']].map(([k, n]) => `<button data-ed="addForma" data-v="${k}">${n}</button>`).join('')}</div>` + (c?.t === 'forma' ? `<div class="edcores">${ED_CORES.map(x => `<button data-ed="corForma" data-v="${x}" style="background:${x}" class="${c.cor === x ? 'on' : ''}"></button>`).join('')}<input type="color" data-edv="c:cor" value="${c.cor}"></div>${sl('w', 'Largura', 10, 1080, Math.round(c.w), 'c')}${sl('h', 'Altura', 4, 1920, Math.round(c.h), 'c')}${c.forma === 'retangulo' ? sl('raio', 'Cantos arredondados', 0, 200, c.raio || 0, 'c') : ''}` : '');
    if (c?.t !== 'forma') h = h.replace(/<div class="edcores">[\s\S]*$/, '');
  } else if (A === 'camadas') {
    h = `<h3>Camadas</h3><p class="edsub">A de cima aparece na frente. Arraste para reordenar.</p><div class="edcamadas">${ED.doc.camadas.map((x, i) => [x, i]).reverse().map(([x, i]) => `<div class="edcam ${i === ED.sel ? 'on' : ''}" draggable="true" data-edcam="${i}"><button data-ed="selCam" data-i="${i}" class="edcamnome">${x.t === 'txt' ? 'Aa' : x.t === 'forma' ? '◯' : '▣'} ${esc(x.t === 'txt' ? (x.texto || '').slice(0, 24) : x.nome || 'Imagem')}</button>
      <button data-ed="visCam" data-i="${i}" title="Mostrar/ocultar" aria-label="Mostrar ou ocultar" class="edcamic">${x.vis ? '◉' : '○'}</button><button data-ed="travCam" data-i="${i}" title="${x.trav ? 'Destravar (está presa no lugar)' : 'Travar: não sai do lugar'}" aria-label="Travar" class="edcamic">${x.trav ? '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' : '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>'}</button><button data-ed="dupCam" data-i="${i}" title="Duplicar" aria-label="Duplicar" class="edcamic">⧉</button><button data-ed="rmCam" data-i="${i}" title="Apagar" aria-label="Apagar" class="edcamic">✕</button></div>`).join('')}</div>
      <div class="edlinha"><button data-ed="frente">Uma para frente</button><button data-ed="tras">Uma para trás</button></div><div class="edlinha"><button data-ed="frenteTudo">Na frente de tudo</button><button data-ed="trasTudo">Atrás de tudo</button></div>`;
  }
  el.innerHTML = h;
  if ((A === 'filtros' || A === 'ajustar') && c?.t === 'img') miniFiltros(c);
  if (A === 'selecao' && c?.t === 'img') iniciaSelecao().then(() => { if (ED?.selc && !ED.selc.mask) { recalcula(); } desenhaSobre(); });
  else desenhaSobre();
}
async function miniFiltros(c) {
  const im = await imgDe(c), k = 84 / Math.min(im.width, im.height);
  for (const cv of $$('canvas[data-edfil]')) { const [, aj] = ED_FILTROS[+cv.dataset.edfil], g = cv.getContext('2d'); g.filter = filtroCss(aj); g.drawImage(im, (84 - im.width * k) / 2, (84 - im.height * k) / 2, im.width * k, im.height * k); g.filter = 'none'; if (aj.calor) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = Math.abs(aj.calor) / 220; g.fillStyle = aj.calor > 0 ? '#ff9a3c' : '#3c8cff'; g.fillRect(0, 0, 84, 84); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; } }
}

/* ---------- ações ---------- */
async function addImagemSrc(src, nome) {
  const im = new Image(); im.src = src; await im.decode();
  const k = Math.min(1, 4000 / Math.max(im.width, im.height)); let s2 = src;
  if (k < 1) { const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); s2 = c.toDataURL(/png/.test(src.slice(0, 30)) ? 'image/png' : 'image/jpeg', .93); }
  const im2 = await imgDe({ src: s2 }), { W, H } = ED.doc, s = Math.min(W * .8 / im2.width, H * .8 / im2.height);
  ED.doc.camadas.push({ id: edId(), t: 'img', nome, src: s2, x: W / 2, y: H / 2, s, rot: 0, aj: {}, vis: true }); ED.sel = ED.doc.camadas.length - 1; edHist(); painelEd(); desenhaEd();
}
/* o texto novo não cai em cima de outro texto: procura a altura livre mais próxima */
function edLugarLivre() {
  const L = ED.doc.camadas, c = L.at(-1), H = ED.doc.H, g = document.createElement('canvas').getContext('2d'), alt = x => medidas(x, g)[1] * x.s / 2;
  const h = alt(c), y0 = c.y, outros = L.slice(0, -1).filter(x => x.t === 'txt' && x.vis !== false).map(x => [x.y - alt(x), x.y + alt(x)]);
  const livre = y => y - h > H * .04 && y + h < H * .96 && outros.every(([a, b]) => y + h <= a || y - h >= b);
  acha: for (let d = 0; d < H; d += 12) for (const y of [y0 + d, y0 - d]) if (livre(y)) { c.y = y; break acha; }
  /* o véu é largo e escurecia o texto vizinho: a camada com véu fica atrás dos outros textos */
  const i = c.fundo === 'veu' ? L.findIndex(x => x !== c && x.t === 'txt') : -1; if (i >= 0) { L.pop(); L.splice(i, 0, c); }
  return L.indexOf(c);
}
const lerArquivo = f => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); });
document.addEventListener('click', async e => {
  if (!ED) return; const b = e.target.closest('[data-ed]'); if (!b) return; const a = b.dataset.ed, c = ED.doc.camadas[ED.sel];
  if (a === 'cancelar') { if ((ED._base ? ED.hist.at(-1) !== ED._base : ED.hist.length > 1) && !confirm('Sair sem salvar as mudanças desta arte?')) return; return fecharEditor(); }
  if (a === 'concluir') return salvarArte();
  if (a === 'baixar') { const cv = await renderDoc(document.createElement('canvas'), 1); const l = document.createElement('a'); l.download = `arte-${ED.post.id}-${ED.slot}.png`; l.href = cv.toDataURL('image/png'); l.click(); return; }
  if (a === 'desfazer') return edDesfazer(); if (a === 'refazer') return edRefazer();
  if (a === 'aba') { ED.aba = b.dataset.k; $$('.edbarra button').forEach(x => x.classList.toggle('on', x.dataset.k === ED.aba)); if (ED.aba === 'selecao') { ED.ferr ||= 'ia'; ED.modo ||= '+'; ED.raio ||= 28; ED.tol ||= 28; if (c?.t !== 'img') { const i = ED.doc.camadas.map((x, j) => [x, j]).reverse().find(([x]) => x.t === 'img' && x.vis && !x.trav)?.[1]; if (i != null) ED.sel = i; } } return painelEd(); }
  if (a === 'ferr') { ED.ferr = b.dataset.k; if (ED.ferr === 'ia') preparaIA(); return painelEd(); }
  if (a === 'vz') { if (b.dataset.v === 'fit') { ED.vz = 1; ED.vx = ED.vy = 0; return desenhaEd(); } return edZoomEm(+b.dataset.v); }
  if (a === 'modo') { ED.modo = b.dataset.v; return painelEd(); }
  if (a === 'passoAtras') return desfazPasso();
  if (a === 'dupSel') { const i = ED.sel, x = JSON.parse(JSON.stringify(ED.doc.camadas[i])); x.id = edId(); x.x += 30; x.y += 30; ED.doc.camadas.splice(i + 1, 0, x); ED.sel = i + 1; return edMudou(true); }
  if (a === 'rmSel') { ED.doc.camadas.splice(ED.sel, 1); ED.sel = ED.doc.camadas.length - 1; return edMudou(true); }
  if (a === 'nivel') { ED.selc.nivel = +b.dataset.i; ED.selc.ia = ED.selc.opcoes[ED.selc.nivel]; recalcula(); desenhaSobre(); return painelEd(); }
  if (a === 'inverter') { ED.selc.inv = !ED.selc.inv; recalcula(); desenhaSobre(); return painelEd(); }
  if (a === 'limparSel') { Object.assign(ED.selc, { pts: [], ops: [], passos: [], ia: null, opcoes: null, nivel: null, inv: false, borda: 0, suave: 0 }); recalcula(); desenhaSobre(); return painelEd(); }
  if (a === 'usaSel') return usarSelecao(b.dataset.v);
  if (a === 'filtro') { const [, aj] = ED_FILTROS[+b.dataset.i], f = (ED.forca ?? 100) / 100; c.aj = { op: c.aj.op, ...Object.fromEntries(Object.entries(aj).map(([k, v]) => [k, Math.round(v * f)])) }; ED.ultFiltro = +b.dataset.i; return edMudou(); }
  if (a === 'zerarAj') { c.aj = { op: c.aj.op }; return edMudou(true); }
  if (a === 'girar') { c.rot = ((c.rot || 0) + +b.dataset.v) % 360; return edMudou(); }
  if (a === 'espelhar') { c.flip = !c.flip; return edMudou(); }
  if (a === 'centralizar') { c.x = ED.doc.W / 2; c.y = ED.doc.H / 2; return edMudou(); }
  if (a === 'preencher') { const g = $('#edCv').getContext('2d'), [w, h] = medidas(c, g); c.s = Math.max(ED.doc.W / w, ED.doc.H / h); c.x = ED.doc.W / 2; c.y = ED.doc.H / 2; c.rot = 0; return edMudou(); }
  if (a === 'sombraImg') { c.sombra = !c.sombra; return edMudou(true); }
  if (a === 'novoTxt') { const { W, H } = ED.doc; ED.doc.camadas.push({ id: edId(), t: 'txt', nome: 'Texto', texto: 'Escreva aqui', fonte: S.perfil.fonte, peso: 500, tam: 72, cor: '#f4eee2', alin: 'center', fundo: 'nenhum', corFundo: '#15120f', sombra: true, esp: 0, lh: 1.16, larg: W * .8, x: W / 2, y: H / 2, s: 1, rot: 0, vis: true, aj: {} }); ED.sel = edLugarLivre(); edMudou(true); return setTimeout(() => { const t = $('#edTxt'); t?.focus(); t?.select(); }, 30); }
  if (a === 'modeloTxt') { const { W, H } = ED.doc, m = b.dataset.m; const modelos = { titulo: { texto: 'TÍTULO', fonte: 'Cinzel', peso: 700, tam: 96, cor: '#f4eee2', alin: 'center', fundo: 'nenhum', sombra: true, esp: 4, lh: 1.1, y: H * .18 }, citacao: { texto: '"Citação aqui"', fonte: 'Cormorant Garamond', peso: 500, tam: 56, cor: '#f4eee2', alin: 'center', fundo: 'veu', sombra: false, esp: 0, lh: 1.25, y: H / 2 }, credito: { texto: 'Artista — Obra, ano', fonte: 'Inter', peso: 500, tam: 36, cor: '#e6c47c', alin: 'center', fundo: 'nenhum', sombra: true, esp: 1, lh: 1.16, y: H * .9 } }; const p = modelos[m]; ED.doc.camadas.push({ id: edId(), t: 'txt', nome: m[0].toUpperCase() + m.slice(1), ...p, ital: false, corFundo: '#15120f', larg: W * .8, x: W / 2, s: 1, rot: 0, vis: true, aj: {} }); ED.sel = edLugarLivre(); edMudou(true); return setTimeout(() => { const t = $('#edTxt'); t?.focus(); t?.select(); }, 30); }
  if (a === 'fonte') { c.fonte = b.dataset.f; c.peso = +b.dataset.p; c.ital = !!b.dataset.it; return edMudou(true); }
  if (a === 'corTxt' || a === 'corForma') { c.cor = b.dataset.v; return edMudou(true); }
  if (a === 'corFundoTxt') { c.corFundo = b.dataset.v; return edMudou(true); }
  if (a === 'alin') { c.alin = b.dataset.v; return edMudou(true); }
  if (a === 'fundoTxt') { c.fundo = b.dataset.v; return edMudou(true); }
  if (a === 'italico') { c.ital = !c.ital; return edMudou(true); }
  if (a === 'sombraTxt') { c.sombra = !c.sombra; return edMudou(true); }
  if (a === 'brilhoTxt') { c.brilho = !c.brilho; return edMudou(true); }
  if (a === 'addArq') return $('#edArq').click();
  if (a === 'addForma') { ED.aba = 'imagem'; const { W, H } = ED.doc, v = b.dataset.v; const nomes = { retangulo: 'Retângulo', circulo: 'Círculo', linha: 'Linha', triangulo: 'Triângulo', separador: 'Separador', moldura: 'Moldura' }; ED.doc.camadas.push({ id: edId(), t: 'forma', nome: nomes[v] || 'Forma', forma: v === 'moldura' ? 'retangulo' : v, vazado: v === 'moldura', borda: v === 'moldura' ? 10 : 0, cor: v === 'moldura' ? '#e6c47c' : v === 'separador' ? '#e6c47c' : '#15120f', w: v === 'linha' || v === 'separador' ? 600 : v === 'moldura' ? W * .86 : 400, h: v === 'linha' || v === 'separador' ? 4 : v === 'moldura' ? H * .86 : v === 'triangulo' ? 350 : 400, raio: 0, x: W / 2, y: H / 2, s: 1, rot: 0, vis: true, aj: {} }); ED.sel = ED.doc.camadas.length - 1; return edMudou(true); }
  if (a === 'addObra') return obraParaEditor(b.dataset.k);
  if (a === 'selCam') { ED.sel = +b.dataset.i; ED.selc = null; return painelEd(); }
  if (a === 'visCam') { const x = ED.doc.camadas[+b.dataset.i]; x.vis = !x.vis; return edMudou(true); }
  if (a === 'travCam') { const x = ED.doc.camadas[+b.dataset.i]; x.trav = !x.trav; return edMudou(true); }
  if (a === 'dupCam') { const i = +b.dataset.i, x = JSON.parse(JSON.stringify(ED.doc.camadas[i])); x.id = edId(); x.x += 30; x.y += 30; ED.doc.camadas.splice(i + 1, 0, x); ED.sel = i + 1; return edMudou(true); }
  if (a === 'rmCam') { ED.doc.camadas.splice(+b.dataset.i, 1); ED.sel = Math.min(ED.sel, ED.doc.camadas.length - 1); return edMudou(true); }
  if (a === 'frente' || a === 'tras' || a === 'frenteTudo' || a === 'trasTudo') {
    /* frente/trás pula direto a próxima camada que de fato cobre (ou é coberta por) esta; assim o clique sempre tem efeito visível */
    const L = ED.doc.camadas, i = ED.sel; if (i == null || i < 0 || !L[i]) return;
    const g = document.createElement('canvas').getContext('2d'), caixa = c => { const [w, h] = medidas(c, g), s = c.s || 1; return [c.x - w * s / 2, c.y - h * s / 2, c.x + w * s / 2, c.y + h * s / 2]; };
    const a0 = caixa(L[i]), cruza = c => { const b = caixa(c); return c.vis !== false && a0[0] < b[2] && b[0] < a0[2] && a0[1] < b[3] && b[1] < a0[3]; };
    let j;
    if (a === 'frenteTudo') j = L.length - 1; else if (a === 'trasTudo') j = 0;
    else if (a === 'frente') { j = L.findIndex((c, k) => k > i && cruza(c)); if (j < 0) j = L.length - 1; }
    else { j = -1; for (let k = i - 1; k >= 0; k--) if (cruza(L[k])) { j = k; break; } if (j < 0) j = 0; }
    if (j === i) { toast(a.startsWith('frente') ? 'Já está na frente de tudo' : 'Já está atrás de tudo'); return; }
    const [c] = L.splice(i, 1); L.splice(j, 0, c); ED.sel = j; return edMudou(true); }
});
document.addEventListener('input', e => {
  if (!ED) return; const v = e.target.dataset.edv; if (!v) return; const [onde, k] = v.split(':'), c = ED.doc.camadas[ED.sel], val = e.target.type === 'range' ? +e.target.value : e.target.value;
  const rot = e.target.closest('.edsl')?.querySelector('b'); if (rot && e.target.type === 'range') rot.textContent = (val > 0 && onde === 'aj' && !['op', 'desf', 'vinh'].includes(k) ? '+' : '') + val;
  if (onde === 'aj') { c.aj[k] = val; return edMudou(); }
  if (onde === 'c') { c[k] = k === 'lh' ? val / 100 : val; return edMudou(); }
  if (onde === 'ed') { ED[k] = val; if (k === 'forca' && ED.ultFiltro != null) { const [, aj] = ED_FILTROS[ED.ultFiltro]; c.aj = { op: c.aj.op, ...Object.fromEntries(Object.entries(aj).map(([q, x]) => [q, Math.round(x * val / 100)])) }; edMudou(); } return; }
  if (onde === 'sel') { ED.selc[k] = val; clearTimeout(ED.tSel); ED.tSel = setTimeout(() => { recalcula(); desenhaSobre(); }, 60); }
  if (e.target.id === 'edQObra') { ED.qObra = e.target.value; clearTimeout(ED.tQ); ED.tQ = setTimeout(() => { painelEd(); const q = $('#edQObra'); q?.focus(); q?.setSelectionRange(q.value.length, q.value.length); }, 300); }
});
document.addEventListener('change', async e => { if (!ED) return; if (e.target.dataset.edv === 'c:blend') { ED.doc.camadas[ED.sel].blend = e.target.value || undefined; edMudou(); } if (e.target.id === 'edArq' && e.target.files[0]) { const f = e.target.files[0]; await addImagemSrc(await lerArquivo(f), f.name.replace(/\.[^.]+$/, '')); e.target.value = ''; } });
document.addEventListener('toggle', e => { if (ED && e.target.closest?.('.edpassos')) ED.passosAberto = e.target.open; }, true);
document.addEventListener('input', e => { if (ED && e.target.id === 'edQObra') { ED.qObra = e.target.value; clearTimeout(ED.tQ); ED.tQ = setTimeout(() => { painelEd(); const q = $('#edQObra'); q?.focus(); q?.setSelectionRange(q.value.length, q.value.length); }, 300); } });
document.addEventListener('keydown', e => {
  if (!ED || !$('#editor')) return; const emTexto = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !emTexto) { e.preventDefault(); return ED.aba === 'selecao' && ED.selc?.passos?.length ? desfazPasso() : (e.shiftKey ? edRefazer() : edDesfazer()); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !emTexto) { e.preventDefault(); return edRefazer(); }
  if (emTexto) return; const c = ED.doc.camadas[ED.sel];
  if ((e.key === 'Delete' || e.key === 'Backspace') && c && ED.aba !== 'selecao') { ED.doc.camadas.splice(ED.sel, 1); ED.sel = ED.doc.camadas.length - 1; return edMudou(true); }
  if (e.key.startsWith('Arrow') && c) { e.preventDefault(); const d = e.shiftKey ? 10 : 1; if (e.key === 'ArrowLeft') c.x -= d; if (e.key === 'ArrowRight') c.x += d; if (e.key === 'ArrowUp') c.y -= d; if (e.key === 'ArrowDown') c.y += d; return edMudou(); }
  if (e.key === 'Escape' && ED.aba === 'selecao') { ED.aba = 'camadas'; painelEd(); }
});
/* arrastar imagem para o editor; reordenar camadas arrastando */
document.addEventListener('dragover', e => { if (ED && e.target.closest?.('#edPalco, .edcam')) e.preventDefault(); });
document.addEventListener('dragstart', e => { const x = e.target.closest?.('[data-edcam]'); if (x) e.dataTransfer.setData('edcam', x.dataset.edcam); });
document.addEventListener('drop', async e => {
  if (!ED) return; const alvo = e.target.closest?.('[data-edcam]'), de = e.dataTransfer.getData('edcam');
  if (alvo && de !== '') { e.preventDefault(); const L = ED.doc.camadas, [x] = L.splice(+de, 1); L.splice(+alvo.dataset.edcam, 0, x); ED.sel = +alvo.dataset.edcam; return edMudou(true); }
  if (e.target.closest?.('#edPalco') && e.dataTransfer.files[0]?.type.startsWith('image/')) { e.preventDefault(); e.stopPropagation(); const f = e.dataTransfer.files[0]; await addImagemSrc(await lerArquivo(f), f.name.replace(/\.[^.]+$/, '')); }
}, true);

/* ---------- salvar no post ---------- */
async function salvarArte() {
  const cv = await renderDoc(document.createElement('canvas'), 1), url = cv.toDataURL('image/jpeg', .94);
  const antes = ED.post.editadas; ED.post.editadas = [...new Set([...(antes || []), String(ED.slot)])];
  /* não gravou: o editor continua aberto com a edição, em vez de dizer que salvou */
  if (!(await kvLote([[`arte:${ED.post.id}:${ED.slot}`, ED.doc], [`img:${ED.post.id}:${ED.slot}:arte`, url]]))) { ED.post.editadas = antes; toast('Não consegui gravar. A edição continua aqui: tente concluir de novo.'); return false; }
  IMG.delete(`img:${ED.post.id}:${ED.slot}:arte`);
  fecharEditor(); toast('Arte salva no post'); render(); return true;
}
/* o post usa a arte editada quando ela existe */
const _desenharBase = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  if ((post.editadas || []).includes(String(slot))) {
    const im = await getImg(`img:${post.id}:${slot}:arte`);
    if (im) { const [W0, H0] = FMT[typeof slot === 'number' ? 'slide' : slot]; cv.width = Math.round(W0 * escala); cv.height = Math.round(H0 * escala); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); return; }
  }
  return _desenharBase(cv, post, slot, escala, guia);
};
/* botão na Montagem */
const _vMont = V.montagem;
V.montagem = () => {
  let h = _vMont(); const p = P(); if (!p?.slides?.length) return h;
  const ed = (p.editadas || []).includes(String(mSlot));
  const bloco = `<div class="edentrada" title="${ed ? 'Editada à mão. Se mudar o texto ou o estilo, os objetos que você acrescentou continuam.' : 'Mover, recortar, acrescentar obras e objetos.'}"><button class="pri" data-act="abrirEditor">✎ ${ed ? 'Continuar editando' : 'Editar a lâmina'}</button>${ed ? '<button class="mini sec" data-act="descartarArte">Desfazer edição manual</button>' : ''}</div>`;
  return h.replace('<div class="pan">', '<div class="pan">' + bloco);
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  if (b.dataset.act === 'abrirEditor') return abrirEditor(P(), mSlot);
  if (b.dataset.act === 'descartarArte') { const p = P(); if (!confirm('Descartar a edição manual desta arte?')) return; p.editadas = (p.editadas || []).filter(x => x !== String(mSlot)); await kvLote([[`arte:${p.id}:${mSlot}`, undefined]]); render(); }
});

/* ============================================================
   OBRAS EM ALTA RESOLUÇÃO (para o post e para colagens)
   Busca a maior versão disponível no Wikimedia Commons
   (3840 → 1920 → 1280 px). Desde 15/12 todas as obras
   entram no post (regra do Arthur: "quero todas as obras liberadas no programa").
   ============================================================ */
const obraCuradaLivre = o => { const m = anoMorte(o[1]); return !!m && m <= ANO_PD; };
async function blobAlta(urls) {
  for (const u of urls.filter(Boolean)) {
    try { const b = await baixarBlob(u); if (!b || b.size < 15000) continue; const bm = await createImageBitmap(b); const ok = bm.width >= 300; bm.close?.(); if (ok) return b; } catch (e) {}
  }
  throw new Error('sem imagem');
}
async function urlsObra(ref) {
  if (ref[0] === 'c') { const o = OBRAS[+ref.slice(1)], u = await imagemObra(o); return [3840, 1920, 1280].map(w => u.replace(/\/\d+px-/, `/${w}px-`)).concat(u); }
  const o = AMP.find(x => x.q === ref.slice(1)); return [3840, 1920, 1280].map(w => urlCommons(o, w));
}
const infoObra = ref => { if (ref[0] === 'c') { const o = OBRAS[+ref.slice(1)]; return { nome: o[0], artista: o[1], livre: obraCuradaLivre(o) }; } const o = AMP.find(x => x.q === ref.slice(1)); return { nome: o.t, artista: o.artista, livre: o.livre }; };
/* a obra baixada fica guardada no computador: na próxima vez abre na hora, mesmo sem internet */
async function blobObra(ref) {
  const g = await kvGet('alta:' + ref); if (g instanceof Blob) return g;
  const b = await blobAlta(await urlsObra(ref)); kvSet('alta:' + ref, b); return b;
}
async function obraParaEditor(ref) {
  const inf = infoObra(ref);
  if (!inf.livre) return toast(`${inf.artista}: obra ainda protegida por direito autoral. Use como inspiração, não no post.`);
  toast('Baixando a obra em alta resolução…');
  try {
    const b = await blobObra(ref);
    if (!ED) { fecharFicha?.(); await abrirEditor(P(), typeof mSlot === 'number' || mSlot === 'story' || mSlot === 'reels' ? mSlot : 0); }
    await addImagemSrc(await lerArquivo(b), inf.nome);
    const c = ED.doc.camadas[ED.sel]; c.daObra = true; c.credito = `${inf.nome} — ${inf.artista}`;
    ED.aba = 'selecao'; ED.ferr = 'ia'; ED.modo = '+'; ED.raio ||= 28; ED.tol ||= 28; $$('.edbarra button').forEach(x => x.classList.toggle('on', x.dataset.k === 'selecao')); painelEd();
    const bm = await createImageBitmap(b); toast(`Obra na arte (${bm.width}×${bm.height} px). Toque no objeto para recortar, ou em Mover para usar inteira.`); bm.close?.();
  } catch (er) { toast('Não consegui baixar a obra (verifique a internet)'); }
}
async function obraBaixar(ref) {
  const inf = infoObra(ref); toast('Baixando em alta resolução…');
  try { const b = await blobObra(ref), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${inf.artista} - ${inf.nome}.jpg`.replace(/[\\/:*?"<>|]/g, ''); a.click(); toast(inf.livre ? 'Imagem baixada' : 'Imagem baixada só para estudo: a obra ainda tem direitos autorais'); } catch (e) { toast('Não consegui baixar a imagem'); }
}
/* botões na ficha da obra (ao clicar na miniatura) */
function botoesAlta(ref) {
  const inf = infoObra(ref), alvo = $('#ficha .ftxt'); if (!alvo || $('#ficha .altares')) return;
  alvo.insertAdjacentHTML('beforeend', `<div class="altares"><b>Usar esta obra</b>${inf.livre ? `<span class="peq mut">Liberada no programa: pode usar no post, inteira ou recortada. Obra de artista morto há menos de 70 anos ainda tem direito autoral no Brasil.</span><div class="linha"><button class="mini pri" data-act="obraEditor" data-ref="${esc(ref)}">✎ Usar no post (alta resolução)</button><button class="mini" data-act="obraBaixar" data-ref="${esc(ref)}">⤓ Baixar em alta resolução</button></div>` : `<span class="peq mut">Ainda protegida por direito autoral (${esc(inf.artista)}). Serve de inspiração; não use a imagem no post.</span>`}</div>`);
}
const _fichaAlta = abrirFicha; abrirFicha = function (i) { _fichaAlta(i); botoesAlta('c' + i); };
const _ampAlta = abrirAmp; abrirAmp = function (i) { _ampAlta(i); botoesAlta('a' + AMP[i].q); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="obraEditor"],[data-act="obraBaixar"]'); if (!b) return;
  if (!P()?.slides?.length && b.dataset.act === 'obraEditor') return toast('Crie ou abra um post no Ateliê primeiro');
  b.dataset.act === 'obraEditor' ? obraParaEditor(b.dataset.ref) : obraBaixar(b.dataset.ref);
});

/* ---------- zoom e deslocamento da visão (para selecionar com precisão) ---------- */
function edVista() { const t = `translate(${ED.vx || 0}px, ${ED.vy || 0}px)`; ['#edCv', '#edSobre'].forEach(k => { const el = $(k); if (el) el.style.transform = t; }); }
function edZoomEm(f, e) {
  const z0 = ED.z, vz = Math.max(.5, Math.min(12, (ED.vz || 1) * f)); if (vz === (ED.vz || 1)) return;
  const z1 = z0 * vz / (ED.vz || 1), { W, H } = ED.doc;
  const [px, py] = e ? ptDoc(e) : [W / 2 - (ED.vx || 0) / z0, H / 2 - (ED.vy || 0) / z0];
  ED.vx = (ED.vx || 0) + (px - W / 2) * (z0 - z1); ED.vy = (ED.vy || 0) + (py - H / 2) * (z0 - z1); ED.vz = vz;
  if (vz <= 1) { ED.vx = ED.vy = 0; } desenhaEd();
}
function edZoomUI() {
  const pal = $('#edPalco'); if (!pal) return; let u = $('#edZoom');
  if (!u) { u = document.createElement('div'); u.id = 'edZoom'; u.className = 'edzoom'; u.innerHTML = '<button data-ed="vz" data-v="0.8" title="Afastar">−</button><span></span><button data-ed="vz" data-v="1.25" title="Aproximar">＋</button><button data-ed="vz" data-v="fit" title="Ver a arte inteira">⤢</button>'; pal.appendChild(u); }
  u.querySelector('span').textContent = Math.round((ED.vz || 1) * 100) + '%';
}
document.addEventListener('keydown', e => { if (typeof ED !== 'undefined' && ED && e.code === 'Space' && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName) && !document.activeElement?.isContentEditable) { if (!ED.espaco) { ED.espaco = true; const so = $('#edSobre'); if (so) so.style.cursor = 'grab'; } e.preventDefault(); } });
document.addEventListener('keyup', e => { if (typeof ED !== 'undefined' && ED && e.code === 'Space') { ED.espaco = false; const so = $('#edSobre'); if (so) so.style.cursor = ''; } });

/* ---------- recorte por forma: retângulo, quadrado, círculo e triângulo ---------- */
const FORMAS_SEL = { ret: 1, quad: 1, circ: 1, tri: 1 };
function formaPts(t, x0, y0, x1, y1, shift) {
  if (t === 'circ') { const rx = Math.abs(x1 - x0), ry = shift ? Math.abs(y1 - y0) : rx; return Array.from({ length: 96 }, (_, i) => [x0 + rx * Math.cos(i / 96 * 2 * Math.PI), y0 + ry * Math.sin(i / 96 * 2 * Math.PI)]); }
  if (t === 'quad') { const l = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); x1 = x0 + Math.sign(x1 - x0 || 1) * l; y1 = y0 + Math.sign(y1 - y0 || 1) * l; }
  const a = Math.min(x0, x1), b = Math.max(x0, x1), c = Math.min(y0, y1), d = Math.max(y0, y1);
  if (t === 'tri') return [[(a + b) / 2, c], [b, d], [a, d]];
  return [[a, c], [b, c], [b, d], [a, d]];
}
async function formaDown(e, x, y) {
  const c = ED.doc.camadas[ED.sel]; if (!c || c.t !== 'img') return toast('Escolha uma imagem em Camadas para recortar');
  await iniciaSelecao(); ED.forma = { x0: x, y0: y, modo: (e.altKey || ED.modo === '-') ? '-' : '+' }; ED.laco = null;
}
function formaMove(e, x, y) { if (!ED.forma || !(e.buttons & 1)) return; ED.laco = formaPts(ED.ferr, ED.forma.x0, ED.forma.y0, x, y, e.shiftKey); ED.laco.push(ED.laco[0]); desenhaSobre(); }
function formaUp() {
  const F = ED.forma; ED.forma = null; const L = ED.laco; ED.laco = null;
  if (L && L.length > 3) { const c = ED.doc.camadas[ED.sel], pts = L.slice(0, -1).map(([x, y]) => paraCamada(c, x, y)); ED.selc.ops.push({ tipo: 'laco', pts, modo: F.modo }); ED.selc.passos = [...(ED.selc.passos || []), 'o']; }
  recalcula(); desenhaSobre(); painelEd();
}
