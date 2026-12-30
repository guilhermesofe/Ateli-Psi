/* ---------- ficha da obra: só dois botões ----------
   "Novo post a partir desta obra": começa o post pela obra e vai direto para a Legenda.
   "Levar para a Arte": põe a obra no post aberto e abre a aba Arte, onde ele decide
   em que lâmina (ou em todas) usá-la, como se a tivesse escolhido lá. */
blocoNeste = function (k) {
  const p = P(), inf = refInfo(k); if (!inf) return '';
  const tem = p?.slides && temRef(p, k);
  return `<div class="fneste">
    <div class="linha"><button class="mini pri" data-ficha-novo="${k}">Novo post a partir desta obra</button>${p?.slides ? `<button class="mini" data-ficha-arte="${k}">${tem ? '✓ Já está no post · abrir a Arte' : 'Levar para a Arte'}</button>` : ''}</div>
    ${inf.livre ? '' : '<p class="peq" style="color:var(--verm);margin-top:6px">Obra ainda protegida por direito autoral: entra só como inspiração, não como imagem.</p>'}</div>`;
};
/* redesenha quando a imagem chega, sem atrapalhar quem está digitando */
const refazQuieto = p => { if (P() === p && ['atelie', 'montagem'].includes(view) && !document.activeElement?.matches?.('input,textarea,[contenteditable]') && !$('#ficha')) render(); };
const _limpaEnx = limpaFicha;
limpaFicha = function (k) { _limpaEnx(k); $('#ficha')?.querySelectorAll('.altares,[data-act="relPaleta"],[data-act="obraEditor"],[data-act="obraBaixar"]').forEach(x => x.remove()); };
window.addEventListener('click', async e => {
  const b = e.target.closest('[data-ficha-novo],[data-ficha-arte]'); if (!b) return;
  e.stopImmediatePropagation(); e.preventDefault();
  const k = b.dataset.fichaNovo || b.dataset.fichaArte, livre = refInfo(k)?.livre;
  if (b.dataset.fichaNovo) {
    const n = novoPost(); n.texto = ''; n.obras = []; n.temas = temasDaObra(k).slice(0, 4); n.daObra = k; S.posts.unshift(n); S.atual = n.id; n.passo = 'escrever'; fecharFicha();
    /* a tela muda na hora; a imagem grande chega depois (antes ele ficava parado no Acervo até o download acabar) */
    addRef(n, k); n.passo = 'escrever'; save(); ir('atelie'); toast('Post começado pela obra. Escreva a legenda: as sugestões partem dela.');
    if (livre) { await principal(n, k); refazQuieto(n); } return;
  }
  const p = P(); if (!p?.slides) return toast('Abra ou crie um post primeiro');
  fecharFicha();
  const semImagem = !p.obraFixa && !(await getImg?.(`img:${p.id}:obra`).catch(() => null));
  const ja = temRef(p, k); if (!ja) addRef(p, k); p.passo = 'arte'; save(); ir('atelie');
  if (livre && semImagem) { await principal(p, k); refazQuieto(p); return; }
  toast(ja ? 'Esta obra já está no post' : livre ? 'Obra na Arte: escolha em que lâminas usá-la' : 'Obra protegida: entrou como inspiração do post');
}, true);

/* ---------- uma ficha só: obra curada e acervo ampliado abrem a mesma ficha ----------
   As 221 curadas estão todas no acervo (AMP[j].cur = índice da curada). A ficha é a do acervo,
   com os textos da curadoria somados; a obra é a mesma no post venha de onde vier ('c'+i). */
