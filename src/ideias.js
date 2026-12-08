/* Ateliê Psi · "Estou sem ideia": o programa sugere de onde partir */

/* [mês (1-12), dia ou 0 (mês todo), nome, temas, intenção, desc, cuidado] */
const DATAS = [
  [1, 0, 'Janeiro Branco', 'cura autoconhecimento', 'convidar', 'Campanha de saúde mental: começar o ano olhando para dentro, não só para metas.'],
  [3, 8, 'Dia Internacional da Mulher', 'anima liberdade', 'refletir', 'O feminino além dos papéis: força, vulnerabilidade e escolha.'],
  [5, -2, 'Dia das Mães (2º domingo de maio)', 'mae amor', 'acolher', 'A mãe real e a mãe interior; o cuidado que recebemos e o que aprendemos a dar.'],
  [5, 18, 'Dia Nacional de Combate ao Abuso e à Exploração Sexual de Crianças', 'crianca cura', 'acolher', 'Proteção da infância e escuta.', 'Tema sensível: sem detalhes de violência; indique canais de denúncia (Disque 100).'],
  [6, 12, 'Dia dos Namorados', 'amor desejo', 'refletir', 'O amor como encontro de duas pessoas inteiras, não de duas metades.'],
  [7, 26, 'Dia dos Avós', 'tempo mae', 'acolher', 'A sabedoria do tempo, a memória da família e o lugar dos mais velhos.'],
  [8, -2, 'Dia dos Pais (2º domingo de agosto)', 'mae autoconhecimento', 'refletir', 'O pai real e o pai interior: lei, direção, presença e ausência.'],
  [8, 27, 'Dia do Psicólogo', 'cura', 'explicar', 'O que acontece numa sessão de psicoterapia, em palavras simples.'],
  [9, 0, 'Setembro Amarelo', 'cura alma solidao', 'acolher', 'Prevenção do suicídio: falar abre caminhos.', 'Tema sensível: nunca descreva métodos; fale de esperança e ajuda; inclua o CVV (188, ligação gratuita, 24 h) e o SAMU 192.'],
  [10, 1, 'Dia Internacional da Pessoa Idosa', 'tempo alma', 'inspirar', 'Envelhecer com sentido: a tarde da vida tem tarefas próprias.'],
  [10, 10, 'Dia Mundial da Saúde Mental', 'cura', 'normalizar', 'Cuidar da mente é tão comum quanto cuidar do corpo.'],
  [10, 12, 'Dia das Crianças', 'crianca criatividade', 'inspirar', 'A criança interior: brincar, curiosidade e espontaneidade.'],
  [11, 2, 'Finados', 'morte tempo', 'acolher', 'O luto, a saudade e o que permanece de quem partiu.'],
  [12, 0, 'Fim de ano', 'tempo transformacao', 'refletir', 'Balanço do ano: o que fica, o que se transforma, o que se deixa ir.']
];
function datasProximas(hoje = new Date()) {
  const out = [];
  for (const d of DATAS) {
    let dt;
    if (d[1] === 0) { dt = new Date(hoje.getFullYear(), d[0] - 1, 1); if (hoje.getMonth() === d[0] - 1) dt = hoje; }
    else if (d[1] < 0) { dt = new Date(hoje.getFullYear(), d[0] - 1, 1); let dom = 0; while (true) { if (dt.getDay() === 0 && ++dom === -d[1]) break; dt.setDate(dt.getDate() + 1); } }
    else dt = new Date(hoje.getFullYear(), d[0] - 1, d[1]);
    if (dt < new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) && !(d[1] === 0 && hoje.getMonth() === d[0] - 1)) dt.setFullYear(dt.getFullYear() + 1);
    const dias = Math.round((dt - hoje) / 864e5); if (dias <= 45) out.push({ d, dias, dt });
  }
  return out.sort((a, b) => a.dias - b.dias);
}
const sorteia = l => l[Math.floor(Math.random() * l.length)];

