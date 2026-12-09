/* Ateliê Psi · assistente de legenda: da intenção ao texto, com frases e fontes dos livros */

const INTENCOES = {
  acolher: ['Acolher', 'Fazer a pessoa se sentir compreendida, sem julgamento.'],
  refletir: ['Provocar reflexão', 'Abrir uma pergunta que fique com a pessoa.'],
  explicar: ['Explicar um conceito', 'Traduzir uma ideia da psicologia para a vida comum.'],
  normalizar: ['Normalizar uma experiência', 'Mostrar que o que a pessoa sente é humano e comum.'],
  inspirar: ['Inspirar', 'Dar ânimo, coragem ou esperança.'],
  convidar: ['Convidar para a terapia', 'Apresentar a psicoterapia como espaço possível (sem promessas).']
};
const PUBLICOS = { geral: 'Todos', adolescentes: 'Adolescentes', adultos: 'Adultos', idosos: 'Idosos', casais: 'Casais', familias: 'Famílias' };
const CTA_INT = {
  acolher: 'Se isso fala de você, saiba que não precisa atravessar sozinho. A psicoterapia pode ser esse lugar de escuta.',
  refletir: 'Fica a pergunta para hoje. Se quiser, responda aqui ou só leve com você.',
  explicar: 'Salve para reler com calma e compartilhe com quem gosta de entender a própria mente.',
  normalizar: 'Você não é o único a sentir isso. Falar sobre o que se sente já é um começo.',
  inspirar: 'Que este texto acompanhe você nesta semana.',
  convidar: 'Atendimento psicológico on-line e presencial em Juiz de Fora. Informações no link da bio.'
};
const PUB_FRASE = { adolescentes: 'Na adolescência, isso costuma aparecer com ainda mais força.', idosos: 'Com o passar dos anos, isso ganha outros contornos e outra sabedoria.', casais: 'Na vida a dois, isso aparece nos pequenos gestos do dia a dia.', familias: 'Nas famílias, isso passa de geração em geração, muitas vezes sem palavras.' };

