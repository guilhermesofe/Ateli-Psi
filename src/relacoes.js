/* Ateliê Psi · núcleo de relações: tudo conversa com tudo, do mesmo jeito em todas as telas.
   Texto ↔ temas ↔ emoções e sentimentos ↔ cores ↔ obras (curadas e ampliadas) ↔ símbolos ↔ conceitos ↔ livros ↔ séries ↔ formatos */

/* sentimentos (mais duradouros que as emoções), no mesmo formato de EMOCOES */
EMOCOES.push(
  ['Pertencimento', 'sentimento', 'amor mae', ['pertenc', 'fazer parte', 'acolhid', 'em casa', 'minha gente', 'comunidade', 'tribo'], 'ombros soltos, calor', ['#c8a45d', '#6b4a2f', '#e9dfcc'], 'a family around a lit table'],
  ['Rejeição', 'sentimento', 'solidao culpa', ['rejeit', 'rejeic', 'excluid', 'deixad de lado', 'nao me querem', 'recusad', 'ignorad'], 'peito fechado, garganta apertada', ['#4a5a6a', '#6b2e3b'], 'a figure outside a closed door'],
  ['Confiança', 'sentimento', 'amor cura', ['confi', 'seguranc', 'seguro', 'segura', 'entreg', 'contar com'], 'respiração tranquila', ['#1f3a5f', '#c8a45d', '#e9dfcc'], 'a hand guiding another across a stream'],
  ['Desconfiança', 'sentimento', 'sombra angustia', ['desconfi', 'suspeit', 'pe atras', 'nao acredito', 'traic', 'trai'], 'alerta, músculos tensos', ['#2f5a3f', '#121114'], 'eyes watching from behind a curtain'],
  ['Impotência', 'sentimento', 'angustia inercia', ['impoten', 'nao consigo', 'sem saida', 'nada a fazer', 'de maos atadas', 'incapaz'], 'peso, braços caídos', ['#8a8780', '#1f3a5f'], 'a figure tied with ropes looking at the sea'],
  ['Alívio', 'sentimento', 'cura liberdade', ['alivi', 'respirar fundo', 'peso saiu', 'finalmente', 'desafog'], 'expiração longa', ['#7fa6c2', '#e9dfcc'], 'sunlight breaking through clouds'],
  ['Ternura', 'sentimento', 'amor crianca', ['ternura', 'terno', 'delicad', 'doçura', 'docura', 'aconcheg', 'colo'], 'calor suave', ['#d9a3a0', '#e9dfcc', '#c8a45d'], 'a mother holding a sleeping child'],
  ['Plenitude', 'sentimento', 'self alma', ['plenitud', 'pleno', 'completo', 'inteiro', 'realizad', 'em paz comigo'], 'expansão no peito', ['#c8a45d', '#1f3a5f', '#2f5a3f'], 'a golden mandala in a quiet chapel'],
  ['Ambivalência', 'sentimento', 'conflito', ['ambival', 'dividid', 'ao mesmo tempo', 'quero e nao quero', 'amo e odeio', 'dois lados'], 'puxado para dois lados', ['#5a3d6b', '#b8452f', '#1f3a5f'], 'a figure at a crossroads at dusk'],
  ['Arrependimento', 'sentimento', 'culpa tempo', ['arrepend', 'se eu tivesse', 'devia ter', 'voltar atras', 'remors'], 'peso no estômago', ['#6b2e3b', '#8a8780'], 'a figure looking back at a burning bridge'],
  ['Frustração', 'sentimento', 'raiva desejo', ['frustr', 'nao deu certo', 'decepc', 'expectativ', 'esperava mais'], 'tensão contida', ['#b8452f', '#8a8780'], 'a broken vase on a table'],
  ['Nostalgia', 'sentimento', 'tempo crianca', ['nostalg', 'bons tempos', 'antigamente', 'quando eu era', 'infancia'], 'saudade doce', ['#d9b44a', '#6b4a2f', '#e9dfcc'], 'an old photograph in warm light']
);
for (const e of EMOCOES.slice(-12)) for (const k of e[2].split(' ')) if (SINONIMOS[k]) SINONIMOS[k].push(...e[3]);

/* símbolos presentes em cada obra do acervo ampliado (pelo que ela retrata e pelo título) */
const SIMB_N = SIMBOLOS.map(s => [s, normT(s[1]).trim().split(' ')[0].slice(0, 6)]);
/* o símbolo está no texto? Vale a palavra inteira, no singular ou no plural, e poucas da mesma família: comparar só o começo fazia
   "Maria" valer Mar, "soldado" Sol, "chávena" Chave, "casamento" Casa (revisão pedida pelo Arthur, 30/12) */
