/* Ateliê Psi · a busca entende o que foi escrito (Arthur, 30/12: "veja como deixar a busca mais inteligente")
   Vale na Biblioteca e no Acervo, antes de procurar:
   1. erro de escrita: "inconciente" → inconsciente, "Klint" → Klimt (a tela diz o que foi procurado);
   2. pergunta ou pedido: "o que é a sombra", "frases sobre amor", "como lidar com a raiva" → o assunto;
   3. autor + assunto: "o que Jung diz sobre casamento" → casamento, só nos livros de Jung;
   4. entre aspas: o texto exato;
   5. assuntos de hoje que os livros dizem com outras palavras (burnout, impostor, redes sociais, ninho vazio…);
   6. palavra que os livros quase não têm: também as de sentido próximo (palavras-perto.json), com menos peso. */

/* 5. assunto → como os livros falam dele ("=" no fim: palavra inteira; "~": só próximo, vale menos) */
_FRASES.unshift(
  [/\b(sindrome d[aeo]s? impostora?|impostora?s?|(me sinto|sou|ser) (uma )?(fraude|farsa)|nao (me )?sinto (que )?mereco|nao sou bo[am] o (suficiente|bastante))\b/, [['impostor', 'fraude', 'desvaloriza', 'inferioridade', 'autoestima', 'nao valho', 'nao mere', 'capataz', '~insegur', '~incapaz', '~grandios']], 1],
  [/\b(burn ?out|esgotamento( (mental|profissional|emocional))?|exaust(ao|[oa])|esgotad[oa]|sobrecarga|sobrecarregad[oa])\b/, [['burnout', 'esgotad', 'esgotament', 'exaust', 'sobrecarg', 'sobrecarreg', 'fadiga', 'estresse', 'stress', 'cansac', '~capataz', '~workahol']], 1],
  [/\bninho vazio\b|\bfilh[oa]s? (saiu|sairam|foi embora|foram embora|foi morar|cresceu|cresceram|casou)( de casa| fora)?\b/, [['deixar o ninho', 'abandonar o ninho', 'separar se dos filhos', 'filhos adultos', 'filhos crescid', 'deixar os filhos', 'filhos saem', 'filhos se vao', 'perder os filhos', 'filho parte', 'demeter', '~desligamento', '~desprend']], 1],
  [/\bcrise d(os|e) (30|40|50|trinta|quarenta|cinquenta)( anos)?\b|\bcrise d[ae] meia idade\b/, [['meia idade', 'meio da vida', 'metade da vida', 'segunda metade', 'quarenta anos', 'cinquenta anos', 'quarta decada', 'entardecer da vida', 'meio dia da vida']], 1],
  [/\b(redes? socia(l|is)|instagram|facebook|tik ?tok|whatsapp|likes|curtidas|seguidores|influencer|influenciador[ae]?s?)\b/, [['persona=', 'papel social', 'opiniao dos outros', 'opiniao publica', 'olhar dos outros', 'aprovacao', 'aparencias', 'prestigio', 'ser vist', 'aplauso', '~mascara', '~massa=', '~coletiv']], 1],
  [/\b((vicio|viciad[oa]|dependencia) (em|no|n[ao]s?|de|do) )?(celular|smartphone|internet|telas?|videogames?|jogos?|games?)\b(?= |$)/, [['vicio', 'viciad', 'toxicoman', 'compuls', 'dependen', 'distrac', '~internet', '~telefone', '~televis', '~fuga=']], 1],
  [/\bdependencia (emocional|afetiva)\b|\bdependente emocional(mente)?\b|\bco ?dependencia\b/, [['dependencia', 'dependente', 'simbio', 'fusao', 'apego', 'agarra', '~separacao', '~autonomia'], ['amor', 'afet', 'relacionament', 'vinculo', 'mae=', 'parceir', 'emocion']], 1],
  [/\b(relac(ao|oes)|relacionamentos?|amor(es)?|casamento|namoro|homem|mulher|pessoas?) (toxic[oa]s?|abusiv[oa]s?)\b/, [['relacionament', 'casament', 'parceir', 'casal=', 'marido', 'esposa', 'amor='], ['toxic', 'abus', 'destrutiv', 'agressor', 'vitima', 'humilha', 'submiss', 'dominad', 'sadomasoq', 'masoquis', 'controla', 'violen', 'barba azul', '~poder=']], 1],
  [/\b(gas ?lighting|manipulac(ao|oes)|manipulador[ae]?s?|manipula)\b/, [['manipul', 'chantag', 'faz se de vitima', 'projeta a culpa', 'por a culpa no outro', 'culpa sobre outrem', 'agressor', '~distorc']], 1],
  [/\b(crianca (interior|interna)|minha crianca|crianca ferida)\b/, [['crianca interior', 'crianca interna', 'crianca dentro', 'crianca divina', 'crianca eterna', 'crianca que fomos', 'crianca que fui', 'crianca em nos', 'crianca no adulto', 'arquetipo da crianca', 'motivo da crianca', 'crianca abandonada', 'infantil no adulto', 'crianca ferida']], 1],
  [/\b(nao (sai|saem|consigo sair|sair) d[ea] casa( dos pais)?|sair da casa dos pais|filho adulto|filh[oa] de 30 anos)\b/, [['casa dos pais', 'casa paterna', 'casa materna', 'separar se dos pais', 'separar se da mae', 'desligar se dos pais', 'dependencia dos pais', 'preso a mae', 'presa a mae', 'puer=', 'eterno adolescente', 'complexo materno', 'filhinho da mamae', 'laco com a mae', 'infantilism']], 1],
  [/\b((ama|amar|amo|amam|amava) demais|amor demais)\b/, [['ama demais', 'amar demais', 'amor cego', 'sacrifica se pel', 'por amor a ele', 'entregar se', 'paixao', 'apaixon', 'idealiza', 'dependen', '~renuncia']], 1],
  [/\b(sempre )?(escolh\w+|me apaixono|atraio|so encontro|so atraio)( sempre)?( por| pel[oa]| o| a| as| os)*( mesm[oa]s?)?( tipo de)? (pessoas?|homens?|mulher(es)?|parceir[oa]s?|caras?|tipos?)( errad[oa]s?| indisponive(l|is))?\b/, [['escolha do parceir', 'escolha amorosa', 'escolha instintiva', 'escolhe o parceir', 'escolher o parceir', 'escolher um parceir', 'escolhe', 'projec', 'projeta', 'imagem da anima', 'imagem do animus'], ['parceir', 'casament', 'apaixon', 'enamor', 'amor=', 'conjug', 'marido', 'esposa']], 1],
  [/\brepit\w* (sempre )?(os? )?(mesm[oa]s? )?(erros?|padr(ao|oes)|historias?|coisas?)\b|\bmesmos? (erros?|padr(ao|oes))( de novo| sempre)?\b/, [['repetir', 'repete=', 'repetem', 'repetic', 'compulsao', 'mesmo erro', 'mesmos erros', 'sempre de novo'], ['destino', 'complexo', 'padrao', 'padroes', 'neuros', 'incons', 'erro=', 'erros=', 'conflito']], 1],
  [/\b(me compar\w*|comparar se|compar\w+ com (os |as )?(outros|outras|todo mundo))\b/, [['comparar se', 'compara se', 'comparo me', 'comparac', 'inferioridade', 'inveja', 'invejos', 'melhor do que os outros', 'menos do que os outros', 'autoestima', '~rivalidade']], 1],
  [/\bfim (do|de) (namoro|casamento|relacionamento|noivado)\b|\b(terminar|termino|terminei|acabar|sair) (com |o |do |de |um )*(namoro|casamento|relacionamento|noivado|relacao|namorad[oa])\b/, [['separac', 'separar se', 'divorci', 'ruptura', 'rompi', 'rompe', 'termino', 'abandon', 'fim do amor', 'fim do casament'], ['relacionament', 'casament', 'parceir', 'amor', 'casal=', 'marido', 'esposa']], 1],
  [/\bmorte (do|da|de) (meu |minha |um |uma )?(cachorr[oa]|cao|gat[oa]|animal|bicho|pet)\b|\b(perdi|morreu) (o |a )?(meu|minha) (cachorr[oa]|cao|gat[oa]|animal|bicho|pet)\b/, [['cachorr', 'cao=', 'caes=', 'gato=', 'gata=', 'animal=', '~bicho'], ['morte=', 'morreu=', 'morrer=', 'luto=', 'enterr', 'psicopompo', 'perda=']], 1],
  [/\b(nu|nua|pelad[oa]|sem roupa|sem roupas)\b/, [['nu=', 'nua=', 'nudez', 'despid', 'sem roupa', 'pelad']], 1],
  [/\bdentes? (cai\w*|quebra\w*|podres?|mole)\b|\b(cai\w*|perd\w*) (os |um |meus? )?dentes?\b|^dentes?$/, [['dente=', 'dentes=', 'dentic', 'desdent']], 1],
  [/\bagua (suja|turva|escura|barrenta|parada)\b/, [['agua suja', 'aguas sujas', 'agua turva', 'aguas turvas', 'agua escura', 'aguas escuras', 'agua negra', 'aguas negras', 'aguas profundas', 'aguas paradas', 'lamacent', 'lama=', 'lodo', 'pantano', 'agua estagnada']], 1],
  [/\b(sonh\w+ (com )?(o |a |meu |minha |um |uma )?)?ex( (namorad[oa]|marido|mulher|espos[oa]))?\b(?= |$)/, [['ex marido', 'ex mulher', 'ex namorad', 'ex espos', 'antigo amor', 'amor passado', 'amor perdido', 'antiga namorada', 'antigo namorado', 'antigo amante', 'separou se', 'depois da separacao']], 1],
  [/\bnao (consigo )?(chor\w+)\b/, [['chor', 'lagrima'], ['homem=', 'homens=', 'meninos=', 'masculin', 'nao chor', 'incapaz de chorar', 'reprim', 'sem lagrimas', 'endurec', 'nao conseg']], 1],
  [/\b(minha|a) mae (me )?(control\w+|sufoc\w+|prende|domina\w*|manda)\b|\bmae (controladora|possessiva|superprotetora|toxica|narcisista|sufocante|dominadora)\b/, [['mae=', 'matern'], ['devorador', 'devora', 'possessiv', 'prende', 'domina', 'controla', 'superproteg', 'sufoca', 'mae terrivel', 'nao larga', 'agarra', 'complexo materno negativ']], 1],
  [/\b(meu|o) pai (nunca|nao|jamais) (me )?(elogi\w+|reconhec\w+|valoriz\w+|aprov\w+|apoi\w+|aceit\w+|quis|amou|ama|viu|abrac\w+|falou)( comigo)?\b|\bpai (ausente|frio|distante|autoritario|critico|severo|exigente)\b|\b(aprovacao|elogio|reconhecimento|amor) do (meu )?pai\b|\bmeu pai (so |sempre |vive )*(me )?(critic\w+|rejeit\w+|despre\w+|compar\w+|humilh\w+)\b|\bnunca fui (boa|bom|suficiente) (o bastante )?para (o )?meu pai\b/, [['!complexo paterno negativ', '!criticava os filhos', '!pai rejeitador', '!favorito do pai', '!vendidos pelo pai', '!juiz paternal', '!nunca para de me governar', '!o autoritario e hostil', '!voz dos pais', 'pai=', 'paterno=', 'paterna='], ['complexo paterno', 'elogi', 'aprovac', 'reconhecimento=', 'ser reconhecid', 'critica', 'rejeitad', 'rejeic', 'sever', 'autoritari', 'sarcastic', 'decepcion', 'insuficien', 'nao eram nada']], 1],
  [/\b(vontade de |quero |queria )(sumir|desaparecer|fugir( de tudo)?|largar tudo)\b/, [['fuga=', 'fugir', 'foge=', 'retirar se', 'isolar se', 'retraimento', 'retirar se do mundo', 'desistir', 'desejo de morte', 'cansaco de viver', '~solidao', '~isolament', '~refugi']], 1],
  [/\b(nao (aguento|suporto|gosto|quero)( mais)?|odeio|cansad[oa] d[oe]|infeliz n[oa]) (o |a |do |da |de |no |na )?(meu |minha |mais )*(trabalho|emprego|profissao|servico|carreira)\b/, [['!capataz', '!workahol', '!excesso de trabalho', '!trabalho excessivo', '!trabalhar demais', '!esgotamento profissional', '!desempenho maximo', 'trabalho=', 'trabalhar', 'emprego', 'profiss', 'carreira'], ['cansac', 'cansad', 'exaust', 'esgotad', 'esgotam', 'sobrecarg', 'sobrecarreg', 'sem sentido', 'tedio', 'infeliz', 'insatisf', 'capataz', 'workahol', 'escravo do', 'obrigado a trabalhar', '~frustr', '~monoton', '~ocio=']], 1],
  [/\b(minha vida|meu mundo|tudo) (virou( de cabeca para baixo)?|desab\w*|desmoron\w*|caiu|ruiu)( na minha cabeca| em cima de mim)?\b|\b(virou )?de cabeca para baixo\b|\bperdi o chao\b/, [['desmoron', 'desorienta', 'desabou', 'desaba=', 'crise=', 'colapso', 'reviravolta', 'chao sob os pes', 'perder o chao', 'torre fulminada', '~catastrof', '~caos='], ['vida=', 'transforma', 'mudanca', 'consciencia=', 'eu=']], 1],
  [/\b(perdi|sem|nao tenho( mais)?|falta de) (a )?vontade de (viver|nada)\b|\bnada (mais )?(faz|tem) (mais )?(sentido|graca)\b|\bcansad[oa] (da vida|de viver)\b/, [['sem sentido', 'perda de sentido', 'falta de sentido', 'desejo de morrer', 'nao queria mais viver', 'cansaco de viver', 'desespero', 'desesper', 'suicid', 'apatia', 'depress', 'melancol', 'vazio existencial']], 1],
  [/\bninguem (me )?(entende|compreende|escuta|ouve|ve)\b|\bnao me (entendem|compreendem|escutam|ouvem|veem)\b/, [['incompreen', 'mal compreend', 'mal entendid', 'nao me compreend', 'nao me entend', 'nao e compreendid', 'ser compreendid', 'sentir se compreendid', 'solidao', 'solitari', 'isolament']], 1],
  [/\b(cansad[oa]|cansei|canso|exaust[oa]|farta?) de (cuidar|ajudar|sustentar|ser forte|carregar)( de| d[oa]s?| tudo)?( todo mundo| todos| outros)?\b|\bcuido de (todo mundo|todos)\b|\bcuidar de (todo mundo|todos)\b|\bninguem cuida de mim\b|\b(sempre )?(fui|sou) (o|a) forte( da familia)?\b/, [['!recurso natural ilimitado', '!aprender a dizer nao', '!mascara de serva', '!necessidades dos outros', '!so podia ser heroi', '!capataz interior', 'cuidar', 'cuida=', 'cuidam=', 'cuidador', 'tomar conta', 'sacrificar se', 'sacrifica se', 'auto sacrificio', 'demeter'], ['cansad', 'cansac', 'exaust', 'esgotad', 'esgotament', 'sobrecarreg', 'ressentid', 'ressentiment', 'proprias necessidades', 'dizer nao', '~deprimid']], 1],
  [/\b(raiva|odio|magoa|rancor|ressentimento|ressentid[oa]) (da|de|com|pela|contra)( a)?( minha)? mae\b|\bodeio (a )?minha mae\b/, [['!complexo materno negativ', '!defesa contra a mae', '!mae competitiva', 'mae devoradora', 'mae rejeit', 'mae=', 'maes='], ['raiva', 'odio', 'odeia', 'odiava', 'hostilid', 'hostil=', 'rancor', 'ressentiment', 'rebel', 'zangad', 'enfurec', 'rejeit']], 1],
  [/\bculp\w* (por|de|quando|em|se)( eu)? (descans\w*|par\w+|relax\w*|nao fazer nada|tir\w+ (ferias|folga))\b|\bnao (consigo|sei) (descansar|parar|relaxar|ficar parad[oa]|fazer nada)\b/, [['!capataz interior', '!ocio=', '!ociosidade', 'descans', 'repous', 'nao fazer nada', 'pausa', 'lazer', 'quietude', 'inquiet', 'agitac'], ['culpa', 'consciencia pesada', 'exig', 'desempenho', 'produtiv', 'trabalh', 'funcionario', 'parar=', 'parado=']], 1],
  [/\b(casamento|relacionamento|namoro|relacao) (em|esta em) crise\b|\bcrise (no|do|de) (meu )?(casamento|relacionamento|casal|namoro)\b|\bcasamento (infeliz|ruim|frio|acabando)\b/, [['!casal contencioso', '!crise conjugal', '!crise no casamento', '!crise do casamento', '!casamento infeliz', 'casament', 'casal=', 'casais=', 'conjug', 'marido', 'esposa', 'relacionament'], ['crise', 'conflit', 'infeliz', 'separac', 'divorci', 'briga', 'discuss', 'tensao', 'desilus', 'contencios', 'tedio']], 1],
  [/\bfalta de sentido\b|\b(perdi|perder|sem|encontrar|achar|buscar|qual)( o)? sentido( da vida| de viver)?\b|\bvida (nao tem|sem|nao faz) sentido\b|\bvazio existencial\b/, [['sentido da vida', 'sem sentido', 'falta de sentido', 'perda de sentido', 'sentido para a vida', 'vazio existencial', 'ausencia de sentido', 'vontade de sentido', 'vida tem sentido', 'sentido de sua vida', 'sentido da sua vida', 'significado da vida', 'vida sem significado']], 1]);
