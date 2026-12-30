/* Ateliê Psi · obras de referência do post: um lugar só, claro.
   - Qualquer obra (curada ou do acervo ampliado) pode entrar nas referências do post.
   - Uma delas é a IMAGEM PRINCIPAL (o que "A obra inteira" e "Detalhe" usam); escolhida por ele, nunca é trocada sozinha.
   - Em cada lâmina, "Outra obra de referência" lista todas as referências, inclusive as do acervo.
   - A ficha da obra tem um único bloco "Neste post" com o que cada botão faz. */

const refKey = (t, i) => t + i;                       /* 'c12' curada (OBRAS) · 'a345' acervo (AMP) */
const refInfo = k => { const i = +k.slice(1); if (k[0] === 'c') { const o = OBRAS[i]; return o && { t: o[0], ar: o[1], ano: o[2], q: CUR[o[0]]?.q, livre: true }; } const o = AMP[i]; return o && { t: o.t, ar: o.artista, ano: o.a, q: o.q, livre: !!o.livre }; };
const refsDo = p => [...(p.obras || []).map(i => 'c' + i), ...(p.ampRefs || []).map(i => 'a' + i)];
const temRef = (p, k) => k[0] === 'c' ? (p.obras || []).includes(+k.slice(1)) : (p.ampRefs || []).includes(+k.slice(1));
function addRef(p, k) {
  const i = +k.slice(1);
  if (k[0] === 'c') { if (!p.obras.includes(i)) p.obras.push(i); }
  else { p.ampRefs ||= []; if (!p.ampRefs.includes(i)) p.ampRefs.push(i); const o = AMP[i]; inspirarExt(p, { titulo: o.t, artista: o.artista, ano: o.a }); }
  p.legenda = gerarLegenda(p); save();
}
function tiraRef(p, k) {
  const i = +k.slice(1);
  if (k[0] === 'c') p.obras = p.obras.filter(x => x !== i);
  else { p.ampRefs = (p.ampRefs || []).filter(x => x !== i); const o = AMP[i]; p.obrasExt = (p.obrasExt || []).filter(x => !(x.titulo === o.t && x.artista === o.artista)); }
  if (p.obraFixa === k) delete p.obraFixa;
  for (const s of p.slides || []) if (s.fonte === 'outra' && String(s.obraI) === (k[0] === 'a' ? k : String(i))) { delete s.fonte; delete s.obraI; }
  p.legenda = gerarLegenda(p); save();
}
/* a obra vem grande (até 3840 px), para o panorama e as aproximações não ficarem borrados;
   se o original for menor, o Commons recusa o tamanho e a próxima medida entra */
const blobRef = async k => { const i = +k.slice(1);
  if (k[0] === 'c') return baixarBlob(await imagemObra(OBRAS[i]));
  const o = AMP[i], us = [...new Set([3840, 2560, 1920, 1280].map(w => urlCommons(o, w)).filter(Boolean))];
  let err; for (const u of us) { try { const b = await baixarBlob(u); if (b && b.size > 2000) return b; } catch (e) { err = e; if (navigator.onLine === false || e instanceof TypeError) break; /* sem rede: não adianta pedir os outros tamanhos */ } } throw err || new Error('sem imagem'); };
async function principal(p, k) {
  addRef(p, k); toast('Baixando a obra…');
  try { const bl = await blobRef(k); await setImg(`img:${p.id}:obra`, bl); await setImg(`img:${p.id}:0`, bl);
    p.obraFixa = k; if (k[0] === 'c') { const i = +k.slice(1); p.obras = [i, ...p.obras.filter(x => x !== i)]; p.obraImg = i; }
    save(); toast('Pronto: é a imagem principal do post'); } catch (e) { toast('Não consegui baixar a obra (verifique a internet)'); }
}

/* a imagem que ele escolheu nunca é trocada pela 1ª sugestão */
const _garanteRef = garanteObra;
garanteObra = p => (p?.obraFixa ? undefined : _garanteRef(p));

/* "Outra obra de referência" também aceita obras do acervo */
const _obraNRef = obraN;
obraN = async function (p, i) {
  if (typeof i !== 'string' || i[0] !== 'a') return _obraNRef(p, i);
  const k = `img:${p.id}:obra${i}`, ja = await getImg(k); if (ja) return ja; if (OBRA_N[k]) return null;
  OBRA_N[k] = 1; try { await setImg(k, await blobRef(i)); render(); } catch (e) {} return null;
};
const _ctlRef = controleFonte;
controleFonte = function (p, i) {
  let h = _ctlRef(p, i); const s = p.slides[i];
  if (s.fonte === 'outra' && p.ampRefs?.length) h = h.replace(/(<select data-outra="\d+">[\s\S]*?)(<\/select>)/, (m, a, b) => a + p.ampRefs.map(j => `<option value="a${j}" ${s.obraI === 'a' + j ? 'selected' : ''}>${esc(AMP[j].t)} — ${esc(AMP[j].artista)}</option>`).join('') + b);
  return h;
};
document.addEventListener('change', e => { const t = e.target; if (!t.matches?.('[data-outra]') || !t.value.startsWith('a')) return; P().slides[+t.dataset.outra].obraI = t.value; save(); render(); });