const SIMB_FAM = { mar: 'mare|marinh[oa]s?|marinheir[oa]s?|maritim[oa]s?', sol: 'solar(es)?', lua: 'luar', porta: 'portao|portoes|portal|portais', escada: 'escadarias?', arvore: 'arvorezinhas?', passaro: 'passarinhos?', cavalo: 'cavalo-alado', estrela: 'estrelad[oa]s?', flor: 'florid[oa]s?|florzinhas?', roma: 'romazeiras?', cidade: 'cidadezinhas?|cidadelas?', quadrado: 'quadrad[oa]s?|quadratura', mae: 'mae-terra|mae-filh[oa]', crianca: 'criancinhas?', lobo: 'lobo-cinzento', ponte: 'ponte-cais', mascara: 'mascarao|mascarad[oa]s?', coroa: 'coroacao|coroad[oa]s?', caminho: 'caminhadas?|caminhantes?|caminhar', rosa: 'roseiras?', heroi: 'heroic[oa]s?|heroinas?', espelho: 'espelhar|espelhad[oa]s?|espelhamento', danca: 'dancar|dancam|dancando|dancarin[oa]s?', tempestade: 'tempestuos[oa]s?', montanha: 'montanhos[oa]s?', labirinto: 'labirintic[oa]s?', circulo: 'circular(es)?', espiral: 'espiralad[oa]s?', asas: 'asa' };
const SIMB_RE = new Map(SIMBOLOS.map(s => { const w = normT(s[1]).trim().split(' ')[0], pl = /ao$/.test(w) ? w.slice(0, -2) + '(aos|oes|aes)' : /m$/.test(w) ? w.slice(0, -1) + 'ns' : /al$/.test(w) ? w.slice(0, -1) + 'is' : w + '(s|es)';
  return [s[0], new RegExp('(^| )(' + [w, pl, SIMB_FAM[s[0]]].filter(Boolean).join('|') + ')(?= |$)')]; }));
const temSimb = (n, k) => { const r = SIMB_RE.get(k); return !!r && r.test(n); }; /* n: texto já passado por normT ou canon */
function simbolosDaObra(o) {
  if (o.simb) return o.simb;
  const n = normT([o.t, o.r, o.en].join(' '));
  return (o.simb = SIMB_N.filter(([s]) => temSimb(n, s[0])).map(([s]) => s[0]));
}

/* crítica de cada obra (Wikipédia), carregada só quando precisa */
let CRIT = null;
const criticas = () => CRIT ? Promise.resolve(CRIT) : fetch('criticas.json').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => (CRIT = j));
/* "Sobre a obra" também alimenta a simbologia: o que a obra É e SIGNIFICA, não só o título */
const CRIT_N = {};
/* muitos textos vêm da Wikipédia em inglês: raízes inglesas de cada símbolo */
const SIMB_EN = Object.fromEntries('serpente:serpent snake|espelho:mirror|mascara:mask|lua:moon|sol: sun |agua:water|mar: sea ocean|caverna:cave grotto|labirinto:labyrinth maze|escada:ladder stair|ponte:bridge|chave:keys|porta:door gate|arvore:tree|raiz:root|ovo: egg|mandala:mandala|ouroboros:ouroboros|fenix:phoenix|lanterna:lantern lamp|vela:candle|rosa:roses|concha:shell|barco:boat ship|ilha:island|torre:tower|jardim:garden|floresta:forest woods|lobo:wolf|cavalo:horse|bode:goat|passaro:bird|asas:wing winged|borboleta:butterfly|cranio:skull|ampulheta:hourglass|relogio:clock|ruina:ruin|fio:thread|veu:veil|sombra:shadow|crianca:child infant|velho:elder elderly|heroi:hero|esfinge:sphinx|coroa:crown crowned|balanca:scales|olho: eye|raio:lightning|estrela:star|fogo:fire flame|pedra:stone rock|prisma:prism|gaiola:cage|espada:sword|tempestade:storm tempest|saturno:saturn|narciso:narcissus|peixe:fish|janela:window|xadrez:chess|montanha:mountain|caminho:path road journey|ninho:nest|cadeira:chair|pena:feather|musa:muse'.split('|').map(x => { const [k, v] = x.split(':'); return [k, v.trim().split(' ').filter(Boolean)]; }));
/* em inglês também só a palavra inteira: "museum" valia Musa, "Manet" e "many" valiam Velho, "seated" Mar; e fora as de outro sentido comum ("well", "wood", "balance", "old") */
const EN_RE = Object.fromEntries(Object.entries(SIMB_EN).map(([k, l]) => [k, new RegExp(' (' + l.join('|') + ')(s|es)? ')]));
const enSimb = (n, k) => !!EN_RE[k] && EN_RE[k].test(n);
const achaEmCrit = (crit, sy) => temSimb(crit, sy[0]) || enSimb(crit, sy[0]);
const critTxt = q => { if (!q || !CRIT || !CRIT[q]) return ''; return CRIT_N[q] ??= ' ' + normT([CRIT[q].c, CRIT[q].i, CRIT[q].r].filter(Boolean).join(' ')) + ' '; };
criticas().then(() => { try { if (typeof render === 'function' && ['atelie', 'acervo'].includes(view)) render(); } catch (e) {} });

