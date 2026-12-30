/* Ateliê Psi · a IA do recorte inteligente (SlimSAM), fora da janela principal
   Roda num processo à parte (Worker): "olhar" a imagem leva segundos e antes travava o programa inteiro.
   Com placa de vídeo, o olhar é feito nela; sem placa, ou se ela falhar, no processador, como antes.
   Se o Worker não abrir, o editor importa este mesmo arquivo e usa as funções direto. */
let T, modelo, proc, placa = false, falhou = false;
const noWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;
const olhos = new Map(); /* o que a IA já viu, por imagem */
const onde = n => new URL('./vendor/sam/' + n, import.meta.url).href;
const abreModelo = gpu => T.SamModel.from_pretrained('slimsam', { dtype: 'fp32', device: gpu ? { vision_encoder: 'webgpu', prompt_encoder_mask_decoder: 'wasm' } : 'wasm' });
async function pronto(semPlaca) {
  if (modelo) return;
  T = await import('./vendor/sam/transformers.min.js');
  T.env.allowRemoteModels = false; T.env.allowLocalModels = true; T.env.localModelPath = onde('modelos/'); T.env.backends.onnx.wasm.wasmPaths = onde('');
  let gpu = false; if (!semPlaca) try { const ad = await navigator.gpu?.requestAdapter(); gpu = !!ad && !(ad.info?.isFallbackAdapter ?? ad.isFallbackAdapter); /* placa imitada pelo processador é mais lenta que ele */ } catch (e) { }
  proc = await T.AutoProcessor.from_pretrained('slimsam');
  if (gpu) try { modelo = await abreModelo(true); placa = true; return; } catch (e) { falhou = true; console.warn('recorte: sem a placa de vídeo', e); }
  modelo = await abreModelo(false);
}
const presta = emb => { const d = emb.image_embeddings.data; let m = 0; for (let i = 0; i < d.length; i += 97) { if (!Number.isFinite(d[i])) return false; m = Math.max(m, Math.abs(d[i])); } return m > 1e-6; };
export async function olhar({ chave, px, w, h, semPlaca }) {
  if (olhos.has(chave)) return { placa };
  /* avisa a janela que vai usar a placa: se ela não responder em 25 s, a janela encerra este processo e recomeça no processador */
  await pronto(semPlaca); if (noWorker) self.postMessage({ id: -1, placa });
  const inp = await proc(new T.RawImage(new Uint8ClampedArray(px), w, h, 4).rgb()); let emb;
  try { emb = await modelo.get_image_embeddings(inp); if (placa && !presta(emb)) throw new Error('resposta vazia'); }
  catch (e) { if (!placa) throw e; console.warn('recorte: a placa de vídeo falhou', e); placa = false; falhou = true; modelo = await abreModelo(false); emb = await modelo.get_image_embeddings(inp); }
  olhos.set(chave, { emb, orig: inp.original_sizes, red: inp.reshaped_input_sizes }); if (olhos.size > 12) olhos.delete(olhos.keys().next().value);
  return { placa, falhou };
}
/* devolve as 3 respostas do modelo, da menor para a maior: Parte · Objeto · Tudo */
export async function clicar({ chave, pts, w, h }) {
  const O = olhos.get(chave); if (!O) return null;
  const [rh, rw] = O.red[0], [oh, ow] = O.orig[0], xy = new Float32Array(pts.flatMap(([x, y]) => [x * rw / ow, y * rh / oh]));
  const out = await modelo({ ...O.emb, input_points: new T.Tensor('float32', xy, [1, 1, pts.length, 2]), input_labels: new T.Tensor('int64', BigInt64Array.from(pts.map(p => BigInt(p[2]))), [1, 1, pts.length]) });
  const ms = await proc.post_process_masks(out.pred_masks, O.orig, O.red), sc = [...out.iou_scores.data], n = w * h, d = ms[0].data;
  const area = [0, 1, 2].map(j => { let a = 0; for (let i = 0; i < n; i += 7) a += d[j * n + i] ? 1 : 0; return a; });
  const ordem = [0, 1, 2].sort((x, y) => area[x] - area[y]);
  return { opcoes: ordem.map(j => { const m = new Uint8Array(n); for (let i = 0; i < n; i++) m[i] = d[j * n + i] ? 255 : 0; return limpaMascara(m, w, h); }), notas: ordem.map(j => sc[j]) };
}
/* a resposta da IA vem com pontinhos soltos e furos miúdos: alisa a borda, tampa os furos e tira as ilhas pequenas */
function limpaMascara(m, w, h) {
  const n = w * h, r = Math.max(2, Math.round(Math.max(w, h) / 320)), faz = (raio, lim) => {
    const c = new OffscreenCanvas(w, h), g = c.getContext('2d', { willReadFrequently: true }), id = g.createImageData(w, h);
    for (let i = 0; i < n; i++) { id.data[i * 4] = m[i]; id.data[i * 4 + 3] = 255; } g.putImageData(id, 0, 0);
    /* a margem repete a imagem para a borda não encolher */
    const c2 = new OffscreenCanvas(w, h), q = raio * 3, g2 = c2.getContext('2d', { willReadFrequently: true }); g2.filter = `blur(${raio}px)`; g2.drawImage(c, -q, -q, w + 2 * q, h + 2 * q); g2.drawImage(c, 0, 0);
    const d = g2.getImageData(0, 0, w, h).data; for (let i = 0; i < n; i++) m[i] = d[i * 4] >= lim ? 255 : 0; };
  let area = 0; for (let i = 0; i < n; i++) if (m[i]) area++; if (!area) return m;
  faz(r, 118);
  const vis = new Uint8Array(n), fila = new Int32Array(n), min = Math.max(80, area * .012);
  for (let s = 0; s < n; s++) { if (vis[s]) continue; let a = 0, b = 0; const v = m[s]; fila[b++] = s; vis[s] = 1;
    while (a < b) { const i = fila[a++], x = i % w; if (x && !vis[i - 1] && m[i - 1] === v) vis[fila[b++] = i - 1] = 1; if (x < w - 1 && !vis[i + 1] && m[i + 1] === v) vis[fila[b++] = i + 1] = 1; if (i >= w && !vis[i - w] && m[i - w] === v) vis[fila[b++] = i - w] = 1; if (i < n - w && !vis[i + w] && m[i + w] === v) vis[fila[b++] = i + w] = 1; }
    if (b < min) for (let k = 0; k < b; k++) m[fila[k]] = 255 - v; }
  return m;
}
/* no Worker: um pedido de cada vez, na ordem em que chegam */
if (noWorker) {
  let fila = Promise.resolve();
  self.onmessage = ({ data: { id, f, a } }) => { fila = fila.then(async () => {
    try { const r = await ({ olhar, clicar })[f](a); self.postMessage({ id, r }, r?.opcoes ? r.opcoes.map(m => m.buffer) : []); } catch (e) { self.postMessage({ id, erro: String(e?.message || e) }); } }); };
  self.postMessage({ id: 0 });
}
