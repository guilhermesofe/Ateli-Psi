/* legenda original do primeiro post publicado */
const LEG_POST1 = "Os segredos podem desempenhar diversas funções no ambiente familiar. Podem ser mantidos em razão da culpa ou da vergonha diante das possíveis consequências de sua revelação. Podem também representar uma forma de individuação, na qual aquele que detém o segredo se diferencia dos demais familiares por \"saber algo que os outros não sabem\".\nAlém disso, os segredos podem estabelecer barreiras entre os membros da família: aqueles que sabem e aqueles que não sabem. Seu peso pode ser tão significativo que chega a ser utilizado como instrumento de controle e coerção em momentos de crise: \"Se você fizer X, contarei a Y aquilo que sei\".\nIndependentemente de sua natureza ou função, os segredos exigem um enorme investimento de energia psíquica para serem mantidos e, muitas vezes, estão associados a algum tipo de estigma. Existem estigmas relacionados à sexualidade, à identidade de gênero, à saúde mental ou física, à infidelidade conjugal, às dívidas, ao desemprego, entre tantos outros aspectos da experiência humana.\nJung chamava a atenção para o potencial dissociativo dos segredos pessoais sobre a consciência, bem como para sua possível manifestação por meio de sintomas e sonhos perturbadores. Aquilo que é negado e mantido isolado da consciência pode adquirir autonomia na vida psíquica, manifestando-se de maneiras que escapam ao controle consciente. Além disso, quanto mais experiências secretas o indivíduo carrega, maior pode ser seu isolamento em relação aos outros, tornando-o mais suscetível ao sofrimento psíquico.\nA psicoterapia oferece um espaço protegido de escuta, no qual psicoterapeuta e paciente constroem, conjuntamente, uma relação de confiança e acolhimento. Nesse espaço, a revelação pode encontrar condições para acontecer, seja no próprio processo terapêutico ou, quando desejado e possível, também fora dele.\nÉ importante lembrar que a elaboração de um segredo exige tempo e deve acontecer de maneira consciente, respeitosa e cuidadosa. No contexto dos casais e das famílias, o psicoterapeuta também pode auxiliar na construção de caminhos para lidar com aquilo que permanece oculto.\nO que permanece em segredo nem sempre precisa ser revelado, mas pode precisar ser escutado, compreendido e elaborado.\nProcure ajuda!\nPsicoterapia individual, familiar e de casal.\nAtendimentos online ou presenciais em Juiz de Fora – MG.\n\nReferências:\nObras Completas 16/1: A Prática da Psicoterapia, Carl Gustav Jung, 2013.\nObras Completas 16/2: Ab-reação, Análise dos Sonhos e Transferência, Carl Gustav Jung, 2012.\nObras Completas 18/2: A Vida Simbólica, Carl Gustav Jung, 2012.\nOs Segredos na Família e na Terapia Familiar, Evan Imber Black, 1994.";
/* Ateliê Psi · Fluxo unificado (análise das telas): 4 passos Escrever → Arte → Montar → Publicar,
   trancar/excluir post, feed sem atalho externo, confirmações na agenda. Carregado por último. */
const PASSOS4 = [['escrever', 'Escrever'], ['arte', 'Arte'], ['montar', 'Montar'], ['publicar', 'Publicar']];
const barra4 = (at) => `<div class="passos">${PASSOS4.map(([k, n], j) => `<button data-act="passo" data-v="${k}" class="${k === at ? 'on' : ''}"><i>${j + 1}</i>${n}</button>`).join('<span class="seta">→</span>')}</div>`;