/* o coração: dado um conjunto de temas e emoções, tudo o que se liga a eles */
function relacionar({ temas = [], emocoes = [], excluir, texto = '' } = {}) {
  const t3 = temas.slice(0, 3), temT = s => String(s || '').split(' ').some(k => t3.includes(k)), pals = palavrasDoTexto(texto);
  /* ordena pelo texto primeiro (o que ele escreveu), depois pelo tema; sem nada em comum, fica de fora */
  const rank = (l, chave, nome, resto, tem, n) => l.map((x, j) => ({ x, s: (pals.length ? afinidade(x, chave(x, j), nome(x), resto(x), pals) * 2 : 0) + (temT(tem(x)) ? 1 : 0) })).filter(o => o.s > 0).sort((a, b) => b.s - a.s).slice(0, n).map(o => o.x);
  const em = emocoes.length ? emocoes : EMOCOES.filter(e => temT(e[2])).slice(0, 3);
  const pal = [...new Set(em.flatMap(e => e[5]))].slice(0, 5);
  return {
    temas: t3, emocoes: em,
    conceitos: rank(JUNG_CONCEITOS, c => 'c' + c[0], c => c[0], c => c[2] + ' ' + (c[4] || ''), c => c[1], 5),
    obrasJung: JUNG_OBRAS.filter(o => temT(o[3])).slice(0, 3),
    autores: AUTORES_OBRAS.filter(o => temT(o[3])).slice(0, 3),
    simbolos: rank(SIMBOLOS, s => 's' + s[0], s => s[1], s => s[3] + ' ' + s[4], s => s[2], 6).sort((a, b) => a[1].localeCompare(b[1], 'pt')),
    obras: rank(OBRAS.map((o, i) => [o, i]).filter(([o]) => o[0] !== excluir), ([o, i]) => 'o' + i, ([o]) => o[0], ([o]) => [o[5], (CUR[o[0]] || {}).d, (CUR[o[0]] || {}).en].join(' '), ([o]) => o[4], 6),
    amp: typeof AMP !== 'undefined' ? rank(AMP.map((o, i) => [o, i]).filter(([o]) => o.t !== excluir), ([o, i]) => 'a' + i, ([o]) => o.t, ([o]) => [o.r, o.en, o.orig].join(' '), ([o]) => (o.temas || []).join(' '), 8) : [],
    citacoes: todasCitacoes().filter(c => temT(c[6])).slice(0, 3),
    acordes: ACORDES.filter(a => temT(a[1])).slice(0, 2),
    cores: porQueCores(pal), paleta: pal,
    series: S.perfil.series.filter(s => { const c = cfgSerie(s); return (c.tipo === 'tema' && t3.includes(c.valor)) || (c.tipo === 'simbolo' && SIMBOLOS.find(x => x[0] === c.valor && temT(x[2]))); })
  };
}

/* bloco visual padrão de "ligações", usado nas fichas, no Ateliê e nas telas de consulta */
const corta = (t, n) => t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, '') + '…';
function blocoLigacoes(R, opt = {}) {
  const chips = l => `<div class="linha">${l.join('')}</div>`;
  return `<div class="ligacoes">
    ${R.temas.length ? `<div><span class="rot">Temas</span>${chips(R.temas.map(k => `<span class="chip">${esc(TEMAS[k].n)}</span>`))}</div>` : ''}
    ${R.emocoes.length ? `<div><span class="rot">Emoções e sentimentos</span>${chips(R.emocoes.map(e => `<span class="chip" title="No corpo: ${esc(e[4])}">${esc(e[0])}</span>`))}</div>` : ''}
    ${R.cores.length ? `<div><span class="rot">O que as cores exprimem</span>${R.cores.slice(0, 3).map(c => `<p class="peq"><span class="bolinha" style="background:${c[1]}"></span> <b>${esc(c[0])}:</b> ${esc(c[2])}</p>`).join('')}${P()?.texto && !opt.semPaleta ? `<button class="mini sec" data-act="relPaleta" data-pal="${esc(R.paleta.join(','))}">Usar esta paleta no post</button>` : ''}</div>` : ''}
    ${R.simbolos.length ? `<div><span class="rot">Símbolos do mesmo tema</span>${chips(R.simbolos.map(s => `<button class="mini sec" data-act="relSimb" data-k="${esc(s[0])}" title="${esc(s[3])}">${esc(s[1])}</button>`))}</div>` : ''}
    ${R.conceitos.length ? `<div><span class="rot">Conceitos</span>${chips(R.conceitos.map(c => `<button class="mini sec" data-act="jProcuraTema" data-q="${esc(c[0].replace(/\s*\(.*\)/, ''))}" title="${esc(c[2])}">${esc(c[0])}</button>`))}</div>` : ''}
    ${(() => { if (opt.semObras) return ''; /* uma lista só: as principais e as do acervo, sem repetir a mesma obra */
      const v = new Set(), l = [...R.obras.map(([o, i]) => OBRAS_AMP[i] ?? -1 - i), ...R.amp.map(([, i]) => i)].filter(i => !v.has(i) && v.add(i) && !(i >= 0 && (AMP[i].dup || (opt.q && AMP[i].q === opt.q)))).slice(0, 10);
      return l.length ? `<div><span class="rot">Obras parecidas</span>${chips(l.map(i => i < 0 ? `<button class="mini sec" data-act="ficha" data-i="${-1 - i}">${esc(OBRAS[-1 - i][0])}</button>` : `<button class="mini sec" data-act="ampVer" data-i="${i}" title="${esc(AMP[i].t + ' — ' + AMP[i].artista)}">${esc(corta(AMP[i].t, 34))}</button>`))}</div>` : ''; })()}
    ${R.obrasJung.length || R.autores.length ? `<div><span class="rot">Para ler</span><p class="peq">${[...R.obrasJung.map(o => `${esc(o[1])} <span class="mut">(Jung, ${esc(o[0])})</span>`), ...R.autores.map(o => `${esc(o[1])} <span class="mut">(${esc(o[0])})</span>`)].join(' · ')}</p></div>` : ''}
    ${R.series.length ? `<div><span class="rot">Combina com a série</span>${chips(R.series.map(s => `<span class="chip">${esc(s)}</span>`))}</div>` : ''}
    <div class="linha"><button class="mini" data-act="relTrechos" data-obra="${esc(opt.q || '')}" data-q="${esc(R.temas.map(k => TEMAS[k].n).join(' '))}">Trechos sobre isso</button></div></div>`;
}

