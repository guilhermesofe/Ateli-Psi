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

let AL = null; // estado do assistente na tela (opções geradas)
const intDe = p => (p.intencao ||= { desc: '', int: 'refletir', emo: '', pens: '', pub: 'geral', aberto: false, rasc: '' });

function painelIntencao(p) {
  const I = intDe(p);
  return `<details class="intencao" ${I.aberto ? 'open' : ''}><summary>${p.texto ? 'Ajuda com a legenda <span class="peq mut">intenção, emoção, frases dos seus livros</span>' : 'Ou descreva o que quer dizer, e eu ajudo a escrever'}</summary>
    <label for="inDesc">O que quero dizer</label><textarea id="inDesc" rows="2" spellcheck="true" lang="pt-BR" placeholder="Ex.: quero falar da culpa de quem cuida dos pais idosos e mostrar que cansar não é deixar de amar">${esc(I.desc)}</textarea>
    <div class="ingrid"><div><label for="inInt">Intenção</label><select id="inInt">${Object.entries(INTENCOES).map(([k, v]) => `<option value="${k}" ${I.int === k ? 'selected' : ''}>${esc(v[0])}</option>`).join('')}</select></div>
    <div><label for="inEmo">Emoção que quero despertar</label><select id="inEmo"><option value="">Deixe o programa sugerir</option>${EMOCOES.map(e => `<option ${I.emo === e[0] ? 'selected' : ''}>${esc(e[0])}</option>`).join('')}</select></div>
    <div><label for="inPens">Pensamento central (uma linha)</label><input id="inPens" value="${esc(I.pens)}" placeholder="Ex.: cuidar também pede cuidado"></div>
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
  AL = { id: p.id, temas, emo, conc, blocos: { abertura, desenvolvimento, citacao, pergunta, convite } };
  I.aberto = true; save();
}

function saidaAssistente(p) {
  const I = intDe(p), B = AL.blocos;
  const bloco = (k, nome, dica, l, cit) => `<div class="albloco"><b>${nome}</b><span class="peq mut">${dica}</span>${l.length ? l.map((o, j) => `<div class="alop"><span>${cit ? `“${esc(o.f)}”<br><span class="peq mut">${esc(o.ref)}</span>` : esc(o)}</span><button class="mini" data-act="alUsa" data-b="${k}" data-j="${j}">Usar</button></div>`).join('') : '<p class="peq mut">Sem sugestão: escreva com a sua voz.</p>'}</div>`;
  const an = I.rasc ? avaliaRascunho(I) : null;
  return `<div class="alres">
    <div class="linha" style="margin:10px 0"><span class="peq mut">Temas:</span>${AL.temas.slice(0, 4).map(k => `<span class="chip">${esc(TEMAS[k].n)}</span>`).join('')}${AL.emo ? `<span class="peq mut">Emoção:</span><span class="chip">${esc(AL.emo[0])}</span>${sw(AL.emo[5])}` : ''}</div>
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
Intenção: ${INTENCOES[I.int][0]}. Emoção a despertar: ${I.emo || AL.emo?.[0] || 'livre'}. Público: ${PUBLICOS[I.pub]}.
Temas junguianos: ${AL.temas.map(k => TEMAS[k].n).join(', ')}.
${p.citacao ? `Inclua esta citação exatamente como está, com a referência: "${p.citacao.texto}" (${p.citacao.ref}).` : 'Não invente citações de Jung.'}
Estrutura: 1 frase de abertura curta e forte; 2 parágrafos curtos ligando a ideia ao dia a dia; 1 pergunta final; 1 convite discreto. Entre 120 e 220 palavras. Responda só com a legenda.`;
    toast('Pedindo ao Gemini…');
    try { I.rasc = await geminiTexto(pr); save(); render(); } catch (er) { toast('Gemini: ' + er.message); }
  }
});
function lerCampos(I) {
  const v = id => $(id)?.value; if (v('#inDesc') != null) { I.desc = v('#inDesc'); I.int = v('#inInt'); I.emo = v('#inEmo'); I.pens = v('#inPens'); I.pub = v('#inPub'); }
  if (v('#alRasc') != null) I.rasc = v('#alRasc');
}
document.addEventListener('change', e => { if (/^(inDesc|inInt|inEmo|inPens|inPub|alRasc)$/.test(e.target.id)) { const p = P(); if (p) { lerCampos(intDe(p)); save(); } } });
document.addEventListener('toggle', e => { if (e.target.classList?.contains('intencao')) { const p = P(); if (p) { intDe(p).aberto = e.target.open; save(); } } }, true);
