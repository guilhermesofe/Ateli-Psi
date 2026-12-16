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
  /* 3. próxima peça de uma série */
  const series = S.perfil.series.filter(s => cfgSerie(s).tipo !== 'livre');
  if (series.length) { const s = sorteia(series), c = cfgSerie(s), n = S.posts.filter(p => p.serie === s).length;
    const tema = c.tipo === 'tema' ? c.valor : c.tipo === 'simbolo' ? (SIMBOLOS.find(x => x[0] === c.valor)?.[2].split(' ')[0] || '') : '';
    ideias.push({ fonte: 'Série', titulo: `${s} · nº ${n + 1}`, desc: `Próximo post da série "${s}" (${SERIE_TIPOS[c.tipo][0].toLowerCase()}${nomeValor(c) ? ': ' + nomeValor(c) : ''}).`, int: 'refletir', temas: tema, serie: s }); }
  /* 1. datas comemorativas dos próximos 45 dias */
  for (const x of datasProximas().slice(0, 2)) { const d = x.d;
    ideias.push({ fonte: 'Data próxima', titulo: `${d[2]} · ${x.dias <= 0 ? 'hoje' : x.dias === 1 ? 'amanhã' : 'em ' + x.dias + ' dias'}`, desc: d[5], int: d[4], temas: d[3], cuidado: d[6] || '' }); }
  /* 2. mito ou símbolo: um trecho que serve de legenda e as obras que o retratam (ponto de contato) */
  const trDe = ids => (ids || []).map(id => typeof TL_ID !== 'undefined' && TL_ID.get(id)).filter(t => t && t.uso !== 'base');
  if (typeof TL_ID !== 'undefined' && TL_ID.size && typeof MIT_OB !== 'undefined') {
    const cand = [...(BANCO?.mit || []).map(m => ({ nome: m.t, tipo: 'Mito', tr: trDe(MIT_TR[m.id]), ob: MIT_OB[m.id] })),
      ...SIMBOLOS.map(x => ({ nome: x[1], tipo: 'Símbolo', tr: trDe(SIM_TR[x[0]]), ob: SIM_OB[x[0]] }))].filter(c => c.tr.length && c.ob?.length);
    if (cand.length) { const c = sorteia(cand), t = sorteia(c.tr), ob = typeof pcObras === 'function' ? pcObras(c.ob).slice(0, 4) : [];
      ideias.push({ fonte: c.tipo + ' do dia', titulo: c.nome, desc: `“${t.cit.replace(/^\s*["“]|["”]\s*$/g, '').slice(0, 260)}${t.cit.length > 260 ? '…' : ''}” (${t.f})`, int: 'explicar', temas: '',
        citacao: { texto: t.cit.replace(/^\s*["“]|["”]\s*$/g, ''), ref: t.f }, mins: ob.map(([o, k]) => ({ q: o.q, t: o.t, i: k })), amp: ob[0]?.[1] }); }
    /* 3. um trecho dos livros do programa, inteiro (começo, meio e fim) */
    const ts = TL.trechos.filter(t => t.uso !== 'base' && t.cit.length > 200 && t.cit.length < 1400);
    if (ts.length) { const t = sorteia(ts), cit = t.cit.replace(/^\s*["“]|["”]\s*$/g, '');
      ideias.push({ fonte: 'Trecho dos livros', titulo: `${t.tit} · ${TL.livros[t.l] || ''}`, desc: `Comentar este trecho: “${cit.slice(0, 260)}${cit.length > 260 ? '…' : ''}”`, int: 'explicar', temas: '', citacao: { texto: cit, ref: t.f } }); }
  }
  /* 5. começar pela imagem: uma obra do acervo */
  const i = Math.floor(Math.random() * OBRAS.length), o = OBRAS[i], f = FICHAS[o[0]] || [];
  const aj = typeof OBRAS_AMP !== 'undefined' ? OBRAS_AMP[i] : null, oa = aj != null && AMP[aj];
  ideias.push({ fonte: 'Começar pela imagem', titulo: `${o[0]} (${o[1]})`, mins: oa?.q ? [{ q: oa.q, t: o[0], i: aj }] : [], desc: f[5] ? `O que esta obra diz sobre nós: ${f[5]}` : `Uma reflexão a partir de ${o[0]}.`, int: 'refletir', temas: o[4], obra: i });
  /* 6. uma emoção do cotidiano */
  const e = sorteia(EMOCOES);
  ideias.push({ fonte: 'Emoção do dia a dia', titulo: e[0], desc: `Quando a ${e[0].toLowerCase()} aparece (${e[4]}): o que ela quer dizer e como acolhê-la.`, int: 'normalizar', temas: e[2], emo: e[0] });
  return ideias;
}