/* ---------- fichas de obra: crítica + o que o artista quis exprimir + ligações ---------- */
async function enriquecerFicha(q, temas, pal, titulo) {
  const C = (await criticas())[q] || null; const dl = $('#ficha .ftxt'); if (!dl) return;
  const emo = porQueCores(pal || []).length ? [] : [];
  const R = relacionar({ temas, excluir: titulo }); if (pal?.length) { R.cores = porQueCores(pal); R.paleta = pal; }
  const fonte = C ? `<p class="peq mut">Fonte: <a href="#" data-act="abreLink" data-u="${esc(C.u)}">Wikipédia (${C.l === 'pt' ? 'português' : 'inglês'})</a>, texto sob licença CC BY-SA 4.0.</p>` : '';
  const html = `${C ? `<div class="critica">${C.c ? `<h3>O que o artista viveu e quis exprimir</h3><p>${esc(C.c).replace(/\n/g, '<br>')}</p>` : ''}${C.i ? `<h3>Sobre a obra: interpretação</h3><p>${esc(C.i).replace(/\n/g, '<br>')}</p>` : ''}${!C.c && !C.i && C.r ? `<h3>Sobre a obra</h3><p>${esc(C.r)}</p>` : ''}${fonte}</div>` : ''}
    ${(() => { const t = ' ' + critTxt(q); /* o título não entra (Arthur, 15/12) */ const ss = [...new Set(SIMB_N.filter(([sy, r]) => r.length > 2 && achaEmCrit(t, sy)).map(([sy]) => sy[1]), ...((typeof OBRA_SIM !== 'undefined' && OBRA_SIM.get(q)) || []).map(k => (SIMBOLOS.find(x => x[0] === k) || [, k])[1]))].sort((a, b) => a.localeCompare(b, 'pt')); return ss.length ? `<h3 style="margin-top:14px">Símbolos nesta obra</h3><div class="linha">${ss.map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>` : ''; })()}
    <h3 style="margin-top:14px">Ligações</h3>${blocoLigacoes(R, { q })}`;
  dl.insertAdjacentHTML('beforeend', html);
}
const _fichaRel = abrirFicha;
abrirFicha = function (i) { _fichaRel(i); const o = OBRAS[i], c = CUR[o[0]] || {}; enriquecerFicha(c.q, o[4].split(' '), c.pal || CORES[c.q]?.pal, o[0]); };
const _ampRel = abrirAmp;
abrirAmp = function (i) { _ampRel(i); const o = AMP[i]; enriquecerFicha(o.q, o.temas || [], o.pal, o.t); };
/* ficha ampliada: título original e idioma */
const _ampOrig = abrirAmp;
abrirAmp = function (i) { _ampOrig(i); const o = AMP[i]; if (o.orig) $('#ficha .ftxt dl')?.insertAdjacentHTML('afterbegin', `<dt>Título original</dt><dd>${esc(o.orig)}${o.lg ? ` <span class="mut">(${esc(o.lg)})</span>` : ''}</dd>`); };

/* ---------- Ateliê: "tudo ligado a este texto" ---------- */
const _atelieRel = V.atelie;
V.atelie = () => {
  const h = _atelieRel(), p = P(); if (!p?.texto || !p.temas?.length) return h;
  const tx = textoDoPost(p), R = relacionar({ temas: p.temas, emocoes: emocoesDoPost(p), texto: tx });
  return h.replace('<details class="jungbox"', `<details class="relbox"><summary>Tudo o que se liga a este texto</summary>${blocoLigacoes(R, { pals: palavrasDoTexto(tx).slice(0, 10) })}</details><details class="jungbox"`);
};

/* ---------- Símbolos: obras do acervo em que o símbolo aparece ---------- */
const _simbRel = V.simbolos;
V.simbolos = () => _simbRel().replace(/<option value="">Usar no slide…<\/option>/g, m => m).replace(/<div class="obra"><b>([^<]+)<\/b>/g, (m, nome) => {
  const s = SIMBOLOS.find(x => esc(x[1]) === nome); if (!s || typeof AMP === 'undefined') return m;
  const n = typeof pcObras === 'function' ? pcObras(SIM_OB[s[0]]).length : 0;
  return m + (n ? ` <button class="mini sec" data-act="relSimb" data-k="${esc(s[0])}" title="Abre o Acervo com as obras deste símbolo">Ver no Acervo (${n})</button>` : '');
});

/* ---------- Jung › Cores e emoções ---------- */
const _jungRel = V.jung;
V.jung = () => {
  let h = _jungRel();
  h = h.replace(`<button class="${jAba === 'naodisse' ? 'on' : ''}" data-act="jAba" data-v="naodisse">`, `<button class="${jAba === 'cores' ? 'on' : ''}" data-act="jAba" data-v="cores">Cores e emoções (${CORES_PSI.length})</button><button class="${jAba === 'naodisse' ? 'on' : ''}" data-act="jAba" data-v="naodisse">`);
  if (jAba !== 'cores') return h;
  const corpo = `<p class="peq mut" style="margin-bottom:12px">Síntese de Goethe (Doutrina das cores), Kandinsky (Do espiritual na arte), Itten (A arte da cor), Albers (A interação da cor), Eva Heller (A psicologia das cores), Elliot e Maier (Annual Review of Psychology, 2014) e da simbologia alquímica em Jung. O sentido de uma cor depende do contexto e da cor vizinha: use como orientação.</p>
    <div class="simbs">${CORES_PSI.map(c => `<div class="obra"><div class="amostra" style="background:${c[1]}"></div><b>${esc(c[0])}</b><p class="peq"><span class="mut">Tende a exprimir:</span> ${esc(c[2])}</p><p class="peq"><span class="mut">Pesquisa (Heller):</span> ${esc(c[3])}</p><p class="peq"><span class="mut">Goethe e Kandinsky:</span> ${esc(c[4])}</p><p class="peq"><span class="mut">Jung e alquimia:</span> ${esc(c[5])}</p><p class="peq"><span class="mut">No post:</span> ${esc(c[6])}</p><p class="peq" style="color:var(--verm)">${esc(c[7])}</p></div>`).join('')}</div>
    <h2 style="margin:22px 0 10px">Acordes de cor por emoção</h2><div class="simbs">${ACORDES.map(a => `<div class="obra">${sw(a[2])}<b>${esc(a[0])}</b><p class="peq">${esc(a[3])}</p><div class="linha">${a[1].split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div>${P()?.texto ? `<button class="mini" data-act="relPaleta" data-pal="${esc(a[2].join(','))}">Usar no post</button>` : ''}</div>`).join('')}</div>`;
  return h.replace(/<div class="filtros"[\s\S]*$/, '') + corpo;
};

/* ---------- assistente: paleta da emoção escolhida ---------- */
const _saidaRel = saidaAssistente;
saidaAssistente = function (p) {
  const h = _saidaRel(p); if (!AL?.emo) return h;
  const cs = porQueCores(AL.emo[5]);
  return h.replace('<div class="albloco">', `<div class="dica peq">Cores que exprimem ${esc(AL.emo[0].toLowerCase())}: ${cs.map(c => `<span class="bolinha" style="background:${c[1]}"></span> ${esc(c[0].toLowerCase())} (${esc(c[2].split(',')[0])})`).join(' · ')} <button class="mini sec" data-act="relPaleta" data-pal="${esc(AL.emo[5].join(','))}">Usar esta paleta</button></div><div class="albloco">`);
};

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, p = P();
  if (a === 'relPaleta') { const pal = b.dataset.pal.split(','); p.pal = [...new Set([...pal, ...p.pal])].slice(0, 5); save(); toast('Paleta aplicada ao post e aos prompts'); return; }
  if (a === 'relSimb') { const s = SIMBOLOS.find(x => x[0] === b.dataset.k); fecharFicha(); ampQ = s ? s[1].split(' ')[0] : ''; ampArt = ''; ampTema = ''; ampPag = 1; return ir('acervo'); }
  if (a === 'relTrechos') { fecharFicha(); jQ = (typeof jTrechosDaObra === 'function' && jTrechosDaObra(b.dataset.obra, b.dataset.q)) || b.dataset.q; jAba = 'buscar'; ir('jung'); jEstado = 'Procurando…'; render(); jRes = await buscarTema(jQ); jUltimos = jRes.trechos; jEstado = ''; return render(); }
  if (a === 'abreLink') { e.preventDefault(); return abrir('wiki', b.dataset.u, 'Wikipédia'); }
});
if (V[location.hash.slice(1)]) ir(location.hash.slice(1));

