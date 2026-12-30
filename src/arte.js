/* Ateliê Psi · a lâmina é uma só, no Ateliê, na Montagem e no editor.
   - Cada lâmina escolhe a SUA obra (entre as referências) e COMO mostrá-la; sem "Automática" x "Outra obra" confundindo.
   - O editor abre exatamente a lâmina que está na tela; se a lâmina mudou, a base é refeita e os objetos que ele
     acrescentou continuam por cima.
   - Concluir no editor volta para a Montagem, na mesma lâmina.
   - Bordas/molduras em qualquer modelo (ótimo nos fundos sólidos). */

/* ---------- 1. obra e forma de cada lâmina ---------- */
FONTES.splice(0, FONTES.length, ['', 'Automático (pelo modelo)'], ['obra', 'A obra inteira'], ['detalhe', 'Um detalhe da obra'], ['cor', 'Só cor sólida'], ['versao', 'Nova versão da obra (Gemini)'], ['propria', 'Imagem própria']);
const obraDaLam = s => (s?.obraI ?? '') === '' ? null : s.obraI;
const _imgLamArte = imagemDaLamina;
imagemDaLamina = async function (post, slot) {
  const s = typeof slot === 'number' ? post.slides[slot] : null;
  if (s?.fonte === 'outra') s.fonte = 'obra';
  const oi = obraDaLam(s);
  if (s && oi != null && ['', 'obra', 'detalhe', undefined].includes(s.fonte)) {
    const m = await obraN(post, oi); if (!m) return _imgLamArte(post, slot);
    return s.fonte === 'detalhe' ? recortaQ(m, s.quadro || {}) : m;
  }
  return _imgLamArte(post, slot);
};
controleFonte = function (p, i) {
  const s = p.slides[i], f = s.fonte === 'outra' ? 'obra' : (s.fonte || ''), q = s.quadro || {}, oi = obraDaLam(s);
  const refs = [...(p.obras || []).map(j => [j, OBRAS[j][0], OBRAS[j][1]]), ...(p.ampRefs || []).map(j => ['a' + j, AMP[j].t, AMP[j].artista])];
  const prinK = p.obraFixa || (p.obras?.length ? 'c' + p.obras[0] : ''), prin = prinK ? refInfo(prinK) : null;
  const refsU = refs.filter(([v]) => (typeof v === 'number' ? 'c' + v : v) !== prinK);
  const usaObra = !['cor', 'propria', 'versao'].includes(f) || f === 'versao';
  return `<div class="fonte-lam"><div class="linha" style="gap:8px;flex-wrap:nowrap">
    <label style="flex:1;margin:0">Obra desta lâmina<select data-lamobra="${i}" ${usaObra ? '' : 'disabled'}><option value="">${prin ? 'A principal: ' + esc(prin.t) : 'A principal do post'}</option>${refsU.map(([v, t, a]) => `<option value="${v}" ${String(oi) === String(v) ? 'selected' : ''}>${esc(t)} — ${esc(a)}</option>`).join('')}</select></label>
    <label style="flex:1;margin:0">Como mostrar<select data-fonte="${i}">${FONTES.filter(([v]) => v !== 'versao' || f === 'versao').map(([v, n]) => `<option value="${v}" ${f === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
    ${f === 'detalhe' ? `<div class="sl4"><label>Aproximação<input type="range" min="1.1" max="5" step=".1" value="${q.z || 2}" data-fq="${i}" data-f="z"></label><label>Horizontal<input type="range" min="0" max="1" step=".01" value="${q.x ?? .5}" data-fq="${i}" data-f="x"></label><label>Vertical<input type="range" min="0" max="1" step=".01" value="${q.y ?? .5}" data-fq="${i}" data-f="y"></label></div>` : ''}
    ${f === 'versao' ? `<div class="linha" style="margin-top:6px">${S.perfil.geminiKey ? `<button class="mini pri" data-versao="${i}">Gerar a versão</button>` : ''}<button class="mini" data-versao-cp="${i}">Copiar prompt</button></div>` : ''}
    ${f === 'propria' ? `<p class="peq mut">Na Montagem, abra a lâmina ${i + 1} e solte a imagem.</p>` : ''}
    ${refs.length < 2 ? '<p class="peq mut" style="margin-top:4px">Para usar outra obra aqui, adicione-a em “Obras de referência”.</p>' : ''}</div>`;
};
document.addEventListener('change', e => { const t = e.target; if (!t.matches?.('[data-lamobra]')) return; const s = P().slides[+t.dataset.lamobra];
  s.obraI = t.value === '' ? undefined : (t.value[0] === 'a' ? t.value : +t.value); if (s.obraI != null && !s.fonte) s.fonte = ''; save(); render(); });

/* ---------- 2. bordas e molduras (qualquer modelo) ---------- */
const BORDAS = [['', 'Sem borda'], ['fina', 'Fina'], ['dupla', 'Dupla'], ['grossa', 'Grossa'], ['passe', 'Passe-partout']];
const _desenharBorda = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  await _desenharBorda(cv, post, slot, escala, guia);
  /* a borda vale também na lâmina editada no editor: é desenhada por cima da arte salva */
  if (post._semBorda) return; const si = slotInfo(post, slot) || {}, b = si.borda ?? post.borda; if (!b) return;
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height, cor = si.corBorda || post.corBorda || '#f4ecdd', u = W / 1080;
  ctx.save(); ctx.strokeStyle = cor; ctx.fillStyle = cor;
  if (b === 'passe') { const m = 46 * u; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.fill('evenodd'); ctx.globalAlpha = .35; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5 * u; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); }
  else { const m = 34 * u, lw = { fina: 2, dupla: 1.6, grossa: 10 }[b] * u; ctx.lineWidth = lw; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); if (b === 'dupla') ctx.strokeRect(m + 12 * u, m + 12 * u, W - 2 * m - 24 * u, H - 2 * m - 24 * u); }
  ctx.restore();
};
const _painelBorda = painelCasa;
painelCasa = function (p) {
  const h = _painelBorda(p), si = slotInfo(p, mSlot) || {}, b = si.borda ?? '';
  const ctl = `<div style="margin-top:8px"><span class="rot">Borda</span><div class="linha" style="gap:6px">${BORDAS.map(([v, n]) => `<button class="mini ${b === v ? 'pri' : 'sec'}" data-borda="${v}">${n}</button>`).join('')}${b ? `<input type="color" data-corborda value="${esc(si.corBorda || '#f4ecdd')}" title="Cor da borda" style="width:44px;padding:2px">` : ''}</div></div>`;
  return h.replace('<div class="linha" style="margin-top:4px">', ctl + '<div class="linha" style="margin-top:4px">');
};
document.addEventListener('click', e => { const b = e.target.closest('[data-borda]'); if (!b) return; const si = slotInfo(P(), mSlot); si.borda = b.dataset.borda || undefined; save(); render(); });
document.addEventListener('input', e => { if (!e.target.matches?.('[data-corborda]')) return; slotInfo(P(), mSlot).corBorda = e.target.value; save(); redesenhar(); });

/* ---------- 3. a mesma lâmina em toda parte ---------- */
const sigLam = (p, slot) => { const s = slotInfo(p, slot) || {}; return JSON.stringify([s.usa || p.usa, s.corSolida || p.corSolida, s.fpos || p.fpos, s.texto, s.rotulo, s.autor, s.casa, s.corCasa, s.fonte, s.obraI, s.quadro, s.layout, s.borda, s.corBorda, s.pb, p.casa, p.corCasa, p.obraFixa, p.base, p.corFundo, p.carModo, p.panQ, p.slides.map(x => (x.fonte || '') + (x.obraI ?? '')).join(), p.slides.length, ...((s.letra ?? p.letra) ? [s.letra ?? p.letra] : []), ...(s.mosq ? [s.mosq] : [])]); };
/* Ateliê → Montagem: a lâmina que ele está editando é a que a Montagem mostra */
document.addEventListener('focusin', e => { const t = e.target.closest?.('.slide')?.querySelector('[data-sl]'); if (t && view === 'atelie') mSlot = +t.dataset.sl; });
/* a prévia nunca mostra uma arte velha: se a lâmina mudou depois da edição, mostra a lâmina atual */
const _desenharSig = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  const ed = (post.editadas || []).includes(String(slot)), velha = ed && post.sigArte?.[slot] && post.sigArte[slot] !== sigLam(post, slot);
  if (ed && !velha) { const im = await getImg(`img:${post.id}:${slot}:arte`); if (im) { const [W0, H0] = FMT[typeof slot === 'number' ? 'slide' : slot]; cv.width = Math.round(W0 * escala); cv.height = Math.round(H0 * escala); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); return; } }
  if (!velha) return _desenharSig(cv, post, slot, escala, guia);
  /* só o post de verdade refaz a arte guardada; as cópias de teste (miniaturas dos modelos) gravavam o modelo delas por cima da arte dele */
  if (S.posts.includes(post)) refazArte(post, slot);
  const p2 = { ...post, editadas: post.editadas.filter(x => x !== String(slot)) }; return _desenharSig(cv, p2, slot, escala, guia);
};
/* base do editor = a lâmina como está; objetos acrescentados por ele são preservados */
const NOMES_BASE = ['Fundo', 'Fundo (faixa)', 'Obra', 'Cartão', 'Faixa', 'Rótulo', 'Texto', 'Autor', 'Arte da lâmina'];
const ehBase = c => c.base || (!c.extra && NOMES_BASE.includes(c.nome));
/* Qualquer estilo vira camadas: renderiza a lâmina em variações e separa por diferença de pixels.
   Fundo · Obra (onde a imagem aparece) · Rótulo · Texto · Autor — cada um move, aumenta, gira, vai para frente/trás. */
let IMG_FALSA = null, COR_FIXA;
const _imgLamFalsa = imagemDaLamina;
imagemDaLamina = async (post, slot) => IMG_FALSA || _imgLamFalsa(post, slot);
const _corDaObraFixa = corDaObra;
corDaObra = (img, m) => COR_FIXA !== undefined ? COR_FIXA : _corDaObraFixa(img, m);
const chapada = cor => { const c = document.createElement('canvas'); c.width = 64; c.height = 80; const g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 64, 80); return c; };
async function variante(post, slot, mudar) {
  const p2 = JSON.parse(JSON.stringify({ ...post, editadas: [] })), si = slotInfo(p2, slot) || {}; mudar(si, p2);
  const cv = document.createElement('canvas'); await desenhar(cv, p2, slot, 1); return cv;
}
function mascara(a, b, lim = 24) { const W = a.width, H = a.height, da = a.getContext('2d').getImageData(0, 0, W, H).data, db = b.getContext('2d').getImageData(0, 0, W, H).data, m = new Uint8ClampedArray(W * H);
  for (let i = 0, j = 0; i < da.length; i += 4, j++) { const d = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]); m[j] = d > lim ? Math.min(255, (d - lim) * 4) : 0; } return m; }
function recortaMasc(src, m, nome) {
  const W = src.width, H = src.height; let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (m[y * W + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return null; x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(W - 1, x1 + 4); y1 = Math.min(H - 1, y1 + 4);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d');
  const sd = src.getContext('2d').getImageData(x0, y0, w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) sd.data[(y * w + x) * 4 + 3] = Math.min(sd.data[(y * w + x) * 4 + 3], m[(y + y0) * W + x + x0] ? Math.max(m[(y + y0) * W + x + x0], 0) : 0);
  g.putImageData(sd, 0, 0);
  return { id: edId(), t: 'img', nome, src: o.toDataURL('image/png'), x: x0 + w / 2, y: y0 + h / 2, s: 1, rot: 0, aj: {}, vis: true, base: true };
}
async function baseDaLamina(post, slot) {
  const [W, H] = FMT[typeof slot === 'number' ? 'slide' : slot], si0 = slotInfo(post, slot) || {};
  const real = await imagemDaLamina(post, slot); COR_FIXA = undefined;
  const corReal = _corDaObraFixa(real, casaMistura(post));
  const semTxt = s => { s.texto = ''; s.rotulo = ''; s.autor = ''; };
  try {
    COR_FIXA = corReal;
    const cheio = await variante(post, slot, () => {}), vazio = await variante(post, slot, semTxt);
    const so = k => variante(post, slot, s => { const v = s[k]; semTxt(s); s[k] = v; });
    let fundoCv = vazio, obra = null;
    if (real) { IMG_FALSA = chapada('#ff00ff'); const f1 = await variante(post, slot, semTxt); IMG_FALSA = chapada('#00ff00'); const f2 = await variante(post, slot, semTxt); IMG_FALSA = null;
      const mo = mascara(f1, f2, 60); obra = recortaMasc(vazio, mo, 'Obra');
      /* fundo sem a obra: onde estava a obra, a cor do fundo (ou um tom escuro) */
      const fc = document.createElement('canvas'); fc.width = W; fc.height = H; const g = fc.getContext('2d'); g.drawImage(vazio, 0, 0); const d = g.getImageData(0, 0, W, H);
      const bg = (si0.corCasa || post.corCasa || corReal || '#1a1816'), rgb = /^#/.test(bg) ? [1, 3, 5].map(i => parseInt(bg.slice(i, i + 2), 16)) : [26, 24, 22];
      /* preenche onde estava a obra com a cor do fundo vizinho (linha a linha) */
      const em = j => mo[j] > 8;
      for (let y = 0; y < H; y++) { let ult = null; const lin = y * W; let x0 = 0; while (x0 < W && em(lin + x0)) x0++;
        const dir = x0 < W ? [d.data[(lin + x0) * 4], d.data[(lin + x0) * 4 + 1], d.data[(lin + x0) * 4 + 2]] : rgb;
        for (let x = 0; x < W; x++) { const j = lin + x; if (em(j)) { const c = ult || dir; d.data[j * 4] = c[0]; d.data[j * 4 + 1] = c[1]; d.data[j * 4 + 2] = c[2]; } else ult = [d.data[j * 4], d.data[j * 4 + 1], d.data[j * 4 + 2]]; } }
      g.putImageData(d, 0, 0); fundoCv = fc; }
    const cam = [{ id: edId(), t: 'img', nome: 'Fundo', src: fundoCv.toDataURL('image/jpeg', .95), x: W / 2, y: H / 2, s: 1, rot: 0, aj: {}, vis: true, base: true }];
    if (obra) cam.push(obra);
    /* todo o texto de uma vez (posições exatas) e depois separado em blocos pela altura: rótulo · texto · autor */
    const mt = mascara(cheio, vazio), lin = new Array(H).fill(0);
    for (let y = 0; y < H; y++) { let n = 0; for (let x = 0; x < W; x += 3) if (mt[y * W + x]) n++; lin[y] = n; }
    const grupos = []; let ini = -1, fim = -1; const gap = H * .02;
    for (let y = 0; y < H; y++) if (lin[y]) { if (ini < 0 || y - fim > gap) { if (ini >= 0) grupos.push([ini, fim]); ini = y; } fim = y; }
    if (ini >= 0) grupos.push([ini, fim]);
    const pres = [['rotulo', 'Rótulo'], ['texto', 'Texto'], ['autor', 'Autor']].filter(([k]) => (si0[k] || '').trim()).map(x => x[1]);
    const nomes = grupos.length === pres.length ? pres : grupos.map((g, i) => grupos.length > 1 ? 'Texto ' + (i + 1) : 'Texto');
    const blocos = {}; grupos.forEach(([a, b], i) => { const n = nomes[i]; (blocos[n] ||= [a, b]); blocos[n][0] = Math.min(blocos[n][0], a); blocos[n][1] = Math.max(blocos[n][1], b); });
    for (const n of Object.keys(blocos)) { const [a, b] = blocos[n], m = new Uint8ClampedArray(mt.length); for (let y = Math.max(0, a - 2); y <= Math.min(H - 1, b + 2); y++) for (let x = 0; x < W; x++) m[y * W + x] = mt[y * W + x]; const c = recortaMasc(cheio, m, n); if (c) cam.push(c); }
    /* sobrou algo do texto que não coube nas camadas (sombras, faixas)? fica junto, para não perder nada */
    return { W, H, camadas: cam, fiel: cheio.toDataURL('image/jpeg', .9) };
  } finally { IMG_FALSA = null; COR_FIXA = undefined; }
}
/* camada do modelo que ele apagou (ou não quis acrescentar no passo a passo) não volta quando a lâmina é refeita.
   Só a base (fundo e obra) sempre vem. "nb" = nomes que a lâmina oferecia quando ele concluiu a edição. */
const _sempreVem = c => /^(Fundo|Obra|Arte da lâmina)/.test(c.nome);
const nomesOferecidos = d => [...new Set([...(d.nb || []), ...d.camadas.filter(ehBase).map(c => c.nome), ...(d.passos || []).map(x => x.c.nome)])];
function tiraRetiradas(d, velho) {
  if (!velho.nb) return; const tem = new Set(velho.camadas.map(c => c.nome));
  d.camadas = d.camadas.filter(c => _sempreVem(c) || !velho.nb.includes(c.nome) || tem.has(c.nome)); d.nb = velho.nb;
}
/* o que ele mexeu nas camadas do modelo (lugar, tamanho, giro, ajustes e também texto, letra, cor...) continua valendo
   quando a lâmina é refeita. t0 = como a camada nasceu: só o que ficou diferente disso é mexida dele. */
const MEXE = ['texto', 'cor', 'fonte', 'peso', 'ital', 'tam', 'alin', 'fundo', 'corFundo', 'sombra', 'esp', 'lh', 'larg', 'w', 'h', 'raio', 'borda', 'vazado', 'trav', 'blend'];
const _nasceu = c => Object.fromEntries(MEXE.filter(p => c[p] !== undefined).map(p => [p, c[p]]));
const _porNome = d => { const n = {}; return d.camadas.filter(ehBase).map(c => [c.n0 || c.nome + '#' + (n[c.nome] = (n[c.nome] || 0) + 1), c]); };
function lembraOrigem(d) { let fez = false; for (const [k, c] of _porNome(d)) if (c.t !== 'img' && !c.t0) { c.t0 = _nasceu(c); c.n0 = k; fez = true; } return fez; }
function levaMexidas(d, velho) {
  const ant = Object.fromEntries(_porNome(velho));
  for (const [k, c] of _porNome(d)) {
    if (c.t !== 'img') { c.t0 = _nasceu(c); c.n0 = k; }
    const o = ant[k]; if (!o) continue;
    if (o.t0 && o.t === c.t) for (const p of MEXE) if (o[p] !== o.t0[p] && (p !== 'texto' || c.texto === o.t0.texto)) c[p] = o[p]; /* se ele mudou o texto da lâmina depois, vale o novo */
    if (c.nome === 'Fundo') continue; const nx = c.x, ny = c.y;
    if (o.x0 != null) { c.x = nx + (o.x - o.x0); c.y = ny + (o.y - o.y0); } else if (o.movido) { c.x = o.x; c.y = o.y; }
    Object.assign(c, { s: o.s, rot: o.rot, vis: o.vis, aj: o.aj || {}, flip: o.flip }); c.x0 = nx; c.y0 = ny;
  }
}
abrirEditor = (prev => async function (post, slot) {
  const k = `arte:${post.id}:${slot}`, velho = await kvGet(k), ed = (post.editadas || []).includes(String(slot));
  if (!velho || !ed || post.sigArte?.[slot] !== sigLam(post, slot)) {
    const d = await baseDaLamina(post, slot);
    if (velho && ed) {
      levaMexidas(d, velho);
      tiraRetiradas(d, velho);
      d.camadas.push(...velho.camadas.filter(c => !ehBase(c)).map(c => ({ ...c, extra: true })));
    }
    d.camadas.forEach(c => { if (c.x0 == null) { c.x0 = c.x; c.y0 = c.y; } }); lembraOrigem(d);
    await kvSet(k, d);
  } else if (lembraOrigem(velho)) await kvSet(k, velho);
  return prev(post, slot);
})(abrirEditor);
/* tudo o que ele acrescenta no editor fica marcado como "dele" */
const _addSrcArte = typeof addImagemSrc === 'function' ? addImagemSrc : null;
if (_addSrcArte) addImagemSrc = async function (...a) { const r = await _addSrcArte.apply(this, a); const c = ED?.doc.camadas[ED.sel]; if (c && !c.base) c.extra = true; return r; };
/* concluir: salva, lembra o estado da lâmina e volta à Montagem na mesma lâmina */
salvarArte = (prev => async function () {
  const p = ED.post, s = ED.slot; ED.doc.nb = nomesOferecidos(ED.doc); ED.doc.camadas.forEach(c => { if (!c.base) c.extra = true; });
  const sig0 = p.sigArte; p.sigArte = { ...(sig0 || {}), [s]: sigLam(p, s) };
  if (await prev() === false) { p.sigArte = sig0; return false; }
  mSlot = s; if (view !== 'montagem') ir('montagem'); else render(); return true;
})(salvarArte);

/* ---------- 4. editor: botões claros ---------- */
const _painelEdArte = painelEd;
painelEd = function () {
  _painelEdArte(); /* sem o botão "Pronto, voltar à arte": repetia o "Concluir e voltar" de cima */
};
const _montaEdArte = montaEditor;
montaEditor = function () { _montaEdArte(); const b = $('#editor [data-ed="concluir"]'); if (b) b.textContent = '✓ Concluir e voltar'; const t = $('#editor .edtit'); if (t && typeof ED.slot === 'number') t.textContent = 'Lâmina ' + (ED.slot + 1); };

/* lâmina mudou depois da edição: refaz a arte sozinho (base nova + o que ele moveu e acrescentou) e atualiza a prévia */
const REFAZ = new Set();
async function refazArte(post, slot) {
  const k = post.id + ':' + slot; if (REFAZ.has(k) || ED) return; REFAZ.add(k);
  try {
    const velho = await kvGet(`arte:${post.id}:${slot}`), d = await baseDaLamina(post, slot);
    if (velho) { levaMexidas(d, velho);
      tiraRetiradas(d, velho);
      d.camadas.push(...velho.camadas.filter(c => !ehBase(c)).map(c => ({ ...c, extra: true }))); }
    d.camadas.forEach(c => { c.aj ||= {}; if (c.x0 == null) { c.x0 = c.x; c.y0 = c.y; } }); lembraOrigem(d);
    ED = { post, slot, doc: d, cache: new Map(), imgs: new Map(), hist: [], fut: [], guias: [], sel: -1, zoom: 1 };
    const cv = await renderDoc(document.createElement('canvas'), 1); ED = null;
    post.sigArte = { ...(post.sigArte || {}), [slot]: sigLam(post, slot) };
    await kvLote([[`arte:${post.id}:${slot}`, d], [`img:${post.id}:${slot}:arte`, cv.toDataURL('image/jpeg', .94)]]); IMG.delete(`img:${post.id}:${slot}:arte`);
    if (['montagem', 'atelie'].includes(view)) render();
  } catch (e) { ED = null; } finally { REFAZ.delete(k); }
}

/* ---------- Montagem: o carrossel inteiro à vista, abaixo da lâmina em edição ---------- */
const _vMontTira = V.montagem;
V.montagem = () => {
  const h = _vMontTira(), p = P(); if (!p?.slides || p.slides.length < 2) return h;
  const tira = `<div class="tira mtira">${p.slides.map((s, i) => `<figure data-mtira="${i}" class="${i === mSlot ? 'foco' : ''}" title="Editar a lâmina ${i + 1}"><canvas data-tira="${i}"></canvas><figcaption>${i + 1}</figcaption></figure>`).join('')}</div>`;
  return h.replace('<canvas id="cv"></canvas></div>', '<canvas id="cv"></canvas>' + tira + '</div>');
};
document.addEventListener('click', e => { const f = e.target.closest('[data-mtira]'); if (!f) return; mSlot = +f.dataset.mtira; render(); });
let mtT; document.addEventListener('input', () => { if (view !== 'montagem') return; clearTimeout(mtT); mtT = setTimeout(() => { const c = document.querySelector(`.mtira canvas[data-tira="${mSlot}"]`); if (c) desenhar(c, P(), mSlot, .32); }, 400); });
document.addEventListener('click', e => { if (view !== 'montagem' || e.target.closest('[data-mtira]')) return; clearTimeout(mtT); mtT = setTimeout(() => { const c = document.querySelector(`.mtira canvas[data-tira="${mSlot}"]`); if (c) desenhar(c, P(), mSlot, .32); }, 600); });