/* ---------- ficha: um bloco "Neste post" ---------- */
function blocoNeste(k) {
  const p = P(), inf = refInfo(k); if (!inf) return '';
  const tem = p?.slides && temRef(p, k), prin = p?.obraFixa === k || (k[0] === 'c' && !p?.obraFixa && p?.obras?.[0] === +k.slice(1));
  const ref = k[0] === 'c' ? k : 'a' + AMP[+k.slice(1)].q;
  return `<div class="fneste"><b>Neste post</b>
    ${!p?.slides ? '<p class="peq mut">Abra ou crie um post no Ateliê para usar esta obra.</p>' : `<p class="peq ${tem ? 'ok' : 'mut'}" style="margin:4px 0 0">${tem ? '✓ Está nas obras de referência' + (prin ? ' · é a imagem principal' : '') : 'Ainda não está no post'}</p>
    <div class="linha">${tem ? `<button class="mini sec" data-ref-tira="${k}">Tirar das referências</button>` : `<button class="mini pri" data-ref-add="${k}">+ Adicionar às obras de referência</button>`}
      ${inf.livre && !prin ? `<button class="mini ${tem ? 'pri' : ''}" data-ref-prin="${k}">★ Usar como imagem principal</button>` : ''}
      ${inf.livre ? `<button class="mini" data-act="obraEditor" data-ref="${esc(ref)}">✎ Recortar no editor</button>` : ''}</div>
    <p class="peq mut" style="margin-top:8px">Referências aparecem no Ateliê (passo Arte) e em cada lâmina, em “Imagem desta lâmina › Outra obra de referência”. A imagem principal é a usada em “A obra inteira” e “Detalhe”.</p>`}
    <div class="linha"><button class="mini sec" data-ref-novo="${k}">Novo post a partir desta obra</button>${inf.livre ? `<button class="mini sec" data-act="obraBaixar" data-ref="${esc(ref)}">⤓ Baixar</button>` : ''}</div>
    ${inf.livre ? '' : '<p class="peq" style="color:var(--verm);margin-top:6px">Obra ainda protegida por direito autoral: só como inspiração, não como imagem.</p>'}</div>`;
}
function limpaFicha(k) {
  const f = $('#ficha'); if (!f) return;
  f.querySelectorAll('.altares').forEach(x => x.remove());
  f.querySelectorAll('.linha').forEach(l => { if (l.closest('.fneste')) return; if (l.querySelector('[data-act="usarObraImg"],[data-act="postDaObra"],[data-act="ampInsp"],[data-act="ampUsar"],[data-act="wiki"],[data-act="arts"]')) l.remove(); });
  f.querySelector('.fneste')?.remove();
  const alvo = f.querySelector('.ftxt') || f.querySelector('dl')?.parentElement; if (!alvo) return;
  const h = alvo.querySelector('h2,h3'); (h || alvo.firstElementChild)?.insertAdjacentHTML(h ? 'afterend' : 'beforebegin', blocoNeste(k)); f.dataset.ref = k;
}
const _fichaRef = abrirFicha; abrirFicha = function (i) { _fichaRef(i); limpaFicha('c' + i); };
const _ampRef = abrirAmp; abrirAmp = function (i) { _ampRef(i); limpaFicha('a' + i); };
const refazFicha = () => { const k = $('#ficha')?.dataset.ref; if (k) limpaFicha(k); };

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-ref-add],[data-ref-tira],[data-ref-prin],[data-ref-novo],[data-ref-ficha]'); if (!b) return; const p = P();
  if (b.dataset.refFicha) { const k = b.dataset.refFicha; return k[0] === 'c' ? abrirFicha(+k.slice(1)) : abrirAmp(+k.slice(1)); }
  if (b.dataset.refNovo) { const k = b.dataset.refNovo, n = novoPost(); n.texto = ''; n.obras = []; S.posts.unshift(n); S.atual = n.id; fecharFicha();
    if (refInfo(k).livre) await principal(n, k); else addRef(n, k); save(); ir('atelie'); return toast('Post criado com a obra. Escreva o texto: as sugestões partem dela.'); }
  if (!p?.slides) return toast('Abra ou crie um post no Ateliê primeiro');
  if (b.dataset.refAdd) { addRef(p, b.dataset.refAdd); toast('Adicionada às obras de referência do post'); }
  if (b.dataset.refTira) { tiraRef(p, b.dataset.refTira); toast('Tirada das referências'); }
  if (b.dataset.refPrin) await principal(p, b.dataset.refPrin);
  refazFicha(); if (!$('#ficha') || ['atelie', 'montagem'].includes(view)) render(); refazFicha();
});