/* ============ simbologia: o texto escolhe as obras pelo que elas RETRATAM (símbolos) e pelas CORES ============ */
function leituraTexto(p) {
  const tx = textoDoPost(p), pals = palavrasDoTexto(tx), temas = p.temas || [];
  const simbT = {};
  for (const s of SIMBOLOS) { const a = afinidade(s, 's' + s[0], s[1], s[3] + ' ' + s[4], pals); if (a >= 3) simbT[s[0]] = 3; }
  temas.slice(0, 3).forEach((k, j) => (TEMAS[k]?.simb || []).forEach(s => { simbT[s] = Math.max(simbT[s] || 0, 1.5 - j * .3); }));
  /* cores: as que exprimem o que o texto diz (pelas emoções do texto e pelos significados das cores) */
  const cores = {};
  const pc = [...pals, ...temas.slice(0, 2).flatMap(k => palavrasDoTexto(TEMAS[k]?.n || ''))].filter(w => w.length >= 5);
  for (const c of CORES_PSI) { const n = ' ' + normT(c[2] + ' ' + c[3] + ' ' + (c[5] || '')) + ' '; const h = pc.filter(w => n.includes(' ' + w.slice(0, Math.min(6, w.length - 1)))).length; if (h) cores[c[0]] = (cores[c[0]] || 0) + Math.min(3, h); }
  return { tx, pals, simbT, cores };
}
function ligaObra(chave, nome, retrata, pal, L, crit = '') {
  const n = ' ' + normT([nome, retrata].join(' ')) + ' ', simb = [], cor = [], pal_ = [], leit = [];
  let s = 0;
  for (const [sy, r] of SIMB_N) if (L.simbT[sy[0]] && r.length > 2) {
    if (temSimb(n, sy[0])) { s += L.simbT[sy[0]] * 2; simb.push(sy[1]); }
    else if (crit && achaEmCrit(crit, sy)) { s += L.simbT[sy[0]] * 1.2; leit.push(sy[1]); } }
  if (crit) { let k = 0; for (const w of L.pals) { if (k >= 4) break; const r = w.length <= 5 ? ' ' + w + ' ' : ' ' + w.slice(0, Math.min(6, w.length - 1)); if (w.length > 3 && crit.includes(r)) { s += .8; k++; } } }
  for (const w of L.pals) { const r = w.length <= 5 ? ' ' + w + ' ' : ' ' + w.slice(0, Math.min(6, w.length - 1)); if (n.includes(r) && !simb.some(x => normT(x).trim().startsWith(w.slice(0, 5)))) { s += 2; pal_.push(w); } }
  for (const c of porQueCores(pal || [])) if (L.cores[c[0]]) { s += Math.min(2, L.cores[c[0]]); cor.push(c[0].toLowerCase()); }
  return { s, simb, cor, pal: pal_, leit };
}
function porQueObra(l) { const p = []; if (l.simb.length) p.push('símbolos: ' + l.simb.join(', ').toLowerCase()); if (l.leit?.length) p.push('na leitura da obra: ' + l.leit.slice(0, 4).join(', ').toLowerCase()); if (l.pal.length) p.push('retrata: ' + l.pal.join(', ')); if (l.cor.length) p.push('cores: ' + l.cor.join(', ')); return p.join(' · '); }
/* obras curadas: símbolos + cores + temas */
sugerirObras = function (temas, base, toque, n = 8, texto) {
  const p = P() || {}, L = leituraTexto(texto ? { ...p, texto, intencao: {} } : p), tk = temas.map(t => t.k || t);
  return OBRAS.map((o, i) => { const c = CUR[o[0]] || {}; const l = ligaObra('o' + i, o[0] + ' ' + o[5], [c.r, c.g, c.d].join(' '), c.pal, L, critTxt(c.q));
    let s = l.s * 2; o[4].split(' ').forEach(k => { const j = tk.indexOf(k); if (j >= 0) s += 2 - j * .4; }); if (o[3] === base) s += .8; if (o[3] === toque) s += .5;
    return { i, s, l }; }).filter(x => x.s > 2).sort((a, b) => b.s - a.s).slice(0, n).map(x => x.i);
};
/* obrasAmpDoTexto (obras do acervo que conversam com o texto do post): definição única em motor-busca.js */
function obrasAmpDoTexto() { return []; }
/* Ateliê, passo 3: "por que esta obra" em cada cartão + obras do acervo ampliado que conversam com o texto */
const _atelieSimb = V.atelie;
V.atelie = () => {
  let h = _atelieSimb(); const p = P(); if (!p?.texto) return h;
  const L = leituraTexto(p);
  h = h.replace(/<div class="obra ?( on|on)?"><b>([^<]*)<\/b>/g, (m, on, t) => { const i = OBRAS.findIndex(o => esc(o[0]) === t); if (i < 0) return m; const c = CUR[OBRAS[i][0]] || {}; const l = ligaObra('o' + i, OBRAS[i][0] + ' ' + OBRAS[i][5], [c.r, c.g, c.d].join(' '), c.pal, L); const q = porQueObra(l); return m + (q ? `<span class="peq" style="color:var(--ouro)">${esc(q)}</span>` : ''); });
  const amp = obrasAmpDoTexto(p, 4);
  if (amp.length) h = h.replace('<section class="pan"><div class="passo"><i>4.</i>', `<section class="pan"><h3 style="margin-bottom:8px">Do acervo: obras cujos símbolos e cores falam do seu texto</h3><div class="obras">${amp.map(({ i, l }) => { const o = AMP[i]; return `<div class="obra"><b>${esc(o.t)}</b><span class="peq mut">${esc(o.artista)}${o.a ? ', ' + esc(o.a) : ''}</span><span class="peq" style="color:var(--ouro)">${esc(porQueObra(l))}</span><div class="linha"><button class="mini" data-act="ampInsp" data-i="${i}">Usar esta obra</button><button class="mini sec" data-act="ampVer" data-i="${i}">Ver detalhes</button></div></div>`; }).join('')}</div></section><section class="pan"><div class="passo"><i>4.</i>`);
  return h;
};

