/* Ateliê Psi · prévia ao passar o mouse (Arthur, 30/12: "mostrar uma prévia simples de como vai ficar só passando por cima o mouse").
   Nada é gravado: tudo é desenhado numa cópia; ao sair de cima, volta ao que era.
   1. trecho: "Pôr na legenda", cada lâmina do menu e "Criar post novo" mostram um cartãozinho com o resultado;
   2. Montar: modelo, cor, borda, Obra/Cor sólida e letra aparecem na lâmina grande;
   3. editor: letra, cor, alinhamento, fundo e filtro aparecem na arte. */
const PVM = { t: 0, n: 0, el: null, volta: null, espera: 140, ocup: false, prox: null, media: 0 };
const pvCopia = o => JSON.parse(JSON.stringify(o));
function pvSai() { clearTimeout(PVM.t); PVM.n++; PVM.el = null; document.querySelector('.prevcx')?.remove(); const v = PVM.volta; PVM.volta = null; if (v) try { v(); } catch (e) {} }
/* cartãozinho ao lado do botão */
function pvCartao(b, tit, dentro) {
  document.querySelector('.prevcx')?.remove(); const m = document.createElement('div'); m.className = 'prevcx'; m.innerHTML = `<b class="peq">${esc(tit)}</b>`; m.appendChild(dentro); document.body.appendChild(m);
  const cx = (b.closest('.etmenu') || b).getBoundingClientRect(), r = b.getBoundingClientRect(), c = m.getBoundingClientRect(), z = c.width / (m.offsetWidth || c.width) || 1;
  const x = cx.right + 10 + c.width < innerWidth ? cx.right + 10 : Math.max(8, cx.left - 10 - c.width), y = Math.max(8, Math.min(r.top + r.height / 2 - c.height / 2, innerHeight - c.height - 8));
  m.style.left = x / z + 'px'; m.style.top = y / z + 'px'; const mk = m.querySelector('mark'), cl = m.querySelector('.prevleg'); if (mk && cl) cl.scrollTop = Math.max(0, mk.offsetTop - cl.offsetTop - 40);
}
async function pvTrecho(b, n) {
  if (!ET) return; const a = b.dataset.et, t = ET.W ? etTexto(ET.W, ET.M) : ET.texto, p0 = P(); if (b.disabled) return;
  if (a === 'leg') { if (!p0) return; const q = pvCopia(p0), ja = etJaTem(q, t); if (!ja) etPoe(q, t, ET.ref, 'leg'); const d = document.createElement('div'); d.className = 'prevleg'; const l = q.legenda || '', i = l.indexOf(t);
    d.innerHTML = i < 0 ? esc(l) : esc(l.slice(0, i)) + '<mark>' + esc(t) + '</mark>' + esc(l.slice(i + t.length)); return pvCartao(b, ja ? 'Já está na legenda' : `Legenda · ${l.length.toLocaleString('pt-BR')} de 2.200 caracteres`, d); }
  let q, k = 0, tit;
  if (a === 'lam') { if (!p0) return; q = pvCopia(p0); const nova = b.dataset.lam === 'nova'; k = etPoe(q, t, ET.ref, 'lam', b.dataset.lam, ET.troca); tit = (q.editadas || []).includes(String(k)) ? 'Editada à mão: o texto não entra sozinho' : q.formato === 'unico' ? 'Como fica a imagem' : nova ? 'Como fica a lâmina nova' : `Como fica a Lâmina ${k + 1}`; }
  else { const at = S.atual; q = criaPostFrase(t, ET.ref); const i = S.posts.indexOf(q); if (i >= 0) S.posts.splice(i, 1); S.atual = at; tit = 'Capa do post novo (falta escolher a obra)'; }
  const cv = document.createElement('canvas'); await desenhar(cv, q, k, .3); if (n === PVM.n) pvCartao(b, tit, cv);
}
async function pvMontar(b, n) {
  const p = P(), cv = document.getElementById('cv'); if (!p || !cv) return; const q = pvCopia(p), s = slotInfo(q, mSlot), d = b.dataset; if (!s) return;
  if (d.casa === 'modelo') { const v = d.v; if (v === 'solido') { q.base = 'col'; q.recorte = q.recorte && q.recorte !== 'livre' ? q.recorte : 'retangulo'; q.corFundo = (CORES_OBRA[p.id] || [])[0] || q.corFundo || '#efe6dc'; q.slides.forEach(x => { if (x.layout) x.layout.veu = false; }); }
    else { if (q.base === 'col' || q.base === 'man') { q.base = q.baseAntes || 'ren'; q.pal = palDe(q.base, q.toque); } if (v === 'auto') { delete s.casa; delete q.casa; } else s.casa = v; } }
  else if (d.casa === 'cor') { if (q.base === 'col') { if (d.v) q.corFundo = d.v; } else s.corCasa = d.v; }
  else if (d.borda != null) s.borda = d.borda || undefined; else if (d.corbor) { s.corBorda = d.corbor; if (!(s.borda ?? q.borda)) s.borda = 'fina'; } else if (d.usa) s.usa = d.usa; else if (d.corsolida) s.corSolida = d.corsolida; else if (d.letra != null) s.letra = d.letra; else return;
  const x = document.createElement('canvas'); await desenhar(x, q, mSlot, .5, true); if (n !== PVM.n || !cv.isConnected) return;
  PVM.volta = () => redesenhar(); cv.width = x.width; cv.height = x.height; cv.getContext('2d').drawImage(x, 0, 0);
}
async function pvEditor(b, n) {
  const c0 = ED?.doc.camadas[ED.sel], cv = document.getElementById('edCv'), d = b.dataset; if (!c0 || !cv || !cv.width) return; const c = { ...pvCopia({ ...c0, src: undefined }), src: c0.src, id: '_previa' }, a = d.ed;
  if (a === 'fonte') { c.fonte = d.f; c.peso = +d.p; c.ital = !!d.it; } else if (a === 'corTxt' || a === 'corForma') c.cor = d.v; else if (a === 'corFundoTxt') c.corFundo = d.v; else if (a === 'alin') c.alin = d.v; else if (a === 'fundoTxt') c.fundo = d.v;
  else if (a === 'filtro') { const f = (ED.forca ?? 100) / 100; c.aj = { op: c.aj?.op, ...Object.fromEntries(Object.entries(ED_FILTROS[+d.i][1]).map(([k, v]) => [k, Math.round(v * f)])) }; } else return;
  const doc = ED.doc, x = document.createElement('canvas'); ED.cache.delete('_previa'); ED.doc = { ...doc, camadas: doc.camadas.map((y, i) => i === ED.sel ? c : y) }; let r; try { r = renderDoc(x, cv.width / doc.W); } finally { ED.doc = doc; } /* renderDoc já pegou a cópia: o documento de verdade volta na mesma hora */
  await r; ED?.cache.delete('_previa'); if (n !== PVM.n || !ED || !cv.isConnected) return; PVM.volta = () => desenhaEd(); const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(x, 0, 0, cv.width, cv.height);
}
const PV_ALVO = '.etmodal [data-et="leg"],.etmodal [data-et="novo"],.etbarra [data-et="leg"],.etbarra [data-et="novo"],.etmenu [data-et="lam"],.mont [data-casa="modelo"],.mont [data-casa="cor"],.mont [data-borda],.mont [data-corbor],.mont [data-usa],.mont [data-corsolida],.letmenu [data-letra],#editor [data-ed="fonte"],#editor [data-ed="corTxt"],#editor [data-ed="corForma"],#editor [data-ed="corFundoTxt"],#editor [data-ed="alin"],#editor [data-ed="fundoTxt"],#editor [data-ed="filtro"]';
/* uma prévia por vez: passar correndo não enfileira desenhos, só a última conta. Se o computador demora para desenhar, a prévia espera o mouse parar mais tempo */
async function pvRoda(b, n) {
  if (n !== PVM.n || !b.isConnected) return; if (PVM.ocup) { PVM.prox = [b, n]; return; }
  const f = b.closest('#editor') ? pvEditor : b.dataset.et ? pvTrecho : pvMontar; if (f === pvMontar && P()?.trancado) return;
  PVM.ocup = true; const t0 = performance.now(); try { await f(b, n); } catch (er) { console.warn('prévia', er); }
  const d = performance.now() - t0; PVM.media = PVM.media ? PVM.media * .6 + d * .4 : d; PVM.espera = Math.min(600, Math.max(140, PVM.media * 1.5)); PVM.ocup = false;
  const x = PVM.prox; PVM.prox = null; if (x && x[1] === PVM.n) pvRoda(...x);
}
const pvSobre = e => {
  if (PVM.quieto || e.pointerType === 'touch' || e.buttons) return; const b = e.target.closest?.(PV_ALVO); if (b === PVM.el) return; if (PVM.el) pvSai(); if (!b) return;
  PVM.el = b; const n = ++PVM.n; PVM.t = setTimeout(() => pvRoda(b, n), PVM.espera);
};
document.addEventListener('pointerover', pvSobre);
/* depois do clique, o que ficou embaixo do mouse só vale quando ele se mexer de novo */
document.addEventListener('pointermove', e => { if (PVM.quieto && Math.hypot(e.clientX - PVM.quieto[0], e.clientY - PVM.quieto[1]) > 5) { PVM.quieto = null; pvSobre(e); } });
/* clicar vale de verdade: a prévia sai antes, sem redesenhar o antigo por cima */
document.addEventListener('pointerdown', e => { PVM.quieto = [e.clientX, e.clientY]; if (PVM.el) { PVM.volta = null; const b = PVM.el; pvSai(); PVM.el = b; } }, true);
document.addEventListener('pointerleave', () => PVM.el && pvSai()); document.addEventListener('keydown', () => { if (PVM.el) pvSai(); }, true); window.addEventListener('wheel', () => { if (document.querySelector('.prevcx')) pvSai(); }, { passive: true });
new MutationObserver(() => { if (PVM.el && !PVM.el.isConnected) pvSai(); }).observe(document.documentElement, { childList: true, subtree: true });
