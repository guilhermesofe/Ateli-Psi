/* Ateliê Psi · cada parte da lâmina pode ser cor, a obra ou outra obra
   Em qualquer modelo, a parte escolhida no editor (fundo, faixa, cartão, a área da obra) pode virar:
   uma cor sólida, a obra do post (se houver), uma obra do acervo ou uma imagem do computador
   (foto, ilustração, elemento): o post pode não ter obra de arte nenhuma. Ela continua uma camada só,
   no mesmo lugar e no mesmo tamanho: o resto da arte não se mexe. */
const REG_NOMES = /^(Fundo|Faixa|Cartão|Obra|Moldura|Plaqueta)\b/;
const ehRegiao = c => !!c && ((c.t === 'forma' && (c.forma || 'retangulo') === 'retangulo') || (c.t === 'img' && REG_NOMES.test(c.nome || '')));
async function tamRegiao(c) {
  if (c.t === 'forma') return { w: Math.round(c.w * (c.s || 1)), h: Math.round(c.h * (c.s || 1)) };
  const im = await imgDe(c); return { w: Math.round(im.width * (c.s || 1)), h: Math.round(im.height * (c.s || 1)) };
}
async function preencheRegiao(i, modo, arg) {
  const c = ED?.doc.camadas[i]; if (!c) return; const { w, h } = await tamRegiao(c);
  const base = { id: c.id, nome: c.nome, x: c.x, y: c.y, rot: c.rot || 0, vis: c.vis !== false, aj: {}, s: 1 };
  if (modo === 'cor') { const pal = (typeof CORES_OBRA !== 'undefined' && CORES_OBRA[ED.post.id]) || [];
    ED.doc.camadas[i] = { ...base, t: 'forma', forma: 'retangulo', cor: arg || (c.t === 'forma' ? c.cor : pal[0] || '#efe6dc'), w, h }; }
  else { const img = modo === 'obra' ? await getImg(`img:${ED.post.id}:0`) : arg; if (!img) return toast('Este post ainda não tem obra escolhida');
    ED.doc.camadas[i] = { ...base, t: 'img', src: cobre(img, w, h), ...(modo === 'outra' && ED._credPre ? { daObra: true, credito: ED._credPre } : {}) }; }
  ED.cache?.delete?.(c.id); ED.sel = i; edHist(); painelEd(); desenhaEd();
}
const _painelEdReg = painelEd;
const _abrirEdReg = abrirEditor;
abrirEditor = async function (post, ...r) { const x = await _abrirEdReg.call(this, post, ...r); if (ED) { try { ED._temObra = !!(await getImg(`img:${post.id}:0`)); } catch (e) { ED._temObra = false; } painelEd(); } return x; };
painelEd = function (...a) {
  const r = _painelEdReg.apply(this, a); const el = document.getElementById('edPainel'), c = ED?.doc.camadas[ED.sel];
  if (!el || !ED) return r;
  if (ED.preencher != null && ED.aba === 'obra') {
    /* as obras escolhidas para o post vêm primeiro */
    const box = el.querySelector('.edobras'), ja = new Set([...(box?.querySelectorAll('[data-k]') || [])].map(x => x.dataset.k));
    const minhas = (ED.post.ampRefs || []).map(i => AMP[i]).filter(o => o?.q && !ja.has('a' + o.q));
    if (box && minhas.length) box.insertAdjacentHTML('afterbegin', minhas.map(o => `<button data-ed="addObra" data-k="a${esc(o.q)}" title="${esc(o.t + ' — ' + o.artista)}"><img src="miniaturas/${esc(o.q)}.webp" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'semimg',textContent:'▣'}))"><b>${esc(o.t.slice(0, 40))}</b><span>${esc(o.artista)} · no post</span></button>`).join(''));
    if (box && ED._temObra) box.insertAdjacentHTML('afterbegin', `<button data-ed="regObra" title="A imagem principal deste post"><span class="semimg">★</span><b>A obra principal do post</b><span>já escolhida</span></button>`);
    el.insertAdjacentHTML('afterbegin', `<p class="edsub" style="color:var(--ouro)">Escolha a obra para preencher <b>${esc(ED.doc.camadas[ED.preencher]?.nome || 'a parte')}</b>. <button class="mini sec" data-ed="regCancela">Cancelar</button></p>`); }
  else if (ED.aba === 'mover' && ehRegiao(c) && !el.querySelector('.edreg')) {
    const bloco = `<div class="edreg" style="margin:6px 0 10px"><span class="rot">Preencher ${esc((c.nome || 'esta parte').toLowerCase())} com</span><div class="edlinha" style="flex-wrap:wrap">
      <button data-ed="regCor">■ Cor sólida</button><button data-ed="regOutra">🖼 Obra…</button><button data-ed="regArq">Imagem do computador…</button></div></div>`;
    const topo = el.querySelector('.edcamtopo'); topo ? topo.insertAdjacentHTML('afterend', bloco) : el.insertAdjacentHTML('afterbegin', bloco);
  }
  return r;
};
document.addEventListener('click', async e => {
  if (!ED) return; const b = e.target.closest('[data-ed]'); if (!b) return; const a = b.dataset.ed;
  if (a === 'regCor') { e.stopImmediatePropagation(); return preencheRegiao(ED.sel, 'cor'); }
  if (a === 'regObra') { e.stopImmediatePropagation(); const i = ED.preencher ?? ED.sel; ED.preencher = null; ED.aba = 'mover'; document.querySelectorAll('.edbarra [data-k]').forEach(x => x.classList.toggle('on', x.dataset.k === 'mover')); return preencheRegiao(i, 'obra'); }
  if (a === 'regOutra') { e.stopImmediatePropagation(); ED.preencher = ED.sel; ED.aba = 'obra'; document.querySelectorAll('.edbarra [data-k]').forEach(x => x.classList.toggle('on', x.dataset.k === 'obra')); return painelEd(); }
  if (a === 'regArq') { e.stopImmediatePropagation(); const i = ED.sel, inp = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*' });
    inp.onchange = async () => { const f = inp.files[0]; if (!f) return; const im = new Image(); im.src = await lerArquivo(f); await im.decode(); await preencheRegiao(i, 'outra', im); toast('Parte preenchida com ' + f.name); }; inp.click(); return; }
  if (a === 'regCancela') { e.stopImmediatePropagation(); ED.preencher = null; ED.aba = 'mover'; return painelEd(); }
  if (a === 'addObra' && ED.preencher != null) {
    e.stopImmediatePropagation(); const ref = b.dataset.k, inf = infoObra(ref), i = ED.preencher;
    if (!inf.livre) return toast(`${inf.artista}: obra ainda protegida por direito autoral. Use como inspiração, não no post.`);
    toast('Baixando a obra…');
    try { const bl = await blobObra(ref), im = new Image(); im.src = await lerArquivo(bl); await im.decode(); ED._credPre = `${inf.nome} — ${inf.artista}`; ED.preencher = null; ED.aba = 'mover'; await preencheRegiao(i, 'outra', im); toast('Parte preenchida com ' + inf.nome); }
    catch (er) { toast('Não consegui baixar a obra (verifique a internet)'); } finally { ED._credPre = null; }
  }
}, true);