_IDEIAS.push(
  [/^narcis/, ['narcis', 'grandios', '~vaidad', '~amor proprio']], [/^autoestima$/, ['autoestima', 'amor proprio', 'valor proprio', 'autovaloriz', '~inferioridade', '~autoconfianca']],
  [/^(fracass|falhei|falhar$)/, ['fracass', 'insucess', 'malogr', 'falhou', 'falhar']], [/^(rejei)/, ['rejeit', 'rejeic', 'repudi', '~abandon']],
  [/^(aborto|abortei)/, ['aborto', 'abortar', 'aborti', '~gravid']], [/^(gravid|gesta)/, ['gravid', 'gestac', 'parto=', '~concepcao']],
  [/^(ex)$/, ['ex marido', 'ex mulher', 'ex namorad']], [/^(toxic|abusiv)/, ['toxic', 'abusiv', 'destrutiv', 'venenos', 'nociv']],
  [/^(insonia|insone)/, ['insonia', 'insone', 'nao dorm', 'sem dormir', 'nao conseguia dormir', '~vigilia']], [/^(perdoar|perdoo|perdao|perdoei)/, ['perdoar', 'perdao', 'perdoa', 'perdoe', '~reconcili']],
  [/^(control)/, ['controla', 'controle', 'dominador', '~domina']], [/^(cachorr|cao$|caes$)/, ['cachorr', 'cao=', 'caes=', 'cadela']],
  [/^(desempreg|demitid|demissao)/, ['desempreg', 'demitid', 'demiss', 'perdeu o emprego', 'emprego', '~profissao', '~aposent']], [/^(aposenta)/, ['aposent', 'segunda metade da vida', '~velhice', '~profissao']],
  [/^(timid|introvert)/, ['timid', 'introvert', '~retraid', '~acanhad']], [/^(ciumes?$|ciument)/, ['ciume', 'ciument']]);

