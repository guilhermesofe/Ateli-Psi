/* Ateliê Psi · tudo começa pela legenda
   Escrever: a legenda é a primeira coisa e a referência principal. Enquanto ele escreve, os trechos, as emoções
   e as obras sugeridas vão mudando. Escolhida a obra, as sugestões param (só mudam ao escolher outra obra, trecho…).
   Lâminas (quantas e o texto de cada uma) e a escolha da obra ficam no passo Arte. Sem botões de tema. */
const _atelieLeg1 = V.atelie;
V.atelie = () => {
  let h = _atelieLeg1(); const p = P(); if (!p) return h;
  const at = p.passo === 'publicar' ? 'publicar' : p.passo === 'arte' ? 'arte' : 'escrever';
  if (at === 'escrever') {
    const leg = (h.match(/<div class="edlam" style="margin-top:10px"><div class="edlh"><b>Legenda do Instagram<\/b>[\s\S]*?<\/textarea><\/div>/) || [''])[0];
    h = h.replace(leg, '')
      .replace(/<span class="peq mut">Lâminas<\/span><button class="mini sec" data-edlam="menos"[^>]*>−<\/button><b>\d+<\/b><button class="mini sec" data-edlam="mais">\+<\/button>/, '')
      .replace(/<input id="edIdeia"[^>]*>/, '')
      .replace(/<div class="linha edpil">[\s\S]*?<\/div>\s*<\/div>\s*<div id="edTrilhos"/, '</div><div id="edTrilhos"')
      .replace(/<div class="edlams[\s\S]*?<span>Adicionar lâmina<\/span><\/button>/, '')
      .replace(/<div class="edlams[^"]*">[\s\S]*?<\/div>\s*(?=<div class="edlam" style)/, '');
    if (leg) h = h.replace('<div class="edtopo">', '<div class="edtopo">' + leg.replace('style="margin-top:10px"', 'style="margin:0 0 10px"').replace('<b>Legenda do Instagram</b>', '<b>Comece pela legenda</b>').replace(/rows="5"/, 'rows="8"').replace(/placeholder="[^"]*"/, 'placeholder="Escreva aqui a legenda do post. Enquanto você escreve, os trechos, as emoções e as obras sugeridas vão aparecendo e mudando."'));
    /* obras ficam no passo Arte */
    h = h.replace(/<section class="pan">(?:(?!<\/section>)[\s\S])*?(Do acervo:|<h2>Obras de referência|Eixo arquetípico do texto)[\s\S]*?<\/section>/g, '')
      .replace(/data-act="analisar">Escolher obra →<\/button>/, 'data-act="passo" data-v="arte">Próximo: Arte →</button>');
  }
  if (at === 'arte' && p.formato !== 'unico') {
    const n = p.slides.length;
    const aviso = typeof lamCurtas === 'function' && lamCurtas(p) ? `<p class="peq mut" style="margin:0 0 8px">O trecho tem ${p.citacao.texto.length.toLocaleString('pt-BR')} caracteres e não cabe inteiro nas lâminas: elas levam só o começo. O trecho inteiro, com a fonte, está na legenda. Escolha nas lâminas a parte que quer na arte.</p>` : '';
    h = h.replace(/(<h2>Lâminas e enquadramento<\/h2>(?:<\/div>)?)/, `$1<div class="linha" style="gap:8px;margin-bottom:8px"><span class="peq mut">Quantas lâminas</span><button class="mini sec" data-act="carTira" title="Tirar a última lâmina" data-i="${n - 1}" ${n < 2 ? 'disabled' : ''}>−</button><b>${n}</b><button class="mini sec" data-act="carAdd" title="Acrescentar uma lâmina" data-i="${n - 1}">+</button></div>${aviso}`);
  }
  return h;
};
/* a legenda manda: vira o texto do post enquanto ele não escreve um texto à parte */
const _txPostLeg = textoDoPost;
textoDoPost = p => { const t = _txPostLeg(p); return p.legendaManual && p.legenda ? [p.legenda, t].filter(Boolean).join('. ') : t; };
let _legT, _legCompondo = false, _legMouse = false;
/* não redesenha no meio de um acento composto nem enquanto ele arrasta o mouse para selecionar */
document.addEventListener('compositionstart', e => { if (e.target.id === 'edLeg') _legCompondo = true; }, true);
document.addEventListener('compositionend', e => { if (e.target.id === 'edLeg') _legCompondo = false; }, true);
document.addEventListener('pointerdown', e => { if (e.target.id === 'edLeg') _legMouse = true; }, true);
window.addEventListener('pointerup', () => { _legMouse = false; }, true);
const legAgenda = (ms = 1200) => { clearTimeout(_legT); _legT = setTimeout(() => { const el = document.getElementById('edLeg'); if (!el || document.activeElement !== el || view !== 'atelie') return;
  if (_legCompondo || _legMouse) return legAgenda(400);
  /* o mesmo campo volta para o lugar com cursor, seleção e rolagem (estavel.js) */
  save(); render(); }, ms); };
document.addEventListener('input', e => {
  if (e.target.id !== 'edLeg' || view !== 'atelie') return; const p = P(); if (!p) return;
  if (!p.texto || p.textoDaLeg) { p.texto = e.target.value; p.textoDaLeg = true; }
  legAgenda();
});

/* séries: saem do Escrever; a série é escolhida (ou criada) só ao criar um post novo */
const _atelieSerie = V.atelie;
V.atelie = () => _atelieSerie().replace(/<div class="linha" style="margin-bottom:10px"><label for="serie"[\s\S]*?<\/select>(?:<button[^>]*data-act="fixaSerie"[\s\S]*?<\/button>)?<\/div>/, '');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="novo"]'); if (!b) return;
  e.stopImmediatePropagation(); e.preventDefault();
  document.querySelector('.novomenu')?.remove();
  const ser = S.perfil.series || [], r = b.getBoundingClientRect();
  document.body.insertAdjacentHTML('beforeend', `<div class="novomenu" style="position:fixed;top:${r.bottom + 6}px;left:${Math.max(8, r.right - 260)}px;width:260px;z-index:99;background:var(--pan,#1d1b19);border:1px solid var(--lin,#3a352e);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:4px;box-shadow:0 8px 24px rgba(0,0,0,.4)">
    <b class="peq mut" style="padding:2px 6px">Novo post</b>
    <button data-novo="">Post avulso</button>${ser.map(x => `<button data-novo="${esc(x)}">Série: ${esc(x)}</button>`).join('')}
    <button class="sec" data-novo-serie="1">+ Criar uma série nova</button></div>`);
}, true);
document.addEventListener('click', e => {
  const m = e.target.closest('.novomenu'); if (!m) { if (!e.target.closest('[data-act="novo"]')) document.querySelector('.novomenu')?.remove(); return; }
  const b = e.target.closest('button'); if (!b) return;
  let s = b.dataset.novo;
  if (b.dataset.novoSerie) { b.outerHTML = '<div class="linha" style="gap:4px"><input id="novoSerieNome" placeholder="Nome da série" style="flex:1"><button data-novo-ok="1">Criar</button></div>'; document.getElementById('novoSerieNome')?.focus(); return; }
  if (b.dataset.novoOk) { s = (document.getElementById('novoSerieNome')?.value || '').trim(); if (!s) return; S.perfil.series = [...new Set([...(S.perfil.series || []), s])]; }
  if (s === undefined) return;
  m.remove(); const n = novoPost(); if (s) { n.serie = s; try { aplicarSerie(n); } catch (x) {} } S.posts.unshift(n); S.atual = n.id; save(); ir('atelie');
});