/* no passo Arte: uma linha "Fundo:" (cores, conta-gotas, obra ou imagem) e "Outras partes:" (área da obra, faixa, cartão).
   Obra ou imagem abrem o editor já naquela parte, na lista de obras (as do post primeiro) ou no seletor de arquivo. */
const _painelCasaReg = painelCasa;
painelCasa = function (p) {
  let h = _painelCasaReg(p); const m = casaModelo(p, mSlot) ?? '';
  const fundo = m === 'faixa' ? 'Fundo (faixa)' : 'Fundo';
  const extra = `<button class="mini sec" data-preparte="${fundo}" data-modo="obra" title="Pôr uma obra no fundo (as do post aparecem primeiro)">🖼 Obra…</button><button class="mini sec" data-preparte="${fundo}" data-modo="arq" title="Pôr uma imagem sua no fundo">Imagem…</button>`;
  h = h.replace('<span class="peq mut">Cor:</span>', '<span class="peq mut">Fundo:</span>');
  const k = h.indexOf('<span class="peq mut">Fundo:</span>'); if (k >= 0) { const f = h.indexOf('</div>', k); h = h.slice(0, f) + extra + h.slice(f); }
  const outras = [...(m === 'cor' || m === 'citacao' || m === 'datilo' ? [] : [['Obra', 'Área da obra']]), ...(m === 'faixa' ? [] : []), ...(m === 'cartao' ? [['Cartão', 'Cartão']] : []), ...(m === 'citacao' ? [['Faixa', 'Faixa']] : [])];
  if (outras.length) h = h.replace('<div class="linha" style="margin-top:4px">', `<div class="linha" style="margin-top:8px;flex-wrap:wrap;gap:6px"><span class="peq mut" title="Cada parte pode ser cor sólida, uma obra ou uma imagem sua">Outras partes:</span>${outras.map(([k2, n]) => `<button class="mini sec" data-preparte="${esc(k2)}">${esc(n)}…</button>`).join('')}</div>` + '<div class="linha" style="margin-top:4px">');
  return h;
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-preparte]'); if (!b) return; e.stopImmediatePropagation(); const p = P(); if (!p) return;
  await abrirEditor(p, typeof mSlot === 'number' || mSlot === 'story' || mSlot === 'reels' ? mSlot : 0); if (!ED) return;
  const k = b.dataset.preparte, L = ED.doc.camadas, raiz = k.split(' ')[0];
  let i = L.findIndex(c => c.nome === k); if (i < 0) i = L.findIndex(c => (c.nome || '').startsWith(raiz));
  if (i < 0 && ED.doc.passos) { const j = ED.doc.passos.findIndex(x => (x.c.nome || '').startsWith(raiz)); if (j >= 0) { L.push(ED.doc.passos[j].c); ED.doc.passos[j].feito = true; i = L.length - 1; } }
  if (i < 0) return toast('Esta parte não existe neste modelo');
  ED.sel = i; ED.aba = 'mover'; document.querySelectorAll('.edbarra [data-k]').forEach(x => x.classList.toggle('on', x.dataset.k === 'mover')); painelEd(); desenhaEd?.();
  if (b.dataset.modo === 'obra') document.querySelector('#edPainel [data-ed="regOutra"]')?.click();
  if (b.dataset.modo === 'arq') document.querySelector('#edPainel [data-ed="regArq"]')?.click();
}, true);