async function gerarIdeias() {
  const ideias = [];
  /* 1. datas e campanhas */
  for (const { d, dias } of datasProximas().slice(0, 2)) ideias.push({ fonte: dias <= 0 ? 'Agora' : `Em ${dias} dia${dias === 1 ? '' : 's'}`, titulo: d[2], desc: d[5], int: d[4], temas: d[3], cuidado: d[6] || '' });
  /* 2. temas pouco usados no feed */
  const uso = {}; Object.keys(TEMAS).forEach(k => uso[k] = 0); S.posts.forEach(p => (p.temas || []).slice(0, 2).forEach(k => uso[k] = (uso[k] || 0) + 1));
  const poucos = Object.keys(TEMAS).sort((a, b) => uso[a] - uso[b] || Math.random() - .5).slice(0, 6);
  const k1 = sorteia(poucos), c1 = JUNG_CONCEITOS.find(c => c[1].split(' ').includes(k1));
  ideias.push({ fonte: 'Equilíbrio do feed', titulo: TEMAS[k1].n, desc: `Falar de ${TEMAS[k1].n.toLowerCase()}${c1 ? ' a partir do conceito de ' + c1[0].toLowerCase() : ''}. ${(COTIDIANO[k1] || [])[0] || ''}`, int: 'explicar', temas: k1, pens: c1?.[4] || '' });
  /* 3. próxima peça de uma série */
  const series = S.perfil.series.filter(s => cfgSerie(s).tipo !== 'livre');
  if (series.length) { const s = sorteia(series), c = cfgSerie(s), n = S.posts.filter(p => p.serie === s).length;
    const tema = c.tipo === 'tema' ? c.valor : c.tipo === 'simbolo' ? (SIMBOLOS.find(x => x[0] === c.valor)?.[2].split(' ')[0] || '') : '';
    ideias.push({ fonte: 'Série', titulo: `${s} · nº ${n + 1}`, desc: `Próximo post da série "${s}" (${SERIE_TIPOS[c.tipo][0].toLowerCase()}${nomeValor(c) ? ': ' + nomeValor(c) : ''}).`, int: 'refletir', temas: tema, serie: s }); }
  /* 4. uma frase dos livros dele */
  try { await carregaLivros(); if (LIVROS.length) { const k = sorteia(poucos); const R = await buscarTema(TEMAS[k].n + ' ' + TEMAS[k].kw.slice(0, 4).join(' ')); const r = R.trechos[Math.floor(Math.random() * Math.min(6, R.trechos.length))];
    if (r) { const f = frasesDoTrecho(r.d, R.pesos, 1)[0]; if (f) ideias.push({ fonte: 'Dos seus livros', titulo: `${r.d.l.autor || 'Jung'}, ${r.d.l.titulo}`, desc: `Comentar esta passagem: “${f}”`, int: 'explicar', temas: k, citacao: { texto: f, ref: refLivro(r.d.l, { l: r.d.l, i: r.d.i, ini: r.d.a + 1 }).txt } }); } } } catch (er) {}
  /* 5. começar pela imagem: uma obra do acervo */
  const i = Math.floor(Math.random() * OBRAS.length), o = OBRAS[i], f = FICHAS[o[0]] || [];
  ideias.push({ fonte: 'Começar pela imagem', titulo: `${o[0]} (${o[1]})`, desc: f[5] ? `O que esta obra diz sobre nós: ${f[5]}` : `Uma reflexão a partir de ${o[0]}.`, int: 'refletir', temas: o[4], obra: i });
  /* 6. uma emoção do cotidiano */
  const e = sorteia(EMOCOES);
  ideias.push({ fonte: 'Emoção do dia a dia', titulo: e[0], desc: `Quando a ${e[0].toLowerCase()} aparece (${e[4]}): o que ela quer dizer e como acolhê-la.`, int: 'normalizar', temas: e[2], emo: e[0] });
  return ideias;
}

let IDEIAS = null;
function painelSemIdeia() {
  return `<section class="pan semideia"><div class="passo"><i>✦</i><h2>Por onde começar?</h2></div>
    <div class="duas"><button class="cartao" data-act="tenhoTexto"><b>Já tenho um texto</b><span class="peq mut">Escreva ou cole abaixo. O programa encontra os temas, as emoções, as imagens e a melhor forma de postar.</span></button>
    <button class="cartao" data-act="semIdeia"><b>Estou sem ideia</b><span class="peq mut">O programa sugere temas, datas, frases dos seus livros e obras; depois ajuda a escrever a legenda e montar as imagens.</span></button></div>
    ${IDEIAS ? `<div class="ideias">${IDEIAS.map((d, i) => `<div class="obra"><span class="chip">${esc(d.fonte)}</span><b>${esc(d.titulo)}</b><p class="peq">${esc(d.desc)}</p>${d.cuidado ? `<p class="peq" style="color:var(--verm)">${esc(d.cuidado)}</p>` : ''}<div class="linha"><button class="mini pri" data-act="usaIdeia" data-i="${i}">Começar por esta</button></div></div>`).join('')}</div>
    <div class="linha" style="margin-top:10px"><button class="sec" data-act="semIdeia">Outras ideias</button></div>` : ''}</section>`;
}
const _atelieID = V.atelie;
V.atelie = () => { const h = _atelieID(), p = P(); if (!p || p.texto) return h; return h.replace('<section class="pan">', painelSemIdeia() + '<section class="pan">'); };

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, p = P();
  if (a === 'tenhoTexto') { IDEIAS = null; render().then(() => $('#texto')?.focus()); return; }
  if (a === 'semIdeia') { toast('Pensando em ideias…'); IDEIAS = await gerarIdeias(); return render(); }
  if (a === 'usaIdeia') {
    const d = IDEIAS[+b.dataset.i], I = intDe(p);
    Object.assign(I, { desc: d.desc + (d.cuidado ? ' ' + d.cuidado : ''), int: d.int, emo: d.emo || '', pens: d.pens || '', aberto: true, rasc: '' });
    if (d.serie) { p.serie = d.serie; }
    if (d.citacao) p.citacao = d.citacao;
    if (d.obra != null && !p.obras.includes(d.obra)) p.obras.push(d.obra);
    IDEIAS = null; save(); toast('Ideia escolhida: agora o assistente monta a legenda com você');
    await montarAssistente(p); if (d.citacao) I.rasc = `“${d.citacao.texto}”\n(${d.citacao.ref})`; save(); render();
    setTimeout(() => $('.intencao')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 50); return;
  }
});