/* 6. palavras de sentido próximo (só as que os livros ou as obras têm) */
let PERTO_PAL = null;
fetch('palavras-perto.json').then(r => r.json()).then(d => { PERTO_PAL = d; _entMemo.clear(); }).catch(() => { PERTO_PAL = {}; });
const pertoDe = w => { const x = PERTO_PAL && Object.hasOwn(PERTO_PAL, w) ? PERTO_PAL[w] : ''; return x && x[0] !== '=' ? x.split(' ') : []; };

/* 1. erro de escrita. Só mexe em palavra que nem os livros nem as obras têm */
let _VOC = null, _vocP = null;
/* feito aos pedacinhos com o programa parado (prepara, no fim do arquivo); se a busca vier antes, termina na hora */
function _vocab() {
  if (_VOC && _VOC.t === TL && _VOC.o === AMP.length) return _VOC;
  if (!_vocP || _vocP.t !== TL || _vocP.o !== AMP.length) _vocP = { t: TL, o: AMP.length, g: _vocabPassos() };
  let x; do x = _vocP.g.next(); while (!x.done); _vocP = null; return (_VOC = x.value);
}
function* _vocabPassos() {
  const m = new Map(), som = new Map(), poe = (ws, p) => { for (const w of ws) if (w.length > 2) m.set(w, (m.get(w) || 0) + p); };
  let conta = 0;
  for (const c of todasCitacoes()) { poe(new Set((_nTxt(c) + _nTit(c)).split(/[^a-z]+/)), 1); if (++conta % 25 === 0) yield; }
  for (const o of AMP) poe(new Set((o._bn || (o._bn = nB(o.busca || ''))).split(/[^a-z]+/)), 1), ++conta % 50 || (yield);
  for (const v of VIV) poe(new Set(nB([v.n, ...v.ex].join(' ')).split(/[^a-z]+/)), 1);
  /* nomes que valem mesmo aparecendo pouco: artistas, autores, sinônimos de grafia, emoções */
  for (const s of [...new Set(AMP.map(o => o.artista)), ...Object.values(TL.livros), ...SINON.keys(), ...SINON.values(), ...EMOCOES.map(e => e[0])]) poe(new Set(nB(s).split(/[^a-z]+/)), 6);
  /* nomes próprios: artistas, autores e mitos */
  const nomes = new Set([...new Set(AMP.map(o => o.artista)), ...Object.keys(MIT_TR || {}).filter(k => !/mandala/.test(k)), ...Object.values(TL.livros).map(v => (v.match(/\(([^()]*)\)\s*$/) || [])[1] || '')].flatMap(s => nB(s).trim().split(/[^a-z]+/)).filter(w => w.length > 5));
  yield;
  for (const [w, n] of m) { if (++conta % 2000 === 0) yield; if (n < 6) continue; const k = _som(w); if (!som.has(k) || m.get(som.get(k)) < n) som.set(k, w); }
  return { t: TL, o: AMP.length, m, som, nomes: [...nomes], ehNome: nomes, arts: [...new Set(AMP.map(o => nB(o.artista).trim()))].filter(a => a.includes(' ')), l: [...m].filter(x => x[1] >= 8 && x[0].length > 4) };
}
/* como a palavra soa: erros de português não mudam o som (ss/ç/sc, x/ch, g/j, letras dobradas, u/o no fim) */
const _som = w => w.replace(/ph/g, 'f').replace(/th/g, 't').replace(/y/g, 'i').replace(/w/g, 'v').replace(/^h/, '').replace(/([^cln])h/g, '$1').replace(/(.)\1+/g, '$1').replace(/x?s?c(?=[ei])|xs/g, 's').replace(/ch/g, 'x').replace(/z/g, 's')
  .replace(/g(?=[ei])/g, 'j').replace(/ck|k|q(?=u)/g, 'c').replace(/m(?=[^aeiou]|$)/g, 'n').replace(/l(?=[^aeiouh]|$)/g, 'u').replace(/(.)\1+/g, '$1').replace(/u(s?)$/, 'o$1').replace(/i(s?)$/, 'e$1');