/* Arte, primeira escolha: a lâmina usa obra de arte ou cor sólida.
   Com cor sólida, os modelos são os mesmos (faixa, arco, círculo, cartão…), mas a área da obra é a cor escolhida. */
const CORES_SOLIDAS_ARTE = ['#1f2a44', '#2f4a6b', '#4d6b4a', '#6b4a7a', '#8c2f24', '#b8452f', '#c98a6b', '#d9a441', '#e6c47c', '#efe6dc', '#f4eee2', '#15120f'];
const usaDe = (p, slot) => { const si = slotInfo(p, slot) || {}; return si.usa || p.usa || 'obra'; };
const corSolidaDe = (p, slot) => { const si = slotInfo(p, slot) || {}; return si.corSolida || p.corSolida || '#2f4a6b'; };
const _imgLamUsa = imagemDaLamina;
imagemDaLamina = async function (post, slot) {
  if (usaDe(post, slot) !== 'cor') return _imgLamUsa.call(this, post, slot);
  const [W, H] = FMT[typeof slot === 'number' ? 'slide' : slot] || [1080, 1350], c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.fillStyle = corSolidaDe(post, slot); x.fillRect(0, 0, W, H); c.naturalWidth = W; c.naturalHeight = H; return c;
};
const _painelCasaUsa = painelCasa;
painelCasa = function (p) {
  const h = _painelCasaUsa(p), usa = usaDe(p, mSlot), cs = corSolidaDe(p, mSlot);
  let seg = `<div class="linha usa-sel" style="margin:0 0 10px;gap:8px;align-items:center;flex-wrap:wrap"><span class="rot" style="margin:0">A lâmina usa</span><div class="seg">`
    + [['obra', '🖼 Obra'], ['cor', '■ Cor sólida']].map(([v, n]) => `<button data-usa="${v}" class="${usa === v ? 'on' : ''}">${n}</button>`).join('') + `</div></div>`;
  if (usa === 'cor') seg += `<div class="linha" style="margin:-4px 0 10px;gap:6px;flex-wrap:wrap"><span class="peq mut">Cor no lugar da obra:</span>${CORES_SOLIDAS_ARTE.map(c => `<button class="corb ${cs === c ? 'on' : ''}" data-corsolida="${c}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('')}<input type="color" data-corsolida-in value="${cs}" style="width:34px;height:26px;padding:1px" title="Outra cor"></div>`;
  const h2 = usa === 'cor' ? h.replace('>Obra em destaque<', '>Cor em destaque<') : h;
  return h2.replace('<div class="casa-pan">', '<div class="casa-pan">' + seg);
};
const _refazUsa = () => { const p = P(); if (!p) return; if (typeof REFAZ !== 'undefined') { } save(); render(); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-usa],[data-corsolida]'); if (!b) return; e.stopImmediatePropagation(); const p = P(); if (!p) return; const si = slotInfo(p, mSlot);
  if (b.dataset.usa) { si.usa = b.dataset.usa; if (mSlot === 0) p.usa = b.dataset.usa; }
  if (b.dataset.corsolida) { si.corSolida = b.dataset.corsolida; if (mSlot === 0) p.corSolida = b.dataset.corsolida; }
  _refazUsa();
}, true);
document.addEventListener('change', e => {
  if (!e.target.matches?.('[data-corsolida-in]')) return; const p = P(); if (!p) return; const si = slotInfo(p, mSlot);
  si.corSolida = e.target.value; if (mSlot === 0) p.corSolida = e.target.value; _refazUsa();
});

