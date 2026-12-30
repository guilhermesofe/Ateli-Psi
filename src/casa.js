/* ============ Estilo da casa (referência: The School of Life) ============
   Três modelos de lâmina: obra + faixa de cor, cartão claro sobre a obra, ou só cor.
   Pintura real, cor tirada da própria obra puxada para o pastel, fonte sem serifa fina,
   rótulo pequeno em versalete e citação com autor embaixo. */
/* mosaico: 9 quadros da mesma obra. Cada um mostra uma parte dela: a automática ou a que ele escolheu arrastando (slide.mosq = { quadro: { x, y, z } }; ver mosaico.js) */
const MOS_POS = [[.2, .2], [.5, .15], [.8, .25], [.15, .5], [.5, .5], [.85, .55], [.25, .8], [.55, .85], [.8, .8]];
const mosGrade = (W, H, si, txt) => { const hb = txt ? H * (txt.length > 170 ? .32 : txt.length > 80 || (si.rotulo && si.autor) ? .26 : .2) : 0, gap = Math.max(2, W * .004); return { hb, gap, cw: (W - gap * 2) / 3, chh: (H - hb - gap * 2) / 3 }; };
function mosCorte(img, si, k, cw, chh) {
  const q = si.mosq?.[k], z = Math.max(q?.z || 3.2, 1, img.width * chh / (cw * img.height)), sw = img.width / z, sh = sw * chh / cw, prende = (v, m) => Math.max(0, Math.min(m, v));
  const sx = prende((q?.x ?? MOS_POS[k][0]) * img.width - sw / 2, img.width - sw), sy = prende((q?.y ?? MOS_POS[k][1]) * img.height - sh / 2, img.height - sh);
  return { sx, sy, sw, sh, z, x: (sx + sw / 2) / img.width, y: (sy + sh / 2) / img.height };
}
const CASA_CURTO = { auto: 'Auto ✦', solido: 'Recorte', faixa: 'Faixa', cartao: 'Cartão', cor: 'Só cor', citacao: 'Trecho', recortes: 'Poema', titulo: 'Título', moldura: 'Moldura', mosaico: 'Mosaico', manchete: 'Chamada', lista: 'Lista', galeria: 'Galeria', ornada: 'Ornada', plaqueta: 'Plaqueta', cena: 'Cena', datilo: 'Máquina', fita: 'Fita', mandala: 'Mandala', arco: 'Arco', circulo: 'Círculo', diptico: 'Díptico', polaroide: 'Polaroide', margem: 'Obra + rodapé', horizontal: 'Faixa horiz.', dourada: 'Moldura dourada', dupla: 'Duas obras', '': 'Obra + texto' };
const CASA_MODELOS = [['auto', 'Automático (pelo tema)'], ['solido', 'Recorte sobre fundo sólido'], ['faixa', 'Obra + faixa'], ['cartao', 'Cartão sobre a obra'], ['cor', 'Só cor'], ['citacao', 'Trecho (cartão)'], ['recortes', 'Poema recortado'], ['titulo', 'Obra + título grande'], ['moldura', 'Obra na moldura (museu)'], ['mosaico', 'Mosaico de detalhes'], ['manchete', 'Manchete sobre a obra'], ['lista', 'Lista (subtítulo + texto sobre a obra)'], ['galeria', 'Galeria (fundo branco)'], ['ornada', 'Capa ornada (creme, serifa, ramos)'], ['plaqueta', 'Plaqueta de museu (obra + etiqueta)'], ['cena', 'Cena (obra + série no canto + título no pé)'], ['datilo', 'Datilografado (fundo escuro, máquina de escrever)'], ['fita', 'Fita (tira vertical da obra sobre cor)'], ['mandala', 'Mandala junguiana (desenhada pelo programa)'], ['arco', 'Arco (obra numa janela em arco sobre cor)'], ['circulo', 'Círculo (obra num medalhão sobre cor)'], ['diptico', 'Díptico (dois recortes da obra lado a lado)'], ['polaroide', 'Polaroide (foto com moldura branca inclinada)'], ['margem', 'Obra em cima + rodapé de cor com o texto'], ['horizontal', 'Faixa horizontal da obra sobre cor'], ['dourada', 'Moldura dourada (parede de museu)'], ['dupla', 'Duas obras lado a lado'], ['', 'Obra inteira + texto']];
const CASA_GRUPOS = [['Obra em destaque', ['', 'faixa', 'titulo', 'manchete', 'cena', 'plaqueta', 'lista', 'margem', 'horizontal', 'fita']], ['Composições', ['arco', 'circulo', 'mosaico', 'diptico', 'dupla', 'recortes', 'solido']], ['Texto e cor', ['cor', 'citacao', 'cartao', 'datilo']]];
/* sem moldura nunca: modelos de moldura antigos viram a obra livre */
const CASA_SEM_MOLDURA = new Set(['moldura', 'dourada', 'galeria', 'polaroide', 'ornada', 'auto', 'mandala']); /* a mandala saiu dos modelos */
const CASA_PASTEIS = ['#efe6dc', '#dcbfc0', '#f3e8c8', '#c9c6d9', '#e9b48f', '#b9c4b4', '#e8d39c', '#d9b8b0', '#c7d3d8'];
const CASA_FONTE = 'Figtree';
const MAND_TIPOS = [['flor', 'Flor no escuro'], ['olhos', 'Lentes e olhos'], ['vitral', 'Vitral com a obra'], ['quaternidade', 'Quaternidade'], ['rosa', 'Rosa dos ventos']];
/* sem escolha manual, o modelo e a cor seguem o tema e o texto do post */
function casaAuto(p, slot) { return ''; /* nada automático: sem escolha, fica a obra inteira com o texto por cima */
  const s = slotInfo(p, slot) || {}, t = norm(textoDoPost(p) || ''), n = (s.texto || '').split(/\s+/).filter(Boolean).length;
  if (s.autor) return 'citacao';
  /* carrossel em lista: capa com título grande; lâminas com "subtítulo ⏎ texto" no formato lista */
  if (typeof slot === 'number' && p.formato !== 'unico' && p.slides.length > 2) { if (slot === 0 && /^\d{1,2}\s/.test((s.texto || '').trim())) return 'ornada'; if (slot === 0 && n && n <= 10) return 'titulo'; if (slot > 0 && /\S\s*\n\s*\S/.test(s.texto || '')) return 'lista'; }                                   /* citação: cartão sobre a obra */
  if (/angust|ansied|luto|exaust|solid|trauma|medo|depress|sombra|grito/.test(t)) return 'cartao';
  if (typeof slot === 'number' && slot > 0 && n && n <= 12) return 'cor'; /* aforismo curto no meio do carrossel */
  return 'faixa';
}
let casaModelo = (p, slot) => { if (p.base === 'col') return 'solido';  const s = slotInfo(p, slot) || {}; const m = s.casa ?? p.casa ?? casaAuto(p, slot); return CASA_SEM_MOLDURA.has(m) ? '' : m; };
/* intensidade da cor conforme o tema: contemplação = pastel; angústia/barroco = mais densa */
const casaMistura = p => { const t = norm(textoDoPost(p) || ''); return /angust|luto|trauma|sombra|culpa|desej|morte|grito/.test(t) ? .28 : /presen|calma|contempl|silenc|pausa|tempo/.test(t) ? .62 : .5; };