/* ============ emoções do post: automáticas (texto + temas + intenção) ou escolhidas por ele ============ */
function emocoesDoPost(p, n = 3) {
  if (p.emocoesSel?.length) return p.emocoesSel.map(x => EMOCOES.find(e => e[0] === x)).filter(Boolean);
  const tx = textoDoPost(p), nt = normT(tx), tm = p.temas || [], quer = p.intencao?.emo;
  /* só entra emoção com prova no texto (uma palavra dela) ou pedida na intenção; o tema apenas desempata */
  return EMOCOES.map(e => { let s = 0, prova = quer === e[0] || nt.includes(' ' + normT(e[0]).trim());
    for (const w of e[3]) { const ww = normT(w).trim(); if (ww.length > 2 && nt.includes(' ' + ww)) { s += 2; prova = true; } }
    e[2].split(' ').forEach(k => { const j = tm.indexOf(k); if (j >= 0) s += .5 - j * .1; });
    if (quer === e[0]) s += 10; return [e, prova ? s + 1 : 0]; }).filter(x => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
}
const _leituraEmo = leituraTexto;
leituraTexto = function (p) { const L = _leituraEmo({ ...p, texto: p.texto }); const em = emocoesDoPost(p); if (em.length) { for (const k in L.cores) L.cores[k] *= .6; for (const e of em) for (const h of e[5] || []) { const c = corMaisProxima(h); if (c) L.cores[c[0]] = (L.cores[c[0]] || 0) + 1.5; } } return L; };
const _atelieEmo = V.atelie;
V.atelie = () => {
  let h = _atelieEmo(); const p = P(); if (!p?.texto) return h;
  const em = emocoesDoPost(p), auto = !p.emocoesSel?.length;
  const ctl = `<div><span class="rot">Emoções e sentimentos <span class="peq mut" style="text-transform:none;letter-spacing:0">${auto ? '(sugeridas pelo texto: clique para tirar, ou escolha outras)' : '(escolhidas por você)'}</span></span><div class="linha">${em.map(e => `<button class="mini pri" data-act="relEmoTira" data-k="${esc(e[0])}" title="No corpo: ${esc(e[4])}. Clique para tirar">${esc(e[0])} ✕</button>`).join('')}
    <select id="relEmoAdd" style="width:auto"><option value="">+ escolher emoção</option>${[...EMOCOES].sort((a, b) => a[0].localeCompare(b[0], 'pt')).filter(e => !em.includes(e)).map(e => `<option>${esc(e[0])}</option>`).join('')}</select>${auto ? '' : '<button class="mini sec" data-act="relEmoAuto">Voltar ao automático</button>'}</div></div>`;
  return h.replace(/<div><span class="rot">Emoções e sentimentos<\/span><div class="linha">[\s\S]*?<\/div><\/div>/, ctl);
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act^="relEmo"]'); if (!b) return; const p = P(); if (!p) return;
  if (b.dataset.act === 'relEmoTira') p.emocoesSel = emocoesDoPost(p).map(x => x[0]).filter(x => x !== b.dataset.k);
  if (b.dataset.act === 'relEmoAuto') delete p.emocoesSel;
  if (!p.emocoesSel?.length) delete p.emocoesSel; p.intencao && (p.intencao.emo = p.emocoesSel?.[0] || p.intencao.emo); save(); render(); });
