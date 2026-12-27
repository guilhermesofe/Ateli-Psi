/* ============================================================
   OCR — leitura de livros escaneados e de fotos de páginas.
   Motor Tesseract (LSTM, modelo português "best") rodando
   dentro do programa, sem internet. Cada página passa por até
   três leituras (cinza normalizado → binarização adaptativa →
   modo "bloco único") e fica a de maior confiança.
   ============================================================ */
const OCR = { sched: null, cuidadoso: null, n: 0, parar: false, fila: 0 };
const urlAbs = p => new URL(p, location.href).href;
const OCR_OPC = () => ({ workerPath: urlAbs('vendor/ocr/worker.min.js'), corePath: urlAbs('vendor/ocr/'), langPath: urlAbs('vendor/ocr'), gzip: true, cacheMethod: 'none', workerBlobURL: false });
/* português + latim: Jung cita muito latim (alquimia, teologia) */
let OCR_LINGUAS = 'por+lat';
const OCR_SEM = {}; /* só para testes: desliga partes (torto, corretor, dpi) */
const OCR_PARAM = { preserve_interword_spaces: '1', user_defined_dpi: '300' };

async function ocrMotor() {
  if (OCR.sched) return OCR.sched;
  if (!window.Tesseract) await new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'vendor/ocr/tesseract.min.js'; s.onload = ok; s.onerror = () => erro(new Error('motor de OCR não encontrado')); document.head.appendChild(s); });
  const n = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1)), sc = Tesseract.createScheduler();
  for (let i = 0; i < n; i++) { const w = await Tesseract.createWorker(OCR_LINGUAS, 1, OCR_OPC()); await w.setParameters(OCR_PARAM); sc.addWorker(w); }
  OCR.sched = sc; OCR.n = n; return sc;
}
async function ocrCuidadoso() {
  if (OCR.cuidadoso) return OCR.cuidadoso;
  await ocrMotor();
  const w = await Tesseract.createWorker(OCR_LINGUAS, 1, OCR_OPC()); await w.setParameters({ ...OCR_PARAM, tessedit_pageseg_mode: '6' });
  return (OCR.cuidadoso = w);
}

