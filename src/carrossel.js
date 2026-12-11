/* Ateliê Psi · carrossel de imagem única
   O Arthur dita a lógica de cada lâmina (o texto dele, na ordem dele).
   Uma só imagem atravessa o carrossel: em PANORAMA (cada lâmina é um trecho de uma imagem larga, a história continua ao deslizar)
   ou em CAPA E DETALHES (a capa inteira e depois aproximações da mesma imagem). Assim nada perde o contexto. */

const CAR_MODOS = { panorama: ['Panorama contínuo', 'Uma imagem larga; cada lâmina é o trecho seguinte. Ao deslizar, a cena continua e conta a história.'], detalhes: ['Capa e detalhes', 'A capa mostra a imagem inteira; as outras lâminas aproximam partes dela.'], sequencia: ['Capa e sequência', 'Primeiro a capa; cada lâmina seguinte é uma imagem nova feita a partir da capa: mesmo estilo, paleta, personagens e cenário, mostrando o próximo momento da história.'] };

/* um único prompt, escrito a partir das lâminas dele */
function promptCarrossel(p) {
  const n = p.slides.length, modo = p.carModo || 'panorama', B = MOVS[p.base], Tq = MOVS[p.toque];
  const ob = p.obras.map(j => OBRAS[j]).filter(Boolean)[0], ext = p.obrasExt?.[0];
  const L = typeof leituraTexto === 'function' ? leituraTexto(p) : { simbT: {} };
  const simbs = Object.entries(L.simbT).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => SIMB[k]).filter(Boolean);
  const partes = p.slides.map((s, i) => {
    const sy = SIMB[s.simb];
    const o = s.cena?.trim() ? s.cena.trim() : `a visual moment that expresses: "${s.texto.replace(/\s+/g, ' ').slice(0, 160)}"`;
    return modo === 'panorama' ? `- Section ${i + 1} of ${n} (from left to right): ${o}${sy ? '; with ' + sy[4] : ''}.` : `- ${i === 0 ? 'The whole image (cover)' : 'A detail that can be cropped from the image'}: ${o}${sy ? '; with ' + sy[4] : ''}.`;
  });
  return [
    `${B.en}${p.toque && p.toque !== p.base ? `, with subtle touches of ${Tq.t}` : ''}.`,
    modo === 'panorama'
      ? `ONE single continuous panoramic painting that will be cut into ${n} equal vertical slices for an Instagram carousel. When the viewer swipes, the scene must continue seamlessly from one slice to the next and tell a story in sequence. No borders, gutters or repeated elements between sections; the horizon, light and brushwork flow continuously across the whole width.`
      : `ONE single painting, rich in meaningful details, that will be used whole as the cover of an Instagram carousel and then cropped into ${n - 1} close-up details (one per slide). Place each detail in a distinct area of the canvas, clearly readable when cropped.`,
    `The story, in order:\n${partes.join('\n')}`,
    simbs.length ? `Key symbols to weave in: ${simbs.map(s => s[4]).join('; ')}.` : '',
    `Mood: ${p.temas.slice(0, 2).map(k => MOOD[k]).filter(Boolean).join('; ')}.`,
    ob ? `Compositional homage to "${ob[5]}" by ${ob[1]} (${ob[2]}): reinterpret its spirit freely, do not copy it.` : ext ? `Compositional homage to "${ext.titulo}" by ${ext.artista}: reinterpret its spirit freely, do not copy it.` : '',
    `Palette: ${p.pal.join(', ')}.`,
    S.perfil.ancora,
    p.serie ? `It belongs to the ongoing series "${p.serie}": keep it consistent with the series.` : '',
    `Keep calm, uncluttered areas where short lines of text will be overlaid on each ${modo === 'panorama' ? 'section' : 'crop'}.`,
    modo === 'panorama' ? `Very wide horizontal format, aspect ratio ${RATIO_CAR(n)}.` : 'Vertical format, aspect ratio 4:5.',
    'Absolutely no text, letters, words, numbers, signatures, watermarks or frames in the image.'
  ].filter(Boolean).join('\n');
}
/* sequência: cada lâmina é gerada a partir da capa (imagem anexada) */
/* sequência lógica: um "mundo" fixo (editável) + o roteiro inteiro + onde estamos nele.
   Cada imagem nova recebe a capa E a imagem anterior, e só muda o que este momento exige. */