/* tom: escolhido em cada post; 'auto' deixa o programa deduzir do que ele escreveu e da intenção */
const TONS = {
  auto: ['Automático', 'O programa escolhe pelo que você escreveu.'],
  poetico: ['Poético', 'Imagens, ritmo, frases curtas; mais sugerir do que explicar.', 'Use imagens e metáforas, ritmo de prosa poética, frases curtas, quebras de linha; sugira mais do que explique.'],
  reflexivo: ['Reflexivo', 'Pensa junto com o leitor, abre perguntas.', 'Tom contemplativo, pensando junto com o leitor, com perguntas abertas e pausas.'],
  acolhedor: ['Acolhedor', 'Fala direto com a pessoa, com calor e sem julgamento.', 'Fale diretamente com o leitor (você), com calor, validação e sem julgamento.'],
  didatico: ['Didático', 'Explica um conceito em passos claros, com exemplo.', 'Explique o conceito com clareza, em passos curtos, com um exemplo do cotidiano; defina termos técnicos.'],
  clinico: ['Clínico', 'Preciso e técnico, com referência às obras.', 'Tom técnico e preciso, vocabulário da psicologia analítica, referências às obras; sem casos identificáveis.'],
  provocativo: ['Provocativo', 'Abre com uma afirmação que desconcerta.', 'Comece com uma afirmação que desconcerte o senso comum e sustente-a com firmeza, sem agressividade.'],
  narrativo: ['Narrativo', 'Conta uma cena, um mito ou um conto.', 'Conte uma pequena cena, mito ou conto de fadas e só no fim revele o sentido psicológico.'],
  leve: ['Leve', 'Simples, próximo, com um sorriso.', 'Linguagem simples e próxima, leve, com um toque de humor gentil, sem banalizar o sofrimento.']
};
const TOM_PISTAS = [
  ['didatico', /\b(explic|conceito|o que e|entender|diferenca|significa|ensinar|defini)/],
  ['clinico', /\b(clinic|transferencia|complexo|tecnic|colegas|estudantes|teoria|obra completa)/],
  ['narrativo', /\b(mito|conto|historia|lenda|fabula|sonho que|era uma vez)/],
  ['provocativo', /\b(provoc|polemic|ninguem fala|mito de que|nao e verdade|questionar)/],
  ['acolhedor', /\b(acolh|culpa|luto|dor|ansiedade|cansa|sozinh|sofr|medo)/],
  ['poetico', /\b(poet|poesia|alma|lua|mar|noite|silencio|beleza|simbol)/],
  ['leve', /\b(leve|humor|divertid|sorri|engracad)/]
];
const TOM_INT = { acolher: 'acolhedor', refletir: 'reflexivo', explicar: 'didatico', normalizar: 'acolhedor', inspirar: 'poetico', convidar: 'acolhedor' };
function tomDe(I) {
  if (I.tom && I.tom !== 'auto') return I.tom;
  const n = norm([I.desc, I.pens].join(' '));
  return (TOM_PISTAS.find(([, r]) => r.test(n)) || [TOM_INT[I.int] || 'reflexivo'])[0];
}
/* reescreve as sugestões no tom escolhido */
function noTom(tom, b, ctx) {
  const { e, TT, conc, t0 } = ctx, c0 = conc[0];
  const nomeC = c0 ? c0[0].toLowerCase().replace(/\s*\(.*\)/, '') : '';
  const add = {
    poetico: { abertura: [e ? `A ${e} também é uma mensageira.` : 'Há coisas que só se dizem no escuro.', 'Nem toda noite é perda: algumas são gestação.'], pergunta: ['O que em você pede para ser visto agora?'] },
    reflexivo: { abertura: ['Talvez a pergunta não seja o que fazer, mas o que isso quer de mim.'], pergunta: ['E se isso tiver algo a dizer sobre você?'] },
    acolhedor: { abertura: [e ? `Se a ${e} anda pesando, você não está exagerando.` : 'Se anda pesado, você não está exagerando.'], desenvolvimento: ['O que você sente tem história, e tem sentido. Não precisa ser resolvido hoje; pode, primeiro, ser escutado.'], pergunta: ['Do que você precisa hoje, de verdade?'] },
    didatico: { abertura: c0 ? [`Você já ouviu falar em ${nomeC}?`, `${c0[0]}: o que é, em poucas palavras.`] : [], desenvolvimento: c0 ? [`Em termos simples: ${c0[2].charAt(0).toLowerCase() + c0[2].slice(1)}`, 'Um exemplo do dia a dia ajuda: pense na última vez em que uma reação sua pareceu maior do que a situação.'] : [], pergunta: ['Você reconhece isso em alguma situação da sua vida?'] },
    clinico: { abertura: c0 ? [`Na psicologia analítica, ${nomeC} designa ${c0[2].charAt(0).toLowerCase() + c0[2].slice(1).replace(/\.$/, '')}.`] : [], pergunta: ['Como esse conceito aparece na sua prática ou nas suas leituras?'] },
    provocativo: { abertura: [TT ? `Nem sempre o problema é ${TT.n.toLowerCase()}. Às vezes, é o quanto fugimos dela.` : 'Nem tudo o que incomoda precisa ser consertado.', 'Ser bom o tempo todo pode ser uma forma de não ser inteiro.'], pergunta: ['O que você evita olhar porque não combina com a imagem que tem de si?'] },
    narrativo: { abertura: ['Nos contos de fadas, o herói quase sempre precisa se perder na floresta antes de se encontrar.', 'Era uma vez alguém que fazia tudo certo, e mesmo assim se sentia longe de si.'], pergunta: ['Em que parte da história você está agora?'] },
    leve: { abertura: ['Spoiler: ninguém tem a vida resolvida.'], pergunta: ['Me conta: você também é assim?'] }
  }[tom] || {};
  for (const k in add) b[k] = [...new Set([...add[k].filter(Boolean), ...b[k]])];
  if (tom === 'clinico' || tom === 'didatico') b.citacao = b.citacao; // citações primeiro já são o padrão
  if (tom === 'poetico' || tom === 'leve') b.desenvolvimento = b.desenvolvimento.filter(x => !/Na psicologia de Jung/.test(x)).concat(b.desenvolvimento.filter(x => /Na psicologia de Jung/.test(x)));
  return b;
}
/* mede o tom do rascunho: frases, você/eu, perguntas, termos técnicos */
function tomDoTexto(r) {
  const fr = r.split(/[.!?…]+\s/).filter(x => x.trim()), n = norm(r), pal = r.split(/\s+/).length || 1;
  const med = pal / (fr.length || 1), voce = (n.match(/\bvoce\b/g) || []).length, perg = (r.match(/\?/g) || []).length;
  const tec = (n.match(/\b(arquetip|inconsciente|complexo|persona|sombra|anima|animus|self|individuacao|libido|projecao)/g) || []).length;
  if (tec / pal > .03 && med > 18) return 'clinico';
  if (/\b(e|significa|ou seja|por exemplo|em outras palavras)\b/.test(n) && tec) return 'didatico';
  if (voce / pal > .02) return 'acolhedor';
  if (med < 9) return 'poetico';
  if (perg >= 2) return 'reflexivo';
  return 'reflexivo';
}

