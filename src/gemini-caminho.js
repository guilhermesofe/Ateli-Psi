/* Ateliê Psi · caminho "Produzir no Gemini": enviar, trazer, avisar; e as imagens acompanham a lâmina quando a ordem muda */

/* ---------- a lâmina muda de lugar: imagem, arte editada e marcas vão junto ----------
   mapa[novo] = posição antiga (null = lâmina nova). No panorama e em "capa e detalhes" a imagem 0 é de todas: fica. */
async function moveImagens(p, mapa) {
  const comum = unica(p) && !seq(p), pre = `img:${p.id}:`, preA = `arte:${p.id}:`, ks = await kvKeys(), nova = new Map(), tira = [];
  const troca = (k, base, i, resto) => { const j = mapa.indexOf(i); tira.push(k); if (j >= 0) nova.set(base + j + resto, k); };
  for (const k of ks) {
    if (typeof k !== 'string') continue; const base = k.startsWith(pre) ? pre : k.startsWith(preA) ? preA : ''; if (!base) continue;
    const m = k.slice(base.length).match(/^(\d+)(:.*)?$/); if (!m) continue; const i = +m[1], resto = m[2] || '';
    if (base === pre && !resto && comum && (i === 0 || mapa.indexOf(i) === 0)) continue;
    if (mapa[i] !== i || mapa.indexOf(i) !== i) troca(k, base, i, resto);
  }
  if (tira.length) {
    const vs = new Map(await Promise.all(tira.map(async k => [k, await kvGet(k)])));
    const pares = [...nova].map(([k, de]) => [k, vs.get(de)]); for (const k of tira) if (!nova.has(k)) pares.push([k, undefined]);
    await kvLote(pares, false); for (const [k] of pares) IMG.delete(k);
  }
  const ed = p.editadas || [], sig = p.sigArte || {}, gs = p.imgGemS || {}, e2 = ed.filter(x => !/^\d+$/.test(x)), s2 = {}, g2 = {};
  for (const k in sig) if (!/^\d+$/.test(k)) s2[k] = sig[k];
  mapa.forEach((v, n) => { if (v == null) return; if (ed.includes(String(v))) e2.push(String(n)); if (sig[v]) s2[n] = comum && v !== n ? 'mudou de lugar' : sig[v]; if (gs[v]) g2[n] = true; });
  if (p.editadas) p.editadas = e2; if (p.sigArte) p.sigArte = s2; if (p.imgGemS) p.imgGemS = g2;
}

/* ---------- a imagem do Gemini entrou neste post? ---------- */
const temGem = p => seq(p) ? Object.values(p.imgGemS || {}).some(Boolean) : !!p.imgGem;
const marcaGem = (p, i) => { if (p.caminho !== 'gemini' || typeof i !== 'number') return; if (seq(p)) p.imgGemS = { ...(p.imgGemS || {}), [i]: true }; else p.imgGem = true; save(); };
async function poeGem(p, i, bl) {
  try { const b = await createImageBitmap(bl); b.close?.(); } catch (e) { toast('Não consegui abrir este arquivo: use PNG, JPG ou WebP'); return false; }
  await setImg(`img:${p.id}:${i}`, bl); marcaGem(p, i); return true;
}
document.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-act="gemTraz"],[data-act="envFmt"]'); if (!b) return; const p = P(); if (!p) return;
  if (b.dataset.act === 'envFmt') return pedeGemini(promptFormato(p, b.dataset.v));
  const i = /^(story|reels)$/.test(b.dataset.i) ? b.dataset.i : +b.dataset.i || 0; b.disabled = true;
  try { if (await poeGem(p, i, b64blob(await inv('ultima_imagem_baixada'), 'image/png'))) { toast(typeof i === 'string' ? 'Imagem trazida: veja em Montar' : seq(p) ? `Imagem da lâmina ${i + 1} trazida` : 'Imagem trazida'); return render(); } }
  catch (er) { toast(String(er?.message || er)); }
  b.disabled = false;
});