function mundoPadrao(p) {
  const ob = p.obras.map(j => OBRAS[j]).filter(Boolean)[0];
  return [`Painting style: ${MOVS[p.base].en}`, ob ? `visual world inspired by "${ob[5]}" by ${ob[1]}` : '', `palette: ${p.pal.join(', ')}`, 'same main figure(s), same setting, same light direction and time of day unless the story says otherwise'].filter(Boolean).join('; ');
}
function promptSequencia(p, i) {
  const n = p.slides.length, mundo = (p.mundo || '').trim() || mundoPadrao(p);
  const momento = (s, k) => `${k + 1}. ${s.cena?.trim() || s.texto.replace(/\s+/g, ' ').slice(0, 140)}`;
  const roteiro = p.slides.map((s, k) => (k === i ? '>> ' : '   ') + momento(s, k)).join('\n');
  const regras = ['RULES FOR A LOGICAL SEQUENCE:', '- This is ONE story told in ' + n + ' consecutive frames; the viewer must never feel lost.',
    '- Keep FIXED in every frame: ' + mundo + '.', '- Change ONLY what this moment requires (gesture, distance, a detail, the light advancing); everything else stays recognisably the same place and the same character(s).',
    '- Each frame must follow from the previous one and lead to the next, as cause and consequence.', '- Do not introduce new characters, places or symbols that are not in the script.'];
  if (i === 0) return [`The COVER (frame 1 of ${n}) of an Instagram carousel that tells a story in ${n} images. Establish clearly the world that the next frames will continue.`, ...regras, 'THE SCRIPT (in order; >> marks this frame):', roteiro, S.perfil.ancora, 'Vertical format, aspect ratio 4:5.', 'Absolutely no text, letters, words, numbers, signatures, watermarks or frames in the image.'].filter(Boolean).join('\n');
  const sy = SIMB[p.slides[i].simb];
  return [`Attached: the COVER (first image) and the PREVIOUS frame. Create frame ${i + 1} of ${n} of the same carousel, as the next frame of the same story: exactly the same painting style, palette, lighting, brushwork, characters and setting.`,
    ...regras, 'THE SCRIPT (in order; >> marks this frame):', roteiro,
    `Previous frame showed: "${(p.slides[i - 1].cena?.trim() || p.slides[i - 1].texto).replace(/\s+/g, ' ').slice(0, 140)}".`,
    `This frame shows: ${p.slides[i].cena?.trim() || `a visual moment that expresses: "${p.slides[i].texto.replace(/\s+/g, ' ').slice(0, 160)}"`}${sy ? '; with ' + sy[4] : ''}.`,
    i === n - 1 ? 'This is the LAST frame: it must close the story, echoing the cover.' : '',
    'Keep a calm, uncluttered area for a short line of overlaid text.', 'Vertical format, aspect ratio 4:5.', 'Absolutely no text, letters, words, numbers, signatures, watermarks or frames in the image.'].filter(Boolean).join('\n');
}
async function geminiComCapa(p, i) {
  const capa = await getImg(`img:${p.id}:0`); if (!capa) throw new Error('gere ou escolha primeiro a capa (lâmina 1)');
  const c = trEscala(capa, 1400), b64 = (c.toDataURL ? c : (() => { const x = document.createElement('canvas'); x.width = c.width; x.height = c.height; x.getContext('2d').drawImage(c, 0, 0); return x; })()).toDataURL('image/jpeg', .9).split(',')[1];
  const ant = i > 1 ? await getImg(`img:${p.id}:${i - 1}`) : null;
  const b64Ant = ant ? (() => { const c2 = trEscala(ant, 1000), x = document.createElement('canvas'); x.width = c2.width; x.height = c2.height; x.getContext('2d').drawImage(c2, 0, 0); return x.toDataURL('image/jpeg', .85).split(',')[1]; })() : null;
  const ps = await gemini(S.perfil.modeloImg, { contents: [{ parts: [{ text: promptSequencia(p, i) }, { inline_data: { mime_type: 'image/jpeg', data: b64 } }, ...(b64Ant ? [{ inline_data: { mime_type: 'image/jpeg', data: b64Ant } }] : [])] }], generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: '4:5' } } });
  const im = ps.find(x => x.inlineData || x.inline_data); if (!im) throw new Error('o modelo não devolveu imagem'); const d = im.inlineData || im.inline_data;
  return b64blob(d.data, d.mimeType || d.mime_type || 'image/png');
}
/* carrossel usa sempre o prompt único; post único continua como antes */
const _promptSlide0 = promptSlide;
promptSlide = (p, i) => seq(p) ? promptSequencia(p, i) : unica(p) ? promptCarrossel(p) : _promptSlide0(p, i);
const _promptSerie0 = promptSerie;
promptSerie = p => seq(p) ? promptSequencia(p, 0) : unica(p) ? promptCarrossel(p) : _promptSerie0(p);