document.addEventListener('change', e => { if (e.target.id !== 'relEmoAdd' || !e.target.value) return; const p = P(); p.emocoesSel = [...emocoesDoPost(p).map(x => x[0]), e.target.value].slice(-4); save(); render(); });

/* ============ símbolo ↔ tema ↔ obra: leitura mais inteligente ============
   1) o símbolo é achado no texto também por sinônimos (cobra → serpente, lágrima → água…);
   2) os temas do post puxam os símbolos que pertencem a eles, e vice-versa;
   3) na obra, o símbolo conta pelo título, pelo que ela retrata (pt e en) e pela leitura crítica;
   4) obra onde vários símbolos do texto aparecem juntos sobe mais (constelação simbólica);
   5) o "porquê" mostra a cadeia: palavra do texto → símbolo (e o que ele significa) → obra. */
const SIMB_PT = Object.fromEntries('serpente:cobra|espelho:reflexo refletir|mascara:disfarce fachada aparenc|lua:noite lunar|sol:luz amanhec solar|agua:rio lago chuva lagrim chorar|mar:oceano onda mares|poco:fundo profund|caverna:gruta|labirinto:perdid confus|escada:subir descer degrau|ponte:travessi atravess|chave:abrir segredo|porta:limiar entrada passagem|arvore:tronco galho folha|raiz:raizes origem ancestr|ovo:gestac nascer|mandala:circulo centro inteir|fenix:renasc cinzas recomec|lanterna:escurid ilumin|vela:chama luzinha|rosa:flor florir|barco:navegar naufrag travessia|ilha:isolad isolamento sozinh|torre:alto vigia|jardim:cultivar plantar|floresta:mata bosque selva|lobo:instinto selvagem fera|passaro:ave pomba corvo voar voo|asas:voar voo liberd|borboleta:casulo metamorf|cranio:caveira morte morrer finitude|ampulheta:tempo passar|relogio:hora horas pressa|ruina:escombro desmoron destru|fio:tecer linha costur|veu:cortina oculto escondid|crianca:menino menina bebe infanc filho|velho:idoso ancia sabio velhic|heroi:coragem jornada|coroa:rei rainha poder|balanca:justic equilib|olho:olhar visao enxergar|raio:subito revelac|estrela:destino guia|fogo:chama incend queim paixao|pedra:rocha dureza|gaiola:prisao preso aprision|espada:luta corte cortar|tempestade:trovao temporal turbul|janela:paisagem horizonte|caminho:estrada jornada trilha|ninho:lar casa acolh|montanha:cume escalar|musa:inspirac|peixe:pescar profundez'.split('|').map(x => { const [k, v] = x.split(':'); return [k, v.split(' ').filter(Boolean)]; }));
const SIMB_ROT = s => { const sy = SIMBOLOS.find(x => x[0] === s); return sy ? sy[3].split(/[.,:]/)[0].trim().toLowerCase() : ''; };
const _leituraSimb = leituraTexto;
leituraTexto = function (p) {
  const L = _leituraSimb(p), nt = ' ' + normT(L.tx || '') + ' ', temas = p.temas || [];
  L.simbPor = {};
  for (const s of SIMBOLOS) {
    let w = temSimb(nt, s[0]) ? s[1].toLowerCase() : (SIMB_PT[s[0]] || []).find(x => x.length > 4 ? nt.includes(' ' + x) : new RegExp(' ' + x + '(s|es)? ').test(nt)); /* palavra curta só inteira: "ave" não é "aventura", "mata" não é "matar" */
    if (w) { const wi = nt.match(SIMB_RE.get(s[0])), m = wi ? [0, wi[2]] : nt.match(new RegExp(' (' + normT(w).trim().split(' ')[0] + (w.length > 4 ? '[a-z]*)' : '(?:s|es)?) '))); L.simbT[s[0]] = Math.max(L.simbT[s[0]] || 0, 3); L.simbPor[s[0]] = 'no texto: “' + (m ? m[1] : w) + '”'; continue; }
    const tj = s[2].split(' ').map(k => temas.indexOf(k)).filter(j => j >= 0 && j < 4);
    if (tj.length) { const v = 1.4 - Math.min(...tj) * .25 + (tj.length - 1) * .4; if (v > (L.simbT[s[0]] || 0)) L.simbT[s[0]] = v; L.simbPor[s[0]] ||= 'tema: ' + (TEMAS[temas[Math.min(...tj)]]?.n || temas[Math.min(...tj)]).toLowerCase(); }
    else if (L.simbT[s[0]]) L.simbPor[s[0]] ||= 'pelo sentido do texto';
  }
  return L;
};
const _ligaSimb = ligaObra;
ligaObra = function (chave, nome, retrata, pal, L, crit = '') {
  const l = _ligaSimb(chave, nome, retrata, pal, L, crit), n = ' ' + normT([nome, retrata].join(' ')) + ' ';
  /* símbolo que a obra retrata em inglês ou por sinônimo */
  for (const sy of SIMBOLOS) if (L.simbT[sy[0]] && !l.simb.includes(sy[1]) && !l.leit.includes(sy[1])) {
    if (enSimb(n, sy[0]) || (SIMB_PT[sy[0]] || []).some(w => w.length > 4 && n.includes(' ' + w))) { l.s += L.simbT[sy[0]] * 1.8; l.simb.push(sy[1]); }
  }
  const k = l.simb.length + l.leit.length * .6;
  if (k >= 2) l.s *= 1 + Math.min(.6, (k - 1) * .2);
  l.cadeia = [...l.simb, ...l.leit].slice(0, 3).map(nm => { const sy = SIMBOLOS.find(x => x[1] === nm); if (!sy) return nm; const por = L.simbPor?.[sy[0]], sig = SIMB_ROT(sy[0]); return nm + (sig ? ' (' + sig + ')' : '') + (por ? ' ← ' + por : ''); });
  return l;
};
porQueObra = function (l) { const p = []; if (l.cadeia?.length) p.push(l.cadeia.join(' · ')); if (l.pal.length) p.push('retrata: ' + l.pal.join(', ')); if (l.cor.length) p.push('cores: ' + l.cor.join(', ')); return p.join(' · '); };