let _ampDaCur = null;
const ampDaCur = i => { if (!_ampDaCur) { _ampDaCur = new Map(); AMP.forEach((o, j) => { if (o.cur != null) _ampDaCur.set(o.cur, j); }); } return _ampDaCur.get(i); };
const chaveObra = j => AMP[j]?.cur != null ? 'c' + AMP[j].cur : 'a' + j;
const _abrirFichaU = abrirFicha, _abrirAmpU = abrirAmp;
abrirFicha = function (i) { const j = AMP.length ? ampDaCur(i) : null; return j == null ? _abrirFichaU(i) : abrirAmp(j); };
abrirAmp = function (j) {
  _abrirAmpU(j); const f = $('#ficha'), o = AMP[j]; if (!f || !o) return;
  const k = chaveObra(j); if (k[0] === 'c') limpaFicha(k);
  const box = f.querySelector('.ftxt'), dl = box?.querySelector('dl'); if (!box || !dl) return;
  const fc = o.cur != null ? (FICHAS[OBRAS[o.cur]?.[0]] || []) : [];
  const tem = rot => [...dl.querySelectorAll('dt')].find(d => d.textContent.trim() === rot);
  // dados técnicos que só a curadoria tem
  if (fc[0] && !tem('Onde está')) dl.insertAdjacentHTML('beforeend', `<dt>Onde está</dt><dd>${esc(fc[0])}</dd>`);
  if (fc[1] && !tem('Técnica e suporte')) (tem('Onde está')?.nextElementSibling || dl.lastElementChild).insertAdjacentHTML('afterend', `<dt>Técnica e suporte</dt><dd>${esc(fc[1])}</dd>`);
  // a "Descrição" curta do Wikidata ("pintura de …") sai quando há texto de verdade
  const d = tem('Descrição'); if (d && (o.desc || fc[2])) { d.nextElementSibling?.remove(); d.remove(); }
  // textos: todos juntos, logo abaixo dos botões
  const cur = box.querySelector('.curad');
  const partes = [
    !o.desc && fc[2] ? `<h3>A obra</h3><p>${esc(fc[2])}</p>` : '',
    fc[3] ? `<h3>Tons e paleta</h3><p>${esc(fc[3])}</p>` : '',
    !o.critica && fc[4] ? `<h3>Recepção</h3><p>${esc(fc[4])}</p>` : '',
    !o.jung && fc[5] ? `<h3>Leitura junguiana</h3><p>${esc(fc[5])}</p>` : ''].join('');
  const txt = document.createElement('div'); txt.className = 'critica ftextos';
  if (cur) { txt.append(...cur.childNodes); cur.remove(); }
  if (partes) txt.insertAdjacentHTML('beforeend', partes);
  // ordem fixa: a obra/cena, a crítica/recepção, tons, leitura junguiana; fontes por último
  const ordem = ['A cena', 'A obra', 'Sobre a obra', 'O que a crítica diz', 'Recepção', 'Tons e paleta', 'Leitura junguiana'];
  const blocos = [...txt.querySelectorAll('h3')].map(h => [h, h.nextElementSibling]), resto = [...txt.children].filter(x => x.tagName === 'P' && !blocos.some(b => b[1] === x));
  blocos.sort((a, b) => ordem.findIndex(t => a[0].textContent.startsWith(t)) - ordem.findIndex(t => b[0].textContent.startsWith(t)));
  txt.replaceChildren(...blocos.flat().filter(Boolean), ...resto);
  if (txt.childNodes.length) (box.querySelector('.fneste') || box.querySelector('p.mut'))?.after(txt);
  const h2 = box.querySelector('h2'), sub = [...box.children].find(x => x.tagName === 'P' && x.classList.contains('mut'));
  if (h2 && sub) h2.after(sub);
  f.dataset.ref = k;
};
/* post que começa pela obra ainda não tem texto nem temas: os temas vêm da obra */
const temasDaObra = k => { const i = +k.slice(1); return (k[0] === 'c' ? OBRAS[i]?.[4].split(' ') : AMP[i]?.temas || []).filter(t => TEMAS[t]); };
const _gerarLegT = gerarLegenda;
gerarLegenda = function (post) {
  if (post && !TEMAS[post.temas?.[0]]) {
    const k = post.obraFixa || (post.obras?.length ? 'c' + post.obras[0] : post.ampRefs?.length ? 'a' + post.ampRefs[0] : '');
    post.temas = (k && temasDaObra(k).slice(0, 4)) || []; if (!post.temas.length) post.temas = ['individuacao'];
  }
  return _gerarLegT.apply(this, arguments);
};

/* post começado pela obra: direto para a Legenda, sem o "Por onde começar?" */
const _atelieDaObra = V.atelie;
V.atelie = function () {
  const r = _atelieDaObra.apply(this, arguments), p = P();
  const tira = h => (p?.daObra && !p.texto && typeof h === 'string') ? h.replace(/<section class="pan semideia">[\s\S]*?<\/section>/, '') : h;
  return r && typeof r.then === 'function' ? r.then(tira) : tira(r);
};

/* a obra que ele escolheu nunca é trocada por sugestão:
   mexer nos temas só sugere obras quando o post ainda não tem nenhuma */
reTemas = function (p) { try { if (!(p.obras || []).length && !(p.ampRefs || []).length) p.obras = sugerirObras(p.temas, p.base, p.toque, 6); p.legenda = gerarLegenda(p); } catch (e) {} };
/* trocar o estilo não apaga os textos das lâminas nem a obra escolhida */
window.addEventListener('click', e => {
  const b = e.target.closest?.('[data-act=fxEst]'); if (!b) return; e.stopImmediatePropagation(); e.preventDefault();
  const p = P(), k = b.dataset.v; if (!p) return;
  const velhas = p.slides || [];
  if (p.caminho === 'gemini') { p.dirSel = -1; return estiloGem(p, k, k); }
  p.dirSel = -1; p.base = k; p.toque = k; p.slides = gerarSlides(p); p.pal = palDe(k, k);
  p.slides.forEach((s, i) => { const v = velhas[i]; if (v) for (const f of ['texto', 'rotulo', 'autor', 'casa', 'fonte', 'obraI', 'quadro']) if (v[f] != null && v[f] !== '') s[f] = v[f]; });
  for (let i = p.slides.length; i < velhas.length; i++) p.slides.push(velhas[i]);
  if (!(p.obras || []).length && !(p.ampRefs || []).length) p.obras = sugerirObras(p.temas, k, k, 1);
  p.legenda = gerarLegenda(p); save(); render();
}, true);