/* ---------- Ateliê: referências adicionadas + buscar e adicionar qualquer obra ---------- */
let refQ = '';
function resultadosRef(p) {
  const q = normT(refQ).trim(); if (q.length < 3) return '<p class="peq mut">Digite ao menos 3 letras do título ou do artista.</p>';
  const ws = q.split(/\s+/), bate = s => ws.every(w => s.includes(w)), out = [];
  OBRAS.forEach((o, i) => { if (out.length < 12 && bate(normT(o[0] + ' ' + o[1] + ' ' + (o[5] || '')))) out.push('c' + i); });
  if (typeof AMP !== 'undefined') for (let i = 0; i < AMP.length && out.length < 30; i++) if (bate(AMP[i].busca || normT(AMP[i].t + ' ' + AMP[i].artista))) out.push('a' + i);
  if (!out.length) return '<p class="peq mut">Nenhuma obra encontrada.</p>';
  return out.map(k => { const f = refInfo(k), tem = temRef(p, k); return `<div>${f.q ? `<img src="miniaturas/${f.q}.webp" loading="lazy" onerror="this.style.visibility='hidden'">` : '<img>'}<span><b>${esc(f.t)}</b> · ${esc(f.ar)}${f.ano ? ', ' + esc(String(f.ano)) : ''}${f.livre ? '' : ' <i class="mut">(protegida)</i>'}</span>
    <button class="mini sec" data-ref-ficha="${k}">Ver detalhes</button>${tem ? '<span class="peq ok" style="color:var(--ouro)">✓ no post</span>' : `<button class="mini pri" data-ref-add="${k}">+ Adicionar</button>`}</div>`; }).join('');
}
function blocoRefs(p) {
  const amp = (p.ampRefs || []).map(i => 'a' + i), prin = p.obraFixa && refInfo(p.obraFixa);
  return `<div class="refadd">${prin ? `<p class="peq" style="margin-bottom:8px">★ Imagem principal: <b>${esc(prin.t)}</b> — ${esc(prin.ar)}</p>` : ''}
    ${amp.length ? `<span class="rot">Adicionadas do acervo</span><div class="obras" style="margin-bottom:10px">${amp.map(k => { const f = refInfo(k); return `<div class="obra on"><b>${esc(f.t)}</b><span class="peq mut">${esc(f.ar)}${f.ano ? ', ' + esc(String(f.ano)) : ''}</span><div class="linha"><button class="mini sec" data-ref-ficha="${k}">Ver detalhes</button>${f.livre && p.obraFixa !== k ? `<button class="mini" data-ref-prin="${k}">★ Principal</button>` : ''}<button class="mini sec" data-ref-tira="${k}">Tirar</button></div></div>`; }).join('')}</div>` : ''}
    <span class="rot">Adicionar outra obra de referência</span><input id="refBusca" placeholder="Busque por título ou artista (ex.: Ofélia, Turner, espelho)" value="${esc(refQ)}">
    <div class="refres" id="refRes">${refQ ? resultadosRef(p) : ''}</div></div>`;
}
const _renderRefs = render;
render = function (...a) {
  const r = _renderRefs.apply(this, a), p = P();
  if (view === 'atelie' && p) { const h = [...document.querySelectorAll('main .pan h2')].find(x => x.textContent.trim() === 'Obras de referência'); const sec = h?.closest('.pan');
    if (sec && !sec.querySelector('.refadd')) sec.insertAdjacentHTML('beforeend', blocoRefs(p)); }
  ligaTira();
  return r;
};
let refT; document.addEventListener('input', e => { if (e.target.id !== 'refBusca') return; refQ = e.target.value; clearTimeout(refT); refT = setTimeout(() => { const el = $('#refRes'); if (el) el.innerHTML = resultadosRef(P()); }, 220); });

/* ---------- lâminas sempre à vista: destaca a que está sendo editada e redesenha ao digitar ---------- */
function ligaTira() {
  if (focoI >= 0) focoTira(focoI);
  document.querySelectorAll('.tira figure').forEach((f, i) => { f.style.cursor = 'pointer'; f.onclick = () => { const t = document.querySelector(`.slide textarea[data-sl="${i}"]`); t?.closest('.slide')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); t?.focus(); }; });
}
let focoI = -1;
const focoTira = i => (focoI = i, document.querySelectorAll('.tira figure').forEach((f, j) => f.classList.toggle('foco', j === i)));
document.addEventListener('focusin', e => { const s = e.target.closest?.('.slide'); const t = s?.querySelector('[data-sl]'); if (t) focoTira(+t.dataset.sl); });
let tiraT; document.addEventListener('input', e => { const t = e.target; if (!t.matches?.('[data-sl]')) return; const i = +t.dataset.sl; clearTimeout(tiraT);
  tiraT = setTimeout(() => { const c = document.querySelector(`canvas[data-tira="${i}"]`); if (c) desenhar(c, P(), i, .32); }, 350); });
