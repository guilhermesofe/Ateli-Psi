/* Ateliê Psi · Foto de trecho
   O Arthur fotografa uma página para usar um parágrafo. O programa:
   1. acha a orientação (foto de lado ou de cabeça para baixo);
   2. se houver marca-texto, pega só o que está marcado;
   3. senão, pega o parágrafo/bloco central (ou o recorte que ele fizer);
   4. procura o trecho na biblioteca e, se achar, devolve o texto limpo do livro com página e §. */

let TR_W = null;
async function trWorker() {
  if (TR_W) return TR_W; await ocrMotor();
  const w = await Tesseract.createWorker(OCR_LINGUAS, 1, OCR_OPC()); await w.setParameters({ ...OCR_PARAM, tessedit_pageseg_mode: '3' });
  return (TR_W = w);
}
function trEscala(cv, max) {
  const k = Math.min(1, max / Math.max(cv.width, cv.height)); if (k === 1) return cv;
  const c = document.createElement('canvas'); c.width = Math.round(cv.width * k); c.height = Math.round(cv.height * k);
  c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height); return c;
}
function trCorta(cv, x, y, w, h) {
  x = Math.max(0, Math.round(x)); y = Math.max(0, Math.round(y)); w = Math.min(cv.width - x, Math.round(w)); h = Math.min(cv.height - y, Math.round(h));
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(cv, x, y, w, h, 0, 0, w, h); return c;
}

/* marca-texto: pixels bem coloridos e claros (o papel é quase sem saturação), com letras escuras dentro */
function marcaTexto(cv) {
  const k = Math.min(1, 900 / Math.max(cv.width, cv.height)), W = Math.round(cv.width * k), H = Math.round(cv.height * k);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(cv, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H), esc = new Uint8Array(W * H);
  /* cor do papel = mediana; o marca-texto se afasta dela em matiz/saturação */
  /* saturação e matiz do papel (mediana dos pixels claros): luz amarelada deixa o papel "colorido" */
  const sat = new Float32Array(W * H), hue = new Float32Array(W * H), cl = [];
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    const r = d[i], gg = d[i + 1], b = d[i + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b); sat[p] = mx ? (mx - mn) / mx : 0;
    const dd = mx - mn; hue[p] = !dd ? 0 : mx === r ? ((gg - b) / dd + 6) % 6 : mx === gg ? (b - r) / dd + 2 : (r - gg) / dd + 4;
    if (mx < 95) esc[p] = 1; else if (mx > 140 && p % 7 === 0) cl.push(p);
  }
  cl.sort((a, b) => sat[a] - sat[b]); const pS = cl.length ? sat[cl[cl.length >> 1]] : .1, pH = cl.length ? hue[cl[cl.length >> 1]] : 0;
  for (let i = 0, p = 0; i < d.length; i += 4, p++) { const mx = Math.max(d[i], d[i + 1], d[i + 2]), dh = Math.min(Math.abs(hue[p] - pH), 6 - Math.abs(hue[p] - pH));
    if (mx > 120 && (sat[p] > pS + .2 || (sat[p] > pS + .08 && sat[p] > .12 && dh > 1.2))) m[p] = 1; }
  /* componentes ligados (com folga de 3 px) e só os que têm letra escura junto */
  const lab = new Int32Array(W * H), comps = []; let n = 0;
  for (let p = 0; p < W * H; p++) {
    if (!m[p] || lab[p]) continue; n++; const pil = [p]; lab[p] = n; let cnt = 0, x0 = W, y0 = H, x1 = 0, y1 = 0, txt = 0;
    while (pil.length) { const q = pil.pop(), x = q % W, y = (q / W) | 0; cnt++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const r = yy * W + xx; if (esc[r]) txt++; if (m[r] && !lab[r]) { lab[r] = n; pil.push(r); } } }
    comps.push({ n, cnt, x0, y0, x1, y1, txt: txt / cnt });
  }
  const bons = comps.filter(o => o.cnt > W * H * .002 && o.txt > .4);
  if (!bons.length) return null;
  /* junta as faixas próximas (cada linha marcada costuma ser uma faixa) */
  const tot = bons.reduce((s, o) => s + o.cnt, 0), maior = bons.sort((a, b) => b.cnt - a.cnt)[0];
  const box = { x0: maior.x0, y0: maior.y0, x1: maior.x1, y1: maior.y1 };
  for (const o of bons) if (o.cnt > tot * .03) { box.x0 = Math.min(box.x0, o.x0); box.y0 = Math.min(box.y0, o.y0); box.x1 = Math.max(box.x1, o.x1); box.y1 = Math.max(box.y1, o.y1); }
  const ids = new Set(bons.filter(o => o.cnt > tot * .03).map(o => o.n));
  return { k, W, H, box, cobre: (x, y, w, h) => { /* fração marcada de um retângulo (coords da imagem cheia) */
    const a = Math.max(0, Math.floor(x * k)), b = Math.max(0, Math.floor(y * k)), c2 = Math.min(W - 1, Math.ceil((x + w) * k)), e = Math.min(H - 1, Math.ceil((y + h) * k)); let s = 0, t = 0;
    for (let yy = b; yy <= e; yy++) for (let xx = a; xx <= c2; xx++) { t++; if (ids.has(lab[yy * W + xx])) s++; } return t ? s / t : 0; } };
}