/* Ateliê: barra de 4 passos e "Próximo" coerente */
const _atelieFx = V.atelie;
V.atelie = () => {
  let h = _atelieFx(); const p = P(); if (!p?.texto) return h;
  const at = p.passo === 'publicar' ? 'publicar' : p.passo === 'arte' ? 'arte' : 'escrever';
  h = h.replace(/<div class="passos">[\s\S]*?<\/div>/, barra4(at))
    .replace(/<button class="pri" data-act="passo" data-v="publicar">Próximo: Publicar →<\/button>/, '<button class="pri" data-act="passo" data-v="montar">Próximo: Montar →</button>')
    .replace(/<button class="mini sec" data-act="refLeg" title="Refazer com os dados atuais">↻ Refazer<\/button>/, '<button class="mini sec" data-act="refLeg" title="Escreve a legenda de novo com o texto, a obra e o trecho atuais">Gerar legenda de novo</button>');
  if (at === 'arte') {
    const cam = p.caminho || 'acervo', ehObra = x => /<h2>Obras de referência|Do acervo:|Eixo arquetípico do texto/.test(x), ehGem = x => /<h2>Direção artística/.test(x);
    const soDirs = (x, prog) => x.replace(/<button class="dir[^"]*"[^>]*>[\s\S]*?<\/button>/g, bt => { const k = (bt.match(/data-pint="([^|"]*)/) || [])[1]; return (k === 'col' || k === 'man') === prog ? bt : ''; });
    h = h.replace(/<section class="pan">[\s\S]*?<\/section>/g, x => {
      if (cam === 'gemini' && ehObra(x)) return '';
      if (cam !== 'gemini' && /<h2>Roteiro para o Gemini/.test(x)) return '';
      if (ehGem(x)) return cam === 'gemini' ? estilos8(soDirs(x, false), p).replace('<h2>Direção artística</h2>', '<h2>① Estilo da imagem no Gemini</h2>')
        : '';
      return x; });
    /* ele quase não usa o Gemini (Arthur, 30/12): no caminho normal, só um link discreto; tudo do Gemini fica dentro dele */
    const sel = cam === 'gemini' ? '<div class="fxcam"><div class="fxgem"><b>Imagem criada no Gemini</b><span class="peq mut">Escolha o estilo, copie o pedido, cole no Gemini e traga a imagem pronta.</span></div><button data-act="fxCam" data-v="acervo">← Voltar às obras do acervo</button></div>'
      : '<div class="fxcam"><button class="fxlink" data-act="fxCam" data-v="gemini" title="Em vez de uma obra do acervo, uma imagem nova feita no Gemini">Não quer uma obra do acervo, ou nenhuma serve? Criar a imagem no Gemini →</button></div>';
    h = h.replace(/(<div class="passos">[\s\S]*?<\/div>)/, '$1' + sel);
  }
  if (at === 'publicar') h += `<section class="pan fxfim"><h2>Finalizar</h2><div class="linha">
    <button class="pri" data-act="fxInsta" title="Salva as imagens na pasta, copia a legenda e abre o Instagram numa janela do próprio programa, ao lado">1. Preparar e abrir o Instagram</button>
    ${p.trancado ? '<button class="sec" data-act="fxDestrancar">Destrancar edição</button>' : '<button class="sec" data-act="fxTrancar" title="Deixa texto, arte e montagem só para leitura, sem marcar como publicado">Só trancar a edição</button>'}</div>
    ${p.trancado ? '<p class="peq mut" style="margin-top:8px">Post trancado: texto, arte e montagem ficam só para leitura.</p>' : ''}</section>`;
  return h;
};
/* Montagem: mesma barra, passo 3 */
const _montFx = V.montagem;
V.montagem = () => _montFx().replace(/(<div class="topo">[\s\S]*?)(?=<div class="mont\b|<div class="vazio)/, (m, t) => t + barra4('montar')) /* a barra fica abaixo do título, como nos outros passos: não pula de lugar */
 .replace(/(<button class="pri" data-act="abrirEditor">[^<]*<\/button>)/, '$1<button data-act="fxTrocar" title="Escolher outra obra no passo Arte">Trocar obra</button>');

/* cliques (fase de captura: decide antes dos tratadores antigos) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, p = P();
  const para = () => { e.stopImmediatePropagation(); e.preventDefault(); };
  if (a === 'passo') {
    para(); const t = document.getElementById('texto'); if (t && !p.trancado) p.texto = t.value;
    if (b.dataset.v === 'montar') { save(); return ir('montagem'); }
    p.passo = b.dataset.v; save(); return view === 'atelie' ? (render(), document.getElementById('view')?.scrollTo?.(0, 0)) : ir('atelie');
  }
  if (a === 'fxTrancar') { para(); p.trancado = true; save(); return render(); }
  if (a === 'fxDestrancar') { para(); p.trancado = false; save(); return render(); }
  if (a === 'fxCam') { para(); return trocaCaminho(p, b.dataset.v).then(() => { if (!p.legendaManual && p.temas?.length) p.legenda = gerarLegenda(p); save(); return render(); }); }
  if (a === 'fxGemini') { para(); return abrir('gemini', 'https://gemini.google.com/app', 'Gemini'); }
  if (a === 'fxTrocar') { para(); p.passo = 'arte'; p.caminho = 'acervo'; save(); return ir('atelie'); }
  if (a === 'fxCar') { para(); const cel = b.closest('.cel'), q = S.posts.find(x => x.id === cel.dataset.id), n = q.slides.length, i = ((+cel.dataset.i || 0) + +b.dataset.d + n) % n;
    cel.dataset.i = i; cel.querySelectorAll('.fxdots i').forEach((d, j) => d.classList.toggle('on', j === i)); desenhar(cel.querySelector('canvas'), q, i, .5); return; }
  if (a === 'abrePost' && view === 'feed' && typeof igAbre === 'function') { para(); return igAbre(b.dataset.id); }
  if (a === 'fxFechaVer') { para(); return fxFecha(); }
  if (a === 'fxInsta' && (P()?.legenda || '').length > 2200 && !confirm(`A legenda tem ${P().legenda.length} caracteres; o Instagram aceita 2.200 e corta o resto. Continuar mesmo assim?`)) return;
  if (a === 'fxInsta') { para(); /* prepara tudo: salva as imagens, copia a legenda, abre a pasta e o Instagram */
    (async () => {
      /* a legenda vai primeiro: o clique ainda está "quente", e o navegador só deixa copiar logo depois dele */
      let cop = true; try { await navigator.clipboard.writeText(p.legenda || ''); } catch (er) { cop = false; }
      try { if (!await exportar(p, p.formato === 'unico' ? [0] : p.slides.map((_, i) => i))) return; /* o próprio exportar já avisou o erro */ } catch (er) { return toast('Não consegui salvar as imagens: ' + (er?.message || er) + '. O Instagram não foi aberto.'); }
      if (typeof T !== 'undefined' && T) { try { await inv('abrir_pasta'); } catch (er) {} }
      toast(cop ? 'Imagens salvas e legenda copiada. No Instagram: + Criar › arraste as imagens da pasta › cole a legenda (Ctrl+V)'
        : 'Imagens salvas, mas a legenda não foi copiada. Selecione o texto dela aqui e use Ctrl+C antes de colar no Instagram.');
      abrir('instagram', 'https://www.instagram.com/', 'Instagram'); })(); return; }
  if (a === 'fxExcluir') {
    para(); if (!confirm('Excluir este post? Isso não pode ser desfeito.')) return;
    S.posts = S.posts.filter(x => x.id !== p.id); S.atual = S.posts[0]?.id; save(); return ir('inicio');
  }
  if (a === 'desagendar' && !confirm('Tirar este post da agenda?')) return para();
  /* post trancado: a trava vale só para os campos e botões dos passos; navegar entre posts e lâminas (setas, lista, Novo post) continua livre */
  const navLivre = typeof TRAVA_OK !== 'undefined' && (b.matches(TRAVA_OK) || !!b.closest(TRAVA_OK));
  if (p?.trancado && (view === 'atelie' || view === 'montagem') && !navLivre && !/^(passo|fxDes|fxIns|fxExc|cop|abrir|ficha|fechar|postPassa|postLista|postEscolhe|postExclui|novo|slot)/.test(a)) { para(); toast('Post trancado. Destranque em Publicar para editar.'); }
}, true);