/* sem imagem do Gemini, a lâmina mostra a obra do acervo: dizer isso, para ele não publicar uma achando que é a outra */
const _alertasGem = alertas;
alertas = p => { const o = _alertasGem(p); return p.caminho === 'gemini' && !temGem(p) ? [['al', 'O caminho é "Produzir no Gemini", mas nenhuma imagem do Gemini foi trazida: a arte está com a obra do acervo, e a legenda diz que a imagem foi feita com IA. Traga a imagem ou volte para "Produzir no programa", em Arte.'], ...o.filter(x => x[0] !== 'ok')] : o; };
const _renderGem = render;
render = function (...a) {
  const r = _renderGem.apply(this, a);
  Promise.resolve(r).then(() => { const p = P(), ab = view === 'montagem' && document.querySelector('.mont .abas'); if (!ab || !p || p.caminho !== 'gemini' || temGem(p) || document.querySelector('.semgem')) return;
    ab.insertAdjacentHTML('afterend', '<p class="dica al peq semgem" style="margin:8px 0">Ainda sem imagem do Gemini: por enquanto aparece a obra do acervo. <button class="mini sec" data-act="passo" data-v="arte">Trazer a imagem</button></p>'); });
  return r;
};

/* no site do Gemini não há imagem anexada: a referência são as que ele já fez na mesma conversa */
const _promptSlideGem = promptSlide;
promptSlide = function (p, i, ...r) { return _promptSlideGem.call(this, p, i, ...r).replace(/^Em anexo: a CAPA \(primeira imagem\) e o quadro ANTERIOR\./, 'Use como referência as imagens que você já fez nesta conversa (a CAPA e o quadro ANTERIOR).'); };

/* ---------- ③ pedir e ④ trazer: iguais no carrossel e no post único ----------
   Mandar e trazer nunca ficam na mesma fileira. Trazer tem um botão principal (a última baixada); escolher arquivo é a alternativa. */
const passoGem = (k, t) => `<div class="passo"><i>${k}</i><h2>${t}</h2></div>`;
const extrasGem = () => { const k = !!S.perfil.geminiKey, b = (v, n) => `<div class="linha" style="margin-top:8px"><b class="peq" style="min-width:82px">${n}</b>${k ? `<button class="mini pri" data-act="gemGera" data-i="${v}">Gerar aqui</button>` : ''}<button class="mini" data-act="envFmt" data-v="${v}" data-copia>Copiar e abrir o Gemini</button>${T ? `<button class="mini" data-act="gemTraz" data-i="${v}">Trazer a última baixada</button>` : ''}<label class="btn mini">Escolher arquivo…<input type="file" accept="image/*" data-arqgem="${v}" hidden></label></div>`;
  return `<section class="pan"><details><summary>Também quero Story ou capa de Reels</summary><p class="peq mut" style="margin:6px 0 0">São imagens à parte, na vertical.</p>${b('story', 'Story')}${b('reels', 'Capa Reels')}</details></section>`; };
/* conta, chave e estilo fixo: antes ficavam no Perfil */
const contaGem = () => { const pf = S.perfil; return `<section class="pan"><details><summary>Conta, chave e estilo fixo do Gemini</summary>
  ${T ? '<div class="linha" style="margin-top:8px"><button class="mini" data-act="gemini">Entrar no Gemini</button></div>' : ''}
  <label for="pf_ancora">Estilo fixo <span class="peq mut">(vai em todos os pedidos de imagem)</span></label><textarea id="pf_ancora" data-pf="ancora" rows="4">${esc(pf.ancora)}</textarea>
  <label for="pf_geminiKey">Chave do Gemini <span class="peq mut">(opcional: com ela, a imagem é feita aqui dentro; o Google pode cobrar por imagem)</span></label><input id="pf_geminiKey" data-pf="geminiKey" type="password" value="${esc(pf.geminiKey)}" placeholder="AIza...">
  <div class="linha" style="margin-top:8px"><button class="mini" data-act="abreAiStudio">Obter a chave</button></div>
  <label for="pf_modeloImg">Modelo de imagem</label><input id="pf_modeloImg" data-pf="modeloImg" value="${esc(pf.modeloImg)}">
  <label for="pf_modeloTxt">Modelo de texto</label><input id="pf_modeloTxt" data-pf="modeloTxt" value="${esc(pf.modeloTxt)}">
  <p class="peq mut" style="margin-top:8px">A chave fica só neste computador e não entra nas cópias de segurança.</p></details>
  ${pf.geminiKey ? '<div class="linha" style="margin-top:10px"><button class="mini" data-act="ideias">Pedir ideias ao Gemini para este texto</button></div><div id="corr"></div>' : ''}</section>`; };