function _erros(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 9; let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; let m = i;
    for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1); m = Math.min(m, c[j]); }
    if (m > max) return 9; p2 = p; p = c; }
  return p[b.length];
}
function certaPal(w) {
  if (w.length < 4 || /\d/.test(w)) return w; const V = _vocab(), n = V.m.get(w) || 0;
  /* nome próprio com uma letra errada ("Rembrant", "Afrodita"): vale mesmo que a forma errada apareça num livro */
  if (n < 8 && w.length > 6 && !V.ehNome.has(w)) { const x = V.nomes.find(x => x[0] === w[0] && x.slice(0, 4) === w.slice(0, 4) && _erros(w, x, 1) === 1 && (V.m.get(x) || 0) > n * 4 && !w.startsWith(x) && !x.startsWith(w)); if (x) return x; }
  if (n > 1) return w;
  const t = PERTO_PAL?.[w]; if (!n && typeof t === 'string' && t[0] === '=') return t.slice(1);
  const s = V.som.get(_som(w)); /* "renasci", "devolvi" são flexões, não erros */
  if (s && s !== w && !(/[ie]$/.test(w) && w.slice(0, -1) === s.slice(0, -1)) && V.m.get(s) >= (n ? 25 : 6)) return s;
  if (n || t) return w;
  /* flexão que os livros não têm ("comparo"): a raiz basta */
  const r = _radB(w).replace(/[=+]/, ''); if (r.length >= 5 && V.l.some(x => x[0].startsWith(r))) return w;
  if (w.length < 6) return w; const max = w.length >= 9 ? 2 : 1; let m = null, v = -1;
  for (const [x, f] of V.l) { if (x[0] !== w[0] || Math.abs(x.length - w.length) > max) continue; const d = _erros(w, x, max); if (d > max) continue; const k = Math.log(f) - d * 4 + 20; if (k > v) { v = k; m = x; } }
  return m || w;
}