/* ---------- tratamento da imagem ---------- */
function cinzaDe(cv) {
  const g = cv.getContext('2d', { willReadFrequently: true }), im = g.getImageData(0, 0, cv.width, cv.height), d = im.data, n = cv.width * cv.height, y = new Uint8ClampedArray(n);
  for (let i = 0, j = 0; i < n; i++, j += 4) y[i] = (d[j] * 299 + d[j + 1] * 587 + d[j + 2] * 114) / 1000;
  return y;
}
function paraCanvas(y, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let i = 0, j = 0; i < y.length; i++, j += 4) { d[j] = d[j + 1] = d[j + 2] = y[i]; d[j + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
}
/* página em branco? (quase nenhum pixel escuro) */
function emBranco(y) { let esc = 0; for (let i = 0; i < y.length; i += 7) if (y[i] < 110) esc++; return esc / (y.length / 7) < .002; }
/* cinza com contraste esticado (percentis 1%–99%) */
function realce(y) {
  const hist = new Uint32Array(256); for (let i = 0; i < y.length; i++) hist[y[i]]++;
  let a = 0, b = 255, s = 0; const lim = y.length * .01;
  for (; a < 255 && (s += hist[a]) < lim; a++); s = 0; for (; b > 0 && (s += hist[b]) < lim; b--);
  if (b - a < 30) return y; const o = new Uint8ClampedArray(y.length), k = 255 / (b - a);
  for (let i = 0; i < y.length; i++) o[i] = (y[i] - a) * k; return o;
}
/* binarização adaptativa (Sauvola por blocos, limiar interpolado) — boa para fotos e luz desigual */
function sauvola(y, w, h) {
  const B = 48, gx = Math.ceil(w / B), gy = Math.ceil(h / B), lim = new Float32Array(gx * gy);
  for (let by = 0; by < gy; by++) for (let bx = 0; bx < gx; bx++) {
    let s = 0, s2 = 0, n = 0;
    const x0 = Math.max(0, (bx - 1) * B), x1 = Math.min(w, (bx + 2) * B), y0 = Math.max(0, (by - 1) * B), y1 = Math.min(h, (by + 2) * B);
    for (let yy = y0; yy < y1; yy += 2) for (let xx = x0; xx < x1; xx += 2) { const v = y[yy * w + xx]; s += v; s2 += v * v; n++; }
    const m = s / n, dp = Math.sqrt(Math.max(0, s2 / n - m * m)); lim[by * gx + bx] = m * (1 + .3 * (dp / 128 - 1));
  }
  const o = new Uint8ClampedArray(y.length);
  for (let yy = 0; yy < h; yy++) {
    const fy = Math.min(gy - 1, Math.max(0, yy / B - .5)), y0 = Math.floor(fy), y1 = Math.min(gy - 1, y0 + 1), ty = fy - y0;
    for (let xx = 0; xx < w; xx++) {
      const fx = Math.min(gx - 1, Math.max(0, xx / B - .5)), x0 = Math.floor(fx), x1 = Math.min(gx - 1, x0 + 1), tx = fx - x0;
      const t = (lim[y0 * gx + x0] * (1 - tx) + lim[y0 * gx + x1] * tx) * (1 - ty) + (lim[y1 * gx + x0] * (1 - tx) + lim[y1 * gx + x1] * tx) * ty;
      o[yy * w + xx] = y[yy * w + xx] > t ? 255 : 0;
    }
  }
  return o;
}

/* ---------- limpeza do texto lido ---------- */
const CLITICOS = /^(se|me|te|nos|vos|lhe|lhes|o|a|os|as|lo|la|los|las|no|na|no-lo|ia|ás|á|emos|ei|ão|ia|iam)\b/;
function limpaOCR(t) {
  t = t.replace(/€e|e€/g, 'e').replace(/(\D)€(?=\D)/g, '$1e').replace(/(^|\s)\$ ?(?=\d)/g, '$1§ ').replace(/\$(?=[a-zà-ú])/g, 's').replace(/ [|=](?= )/g, '').replace(/([.,;:!?])\|/g, '$1').replace(/\n\| ?/g, '\n').replace(/\bPor?t isso\b/g, 'Por isso').replace(/\bpor?t isso\b/g, 'por isso').replace(/ﬁ/g, 'fi').replace(/ﬂ/g, 'fl').replace(/[‘’]/g, "'").replace(/\u00ad/g, '').replace(/[ \t]+/g, ' ');
  let linhas = t.split('\n').map(s => s.trim());
  /* gravuras e ornamentos lidos como texto ("ATARI e Fé Q A SRA NEAS"): sai a linha em que poucas palavras são plausíveis.
     Plausível = está no dicionário ou parece palavra de outra língua (latim, alemão): minúscula, 3+ letras, com vogal */
  const plaus = w => { const l = w.toLowerCase(); if (PALAVRAS && PALAVRAS.has(l)) return w.length > 3 || w === l || /^[A-ZÀ-Ú][a-zà-ú]+$/.test(w);
    return /^[A-ZÀ-Ú]?[a-zà-ü]{2,}$/.test(w) && /[aeiouáéíóúâêôãõày]/.test(l) && !/[^aeiouáéíóúâêôãõàyw]{5}/.test(l); };
  linhas = linhas.filter(l => { const ws = l.match(/[A-Za-zÀ-ú]+/g) || []; if (!ws.length) return !/[^\s\d.,;:()\[\]§—–-]/.test(l);
    const ws3 = ws.filter(w => w.length >= 3); if (!ws3.length) return ws.every(w => CURTAS.test(w.toLowerCase()));
    return ws3.filter(plaus).length / ws3.length >= .5; });
  while (linhas.length && !linhas[0]) linhas.shift(); while (linhas.length && !linhas.at(-1)) linhas.pop();
  let impressa = null;
  const cab = s => { let m = s.match(/^(\d{1,4})\s+[^a-z]{4,}$/) || s.match(/^[^a-z]{4,}?\s+(\d{1,4})$/) || s.match(/^[-—–\s]*(\d{1,4})[-—–\s]*$/); return m ? +m[1] : null; };
  if (linhas.length) { const n = cab(linhas[0]); if (n !== null || /^[A-ZÀ-Ú .,;:'-]{8,}$/.test(linhas[0]) || (linhas[0].length < 40 && /\b[A-ZÀ-Ú]{5,}\b/.test(linhas[0]) && (linhas[0].match(/[a-zà-ú]/g) || []).length < 5 && linhas[1] === '')) { impressa = n ?? (+(linhas[0].match(/\b(\d{1,4})\b/) || [])[1] || null); linhas.shift(); } }
  if (linhas.length) { const n = cab(linhas.at(-1)); if (n !== null) { impressa = impressa ?? n; linhas.pop(); } }
  const paras = linhas.join('\n').split(/\n\s*\n/).map(p => {
    const ls = p.split('\n'); let s = ls[0] || '';
    for (let i = 1; i < ls.length; i++) {
      const prox = ls[i];
      if (/[a-zà-ú]-$/.test(s) && /^[a-zà-ú]/.test(prox)) s = CLITICOS.test(prox) && !/^(a|o|as|os)[a-zà-ú]/.test(prox) ? s + prox : s.slice(0, -1) + prox;
      else if (/^\[\d{1,4}\]/.test(prox)) s += '\n\n' + prox;
      else s += ' ' + prox;
    }
    return s.replace(/ ([,.;:])(?= |$)/g, '$1');
  });
  /* nº de parágrafo (§) da margem, lido no meio da linha como "— 38%" ou "*%36": vira [38] no início do parágrafo */
  for (let k = 0; k < paras.length; k++) {
    let p = paras[k], num = null;
    p = p.replace(/([a-zà-ú])- ?(?:—\s*)?\*?%?(\d{1,4})%? ([a-zà-ú])/g, (m, a, n, b) => { num = num ?? n; return a + b; })
      .replace(/(\s)(?:— ?\*?%?(\d{1,4})%?|\*?%(\d{1,4})|\*?(\d{1,4})%)(?=\s)(?! ?(?:de|da|do|dos|das|em|a|ao)\b)/g, (m, sp, a, b, c) => { num = num ?? (a || b || c); return ''; });
    if (num && !/^\[\d+\]/.test(p)) p = `[${num}] ` + p;
    paras[k] = p;
  }
  /* rodapé: notas no fim da página (começam com número, * ou sobrescrito) ficam separadas do texto corrido */
  const ps = paras.filter(Boolean); let k = ps.length;
  while (k > 1 && /^(\(?\*?\d{1,3}[).:]?|\*+[&8]?|[¹²³⁴⁵⁶⁷⁸⁹⁰]+)\s+[A-ZÀ-Úa-zà-ú«"“(]/.test(ps[k - 1]) && ps[k - 1].length < 900) k--;
  const corpo = ps.slice(0, k).map(x => x.replace(/([a-zà-ú.,;:»”])[¹²³⁴⁵⁶⁷⁸⁹⁰]+/g, '$1').replace(/([a-zà-ú.,;»”]) ?[?º]{1,2}(?=[\s,.;]|$)/g, '$1')), notas = ps.slice(k);
  return { texto: corpo.join('\n\n') + (notas.length ? '\n\n[Notas de rodapé]\n' + notas.join('\n') : ''), impressa };
}
/* cabeçalhos que se repetem em muitas páginas (título corrente) saem do texto */
function tiraCabecalhos(pags) {
  const conta = new Map(), chave = p => (p.split('\n')[0] || '').replace(/\d+/g, '').trim().toLowerCase();
  pags.forEach(p => { const k = chave(p); if (k.length > 5 && k.length < 70) conta.set(k, (conta.get(k) || 0) + 1); });
  const rep = new Set([...conta].filter(([, n]) => n >= Math.max(4, pags.length * .08)).map(([k]) => k));
  return rep.size ? pags.map(p => rep.has(chave(p)) ? p.split('\n').slice(1).join('\n').trim() : p) : pags;
}

function tiraRodapes(pags) {
  const conta = new Map(), chave = p => (p.split('\n').at(-1) || '').replace(/\d+/g, '').trim().toLowerCase();
  pags.forEach(p => { const k = chave(p); if (k.length > 5 && k.length < 90) conta.set(k, (conta.get(k) || 0) + 1); });
  const rep = new Set([...conta].filter(([, n]) => n >= Math.max(4, pags.length * .08)).map(([k]) => k));
  return rep.size ? pags.map(p => rep.has(chave(p)) ? p.split('\n').slice(0, -1).join('\n').trim() : p) : pags;
}
/* proporção de palavras desconhecidas (indicador de OCR ruim) */
let PALAVRAS = null;
/* lista em ordem de frequência: as primeiras ~96 mil são palavras comuns (decidem se um pedaço solto já é palavra);
   o resto, raras ou técnicas, só confirma que a junção existe */
let FORTES = null;
let RANK = null, VOCAB = new Set(), TROCAS = {};
/* a lista (482 mil palavras, dezenas de MB na memória) só serve para importar, reler e corrigir livro: carrega na primeira vez que precisa */
let _palP = null;
const garantePalavras = () => _palP ||= fetch('vendor/ocr/palavras-pt.txt').then(r => r.ok ? r.text() : '').then(async t => {
  const ws = t.split('\n'); PALAVRAS = new Set(ws); FORTES = new Set(ws.slice(0, 96453)); RANK = new Map(ws.map((w, i) => [w, i]));
  /* vocabulário aprendido com os livros limpos e com as correções feitas no leitor */
  try { (await kvGet('ocr:vocab') || []).forEach(w => { VOCAB.add(w); PALAVRAS.add(w); }); TROCAS = (await kvGet('ocr:trocas')) || {}; } catch (e) {}
}).catch(() => { _palP = null; });
async function aprendeVocab(pags) {
  await garantePalavras();
  if (!PALAVRAS) return 0; const n = new Map();
  for (const t of pags) for (const w of (t.toLowerCase().match(/[a-zà-ü]{4,}/g) || [])) if (!PALAVRAS.has(w)) n.set(w, (n.get(w) || 0) + 1);
  const novas = [...n].filter(([, c]) => c >= 2).map(([w]) => w); if (!novas.length) return 0;
  novas.forEach(w => { VOCAB.add(w); PALAVRAS.add(w); });
  await kvSet('ocr:vocab', [...VOCAB].slice(-60000)); return novas.length;
}
/* ---------- corretor: palavra que o OCR errou por 1–2 letras parecidas vira a palavra real mais comum ---------- */
const PARECIDAS = ['iíìïlj1tf!', 'aáàâãoóôõeéêcç', 'uúüvy', 'nhuü', 'mn', 'rn', 'sz5$', 'gq9', 'bh6', 'o0', 'kh'];
const GRUPO = (() => { const g = {}; for (const cl of PARECIDAS) for (const c of cl) g[c] = (g[c] || '') + cl; return g; })();
const TROCA_MULTI = [['rn', 'm'], ['m', 'rn'], ['cl', 'd'], ['li', 'h'], ['ii', 'u'], ['in', 'm'], ['vv', 'w'], ['ni', 'm'], ['iu', 'm'], ['fi', 'fl']];
function candidatos(w, dois) {
  const out = new Set();
  for (let i = 0; i < w.length; i++) {
    for (const c of new Set(GRUPO[w[i]] || '')) if (c !== w[i]) out.add(w.slice(0, i) + c + w.slice(i + 1));
    if (/[iíl1.,'’\-]/.test(w[i])) out.add(w.slice(0, i) + w.slice(i + 1));
  }
  for (const [a, b] of TROCA_MULTI) { let k = w.indexOf(a); while (k >= 0) { out.add(w.slice(0, k) + b + w.slice(k + a.length)); k = w.indexOf(a, k + 1); } }
  if (dois) for (const x of [...out]) for (let i = 0; i < x.length; i++) for (const c of new Set(GRUPO[x[i]] || '')) if (c !== x[i]) out.add(x.slice(0, i) + c + x.slice(i + 1));
  return out;
}
function corrigeTexto(t) {
  if (!PALAVRAS || !RANK) return t;
  return t.split('\n').map(linha => {
    const ws = linha.match(/[A-Za-zÀ-ü0-9$!]+/g) || [];
    /* linha em língua estrangeira (latim, alemão): não mexe */
    const fora = ws.filter(w => w.length > 3 && /^[A-Za-zÀ-ü]+$/.test(w) && !PALAVRAS.has(w.toLowerCase())).length;
    if (ws.length && fora / ws.length > .3) return linha;
    return linha.replace(/[A-Za-zÀ-ü0-9$!]{4,}/g, w => {
      const l = w.toLowerCase(); if (TROCAS[l]) return casa(w, TROCAS[l]);
      if (PALAVRAS.has(l) || /\d{2}/.test(w) || /^[A-ZÀ-Ú]{2,}/.test(w) || /[a-zà-ü][A-ZÀ-Ú]/.test(w)) return w;
      let melhor = null, r = Infinity;
      for (const c of candidatos(l, l.length >= 7)) { if (!PALAVRAS.has(c)) continue; const k = VOCAB.has(c) ? 5000 : RANK.get(c) ?? 1e9; if (k < r) { r = k; melhor = c; } }
      return melhor ? casa(w, melhor) : w;
    });
  }).join('\n');
}
const casa = (orig, nova) => /^[A-ZÀ-Ú]/.test(orig) ? nova[0].toUpperCase() + nova.slice(1) : nova;
/* aprende com a correção feita à mão no leitor: palavra errada → palavra certa, e palavras novas para o dicionário */
async function aprendeCorrecao(antes, depois) {
  await garantePalavras();
  const a = antes.match(/\S+/g) || [], b = depois.match(/\S+/g) || [], n = a.length, m = b.length; if (!n || !m || n * m > 4e6) return;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0; const limpa = x => x.toLowerCase().replace(/^[^a-zà-ü]+|[^a-zà-ü]+$/g, '');
  while (i < n && j < m) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (L[i + 1][j + 1] >= L[i + 1][j] && L[i + 1][j + 1] >= L[i][j + 1]) { const x = limpa(a[i]), y = limpa(b[j]); if (x.length > 2 && y.length > 2 && x !== y && !PALAVRAS?.has(x)) TROCAS[x] = y; if (y.length > 3) { VOCAB.add(y); PALAVRAS?.add(y); } i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  await kvSet('ocr:trocas', TROCAS); await kvSet('ocr:vocab', [...VOCAB].slice(-60000));
}
/* palavras partidas por espaço no texto do PDF ("produ zidos", "sonh o"): junta quando a junção é uma palavra e as partes não são */
const CURTAS = /^(a|o|e|é|à|os|as|um|uma|de|da|do|das|dos|em|no|na|nos|nas|se|me|te|ao|aos|ou|já|só|lá|eu|tu|ele|ela|há|mas|que|por|com|sem|sua|seu|lo|la|lhe|vê|dá|pé|fé|nó|si|ti|mim|nós|vós|ir|ri|ar|mar|sol|lua|céu|mal|bem|até|não|sim|são|ser|ver|dar|ter|vez|fim|dia|mãe|pai|deus|eis|sob|tal|qual|cada|tão|mais|nem|quem|meu|teu|mês|três|dez|cem|mil|lei|rei|luz|paz|voz|cor|dor|amor|ódio|eu|ego|já)$/;
function juntaPartidas(t) {
  if (!PALAVRAS || !t) return t;
  /* palavras de 1–2 letras só valem se forem palavras de verdade ("e", "em", "no"); "m", "n", "co" não */
  const ehPal = x => CURTAS.test(x) || (x.length > 2 && (FORTES || PALAVRAS).has(x)), existe = j => CURTAS.test(j) || (j.length > 2 && PALAVRAS.has(j));
  return t.replace(/([A-Za-zÀ-ú]+) ([a-zà-ú]{1,12})(?![A-Za-zÀ-ú])/g, (m, a, b) => {
    const al = a.toLowerCase(), j = al + b;
    return existe(j) && !(ehPal(al) && ehPal(b)) ? a + b : m;
  }).replace(/\( (?=\S)/g, '(').replace(/(\S) \)/g, '$1)').replace(/([A-Za-zÀ-ú\)]) ([:;,!?])(?=\s)/g, '$1$2');
}
function taxaRuim(t) {
  if (!PALAVRAS || !t) return null;
  const ws = (t.replace(/-\n/g, '').match(/[A-Za-zÀ-ú^~]+/g) || []).filter(w => (w.length >= 4 && w === w.toLowerCase()) || /[\^~]/.test(w));
  return ws.length < 30 ? null : ws.filter(w => !PALAVRAS.has(w)).length / ws.length;
}
/* ---------- ler uma imagem (canvas) com até três tentativas ---------- */
function girado(cv, ang) {
  if (!ang) return cv; const c = document.createElement('canvas'), q = ang % 180 !== 0; c.width = q ? cv.height : cv.width; c.height = q ? cv.width : cv.height;
  const g = c.getContext('2d', { willReadFrequently: true }); g.translate(c.width / 2, c.height / 2); g.rotate(ang * Math.PI / 180); g.drawImage(cv, -cv.width / 2, -cv.height / 2); return c;
}
/* página escaneada de lado ou de cabeça para baixo: descobre a orientação pela confiança da leitura */
async function orientacao(cv) {
  const sc = await ocrMotor(), k = Math.min(1, 1400 / Math.max(cv.width, cv.height)), p = document.createElement('canvas');
  p.width = Math.round(cv.width * k); p.height = Math.round(cv.height * k); p.getContext('2d').drawImage(cv, 0, 0, p.width, p.height);
  const ordem = [0, 90, 270, 180].filter((x, i, a) => a.indexOf(x) === i); let melhor = [0, -1];
  for (const ang of ordem) { const r = await sc.addJob('recognize', girado(p, ang)); const c = (r.data.confidence || 0) * Math.min(1, (r.data.text || '').replace(/\s/g, '').length / 300); if (c > melhor[1]) melhor = [ang, c]; if (c > 70) break; }
  return melhor[0];
}
async function ocrCanvas(cv0, cuidadoso = false, jaGirou = false) {
  const usado = OCR.angulo || 0, r = await ocrCanvasDireto(girado(cv0, usado), cuidadoso);
  if (jaGirou || r.branco || r.conf >= 62) return r;
  const ang = await orientacao(cv0); if (ang === usado) return r;
  const r2 = await ocrCanvasDireto(girado(cv0, ang), cuidadoso);
  if (r2.conf > r.conf + 8) { OCR.angulo = ang; return r2; } return r;
}
/* coluna mais clara perto do meio = vão entre as duas páginas */
function vaoCentral(cv) {
  const y = cinzaDe(cv), w = cv.width, h = cv.height, x0 = Math.floor(w * .4), x1 = Math.ceil(w * .6); let melhor = Math.round(w / 2), mx = -1;
  for (let x = x0; x < x1; x++) { let s = 0; for (let r = 0; r < h; r += 3) s += y[r * w + x]; if (s > mx) { mx = s; melhor = x; } }
  return melhor;
}
/* inclinação (graus) pelo perfil horizontal: as linhas de texto ficam "afiadas" no ângulo certo */
function inclinacao(y, w, h) {
  const k = Math.max(1, Math.round(w / 700)), W = Math.floor(w / k), H = Math.floor(h / k), pts = [];
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) if (y[(r * k) * w + c * k] < 120) pts.push(r, c);
  if (pts.length < 400) return 0; let melhor = 0, sc = -1;
  for (let a = -3; a <= 3.001; a += .2) { const t = Math.tan(a * Math.PI / 180), hist = new Float64Array(H + W); let s2 = 0;
    for (let p = 0; p < pts.length; p += 2) { const rr = Math.round(pts[p] - pts[p + 1] * t) + W; if (rr >= 0 && rr < hist.length) hist[rr]++; }
    for (const v of hist) s2 += v * v; if (s2 > sc) { sc = s2; melhor = a; } }
  return Math.abs(melhor) < .05 ? 0 : melhor;
}
function giraFino(cv, graus) {
  const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const g = c.getContext('2d', { willReadFrequently: true });
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.translate(c.width / 2, c.height / 2); g.rotate(graus * Math.PI / 180); g.drawImage(cv, -cv.width / 2, -cv.height / 2); return c;
}
async function ocrCanvasDireto(cv, cuidadoso = false) {
  /* página dupla (scan de livro aberto): separa no vão do meio e lê cada página sozinha, senão as linhas se misturam */
  if (cv.width > cv.height * 1.15 && !OCR_SEM.dupla) {
    const meio = vaoCentral(cv), mk = (x0, x1) => { const c = document.createElement('canvas'); c.width = x1 - x0; c.height = cv.height; c.getContext('2d').drawImage(cv, x0, 0, c.width, c.height, 0, 0, c.width, c.height); return c; };
    const a = await ocrCanvasDireto(mk(0, meio), cuidadoso), b = await ocrCanvasDireto(mk(meio, cv.width), cuidadoso);
    if (a.branco && b.branco) return a; const ps = [a, b].filter(x => !x.branco);
    return { texto: ps.map(x => x.texto).join('\n\n'), impressa: a.impressa ?? b.impressa, conf: Math.round(ps.reduce((s, x) => s + x.conf, 0) / ps.length) };
  }
  const sc = await ocrMotor(), w = cv.width, h = cv.height; let y = cinzaDe(cv);
  /* scan de 1 bit ampliado fica "em degraus": um desfoque leve devolve a forma das letras ao OCR */
  let bin = 0; for (let i = 0; i < y.length; i += 11) if (y[i] < 8 || y[i] > 247) bin++;
  if (bin / (y.length / 11) > .97) { const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const g2 = c2.getContext('2d', { willReadFrequently: true }); g2.filter = `blur(${Math.max(1, w / 1300).toFixed(1)}px)`; g2.drawImage(cv, 0, 0); y = cinzaDe(c2); }
  if (emBranco(y)) return { texto: '', conf: 100, impressa: null, branco: true };
  /* página torta: mede a inclinação das linhas e endireita antes de ler */
  const ang = OCR_SEM.torto ? 0 : inclinacao(y, w, h); if (Math.abs(ang) >= .3) { const c3 = giraFino(paraCanvas(y, w, h), -ang); y = cinzaDe(c3); }
  const ler = async (img, wk) => { const r = wk ? await wk.recognize(img, { rotateAuto: true }) : await sc.addJob('recognize', img, { rotateAuto: true }); return { t: r.data.text || '', c: r.data.confidence || 0 }; };
  let melhor = await ler(paraCanvas(realce(y), w, h));
  if (melhor.c < 82 || cuidadoso) { const b = await ler(paraCanvas(sauvola(realce(y), w, h), w, h)); if (b.c > melhor.c) melhor = b; }
  if (melhor.c < 70 || cuidadoso) { const c = await ler(paraCanvas(realce(y), w, h), await ocrCuidadoso()); if (c.c > melhor.c + 2) melhor = c; }
  const L = limpaOCR(melhor.t); if (!OCR_SEM.corretor) L.texto = corrigeTexto(L.texto);
  return { texto: L.texto, impressa: L.impressa, conf: Math.round(melhor.c) };
}
/* renderiza a página do PDF em ~300 dpi */
async function canvasPaginaPDF(doc, i, dpi = 300) {
  const pg = await doc.getPage(i + 1), v0 = pg.getViewport({ scale: 1 }), f = dpi / 300;
  const esc = Math.min(dpi / 72, 3300 * f / v0.width, 4600 * f / v0.height), vp = pg.getViewport({ scale: esc });
  const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  await pg.render({ canvasContext: g, viewport: vp }).promise; pg.cleanup(); return c;
}
/* foto/scan de página: amplia se for pequena (o OCR precisa de letras com ~30 px de altura) */
async function canvasImagem(buf) {
  const bmp = await createImageBitmap(new Blob([buf]));
  const k = bmp.width < 1600 ? Math.min(2.5, 2200 / bmp.width) : bmp.width > 4200 ? 4200 / bmp.width : 1;
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(bmp, 0, 0, c.width, c.height); bmp.close?.(); return c;
}

/* ---------- painel de progresso ---------- */
function ocrPainel(st) {
  let el = $('#ocrCard');
  if (!st) { el?.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'ocrCard'; el.className = 'ocrcard'; document.body.appendChild(el); }
  const pct = st.total ? Math.round(st.feitas / st.total * 100) : 0;
  const feitasAgora = st.feitas - (st.ini || 0), resta = feitasAgora > 1 ? Math.round((Date.now() - st.t0) / feitasAgora * (st.total - st.feitas) / 60000) : null;
  el.classList.toggle('min', !!OCR.min);
  el.innerHTML = `<div class="linha" style="gap:6px"><b style="flex:1">Lendo com OCR${OCR.min ? ` · ${pct}%` : ''}</b><button class="mini sec" data-act="ocrMin" title="${OCR.min ? 'Mostrar detalhes' : 'Minimizar'}">${OCR.min ? '▢' : '—'}</button><button class="mini sec" data-act="ocrParar" title="Para agora; o que já foi lido fica guardado e continua da próxima vez">Pausar</button><button class="mini sec" data-act="ocrCancelar" title="Para e descarta o que foi lido deste arquivo">Cancelar</button></div>
    <div class="peq">${esc(st.nome)}</div>
    <div class="barra"><i style="width:${pct}%"></i></div>
    <div class="peq mut">Página ${st.feitas} de ${st.total} · confiança média ${st.conf || '—'}%${resta !== null ? ` · faltam ~${resta < 1 ? '1' : resta} min` : ''}</div>
    <div class="peq mut">Pode continuar usando o programa enquanto isso.</div>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-act="ocrParar"]')) { OCR.parar = true; toast('Pausando… o que já foi lido fica guardado'); }
  if (e.target.closest('[data-act="ocrCancelar"]') && confirm('Cancelar a leitura? O que já foi lido deste arquivo será descartado.')) { OCR.parar = true; OCR.cancelar = true; toast('Cancelando…'); }
  if (e.target.closest('[data-act="ocrMin"]')) { OCR.min = !OCR.min; const el = $('#ocrCard'); if (el) { el.classList.toggle('min', OCR.min); el.querySelector('[data-act="ocrMin"]').textContent = OCR.min ? '▢' : '—'; } }
});

/* ---------- ler um livro inteiro (PDF escaneado ou conjunto de imagens) ---------- */
async function ocrLivro({ nome, chave, total, pegaCanvas, pags }) {
  const pend = (await kvGet('jung:ocrpend:' + chave)) || { pags: [], conf: [], imp: [] };
  const alvo = []; for (let i = 0; i < total; i++) if (pend.pags[i] === undefined && (!pags || pags[i].replace(/\s/g, '').length < 40)) alvo.push(i);
  const media = () => { const c = pend.conf.filter(x => x != null); return c.length ? Math.round(c.reduce((a, b) => a + b, 0) / c.length) : 0; };
  const st = { nome, total, feitas: total - alvo.length, ini: total - alvo.length, conf: media(), t0: Date.now() };
  OCR.parar = false; OCR.cancelar = false; OCR.angulo = 0; ocrPainel(st);
  try { await ocrMotor(); } catch (er) { ocrPainel(null); throw er; }
  st.t0 = Date.now();
  let k = 0, salvas = 0;
  const trabalha = async () => {
    while (k < alvo.length && !OCR.parar) {
      const i = alvo[k++]; let r;
      try { r = await ocrCanvas(await pegaCanvas(i)); } catch (er) { console.warn('OCR página', i + 1, er); r = { texto: '', conf: 0 }; }
      /* página fraca: relê em 400 dpi (letra pequena, notas) e fica a melhor */
      if (!OCR_SEM.dpi && !r.branco && r.conf < 75 && pegaCanvas.length >= 2) { try { const r2 = await ocrCanvas(await pegaCanvas(i, 400), true, true); if (r2.conf > r.conf) r = r2; } catch (er) {} }
      pend.pags[i] = r.texto; pend.conf[i] = r.branco ? null : r.conf; pend.imp[i] = r.impressa;
      st.feitas++; st.conf = media(); ocrPainel(st);
      if (++salvas % 8 === 0) await kvSet('jung:ocrpend:' + chave, pend);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, OCR.n) }, trabalha));
  ocrPainel(null);
  if (OCR.cancelar) { OCR.cancelar = false; await kvSet('jung:ocrpend:' + chave, undefined); return { pausado: true, cancelado: true, feitas: 0, total }; }
  if (OCR.parar) { await kvSet('jung:ocrpend:' + chave, pend); return { pausado: true, feitas: st.feitas, total }; }
  await kvSet('jung:ocrpend:' + chave, undefined);
  const final = Array.from({ length: total }, (_, i) => pend.pags[i] !== undefined ? pend.pags[i] : (pags?.[i] || ''));
  /* página impressa = página do arquivo + deslocamento (o valor mais comum entre os números lidos) */
  const desl = new Map(); pend.imp.forEach((n, i) => { if (n != null && n > 0 && n < 3000) { const d = n - (i + 1); desl.set(d, (desl.get(d) || 0) + 1); } });
  const [offset, votos] = [...desl].sort((a, b) => b[1] - a[1])[0] || [0, 0];
  const conf = Array.from({ length: total }, (_, i) => pend.conf[i] ?? null);
  return { pags: tiraCabecalhos(tiraRodapes(final)), ocr: { media: media(), baixas: conf.map((c, i) => [c, i]).filter(([c]) => c != null && c < 75).map(([, i]) => i), conf, data: new Date().toISOString().slice(0, 10) }, offset: votos >= 3 ? offset : 0 };
}

/* nome do arquivo legível para o cartão de progresso ("12_Carl_G__Jung_-_Psicologia_e_alquimia_--_…" → "Psicologia e alquimia") */
const nomeLegivel = n => { if (!n) return ''; const p = n.replace(/\.[^.]+$/, '').replace(/^[0-9a-f]{8}-(?=\S)/, '').split(/\s*--\s*/)[0];
  try { return limpaTitulo(reparaAcentos(p).replace(/_+/g, ' ')).slice(0, 80); } catch (e) { return p.replace(/_+/g, ' ').slice(0, 80); } };
/* ligaduras perdidas: a fonte do PDF troca "fi"/"fl"/"ff" por um caractere nulo ("signi ␀ cativo", "di ␀ culdades") */
function ligaduras(t) {
  if (!/[\u0000\uFFFD]/.test(t)) return t;
  const tem = w => PALAVRAS ? PALAVRAS.has(w.toLowerCase()) : false, L = ['fi', 'fl', 'ff', 'ffi', 'ffl'];
  return t.replace(/([A-Za-zÀ-ú]*) ?[\u0000\uFFFD] ?([A-Za-zÀ-ú]*)/g, (m, a, b) => {
    for (const l of L) if (a && tem(a + l + b)) return a + l + b;
    for (const l of L) if (tem(l + b) && (!a || tem(a))) return (a ? a + ' ' : '') + l + b;
    return a + 'fi' + b;
  });
}
/* PDF: lê o texto normal; as páginas sem texto (escaneadas) vão para o OCR */
const _lerPDFbase = lerPDF;
lerPDF = async function (buf, prog, f) {
  const pags0 = await _lerPDFbase(buf, prog), meta = pags0.meta;
  /* marcas d'água de sites de download (Studocu etc.) e dados pessoais de quem baixou saem do texto */
  const MARCA = /Downloaded by .*|Scan to open on Studocu|Studocu is not sponsored.*|lOMoAR[A-Za-z]*\|\d+|^\s*Studocu\s*$|\(?[\w.+-]+@[\w-]+\.[\w.]+\)?/gm;
  const pags = pags0.map(t => juntaPartidas(ligaduras(t).replace(MARCA, '').replace(/\n{3,}/g, '\n\n')));
  if (/Studocu/.test(pags0[0] || '') && pags0.length > 2) { pags[0] = ''; }
  const fracas = pags.filter(t => t.replace(/\s/g, '').length < 40).length;
  /* texto que já vem no PDF pode ser um OCR antigo e ruim: compara 3 páginas com o OCR do programa */
  let refazer = false, doc0 = null;
  if (fracas < Math.max(3, pags.length * .1) && pags.length >= 8) {
    try {
      const pdfjs = await import('./vendor/pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = urlAbs('vendor/pdf.worker.min.mjs');
      const ruim = pags.map(taxaRuim), med = ruim.filter(x => x != null).sort((a, b) => a - b);
      if (med.length && med[Math.floor(med.length / 2)] > .04) {
        prog('Conferindo a qualidade do texto do PDF…');
        doc0 = await pdfjs.getDocument({ data: buf.slice(0) }).promise;
        const amostra = [.3, .5, .7].map(x => Math.floor(pags.length * x)); let a = 0, b = 0;
        for (const i of amostra) { const r = await ocrCanvas(await canvasPaginaPDF(doc0, i)); a += taxaRuim(pags[i]) ?? 0; b += taxaRuim(r.texto) ?? 0; }
        refazer = b < a - .045; /* 3 páginas: diferença média de 3 pontos */
        if (refazer) toast('O texto deste PDF veio de um OCR antigo com muitos erros: vou ler o livro de novo com o OCR do programa.');
      }
    } catch (er) { console.warn(er); }
  }
  if (!refazer && fracas < Math.max(3, pags.length * .1)) {
    doc0?.destroy();
    /* PDF com texto: tira número de página e cabeçalho/rodapé repetidos, e acha o deslocamento da numeração */
    const num = x => { const m = (x || '').trim().match(/^[-—–\s]*(\d{1,4})[-—–\s]*$/); return m ? +m[1] : null; };
    const cand = pags.map(t => { const ls = t.split('\n').filter(x => x.trim()), L = ls.length; /* 1ª/2ª e penúltima/última linha: o número pode vir abaixo do cabeçalho */
      return [...new Set([0, 1, L - 2, L - 1])].filter(k => k >= 0 && k < L).map(k => [k, num(ls[k])]).filter(([, n]) => n != null); });
    /* só é número de página o que segue a sequência das páginas (evita apagar o nº de parágrafo § das Obras Completas) */
    const desl = new Map(); cand.forEach((c, i) => c.forEach(([, n]) => { const d = n - (i + 1); desl.set(d, (desl.get(d) || 0) + 1); }));
    const [off, v] = [...desl].sort((a, b) => b[1] - a[1])[0] || [0, 0], ok = v >= Math.max(5, pags.length * .25);
    const limpas = pags.map((t, i) => { if (!ok) return t.trim(); const ls = t.split('\n').filter(x => x.trim()); cand[i].forEach(([k, n]) => { if (n - (i + 1) === off) ls[k] = ''; }); return ls.filter(Boolean).join('\n').trim(); });
    const out = tiraCabecalhos(tiraRodapes(limpas)); out.meta = meta; out.offset = ok ? off : 0;
    return out;
  }
  doc0?.destroy(); prog(refazer ? 'Relendo o livro com OCR…' : `${fracas} páginas escaneadas: lendo com OCR…`);
  const pdfjs = await import('./vendor/pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = urlAbs('vendor/pdf.worker.min.mjs');
  const doc = await pdfjs.getDocument({ data: buf.slice(0) }).promise;
  const nome = nomeLegivel(f?.name) || meta?.titulo || 'Livro';
  const r = await ocrLivro({ nome, chave: (f?.name || 'pdf') + ':' + (f?.size || buf.byteLength), total: pags.length, pegaCanvas: (i, dpi) => canvasPaginaPDF(doc, i, dpi), pags: refazer ? null : pags });
  doc.destroy();
  if (r.pausado) { const e = new Error(`OCR pausado em ${r.feitas} de ${r.total} páginas — importe o mesmo arquivo de novo para continuar de onde parou.`); e.ocrPausa = true; throw e; }
  if (refazer) { /* releitura: em cada página fica a melhor versão — o OCR novo ou o texto que já vinha (gravuras, legendas) */
    const velhas = tiraCabecalhos(tiraRodapes(pags.map(t => t.trim())));
    r.pags.forEach((t, i) => { const a = taxaRuim(velhas[i]), b = taxaRuim(t), cv = r.ocr.conf[i];
      if (velhas[i] && (b == null ? (a != null || cv == null || cv < 60) : a != null && a < b)) { r.pags[i] = velhas[i]; r.ocr.conf[i] = null; } });
    const cs = r.ocr.conf.filter(c => c != null); r.ocr.media = cs.length ? Math.round(cs.reduce((x, y) => x + y, 0) / cs.length) : r.ocr.media;
    r.ocr.baixas = r.ocr.conf.map((c, i) => [c, i]).filter(([c]) => c != null && c < 75).map(([, i]) => i);
  }
  const out = r.pags; out.meta = meta; out.ocr = r.ocr; out.offset = r.offset; return out;
};
/* imagens (fotos ou scans de páginas): todas as selecionadas juntas viram um livro, na ordem do nome */
async function lerImagens(arqs, f) {
  const bufs = []; for (const a of arqs) bufs.push(await a.arrayBuffer());
  const r = await ocrLivro({ nome: f.name, chave: 'img:' + f.name + ':' + f.size, total: bufs.length, pegaCanvas: i => canvasImagem(bufs[i]) });
  if (r.pausado) { const e = new Error(`OCR pausado em ${r.feitas} de ${r.total} imagens — selecione as mesmas imagens de novo para continuar.`); e.ocrPausa = true; throw e; }
  const out = r.pags; out.ocr = r.ocr; out.offset = r.offset; out.bufs = bufs; return out;
}
function agrupaImagens(files) {
  const img = files.filter(f => /\.(png|jpe?g|webp|bmp|gif)$/i.test(f.name)), resto = files.filter(f => !img.includes(f));
  if (!img.length) return files;
  img.sort((a, b) => a.name.localeCompare(b.name, 'pt', { numeric: true }));
  const base = img[0].name.replace(/\.[^.]+$/, '').replace(/[\s_-]*\(?\d+\)?$/, '').replace(/[_]+/g, ' ').trim() || 'Páginas escaneadas';
  const tam = img.reduce((s, f) => s + f.size, 0);
  return [...resto, { name: base + (img.length > 1 ? ` (${img.length} imagens)` : '') + '.img', size: tam, imagens: img, arrayBuffer: async () => new ArrayBuffer(0) }];
}
/* reler uma página, no modo cuidadoso, a partir do leitor */
async function relerPagina(l, i) {
  await garantePalavras();
  let cv;
  if (l.tipo === 'img') { const arq = await kvGet('jung:arq:' + l.id); if (!arq?.[i]) throw new Error('imagem não guardada'); cv = await canvasImagem(arq[i]); }
  else { const buf = await bytesLivro(l); if (!buf) throw new Error('arquivo não encontrado'); const pdfjs = await import('./vendor/pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = urlAbs('vendor/pdf.worker.min.mjs'); const doc = await pdfjs.getDocument({ data: buf.slice(0) }).promise; cv = await canvasPaginaPDF(doc, i); doc.destroy(); }
  return ocrCanvas(cv, true);
}
async function salvaPaginaTexto(l, i, texto, conf) {
  const pg = await textoLivro(l.id); if (l.ocr && conf == null && pg[i]) try { await aprendeCorrecao(pg[i], texto); } catch (e) {} pg[i] = texto; await kvSet('jung:txt:' + l.id, pg); TXTN.set(l.id, pg.map(normUm)); IDX = null;
  if (l.ocr) { if (conf != null) l.ocr.conf[i] = conf; else l.ocr.conf[i] = 100; l.ocr.baixas = l.ocr.conf.map((c, k) => [c, k]).filter(([c]) => c != null && c < 75).map(([, k]) => k); const c = l.ocr.conf.filter(x => x != null); l.ocr.media = Math.round(c.reduce((a, b) => a + b, 0) / (c.length || 1)); }
  await kvSet('jung:livros', LIVROS);
}
