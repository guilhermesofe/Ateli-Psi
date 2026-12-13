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
  const modo = p.carModo || 'panorama', n = p.slides.length, gem = p.caminho === 'gemini';
  const modos = Object.entries(CAR_MODOS).filter(([k]) => gem || k !== 'sequencia');
  const escolheu = !!p.carModo;
  const segModo = `<div class="seg" style="margin-bottom:6px">${modos.map(([k, v]) => `<button data-act="carModo" data-v="${k}" class="${escolheu && modo === k ? 'on' : ''}" title="${esc(v[1])}">${esc(v[0])}</button>`).join('')}</div><p class="peq mut" style="margin-bottom:10px">${escolheu ? esc(CAR_MODOS[modo][1]) : modos.map(([, v]) => `<b>${esc(v[0])}:</b> ${esc(v[1])}`).join('<br>') + '<br><span style="color:var(--ouro)">Escolha um tipo acima: depois aparecem as lâminas e os ajustes.</span>'}</p>`;
  const panq = () => { const pq = p.panQ || {}; return `<div class="linha panq" style="gap:10px;margin-bottom:10px;flex-wrap:wrap"><label style="margin:0">Aproximação</label><input type="range" min="0.3" max="4" step=".01" value="${pq.z || 1}" data-panq="z"><label style="margin:0">Horizontal</label><input type="range" min="0" max="1" step=".005" value="${pq.x ?? .5}" data-panq="x"><label style="margin:0">Vertical</label><input type="range" min="0" max="1" step=".005" value="${pq.y ?? .5}" data-panq="y"><button class="mini sec" data-panq-v="inteira">Imagem inteira</button><button class="mini sec" data-panq-v="encher">Preencher</button></div><p class="peq mut" style="margin:-4px 0 8px">Dica: arraste a imagem na prévia abaixo; a roda do mouse aproxima.</p>`; };
  const tira = `<div class="tira">${p.slides.map((s, i) => `<figure><canvas data-tira="${i}"></canvas><figcaption>${i + 1}</figcaption></figure>`).join('')}</div>`;
  const detQ = (s, i) => { const q = s.quadro || {}, det = q.modo !== 'inteira'; return modo === 'detalhes' && i > 0 ? `<div class="linha" style="margin-top:6px"><label style="margin:0">Enquadramento</label><select data-car-q="${i}" data-f="modo" style="width:auto"><option value="detalhe" ${det ? 'selected' : ''}>Detalhe</option><option value="inteira" ${!det ? 'selected' : ''}>Imagem inteira</option></select>
        ${det ? `<label style="margin:0">Aproximação</label><input type="range" min="1.2" max="4" step=".1" value="${q.z || 2}" data-car-q="${i}" data-f="z"><label style="margin:0">Horizontal</label><input type="range" min="0" max="1" step=".01" value="${q.x ?? DET_POS[i % DET_POS.length][0]}" data-car-q="${i}" data-f="x"><label style="margin:0">Vertical</label><input type="range" min="0" max="1" step=".01" value="${q.y ?? DET_POS[i % DET_POS.length][1]}" data-car-q="${i}" data-f="y">` : ''}</div>` : ''; };
  const cab = (i) => `<header><b>Lâmina ${i + 1}${i === 0 ? ' · capa' : ''}</b><span class="linha">${i > 0 ? `<button class="mini sec" data-act="carMove" data-i="${i}" data-d="-1" title="Subir">↑</button>` : ''}${i < n - 1 ? `<button class="mini sec" data-act="carMove" data-i="${i}" data-d="1" title="Descer">↓</button>` : ''}${n > 1 ? `<button class="mini sec" data-act="carTira" data-i="${i}" title="Remover esta lâmina">✕</button>` : ''}</span></header>`;
  const passo = (k, t) => `<div class="passo"><i>${k}</i><h2>${t}</h2></div>`;

  if (!gem) /* ---------- Produzir no programa: obra real do acervo, enquadramento; nada de prompt ---------- */
    return `<section class="pan">${passo('4.', 'Lâminas e enquadramento')}
    <p class="peq mut" style="margin-bottom:8px">A obra escolhida acima atravessa o carrossel. Escolha como ela se divide entre as lâminas e ajuste o enquadramento.</p>
    ${segModo}${!escolheu ? '' : `${modo === 'panorama' ? panq() : ''}${tira}
    ${p.slides.map((s, i) => `<div class="slide">${cab(i)}<label style="margin-top:0">Texto da lâmina</label><textarea rows="2" data-sl="${i}" data-f="texto">${esc(s.texto)}</textarea>${detQ(s, i)}
      <div class="linha" style="margin-top:6px"><button class="mini" data-act="carAdd" data-i="${i}">+ lâmina depois desta</button></div></div>`).join('')}`}
    <div class="linha" style="margin-top:12px"><button class="pri" data-act="irMont">Ir para a montagem</button></div></section>`;

  /* ---------- Produzir no Gemini: ① estilo (acima) · ② roteiro · ③ prompt pronto · ④ trazer a imagem · ⑤ enquadrar ---------- */
  const temImg = !!p.imgGem, seqM = modo === 'sequencia';
  const s2 = `<section class="pan">${passo('②', 'Roteiro: o que cada imagem deve mostrar')}
    ${segModo}
    ${seqM ? `<label>Visual da série <span class="peq mut">(fica igual em todas as imagens, para a sequência não se perder)</span></label><textarea rows="2" data-mundo>${esc(p.mundo || mundoPadrao(p))}</textarea>` : ''}
    ${p.slides.map((s, i) => `<div class="slide">${cab(i)}<label style="margin-top:0">Texto da lâmina <span class="peq mut">(o programa põe por cima da imagem; o Gemini não escreve)</span></label><textarea rows="2" data-sl="${i}" data-f="texto">${esc(s.texto)}</textarea>
      <label>O que aparece nesta parte da imagem <span class="peq mut">(opcional; em branco, a imagem interpreta o texto)</span></label><input data-sl="${i}" data-f="cena" value="${esc(s.cena || '')}" placeholder="Ex.: um raio rasgando o céu sobre o mar">
      <div class="linha" style="margin-top:6px"><button class="mini" data-act="carAdd" data-i="${i}">+ lâmina depois desta</button></div></div>`).join('')}
    <label style="margin-top:12px">Conceitos que a imagem deve evocar <span class="peq mut">(as frases que você inseriu com o botão "Gemini" entram aqui; edite à vontade)</span></label>
    <textarea id="edGem" rows="3" placeholder="Ex.: um baú fechado com luz saindo pelas frestas">${esc(p.conceitoGem || '')}</textarea></section>`;
  const s3 = `<section class="pan">${passo('③', 'Prompt pronto para o Gemini')}
    ${seqM ? `<p class="peq mut" style="margin-bottom:8px">${S.perfil.geminiKey ? 'Gere a capa primeiro; depois cada lâmina é gerada com a capa como referência.' : 'No Gemini, na MESMA conversa: envie o prompt da capa; depois cada prompt seguinte, pedindo para manter a imagem anterior como referência.'}</p>
      ${p.slides.map((s, i) => `<details ${i ? '' : 'open'}><summary>Prompt da lâmina ${i + 1}</summary><div class="prompt">${esc(promptSlide(p, i))}</div></details><div class="linha" style="margin:4px 0 10px">${S.perfil.geminiKey ? `<button class="mini pri" data-act="carSeq" data-i="${i}">${i === 0 ? 'Gerar a capa' : 'Gerar a partir da capa'}</button>` : ''}<button class="mini" data-act="copSl" data-i="${i}">Copiar prompt ${i + 1}</button></div>`).join('')}`
    : `<div class="prompt promptv">${esc(promptCarrossel(p))}</div>
      <div class="linha" style="margin-top:10px">${S.perfil.geminiKey ? '<button class="pri" data-act="carGerar">Gerar a imagem com Gemini</button>' : ''}${T ? '<button data-act="envSerie">Enviar ao Gemini</button>' : ''}<button class="pri" data-act="copSerie">Copiar prompt</button><button data-act="gemini">Abrir Gemini ↗</button></div>`}
    <details style="margin-top:10px"><summary>Prompts extras (Story e capa de Reels)</summary><div class="linha" style="margin-top:8px"><button data-act="copStory">Copiar prompt do Story</button><button data-act="copReels">Copiar prompt da capa de Reels</button></div></details></section>`;
  const s4 = `<section class="pan">${passo('④', 'Trazer a imagem gerada')}
    <p class="peq mut" style="margin-bottom:8px">${seqM ? 'Traga cada imagem para a sua lâmina.' : 'Baixe a imagem no Gemini e escolha o arquivo aqui.'}</p>
    <div class="linha">${seqM ? p.slides.map((s, i) => `<label class="btn mini ${p.imgGemS?.[i] ? 'pri' : ''}">${p.imgGemS?.[i] ? '✓ ' : ''}Lâmina ${i + 1}<input type="file" accept="image/*" data-arqgem="${i}" hidden></label>`).join('') : `<label class="btn ${temImg ? '' : 'pri'}">${temImg ? '✓ Imagem trazida · trocar' : 'Escolher a imagem gerada'}<input type="file" accept="image/*" data-arqgem="0" hidden></label>`}</div></section>`;
  const s5 = !seqM && temImg ? `<section class="pan">${passo('⑤', 'Enquadrar nas lâminas')}${modo === 'panorama' ? panq() : ''}${tira}
    ${modo === 'detalhes' ? p.slides.map((s, i) => detQ(s, i) ? `<div class="slide"><header><b>Lâmina ${i + 1}</b></header>${detQ(s, i)}</div>` : '').join('') : ''}
    <div class="linha" style="margin-top:12px"><button class="pri" data-act="irMont">Ir para a montagem</button></div></section>`
    : seqM ? `<div class="linha" style="margin:10px 0"><button class="pri" data-act="irMont">Ir para a montagem</button></div>` : '';
  return s2 + s3 + s4 + s5;
}
/* ④ trazer a imagem do Gemini */
document.addEventListener('change', async e => {
  const t = e.target; if (t.dataset?.arqgem === undefined || !t.files?.[0]) return; const p = P(), i = +t.dataset.arqgem;
  await setImg(`img:${p.id}:${i}`, t.files[0]);
  if ((p.carModo || 'panorama') === 'sequencia') { p.imgGemS = { ...(p.imgGemS || {}), [i]: true }; } else p.imgGem = true;
  save(); toast(i || (p.carModo === 'sequencia') ? `Imagem da lâmina ${i + 1} trazida` : 'Imagem trazida: agora ajuste o enquadramento'); render();
});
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
    try { const bl = i === 0 ? await geminiImagem(promptSequencia(p, 0), '4:5') : await geminiComCapa(p, i); await setImg(`img:${p.id}:${i}`, bl); p.imgGemS = { ...(p.imgGemS || {}), [i]: true }; toast(`Lâmina ${i + 1} gerada`); }
    catch (er) { toast('Gemini: ' + er.message); }
  }
  if (a === 'carGerar') {
    b.disabled = true; b.textContent = 'Gerando a imagem…';
    try { const bl = await geminiImagem(promptCarrossel(p), (p.carModo || 'panorama') === 'panorama' ? RATIO_CAR(p.slides.length) : '4:5'); await setImg(`img:${p.id}:0`, bl); p.imgGem = true; toast('Imagem do carrossel gerada'); }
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

/* arrastar em qualquer lâmina do panorama (na faixa da Arte, na faixa da Montagem ou na lâmina grande da Montagem)
   move a mesma janela sobre a obra: todas as lâminas mudam juntas e a continuidade se mantém; Ctrl + roda do mouse aproxima/afasta */
const panAtivo = p => p && p.formato !== 'unico' && unica(p) && !seq(p) && (p.carModo || 'panorama') === 'panorama';
const naPanL = x => !x?.fonte && (x?.obraI ?? '') === '';
const panAlvo = e => { const c = e.target.closest?.('.tira canvas[data-tira], #cv'); if (!c) return null; const p = P(); if (!panAtivo(p)) return null;
  const i = c.id === 'cv' ? mSlot : +c.dataset.tira; return typeof i === 'number' && naPanL(p.slides[i]) ? c : null; };
const panObra = async p => (await getImg(`img:${p.id}:0`)) || (await getImg(`img:${p.id}:obra`));
const panRedesenhaTudo = async () => { const p = P(); await panRedesenha(); const cv = $('#cv'); if (cv && view === 'montagem') await desenhar(cv, p, mSlot, .5, true); };
let panDrag = null;
document.addEventListener('pointerdown', async e => {
  const c = panAlvo(e); if (!c || e.button !== 0) return; const p = P();
  e.preventDefault(); const m = await panObra(p); if (!m) return;
  const n = Math.max(1, p.slides.filter(naPanL).length), ar = 1080 / 1350, pq = p.panQ || {}, Rw = Math.min(m.width, m.height * ar * n) / (pq.z || 1);
  panDrag = { x0: e.clientX, y0: e.clientY, px: pq.x ?? .5, py: pq.y ?? .5, mov: false, fx: Rw / m.width / (c.clientWidth * n), fy: (Rw / (ar * n)) / m.height / c.clientHeight };
}, true);
document.addEventListener('pointermove', e => {
  if (!panDrag) return; const p = P(), dx = e.clientX - panDrag.x0, dy = e.clientY - panDrag.y0;
  if (!panDrag.mov && Math.hypot(dx, dy) < 4) return; panDrag.mov = true; document.body.style.cursor = 'grabbing';
  p.panQ = { ...(p.panQ || {}), x: Math.max(0, Math.min(1, panDrag.px - dx * panDrag.fx)), y: Math.max(0, Math.min(1, panDrag.py - dy * panDrag.fy)) };
  clearTimeout(window._panT); window._panT = setTimeout(panRedesenhaTudo, 16);
});
document.addEventListener('pointerup', () => {
  if (!panDrag) return; const mov = panDrag.mov; panDrag = null; document.body.style.cursor = ''; if (!mov) return; save();
  const pq = P().panQ || {}; $$('[data-panq]').forEach(i => { i.value = pq[i.dataset.panq] ?? (i.dataset.panq === 'z' ? 1 : .5); });
  const bloq = ev => { ev.stopPropagation(); ev.preventDefault(); }; window.addEventListener('click', bloq, { capture: true, once: true }); setTimeout(() => window.removeEventListener('click', bloq, true), 60);
});
document.addEventListener('wheel', e => {
  if (!e.ctrlKey) return; /* só Ctrl + rodinha dá zoom; a rodinha sozinha rola a tela */
  const c = panAlvo(e); if (!c) return; const p = P(); e.preventDefault(); e.stopPropagation();
  const z = Math.max(.3, Math.min(4, (p.panQ?.z || 1) * (e.deltaY < 0 ? 1.06 : 1 / 1.06))); p.panQ = { ...(p.panQ || {}), z }; save();
  const i = $('[data-panq="z"]'); if (i) i.value = z; clearTimeout(window._panT); window._panT = setTimeout(panRedesenhaTudo, 30);
}, { passive: false, capture: true });

/* no panorama, a faixa de lâminas fica emendada (uma ao lado da outra, sem vão), como a imagem vai aparecer ao deslizar */
{ const _r = render; render = function (...a) { const r = _r.apply(this, a); Promise.resolve(r).then(() => setTimeout(() => { const p = P(), on = panAtivo(p);
  document.querySelectorAll('.tira').forEach(t => { t.classList.toggle('pan', !!on); t.querySelectorAll('figure').forEach((f, i) => f.classList.toggle('forapan', !!on && !naPanL(p.slides[i]))); }); }, 0)); return r; }; }