document.addEventListener('change', e => { if (e.target.id === 'pf_geminiKey' && view === 'atelie') render(); });
document.addEventListener('click', async e => {
  const b = e.target.closest?.('[data-act="gemGera"]'); if (!b) return; const p = P(), v = b.dataset.i, i = /^\d+$/.test(v) ? +v : v, t = b.textContent; b.disabled = true; b.textContent = 'Gerando…';
  try {
    if (b.dataset.versao0) { await gerarVersao(p, 0); marcaGem(p, 0); } else { const bl = await geminiImagem(typeof i === 'number' ? promptSlide(p, i) : promptFormato(p, i), typeof i === 'number' ? '4:5' : '9:16'); if (!await poeGem(p, i, bl)) throw new Error('a imagem veio com defeito'); }
    toast(i === 'story' ? 'Story gerado: veja em Montar' : i === 'reels' ? 'Capa de Reels gerada: veja em Montar' : 'Imagem gerada'); return render();
  } catch (er) { toast('Gemini: ' + er.message); }
  b.disabled = false; b.textContent = t;
});
function trazGem(p) {
  const s = seq(p), n = s ? p.slides.length : 1, tem = i => s ? p.imgGemS?.[i] : p.imgGem;
  const lin = i => `<div class="linha trazgem" style="margin-top:8px">${s ? `<b class="peq" style="min-width:82px">${tem(i) ? '✓ ' : ''}Lâmina ${i + 1}</b>` : tem(i) ? '<b class="peq">✓ Imagem no post</b>' : ''}${T ? `<button class="${s ? 'mini ' : ''}${tem(i) ? '' : 'pri'}" data-act="gemTraz" data-i="${i}" title="Pega a imagem mais recente da pasta Downloads">${tem(i) ? 'Trocar pela última baixada' : 'Trazer a última baixada'}</button>` : ''}<label class="btn ${s ? 'mini ' : ''}${T || tem(i) ? '' : 'pri'}">Escolher arquivo…<input type="file" accept="image/*" data-arqgem="${i}" hidden></label></div>`;
  return `<section class="pan">${passoGem('④', 'Trazer a imagem pronta')}<p class="peq mut" style="margin:0">No Gemini, baixe ${s ? 'cada imagem' : 'a imagem'}. Depois traga para cá.</p>${Array.from({ length: n }, (_, i) => lin(i)).join('')}</section>`;
}

/* post único: os mesmos passos do carrossel */
const _atelieGem = V.atelie;
V.atelie = function (...a) {
  const h = _atelieGem.apply(this, a), p = P(); if (!p || p.caminho !== 'gemini' || p.formato !== 'unico' || typeof h !== 'string' || !p.slides?.[0]) return h;
  const s = p.slides[0];
  return h.replace(/<section class="pan">(?:(?!<\/section>)[\s\S])*?<h2>Roteiro para o Gemini(?:(?!<\/section>)[\s\S])*<\/section>/, () => `<section class="pan">${passoGem('②', 'O que a imagem deve mostrar')}
    <div class="slide"><label style="margin-top:0">Texto na arte <span class="peq mut">(o programa põe por cima da imagem; o Gemini não escreve)</span></label><textarea rows="2" data-sl="0" data-f="texto">${esc(s.texto)}</textarea>
    <label>O que aparece na imagem <span class="peq mut">(opcional; em branco, a imagem interpreta o texto)</span></label><input data-sl="0" data-f="cena" value="${esc(s.cena || '')}" placeholder="Ex.: um raio rasgando o céu sobre o mar">
    <label>Símbolo</label><select data-sl="0" data-f="simb"><option value="">nenhum</option>${[...SIMBOLOS].sort((x, y) => x[1].localeCompare(y[1], 'pt')).map(y => `<option value="${y[0]}" ${s.simb === y[0] ? 'selected' : ''}>${esc(y[1])}</option>`).join('')}</select></div>${inspGem(p)}</section>
  <section class="pan">${passoGem('③', 'Pedir a imagem no Gemini')}<div class="linha">${S.perfil.geminiKey ? `<button class="pri" data-act="gemGera" data-i="0">Gerar a imagem aqui</button>${p.gemInsp && obraInsp(p) ? '<button data-act="gemGera" data-i="0" data-versao0="1" title="Manda a obra do post junto e pede uma versão nova dela">Nova versão da obra do post</button>' : ''}` : ''}<button class="${S.perfil.geminiKey ? '' : 'pri'}" data-act="envSl" data-i="0" data-copia>Copiar e abrir o Gemini</button></div>
    <details style="margin-top:10px"><summary>Ver o pedido</summary><div class="prompt" id="pr0">${esc(promptSlide(p, 0))}</div></details></section>` + trazGem(p) + extrasGem() + contaGem());
};