function corDaObra(img, m0) {
  if (!img) return null;
  const c = document.createElement('canvas'); c.width = c.height = 24; const x = c.getContext('2d');
  x.drawImage(img, 0, 0, 24, 24); const d = x.getImageData(0, 0, 24, 24).data;
  /* cor mais saturada entre as médias de 4 faixas: evita o cinza e dá a "cara" da obra */
  let best = null, bs = -1;
  for (let f = 0; f < 4; f++) { let r = 0, g = 0, b = 0, n = 0; for (let y = f * 6; y < f * 6 + 6; y++) for (let k = 0; k < 24; k++) { const i = (y * 24 + k) * 4; r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    r /= n; g /= n; b /= n; const s = Math.max(r, g, b) - Math.min(r, g, b); if (s > bs) { bs = s; best = [r, g, b]; } }
  const m = m0 ?? .55, cr = [239, 230, 220]; /* mistura com creme = pastel */
  return '#' + best.map((v, i) => Math.round(v * (1 - m) + cr[i] * m).toString(16).padStart(2, '0')).join('');
}
const escuraOuClara = hex => { if (typeof tintaPara === 'function') { const t = tintaPara(hex, _pintaTxt()); if (t) return t; } const n = parseInt(hex.slice(1), 16); const l = (.2126 * (n >> 16) + .7152 * (n >> 8 & 255) + .0722 * (n & 255)) / 255; return l > .55 ? '#2e2a27' : '#f7f2ea'; };

function capa(ctx, img, x, y, w, h) {
  if (!img) return;
  const k = Math.max(w / img.width, h / img.height);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.drawImage(img, x + (w - img.width * k) / 2, y + (h - img.height * k) / 2, img.width * k, img.height * k); ctx.restore();
}
/* menor letra permitida numa arte: 24 px em 1080 (abaixo disso não se lê no celular) */
const miudo = ctx => ctx.canvas.width * .0223;
function blocoTexto(ctx, { txt, rotulo, autor, x, y, w, h, fs, cor }) {
  ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = cor;
  ctx.font = `300 ${fs}px "${CASA_FONTE}", "Segoe UI", sans-serif`;
  let tam = fs, lines = quebrar(ctx, txt, w);
  while (lines.length * tam * 1.32 > h * .8 && tam > fs * .55) { tam *= .92; ctx.font = `300 ${tam}px "${CASA_FONTE}", "Segoe UI", sans-serif`; lines = quebrar(ctx, txt, w); }
  /* rótulo e autor nunca menores que o legível no celular; o conjunto encolhe até caber com folga na área */
  let lh, rs, gap, al, tot; const esp = () => Math.min(rs * .28, tam * .1);
  for (;;) {
    lh = tam * 1.32; rs = Math.max(tam * .36, miudo(ctx)); gap = tam * .9;
    ctx.save(); ctx.font = `500 ${rs}px "${CASA_FONTE}", sans-serif`; try { ctx.letterSpacing = `${esp()}px`; } catch (e) {} al = autor ? String(autor).split('\n').flatMap(l => quebrar(ctx, l.toUpperCase(), w)) : []; ctx.restore();
    tot = (rotulo ? rs + gap : 0) + lines.length * lh + (al.length ? gap * .8 + al.length * rs * 1.5 : 0);
    if (tot <= h * .88 || tam <= fs * .5) break;
    tam *= .95; ctx.font = `300 ${tam}px "${CASA_FONTE}", "Segoe UI", sans-serif`; lines = quebrar(ctx, txt, w);
  }
  let yy = y + (h - tot) / 2; const cx = x + w / 2;
  const versalete = (s, yv) => { ctx.save(); ctx.font = `500 ${rs}px "${CASA_FONTE}", sans-serif`; try { ctx.letterSpacing = `${esp()}px`; } catch (e) {} ctx.globalAlpha = .85; ctx.fillText(s.toUpperCase(), cx, yv); ctx.restore(); };
  if (rotulo) { versalete(rotulo, yy); yy += rs + gap; }
  ctx.font = `300 ${tam}px "${CASA_FONTE}", "Segoe UI", sans-serif`;
  lines.forEach((l, i) => ctx.fillText(l, cx, yy + i * lh)); yy += lines.length * lh;
  al.forEach((l, i) => versalete(l, yy + gap * .8 + i * rs * 1.5));
}

const _desenharAntigo = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  const modelo = casaModelo(post, slot);
  if (!modelo || post.base === 'col') return _desenharAntigo(cv, post, slot, escala, guia);
  const [W0, H0] = FMT[typeof slot === 'number' ? 'slide' : slot]; const W = Math.round(W0 * escala), H = Math.round(H0 * escala);
  cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  let img = await imagemDaLamina(post, slot); if (!img && typeof slot !== 'number') img = await getImg(`img:${post.id}:0`);
  const si = slotInfo(post, slot) || {};
  const txt = slot === 'story' ? (si.texto || post.slides[0]?.texto || '') : (si.texto || '');
  const fundo = si.corCasa || post.corCasa || corDaObra(img, casaMistura(post)) || CASA_PASTEIS[seedOf(post.id) % CASA_PASTEIS.length];
  try { await document.fonts.load(`300 40px "${CASA_FONTE}"`); await document.fonts.load(`500 20px "${CASA_FONTE}"`); } catch (e) {}
  const fs = (si.layout?.tam || 56) * W / 1080 * .86;
  const t = { txt, rotulo: si.rotulo ?? '', autor: si.autor ?? '', fs };
  if (modelo === 'citacao') {
    ctx.fillStyle = '#fbf9f4'; ctx.fillRect(0, 0, W, H);
    const fx = H * .035; ctx.fillStyle = si.corCasa || post.corCasa || '#e9c46a'; ctx.fillRect(W * .04, H - fx - H * .03, W * .92, fx);
    const ff = `"EB Garamond", Georgia, serif`; let tam = fs * 1.05; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.font = `400 ${tam}px ${ff}`; let ls = quebrar(ctx, txt, W * .66);
    while (ls.length * tam * 1.3 > H * .55 && tam > fs * .5) { tam *= .92; ctx.font = `400 ${tam}px ${ff}`; ls = quebrar(ctx, txt, W * .66); }
    const lh = tam * 1.3, bw = Math.max(...ls.map(l => ctx.measureText(l).width)), x0 = (W - bw) / 2, y0 = (H - ls.length * lh) / 2 - H * .02;
    if (si.rotulo) { ctx.save(); ctx.font = `500 ${Math.max(tam * .38, miudo(ctx))}px "${CASA_FONTE}", sans-serif`; try { ctx.letterSpacing = `${tam * .1}px`; } catch (e) {} ctx.fillStyle = '#8a8178'; ctx.fillText(si.rotulo.toUpperCase(), x0, y0 - tam * 1.1); ctx.restore(); }
    ctx.fillStyle = '#2b2724'; ls.forEach((l, i) => ctx.fillText(l, x0, y0 + i * lh));
    if (si.autor) { ctx.save(); ctx.font = `700 ${Math.max(tam * .5, miudo(ctx))}px ${ff}`; try { ctx.letterSpacing = `${tam * .06}px`; } catch (e) {} ctx.fillStyle = '#b23a2e'; ctx.textAlign = 'right'; const xd = Math.min(W * .92, Math.max(x0 + bw, W * .5)); si.autor.split('\n').flatMap((l, k) => quebrar(ctx, (k ? '' : '—') + l.toUpperCase(), xd - W * .08)).forEach((l, k) => ctx.fillText(l, xd, y0 + ls.length * lh + tam * .5 + k * Math.max(tam * .62, miudo(ctx) * 1.3))); ctx.restore(); }
    return;
  }

  if (modelo === 'ornada') {
    /* creme, filete duplo, ramos finos nos cantos; número grande se o texto começa por ele; *palavra* em itálico bordô; obra num arco */
    const creme = si.corCasa || post.corCasa || '#f4ecdd', tinta = '#3a2a22', bord = '#7a2e2a', ramo = '#6f7a5a';
    ctx.fillStyle = creme; ctx.fillRect(0, 0, W, H);
    const m = W * .045; ctx.strokeStyle = tinta; ctx.globalAlpha = .55; ctx.lineWidth = W * .0015; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); ctx.strokeRect(m + W * .012, m + W * .012, W - 2 * m - W * .024, H - 2 * m - W * .024); ctx.globalAlpha = 1;
    const sprig = (x, y, ang) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.strokeStyle = ramo; ctx.fillStyle = ramo; ctx.lineWidth = W * .002; const L = W * .13;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L * .5, -L * .12, L, 0); ctx.stroke();
      for (let i = 1; i <= 5; i++) { const t = i / 6, px = L * t, py = -L * .12 * 4 * t * (1 - t) * .5; for (const sg of [-1, 1]) { ctx.save(); ctx.translate(px, py); ctx.rotate(sg * .7 - .2); ctx.beginPath(); ctx.ellipse(L * .045, 0, L * .05 * (1 - t * .4), L * .018, 0, 0, 7); ctx.globalAlpha = .75; ctx.fill(); ctx.restore(); } }
      ctx.restore(); };
    const q = m + W * .03; sprig(q, q, Math.PI / 4); sprig(W - q, q, Math.PI * 3 / 4); sprig(q, H - q, -Math.PI / 4); sprig(W - q, H - q, -Math.PI * 3 / 4);
    const ff = `"EB Garamond", "Cormorant Garamond", Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    let corpo = txt.trim(), num = ''; const mn = corpo.match(/^(\d{1,2})\s+(.*)$/s); if (mn) { num = mn[1]; corpo = mn[2]; }
    const temImg = !!img, alturaTxt = temImg ? H * .42 : H * .7; let y = H * (temImg ? .1 : .16);
    if (si.rotulo) { ctx.save(); ctx.font = `500 ${fs * .34}px "${CASA_FONTE}", sans-serif`; try { ctx.letterSpacing = `${fs * .1}px`; } catch (e) {} ctx.fillStyle = bord; ctx.fillText(si.rotulo.toUpperCase(), W / 2, y); ctx.restore(); y += fs * .8; }
    if (num) { ctx.font = `600 ${fs * 3}px ${ff}`; ctx.fillStyle = bord; ctx.fillText(num, W / 2, y); y += fs * 3.35; }
    /* linhas com *itálico* */
    let tam = fs * 1.25; const lar = W * .74;
    const pecas = l => l.split(/(\*[^*]+\*)/).filter(Boolean).map(p => p.startsWith('*') ? [p.slice(1, -1), 1] : [p, 0]);
    const lay = () => { ctx.font = `500 ${tam}px ${ff}`; return quebrar(ctx, corpo.replace(/\*/g, '​'), lar); };
    let ls = lay(); while (ls.length * tam * 1.12 > alturaTxt - (y - H * .1) && tam > fs * .6) { tam *= .92; ls = lay(); }
    /* reaplica o itálico: palavras marcadas */
    const marc = new Set([...corpo.matchAll(/\*([^*]+)\*/g)].flatMap(x => x[1].split(/\s+/)));
    for (const l of ls) { const ws = l.replace(/​/g, '').split(' '); const fz = w => `${marc.has(w) ? 'italic 600' : '500'} ${tam}px ${ff}`; let tot = 0; ws.forEach((w, i) => { ctx.font = fz(w); tot += ctx.measureText(w + (i < ws.length - 1 ? ' ' : '')).width; });
      let x = (W - tot) / 2; ctx.textAlign = 'left'; ws.forEach((w, i) => { ctx.font = fz(w); ctx.fillStyle = marc.has(w) ? bord : tinta; const ww = w + (i < ws.length - 1 ? ' ' : ''); ctx.fillText(ww, x, y); x += ctx.measureText(ww).width; }); y += tam * 1.12; }
    ctx.textAlign = 'center';
    if (si.autor) { ctx.save(); ctx.font = `italic 400 ${fs * .55}px ${ff}`; ctx.fillStyle = tinta; ctx.globalAlpha = .8; ctx.fillText(si.autor, W / 2, y + fs * .3); ctx.restore(); y += fs; }
    if (temImg) { const aw = W * .5, top = Math.max(y + H * .07, H * .4), ah = H * .9 - top - m, ax = (W - aw) / 2;
      ctx.save(); ctx.beginPath(); ctx.moveTo(ax, top + aw / 2); ctx.arc(ax + aw / 2, top + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(ax + aw, top + ah); ctx.lineTo(ax, top + ah); ctx.closePath(); ctx.clip(); capa(ctx, img, ax, top, aw, ah); ctx.restore();
      ctx.strokeStyle = tinta; ctx.globalAlpha = .5; ctx.lineWidth = W * .0015; ctx.beginPath(); const o = W * .012; ctx.moveTo(ax - o, top + ah + o); ctx.lineTo(ax - o, top + aw / 2); ctx.arc(ax + aw / 2, top + aw / 2, aw / 2 + o, Math.PI, 0); ctx.lineTo(ax + aw + o, top + ah + o); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1; }
    return;
  }

  if (modelo === 'plaqueta' && img) {
    /* obra inteira; etiqueta branca no pé (nome em versal fina, bordô) e tarja escura pequena com data/autor, como parede de museu */
    capa(ctx, img, 0, 0, W, H); if (!txt && !si.autor) return;
    const ff = `"${CASA_FONTE}", "Segoe UI", sans-serif`, bord = si.corCasa || post.corCasa || '#8e2b25';
    let tam = fs * 1.1; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const fonte = () => { ctx.font = `300 ${tam}px ${ff}`; try { ctx.letterSpacing = `${tam * .04}px`; } catch (e) {} };
    fonte(); let ls = quebrar(ctx, txt.toUpperCase(), W * .7); while (ls.length > 2 && tam > fs * .72) { tam *= .9; fonte(); ls = quebrar(ctx, txt.toUpperCase(), W * .7); }
    const pad = tam * .45, lh = tam * 1.15, bw = Math.max(0, ...ls.map(l => ctx.measureText(l).width)) + pad * 2, bh = ls.length * lh + pad * .9;
    const dir = (si.layout?.alinh || 'dir') !== 'esq', x0 = dir ? W - bw - W * .0 : 0, y0 = H * .8 - bh;
    if (txt) { ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.fillRect(x0, y0, bw, bh); ctx.fillStyle = bord; ls.forEach((l, i) => ctx.fillText(l, x0 + pad, y0 + pad * .45 + lh * (i + .5))); }
    if (si.autor || si.rotulo) { const t2 = Math.max(tam * .36, miudo(ctx)); ctx.font = `500 ${t2}px ${ff}`; try { ctx.letterSpacing = `${t2 * .08}px`; } catch (e) {} const st = (si.autor || si.rotulo).toUpperCase(), w2 = ctx.measureText(st).width + t2 * 1.6, h2 = t2 * 1.7, x2 = dir ? x0 - (txt ? 0 : w2) + (txt ? Math.min(pad, bw - w2) * 0 : 0) : x0 + (txt ? bw - w2 : 0);
      const xx = txt ? Math.min(x0 + pad * .5, W - w2) : (dir ? W - w2 : 0); ctx.fillStyle = 'rgba(38,40,48,.9)'; ctx.fillRect(xx, txt ? y0 + bh : y0 + bh - h2, w2, h2); ctx.fillStyle = '#f1ede6'; ctx.fillText(st, xx + t2 * .8, (txt ? y0 + bh : y0 + bh - h2) + h2 / 2); }
    try { ctx.letterSpacing = '0px'; } catch (e) {}
    return;
  }

  if (modelo === 'cena' && img) {
    /* obra como cena de cinema; nome da série no canto com filete; título curto em versal no pé */
    capa(ctx, img, 0, 0, W, H);
    const g = ctx.createLinearGradient(0, H * .55, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const ff = `"${CASA_FONTE}", "Segoe UI", sans-serif`, serie = si.rotulo || post.serie || '';
    if (serie) { const t = fs * .5, x = W * .06, y = W * .06; ctx.font = `600 ${t}px ${ff}`; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 6;
      const ls = quebrar(ctx, serie, W * .4); ls.forEach((l, i) => ctx.fillText(l, x + t * .55, y + i * t * 1.1)); ctx.fillRect(x, y, Math.max(2, t * .09), ls.length * t * 1.1); ctx.shadowBlur = 0; }
    if (txt) { let tam = fs * .82; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; const fz = () => { ctx.font = `700 ${tam}px ${ff}`; try { ctx.letterSpacing = `${tam * .02}px`; } catch (e) {} };
      fz(); let ls = quebrar(ctx, txt.toUpperCase(), W * .78); while (ls.length > 3 && tam > fs * .66) { tam *= .9; fz(); ls = quebrar(ctx, txt.toUpperCase(), W * .78); }
      ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = tam * .3; const lh = tam * 1.12, yb = H * .9; ls.forEach((l, i) => ctx.fillText(l, W / 2, yb - (ls.length - 1 - i) * lh)); ctx.shadowBlur = 0; try { ctx.letterSpacing = '0px'; } catch (e) {} }
    return;
  }

  if (modelo === 'datilo') {
    /* parágrafos: o 2º recuado; o último na cor de destaque; _trecho_ sublinhado */
    const bg = si.corCasa || post.corCasa || '#2b1d16', cl = '#efe6d8', ac = '#d9493a';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    try { await document.fonts.load(`400 40px "Courier Prime"`); } catch (e) {}
    const ff = `"Courier Prime", "Courier New", monospace`; const pars = txt.split(/\n\s*\n|\n/).map(x => x.trim()).filter(Boolean);
    let tam = fs * 1.05; const mx = W * .08; let blocos;
    const lay = () => { ctx.font = `400 ${tam}px ${ff}`; return pars.map((p, i) => quebrar(ctx, p, W - mx * 2 - (i % 2 ? W * .1 : 0))); };
    blocos = lay(); const alt = () => blocos.reduce((a, b) => a + b.length * tam * 1.15, 0) + (blocos.length - 1) * tam * .9;
    while (alt() > H * .84 && tam > fs * .45) { tam *= .92; blocos = lay(); }
    let y = W * .08; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    blocos.forEach((ls, i) => { const x0 = mx + (i % 2 ? W * .1 : 0), ult = i === blocos.length - 1 && blocos.length > 1;
      ls.forEach(l => { let x = x0; l.split(/(_[^_]+_)/).filter(Boolean).forEach(seg => { const sub = /^_.*_$/.test(seg), t = sub ? seg.slice(1, -1) : seg; ctx.fillStyle = ult ? ac : cl; ctx.fillText(t, x, y); const w = ctx.measureText(t).width; if (sub) ctx.fillRect(x, y + tam * 1.02, w, Math.max(1, tam * .05)); x += w; }); y += tam * 1.15; });
      y += tam * .9; });
    return;
  }
  if (modelo === 'mandala') {
    const pal = (CORES_OBRA[post.id] || []).slice(1).concat(post.pal || []).filter(Boolean), ouro = '#c9a440';
    const bg = si.corCasa || post.corCasa || '#15131a', ink = bg[0] === '#' ? escuraOuClara(bg) : '#f7f2ea';
    const c1 = pal[0] || '#a8322a', c2 = pal[1] || '#2b4f8f', c3 = pal[2] || '#2f5a3f';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const cx = W / 2, cy = txt ? H * .4 : H / 2, R = W * .34, tipo = si.mtipo || post.mtipo || 'flor', lw = Math.max(1, W * .003);
    ctx.save(); ctx.translate(cx, cy); ctx.lineWidth = lw; ctx.strokeStyle = ouro;
    const anel = (r, n, f) => { for (let k = 0; k < n; k++) { ctx.save(); ctx.rotate(k * 2 * Math.PI / n); f(k); ctx.restore(); } };
    const circ = (r, fill, stroke = ouro) => { ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); } };
    circ(R * 1.08, null); circ(R * 1.02, null);
    anel(R, 48, () => { ctx.beginPath(); ctx.arc(0, -R * 1.05, R * .012, 0, 7); ctx.fillStyle = ouro; ctx.fill(); });
    if (tipo === 'flor') {
      /* flor branca de muitas pétalas, coração dourado, folhas verdes, duas serpentes no pé, estrela no alto */
      ctx.save(); ctx.fillStyle = '#2f5a3a'; ctx.strokeStyle = '#c9a440';
      for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, R * .35); ctx.bezierCurveTo(sx * R * .95, R * .55, sx * R * 1.0, -R * .05, sx * R * .78, -R * .2); ctx.bezierCurveTo(sx * R * .7, R * .2, sx * R * .4, R * .38, 0, R * .35); ctx.fill(); ctx.stroke(); }
      ctx.restore();
      for (const [n, r0, rw, rh] of [[22, .5, .09, .2], [16, .36, .085, .17], [11, .22, .07, .13]]) anel(R, n, k => { ctx.beginPath(); ctx.ellipse(0, -R * r0, R * rw, R * rh, 0, 0, 7); ctx.fillStyle = '#f7f4ec'; ctx.fill(); ctx.strokeStyle = 'rgba(60,55,45,.55)'; ctx.stroke(); });
      anel(R, 24, () => { ctx.beginPath(); ctx.moveTo(0, -R * .06); ctx.lineTo(0, -R * .3); ctx.strokeStyle = 'rgba(60,55,45,.35)'; ctx.stroke(); });
      circ(R * .06, ouro, null); ctx.strokeStyle = ouro;
      for (const sx of [-1, 1]) { ctx.beginPath(); for (let t = 0; t <= 1; t += .02) { const x = sx * R * (.08 + t * .55), y = R * (.78 + Math.sin(t * Math.PI * 3) * .05); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = lw * 2.2; ctx.stroke(); ctx.lineWidth = lw; }
      ctx.fillStyle = ouro; ctx.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? R * .018 : R * .045, a = k * Math.PI / 5 - Math.PI / 2; ctx.lineTo(rr * Math.cos(a), -R * .88 + rr * Math.sin(a)); } ctx.fill();
    } else if (tipo === 'olhos') {
      /* disco escuro com faixas douradas onduladas, seis lentes azuis com um olho verde e um ponto vermelho, teia de estrela no centro */
      circ(R, '#111014', null);
      anel(R, 12, () => { for (const f of [.97, .9, .83]) { ctx.beginPath(); ctx.arc(0, -R * .78, R * .2 * f, Math.PI * 1.1, Math.PI * 1.9); ctx.strokeStyle = '#d8b54a'; ctx.lineWidth = lw * 3; ctx.stroke(); } ctx.lineWidth = lw; });
      anel(R, 6, () => { ctx.beginPath(); ctx.ellipse(0, -R * .42, R * .3, R * .22, 0, 0, 7); const g = ctx.createRadialGradient(0, -R * .42, R * .02, 0, -R * .42, R * .3); g.addColorStop(0, '#6f9fd0'); g.addColorStop(1, '#244f86'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#d8b54a'; ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -R * .55, R * .08, 0, 7); ctx.fillStyle = '#3d6e57'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -R * .55, R * .03, 0, 7); ctx.fillStyle = '#e24a3b'; ctx.fill(); });
      ctx.strokeStyle = '#d8b54a'; for (const r of [.24, .16, .08]) { ctx.beginPath(); for (let k = 0; k <= 12; k++) { const rr = k % 2 ? R * r * .5 : R * r, a = k * Math.PI / 6 - Math.PI / 2; ctx.lineTo(rr * Math.cos(a), rr * Math.sin(a)); } ctx.stroke(); }
      anel(R, 6, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -R * .25); ctx.stroke(); });
    } else if (tipo === 'vitral') {
      /* oito janelas ovais em volta de uma estrela; cada janela mostra um detalhe diferente da obra do post */
      circ(R * .98, '#7a2a22', null);
      anel(R, 16, k => { ctx.beginPath(); ctx.ellipse(0, -R * .9, R * .05, R * .12, 0, 0, 7); ctx.fillStyle = k % 2 ? '#2b4f8f' : '#d8b54a'; ctx.fill(); });
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 - Math.PI / 2, x = Math.cos(a) * R * .6, y = Math.sin(a) * R * .6, rw = R * .2, rh = R * .25;
        ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, 0, rw, rh, 0, 0, 7); ctx.save(); ctx.clip();
        if (img) { const sw = img.width / 3, sh = img.height / 3, sx = (k % 3) * sw, sy = (Math.floor(k / 3) % 3) * sh; ctx.rotate(-(a + Math.PI / 2)); ctx.drawImage(img, sx, sy, sw, sh, -rh, -rh, rh * 2, rh * 2); }
        else { ctx.fillStyle = [c1, c2, c3][k % 3]; ctx.fill(); }
        ctx.restore(); ctx.lineWidth = lw * 3; ctx.strokeStyle = '#d8b54a'; ctx.stroke(); ctx.lineWidth = lw; ctx.restore(); }
      circ(R * .26, '#1e3f78', '#d8b54a'); ctx.fillStyle = '#d8b54a'; ctx.beginPath(); for (let k = 0; k < 16; k++) { const rr = k % 2 ? R * .07 : R * .2, a = k * Math.PI / 8 - Math.PI / 2; ctx.lineTo(rr * Math.cos(a), rr * Math.sin(a)); } ctx.fill();
    } else if (tipo === 'quaternidade') {
      [c1, c2, c3, pal[3] || '#c98a46'].forEach((cor, k) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R * .92, k * Math.PI / 2 - Math.PI / 2, (k + 1) * Math.PI / 2 - Math.PI / 2); ctx.closePath(); ctx.fillStyle = cor; ctx.fill(); ctx.stroke(); });
      ctx.lineWidth = lw * 3; ctx.beginPath(); ctx.moveTo(-R * .92, 0); ctx.lineTo(R * .92, 0); ctx.moveTo(0, -R * .92); ctx.lineTo(0, R * .92); ctx.stroke(); ctx.lineWidth = lw;
      circ(R * .5, null); circ(R * .22, ouro, null);
      anel(R, 4, () => { ctx.beginPath(); ctx.arc(0, -R * .7, R * .07, 0, 7); ctx.fillStyle = bg; ctx.fill(); ctx.stroke(); });
    } else {
      anel(R, 16, k => { ctx.beginPath(); ctx.moveTo(0, -R * (k % 2 ? .7 : .95)); ctx.lineTo(R * .07, 0); ctx.lineTo(-R * .07, 0); ctx.closePath(); ctx.fillStyle = k % 2 ? c2 : c1; ctx.fill(); ctx.stroke(); });
      circ(R * .3, c3); anel(R, 8, () => { ctx.beginPath(); ctx.ellipse(0, -R * .16, R * .06, R * .13, 0, 0, 7); ctx.fillStyle = c1; ctx.fill(); ctx.stroke(); }); circ(R * .07, ouro, null);
    }
    ctx.restore();
    if (txt) { const ser = `"Cormorant Garamond", "EB Garamond", Georgia, serif`; let tam = fs * 1.05; ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.font = `italic 500 ${tam}px ${ser}`;
      let ls = quebrar(ctx, txt, W * .8), y0 = cy + R * 1.2, alt = H - y0 - H * .05; while (ls.length * tam * 1.15 > alt && tam > fs * .45) { tam *= .9; ctx.font = `italic 500 ${tam}px ${ser}`; ls = quebrar(ctx, txt, W * .8); }
      const y1 = y0 + (alt - ls.length * tam * 1.15) / 2; ls.forEach((l, i) => ctx.fillText(l, W / 2, y1 + i * tam * 1.15));
      if (si.autor) { ctx.font = `500 ${Math.max(fs * .3, miudo(ctx))}px "${CASA_FONTE}", sans-serif`; ctx.fillText(si.autor.toUpperCase(), W / 2, y1 + ls.length * tam * 1.15 + fs * .3); } }
    return;
  }
  if (['arco', 'circulo', 'diptico', 'polaroide', 'margem', 'horizontal', 'dourada', 'dupla'].includes(modelo) && img) {
    const bg = si.corCasa || post.corCasa || corDaObra(img, .5) || '#efe6dc', ink = bg[0] === '#' ? escuraOuClara(bg) : '#1b1b1b';
    const serif = `"Cormorant Garamond", "EB Garamond", Georgia, serif`;
    const textoPe = (y0, alt, cor = ink) => { if (!txt && !si.rotulo) return; let tam = fs * 1.05; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = cor;
      const mi = Math.max(fs * .34, miudo(ctx)), fMi = `500 ${mi}px "${CASA_FONTE}", sans-serif`; ctx.font = fMi;
      if (si.rotulo) { ctx.fillText(si.rotulo.toUpperCase(), W / 2, y0); y0 += mi * 1.9; alt -= mi * 1.9; }
      if (!txt) return; const la = si.autor ? si.autor.split('\n').flatMap(l => quebrar(ctx, l.toUpperCase(), W * .84)) : []; if (la.length) alt -= mi * (.9 + la.length * 1.3); ctx.font = `italic 500 ${tam}px ${serif}`; let ls = quebrar(ctx, txt, W * .8);
      while (ls.length * tam * 1.15 > alt && tam > fs * .45) { tam *= .9; ctx.font = `italic 500 ${tam}px ${serif}`; ls = quebrar(ctx, txt, W * .8); }
      const y1 = y0 + (alt - ls.length * tam * 1.15) / 2; ls.forEach((l, i) => ctx.fillText(l, W / 2, y1 + i * tam * 1.15));
      ctx.font = fMi; la.forEach((l, i) => ctx.fillText(l, W / 2, y1 + ls.length * tam * 1.15 + mi * (.9 + i * 1.3))); };
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    if (modelo === 'arco') { const aw = W * .62, ah = H * .6, ax = (W - aw) / 2, ay = H * .07;
      ctx.save(); ctx.beginPath(); ctx.moveTo(ax, ay + ah); ctx.lineTo(ax, ay + aw / 2); ctx.arc(W / 2, ay + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(ax + aw, ay + ah); ctx.closePath(); ctx.clip(); capa(ctx, img, ax, ay, aw, ah); ctx.restore();
      textoPe(ay + ah + H * .03, H - ay - ah - H * .07); }
    if (modelo === 'circulo') { const r = W * .3, cy = H * .36;
      ctx.save(); ctx.beginPath(); ctx.arc(W / 2, cy, r, 0, Math.PI * 2); ctx.clip(); capa(ctx, img, W / 2 - r, cy - r, r * 2, r * 2); ctx.restore();
      ctx.strokeStyle = ink; ctx.globalAlpha = .35; ctx.lineWidth = Math.max(1, W * .002); ctx.beginPath(); ctx.arc(W / 2, cy, r * 1.06, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
      textoPe(cy + r * 1.2, H - cy - r * 1.2 - H * .05); }
    if (modelo === 'diptico') { const g = W * .03, pw = (W - g * 3) / 2, ph = H * .66, py = H * .06;
      const k = Math.max(pw * 2 / img.width, ph / img.height), dw = img.width * k, ox = (pw * 2 + g - dw) / 2;
      [0, 1].forEach(i => { const x = g + i * (pw + g); ctx.save(); ctx.beginPath(); ctx.rect(x, py, pw, ph); ctx.clip(); ctx.drawImage(img, g + ox, py + (ph - img.height * k) / 2, dw, img.height * k); ctx.restore(); });
      textoPe(py + ph + H * .03, H - py - ph - H * .06); }
    if (modelo === 'polaroide') { const pw = W * .7, ph = pw * 1.18, b = pw * .05;
      ctx.save(); ctx.translate(W / 2, H * .44); ctx.rotate(-.035); ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = W * .03; ctx.shadowOffsetY = W * .01;
      ctx.fillStyle = '#fbf8f2'; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); ctx.shadowColor = 'transparent'; capa(ctx, img, -pw / 2 + b, -ph / 2 + b, pw - b * 2, pw - b * 2);
      if (txt) { let tam = fs * .7; ctx.fillStyle = '#2e2a27'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `italic 500 ${tam}px ${serif}`; let ls = quebrar(ctx, txt, pw * .86);
        while (ls.length * tam * 1.1 > ph - pw - b && tam > fs * .3) { tam *= .9; ctx.font = `italic 500 ${tam}px ${serif}`; ls = quebrar(ctx, txt, pw * .86); }
        const yc = (pw - b) / 2; ls.forEach((l, i) => ctx.fillText(l, 0, yc + (i - (ls.length - 1) / 2) * tam * 1.1)); }
      ctx.restore(); if (si.autor || si.rotulo) { ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.font = `500 ${Math.max(fs * .32, miudo(ctx))}px "${CASA_FONTE}", sans-serif`; ctx.fillText((si.autor || si.rotulo).toUpperCase(), W / 2, H * .93); } }
    if (modelo === 'horizontal') { const fh = H * .3, fy = H * .4; capa(ctx, img, 0, fy, W, fh);
      if (si.rotulo) { ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.font = `500 ${Math.max(fs * .34, miudo(ctx))}px "${CASA_FONTE}", sans-serif`; ctx.fillText(si.rotulo.toUpperCase(), W / 2, fy - H * .04); }
      const r0 = si.rotulo; si.rotulo = ''; textoPe(fy + fh + H * .03, H - fy - fh - H * .07); si.rotulo = r0; }
    if (modelo === 'dourada') { const parede = si.corCasa || post.corCasa || '#3b2f2a'; ctx.fillStyle = parede; ctx.fillRect(0, 0, W, H);
      const k = Math.min(W * .66 / img.width, H * .56 / img.height), iw = img.width * k, ih = img.height * k, ix = (W - iw) / 2, iy = H * .08 + (H * .56 - ih) / 2, m = W * .045;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = W * .04; ctx.shadowOffsetY = W * .015;
      const g = ctx.createLinearGradient(ix - m, iy - m, ix + iw + m, iy + ih + m); ['#7a5a1e', '#e9c96b', '#a67c2e', '#f4dd8f', '#8a6424'].forEach((c, i) => g.addColorStop(i / 4, c));
      ctx.fillStyle = g; ctx.fillRect(ix - m, iy - m, iw + m * 2, ih + m * 2); ctx.restore();
      ctx.strokeStyle = 'rgba(60,40,10,.6)'; ctx.lineWidth = Math.max(1, m * .12); ctx.strokeRect(ix - m * .55, iy - m * .55, iw + m * 1.1, ih + m * 1.1); ctx.strokeRect(ix - 1, iy - 1, iw + 2, ih + 2);
      ctx.drawImage(img, ix, iy, iw, ih);
      const tinta = escuraOuClara(parede[0] === '#' ? parede : '#3b2f2a'); textoPe(iy + ih + m + H * .04, H - iy - ih - m - H * .08, tinta); }
    if (modelo === 'dupla') { let img2 = null;
      try { const i2 = (post.obras || [])[1]; if (i2 != null && typeof obraN === 'function') img2 = await obraN(post, i2); } catch (e) {}
      if (!img2 && typeof slot === 'number' && post.slides.length > 1) { try { const o = await imagemDaLamina(post, (slot + 1) % post.slides.length); if (o && o !== img) img2 = o; } catch (e) {} }
      const g = W * .05, pw = (W - g * 3) / 2, ph = H * .58, py = H * .08;
      [img, img2 || img].forEach((im, i) => { const k = Math.min(pw / im.width, ph / im.height), w = im.width * k, h = im.height * k, x = g + i * (pw + g) + (pw - w) / 2, y = py + (ph - h) / 2;
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = W * .02; ctx.shadowOffsetY = W * .008; ctx.save(); if (i && !img2) { ctx.translate(x + w, y); ctx.scale(-1, 1); ctx.drawImage(im, 0, 0, w, h); } else ctx.drawImage(im, x, y, w, h); ctx.restore(); ctx.restore(); });
      textoPe(py + ph + H * .04, H - py - ph - H * .08); }
    if (modelo === 'margem') { const oh = H * .64; capa(ctx, img, 0, 0, W, oh); textoPe(oh + H * .03, H - oh - H * .06); }
    return;
  }
  if (modelo === 'fita' && img) {
    /* tira vertical estreita da obra (pode ser em preto e branco) sobre cor lisa; legendas pequenas nas laterais */
    const bg = si.corCasa || post.corCasa || corDaObra(img, .5) || '#f2c94c'; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const pos = si.fpos || post.fpos || 'centro', fw = W * .36, fh = H * .9, fx = pos === 'esq' ? W * .06 : pos === 'dir' ? W * .94 - fw : (W - fw) / 2, fy = (H - fh) / 2;
    ctx.save(); if (si.pb) ctx.filter = 'grayscale(1) contrast(1.1)'; capa(ctx, img, fx, fy, fw, fh); ctx.restore();
    const ink = bg[0] === '#' ? escuraOuClara(bg) : '#1b1b1b', mi = Math.max(fs * .36, miudo(ctx)), lado = pos === 'dir' ? -1 : 1, marg = W * .03; ctx.fillStyle = ink; ctx.textBaseline = 'top';
    /* texto sempre no lado livre, num tamanho que se lê, encolhendo só até caber; o autor vai de pé no outro lado da tira */
    const fMi = `500 ${mi}px "${CASA_FONTE}", sans-serif`, x0 = lado > 0 ? fx + fw + marg : fx - marg, livre = Math.min(W * .52, (lado > 0 ? W - fx - fw : fx) - marg * 2);
    let yT = H * .5; ctx.textAlign = lado > 0 ? 'left' : 'right';
    if (txt) { let tb = Math.max(fs * (livre > W * .4 ? .95 : .7), mi), ls; const poe = () => { ctx.font = `500 ${tb}px "${CASA_FONTE}", sans-serif`; ls = quebrar(ctx, txt, livre); };
      poe(); while (tb > mi && (ls.length * tb * 1.28 > H * .72 || ls.some(l => ctx.measureText(l).width > livre + 1))) { tb = Math.max(mi, tb * .95); poe(); }
      const alt = ls.length * tb * 1.28; yT = Math.max(H * .14, Math.min(H * .5, H * .93 - alt)); ls.forEach((l, i) => ctx.fillText(l, x0, yT + i * tb * 1.28)); }
    if (si.rotulo) { ctx.font = fMi; const lr = quebrar(ctx, si.rotulo.toUpperCase(), livre); lr.forEach((l, i) => ctx.fillText(l, x0, yT - mi * 1.3 * (lr.length - i) - mi * .7)); }
    if (si.autor) { ctx.save(); ctx.font = fMi; const la = si.autor.split('\n').flatMap(l => quebrar(ctx, l, fh * .9)); ctx.translate(lado > 0 ? fx - mi * (.6 + la.length * 1.25) : fx + fw + mi * .6, fy + fh); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'left'; la.forEach((l, i) => ctx.fillText(l, 0, i * mi * 1.25)); ctx.restore(); }
    return;
  }
  if (modelo === 'titulo' && img) {
    capa(ctx, img, 0, 0, W, H); if (!txt) return;
    const g = ctx.createLinearGradient(0, H * .25, 0, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const ff = `"Cormorant Garamond", "EB Garamond", Georgia, serif`; let tam = fs * 1.9; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.font = `italic 600 ${tam}px ${ff}`;
    let ls = quebrar(ctx, txt, W * .8); while (ls.length * tam * 1.05 > H * .5 && tam > fs) { tam *= .9; ctx.font = `italic 600 ${tam}px ${ff}`; ls = quebrar(ctx, txt, W * .8); }
    const lh = tam * 1.05, y0 = (H - ls.length * lh) / 2; ctx.fillStyle = '#fbf6ea'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = tam * .35;
    ls.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * lh)); ctx.shadowBlur = 0;
    if (si.rotulo || si.autor) { ctx.save(); const mi = Math.max(tam * .2, miudo(ctx)); ctx.font = `500 ${mi}px "${CASA_FONTE}", sans-serif`; try { ctx.letterSpacing = `${tam * .04}px`; } catch (e) {} ctx.fillStyle = '#fbf6ea'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 8; quebrar(ctx, (si.autor || si.rotulo).toUpperCase(), W * .84).forEach((l, i) => ctx.fillText(l, W / 2, y0 + ls.length * lh + tam * .25 + i * mi * 1.35)); ctx.restore(); }
    return;
  }
  if (modelo === 'lista' && img) {
    /* 1ª linha = subtítulo em negrito; o resto = parágrafo. Vai para a faixa mais calma da obra. */
    capa(ctx, img, 0, 0, W, H); if (!txt) return;
    const [tit, ...resto] = txt.split('\n').map(s => s.trim()).filter(Boolean), corpo = resto.join(' ');
    const ff = `"${CASA_FONTE}", "Segoe UI", sans-serif`, t1 = fs * .78, t2 = fs * .72, lar = W * .74;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.font = `600 ${t1}px ${ff}`; const l1 = corpo ? quebrar(ctx, tit, lar) : []; ctx.font = `500 ${t2}px ${ff}`; const l2 = quebrar(ctx, corpo || tit, lar);
    const alt = l1.length * t1 * 1.2 + (l1.length ? t1 * .9 : 0) + l2.length * t2 * 1.3;
    /* escolhe topo, meio ou base: onde a imagem tem menos detalhe */
    const pos = (() => { if (si.layout?.pos && si.posFixa) return si.layout.pos; const c2 = document.createElement('canvas'); c2.width = 30; c2.height = 36; const k = c2.getContext('2d'); k.drawImage(ctx.canvas, 0, 0, 30, 36); const d = k.getImageData(0, 0, 30, 36).data;
      const varz = (y0, y1) => { let s = 0, s2 = 0, n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < 30; x++) { const i = (y * 30 + x) * 4, l = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; s += l; s2 += l * l; n++; } return s2 / n - (s / n) ** 2; };
      return [['topo', varz(2, 14)], ['centro', varz(12, 24)], ['base', varz(22, 34)]].sort((a, b) => a[1] - b[1])[0][0]; })();
    let y = pos === 'topo' ? H * .1 : pos === 'base' ? H * .9 - alt : (H - alt) / 2;
    ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = fs * .35; ctx.shadowOffsetY = 2;
    ctx.font = `600 ${t1}px ${ff}`; l1.forEach(l => { ctx.fillText(l, W / 2, y); y += t1 * 1.2; }); if (l1.length) y += t1 * .9;
    ctx.font = `500 ${t2}px ${ff}`; l2.forEach(l => { ctx.fillText(l, W / 2, y); y += t2 * 1.3; }); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    return;
  }
  if (modelo === 'manchete' && img) {
    /* serifa de alto contraste, apertada, em creme-amarelo no centro; @perfil pequeno embaixo */
    capa(ctx, img, 0, 0, W, H); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(0, 0, W, H); if (!txt) return;
    const ff = `"Playfair Display", "EB Garamond", Georgia, serif`; try { await document.fonts.load(`500 60px "Playfair Display"`); } catch (e) {} let tam = fs * 2.3; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const fonteM = () => { ctx.font = `500 ${tam}px ${ff}`; try { ctx.letterSpacing = `${-tam * .035}px`; } catch (e) {} };
    fonteM(); let ls = quebrar(ctx, txt, W * .66); while (ls.length * tam * .98 > H * .45 && tam > fs * .8) { tam *= .92; fonteM(); ls = quebrar(ctx, txt, W * .66); }
    const lh = tam * .98, y0 = (H - ls.length * lh) / 2; ctx.fillStyle = si.corCasa || post.corCasa || '#f4e3a1'; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = tam * .25;
    ls.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * lh)); ctx.shadowBlur = 0; try { ctx.letterSpacing = '0px'; } catch (e) {}
    const ass = si.autor || (S.perfil.usuario ? '@' + String(S.perfil.usuario).replace(/^@/, '') : ''); if (ass) { const mi = Math.max(tam * .26, miudo(ctx) * 1.1); ctx.font = `400 ${mi}px ${ff}`; quebrar(ctx, ass, W * .8).forEach((l, i) => ctx.fillText(l, W / 2, y0 + ls.length * lh + tam * .6 + i * mi * 1.3)); }
    return;
  }
  if (modelo === 'mosaico' && img) {
    const { hb, cw, chh, gap } = mosGrade(W, H, si, txt); ctx.fillStyle = '#111'; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 9; k++) { const c = mosCorte(img, si, k, cw, chh); ctx.drawImage(img, c.sx, c.sy, c.sw, c.sh, (k % 3) * (cw + gap), Math.floor(k / 3) * (chh + gap), cw, chh); }
    if (txt) { const f = si.corCasa || post.corCasa || '#efe6dc'; ctx.fillStyle = f; ctx.fillRect(0, H - hb, W, hb); blocoTexto(ctx, { ...t, x: W * .08, y: H - hb, w: W * .84, h: hb, cor: escuraOuClara(f), fs: fs * .8 }); }
    return;
  }
  if (modelo === 'galeria' && img) {
    const parede = si.corCasa || post.corCasa || '#f3f1ec'; ctx.fillStyle = parede; ctx.fillRect(0, 0, W, H);
    const ar = img.width / img.height, maxW = W * .62, maxH = H * (txt ? .5 : .6); let iw = maxW, ih = iw / ar; if (ih > maxH) { ih = maxH; iw = ih * ar; }
    const ix = (W - iw) / 2, iy = txt ? H * .14 : (H - ih) / 2;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.22)'; ctx.shadowBlur = 26 * escala; ctx.shadowOffsetY = 10 * escala; ctx.drawImage(img, ix, iy, iw, ih); ctx.restore();
    if (txt) blocoTexto(ctx, { ...t, x: W * .16, y: iy + ih + H * .04, w: W * .68, h: H - (iy + ih) - H * .08, cor: escuraOuClara(parede), fs: fs * .8 });
    return;
  }
  if (modelo === 'moldura' && img) {
    const parede = si.corCasa || post.corCasa || '#2c3440'; ctx.fillStyle = parede; ctx.fillRect(0, 0, W, H);
    const lw = ctx.createRadialGradient(W / 2, H * .3, 0, W / 2, H * .3, H * .8); lw.addColorStop(0, 'rgba(255,240,210,.18)'); lw.addColorStop(1, 'rgba(0,0,0,.25)'); ctx.fillStyle = lw; ctx.fillRect(0, 0, W, H);
    const ar = img.width / img.height, maxW = W * .7, maxH = H * (txt ? .52 : .66); let iw = maxW, ih = iw / ar; if (ih > maxH) { ih = maxH; iw = ih * ar; }
    const fx = W * .04, ix = (W - iw) / 2, iy = txt ? H * .12 : (H - ih) / 2;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 40 * escala; ctx.shadowOffsetY = 18 * escala;
    const ouro = ctx.createLinearGradient(ix - fx, iy - fx, ix + iw + fx, iy + ih + fx); ['#6b4e1e', '#d8b25a', '#8a6420', '#f0d488', '#7a5a22'].forEach((c, k) => ouro.addColorStop(k / 4, c));
    ctx.fillStyle = ouro; ctx.fillRect(ix - fx, iy - fx, iw + fx * 2, ih + fx * 2); ctx.restore();
    ctx.strokeStyle = 'rgba(60,40,10,.7)'; ctx.lineWidth = fx * .25; ctx.strokeRect(ix - fx * .35, iy - fx * .35, iw + fx * .7, ih + fx * .7);
    ctx.drawImage(img, ix, iy, iw, ih);
    if (txt) blocoTexto(ctx, { ...t, x: W * .12, y: iy + ih + fx * 1.6, w: W * .76, h: H - (iy + ih + fx * 1.6) - H * .04, cor: escuraOuClara(parede) });
    return;
  }
  if (modelo === 'recortes' && img && txt) {
    capa(ctx, img, 0, 0, W, H);
    const ff = `"EB Garamond", Georgia, serif`, tam = fs * .62; ctx.font = `400 ${tam}px ${ff}`; ctx.textBaseline = 'middle';
    const ls = quebrar(ctx, txt, W * .32), lh = tam * 1.55, y0 = (H - ls.length * lh) / 2, px = tam * .22;
    const lw = Math.max(...ls.map(l => ctx.measureText(l).width)); const x0 = (W - lw) / 2;
    ls.forEach((l, i) => { let x = x0; const y = y0 + i * lh + lh / 2;
      for (const w of l.split(' ')) { const ww = ctx.measureText(w).width; ctx.fillStyle = '#f6efdf'; ctx.fillRect(x - px, y - tam * .62, ww + px * 2, tam * 1.24);
        ctx.strokeStyle = 'rgba(40,30,20,.55)'; ctx.lineWidth = Math.max(1, escala); ctx.strokeRect(x - px, y - tam * .62, ww + px * 2, tam * 1.24);
        ctx.fillStyle = '#1f1b17'; ctx.textAlign = 'left'; ctx.fillText(w, x, y + tam * .04); x += ww + ctx.measureText(' ').width + px * 1.2; } });
    return;
  }
  if (modelo === 'cor' || !img) {
    ctx.fillStyle = fundo; ctx.fillRect(0, 0, W, H);
    if (!img && modelo !== 'cor') pintar(ctx, W, H, post.pal, seedOf(post.id + slot));
    return blocoTexto(ctx, { ...t, x: W * .14, y: H * .12, w: W * .72, h: H * .76, cor: escuraOuClara(fundo) });
  }
  if (modelo === 'faixa') {
    const hi = txt ? Math.round(H * .62) : H, cima = (si.fpos || post.fpos) === 'cima' && txt, oy = cima ? H - hi : 0, fy = cima ? 0 : hi;
    capa(ctx, img, 0, oy, W, hi);
    if (!txt) return;
    ctx.fillStyle = fundo; ctx.fillRect(0, fy, W, H - hi);
    return blocoTexto(ctx, { ...t, x: W * .1, y: fy, w: W * .8, h: H - hi, cor: escuraOuClara(fundo) });
  }
  /* cartão: obra inteira ao fundo, cartão claro centralizado */
  capa(ctx, img, 0, 0, W, H);
  if (!txt) return;
  const cw = W * .62, ch = H * .58, cx = (W - cw) / 2, cy = (H - ch) / 2;
  const card = si.corCasa || post.corCasa || '#efe6dc';
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 24 * escala; ctx.fillStyle = card; ctx.fillRect(cx, cy, cw, ch); ctx.restore();
  blocoTexto(ctx, { ...t, x: cx + cw * .1, y: cy + ch * .08, w: cw * .8, h: ch * .84, cor: escuraOuClara(card), fs: fs * .9 });
};

/* cores reais da obra (fundo, roupas, céu...), para usar como fundo sólido do post */
const CORES_OBRA = {};
async function coresDaObra(p) {
  if (CORES_OBRA[p.id]) return CORES_OBRA[p.id];
  const img = await getImg(`img:${p.id}:0`); if (!img) return [];
  const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 48, 48);
  const d = x.getImageData(0, 0, 48, 48).data, cx = {};
  for (let i = 0; i < d.length; i += 4) { const k = [d[i], d[i + 1], d[i + 2]].map(v => v >> 5).join(); (cx[k] ||= [0, 0, 0, 0]); cx[k][0] += d[i]; cx[k][1] += d[i + 1]; cx[k][2] += d[i + 2]; cx[k][3]++; }
  const borda = []; for (let k = 0; k < 48; k++) for (const [a, b] of [[k, 0], [k, 47], [0, k], [47, k]]) { const i = (b * 48 + a) * 4; borda.push([d[i], d[i + 1], d[i + 2]]); }
  const fundo = borda.reduce((s, v) => s.map((t, j) => t + v[j]), [0, 0, 0]).map(v => v / borda.length);
  const hex = v => '#' + v.map(t => Math.round(t).toString(16).padStart(2, '0')).join('');
  const top = Object.values(cx).sort((a, b) => b[3] - a[3]).slice(0, 6).map(v => hex(v.slice(0, 3).map(t => t / v[3])));
  return (CORES_OBRA[p.id] = [hex(fundo), ...top]);
}

/* painel na Montagem */
function painelCasa(p) {
  const si = slotInfo(p, mSlot) || {}, m = casaModelo(p, mSlot);
  return `<div class="casa-pan"><label>Modelos de composição</label>
    ${CASA_GRUPOS.map(g => `<div class="casalin"><b class="peq mut">${g[0]}</b><div class="seg crow">${CASA_MODELOS.filter(x => g[1].includes(x[0])).map(([v, n]) => `<button data-casa="modelo" data-v="${v}" class="${(p.base === 'col' ? v === 'solido' :  v === '' ? !(si.casa ?? p.casa) || CASA_SEM_MOLDURA.has(si.casa ?? p.casa) : (si.casa ?? p.casa) === v) ? 'on' : ''}" title="${esc(n)}">${esc(CASA_CURTO[v] ?? n.replace(/\s*\(.*\)/, ''))}</button>`).join('')}</div></div>`).join('')}
    ${m === 'mandala' ? `<div class="linha" style="margin-top:6px"><span class="peq mut">Mandala:</span>${MAND_TIPOS.map(([k, n]) => `<button class="mini ${(si.mtipo || p.mtipo || 'flor') === k ? 'pri' : 'sec'}" data-casa="mtipo" data-v="${k}">${n}</button>`).join('')}</div>` : ''}
    ${m ? `<div class="linha" style="margin-top:6px"><span class="peq mut">Cor:</span>${(CORES_OBRA[p.id] || []).map((c, i) => `<button class="corb ${(si.corCasa || p.corCasa) === c ? 'on' : ''}" data-casa="cor" data-v="${c}" title="${i ? 'Cor da obra' : 'Fundo da obra'}" style="background:${c};outline:1px dashed #e6c47c"></button>`).join('')}<button class="corb ${!(si.corCasa || p.corCasa) ? 'on' : ''}" data-casa="cor" data-v="" title="Tirada da obra" style="background:conic-gradient(#dcbfc0,#f3e8c8,#b9c4b4,#c9c6d9,#dcbfc0)"></button>${CASA_PASTEIS.map(c => `<button class="corb ${(si.corCasa || p.corCasa) === c ? 'on' : ''}" data-casa="cor" data-v="${c}" style="background:${c}"></button>`).join('')}<input type="color" data-casacor value="${/^#[0-9a-f]{6}$/i.test(si.corCasa || p.corCasa || '') ? (si.corCasa || p.corCasa) : '#efe6dc'}" title="Escolher outra cor" style="width:34px;height:26px;padding:1px"></div>
    <div class="linha" style="margin-top:6px"><input data-casa-in="rotulo" list="casaRotulos" placeholder="Rótulo (ex.: UMA IDEIA)" value="${esc(si.rotulo || '')}" style="flex:1"><datalist id="casaRotulos">${['UMA IDEIA', 'SÍMBOLO', 'DO LIVRO', 'ARQUÉTIPO', 'SOBRE A OBRA', 'C. G. JUNG'].map(r => `<option value="${r}">`).join('')}</datalist><textarea data-casa-in="autor" rows="2" placeholder="Autor do trecho (ex.: C. G. JUNG) · Enter quebra a linha" style="flex:1 1 100%;min-height:56px;resize:vertical">${esc(si.autor || '')}</textarea></div>
    <div class="linha" style="margin-top:4px">${m === 'faixa' ? `<span class="peq mut">Faixa do texto:</span>${[['baixo', '▄ Embaixo da obra'], ['cima', '▀ Em cima da obra']].map(([v, n]) => `<button class="mini ${((si.fpos || p.fpos) === 'cima' ? 'cima' : 'baixo') === v ? 'pri' : 'sec'}" data-casa="fpos" data-v="${v}">${n}</button>`).join('')}` : ''}${m === 'fita' ? `<span class="peq mut">Faixa:</span>${[['esq', '◧ Esquerda'], ['centro', '▣ Centro'], ['dir', '◨ Direita']].map(([v, n]) => `<button class="mini ${(si.fpos || p.fpos || 'centro') === v ? 'pri' : 'sec'}" data-casa="fpos" data-v="${v}">${n}</button>`).join('')}<button class="mini ${si.pb ? 'pri' : 'sec'}" data-casa="pb">${si.pb ? '✓ ' : ''}Obra em preto e branco</button>` : ''}</div>` : ''}</div>`;
}
const _renderCasa = render;
render = function (...a) {
  const r = _renderCasa.apply(this, a);
  if (view === 'montagem' && P() && !CORES_OBRA[P().id]) coresDaObra(P()).then(v => v.length && view === 'montagem' && render());
  if (view === 'montagem') { const ab = document.querySelector('.mont .abas'); if (ab && !document.querySelector('.casa-pan') && P()?.slides.length) ab.insertAdjacentHTML('afterend', painelCasa(P()));
    casaMiniaturas(P());
    /* controles de posição/alinhamento/cor só valem no modelo livre */
    const livre = !casaModelo(P(), mSlot); document.querySelectorAll('.mont [data-act=lay]').forEach(b => { const seg = b.closest('.seg'); if (seg) { seg.style.display = livre ? '' : 'none'; const lb = seg.previousElementSibling; if (lb?.tagName === 'LABEL') lb.style.display = livre ? '' : 'none'; } }); }
  return r;
};
/* cada botão de modelo mostra o próprio efeito, desenhado com a obra e o texto deste post */
const CASA_MINI = {};
let casaMiniFila = Promise.resolve();
function casaMiniaturas(p) {
  const si = slotInfo(p, mSlot) || {}, base = JSON.stringify([p.id, mSlot, si.texto, si.rotulo, si.autor, si.corCasa || p.corCasa, si.pb, si.fpos || p.fpos, si.mtipo || p.mtipo, p.slides.length, si.usa || p.usa, si.corSolida || p.corSolida, si.letra ?? p.letra]);
  document.querySelectorAll('.casa-pan [data-casa="modelo"]').forEach(b => {
    const v = b.dataset.v; if (b.querySelector('img.cmini')) return;
    const n = b.textContent; b.innerHTML = `<img class="cmini" alt=""><span>${esc(n)}</span>`; const im = b.querySelector('img'), k = base + v;
    if (CASA_MINI[k]) { im.src = CASA_MINI[k]; return; }
    casaMiniFila = casaMiniFila.then(async () => {
      try { const q = JSON.parse(JSON.stringify(p)), s2 = slotInfo(q, mSlot);
        if (v === 'solido') { q.base = 'col'; q.recorte = q.recorte && q.recorte !== 'livre' ? q.recorte : 'retangulo'; q.corFundo = (CORES_OBRA[p.id] || [])[0] || q.corFundo || '#efe6dc'; }
        else { if (q.base === 'col') q.base = q.baseAntes || 'ren'; if (v === 'auto') { delete s2.casa; delete q.casa; } else s2.casa = v; }
        const cv = document.createElement('canvas'); await desenhar(cv, q, mSlot, .14); CASA_MINI[k] = cv.toDataURL('image/jpeg', .8);
        if (im.isConnected) im.src = CASA_MINI[k]; } catch (e) {}
    });
  });
}
const casaRefaz = () => { save(); render(); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-casa]'); if (!b) return; const p = P(), si = slotInfo(p, mSlot); const v = b.dataset.v;
  if (b.dataset.casa === 'modelo' && v === 'solido') { if (p.base !== 'col') p.baseAntes = p.base; p.base = 'col'; p.recorte = p.recorte && p.recorte !== 'livre' ? p.recorte : 'retangulo'; p.corFundo = (CORES_OBRA[p.id] || [])[0] || p.corFundo || '#efe6dc'; p.slides.forEach(x => x.layout.veu = false); return casaRefaz(); }
  if (b.dataset.casa === 'mtipo') { si.mtipo = v; if (mSlot === 0) p.mtipo = v; }
  if (b.dataset.casa === 'modelo' && (p.base === 'col' || p.base === 'man')) { p.base = p.baseAntes || 'ren'; p.pal = palDe(p.base, p.toque); }
  if (b.dataset.casa === 'cor' && p.base === 'col') { if (v) p.corFundo = v; return casaRefaz(); }
  if (b.dataset.casa === 'modelo') { if (v === 'auto') { delete si.casa; delete p.casa; p.slides.forEach(x => delete x.casa); } else { si.casa = v; if (mSlot === 0) p.casa = v; } }
  if (b.dataset.casa === 'cor') si.corCasa = v;
  if (b.dataset.casa === 'rot') si.rotulo = si.rotulo === v ? '' : v;
  if (b.dataset.casa === 'pb') { si.pb = !si.pb; }
  if (b.dataset.casa === 'fpos') { si.fpos = v; if (mSlot === 0) p.fpos = v; }
  casaRefaz();
});
document.addEventListener('input', e => { const t = e.target.closest('[data-casa-in]'); if (!t) return; slotInfo(P(), mSlot)[t.dataset.casaIn] = t.value; save(); redesenhar(); });

/* o Gemini passa a buscar o mesmo espírito: pintura de verdade, sem cara de IA */
if (typeof promptSlide === 'function') {
  const _ps = promptSlide;
  promptSlide = function (...a) { const s = _ps.apply(this, a); const p = a[0]; const mv = p ? movDoTema(textoDoPost(p)) : ''; return s + '\nHouse style: it must look like a genuine museum painting' + (mv ? ' in the manner of ' + mv : '') + ', chosen to fit the theme and emotion of the text (Impressionist, Post-Impressionist, Symbolist or Renaissance), with real brushwork, soft natural light and a calm, muted palette. No text, no letters, no digital or AI look, no glossy fantasy.'; };
}

/* ============ Diretor de arte editorial (inspirado no roteiro do Gemini) ============
   Arthur dita a lógica; o diretor só lapida, cura a obra e escreve a legenda-ensaio. */
const MOV_TEMA = [
  [/narcis|culpa|desej|arquet|escolha|moral|instint|persona|self|mito|heroi|deus/, 'Renascimento/Barroco (Caravaggio, Michelangelo, Botticelli, Artemisia Gentileschi, Rembrandt)'],
  [/angust|ansied|luto|exaust|solid|trauma|dor|medo|depress|grito|sombra/, 'Expressionismo/Pós-Impressionismo (Munch, Schiele, Van Gogh, Käthe Kollwitz)'],
  [/presen|contempl|tempo|memor|relac|calma|regula|silenc|pausa|cotidian/, 'Impressionismo (Monet, Berthe Morisot, Degas, Renoir)']
];
const movDoTema = t => (MOV_TEMA.find(([r]) => r.test(norm(t))) || [0, 'o movimento que melhor sirva de metáfora (Renascimento, Barroco, Simbolismo, Impressionismo ou Expressionismo)'])[1];

function promptDiretor(p) {
  const tx = textoDoPost(p);
  const obra = p.obras?.length ? OBRAS[p.obras[0]] : null;
  const fic = obra ? (FICHAS[obra[0]] || []) : [], q = obra ? (CUR[obra[0]] || {}).q : '';
  const sobre = obra ? [fic[2], fic[5], typeof CRIT !== 'undefined' && CRIT?.[q] ? [CRIT[q].c, CRIT[q].i].filter(Boolean).join(' ').slice(0, 1500) : ''].filter(Boolean).join('\n') : '';
  const lams = p.slides.map((s, i) => `Lâmina ${i + 1}: ${s.texto}`).join('\n');
  return `Você é o diretor de arte editorial de um psicólogo junguiano brasileiro (${S.perfil.nome || 'Arthur Rinco Fagundes'}${S.perfil.crp ? ', CRP ' + S.perfil.crp : ''}). Une psicologia analítica, filosofia e história da arte.