let IDEIAS = null, CARTAO = '';
function painelSemIdeia() {
  return `<section class="pan semideia"><div class="passo"><i>✦</i><h2>Por onde começar?</h2></div>
    <div class="duas"><button class="cartao ${CARTAO === 'texto' ? 'on' : ''}" data-act="tenhoTexto"><b>Já tenho um texto</b><span class="peq mut">Escreva ou cole abaixo. O programa encontra os temas, as emoções, as imagens e a melhor forma de postar.</span></button>
    <button class="cartao ${IDEIAS ? 'on' : ''}" data-act="semIdeia"><b>Estou sem ideia</b><span class="peq mut">O programa sugere temas, datas, trechos dos livros e obras; depois ajuda a escrever a legenda e montar as imagens.</span></button></div>
    ${IDEIAS ? `<div class="ideias">${IDEIAS.map((d, i) => `<div class="obra"><span class="chip">${esc(d.fonte)}</span><b>${esc(d.titulo)}</b>${d.mins?.length ? `<div class="mitobras">${d.mins.map(m => `<figure data-act="ampVer" data-i="${m.i}" title="${esc(m.t)}"><img src="miniaturas/${esc(m.q)}.webp" alt="${esc(m.t)}" loading="lazy"></figure>`).join('')}</div>` : ''}<p class="peq">${esc(d.desc)}</p>${d.cuidado ? `<p class="peq" style="color:var(--verm)">${esc(d.cuidado)}</p>` : ''}<div class="linha"><button class="mini pri" data-act="usaIdeia" data-i="${i}">Começar por esta</button></div></div>`).join('')}</div>
    <div class="linha" style="margin-top:10px"><button class="sec" data-act="semIdeia">Outras ideias</button></div>` : ''}</section>`;
}
const _atelieID = V.atelie;
V.atelie = () => { const h = _atelieID(), p = P(); if (!p || p.texto) return h; return h.replace('<section class="pan">', painelSemIdeia() + '<section class="pan">'); };

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, p = P();
  if (a === 'tenhoTexto') { IDEIAS = null; CARTAO = 'texto'; render().then(() => $('#texto')?.focus()); return; }
  if (a === 'semIdeia') { toast('Pensando em ideias…'); CARTAO = 'ideia'; IDEIAS = await gerarIdeias(); document.activeElement?.blur?.(); return render(); }
  if (a === 'usaIdeia') {
    const d = IDEIAS[+b.dataset.i], I = intDe(p);
    Object.assign(I, { desc: d.desc + (d.cuidado ? ' ' + d.cuidado : ''), int: d.int, emo: d.emo || '', pens: d.pens || '', aberto: true, rasc: '' });
    if (d.serie) { p.serie = d.serie; }
    if (d.citacao) p.citacao = d.citacao;
    if (d.obra != null && !p.obras.includes(d.obra)) p.obras.push(d.obra);
    if (d.amp != null && !(p.ampRefs ||= []).some(r => (r?.i ?? r) === d.amp)) p.ampRefs.push(d.amp);
    IDEIAS = null; save(); toast('Ideia escolhida: agora o assistente monta a legenda com você');
    await montarAssistente(p); if (d.citacao) I.rasc = `“${d.citacao.texto}”\n(${d.citacao.ref})`; save(); render();
    setTimeout(() => $('.intencao')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 50); return;
  }
});