/* Montar: uma caixa só para o texto da lâmina. O texto vai inteiro como foi escrito;
   destaque de uma linha (rótulo, autor) se faz mudando a fonte no editor. Rótulo e autor antigos entram no texto. */
const juntaLamina = si => [si.rotulo ? si.rotulo : '', si.texto || '', si.autor ? '— ' + si.autor.replace(/^[—-]\s*/, '') : ''].filter(Boolean).join('\n\n');
const _painelCasaTx = painelCasa;
painelCasa = function (p) {
  const h = _painelCasaTx(p), si = slotInfo(p, mSlot) || {};
  const caixa = `<div class="linha" style="margin-top:6px"><label class="peq mut" style="margin:0 0 4px;width:100%">Texto da lâmina</label><textarea data-lamtexto rows="5" style="flex:1 1 100%;min-height:96px;resize:vertical" placeholder="Escreva o texto desta lâmina">${esc(juntaLamina(si))}</textarea></div>`;
  return h.replace(/<div class="linha" style="margin-top:6px"><input data-casa-in="rotulo"[\s\S]*?<\/textarea><\/div>/, caixa);
};
let _lamTxT = null;
document.addEventListener('input', e => {
  if (!e.target.matches?.('[data-lamtexto]')) return; const p = P(); if (!p) return; const si = slotInfo(p, mSlot);
  si.texto = e.target.value; si.rotulo = ''; si.autor = ''; if (Array.isArray(p.edLams) && typeof mSlot === 'number') p.edLams[mSlot] = si.texto;
  clearTimeout(_lamTxT); _lamTxT = setTimeout(() => { save(); try { redesenhar(); } catch (er) { } }, 250);
});

/* janelas soltas (ex.: "Trecho de uma foto") fecham ao trocar de passo ou de tela */
const _irReg = ir;
ir = function (...a) { document.querySelectorAll('.ftmodal').forEach(m => m.remove()); return _irReg.apply(this, a); };
document.addEventListener('click', e => { if (e.target.closest?.('[data-act="passo"]')) document.querySelectorAll('.ftmodal').forEach(m => m.remove()); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.ftmodal').forEach(m => m.remove()); });