function roteiroCarrossel(p) {
  const modo = p.carModo || 'panorama', n = p.slides.length;
  return `<section class="pan"><div class="passo"><i>4.</i><h2>Lâminas e imagem do carrossel</h2></div>
    <p class="peq mut" style="margin-bottom:8px">Você dita cada lâmina, na ordem da história. Uma única imagem atravessa todo o carrossel, para que nada perca o contexto.</p>
    <div class="seg" style="margin-bottom:6px">${Object.entries(CAR_MODOS).map(([k, v]) => `<button data-act="carModo" data-v="${k}" class="${modo === k ? 'on' : ''}" title="${esc(v[1])}">${esc(v[0])}</button>`).join('')}</div>
    <p class="peq mut" style="margin-bottom:10px">${esc(CAR_MODOS[modo][1])}</p>
    ${modo === 'panorama' ? (() => { const pq = p.panQ || {}; return `<div class="linha panq" style="gap:10px;margin-bottom:10px;flex-wrap:wrap"><label style="margin:0">Aproximação</label><input type="range" min="0.3" max="4" step=".01" value="${pq.z || 1}" data-panq="z"><label style="margin:0">Horizontal</label><input type="range" min="0" max="1" step=".005" value="${pq.x ?? .5}" data-panq="x"><label style="margin:0">Vertical</label><input type="range" min="0" max="1" step=".005" value="${pq.y ?? .5}" data-panq="y"><button class="mini sec" data-panq-v="inteira">Imagem inteira</button><button class="mini sec" data-panq-v="encher">Preencher</button></div>`; })() : ''}
    ${modo === 'sequencia' ? `<label>Visual da série <span class="peq mut">(fica igual em todas as imagens, para a sequência não se perder; edite à vontade)</span></label><textarea rows="2" data-mundo>${esc(p.mundo || mundoPadrao(p))}</textarea>` : ''}
    <div class="tira">${p.slides.map((s, i) => `<figure><canvas data-tira="${i}"></canvas><figcaption>${i + 1}</figcaption></figure>`).join('')}</div>
    ${p.slides.map((s, i) => { const q = s.quadro || {}, det = modo === 'detalhes' && i > 0 && q.modo !== 'inteira';
      return `<div class="slide"><header><b>Lâmina ${i + 1}${i === 0 ? ' · capa' : ''}</b><span class="linha">${i > 0 ? `<button class="mini sec" data-act="carMove" data-i="${i}" data-d="-1" title="Subir">↑</button>` : ''}${i < n - 1 ? `<button class="mini sec" data-act="carMove" data-i="${i}" data-d="1" title="Descer">↓</button>` : ''}${n > 1 ? `<button class="mini sec" data-act="carTira" data-i="${i}" title="Remover esta lâmina">✕</button>` : ''}</span></header>
      <label style="margin-top:0">Texto da lâmina</label><textarea rows="2" data-sl="${i}" data-f="texto">${esc(s.texto)}</textarea>
      <label>O que aparece nesta parte da imagem <span class="peq mut">(opcional; em branco, a imagem interpreta o texto)</span></label><input data-sl="${i}" data-f="cena" value="${esc(s.cena || '')}" placeholder="Ex.: um raio rasgando o céu sobre o mar">
      ${modo === 'detalhes' && i > 0 ? `<div class="linha" style="margin-top:6px"><label style="margin:0">Enquadramento</label><select data-car-q="${i}" data-f="modo" style="width:auto"><option value="detalhe" ${q.modo !== 'inteira' ? 'selected' : ''}>Detalhe</option><option value="inteira" ${q.modo === 'inteira' ? 'selected' : ''}>Imagem inteira</option></select>
        ${det ? `<label style="margin:0">Aproximação</label><input type="range" min="1.2" max="4" step=".1" value="${q.z || 2}" data-car-q="${i}" data-f="z"><label style="margin:0">Horizontal</label><input type="range" min="0" max="1" step=".01" value="${q.x ?? DET_POS[i % DET_POS.length][0]}" data-car-q="${i}" data-f="x"><label style="margin:0">Vertical</label><input type="range" min="0" max="1" step=".01" value="${q.y ?? DET_POS[i % DET_POS.length][1]}" data-car-q="${i}" data-f="y">` : ''}</div>` : ''}
      <div class="linha" style="margin-top:6px">${modo === 'sequencia' ? `${S.perfil.geminiKey ? `<button class="mini pri" data-act="carSeq" data-i="${i}">${i === 0 ? 'Gerar a capa' : 'Gerar a partir da capa'}</button>` : ''}<button class="mini" data-act="copSl" data-i="${i}">Copiar prompt ${i + 1}</button>` : ''}<button class="mini" data-act="carAdd" data-i="${i}">+ lâmina depois desta</button></div></div>`; }).join('')}
    ${modo === 'sequencia' ? `<p class="peq mut" style="margin-top:12px">${S.perfil.geminiKey ? 'Gere a capa primeiro; depois cada lâmina é gerada com a capa anexada como referência.' : 'No Gemini, na MESMA conversa: envie o prompt da capa; depois cada prompt seguinte, pedindo para manter a imagem anterior como referência.'}</p><div class="linha"><button class="pri" data-act="irMont">Ir para a montagem</button></div>` : `<label style="margin-top:12px">Prompt da imagem única</label>`}${modo === 'sequencia' ? '' : `<details><summary>Ver prompt</summary><div class="prompt">${esc(promptCarrossel(p))}</div></details>
    <div class="linha" style="margin-top:10px">${S.perfil.geminiKey ? '<button class="pri" data-act="carGerar">Gerar a imagem com Gemini</button>' : ''}${T ? '<button data-act="envSerie">Enviar ao Gemini</button>' : ''}<button data-act="copSerie">Copiar prompt</button><button data-act="gemini">Abrir Gemini</button><button class="pri" data-act="irMont">Ir para a montagem</button></div>`}
    <div class="linha" style="margin-top:8px"><button data-act="copStory">Copiar prompt do Story</button><button data-act="copReels">Copiar prompt da capa de Reels</button></div></section>`;
}
const _atelieCar = V.atelie;
V.atelie = () => {
  const h = _atelieCar(), p = P(); if (!p?.texto || !unica(p)) return h;
  const a = h.indexOf('<section class="pan"><div class="passo"><i>4.</i>'); if (a < 0) return h;
  const b = h.indexOf('</section>', a) + 10;
  return h.slice(0, a) + roteiroCarrossel(p) + h.slice(b);
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act^="car"]'); if (!b) return; const p = P(); if (!p) return; const a = b.dataset.act, i = +b.dataset.i;
  if (a === 'carModo') p.carModo = b.dataset.v;
  if (a === 'carAdd') p.slides.splice(i + 1, 0, { tipo: 'Lâmina', texto: '', cena: '', simb: '', layout: LAY(i % 2 ? 'base' : 'topo', 54) });
  if (a === 'carTira') p.slides.splice(i, 1);
  if (a === 'carMove') { const j = i + +b.dataset.d; [p.slides[i], p.slides[j]] = [p.slides[j], p.slides[i]]; }
  if (a === 'carSeq') {
    b.disabled = true; b.textContent = 'Gerando…';
    try { const bl = i === 0 ? await geminiImagem(promptSequencia(p, 0), '4:5') : await geminiComCapa(p, i); await setImg(`img:${p.id}:${i}`, bl); toast(`Lâmina ${i + 1} gerada`); }
    catch (er) { toast('Gemini: ' + er.message); }
  }
  if (a === 'carGerar') {
    b.disabled = true; b.textContent = 'Gerando a imagem…';
    try { const bl = await geminiImagem(promptCarrossel(p), (p.carModo || 'panorama') === 'panorama' ? RATIO_CAR(p.slides.length) : '4:5'); await setImg(`img:${p.id}:0`, bl); toast('Imagem do carrossel gerada'); }
    catch (er) { toast('Gemini: ' + er.message); }
  }
  p.slides.forEach((s, k) => s.tipo = 'Lâmina ' + (k + 1)); save(); render();
});
document.addEventListener('input', async e => {
  const t = e.target.closest('[data-car-q]'); if (!t) return; const p = P(), s = p.slides[+t.dataset.carQ]; s.quadro ||= {};
  s.quadro[t.dataset.f] = t.type === 'range' ? +t.value : t.value; save();
  if (t.dataset.f === 'modo') return render();
  const c = document.querySelector(`canvas[data-tira="${t.dataset.carQ}"]`); if (c) desenhar(c, p, +t.dataset.carQ, .32);
});