/* lê palavras com posição; devolve linhas (para filtrar por marca ou por bloco) */
async function trPalavras(cv) {
  const w = await trWorker(), r = await w.recognize(cv, {}, { blocks: true, text: true });
  const blocos = (r.data.blocks || []).map(b => ({ bbox: b.bbox, conf: b.confidence, linhas: b.paragraphs.flatMap(p => p.lines.map(l => ({ bbox: l.bbox, par: p, words: l.words.map(x => ({ t: x.text, c: x.confidence, b: x.bbox })) }))) }));
  return { blocos, conf: r.data.confidence || 0 };
}
const trTexto = linhas => juntaPartidas(linhas.map(l => l.words.map(w => w.t).join(' ')).join('\n').replace(/-\n(?=\p{Ll})/gu, '').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim());

async function lerTrecho(cv0, opc = {}) {
  let cv = trEscala(cv0, 3000);
  /* 1. orientação */
  const ang = opc.ang ?? await orientacao(cv); cv = girado(cv, ang);
  if (opc.rect) cv = trCorta(cv, opc.rect.x * cv.width, opc.rect.y * cv.height, opc.rect.w * cv.width, opc.rect.h * cv.height);
  /* 2. marca-texto */
  const mt = opc.semMarca ? null : marcaTexto(cv);
  let foco = cv, off = [0, 0];
  if (mt && !opc.rect) { const k = mt.k, mg = 40, b = mt.box; off = [b.x0 / k - mg * 3, b.y0 / k - mg * 3]; foco = trCorta(cv, off[0], off[1], (b.x1 - b.x0) / k + mg * 6, (b.y1 - b.y0) / k + mg * 6); }
  /* endireita a inclinação fina antes de ler */
  const yy = cinzaDe(foco), inc = inclinacao(yy, foco.width, foco.height); const fl = Math.abs(inc) >= .3 ? giraFino(foco, -inc) : foco;
  const P = await trPalavras(paraCanvas(realce(cinzaDe(fl)), fl.width, fl.height));
  let linhas = P.blocos.flatMap(b => b.linhas), modo = 'pagina';
  if (mt && !opc.rect) {
    /* só as palavras marcadas (a marca é medida de novo na imagem já endireitada) */
    const m2 = marcaTexto(fl);
    /* marca-texto é contínuo: numa linha, do primeiro ao último trecho marcado entra tudo (cobre falhas da tinta) */
    const lw = m2 ? linhas.map(l => { const ix = l.words.map((w, j) => m2.cobre(w.b.x0, w.b.y0, w.b.x1 - w.b.x0, w.b.y1 - w.b.y0) > .2 ? j : -1).filter(j => j >= 0); return { ...l, words: ix.length ? l.words.slice(ix[0], ix[ix.length - 1] + 1) : [] }; }).filter(l => l.words.length) : [];
    /* trechos marcados separados por linhas sem marca viram "[…]"; uma linha só de intervalo (falha da tinta) entra */
    if (lw.length > 1) { const pos = l => linhas.findIndex(x => x.bbox === l.bbox), out = [lw[0]];
      for (let j = 1; j < lw.length; j++) { const g = pos(lw[j]) - pos(lw[j - 1]); if (g === 2) out.push(linhas[pos(lw[j]) - 1]); else if (g > 2) out.push({ words: [{ t: '[…]', c: 99 }] }); out.push(lw[j]); }
      lw.splice(0, lw.length, ...out); }
    if (lw.flatMap(l => l.words).length >= 5) {
      /* "parágrafo inteiro": todas as linhas dos parágrafos que têm algo marcado */
      if (opc.paragrafo) { const ps = new Set(lw.map(l => l.par)); linhas = linhas.filter(l => ps.has(l.par)); modo = 'paragrafo'; }
      else { linhas = lw; modo = 'marca'; }
    }
    else if (!opc.jaSemMarca) return lerTrecho(cv0, { ...opc, ang, semMarca: true, jaSemMarca: true }); /* era outra coisa colorida (caneta, capa) */
  }
  if (modo === 'pagina' && !opc.rect && P.blocos.length > 1) {
    /* sem marca: o bloco de texto maior e mais central (descarta a página vizinha cortada) */
    const cx = fl.width / 2, cy = fl.height / 2;
    const nota = b => { const a = (b.bbox.x1 - b.bbox.x0) * (b.bbox.y1 - b.bbox.y0), dx = ((b.bbox.x0 + b.bbox.x1) / 2 - cx) / fl.width, dy = ((b.bbox.y0 + b.bbox.y1) / 2 - cy) / fl.height; return a * (b.conf / 100) / (1 + 4 * (dx * dx + dy * dy)); };
    const bons = P.blocos.filter(b => b.conf > 55 && b.linhas.length); const top = bons.sort((a, b) => nota(b) - nota(a))[0];
    if (top) { const X0 = top.bbox.x0 - fl.width * .03, X1 = top.bbox.x1 + fl.width * .03; linhas = P.blocos.filter(b => b.conf > 50 && b.bbox.x0 >= X0 && b.bbox.x1 <= X1).flatMap(b => b.linhas); modo = 'bloco'; }
  }
  linhas = linhas.filter(l => l.words.some(w => w.c > 40));
  const conf = Math.round(linhas.flatMap(l => l.words).reduce((s, w, _, a) => s + w.c / a.length, 0));
  const texto = corrigeTexto(trTexto(linhas));
  return { texto, conf, modo, ang, achado: opc.semBusca ? null : await achaVarios(texto, opc.paragrafo) };
}