TOM: como The School of Life e The Marginalian (Maria Popova): culto, acolhedor, sóbrio, preciso. Zero autoajuda, zero positividade tóxica, zero marketing.
ÉTICA (Código de Ética do Psicólogo, CFP): nada de promessa de cura, resultado garantido ou diagnóstico. Psicoeducação e reflexão.
REGRA PRINCIPAL: o psicólogo já ditou a lógica de cada lâmina. NÃO invente nova estrutura nem novos temas: mantenha a ordem e a ideia de cada lâmina; apenas lapide a frase (25 a 40 palavras no máximo por lâmina; capa mais curta).

TEXTO DO POST:
${tx}

LÂMINAS DITADAS:
${lams}

OBRA: ${obra ? `use "${obra[0]}" (${obra[1] || ''}).${sobre ? '\nSOBRE A OBRA (use para a leitura simbólica; não invente fatos):\n' + sobre : ''}` : `escolha 1 obra real de ${movDoTema(tx)}.`}

Responda SOMENTE em JSON válido, sem markdown:
{"obra":{"titulo":"","artista":"","ano":"","movimento":""},
 "porque":"conexão simbólica com o tema, em 2 frases, com leitura junguiana",
 "capa":"recorte/zoom sugerido para a capa",
 "cores":{"fundo":"#hex pastel tirado da tela","texto":"#hex"},
 "rotulos":["rótulo curto em versalete para cada lâmina, ex.: UMA IDEIA, SÍMBOLO"],
 "laminas":["texto lapidado de cada lâmina, na mesma ordem e quantidade"],
 "legenda":"micro-ensaio de 150 a 250 palavras que complementa sem repetir as lâminas; termina com ficha técnica da obra e uma pergunta aberta e genuína",
 "revisao":["problemas encontrados: emojis, clichês, 'arrasta pro lado', 'me siga', promessas"]}`;
}

/* revisão editorial automática, somada aos alertas do CFP */
const CLICHES = ['arrasta pro lado', 'arrasta para o lado', 'me siga', 'siga para mais', 'você sofre com isso', 'link na bio', 'gratiluz', 'vibe', 'good vibes', 'saia da zona de conforto', 'seja a sua melhor versão', 'melhor versao de si', 'pensamento positivo', 'tudo acontece por um motivo'];
const _alertasCasa = alertas;
alertas = function (post) {
  const out = _alertasCasa(post).filter(x => x[0] === 'al');
  const tudo = norm([post.legenda, ...post.slides.map(s => s.texto)].join(' '));
  for (const c of CLICHES) if (tudo.includes(norm(c))) out.push(['al', `Evite "${c}": soa como marketing/autoajuda, foge do tom da casa.`]);
  const emo = ([post.legenda, ...post.slides.map(s => s.texto)].join(' ').match(/\p{Extended_Pictographic}/gu) || []).length;
  if (emo > 1) out.push(['al', `${emo} emojis: no estilo da casa, no máximo 1 (de preferência nenhum).`]);
  post.slides.forEach((s, i) => { const n = (s.texto || '').split(/\s+/).filter(Boolean).length; if (n > 40) out.push(['al', `Lâmina ${i + 1} tem ${n} palavras: o ideal é até 40, para respirar.`]); });
  return out.length ? out : _alertasCasa(post);
};

async function diretorRodar() {
  const p = P(), pr = promptDiretor(p);
  if (!S.perfil.geminiKey) { await navigator.clipboard.writeText(pr).catch(() => {}); return toast('Prompt do diretor copiado: cole no Gemini.'); }
  toast('O diretor de arte está lendo o post…');
  let j; try { const r = await geminiTexto(pr); j = JSON.parse(r.replace(/^```(json)?|```$/gm, '').trim()); } catch (e) { return toast('Não consegui ler a resposta: ' + e.message); }
  const m = document.createElement('div'); m.className = 'ftmodal';
  m.innerHTML = `<div class="ftcaixa" style="max-width:760px"><h2>Diretor de arte</h2>
    <p><b>${esc(j.obra?.titulo || '')}</b> — ${esc(j.obra?.artista || '')}, ${esc(j.obra?.ano || '')} · ${esc(j.obra?.movimento || '')}</p>
    <p class="mut">${esc(j.porque || '')}</p><p class="peq"><b>Capa:</b> ${esc(j.capa || '')} · <b>Cor:</b> <span style="background:${esc(j.cores?.fundo || '')};padding:0 10px">&nbsp;</span> ${esc(j.cores?.fundo || '')}</p>
    <ol>${(j.laminas || []).map((t, i) => `<li><span class="peq mut">${esc(j.rotulos?.[i] || '')}</span><br>${esc(t)}</li>`).join('')}</ol>
    <details><summary>Legenda (micro-ensaio)</summary><p style="white-space:pre-wrap">${esc(j.legenda || '')}</p></details>
    ${(j.revisao || []).length ? `<p class="peq mut">Revisão: ${esc(j.revisao.join(' · '))}</p>` : ''}
    <div class="linha" style="margin-top:10px"><button class="pri" data-dir="tudo">Usar tudo</button><button data-dir="lam">Só as lâminas</button><button data-dir="leg">Só a legenda</button><button class="sec" data-dir="x">Fechar</button></div></div>`;
  document.body.appendChild(m);
  m.addEventListener('click', e => {
    const a = e.target.dataset?.dir; if (!a && e.target !== m) return;
    if (a === 'tudo' || a === 'lam') (j.laminas || []).forEach((t, i) => { const s = p.slides[i]; if (s) { s.texto = t; if (j.rotulos?.[i]) s.rotulo = j.rotulos[i]; } });
    if (a === 'tudo' || a === 'leg') p.legenda = j.legenda || p.legenda;
    if (a === 'tudo' && /^#[0-9a-f]{6}$/i.test(j.cores?.fundo || '')) p.corCasa = j.cores.fundo;
    save(); m.remove(); render();
  });
}
document.addEventListener('click', e => { if (e.target.closest('[data-casa=diretor]')) diretorRodar(); });
const _painelCasa0 = painelCasa;
painelCasa = p => _painelCasa0(p).replace(/<\/div>$/, `<div class="linha" style="margin-top:8px"><button class="mini pri" data-casa="diretor" title="Lapida suas lâminas (sem mudar a lógica), escolhe/explica a obra, sugere cor e escreve a legenda-ensaio">✦ Diretor de arte</button></div></div>`);

/* temas editáveis: o que ele escolher prevalece sobre a leitura automática */
const _montarCasa = montar;
montar = function (p, ...r) { const fix = p.temasFix ? [...p.temas] : null; const x = _montarCasa.call(this, p, ...r); if (fix) { p.temas = fix; reTemas(p); } return x; };
function reTemas(p) { try { p.obras = sugerirObras(p.temas, p.base, p.toque, 6); p.legenda = gerarLegenda(p); } catch (e) {} }
document.addEventListener('click', e => { const b = e.target.closest('[data-act=temaTira],[data-act=temaAuto]'); if (!b) return; const p = P();
  if (b.dataset.act === 'temaTira') { p.temas = p.temas.filter(k => k !== b.dataset.k); p.temasFix = true; reTemas(p); }
  else { p.temasFix = false; montar(p); }
  save(); render(); });
document.addEventListener('change', e => { if (e.target.id !== 'temaAdd' || !e.target.value) return; const p = P(); p.temas = [...p.temas, e.target.value]; p.temasFix = true; reTemas(p); save(); render(); });

/* sem imagem ainda: nada de textura "pintada"; usa a miniatura da obra de referência ou cor lisa */
const MINI_IMG = {};
function miniDaObra(p) {
  const o = OBRAS[p.obras?.[0]]; const q = o && CUR[o[0]]?.q; if (!q) return Promise.resolve(null);
  return MINI_IMG[q] ??= new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = `miniaturas/${q}.webp`; });
}
pintar = function (ctx, w, h, pal) { const c = (pal && pal[0]) || '#2b2724', d = (pal && pal[1]) || c; const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, d); g.addColorStop(1, c); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); };
const _getImgCasa = imagemDaLamina;
imagemDaLamina = async function (post, slot) { return (await _getImgCasa(post, slot)) || (await getImg(`img:${post.id}:obra`)) || await miniDaObra(post); };

/* ============ imagem de CADA lâmina: ele decide ============
   auto (segue o modo do carrossel) · obra inteira · ângulo/detalhe da obra · só cor · nova versão sobre a obra · imagem própria */
const FONTES = [['', 'Automática (modo do carrossel)'], ['obra', 'A obra inteira'], ['detalhe', 'Um ângulo / detalhe da obra'], ['outra', 'Outra obra de referência'], ['cor', 'Só cor sólida'], ['versao', 'Nova versão sobre a obra (Gemini)'], ['propria', 'Imagem própria (solte na Montagem)']];
const obraBase = async p => (await getImg(`img:${p.id}:obra`)) || (await getImg(`img:${p.id}:0`)) || (await miniDaObra(p));
const OBRA_N = {};
async function obraN(p, i) { const k = `img:${p.id}:obra${i}`; const ja = await getImg(k); if (ja) return ja; if (OBRA_N[k]) return null;
  OBRA_N[k] = 1; try { await setImg(k, await baixarBlob(await imagemObra(OBRAS[i]))); render(); } catch (e) {} return null; }
function recortaQ(m, q) {
  const W = m.width, H = m.height, ar = 1080 / 1350, z = q.z || 2;
  const sh = Math.min(H, W / ar) / z, sw = sh * ar, cx = (q.x ?? .5) * W, cy = (q.y ?? .5) * H;
  const sx = Math.max(0, Math.min(W - sw, cx - sw / 2)), sy = Math.max(0, Math.min(H - sh, cy - sh / 2));
  const c = document.createElement('canvas'); c.width = Math.round(sw); c.height = Math.round(sh); c.getContext('2d').drawImage(m, sx, sy, sw, sh, 0, 0, c.width, c.height); return c;
}
const _imgLamFonte = imagemDaLamina;
imagemDaLamina = async function (post, slot) {
  const s = typeof slot === 'number' ? post.slides[slot] : null, f = s?.fonte;
  if (!f) return _imgLamFonte(post, slot);
  if (f === 'cor') return null;
  if (f === 'obra') return obraBase(post);
  if (f === 'detalhe') { const m = await obraBase(post); return m ? recortaQ(m, s.quadro || {}) : null; }
  if (f === 'outra') { const m = s.obraI != null ? await obraN(post, s.obraI) : null; return m ? (s.quadro?.z > 1.05 ? recortaQ(m, s.quadro) : m) : null; }
  return (await getImg(`img:${post.id}:${slot}`)) || null; /* versao / propria */
};
const _casaModeloFonte = casaModelo;
casaModelo = (p, slot) => typeof slot === 'number' && p.slides[slot]?.fonte === 'cor' && p.base !== 'col' ? 'cor' : _casaModeloFonte(p, slot);

function promptVersao(p, i) {
  const s = p.slides[i], ob = OBRAS[p.obras?.[0]];
  return [`Attached: an artwork${ob ? ` ("${ob[5]}" by ${ob[1]})` : ''}. Paint a NEW, different version of it for image ${i + 1} of an Instagram carousel: keep its painting style, palette, light and the recognisable world of the artwork, but show ${s.cena?.trim() || `a moment that expresses: "${s.texto.replace(/\s+/g, ' ').slice(0, 160)}"`}.`,
    (p.mundo || '').trim() ? 'Keep fixed: ' + p.mundo.trim() + '.' : '', 'Do not copy the original; reinterpret it.', 'Keep a calm area for a short line of overlaid text.', 'Vertical format, aspect ratio 4:5.', 'Absolutely no text, letters, words, numbers, signatures, watermarks or frames in the image.'].filter(Boolean).join('\n');
}
async function gerarVersao(p, i) {
  const m = await obraBase(p); if (!m) throw new Error('escolha antes uma obra para o post');
  const c = document.createElement('canvas'), k = Math.min(1, 1400 / Math.max(m.width, m.height)); c.width = m.width * k; c.height = m.height * k; c.getContext('2d').drawImage(m, 0, 0, c.width, c.height);
  const ps = await gemini(S.perfil.modeloImg, { contents: [{ parts: [{ text: promptVersao(p, i) }, { inline_data: { mime_type: 'image/jpeg', data: c.toDataURL('image/jpeg', .9).split(',')[1] } }] }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: '4:5' } } });
  const im = ps.find(x => x.inlineData || x.inline_data); if (!im) throw new Error('o modelo não devolveu imagem'); const d = im.inlineData || im.inline_data;
  await setImg(`img:${p.id}:${i}`, b64blob(d.data, d.mimeType || d.mime_type || 'image/png'));
}
function controleFonte(p, i) {
  const s = p.slides[i], f = s.fonte || '', q = s.quadro || {};
  return `<div class="fonte-lam"><label>Imagem desta lâmina</label><select data-fonte="${i}">${FONTES.map(([v, n]) => `<option value="${v}" ${f === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
    ${f === 'outra' ? (() => { const lista = [...new Set([...(p.obras || []), ...(typeof sugerirObras === 'function' ? sugerirObras(p.temas, p.base, p.toque, 12) : [])])]; return `<select data-outra="${i}"><option value="">Escolha a obra…</option>${lista.map(j => `<option value="${j}" ${s.obraI === j ? 'selected' : ''}>${esc(OBRAS[j][0])} — ${esc(OBRAS[j][1])}</option>`).join('')}</select><div class="sl4"><label>Aproximação<input type="range" min="1" max="5" step=".1" value="${q.z || 1}" data-fq="${i}" data-f="z"></label><label>Horizontal<input type="range" min="0" max="1" step=".01" value="${q.x ?? .5}" data-fq="${i}" data-f="x"></label><label>Vertical<input type="range" min="0" max="1" step=".01" value="${q.y ?? .5}" data-fq="${i}" data-f="y"></label></div>`; })() : ''}
    ${f === 'detalhe' ? `<div class="sl4"><label>Aproximação<input type="range" min="1.1" max="5" step=".1" value="${q.z || 2}" data-fq="${i}" data-f="z"></label><label>Horizontal<input type="range" min="0" max="1" step=".01" value="${q.x ?? .5}" data-fq="${i}" data-f="x"></label><label>Vertical<input type="range" min="0" max="1" step=".01" value="${q.y ?? .5}" data-fq="${i}" data-f="y"></label></div>` : ''}
    ${f === 'versao' ? `<div class="linha" style="margin-top:6px">${S.perfil.geminiKey ? `<button class="mini pri" data-versao="${i}">Gerar a versão</button>` : ''}<button class="mini" data-versao-cp="${i}">Copiar prompt</button><span class="peq mut">${S.perfil.geminiKey ? '' : 'Cole no Gemini junto com a imagem da obra; depois traga a imagem na Montagem.'}</span></div>` : ''}
    ${f === 'propria' ? `<p class="peq mut">Na Montagem, abra a lâmina ${i + 1} e solte a imagem.</p>` : ''}</div>`;
}
const _renderFonte = render;
render = function (...a) {
  const r = _renderFonte.apply(this, a);
  if (view === 'atelie' && P()?.formato !== 'unico') document.querySelectorAll('textarea[data-sl][data-f=texto]').forEach(t => { const i = +t.dataset.sl; if (!t.parentElement.querySelector('.fonte-lam')) t.insertAdjacentHTML('afterend', controleFonte(P(), i));
    /* "o que aparece" só faz sentido quando a imagem será criada */
    const cena = t.parentElement.querySelector(`input[data-sl="${i}"][data-f=cena]`), f = P().slides[i]?.fonte; if (cena) { const esc_ = ['obra', 'detalhe', 'cor', 'propria'].includes(f); cena.style.display = esc_ ? 'none' : ''; if (cena.previousElementSibling?.tagName === 'LABEL') cena.previousElementSibling.style.display = esc_ ? 'none' : ''; } });
  return r;
};
const refazTira = () => { save(); try { document.querySelectorAll('canvas[data-tira]').forEach(cv => desenhar(cv, P(), +cv.dataset.tira, .32)); } catch (e) {} };
document.addEventListener('change', e => { const t = e.target; if (!t.matches?.('[data-fonte]')) return; const p = P(), s = p.slides[+t.dataset.fonte]; s.fonte = t.value || undefined; if (t.value === 'detalhe') s.quadro = { z: 2, x: .5, y: .5, ...(s.quadro || {}) }; save(); render(); });
document.addEventListener('change', e => { const t = e.target; if (!t.matches?.('[data-outra]')) return; const s = P().slides[+t.dataset.outra]; s.obraI = t.value === '' ? undefined : +t.value; save(); render(); });
document.addEventListener('input', e => { const t = e.target; if (!t.matches?.('[data-fq]')) return; const s = P().slides[+t.dataset.fq]; (s.quadro ||= {})[t.dataset.f] = +t.value; refazTira(); });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-versao],[data-versao-cp]'); if (!b) return; const p = P();
  if (b.dataset.versaoCp != null) { await navigator.clipboard.writeText(promptVersao(p, +b.dataset.versaoCp)).catch(() => {}); return toast('Prompt copiado'); }
  b.disabled = true; b.textContent = 'Gerando…'; try { await gerarVersao(p, +b.dataset.versao); toast('Versão gerada'); } catch (er) { toast('Gemini: ' + er.message); } render();
});