/* 2. o pedido em volta do assunto */
const _PEDIDO = [/^(o )?que (e|sao|significa[m]?|quer dizer|vem a ser) /, /^(qual|quais) (e |sao )?(o |a |os |as )?(significados?|sentido|conceito|definicao|simbologia|simbolismo|diferenca|relacao) (d[eoa]s? |entre )/, /^(significado|simbologia|definicao|conceito|explicacao) d[eoa]s? /, /^(a )?diferencas? entre /,
  /^(me )?(fal[ea]|explique|explica|conte|mostre|mostra|ache|acha|procure|procura|busque|encontre)( me)? (sobre |uma? |algo sobre )?/, /^(eu )?(quero|queria|preciso|gostaria)( de)?( (falar|escrever|postar|saber|ler|um|uma|fazer um post))*( (sobre|de|d[ao]s?))? /,
  /^(um |uma |uns |umas )?(citac(ao|oes)|frases?|trechos?|textos?|livros?|algo|posts?|legendas?|reflex(ao|oes))( (curt[oa]s?|bonit[oa]s?|boas?|bons|bom|fortes?|profund[oa]s?|famos[oa]s?))* (sobre|que fal[ae]m? (de|sobre|d[ao]s?)|para|com|d[eoa]s?) /,
  /^como (eu )?(posso )?(lidar|conviver) com /, /^como (eu )?(posso )?(superar|vencer|enfrentar|entender|tratar|curar|aceitar) /, /^(por ?que|sera que) (?=\S+ )/];
const _PEDIDO_OBRA = /^(um |uma |uns |umas )?(quadros?|pinturas?|obras?|telas?|imagem|imagens|esculturas?|arte)( (famos[oa]s?|bonit[oa]s?))* (sobre|que (mostr[ae]m?|fal[ae]m? (de|sobre)|represent[ae]m?|retrat[ae]m?)|com|d[eoa]s?) /;
/* corta no texto como foi escrito: as palavras normalizadas são as mesmas, na mesma ordem */
function _semPedido(q, obra) {
  const orig = String(q).trim().replace(/[?!.]+$/, '').split(/\s+/); if (orig.some(w => /-/.test(w)) && orig.length < 3) return q;
  let i = 0; const resto = () => nB(orig.slice(i).join(' ')).trim() + ' ';
  for (let k = 0; k < 3; k++) { const n = resto(), r = [..._PEDIDO, ...(obra ? [_PEDIDO_OBRA] : [])].map(re => n.match(re)).find(Boolean); if (!r) break;
    const c = r[0].trim().split(' ').length; if (i + c >= orig.length) break; i += c; }
  if (i) while (i < orig.length - 1 && /^(o|a|os|as|um|uma)$/i.test(orig[i])) i++;
  return i ? orig.slice(i).join(' ') : orig.join(' ');
}

/* 3. autor + assunto */
let _aut = null;
function _autorNaBusca(q) {
  _livrosDaBusca('jung'); if (!_livN) return null;
  if (_aut?.l !== _livN.l) { const m = new Map(); for (const [k, , a] of _livN.l) for (const w of a.trim().split(' ')) if (w.length > 3) (m.get(w) || m.set(w, new Set()).get(w)).add(k); for (const w of ['maria', 'louise', 'carl', 'gustav', 'james', 'joseph', 'marie', 'edward', 'robert', 'murray', 'verena', 'erich', 'jean', 'gaston', 'daryl', 'daniel', 'thomas', 'livro', 'organizador', 'outros']) m.delete(w); _aut = { l: _livN.l, m }; }
  const ws = String(q).trim().split(/\s+/), n = ws.map(w => nB(w).trim()), i = n.findIndex(w => _aut.m.has(w)); if (i < 0 || ws.length < 2) return null;
  /* "Freud e Jung", "Jung e Freud": os dois são o assunto */
  if (n[i + 1] === 'e' || n[i - 1] === 'e') return null;
  let a = i, b = i + 1; const PRE = /^(c|g|cg|carl|gustav|von|marie|louise|james|joseph|verena|edward|erich|murray|dr|doutor|segundo|para|em|por|de|do|da|no|na|conforme)$/, POS = /^(diz|dizia|disse|fala|falou|falava|escreve|escreveu|pensa|pensava|explica|explicou|ve|via|entende|sobre|acerca|a|respeito|de|do|da)$/;
  while (a > 0 && PRE.test(n[a - 1])) a--; while (b < n.length && POS.test(n[b])) b++;
  while (a > 0 && /^(o|que)$/.test(n[a - 1])) a--;
  let r = [...ws.slice(0, a), ...ws.slice(b)]; while (r.length > 1 && /^(o|a|os|as)$/i.test(r[0])) r.shift();
  return r.length && r.some(w => nB(w).trim().length > 2 && !_VAZIAS.has(nB(w).trim())) ? { livros: _aut.m.get(n[i]), nome: ws[i], q: r.join(' ') } : null;
}