/* render: sem subabas em Criar/Início, feed enxuto, trava de leitura */
const _renderFx = render;
render = function (...r) {
  const out = _renderFx.apply(this, r), el = document.getElementById('view'); if (!el) return out;
  if (['atelie', 'montagem', 'inicio', 'agenda'].includes(view)) el.querySelector('.subabas')?.remove();
  if (view === 'feed') {
    el.querySelector('[data-act="perfilReal"]')?.remove();
    el.querySelectorAll('canvas[data-capa]').forEach(c => {
      const q = S.posts.find(x => x.id === c.dataset.capa); if (q?.status === 'publicado' && !c.parentElement.querySelector('.fxpub')) c.insertAdjacentHTML('afterend', '<span class="fxpub">Publicado</span>');
    });
    el.querySelectorAll('.cel[data-id]').forEach(cel => {
      const q = S.posts.find(x => x.id === cel.dataset.id); if (!q || cel.querySelector('.fxset')) return;
      if (q.slides.length > 1) { const cr = cel.querySelector('.car'); if (cr) cr.hidden = true; cel.dataset.i = 0;
        cel.insertAdjacentHTML('beforeend', `<button class="fxset e" data-act="fxCar" data-d="-1" title="Anterior">‹</button><button class="fxset d" data-act="fxCar" data-d="1" title="Próxima">›</button><span class="fxdots">${q.slides.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span>`); }
      else cel.insertAdjacentHTML('beforeend', '<span class="fxset" hidden></span>');
    });
    if (!el.querySelector('.fxbus')) {
      const tem = x => x.status === 'publicado' || (x.texto || '').trim() || (x.legenda || '').trim() || x.slides.some(s => (s.texto || '').trim());
      const ch = x => x.data || (x.status === 'publicado' ? '0000' : '9999');
      const ord = [...S.posts].filter(tem).sort((a, b) => ch(b).localeCompare(ch(a)) || b.criado - a.criado), ult = ord.slice(0, 9);
      const conta = f => Object.entries(ult.reduce((m, x) => { const k = f(x); if (k) m[k] = (m[k] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const fases = typeof faseDoPost === 'function' ? conta(x => { try { const t = x.texto || x.legenda || ''; if (!t.trim()) return ''; return faseDoPost({ ...x, texto: t }, x.status === 'publicado' && !x.texto ? [] : (x.pal || []).slice(0, 4))?.f?.n; } catch { return ''; } }) : [];
      const ser = conta(x => x.serie);
      /* a série esquecida: a que está há mais posts sem aparecer (ou nunca apareceu) */
      const gap = s => { const i = ord.findIndex(x => x.serie === s); return i < 0 ? Infinity : i; };
      const gs = S.perfil.series.map(s => [s, gap(s)]), nenhuma = !ord.some(x => x.serie);
      /* primeiro a série já usada que sumiu há mais tempo; só depois uma que ele nunca usou */
      const esq = nenhuma ? null : gs.filter(x => x[1] >= 3 && x[1] < Infinity).sort((a, b) => b[1] - a[1])[0] || (ord.length >= 6 ? gs.find(x => x[1] === Infinity) : null);
      const sug = !ord.length ? 'crie ou importe posts para ver o equilíbrio do feed.'
        : nenhuma ? 'nenhum post tem série ainda. Clique em “＋ série” na capa de cada um para marcar.'
        : esq ? (esq[1] === Infinity ? `você ainda não usou a série “${esc(esq[0])}”.` : `a série “${esc(esq[0])}” não aparece há ${esq[1]} posts.`) + ` <button class="mini sec" data-act="novoSerie" data-s="${esc(esq[0])}">Criar post desta série</button>`
        : 'o feed está equilibrado entre as séries.';
      el.querySelector('.topo')?.insertAdjacentHTML('afterend', `<section class="pan fxbus"><h3>Bússola do feed <span class="peq mut">${ult.length === 1 ? 'último post' : `últimos ${ult.length} posts`}</span></h3>
        ${ord.length ? `<p class="peq" title="Lido no texto e na legenda de cada post e nas cores dos posts criados aqui"><b>Clima dos posts:</b> ${fases.map(([k, n]) => `${esc(k)} (${n})`).join(' · ') || '—'}</p>
        <p class="peq"><b>Séries recentes:</b> ${ser.map(([k, n]) => `${esc(k)} (${n})`).join(' · ') || 'nenhum post em série'}</p>` : ''}
        <p class="peq"><b>Sugestão:</b> ${sug}</p></section>`);
    }
  }
  if (view === 'atelie') el.querySelectorAll('.dir').forEach(bt => {
    const c = bt.querySelector('canvas[data-pint]'), k = c?.dataset.pint.split('|')[0]; if (!['col', 'man'].includes(k) || bt.dataset.fxp) return; bt.dataset.fxp = 1;
    const T = { col: ['Colagem', 'Recortes da obra escolhida sobre uma cor lisa. Você ajusta formas, tamanhos e posição na Montagem.'],
      man: ['Mandala', 'O programa desenha uma mandala simbólica com as cores do post. Boa para variar o feed ou abrir uma série.'] }[k];
    bt.classList.add('fxprog'); const info = bt.querySelector('div'); if (info) info.innerHTML = `<b>${T[0]}</b><p class="peq mut">${T[1]}</p>`;
  });
  if (view === 'atelie' && typeof ampEstado !== 'undefined' && ampEstado === 'carregando' && el.querySelector('canvas[data-pint]')) setTimeout(() => view === 'atelie' && render(), 800);
  if (view === 'atelie') el.querySelectorAll('canvas[data-pint]').forEach(c => {
    const [k] = c.dataset.pint.split('|'), o = obraDoEstilo(k); if (!o || c.dataset.fxok) return; c.dataset.fxok = 1;
    const tmp = document.createElement('div'); tmp.innerHTML = miniObra(o.t, o); const im = tmp.firstElementChild; if (!im) return;
    im.classList.add('fxdirimg'); im.title = `Exemplo do estilo: ${o.t}, ${o.artista}${o.a ? ' (' + o.a + ')' : ''}`; c.style.display = "none"; c.after(im); setTimeout(() => { if (!im.isConnected || !im.naturalWidth) c.style.display = ""; }, 5000);
    const info = c.parentElement.querySelector('div'); if (info && MOVS[k]?.d && !info.querySelector('.fxdird')) info.insertAdjacentHTML('beforeend', `<p class="peq fxdird">${esc(MOVS[k].d)}</p><p class="peq mut fxdirex">ex.: ${esc(o.artista)}</p>`);
  });
  const pc = S.posts.find(x => x.id === S.atual);
  if (pc && (view === 'atelie' || view === 'montagem')) {
    const prog = (pc.caminho || 'acervo') !== 'gemini';
    el.querySelectorAll('[data-act=copSerie],[data-act=envSerie],[data-act=gemini],[data-act=copStory],[data-act=copReels],[data-act=copAtual],[data-act=envAtual],[data-act=trazerImg],[data-act=gerarImg],[data-act=copSl],[data-act=envSl]').forEach(x => { x.style.display = prog ? 'none' : ''; });
    el.querySelectorAll('label,summary').forEach(x => { const t = x.textContent;
      if (/^Prompt da imagem|^O que aparece nesta parte|^Cena \(em inglês/.test(t.trim())) { const alvo = x.tagName === 'SUMMARY' ? x.parentElement : x; alvo.style.display = prog ? 'none' : ''; let n = x.nextElementSibling; if (n && /^(DETAILS|INPUT)$/.test(n.tagName)) n.style.display = prog ? 'none' : ''; }
      if (/^Mais formatos \(Story/.test(t.trim())) x.parentElement.style.display = prog ? 'none' : ''; });
    /* coisas só do acervo somem no caminho do Gemini, e vice-versa */
    el.querySelectorAll('label').forEach(x => { if (/^(Obra desta lâmina|Como mostrar)/.test(x.textContent.trim())) x.style.display = prog ? '' : 'none'; });
    el.querySelectorAll('p.peq').forEach(x => { if (/^Para usar outra obra aqui/.test(x.textContent.trim())) x.style.display = prog ? '' : 'none'; });
    el.querySelectorAll('[data-act=fxTrocar]').forEach(x => { x.style.display = prog ? '' : 'none'; });
    el.querySelectorAll('[data-act=carModo]').forEach(x => { const seq = /sequ/i.test(x.textContent); x.style.display = prog && seq ? 'none' : ''; });
    const so = el.querySelector('.solta'); if (so && prog && !so.dataset.fx) { so.dataset.fx = 1; so.firstChild.textContent = 'Solte aqui uma imagem sua (opcional)'; }
  }
  const p = pc;
  if (p?.trancado && (view === 'atelie' || view === 'montagem')) el.querySelectorAll('textarea,input,select').forEach(x => x.disabled = true);
  return out;
};
/* atalhos globais saem da barra lateral: Gemini fica no passo Arte, Instagram no Publicar */
document.querySelector('.janelas')?.remove();

/* post importado: só visualização */
const fxFecha = () => { const v = document.querySelector('.fxver'); if (v) v.parentNode.removeChild(v); };
function fxVer(q) {
  fxFecha();
  const m = document.createElement('div'); m.className = 'fxver';
  m.innerHTML = `<div class="fxvbox"><canvas></canvas><div class="linha"><span class="chip">Publicado</span><span class="peq mut">Post importado do Instagram: só para ver.</span><button data-act="fxFechaVer" style="margin-left:auto">Fechar</button></div></div>`;
  m.addEventListener('click', e => { if (e.target === m) fxFecha(); }); document.body.appendChild(m); desenhar(m.querySelector('canvas'), q, 0, .6);
}

/* Direção artística: uma pintura real do estilo como miniatura (preferindo o 1º artista citado no estilo) */
const OBRA_ESTILO = {};
function obraDoEstilo(k) {
  if (k in OBRA_ESTILO) return OBRA_ESTILO[k];
  if (typeof AMP === 'undefined' || !AMP.length || !MOVS[k]) return null;
  const nomes = (MOVS[k].artistas || '').split(/,\s*/).map(x => norm(x).split(' ').pop());
  const cand = AMP.filter(o => o.f && o.q && (o.mov === k || nomes.some(n => n && norm(o.artista).endsWith(n))));
  cand.sort((a, b) => { const ia = nomes.findIndex(n => norm(a.artista).endsWith(n)), ib = nomes.findIndex(n => norm(b.artista).endsWith(n));
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || (b.desc ? 1 : 0) - (a.desc ? 1 : 0); });
  if (cand[0] && ampEstado !== "carregando") OBRA_ESTILO[k] = cand[0]; return cand[0] || null;
}

/* fileiras estilo Netflix: rodinha do mouse e arrastar deslizam para o lado */
(() => {
  const SEL = '.edfaixa,.seg.crow,.obras.nf,.edlams.car,.dirs.est8';
  /* a rodinha do mouse rola só a tela, na vertical; as fileiras andam para o lado arrastando ou pelas setas */
  let arr = null;
  document.addEventListener('pointerdown', e => { const f = e.target.closest?.(SEL); if (!f || e.button !== 0 || e.target.closest('input,textarea,select')) return; arr = { f, x: e.clientX, s: f.scrollLeft, mov: false }; });
  document.addEventListener('pointermove', e => { if (!arr) return; const d = e.clientX - arr.x; if (Math.abs(d) > 6) { arr.mov = true; arr.f.style.scrollSnapType = 'none'; arr.f.scrollLeft = arr.s - d; } });
  document.addEventListener('pointerup', () => { if (arr?.mov) { const f = arr.f; f.style.scrollSnapType = ''; const bloq = ev => { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', bloq, { capture: true, once: true }); setTimeout(() => document.removeEventListener('click', bloq, { capture: true }), 50); } arr = null; });
})();

document.addEventListener('click', e => { const b = e.target.closest('[data-acmov]'); if (!b) return; fA.m = b.dataset.acmov; render(); });
/* clicar numa cor da paleta do cartão = fundo do post (modelo sólido e afins) */
document.addEventListener('click', e => {
  const c = e.target.closest('.obra .slotcor .bolinha, .obra .slotcor .sw span'); if (!c) return;
  const p = P(); if (!p) return toast('Abra ou crie um post no Ateliê antes de escolher o fundo');
  const im = c.closest('.obra').querySelector('[data-amp]'), o = im ? AMP[+im.dataset.amp] : null; if (!o) return;
  const cor = getComputedStyle(c).backgroundColor.replace(/rgb\((\d+), (\d+), (\d+)\)/, (_, r, g, b) => '#' + [r, g, b].map(x => (+x).toString(16).padStart(2, '0')).join(''));
  usarFundo(p, { ...fundoDe(o), bg: cor }); toast(`Fundo ${cor} de "${o.t}" aplicado ao post`);
});
/* miniaturas: tira a margem branca que não é da obra e arredonda tondos (obras circulares) */
document.addEventListener('load', e => {
  const im = e.target; if (im.tagName !== 'IMG' || im.dataset.forma || !im.closest('#view .obra, .pvobra')) return;
  im.dataset.forma = '1';
  try {
    const N = 64, cv = document.createElement('canvas'); cv.width = cv.height = N; const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.drawImage(im, 0, 0, N, N); const d = cx.getImageData(0, 0, N, N).data, px = (x, y) => { const i = (y * N + x) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; };
    const branco = c => c[3] < 30 || (c[0] > 228 && c[1] > 228 && c[2] > 228);
    const cantos = [px(0, 0), px(N - 1, 0), px(0, N - 1), px(N - 1, N - 1)]; if (!cantos.every(branco)) return;
    const linhaB = y => { let b = 0; for (let x = 0; x < N; x++) b += branco(px(x, y)); return b / N; }, colB = x => { let b = 0; for (let y = 0; y < N; y++) b += branco(px(x, y)); return b / N; };
    let t = 0, bo = N - 1, l = 0, r = N - 1; while (t < N / 2 && linhaB(t) > .97) t++; while (bo > N / 2 && linhaB(bo) > .97) bo--; while (l < N / 2 && colB(l) > .97) l++; while (r > N / 2 && colB(r) > .97) r--;
    const w = r - l + 1, h = bo - t + 1, mx = (l + r) >> 1, my = (t + bo) >> 1;
    const redondo = branco(px(l + 1, t + 1)) && branco(px(r - 1, bo - 1)) && !branco(px(mx, t + 1)) && !branco(px(l + 1, my)) && !branco(px(mx, my)) && Math.abs(w - h) < N * .12;
    if (t + (N - 1 - bo) + l + (N - 1 - r) > 2) { const f = v => (v / N * 100).toFixed(1) + '%'; im.style.objectViewBox = `inset(${f(t)} ${f(N - 1 - r)} ${f(N - 1 - bo)} ${f(l)})`; im.style.aspectRatio = `${w * im.naturalWidth} / ${h * im.naturalHeight}`; im.style.height = 'auto'; }
    if (redondo) { im.style.borderRadius = '50%'; im.style.aspectRatio = '1'; im.style.width = 'auto'; im.style.maxWidth = '100%'; im.style.margin = '0 auto'; im.style.display = 'block'; }
  } catch (er) { /* imagem sem permissão de leitura: fica como está */ }
}, true);
/* perfil oficial do Instagram */
if (S?.perfil && !S.perfil.usuario) { S.perfil.usuario = 'psi.arthurrincof'; save(); }
/* foto do perfil (fica só neste computador) */
document.addEventListener('click', e => {
  if (!e.target.closest('[data-act="fotoPerfil"]')) return;
  const inp = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*' });
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const im = new Image(); im.onload = () => {
    const n = 320, cv = Object.assign(document.createElement('canvas'), { width: n, height: n }), k = Math.min(im.width, im.height);
    cv.getContext('2d').drawImage(im, (im.width - k) / 2, (im.height - k) / 2, k, k, 0, 0, n, n);
    S.perfil.foto = cv.toDataURL('image/jpeg', .88); save(); URL.revokeObjectURL(im.src); render(); toast('Foto do perfil atualizada');
  }; im.src = URL.createObjectURL(f); };
  inp.click();
});
/* simulador do perfil: números e bio iguais aos do Instagram */
document.addEventListener('click', e => {
  const n = e.target.closest('[data-act="igNum"]');
  if (n) { const v = prompt(`Quantos ${n.dataset.k} o perfil tem hoje?`, S.perfil[n.dataset.k] ?? ''); if (v != null) { S.perfil[n.dataset.k] = v.trim(); save(); render(); } return; }
  if (e.target.closest('[data-act="igBio"]')) { const v = prompt('Bio exatamente como no Instagram (use | para quebrar linha):', (S.perfil.bioIG || '').replace(/\n/g, ' | ')); if (v == null) return;
    const l = prompt('Link da bio (opcional, ex.: wa.me/55…):', S.perfil.linkIG || ''); S.perfil.bioIG = v.split('|').map(x => x.trim()).join('\n'); if (l != null) S.perfil.linkIG = l.trim(); save(); render(); }
});
if (S?.perfil && S.perfil.bioIG == null) { S.perfil.bioIG = 'Psicólogo - CRP 04/87503\n🐚 Abordagem Junguiana'; save(); }
/* perfil oficial embutido: foto e o 1º post (carrossel de 6 lâminas, na ordem do Instagram) */
(async () => {
  try {
    const blob = async u => (await fetch(u)).blob();
    if (!S.perfil.foto) { const b = await blob('perfil/foto.avif'); const im = await createImageBitmap(b); const n = 320, k = Math.min(im.width, im.height), cv = Object.assign(document.createElement('canvas'), { width: n, height: n });
      cv.getContext('2d').drawImage(im, (im.width - k) / 2, (im.height - k) / 2, k, k, 0, 0, n, n); S.perfil.foto = cv.toDataURL('image/jpeg', .88); }
    if (S.perfil.linkIG == null) S.perfil.linkIG = 'wa.me/553299671826 e 1 outra pessoa';
    if (!S.perfil.post1) {
      const n = novoPost(); n.status = 'publicado'; n.criado = Date.now() - 2e9; n.texto = ''; n.formato = 'carrossel'; n.carModo = 'sequencia'; n.publicadoEm = '';
      n.slides = Array.from({ length: 6 }, () => ({ tipo: 'Publicado', texto: '', cena: '', simb: '', layout: LAY('base') }));
      for (let i = 0; i < 6; i++) await setImg(`img:${n.id}:${i}`, await blob(`perfil/0${i + 1}-carrossel.jpg`));
      S.posts.push(n); S.perfil.post1 = n.id; S.perfil.post1v = 2; n.legenda = LEG_POST1; n.legendaManual = true;
    }
    if ((S.perfil.post1v3 || 0) < 1) { const n1 = S.posts.find(x => x.id === S.perfil.post1); if (n1 && !n1.legendaEditada) { n1.legenda = LEG_POST1; n1.legendaManual = true; } S.perfil.post1v3 = 1; }
    if ((S.perfil.post1v || 1) < 2) { /* ordem corrigida do primeiro post: recarrega as imagens embutidas */
      const id = S.perfil.post1; for (let i = 0; i < 6; i++) { await setImg(`img:${id}:${i}`, await blob(`perfil/0${i + 1}-carrossel.jpg`)); IMG.delete?.(`img:${id}:${i}`); }
      S.perfil.post1v = 2;
    }
    save(); if (typeof view !== 'undefined' && view === 'feed') render();
  } catch (er) { console.warn('perfil embutido', er); }
})();
/* contador de caracteres de cada lâmina: âmbar quando passa do que cabe bem na arte */
document.addEventListener('input', e => { const t = e.target; if (!t.matches?.('textarea[data-edtx]')) return; const c = t.parentElement.querySelector('.edcont'); if (!c) return; const n = t.value.length; c.textContent = n + ' caracteres' + (n > 220 ? ' · longo para uma lâmina' : ''); c.classList.toggle('longo', n > 220); });
/* prévia ao vivo: cada lâmina desenhada como vai ficar, atualizada enquanto se digita */
const edPrevDesenha = async (c) => { const p = P(); if (!p || !c.isConnected) return; const i = +c.dataset.prev; try { if (p.slides?.[i]) await desenhar(c, p, i, .2); } catch (er) {} c.dataset.ok = 1; };
new MutationObserver(() => document.querySelectorAll('canvas.edprev:not([data-ok])').forEach(edPrevDesenha)).observe(document.body, { childList: true, subtree: true });
let edPrevT = null;
document.addEventListener('input', e => { if (!e.target.matches?.('textarea[data-edtx]')) return; const i = e.target.dataset.edtx; clearTimeout(edPrevT);
  edPrevT = setTimeout(() => { const p = P(); if (p?.slides?.[+i]) p.slides[+i].texto = e.target.value; const c = document.querySelector(`canvas.edprev[data-prev="${i}"]`); if (c) edPrevDesenha(c); }, 350); });
/* roteiro do Gemini entra nos prompts de imagem */
for (const nome of ['promptSlide', 'promptCarrossel', 'promptSequencia', 'promptSerie']) {
  const orig = window[nome]; if (typeof orig !== 'function') continue;
  window[nome] = function (p, ...r) { const out = orig.call(this, p, ...r); const c = (p?.conceitoGem || '').trim(); return c && !out.includes('Conceitos que a imagem deve evocar') ? `${out}\nConceitos que a imagem deve evocar (anotações do psicólogo; traduza a ideia em imagem, nunca escreva texto na imagem):\n${c}` : out; };
}

/* contador ao vivo da legenda: limite do Instagram é 2.200 caracteres */
function legConta(t) {
  let c = t.nextElementSibling?.classList?.contains('legcont') ? t.nextElementSibling : null;
  if (!c) { c = document.createElement('div'); c.className = 'legcont mut peq'; t.after(c); }
  const n = t.value.length, tx = `${n.toLocaleString('pt-BR')} / 2.200 caracteres` + (n > 2200 ? ` · passou ${n - 2200}: o Instagram corta o excesso` : n > 2000 ? ' · perto do limite' : ''); if (c.textContent !== tx) c.textContent = tx;
  c.style.color = n > 2200 ? '#a3302a' : n > 2000 ? '#a86b12' : '';
}
document.addEventListener('input', e => { if (e.target.matches?.('#edLeg, #legenda')) legConta(e.target); });
new MutationObserver(() => document.querySelectorAll('#edLeg, #legenda').forEach(legConta)).observe(document.body, { childList: true, subtree: true });

/* ① Estilo no Gemini: as 3 sugestões (★) e, ao lado, os demais estilos numa fileira deslizante */
function estilos8(x, p) {
  const sug = (p.dirs || []).map(d => d.base), on = k => (p.dirSel == null || p.dirSel < 0) && p.base === k;
  x = x.replace(/<div class="dirs">/, '<div class="dirs est8">').replace(/(<button class="dir[^"]*"[^>]*>[\s\S]*?<b>)/g, '$1<span class="etsug">Sugerido</span>');
  const extra = Object.entries(MOVS).filter(([k]) => !['col', 'man'].includes(k) && !sug.includes(k))
    .map(([k, m]) => `<button class="dir ${on(k) ? 'on' : ''}" data-act="fxEst" data-v="${k}"><canvas data-pint="${k}|${k}|9"></canvas><div><b>${esc(m.n)}</b><span class="peq mut">outro estilo</span></div></button>`).join('');
  return x.replace(/(<div class="dirs est8">(?:\s*<button[\s\S]*?<\/button>)*)(\s*<\/div>)/, (_, a, b) => a + extra + b)
    .replace('<div class="dirs est8">', '<p class="peq mut" style="margin:0 0 8px">Sugeridos pelo texto primeiro · deslize para ver os outros estilos</p><div class="dirs est8">');
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-act=fxEst]'); if (!b) return; e.stopPropagation(); e.preventDefault();
  const p = P(), k = b.dataset.v; if (!p) return;
  if (p.caminho === 'gemini') { p.dirSel = -1; return estiloGem(p, k, k); }
  p.dirSel = -1; p.base = k; p.toque = k; p.slides = gerarSlides(p); p.pal = palDe(k, k);
  p.obras = sugerirObras(p.temas, k, k, 1); p.legenda = gerarLegenda(p); save(); render();
}, true);