/* ============ Harmonia do feed: a visão do perfil inteiro, não só do post ============
   Mede luz, saturação e tom da capa de cada post e compara este com os vizinhos da grade.
   Só sugere; ele decide. */
const chaveFeed = p => p.data || (p.status === 'publicado' ? '0000' : '9999');
async function medeCapa(p) {
  const cv = document.createElement('canvas'); await desenhar(cv, p, 0, .06); const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
  let L = 0, Sa = 0, x = 0, y = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) { const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b); L += (mx + mn) / 2; Sa += mx - mn;
    let h = 0; if (mx > mn) { h = mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4; } x += Math.cos(h * Math.PI / 3) * (mx - mn); y += Math.sin(h * Math.PI / 3) * (mx - mn); n++; }
  const hex = (() => { const c = document.createElement('canvas'); c.width = c.height = 1; const k = c.getContext('2d'); k.drawImage(cv, 0, 0, 1, 1); const v = k.getImageData(0, 0, 1, 1).data; return '#' + [v[0], v[1], v[2]].map(t => t.toString(16).padStart(2, '0')).join(''); })();
  return { L: L / n, S: Sa / n, quente: x / n, hex, modelo: casaModelo(p, 0) };
}
function vizinhosFeed(p) { return [...S.posts].filter(x => x.id !== p.id && (x.texto || x.status === 'publicado')).sort((a, b) => chaveFeed(b).localeCompare(chaveFeed(a)) || b.criado - a.criado).slice(0, 8); }
async function harmonia(p) {
  const viz = vizinhosFeed(p); if (!viz.length) return { dicas: [['', 'Primeiro post do perfil: ele define o padrão. Os próximos serão comparados com ele.']], viz, cores: [] };
  const eu = await medeCapa(p), ms = []; for (const v of viz) ms.push(await medeCapa(v));
  const med = k => ms.reduce((s, m) => s + m[k], 0) / ms.length, dicas = [];
  if (eu.L - med('L') > .22) dicas.push(['al', 'Bem mais claro que o resto do feed: na grade vai "saltar". Considere uma cor de fundo mais próxima das do feed.']);
  if (med('L') - eu.L > .22) dicas.push(['al', 'Bem mais escuro que o resto do feed. Considere um fundo mais claro ou o modelo com faixa.']);
  if (eu.S - med('S') > .2) dicas.push(['al', 'Cores muito mais vivas que o feed. Um tom mais pastel deixa a grade uniforme.']);
  if (Math.sign(eu.quente) !== Math.sign(med('quente')) && Math.abs(eu.quente - med('quente')) > .12) dicas.push(['', `Este post é ${eu.quente > 0 ? 'quente' : 'frio'} e o feed tende a ${med('quente') > 0 ? 'quente' : 'frio'}. Pode ser proposital: se não for, use uma das cores do feed abaixo.`]);
  const ult = viz.slice(0, 2).map(v => casaModelo(v, 0)); if (ult.length === 2 && ult.every(m => m === eu.modelo)) dicas.push(['', 'Três posts seguidos com o mesmo modelo. Alternar (ex.: obra + faixa, depois só cor ou trecho) dá ritmo à grade, mantendo o padrão.']);
  if (!dicas.length) dicas.push(['ok', 'Conversa bem com o feed: luz, cor e ritmo no mesmo padrão.']);
  return { dicas, viz, cores: [...new Set(ms.map(m => m.hex))].slice(0, 6) };
}
async function painelHarmonia(p, alvo) {
  const h = await harmonia(p); if (!alvo.isConnected) return;
  const grade = [p, ...h.viz].slice(0, 9);
  alvo.innerHTML = `<details class="harmonia" ${S.ui?.harmFechado ? '' : 'open'}><summary>Como fica no feed</summary>
    <div class="feed-mini">${grade.map((x, i) => `<canvas data-hcapa="${x.id}" class="${i === 0 ? 'eu' : ''}"></canvas>`).join('')}</div>
    <ul class="harm-dicas">${h.dicas.map(([t, m]) => `<li class="${t}">${esc(m)}</li>`).join('')}</ul>
    ${h.cores.length ? `<div class="linha"><span class="peq mut">Cores do feed:</span>${h.cores.map(c => `<button class="corb" data-casa="cor" data-v="${c}" title="Usar a cor média deste post vizinho" style="background:${c}"></button>`).join('')}</div>` : ''}</details>`;
  for (const cv of alvo.querySelectorAll('[data-hcapa]')) { const x = S.posts.find(y => y.id === cv.dataset.hcapa); if (x) desenhar(cv, x, 0, .14); }
}
const _renderHarm = render;
render = function (...a) {
  const r = _renderHarm.apply(this, a);
  if (view === 'montagem' && P()?.slides.length) { const cp = document.querySelector('.casa-pan'); if (cp && !document.querySelector('.harm-box')) { cp.insertAdjacentHTML('afterend', '<div class="harm-box"></div>'); painelHarmonia(P(), document.querySelector('.harm-box')); } }
  return r;
};
document.addEventListener('toggle', e => { if (e.target.classList?.contains('harmonia')) { (S.ui ||= {}).harmFechado = !e.target.open; save(); } }, true);