const _entMemo = new Map();
/* o que foi escrito → { q: o que procurar, corr: escrita corrigida, autor, exato } */
function entendeEscrita(q, obra) {
  q = String(q || '').trim(); const ch = (obra ? 'o ' : 'l ') + q; if (_entMemo.has(ch)) return _entMemo.get(ch);
  const E = { q, corr: '', autor: null, exato: '' };
  const pronto = typeof TL !== 'undefined' && TL && AMP.length && PERTO_PAL;
  const asp = q.match(/^["“”«](.{3,}?)["“”»]$/);
  if (asp) E.exato = nB(asp[1]).trim();
  else if (pronto && q.length > 3 && q.length < 160 && !/[\n\u0370-\u03ff\u1f00-\u1fff]/.test(q)) {
    /* expressão dos livros ("imagem de Deus") não é pedido; mais de 8 palavras já é texto: não se corrige */
    if (q.split(/\s+/).length <= 9) { const c = q.replace(/[\p{L}]+/gu, w => { const n = normT(w).trim(); if (/\s/.test(n)) return w; const x = certaPal(n); return x === n ? w : x; }); if (c !== q) { E.corr = c; E.q = c; }
      /* nome de artista em duas ou mais palavras: "Van Gog", "Leonardo da Vinti" */
      const n = nB(E.q).trim(); if (/ /.test(n) && n.length > 5) { const A = _vocab().arts; if (!A.some(a => (' ' + a + ' ').includes(' ' + n + ' '))) for (const a of A) { const p = a.split(' '), k = n.split(' ').length, f = p.slice(-k).join(' '); if (p.length >= k && f[0] === n[0] && _erros(n, f, n.length > 9 ? 2 : 1) <= 2) { E.corr = E.q = f.replace(/\b(?!d[aeo]s?\b)[a-z]/g, c => c.toUpperCase()); break; } } } }
    if (!_EQUIV.some(x => x[0].test(nB(E.q).trim()))) {
      E.q = _semPedido(E.q, obra);
      /* no Acervo, "o que Jung diz sobre a serpente": interessa a serpente */
      if (obra && /\b(sobre|segundo|diz|fala|para)\b/.test(nB(E.q))) { const a = _autorNaBusca(E.q); if (a) E.q = _semPedido(a.q); }
      if (!obra) { const a = _autorNaBusca(E.q); if (a) { E.autor = a; E.q = _semPedido(a.q); } }
    }
  }
  if (pronto || asp) { if (_entMemo.size > 200) _entMemo.clear(); _entMemo.set(ch, E); } return E;
}

/* Biblioteca */
const _jListaCitEnt = jListaCit;
jListaCit = function () {
  jListaCit.ent = null; const q0 = typeof jQ === 'undefined' ? '' : jQ; if (!q0.trim() || (jObraTr && q0 === jObraTr.jq)) return _jListaCitEnt();
  const E = entendeEscrita(q0), max = jMaxCit, fim = r => { jListaCit.perto = null; jListaCit.semPalavra = false; jListaCit.n = r.length; jListaCit.mais = r.length > max; return r.slice(0, max); };
  jListaCit.ent = E;
  if (E.exato) return fim(todasCitacoes().map((c, i) => [c, i]).filter(([c]) => (_nTxt(c) + _nTit(c)).includes(' ' + E.exato + ' ')));
  if (E.q === q0.trim() && !E.autor) return _jListaCitEnt();
  try {
    jQ = E.q; if (!E.autor) return _jListaCitEnt();
    jMaxCit = 1e6; const l = _jListaCitEnt().filter(([c]) => c.tl && E.autor.livros.has(c.tl.l)); if (l.length && !jListaCit.semPalavra) return fim(l);
    E.autor = null; jQ = E.corr || q0; jMaxCit = max; return _jListaCitEnt();
  } finally { jQ = q0; jMaxCit = max; }
};
const _notaEnt = (E, q) => { if (!E) return ''; const p = [];
  if (E.corr) p.push(`Procurei por <b>“${esc(E.corr)}”</b>. Para procurar como você escreveu, ponha entre aspas.`); if (E.autor) p.push(`Só nos livros de <b>${esc(E.autor.nome[0].toUpperCase() + E.autor.nome.slice(1))}</b>: ${esc(E.autor.q)}.`); if (E.exato) p.push('Só o texto exato, como está entre aspas.');
  return p.length ? `<p class="mut peq entnota">${p.join(' ')}</p>` : ''; };
const _vJungEnt = V.jung;
V.jung = function () { const h = _vJungEnt.apply(this, arguments), n = jQ ? _notaEnt(jListaCit.ent) : ''; return n ? h.replace(/(<h2 style="margin:20px 0 10px">[\s\S]*?<\/h2>)/, (m) => m + n) : h; };

/* Acervo */
/* "mulher com vestido vermelho", "uma criança brincando na praia": o que se vê, em 4 ou mais palavras.
   Sem as palavras de ligação ficam 2 ou 3; havendo obras com todas, é a busca do que o quadro mostra. */