/* os pedidos ao Gemini são todos em português (Arthur, 30/12). O que ficou guardado em inglês pelo programa, sem ele ter mexido, passa para o português */
function gemEmPt() {
  if (S.perfil?.ancora?.startsWith('Consistent series identity: museum-quality oil on canvas, visible brushwork, deep rich pigments, chiaroscuro lighting, contemporary gallery crop')) S.perfil.ancora = PERFIL0.ancora;
  for (const p of S.posts || []) { if (/^Painting style: /.test(p.mundo || '')) delete p.mundo; for (const s of p.slides || []) if (s.cena === 'same world, a closer detail') s.cena = ''; }
}
const _renderPtGem = render;
render = function (...a) { if (!gemEmPt.de || gemEmPt.de !== S) { gemEmPt(); gemEmPt.de = S; } return _renderPtGem.apply(this, a); };

/* cada caminho guarda a sua imagem: ir ao Gemini e voltar não perde a do acervo nem a do Gemini */
async function trocaCaminho(p, para) {
  const de = p.caminho || 'acervo'; if (de === para) return;
  const pre = `img:${p.id}:`, ks = (await kvKeys()).filter(k => typeof k === 'string' && k.startsWith(pre)), num = pref => ks.filter(k => new RegExp('^' + pref + '\\d+$').test(k.slice(pre.length)));
  const atuais = num(''), guarda = num(para === 'gemini' ? 'gem' : 'acv'), sai = para === 'acervo' && temGem(p), pares = new Map();
  if (para === 'gemini' || sai) {
    for (const k of num(para === 'gemini' ? 'acv' : 'gem')) pares.set(k, undefined);
    for (const k of atuais) { pares.set(pre + (para === 'gemini' ? 'acv' : 'gem') + k.slice(pre.length), await kvGet(k)); if (sai) pares.set(k, undefined); }
    if (sai || temGem(p)) for (const k of guarda) pares.set(pre + k.slice(pre.length + 3), await kvGet(k));
  }
  p.caminho = para; credLeg(p);
  if (pares.size) { await kvLote([...pares], false); for (const k of pares.keys()) IMG.delete(k); for (const i of p.editadas || []) if (p.sigArte?.[i]) p.sigArte[i] = 'trocou a imagem'; }
}

/* ---------- para que serve (Arthur, 30/12): "quando não quer usar uma do acervo ou quando nenhuma serve" ----------
   Por isso o pedido nasce só do texto dele; a obra do acervo só entra se ele marcar. Escolher o estilo muda só o estilo. */
const obraInsp = p => OBRAS[p.obras?.[0]] || (p.obrasExt?.[0] ? [p.obrasExt[0].titulo, p.obrasExt[0].artista] : null);
const inspGem = p => { const o = obraInsp(p); return o ? `<label class="linha" style="margin-top:12px;gap:8px;cursor:pointer"><input type="checkbox" data-geminsp ${p.gemInsp ? 'checked' : ''} style="width:auto;min-height:0"><span>Inspirar-se na obra “${esc(o[0])}”, de ${esc(o[1])} <span class="peq mut">(opcional)</span></span></label>` : ''; };
const semObra = p => p?.caminho === 'gemini' && !p.gemInsp ? { ...p, obras: [], ampRefs: [], obrasExt: [], fundoObra: null } : p;
for (const nome of ['promptSlide', 'promptCarrossel', 'promptSequencia', 'promptSerie', 'promptFormato', 'mundoPadrao']) { const orig = window[nome]; window[nome] = function (p, ...r) { return orig.call(this, semObra(p), ...r); }; }
function estiloGem(p, base, toque) { p.base = base; p.toque = toque; p.pal = palDe(base, toque); save(); return render(); }
document.addEventListener('change', e => { if (!e.target.matches?.('[data-geminsp]')) return; const p = P(); p.gemInsp = e.target.checked; if (!p.legendaManual && p.temas?.length) p.legenda = gerarLegenda(p); else credLeg(p); save(); render(); });
/* legenda escrita por ele: só o crédito da obra sai (e volta, se foi o programa que tirou); o resto fica como está */
function credLeg(p) {
  if (!p.legendaManual || !p.legenda) return;
  const sem = semObra(p) !== p;
  if (sem) { const n = comRefs(p.legenda, p); if (n.length < p.legenda.trim().length - 5) { p.legenda = n; p.credTirado = true; } }
  else if (p.credTirado) { p.legenda = comRefs(p.legenda, p); delete p.credTirado; }
}