/* ============ editor em camadas: cada elemento do estilo da casa vira uma camada solta ============
   fundo, obra, cartão/faixa, rótulo, texto e autor — ele move, troca, apaga ou acrescenta (inclusive
   um objeto recortado da obra, pela aba Obra/Recortar do editor). */
function cobre(img, w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; capa(c.getContext('2d'), img, 0, 0, w, h); return c.toDataURL('image/jpeg', .93); }
async function docCasa(post, slot) {
  const m = casaModelo(post, slot); if (!m || m === 'solido' || m === 'recortes') return null;
  const [W, H] = FMT[typeof slot === 'number' ? 'slide' : slot], si = slotInfo(post, slot) || {};
  const img = await imagemDaLamina(post, slot) || (typeof slot !== 'number' ? await getImg(`img:${post.id}:0`) : null);
  const txt = slot === 'story' ? (si.texto || post.slides[0]?.texto || '') : (si.texto || '');
  const fundo = si.corCasa || post.corCasa || corDaObra(img, casaMistura(post)) || CASA_PASTEIS[0];
  const fs = (si.layout?.tam || 56) * .86, id = edId, cam = [], forma = (nome, x, y, w, h, cor) => cam.push({ id: id(), t: 'forma', nome, forma: 'retangulo', cor, w, h, x, y, s: 1, rot: 0, aj: {}, vis: true });
  const texto = (nome, t, x, y, larg, cor, extra = {}) => t && cam.push({ id: id(), t: 'txt', nome, texto: t, fonte: CASA_FONTE, peso: 300, ital: false, tam: fs, cor, alin: 'center', fundo: 'nenhum', corFundo: '#15120f', sombra: false, esp: 0, lh: 1.32, larg, x, y, s: 1, rot: 0, vis: true, aj: {}, ...extra });
  const quadro = (nome, w, h, x, y) => img && cam.push({ id: id(), t: 'img', nome, src: cobre(img, w, h), x, y, s: 1, rot: 0, aj: {}, vis: true });
  let tx = W / 2, ty = H / 2, larg = W * .72, cor = escuraOuClara(fundo);
  if (m === 'faixa') { const hi = Math.round(H * .62), cima = (si.fpos || post.fpos) === 'cima'; forma('Fundo (faixa)', W / 2, H / 2, W, H, fundo); quadro('Obra', W, hi, W / 2, cima ? H - hi / 2 : hi / 2); ty = cima ? (H - hi) / 2 : hi + (H - hi) / 2; larg = W * .8; }
  else if (m === 'cartao' && img) { quadro('Obra', W, H, W / 2, H / 2); const card = si.corCasa || post.corCasa || '#efe6dc'; forma('Cartão', W / 2, H / 2, W * .62, H * .58, card); larg = W * .5; cor = escuraOuClara(card); }
  else if (m === 'citacao') { forma('Fundo', W / 2, H / 2, W, H, '#fbf9f4'); forma('Faixa', W / 2, H - H * .03 - H * .0175, W * .92, H * .035, si.corCasa || post.corCasa || '#e9c46a'); cor = '#2b2724'; larg = W * .66; }
  else { forma('Fundo', W / 2, H / 2, W, H, fundo); }
  const mc = document.createElement('canvas').getContext('2d'); mc.font = `300 ${fs}px "${CASA_FONTE}", sans-serif`; const meia = quebrar(mc, txt, larg).length * fs * 1.32 / 2;
  const serif = m === 'citacao' ? { fonte: 'EB Garamond', peso: 400, alin: 'left', lh: 1.3, tam: fs * 1.05 } : {};
  texto('Rótulo', (si.rotulo || '').toUpperCase(), tx, ty - meia * 1.3 - fs * .9, larg, cor, { tam: Math.max(24, fs * .36), peso: 500, esp: 8 });
  texto('Texto', txt, tx, ty, larg, cor, serif);
  texto('Autor', si.autor ? (m === 'citacao' ? '—' : '') + si.autor.toUpperCase() : '', tx, ty + meia * 1.3 + fs * .9, larg, m === 'citacao' ? '#b23a2e' : cor, { tam: Math.max(24, fs * .4), peso: m === 'citacao' ? 700 : 500, esp: 6, ...(m === 'citacao' ? { fonte: 'EB Garamond', alin: 'right' } : {}) });
  return { W, H, camadas: cam };
}
const _abrirEditorCasa = abrirEditor;
abrirEditor = async function (post, slot) {
  if (!(await kvGet(`arte:${post.id}:${slot}`))) { const d = await docCasa(post, slot); if (d) await kvSet(`arte:${post.id}:${slot}`, d); }
  return _abrirEditorCasa(post, slot);
};