const _filtraAmpVe = filtraAmp;
const _GENTE = /^(homem|mulher|homens|mulheres|pessoas?|velh[oa]|jovem|menin[oa]|crianca|figura|moca|rapaz)$/;
/* a parte da busca que descreve a cena em frases, sem as etiquetas do Wikidata */
const _cena = o => o._cenaN ?? (o._cenaN = nB([o.desc, o.critica].filter(Boolean).join(' ')));
/* só uma pessoa na cena, pela descrição da obra: 0 = não; quanto maior, mais ela é o assunto (dita sozinha; de costas ou pensativa numa paisagem; retrato por último) */
const _PESSOAS = / (home(?:m|ns)|mulher(?:es)?|jove(?:m|ns)|mocas?|rapaz(?:es)?|senhora?s?|menin[oa]s?|criancas?|bebes?|velh[oa]s?|anci(?:ao|aos|a)|anj(?:o|os|inhos)|putt[oi]|figuras?|pessoas?|cavaleiros?|soldados?|exercito|multidao|povo|grupo|casal|santos?|santa|virgem|jesus|cristo|cadaver|corpos|cria[da][oa]s?|companheir[oa]s?|filh[oa]s?|mae|pai|pescador(?:es)?|campones(?:a|as|es)?|monges?|bailarinas?|putto|menino jesus|esqueletos?|demonios?|diabo|ladrao|aguia|monstro|net[oa]s?|re(?:i|is)|magos?|rainhas?|sobrinh[oa]s?|irma(?:o|os|s)?|cardeais|cardeal|criad[oa]s?|serv[oa]s?|apostolos?|discipulos?|demais|ambos|entre si|garot[oa]s?|homenzinhos?|dama|damas|bispos?|papa|marid[oa]|espos[oa]|amigos?|amigas?|dois|duas|tres|varios|varias|outr[oa]s?|cabecas)(?= )/g;
const _QUEM = { homem: / (homem|um jovem|velho|rapaz|anciao|monge|pescador|cavaleiro|senhor) /, velho: / (velho|anciao|idoso) /, rapaz: / (rapaz|um jovem) /, menino: / (menino|rapazinho) /, mulher: / (mulher|uma jovem|moca|velha|senhora) /, velha: / (velha|idosa|ancia) /, moca: / (moca|uma jovem) /, menina: / (menina|garota) /, crianca: / (crianca|menin[oa]) / };
const _soUm = (o, quem) => { const d = nB(String(o.desc || '').replace(/Segundo o Wikidata.*/, '')), g = d.match(_PESSOAS) || [], dito = / (?:sozinh[oa]|solitari[oa]|isolad[oa]) /.test(d), h = _QUEM[quem] || / (figura|pessoa|homem|mulher|jovem|crianca|menin[oa]) /;
  const m = d.match(h); if (!m) return 0;
  if (/ (?:ao lado d|junto [ao] |acompanhad|cercad[oa] de|rodead[oa] de|conversa|uns aos|um ao outro)/.test(d) && / (?:com|seus?|suas?) (?:os |as )?(?:net|filh|irma|amig|criad)/.test(d)) return 0;
  const nomes = new Set(g.map(x => x.trim())); if (dito && [...nomes].filter(x => !/^(corpos|cadaver)$/.test(x)).length === 1 && !/ (homens|mulheres|criancas|meninas|meninos) /.test(d) && /(?:homem|mulher|jovem|moca|velh[oa]|menin[oa]|figura)[a-z ]{0,60} (?:sozinh|solitari|isolad)/.test(d)) return 5;
  if (nomes.size !== 1 || g.length > 1) return 0;
  return / (retrato|autorretrato|busto|cabeca de|estatua|escultura) /.test(d) ? 1 : / (?:(?<!deitad[oa] )de costas|contempla|pensativ[oa]|melancolic[oa]|cabisbaix[oa]|olha para fora|perdido|caminha) /.test(d) ? 4 : m.index < 90 ? 3 : 2; };