/* vários trechos marcados na mesma página: procura cada um e junta com […] */
async function achaVarios(texto, paragrafo) {
  const ps = texto.split(/\s*\[…\]\s*/).filter(x => x.split(/\s+/).length >= 5); if (ps.length < 2) return achaNoLivro(texto, paragrafo);
  const rs = []; for (const t of ps) { const r = await achaNoLivro(t, paragrafo); if (r) rs.push(r); }
  if (!rs.length) return null; if (rs.length === 1) return rs[0];
  const r0 = rs[0]; return { ...r0, texto: rs.map(r => r.texto).join(' […] '), ref: rs.every(r => r.livro === r0.livro) ? r0.ref + (rs[rs.length - 1].pag !== r0.pag ? '–' + rs[rs.length - 1].ref.replace(/^.*?(p\.\s*)/, '') : '') : r0.ref };
}
/* 4. procura o trecho na biblioteca: pega as palavras mais confiáveis e cruza com os livros */
async function achaNoLivro(texto, paragrafo) {
  if (typeof buscarFrase !== 'function') return null;
  try { await carregaLivros(); } catch (e) { return null; } if (!LIVROS.length) return null;
  const pal = normUm(texto).split(/\s+/).filter(w => /^[a-z]{4,}$/.test(w) && (!window.VOCAB_OK || VOCAB_OK(w)));
  if (pal.length < 5) return null;
  /* janelas de 12 palavras no começo, meio e fim: basta uma bater */
  const jan = [0, Math.floor(pal.length / 2) - 6, pal.length - 12].map(i => pal.slice(Math.max(0, i), Math.max(0, i) + 12).join(' '));
  let melhor = null;
  for (const q of [...new Set(jan)]) { const R = await buscarFrase(q); const r = R.livros[0]; if (r && (!melhor || r.sc > melhor.sc)) melhor = r; if (melhor?.sc >= 95) break; }
  if (!melhor || melhor.sc < 70) return null;
  /* recorta no livro o trecho do mesmo tamanho da foto, ajustado às frases */
  const pags = await textoLivro(melhor.l.id), orig = pags[melhor.i] || '', tn = TXTN.get(melhor.l.id)[melhor.i] || '';
  const ini0 = Math.max(0, melhor.ini - 40), fim0 = Math.min(orig.length, melhor.fim + texto.length);
  const p0 = normUm(texto).split(/\s+/).filter(w => w.length > 3), pri = p0.slice(0, 3).join(' '), ult = p0.slice(-3).join(' ');
  let a = tn.indexOf(pri, Math.max(0, melhor.ini - texto.length * 1.2)); if (a < 0 || a > melhor.ini + 40) a = ini0;
  let b = tn.indexOf(ult, a); b = b < 0 ? fim0 : b + ult.length; if (b - a > texto.length * 1.6) b = a + Math.round(texto.length * 1.1);
  if (paragrafo) { /* estende até o começo e o fim do parágrafo no livro */
    const ia = orig.lastIndexOf('\n\n', a), ib = orig.indexOf('\n\n', b); a = ia < 0 ? Math.max(0, a - 400) : ia + 2; b = ib < 0 ? Math.min(orig.length, b + 400) : ib;
    if (a > 0 && !/[.!?:»”"]\s*$/.test(orig.slice(0, a).trim())) { const p = orig.slice(0, a).search(/[.!?]\s[^.!?]*$/); if (p > a - 500) a = p + 2; } }
  if (!paragrafo) { /* começa e termina em frase inteira */
    const antes = orig.slice(Math.max(0, a - 300), a), m = antes.match(/[.!?…»”"]\s+(?=[^.!?…]*$)/); if (m && !/^\s*$/.test(antes)) a = a - antes.length + m.index + m[0].length;
    const depois = orig.slice(b, b + 300), f = depois.search(/[.!?…](?=\s|$)/); if (f >= 0) b += f + 1; }
  const limpo = orig.slice(a, b).replace(/-\n(?=\p{Ll})/gu, '').replace(/\s+/g, ' ').trim();
  return { livro: melhor.l, pag: melhor.i, sc: melhor.sc, texto: limpo, ref: refLivro(melhor.l, { l: melhor.l, i: melhor.i, ini: a + 1 }).txt };
}

/* Gemini lê a foto (bem melhor que o OCR local em fotos tremidas ou em ângulo) */
async function trGemini(cv, paragrafo) {
  const c = trEscala(cv, 1800), b64 = c.toDataURL('image/jpeg', .9).split(',')[1];
  const pr = `Transcreva fielmente, em português, o texto desta foto de página de livro. ${paragrafo ? 'Transcreva o parágrafo (ou parágrafos) principal; se houver trechos com marca-texto, transcreva os parágrafos inteiros que os contêm.' : 'Se houver trechos destacados com marca-texto, transcreva SOMENTE o que está destacado; senão, o parágrafo principal (central) da foto.'} Junte as palavras hifenizadas no fim da linha, ignore números de nota de rodapé, cabeçalhos e a página vizinha cortada. Não corrija nem resuma. Na última linha, escreva "PAG: " e o número da página impresso na foto, se houver, e "CAB: " e o texto do cabeçalho, se houver.`;
  const ps = await gemini(S.perfil.modeloTxt, { contents: [{ parts: [{ text: pr }, { inline_data: { mime_type: 'image/jpeg', data: b64 } }] }] });
  let t = ps.map(x => x.text || '').join('').trim(); const pag = (t.match(/PAG:\s*(\d+)/) || [])[1] || '', cab = (t.match(/CAB:\s*([^\n]*?)(?:PAG:|$)/m) || [])[1] || '';
  t = t.replace(/\n?.*(PAG|CAB):.*$/gm, '').trim();
  return { texto: t, pag, cab: cab.trim() };
}

/* ============ tela ============ */
let FT = null; // { img, ang, rect, res, modo }
function trAbre(destino) {
  FT = { destino, ang: 0, rect: null, res: null, paragrafo: false, ref: S.ultRefFoto || { livro: '', autor: '', pag: '' } };
  let el = document.getElementById('ftModal'); if (!el) { el = document.createElement('div'); el.id = 'ftModal'; el.className = 'ftmodal'; document.body.appendChild(el); }
  el.innerHTML = `<div class="ftcaixa"><div class="linha"><h2 style="flex:1">Trecho de uma foto</h2><button class="mini sec" data-ft="fechar">Fechar</button></div>
    <p class="peq mut">Fotografe a página. Se usar marca-texto, o programa pega o que está marcado. Arraste sobre a foto para escolher só uma parte.</p>
    <div class="solta" id="ftSolta">Solte a foto aqui ou clique para escolher<input type="file" id="ftArq" accept="image/*" hidden></div>
    <div id="ftCorpo"></div></div>`;
  el.style.display = 'flex';
}
function trDesenha() {
  const c = document.getElementById('ftCv'); if (!c || !FT.img) return;
  const g = girado(FT.img, FT.ang), k = Math.min(1, 640 / g.width, 520 / g.height); c.width = g.width * k; c.height = g.height * k;
  const x = c.getContext('2d'); x.drawImage(g, 0, 0, c.width, c.height);
  if (FT.rect) { const r = FT.rect; x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, 0, c.width, c.height); x.drawImage(g, r.x * g.width, r.y * g.height, r.w * g.width, r.h * g.height, r.x * c.width, r.y * c.height, r.w * c.width, r.h * c.height); x.strokeStyle = '#e0b84a'; x.lineWidth = 2; x.strokeRect(r.x * c.width, r.y * c.height, r.w * c.width, r.h * c.height); }
}
function trCorpo() {
  const R = FT.res, temG = !!S.perfil.geminiKey, livros = (typeof LIVROS !== 'undefined' && LIVROS) || [];
  document.getElementById('ftCorpo').innerHTML = !FT.img ? '' : `
    <div class="ftgrade"><div><canvas id="ftCv" style="max-width:100%;cursor:crosshair;border-radius:6px"></canvas>
      <div class="linha" style="margin-top:6px"><button class="mini" data-ft="gira" data-v="270">↺ Girar</button><button class="mini" data-ft="gira" data-v="90">↻ Girar</button><button class="mini" data-ft="gira" data-v="180">De cabeça para baixo</button>${FT.rect ? '<button class="mini sec" data-ft="semRet">Usar a foto toda</button>' : ''}</div></div>
    <div><div class="seg"><button data-ft="modo" data-v="0" class="${!FT.paragrafo ? 'on' : ''}">Só o que marquei</button><button data-ft="modo" data-v="1" class="${FT.paragrafo ? 'on' : ''}">Parágrafo inteiro</button></div>
      <div class="linha" style="margin-top:8px"><button class="pri" data-ft="ler">Ler o trecho</button>${temG ? '<button data-ft="gem" title="Mais preciso em fotos tremidas ou tortas">Ler com Gemini</button>' : '<span class="peq mut">Dica: com a chave do Gemini (Perfil), a leitura de fotos fica bem mais precisa.</span>'}</div>
      ${R ? `${R.achado ? `<div class="dica ok peq" style="margin-top:8px">Encontrado na sua biblioteca: <b>${esc(R.achado.ref)}</b>. O texto abaixo é o do livro.<button class="mini sec" data-ft="daFoto">Usar o texto da foto</button></div>` : `<div class="dica peq" style="margin-top:8px">${R.gem ? 'Lido pelo Gemini' : `Lido pelo OCR (confiança ${R.conf}%)`}. Confira o texto${livros.length ? '; não achei este trecho nos livros da biblioteca' : ''}.</div>`}
      <label for="ftTxt">Trecho</label><textarea id="ftTxt" rows="9" spellcheck="true" lang="pt-BR">${esc(R.final)}</textarea>
      <div class="ingrid"><div><label for="ftLivro">Livro</label><input id="ftLivro" list="ftLivros" value="${esc(FT.ref.livro)}"><datalist id="ftLivros">${[...new Set([...(S.refsFoto || []).map(x => x.livro), ...livros.map(l => l.nome)])].map(n => `<option value="${esc(n)}">`).join('')}</datalist></div>
        <div><label for="ftAutor">Autor</label><input id="ftAutor" value="${esc(FT.ref.autor)}"></div><div><label for="ftPag">Página / §</label><input id="ftPag" value="${esc(FT.ref.pag)}"></div></div>
      <div class="linha" style="margin-top:10px"><button class="pri" data-ft="leg">Usar na legenda</button><button data-ft="post">Usar como texto do post</button><button data-ft="cop">Copiar</button></div>` : ''}</div></div>`;
  trDesenha(); trArrasto();
}
function trArrasto() {
  const c = document.getElementById('ftCv'); if (!c) return; let p0 = null;
  const pos = e => { const b = c.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))]; };
  c.onpointerdown = e => { p0 = pos(e); c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (!p0) return; const p = pos(e); FT.rect = { x: Math.min(p0[0], p[0]), y: Math.min(p0[1], p[1]), w: Math.abs(p[0] - p0[0]), h: Math.abs(p[1] - p0[1]) }; trDesenha(); };
  c.onpointerup = () => { p0 = null; if (FT.rect && (FT.rect.w < .04 || FT.rect.h < .03)) FT.rect = null; trCorpo(); };
}
function trRefTxt() { const r = FT.ref; return [r.livro && (r.autor ? r.autor + ', ' : '') + r.livro, r.pag && (/^\d+$/.test(r.pag) ? 'p. ' + r.pag : r.pag)].filter(Boolean).join(', '); }
function trLeCampos() { const v = id => document.getElementById(id)?.value; if (v('ftTxt') != null) { FT.res.final = v('ftTxt'); FT.ref = { livro: v('ftLivro'), autor: v('ftAutor'), pag: v('ftPag') }; } }
async function trCarrega(f) {
  const im = new Image(); im.src = URL.createObjectURL(f); await im.decode();
  const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0);
  FT.img = c; FT.rect = null; FT.res = null; trCorpo(); toast('Descobrindo a orientação da foto…');
  try { FT.ang = await orientacao(trEscala(c, 1400)); } catch (e) {} trCorpo();
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-ft]'); if (!b || !FT) { if (e.target.id === 'ftSolta' || e.target.closest?.('#ftSolta')) document.getElementById('ftArq')?.click(); return; }
  const a = b.dataset.ft, el = document.getElementById('ftModal');
  if (a === 'fechar') { el.style.display = 'none'; return; }
  if (a === 'gira') { FT.ang = (FT.ang + +b.dataset.v) % 360; FT.rect = null; return trCorpo(); }
  if (a === 'semRet') { FT.rect = null; return trCorpo(); }
  if (a === 'modo') { FT.paragrafo = b.dataset.v === '1'; return trCorpo(); }
  if (a === 'ler' || a === 'gem') {
    b.disabled = true; b.textContent = 'Lendo…';
    try {
      if (a === 'gem') {
        let cv = girado(FT.img, FT.ang); if (FT.rect) cv = trCorta(cv, FT.rect.x * cv.width, FT.rect.y * cv.height, FT.rect.w * cv.width, FT.rect.h * cv.height);
        const g = await trGemini(cv, FT.paragrafo), ach = await achaVarios(g.texto, FT.paragrafo);
        FT.res = { gem: true, foto: g.texto, achado: ach, final: ach ? ach.texto : g.texto };
        if (!ach && g.pag && !FT.ref.pag) FT.ref.pag = g.pag;
        if (!ach && g.cab && livrosParecidos(g.cab)) FT.ref.livro = livrosParecidos(g.cab);
      } else {
        const r = await lerTrecho(FT.img, { ang: FT.ang, rect: FT.rect, paragrafo: FT.paragrafo });
        FT.res = { ...r, foto: r.texto, final: r.achado ? r.achado.texto : r.texto };
      }
      if (FT.res.achado) { const l = FT.res.achado.livro; FT.ref = { livro: l.nome, autor: l.autor || '', pag: FT.res.achado.ref.replace(/^.*?,\s*(?=p\.|§)/, '') }; }
    } catch (er) { toast('Não consegui ler: ' + er.message); }
    return trCorpo();
  }
  if (a === 'daFoto') { FT.res.final = FT.res.foto; FT.res.achado = null; return trCorpo(); }
  trLeCampos(); const txt = (FT.res?.final || '').trim(); if (!txt) return toast('O trecho está vazio');
  const ref = FT.res.achado ? FT.res.achado.ref : trRefTxt();
  S.ultRefFoto = { ...FT.ref }; S.refsFoto = [FT.ref, ...(S.refsFoto || []).filter(x => x.livro !== FT.ref.livro)].slice(0, 30); save();
  if (a === 'cop') { navigator.clipboard.writeText(`“${txt}”${ref ? `\n(${ref})` : ''}`); return toast('Trecho copiado'); }
  const p = P(); if (!p) return;
  if (a === 'leg') { const I = intDe(p); p.citacao = { texto: txt, ref }; I.rasc = (I.rasc ? I.rasc + '\n\n' : '') + `“${txt}”${ref ? `\n(${ref})` : ''}`; I.aberto = true; if (p.legenda) p.legenda = p.legenda.replace(/\n\n— /, `\n\n“${txt}”${ref ? ` (${ref})` : ''}\n\n— `); save(); el.style.display = 'none'; toast('Trecho na legenda, com a referência'); return ir('atelie'); }
  if (a === 'post') { p.texto = txt; p.citacao = { texto: txt, ref }; montar(p); save(); el.style.display = 'none'; toast('Trecho virou o texto do post'); return ir('atelie'); }
});
document.addEventListener('change', e => { if (e.target.id === 'ftArq' && e.target.files[0]) trCarrega(e.target.files[0]); });
document.addEventListener('drop', e => { if (!e.target.closest?.('#ftModal')) return; e.preventDefault(); e.stopPropagation(); const f = [...e.dataTransfer.files].find(x => x.type.startsWith('image/')); if (f) trCarrega(f); }, true);
document.addEventListener('dragover', e => { if (e.target.closest?.('#ftModal')) e.preventDefault(); }, true);
function livrosParecidos(cab) { const n = normUm(cab); const l = ((typeof LIVROS !== 'undefined' && LIVROS) || []).find(x => n.includes(normUm(x.nome).slice(0, 18))); return l ? l.nome : ''; }

/* botões de entrada: na ajuda da legenda e na tela Jung */
const _atelieFT = V.atelie;
V.atelie = () => _atelieFT().replace('<label for="inDesc">', '<div class="linha" style="margin:4px 0 8px"><button class="mini" data-act="ftAbrir">📷 Trecho de uma foto de livro</button></div><label for="inDesc">');
document.addEventListener('click', e => { if (e.target.closest('[data-act="ftAbrir"]')) trAbre('legenda'); });