/* ============ tudo dentro do programa, a partir das obras de referência ============
   A obra escolhida já vira a imagem do post (em alta, guardada); o Gemini só entra se ele quiser
   uma imagem NOVA, e mesmo assim dentro do programa (com a chave em Perfil). */
const OBRA_BAIXANDO = new Set();
async function garanteObra(p) {
  const i = p?.obras?.[0]; if (i == null || OBRA_BAIXANDO.has(p.id + ':' + i)) return;
  if (p.obraImg === i && await getImg(`img:${p.id}:obra`)) return;
  OBRA_BAIXANDO.add(p.id + ':' + i);
  try { const bl = await baixarBlob(await imagemObra(OBRAS[i])); await setImg(`img:${p.id}:obra`, bl); p.obraImg = i; save(); if (['atelie', 'montagem'].includes(view)) render(); }
  catch (e) {} finally { OBRA_BAIXANDO.delete(p.id + ':' + i); }
}
const _renderObra = render;
render = function (...a) { const r = _renderObra.apply(this, a); document.body.classList.toggle('tem-chave', !!S.perfil.geminiKey); if (['atelie', 'montagem'].includes(view)) garanteObra(P()); return r; };

/* panorama contínuo: a imagem atravessa todas as lâminas; nenhum modelo automático pode trocá-la por cor sólida */
const _casaModeloPan = casaModelo;
casaModelo = (p, slot) => typeof slot === 'number' && p.formato !== 'unico' && unica(p) && !seq(p) && (p.carModo || 'panorama') === 'panorama' && p.base !== 'col' && p.slides[slot]?.casa == null ? null : _casaModeloPan(p, slot);

/* cor livre (com conta-gotas) ao lado das bolinhas de cor do modelo */
document.addEventListener('change', e => {
  if (!e.target.matches?.('[data-casacor]')) return;
  const p = P(); if (!p) return; const v = e.target.value;
  if (p.base === 'col') p.corFundo = v; else slotInfo(p, mSlot).corCasa = v;
  casaRefaz();
});