let AL = null; // estado do assistente na tela (opções geradas)
const intDe = p => (p.intencao ||= { desc: '', int: 'refletir', emo: '', pens: '', pub: 'geral', tom: S.perfil.ultTom || 'auto', aberto: false, rasc: '' });

function painelIntencao(p) {
  const I = intDe(p);
  return `<details class="intencao" ${I.aberto ? 'open' : ''}><summary>${p.texto ? 'Ajuda com a legenda <span class="peq mut">intenção, emoção, frases dos seus livros</span>' : 'Ou descreva o que quer dizer, e eu ajudo a escrever'}</summary>
    <label for="inDesc">O que quero dizer</label><textarea id="inDesc" rows="2" spellcheck="true" lang="pt-BR" placeholder="Ex.: quero falar da culpa de quem cuida dos pais idosos e mostrar que cansar não é deixar de amar">${esc(I.desc)}</textarea>
    <div class="ingrid"><div><label for="inInt">Intenção</label><select id="inInt">${Object.entries(INTENCOES).map(([k, v]) => `<option value="${k}" ${I.int === k ? 'selected' : ''}>${esc(v[0])}</option>`).join('')}</select></div>
    <div><label for="inEmo">Emoção que quero despertar</label><select id="inEmo"><option value="">Deixe o programa sugerir</option>${EMOCOES.map(e => `<option ${I.emo === e[0] ? 'selected' : ''}>${esc(e[0])}</option>`).join('')}</select></div>
    <div><label for="inPens">Pensamento central (uma linha)</label><input id="inPens" value="${esc(I.pens)}" placeholder="Ex.: cuidar também pede cuidado"></div>
    <div><label for="inTom">Tom</label><select id="inTom">${Object.entries(TONS).map(([k, v]) => `<option value="${k}" ${(I.tom || 'auto') === k ? 'selected' : ''} title="${esc(v[1])}">${esc(v[0])}${k === 'auto' && (I.desc || I.pens) ? ' (' + TONS[tomDe({ ...I, tom: 'auto' })][0].toLowerCase() + ')' : ''}</option>`).join('')}</select></div>
    <div><label for="inPub">Para quem</label><select id="inPub">${Object.entries(PUBLICOS).map(([k, v]) => `<option value="${k}" ${I.pub === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select></div></div>
    <div class="linha" style="margin-top:10px"><button class="pri" data-act="alMontar">Montar a legenda comigo</button>${S.perfil.geminiKey ? '<button data-act="alGemini">Pedir uma versão ao Gemini</button>' : ''}<span class="peq mut">${esc(INTENCOES[I.int]?.[1] || '')}</span></div>
    <div id="alSaida">${AL && AL.id === p.id ? saidaAssistente(p) : ''}</div></details>`;
}

async function montarAssistente(p) {
  const I = intDe(p), base = [I.desc, I.pens].join('. ');
  const x = expandeBusca(base), temas = x.temas.length ? x.temas : analisar(base).temas.map(t => t.k);
  const emoD = emocoesDoTexto(base), emo = EMOCOES.find(e => e[0] === I.emo) || emoD[0] || EMOCOES.find(e => e[2].split(' ').some(k => temas.includes(k)));
  const conc = JUNG_CONCEITOS.filter(c => c[1].split(' ').some(k => temas.includes(k))).slice(0, 3);
  /* frases dos livros do Arthur (com fonte) */
  let livros = [];
  try { await carregaLivros(); if (LIVROS.length) { const R = await buscarTema(base); livros = R.trechos.slice(0, 8).flatMap(r => frasesDoTrecho(r.d, R.pesos, 1).map(f => ({ f, ref: refLivro(r.d.l, { l: r.d.l, i: r.d.i, ini: r.d.a + 1 }).txt, r }))); } } catch (er) {}
  const curtas = livros.filter(o => o.f.split(/\s+/).length <= 28);
  const cits = todasCitacoes().filter(c => c[6].split(' ').some(k => temas.includes(k))).map(c => ({ f: c[0], ref: refCit(c) }));
  const t0 = temas[0] || 'autoconhecimento', TT = TEMAS[t0];
  const e = emo ? emo[0].toLowerCase() : '';
  const abertura = [
    I.pens && I.pens.trim(),
    ...curtas.slice(0, 2).map(o => o.f),
    e ? `Há dias em que a ${e} chega sem pedir licença.` : '',
    TT?.perg?.[0],
    conc[0]?.[4]
  ].filter(Boolean);
  const desenvolvimento = [
    ...(COTIDIANO[t0] || []),
    ...conc.map(c => `Na psicologia de Jung, isso se aproxima do que ele chamou de ${c[0].toLowerCase().replace(/\s*\(.*\)/, '')}: ${c[2].charAt(0).toLowerCase() + c[2].slice(1)}`),
    PUB_FRASE[I.pub] || '',
    emo ? `No corpo, ela costuma aparecer como ${emo[4]}. Perceber isso já é uma forma de cuidado.` : ''
  ].filter(Boolean);
  const citacao = [...livros.slice(0, 4), ...cits.slice(0, 3)];
  const pergunta = [...new Set([...(TT?.perg || []), ...conc.map(c => c[4])])].slice(0, 4);
  const convite = [CTA_INT[I.int], ...CTAS.slice(0, 2)].filter(Boolean);
  const tom = tomDe(I);
  const blocos = noTom(tom, { abertura, desenvolvimento, citacao, pergunta, convite }, { e, TT, conc, t0 });
  if (tom === 'clinico' || tom === 'didatico') blocos.citacao.sort((a, b) => (b.r ? 1 : 0) - (a.r ? 1 : 0));
  AL = { id: p.id, temas, emo, conc, tom, blocos };
  I.aberto = true; save();
}

function saidaAssistente(p) {
  const I = intDe(p), B = AL.blocos;
  const bloco = (k, nome, dica, l, cit) => `<div class="albloco"><b>${nome}</b><span class="peq mut">${dica}</span>${l.length ? l.map((o, j) => `<div class="alop"><span>${cit ? `“${esc(o.f)}”<br><span class="peq mut">${esc(o.ref)}</span>` : esc(o)}</span><button class="mini" data-act="alUsa" data-b="${k}" data-j="${j}">Usar</button></div>`).join('') : '<p class="peq mut">Sem sugestão: escreva com a sua voz.</p>'}</div>`;
  const an = I.rasc ? avaliaRascunho(I) : null;
  return `<div class="alres">
    <div class="linha" style="margin:10px 0"><span class="peq mut">Temas:</span>${AL.temas.slice(0, 4).map(k => `<span class="chip">${esc(TEMAS[k].n)}</span>`).join('')}<span class="peq mut">Tom:</span><span class="chip">${esc(TONS[AL.tom]?.[0] || '')}</span>${AL.emo ? `<span class="peq mut">Emoção:</span><span class="chip">${esc(AL.emo[0])}</span>${sw(AL.emo[5])}` : ''}</div>
    ${bloco('abertura', '1. Abertura', 'vira o slide 1: curta e forte', B.abertura)}
    ${bloco('desenvolvimento', '2. Desenvolvimento', 'a ideia ligada ao dia a dia', B.desenvolvimento)}
    ${bloco('citacao', '3. Citação com fonte', 'opcional: sai dos seus livros, com a referência', B.citacao, true)}
    ${bloco('pergunta', '4. Pergunta', 'para a pessoa levar consigo', B.pergunta)}
    ${bloco('convite', '5. Convite', 'dentro do Código de Ética', B.convite)}
    <label for="alRasc">Rascunho da legenda (escreva com a sua voz; os blocos escolhidos entram aqui)</label>
    <textarea id="alRasc" rows="9" spellcheck="true" lang="pt-BR">${esc(I.rasc)}</textarea>
    ${an ? `<div class="dica ${an.ok ? 'ok' : 'al'} peq">${an.msg}</div>` : ''}
    <div class="linha" style="margin-top:8px"><button class="pri" data-act="alLevar">Levar para o post</button><button data-act="alAvaliar">Conferir o rascunho</button><button class="sec" data-act="alLimpar">Limpar rascunho</button></div></div>`;
}

/* confere se o rascunho transmite o que ele quis */
function avaliaRascunho(I) {
  const r = I.rasc, n = normT(r), msgs = [];
  const emoR = emocoesDoTexto(r).map(e => e[0]), temR = Object.keys(TEMAS).filter(k => pontuaTema(n, k) > 0);
  const querEmo = I.emo || AL?.emo?.[0];
  if (querEmo) msgs.push(emoR.includes(querEmo) ? `Transmite a emoção que você quis (${querEmo.toLowerCase()}).` : `Você quis despertar ${querEmo.toLowerCase()}; o texto transmite mais ${emoR.slice(0, 2).join(' e ').toLowerCase() || 'uma reflexão neutra'}. Se quiser, use uma imagem ou palavra que leve a essa emoção.`);
  if (AL?.temas?.length) { const comuns = AL.temas.filter(k => temR.includes(k)); msgs.push(comuns.length ? `Mantém o tema: ${comuns.map(k => TEMAS[k].n).join(', ')}.` : 'O rascunho se afastou do tema que você descreveu.'); }
  const tq = tomDe(I), td = tomDoTexto(r);
  if (tq) msgs.push(td === tq || (tq === 'reflexivo' && td === 'poetico') ? `O tom está ${TONS[tq][0].toLowerCase()}, como você quis.` : `Você quis um tom ${TONS[tq][0].toLowerCase()}; o rascunho soa mais ${TONS[td][0].toLowerCase()}. Dica: ${TONS[tq][1].toLowerCase()}`);
  const pal = r.split(/\s+/).filter(Boolean).length; msgs.push(`${pal} palavras${pal > 300 ? ': talvez longo para o Instagram (o ideal costuma ficar entre 80 e 250).' : '.'}`);
  if (!/\?/.test(r)) msgs.push('Não há pergunta: ela costuma aumentar os comentários.');
  const cfp = ALERTAS_CFP.filter(a => new RegExp(a[0], 'i').test(norm(r))); if (cfp.length) msgs.push('Atenção ao Código de Ética: ' + cfp.map(a => a[1]).join(' '));
  return { ok: !cfp.length && (!querEmo || emoR.includes(querEmo)), msg: msgs.map(esc).join('<br>') };
}

/* injeta o painel no Ateliê, antes do texto */
const _atelieAL = V.atelie;
V.atelie = () => { const h = _atelieAL(), p = P(); if (!p) return h; return h.replace('<textarea id="texto"', painelIntencao(p) + '<textarea id="texto"'); };

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, p = P(); if (!p) return;
  const I = intDe(p);
  if (a === 'alMontar') { lerCampos(I); if (!I.desc.trim() && !I.pens.trim()) return toast('Descreva primeiro o que você quer dizer'); toast('Procurando temas, emoções e trechos…'); await montarAssistente(p); return render(); }
  if (a === 'alUsa') {
    const o = AL.blocos[b.dataset.b][+b.dataset.j];
    if (b.dataset.b === 'citacao') { p.citacao = { texto: o.f, ref: o.ref }; I.rasc = (I.rasc ? I.rasc + '\n\n' : '') + `“${o.f}”\n(${o.ref})`; }
    else I.rasc = (I.rasc ? I.rasc + '\n\n' : '') + o;
    save(); return render();
  }
  if (a === 'alAvaliar') { I.rasc = $('#alRasc').value; save(); return render(); }
  if (a === 'alLimpar') { I.rasc = ''; delete p.citacao; save(); return render(); }
  if (a === 'alLevar') {
    I.rasc = $('#alRasc').value.trim(); if (!I.rasc) return toast('O rascunho está vazio');
    const corpo = p.citacao ? I.rasc.replace(`“${p.citacao.texto}”\n(${p.citacao.ref})`, '').replace(/\n{3,}/g, '\n\n').trim() : I.rasc;
    p.texto = corpo; montar(p); p.legenda = gerarLegenda(p); I.aberto = false; save(); toast('Texto levado para o post: temas, arte e slides atualizados'); return render();
  }
  if (a === 'alGemini') {
    lerCampos(I); if (!AL || AL.id !== p.id) await montarAssistente(p);
    const pr = `Você ajuda um psicólogo junguiano (CRP ${S.perfil.crp}) a escrever a legenda de um post de Instagram, em português do Brasil, com a voz dele: sensível, clara, sem jargão, sem promessas de resultado, sem preço, sem depoimentos (Código de Ética do CFP, art. 20).
O que ele quer dizer: ${I.desc}
Pensamento central: ${I.pens || '(livre)'}
Intenção: ${INTENCOES[I.int][0]}. Tom: ${TONS[tomDe(I)][0]} — ${TONS[tomDe(I)][2]} Emoção a despertar: ${I.emo || AL.emo?.[0] || 'livre'}. Público: ${PUBLICOS[I.pub]}.
Temas junguianos: ${AL.temas.map(k => TEMAS[k].n).join(', ')}.
${p.citacao ? `Inclua esta citação exatamente como está, com a referência: "${p.citacao.texto}" (${p.citacao.ref}).` : 'Não invente citações de Jung.'}
Estrutura (adapte ao tom): 1 frase de abertura curta e forte; 2 parágrafos curtos ligando a ideia ao dia a dia; 1 pergunta final; 1 convite discreto. Entre 120 e 220 palavras. Responda só com a legenda.`;
    toast('Pedindo ao Gemini…');
    try { I.rasc = await geminiTexto(pr); save(); render(); } catch (er) { toast('Gemini: ' + er.message); }
  }
});
function lerCampos(I) {
  const v = id => $(id)?.value; if (v('#inDesc') != null) { I.desc = v('#inDesc'); I.int = v('#inInt'); I.emo = v('#inEmo'); I.pens = v('#inPens'); I.pub = v('#inPub'); I.tom = v('#inTom') || I.tom; if (I.tom) S.perfil.ultTom = I.tom; }
  if (v('#alRasc') != null) I.rasc = v('#alRasc');
}
document.addEventListener('change', e => { if (/^(inDesc|inInt|inEmo|inPens|inPub|inTom|alRasc)$/.test(e.target.id)) { const p = P(); if (p) { lerCampos(intDe(p)); save(); } } });
document.addEventListener('toggle', e => { if (e.target.classList?.contains('intencao')) { const p = P(); if (p) { intDe(p).aberto = e.target.open; save(); } } }, true);