const _todasDe = q => { ampQ = q; _soTodas = true; try { return _filtraAmpMotor().slice(0, window._ampInfo?.todas || 0); } finally { _soTodas = false; } };
filtraAmp = function () {
  const q0 = String(ampQ || '').trim(), n = nB(q0).trim().split(' ');
  const soz = n.find(w => /^(sozinh|solitari)[oa]s?$/.test(w)), quem = n.find(w => _GENTE.test(w));
  if ((n.length > 3 || (soz && quem && n.length > 1)) && n.length < 9 && !/[.!?;\n]/.test(q0) && !n.some(w => /^(eu|me|meu|minha|meus|minhas|nao|sem|perdi|estou|tenho|sou|quero|sinto|nunca|sonhei|medo|porque|vontade|ficar|fico|viver|vivo)$/.test(w))) {
    let c = n.filter(w => w.length > 2 && !_VAZIAS.has(w) && !PARE_TX.has(w) && !/^(perto|junto|cima|baixo|dentro|frente|lado|sobre|entre)$/.test(w));
    /* "sozinho" quase nunca está escrito: vale a obra em que só se vê uma pessoa */
    const so = !!(soz && quem && c.length > 1 && c.length < 5); if (so) c = c.filter(w => w !== soz);
    if (so || (c.length > 1 && c.length < 4)) { try {
      const alt = c.map(w => [w, ...((_gruposSin().get(SINON.get(w) || w)) || []), ..._acao(w)].filter(x => x.length > 2));
      /* quanto a obra é mesmo a cena pedida: as palavras perto uma da outra na descrição e, mais ainda, no título. Lista de etiquetas ("barco mar personificação") não é cena */
      const nota = (o, ks) => { const t = o._tn || '', b = o._bn || '', a = ks.map(k => alt[k]), d = _cena(o); return Math.min(_janela(t, a), _janela(d, a), 160 + Math.min(80, _janela(b, a) / 4)) - 70 * a.filter(g => g.some(w => _temW(t, w))).length
        /* "lendo": ter um livro na mão não é estar lendo */
        + (ks.some(k => /(ando|endo|indo)$/.test(c[k]) && !alt[k].some(w => (w.slice(0, 3) === c[k].slice(0, 3) || /ing$/.test(w)) && (_temW(t, w) || _temW(d, w) || _temW(b, w)))) ? 110 : 0); };
      const ord = (l, ks) => { const m = new Map(l.map(x => [x, nota(x[0], ks)])); return [...l].sort((x, y) => m.get(x) - m.get(y)).map(x => [x, m.get(x)]); }, ks = c.map((_, k) => k);
      let r = _todasDe(c.join(' '));
      if (so) { if (c.length === 1) { ampQ = ''; r = _filtraAmpMotor(); } const g = r.map(x => [x, _soUm(x[0], quem)]), m = g.filter(x => x[1]).sort((x, y) => y[1] - x[1]).map(x => x[0]); if (m.length) { window._ampSmart = window._ampInfo = null; return c.length === 1 || m.length > 7 ? m : [...m, ...ord(r.filter(x => !m.includes(x)), ks).map(x => x[0])]; } if (r.length > 2) { window._ampSmart = window._ampInfo = null; return ord(r, ks).map(x => x[0]); } }
      else if (r.length >= 3 && c.length < 3) { const l = _filtraAmpVe(); if (window._ampInfo?.todas >= 3) { _ampInfo.q = q0; return l; } }
      /* três coisas: primeiro as obras com as três, depois as que têm duas delas */
      if (!so && c.length === 3 && c.filter(w => _acao(w).length).length > 1) {
        const tres = ord(r, ks), muitas = r.length >= 3, ja = new Set(), poe = l => { for (const [x] of l) if (!ja.has(x[1])) { ja.add(x[1]); r.push(x); } };
        r = []; poe(tres.filter(x => x[1] < 130));
        /* o que mais importa: a coisa depois de "com" ("lutando com leão"), a ação, a pessoa; o lugar ("na igreja") pesa menos */
        const acao = w => /(ando|endo|indo)$/.test(w), ant = k => n[n.indexOf(c[k]) - 1], temAcao = c.some(acao), obj = c.some((_, k) => /^com$/.test(ant(k)));
        const peso = k => !temAcao ? 0 : acao(c[k]) ? 2 : _GENTE.test(c[k]) ? (obj ? 1 : 2) : /^(n[ao]s?|em|a|ao)$/.test(ant(k)) ? 1 : 3, soltas = tres.filter(x => x[1] >= 130);
        const pares = [[0, 1], [1, 2], [0, 2]].sort((x, y) => peso(y[0]) + peso(y[1]) - peso(x[0]) - peso(x[1])).map(par => ord(_todasDe(par.map(k => c[k]).join(' ')), par).slice(0, 30));
        poe(pares[0].filter(x => x[1] < 60).slice(0, 4)); poe(soltas); poe(pares[0]); for (let k = 0; k < 30; k++) poe([pares[1][k], pares[2][k]].filter(Boolean));
        if (r.length >= 3) { window._ampSmart = null; window._ampInfo = muitas ? { q: q0, todas: tres.length, lit: 0 } : null; if (!muitas || !window._ampInfo) window._ampInfo = null; return r; } }
    } finally { ampQ = q0; } }
  }
  const l = _filtraAmpVe(); if (l.length || !q0 || n.length > 9) return l;
  /* "dente caindo": nenhuma obra tem as duas coisas; valem as que têm a coisa (o dente), não a ação */
  const co = n.filter(w => w.length > 3 && !_VAZIAS.has(w) && !PARE_TX.has(w));
  if (co.length > 1 && co.length < 4) { let m = null; for (const w of co) { if (/(ando|endo|indo)$/.test(w)) continue; try { ampQ = w; const r = _filtraAmpVe(), k = window._ampInfo?.lit || 0; if (k && (!m || k < m.k)) m = { w, k, l: r.slice(0, k) }; } finally { ampQ = q0; } }
    window._ampInfo = window._ampSmart = null; if (m) { window._ampSo = m.w; return m.l; } }
  /* nenhuma obra tem a palavra ("xamanismo"): as que têm palavra de sentido próximo e, depois, os símbolos e mitos dos trechos que falam disso */
  const c = n.filter(w => w.length > 3 && !_VAZIAS.has(w) && !PARE_TX.has(w)); if (!c.length) return l;
  const eq = c.flatMap(w => { const g = _EQUIV.find(x => x[0].test(w)); return g ? [new RegExp(' (?:' + g[1] + ') ')] : []; }), pt = c.flatMap(pertoDe), k = new Map(_biPonte(q0).map((x, i) => [x, 3 - i * .5]));
  ampQ = ''; let r; try { r = _filtraAmpVe(); } finally { ampQ = q0; }
  r = r.map((x, i) => { const o = x[0], t = o._tn || (o._tn = nB(o.t + ' ' + (o.en || ''))), b = o._bn || (o._bn = nB(o.busca || ''));
    let v = eq.some(e => e.test(b)) ? 8 : 0; for (const w of pt) v += _temW(t, w) ? 3 : _temW(b, w) ? 1.5 : 0;
    for (const s of OBRA_SIM.get(o.q) || []) v += k.get('s' + s) || 0; for (const s of OBRA_MIT.get(o.q) || []) v += k.get('m' + s) || 0; return { x, v, i }; }).filter(y => y.v >= 4).sort((a, b) => b.v - a.v || a.i - b.i).slice(0, 60);
  window._ampInfo = window._ampSmart = null; window._ampPerto = r.length ? q0 : ''; return r.map(y => y.x);
};

const _filtraAmpEnt = filtraAmp;
filtraAmp = function () {
  const q0 = ampQ, E = q0 && q0.trim() ? entendeEscrita(q0, true) : null; window._ampEnt = E; window._ampPerto = window._ampSo = ''; if (!E || (E.q === q0.trim() && !E.exato)) return _filtraAmpEnt();
  try {
    if (E.exato) { ampQ = ''; const l = _filtraAmpEnt().filter(([o]) => (o._bn || (o._bn = nB(o.busca || ''))).includes(' ' + E.exato + ' ')); window._ampInfo = window._ampSmart = null; return l; }
    ampQ = E.q; return _filtraAmpEnt();
  } finally { ampQ = q0; if (window._ampInfo) _ampInfo.q = q0; if (window._ampSmart) _ampSmart.q = q0; }
};
const _vistaAmpEnt = vistaAmp;
vistaAmp = function () { const h = _vistaAmpEnt(), n = ampQ ? _notaEnt(window._ampEnt) + (window._ampSo ? `<p class="mut peq entnota">Nenhuma obra tem tudo isso junto. Estas têm <b>“${esc(window._ampSo)}”</b>.</p>` : '') + (window._ampPerto ? `<p class="mut peq entnota">Nenhuma obra tem “${esc(window._ampPerto)}” na ficha. Estas são de assunto próximo, pelos trechos dos livros que falam disso.</p>` : '') : ''; return n ? h.replace(/<p class="mut peq accont"|<div class="acvazio">/, m => n + m) : h; };

/* com o programa parado, o vocabulário da correção fica pronto em pedacinhos de 10 ms, sem travar a tela */
(function prepara() {
  try {
    if (typeof TL !== 'undefined' && TL && AMP.length && PERTO_PAL && CITACOES0._tl && !(_VOC && _VOC.t === TL && _VOC.o === AMP.length)) {
      if (!_vocP || _vocP.t !== TL || _vocP.o !== AMP.length) _vocP = { t: TL, o: AMP.length, g: _vocabPassos() };
      const t = performance.now(); let x; do x = _vocP.g.next(); while (!x.done && performance.now() - t < 10);
      if (x.done) { _VOC = x.value; _vocP = null; } return setTimeout(prepara, 40);
    }
  } catch (e) { _vocP = null; }
  setTimeout(prepara, 3000);
})();
