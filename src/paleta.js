/* Ateliê Psi · cores tiradas da obra, com contraste garantido
   1. Paleta da obra por agrupamento (k-médias) em OKLab, o espaço de cor que segue a percepção:
      as bolinhas "Cor da obra" passam a ser as cores que o olho vê na pintura, sem tons repetidos.
   2. Cor do texto: em vez de preto ou branco genéricos, um tom escuro ou claro puxado da própria obra,
      só aceito se o contraste (APCA) for de leitura confortável: Lc ≥ 75 para o texto. */

const _lin = c => { c /= 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; };
const _gam = c => { c = Math.max(0, Math.min(1, c)); return Math.round(255 * (c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055)); };
function rgbOklab([r, g, b]) {
  r = _lin(r); g = _lin(g); b = _lin(b);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
}
function oklabRgb([L, a, b]) {
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [_gam(4.0767416621 * l - 3.3077115913 * m + .2309699292 * s), _gam(-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s), _gam(-.0041960863 * l - .7034186147 * m + 1.707614701 * s)];
}
const hexRgb = h => { const n = parseInt(String(h).replace('#', '').slice(0, 6), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const rgbHex = v => '#' + v.map(t => Math.round(t).toString(16).padStart(2, '0')).join('');

/* contraste APCA (W3C Silver, versão 0.0.98G simplificada): Lc de 0 a ~106 */
function apca(txt, bg) {
  const Y = h => { const [r, g, b] = hexRgb(h).map(c => (c / 255) ** 2.4); let y = .2126729 * r + .7151522 * g + .072175 * b; return y < .022 ? y + (.022 - y) ** 1.414 : y; };
  const t = Y(txt), f = Y(bg);
  if (f > t) { const S = (f ** .56 - t ** .57) * 1.14; return S < .1 ? 0 : (S - .027) * 100; }
  const S = (f ** .65 - t ** .62) * 1.14; return S > -.1 ? 0 : -(S + .027) * 100;
}

/* paleta da obra: k-médias em OKLab sobre a miniatura (rápido: 48×48) */
function paletaOklab(img, k = 6) {
  const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 48, 48);
  const d = x.getImageData(0, 0, 48, 48).data, px = [];
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) px.push(rgbOklab([d[i], d[i + 1], d[i + 2]]));
  if (!px.length) return [];
  let cen = []; for (let j = 0; j < k; j++) cen.push(px[Math.floor((j + .5) * px.length / k)].slice());
  /* semente espalhada: a cada novo centro, o pixel mais distante dos que já existem (k-means++ determinístico) */
  cen = [px[0].slice()]; while (cen.length < k) { let mx = -1, at = null; for (let i = 0; i < px.length; i += 3) { const p = px[i]; let dm = Infinity; for (const q of cen) dm = Math.min(dm, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2); if (dm > mx) { mx = dm; at = p; } } cen.push(at.slice()); }
  let n = [];
  for (let it = 0; it < 10; it++) {
    const s = cen.map(() => [0, 0, 0]); n = cen.map(() => 0);
    for (const p of px) { let bj = 0, bd = Infinity; cen.forEach((q, j) => { const dd = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2; if (dd < bd) { bd = dd; bj = j; } }); s[bj][0] += p[0]; s[bj][1] += p[1]; s[bj][2] += p[2]; n[bj]++; }
    cen = cen.map((q, j) => n[j] ? s[j].map(v => v / n[j]) : q);
  }
  const ord = cen.map((q, j) => ({ q, n: n[j] })).filter(o => o.n > px.length * .02).sort((a, b) => b.n - a.n), fora = [];
  for (const o of ord) if (!fora.some(f => Math.hypot(f.q[0] - o.q[0], f.q[1] - o.q[1], f.q[2] - o.q[2]) < .05)) fora.push(o);
  return fora.map(o => rgbHex(oklabRgb(o.q)));
}

/* as bolinhas "Cor da obra": fundo (borda) + paleta perceptiva */
const _coresDaObraAntes = coresDaObra;
coresDaObra = async function (p) {
  if (CORES_OBRA[p.id]?._ok) return CORES_OBRA[p.id];
  const base = await _coresDaObraAntes(p); if (!base?.length) return base;
  try { const img = await getImg(`img:${p.id}:0`); const pal = img ? paletaOklab(img) : [];
    if (pal.length) { const l = [base[0], ...pal]; l._ok = 1; CORES_OBRA[p.id] = l; return l; } } catch (e) { }
  return base;
};

/* cor do texto sobre um fundo: tom escuro ou claro tirado da obra, com contraste de leitura garantido */
function tintaPara(bg, pal) {
  if (!/^#[0-9a-f]{6}$/i.test(bg || '')) return null;
  const Lbg = rgbOklab(hexRgb(bg))[0], escuro = Lbg > .62;
  const cands = [];
  for (const c of (pal || [])) { if (!/^#[0-9a-f]{6}$/i.test(c)) continue; const [L, a, b] = rgbOklab(hexRgb(c)); const ch = Math.hypot(a, b);
    /* o matiz da cor da obra, levado ao escuro (ou claro) de leitura, com pouco croma: tinta "de livro", não cor berrante */
    const k = Math.min(1, .06 / Math.max(ch, 1e-6));
    cands.push(rgbHex(oklabRgb([escuro ? .24 : .965, a * k, b * k]))); if (escuro ? L < .32 : L > .9) cands.push(c); }
  cands.push(escuro ? '#2e2a27' : '#f7f2ea', escuro ? '#15120f' : '#ffffff');
  return cands.find(c => Math.abs(apca(c, bg)) >= 75) || cands.at(-1);
}
const _pintaTxt = () => { try { return CORES_OBRA[P()?.id] || []; } catch (e) { return []; } };