document.addEventListener('input', e => { if (e.target.matches?.('[data-mundo]')) { P().mundo = e.target.value; save(); } });

/* enquadramento do panorama: a mesma janela atravessa todas as lâminas, então a continuidade se mantém */
const panRedesenha = async () => { const p = P(); for (const c of $$('canvas[data-tira]')) await desenhar(c, p, +c.dataset.tira, .32); };
document.addEventListener('input', e => { const k = e.target.dataset?.panq; if (!k) return; const p = P(); p.panQ = { ...(p.panQ || {}), [k]: +e.target.value }; save(); clearTimeout(window._panT); window._panT = setTimeout(panRedesenha, 60); });
document.addEventListener('click', async e => { const b = e.target.closest('[data-panq-v]'); if (!b) return; const p = P(), m = await getImg(`img:${p.id}:0`); if (!m) return toast('Aplique primeiro a imagem do carrossel');
  const n = p.slides.length, ar = 1080 / 1350, R0 = Math.min(m.width, m.height * ar * n);
  p.panQ = b.dataset.panqV === 'inteira' ? { z: R0 / Math.max(m.width, m.height * ar * n), x: .5, y: .5 } : { z: 1, x: .5, y: .5 }; save(); render(); });

/* arrastar na própria prévia das lâminas move o panorama inteiro; a roda do mouse aproxima/afasta */
const panAtivo = p => p && p.formato !== 'unico' && unica(p) && !seq(p) && (p.carModo || 'panorama') === 'panorama';
let panDrag = null;
document.addEventListener('pointerdown', async e => {
  const c = e.target.closest?.('.tira canvas[data-tira]'); const p = P(); if (!c || !panAtivo(p)) return;
  e.preventDefault(); const m = await getImg(`img:${p.id}:0`); if (!m) return;
  const n = p.slides.length, ar = 1080 / 1350, pq = p.panQ || {}, Rw = Math.min(m.width, m.height * ar * n) / (pq.z || 1);
  panDrag = { x0: e.clientX, y0: e.clientY, px: pq.x ?? .5, py: pq.y ?? .5, fx: Rw / m.width / (c.clientWidth * n), fy: (Rw / (ar * n)) / m.height / c.clientHeight };
  document.body.style.cursor = 'grabbing';
});
document.addEventListener('pointermove', e => {
  if (!panDrag) return; const p = P();
  p.panQ = { ...(p.panQ || {}), x: Math.max(0, Math.min(1, panDrag.px - (e.clientX - panDrag.x0) * panDrag.fx)), y: Math.max(0, Math.min(1, panDrag.py - (e.clientY - panDrag.y0) * panDrag.fy)) };
  clearTimeout(window._panT); window._panT = setTimeout(panRedesenha, 16);
});
document.addEventListener('pointerup', () => {
  if (!panDrag) return; panDrag = null; document.body.style.cursor = ''; save();
  const pq = P().panQ || {}; $$('[data-panq]').forEach(i => { i.value = pq[i.dataset.panq] ?? (i.dataset.panq === 'z' ? 1 : .5); });
});
document.addEventListener('wheel', e => {
  const c = e.target.closest?.('.tira canvas[data-tira]'); const p = P(); if (!c || !panAtivo(p)) return; e.preventDefault(); e.stopPropagation();
  const z = Math.max(.3, Math.min(4, (p.panQ?.z || 1) * (e.deltaY < 0 ? 1.06 : 1 / 1.06))); p.panQ = { ...(p.panQ || {}), z }; save();
  const i = $('[data-panq="z"]'); if (i) i.value = z; clearTimeout(window._panT); window._panT = setTimeout(panRedesenha, 30);
}, { passive: false, capture: true });
