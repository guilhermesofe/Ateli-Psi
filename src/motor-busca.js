/* Ateliê Psi · motor de busca: busca curta x texto do post, emoções contrárias, velocidade
   - Busca curta (até 3 palavras, sem frase), como o Arthur faz no Acervo e na Biblioteca: a palavra sozinha vale.
     Vêm primeiro as obras com a palavra no título, depois com um sinônimo no título, depois com a palavra na descrição.
   - Texto do post (frase ou parágrafo), nas sugestões da Arte:
     · o tom da frase: em "meu casamento acabou", "perdi minha mãe", "sem fé", a palavra é da perda, não da coisa;
       ela deixa de puxar obras pelo nome (casamento → festas de casamento);
     · obra cuja emoção é contrária à do post (Alegria para um post de Luto) perde um critério;
     · palavra sozinha não basta: a obra precisa cruzar também em tema, emoção, símbolo, conceito ou vivência.
   - Velocidade: só as 120 obras que mais cruzam passam pela leitura detalhada (símbolos e cores);
     e, com o programa parado, as obras já são preparadas aos poucos para a primeira busca sair rápida. */
const ehBuscaCurta = q => { const t = String(q || '').trim(); return !!t && !/[.!?;\n]/.test(t) && t.split(/\s+/).length <= 3; };

/* Palavra composta: com ou sem hífen é a mesma coisa ("água-viva" = "água viva" = "águas vivas"; "arco-íris" = "arco íris").
   Nas buscas o hífen vira espaço nos dois lados, e a expressão inteira vale mais do que cada palavra solta. */
const nB = s => ' ' + normT(s).replace(/-+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
/* O mesmo conceito com outro nome nos livros (tradução, latim, grafia): quem busca um acha o outro.
   Primeiro vêm os trechos com o nome digitado, depois os do nome equivalente. Formas sem acento, com hífen virando espaço.
   [o que se digita, formas nos livros, (opcional) forma principal quando a palavra digitada é ambígua] */
const _EQUIV = [
  [/^(self|si mesmo|o si mesmo|selbst)$/, 'self|si mesmo|selbst'],
  [/^(ego|eu|o eu|complexo do eu|complexo do ego)$/, 'egos?|(?:o|do|ao|no|um|pelo|meu|seu|nosso) eu|eu consciente|complexo do eu', { eu: '(?:o|do|ao|no|um|pelo) eu|eu consciente|complexo do eu' }],
  [/^(id|das es)$/, '(?:o|do|ao|no|um|pelo) id(?![aeo])|instint(?:o|os|iv[oa]s?)|puls(?:ao|oes)|impulsos? (?:inconscientes?|primitiv[oa]s?|instintiv[oa]s?)'],
  [/^(lapis|lapis philosophorum|pedra filosofal|pedra dos filosofos)$/, 'lapis(?: philosophorum)?|pedras? filosofa(?:l|is)|pedra dos (?:filosofos|sabios)'],
  [/^(prima materia|materia prima)$/, 'prima materia|materias? primas?'],
  [/^(participation mystique|participacao mistica)$/, 'participation mystique|participacao mistica'],
  [/^(puer|puer aeternus|puer eterno|eterno adolescente|eterna crianca)$/, 'puer(?: aeternus| eternus)?|eterno adolescente|eterno jovem'],
  [/^(hierosgamos|hieros gamos|hierogamia|casamento sagrado|nupcias sagradas)$/, 'hieros ?gamos|hierogamias?|casamentos? sagrados?|nupcias sagradas'],
  [/^(imago dei|imagem de deus)$/, 'imago dei|imagem de deus|imagens de deus|deusimagem'],
  [/^(catabase|katabasis|nekyia|descida ao inferno|descida aos infernos|descida ao hades|descida ao mundo inferior)$/, 'catabases?|katabasis|nekyia|nekya|descidas? (?:ao|aos|para o) (?:infernos?|hades|mundo inferior|mundo subterraneo|mundo dos mortos|submundo|reino dos mortos)|desc(?:e|er|eu|endo) (?:ao|aos) (?:infernos?|hades|mundo inferior|mundo subterraneo|submundo)'],
  [/^(inflacao|inflacao do ego|inflacao do eu|inflacao psiquica)$/, 'inflacao|inflacoes|inflacionad[oa]s?|inflad[oa]s?|inflar(?:se)?'],
  [/^(abaixamento do nivel mental|abaissement|abaissement du niveau mental|rebaixamento do nivel mental)$/, 'abaissement(?: du niveau mental)?|(?:re)?baixamento do nivel mental|abaixamento do nivel mental'],
  [/^(coniunctio|conjunctio|coniunctio oppositorum|uniao dos opostos|uniao dos contrarios|conjuncao dos opostos)$/, 'coniunctio(?: oppositorum)?|conjunctio|(?:uniao|conjuncao|juncao|sintese|reconciliacao|conciliacao|integracao) (?:dos|de|entre os) (?:opostos|contrarios)|co?mplexio oppositorum|coincidentia oppositorum'],
  [/^(tensao dos opostos|tensao entre os opostos|conflito dos opostos|tensao dos contrarios)$/, '(?:tensao|tensoes|conflitos?|luta) (?:dos|de|entre os|entre|dos pares de) (?:opostos|contrarios)|opostos em tensao'],
  [/^(uroboros|ouroboros|uroboro|ouroboro)$/, 'o?uroboros?'],
  [/^(hybris|hubris|hibris)$/, 'hybris|hubris|hibris'],
  [/^(anima mundi|alma do mundo)$/, 'anima mundi|almas? do mundo'],
  [/^(trickster|malandro|embusteiro)$/, 'tricksters?|malandros?|embusteiros?'],
  [/^(extroversao|extraversao)$/, 'extroversao|extraversao|extrovertid[oa]s?|extravertid[oa]s?'],
  [/^(introversao)$/, 'introversao|introvertid[oa]s?'],
  [/^(sincronicidade|sincronicidades)$/, 'sincronicidades?|sincronistic[oa]s?|sincronic[oa]s?'],
  [/^(numinoso|numinosidade|numen)$/, 'numinos[oa]s?|numinosidade|numen|numina'],
  [/^(andrógino|androgino|androginia|hermafrodita)$/, 'androgin[oa]s?|androginia|hermafroditas?|hermafroditismo'],
  [/^(quaternidade|quaternio)$/, 'quaternidades?|quaternios?|quaternari[oa]s?'],
  [/^(projecao)$/, 'projec(?:ao|oes)|projet(?:a|ar|ou|am|ado|ada|ados|adas|amos|ando)'],
  [/^(compensacao|sonho compensatorio|funcao compensatoria)$/, 'compensac(?:ao|oes)|compensatori[oa]s?|compensador[ae]?s?|compensam?'],
  [/^(psicoide|psicoides)$/, 'psicoides?'],
  [/^(tipos psicologicos|tipologia)$/, 'tipos? psicologicos?|tipologias?|tipologic[oa]s?'],
  [/^(associacao de palavras|experimento de associacao|teste de associacao)$/, 'associac(?:ao|oes) (?:de|das) palavras|(?:experimentos?|testes?|experiencias?|metodo) (?:de|das) associac(?:ao|oes)'],
  [/^(wotan|odin)$/, 'wotan|odin'],
  [/^(curador ferido|medico ferido|curandeiro ferido|terapeuta ferido)$/, '(?:curador|medico|curandeiro|terapeuta|analista)(?:es|s)? feridos?|quiron|chiron'],
  [/^(deus interior|deus interno|deus dentro de nos)$/, 'deus (?:interior|interno|em nos|dentro)'],
  [/^(intuicao)$/, 'intuic(?:ao|oes)|intuitiv[oa]s?|intuir|intuitivamente'], [/^(sensacao)$/, 'sensac(?:ao|oes)|sensitiv[oa]s?|sensoria(?:l|is)'],
  [/^(xamanismo|xama|xamas|xamanico|xamanica)$/, 'xamanismo|xamas?|xamanic[oa]s?|xamanistas?|curandeiros?'],
  [/^(narcisismo|narcisista|narcisistas)$/, 'narcisismos?|narcisic[oa]s?|narcisistas?|grandiosidade'],
  [/^(neurose|neuroses)$/, 'neuroses?|neurotic[oa]s?|neurotizad[oa]s?'],
  [/^(esquizofrenia)$/, 'esquizofrenias?|esquizofrenic[oa]s?|dementia praecox|demencia precoce'],
  [/^(medusa|medusas)$/, 'medusas?|aguas? vivas?'],
  [/^(acrofobia|medo de alturas?|vertigem|vertigens)$/, 'acrofobia|medo de alturas?|vertige(?:m|ns)|vertiginos[oa]s?'],
  /* palavras do dia a dia: a mesma coisa dita de outro jeito (inveja e ciúme, luto e tristeza continuam separados) */
  [/^(cobra|cobras|serpente|serpentes|vibora|viboras)$/, 'cobras?|serpentes?|viboras?|serpentin[oa]s?'],
  [/^(solidao|solitario|solitaria|sozinho|sozinha|isolamento)$/, 'solidao|solidoes|solitari[oa]s?|sozinh[oa]s?|isolamento'],
  [/^(raiva|ira|furia|colera|wrath|rage|anger)$/, 'raivas?|raivos[oa]s?|(?:a|da|de|na|pela|com|sua|minha) ira|irad[oa]s?|furias?|furios[oa]s?|coleras?|coleric[oa]s?|enfurecid[oa]s?|wraths?|wrathful|(?:the |a )fury|rages?|angers?|angry', { ira: '(?:a|da|de|na|pela|com|sua|minha) ira|irad[oa]s?' }],
  [/^(vergonha|envergonhado|envergonhada)$/, 'vergonhas?|vergonhos[oa]s?|envergonha(?:d[oa]s?|r|se)?|humilhac(?:ao|oes)|humilhad[oa]s?'],
  [/^(depressao|deprimido|deprimida)$/, 'depress(?:ao|oes)|depressiv[oa]s?|deprimid[oa]s?|melancoli(?:a|as|c[oa]s?)'],
  [/^(tristeza|triste)$/, 'tristezas?|tristes?|entristecid[oa]s?|tristonh[oa]s?'],
  [/^(ansiedade|ansioso|ansiosa)$/, 'ansiedades?|ansios[oa]s?|angustias?|angustiad[oa]s?'],
  [/^(ciume|ciumes|ciumento|ciumenta)$/, 'ciumes?|ciument[oa]s?|enciumad[oa]s?'],
  [/^(inveja|invejoso|invejosa)$/, 'invejas?|invejos[oa]s?|invejad[oa]s?'],
  [/^(luto|enlutado|enlutada)$/, 'lutos?|enlutad[oa]s?'],
  [/^(casamento|matrimonio)$/, 'casamentos?|matrimonios?|matrimonia(?:l|is)|nupcias|bodas'],
  [/^(divorcio|divorciado|divorciada)$/, 'divorcios?|divorci(?:ad[oa]s?|ar|aram|ou)'],
  [/^(trauma|traumas|traumatico)$/, 'traumas?|traumatic[oa]s?|traumatizad[oa]s?|traumatismos?'],
  [/^(traicao|trair|infidelidade)$/, 'traic(?:ao|oes)|trair|traid[oa]s?|traidor(?:a|es)?|traiu|infidelidades?|infie(?:l|is)|adulterios?'],
  [/^(perdao|perdoar)$/, 'perd(?:ao|oes)|perdo(?:ar|a|ad[oa]s?|ou|e)'],
  [/^(envelhecer|envelhecimento|velhice)$/, 'envelhec(?:er|e|em|eu|endo|imento|id[oa]s?)|velhices?'],
  /* a palavra tem outro sentido: "poder" só o substantivo (não "poder fazer"); "rosa" só a flor (não a cor) */
  [/^(poder|poderes)$/, 'poderes|poderio', { poder: '(?:o|do|ao|no|pelo|um|seu|meu|nosso|este|esse|sem|com|grande|todo o|sobre|busca de|desejo de|vontade de|relac(?:ao|oes) de|luta pelo) poder(?! (?!militar |popular |familiar |solar |lunar |singular |curar )\\S+(?:ar|er|ir|se|lo|la|los|las) )' }],
  [/^(rosa|rosas)$/, 'rosas|roseira(?:l|is|s)?', { rosa: 'rosas|(?:a|uma|as|da|na|pela|essa|esta) rosa|rosa (?:branca|vermelha|azul|negra|mistica|dos|de ouro|de prata)|rosacea' }]];
function expressaoB(q) {
  const n = nB(q).trim(), ws = n.split(' ').filter(Boolean), g = _EQUIV.find(x => x[0].test(n)); if (ws.length > 5 || (!g && ws.length < 2)) return null;
  const re = new RegExp(' (?:' + ((g && g[2] && g[2][n]) || ws.map(w => w.length > 2 ? w + '(?:s|es)?' : w).join(' ')) + ') '), eq = g ? new RegExp(' (?:' + g[1] + ') ') : null;
  /* água-viva e água viva: a mesma busca; é também o animal, que os livros chamam de medusa (não a Górgona do mito) */
  const bicho = /^aguas? vivas?$/.test(n) ? n => / (hidro)?medusas? | acalef/.test(n) && !/ (gorgonas?|perseu|atenas?|minerva|cabeca|pedra|hidra) /.test(n) : null;
  const reB = bicho ? / aguas? vivas? / : re;
  /* só a expressão interessa, as palavras soltas não: escrita com hífen, conceito com equivalente, mais de 3 palavras */
  const hif = /^[^\s-]+(-[^\s-]+)+$/.test(String(q).trim());
  return { re: reB, eq, hif: hif || !!bicho, amb: !!(g && g[2] && g[2][n]), so: hif || !!bicho || !!g || ws.length > 3, casa: t => bicho && bicho(t) ? 2 : reB.test(t) ? (bicho ? 1 : 2) : eq && eq.test(t) ? 1 : 0 };
}

/* sinônimos: grupos da planilha (variante → forma principal) */
let _GRUPOS = null;
function _gruposSin() {
  if (_GRUPOS && _GRUPOS.n === SINON.size) return _GRUPOS.m;
  const m = new Map(); for (const [v, c] of SINON) { if (!m.has(c)) m.set(c, new Set([c])); m.get(c).add(v); }
  _GRUPOS = { n: SINON.size, m }; return m;
}
/* o que a figura está fazendo: "lendo" acha leitura, leitora, lê ("velho lendo", "mulher dormindo") */
const _ACOES = [[/^(correndo|correr|galopando|galope)$/, ['correndo', 'corre', 'correm', 'galope', 'galopando', 'galopa', 'running', 'race', 'races', 'corrida', 'disparada']], [/^(lendo|ler|leitura|leitora?|le)$/, ['lendo', 'leitura', 'leitora', 'leitor', 'reading', 'reader', 'livro', 'book']], [/^(dormindo|dormir|dorme|adormecid[oa]|sono)$/, ['dormindo', 'dorme', 'adormecida', 'adormecido', 'sleeping', 'sono', 'sleep']],
  [/^(lutando|lutar|luta|brigando|combatendo)$/, ['lutando', 'luta', 'lutam', 'combate', 'combatendo', 'ataca', 'atacam', 'atacando', 'fighting', 'fight', 'wrestling', 'slaying', 'combat', 'hunt', 'chasse']],
  [/^(chorando|chorar|chora|choro)$/, ['chorando', 'chora', 'choram', 'pranto', 'lagrima', 'lagrimas', 'weeping', 'crying', 'lamentacao']], [/^(dancando|dancar|danca|bailando|bailarinas?)$/, ['dancando', 'danca', 'dancam', 'dancarina', 'bailarina', 'dance', 'dancer', 'dancing']],
  [/^(rezando|rezar|orando|oracao|reza)$/, ['rezando', 'reza', 'oracao', 'orando', 'prece', 'prayer', 'praying']], [/^(beijando|beijar|beijo)$/, ['beijo', 'beijam', 'beija', 'beijando', 'kiss']], [/^(abracando|abracar|abraco|abracad[oa]s?)$/, ['abraco', 'abraca', 'abracam', 'abracados', 'embrace', 'abracando']],
  [/^(escrevendo|escrever|escreve)$/, ['escrevendo', 'escreve', 'carta', 'writing', 'letter']], [/^(caminhando|caminhar|andando|andarilho)$/, ['caminhando', 'caminha', 'caminhante', 'andarilho', 'walking', 'walk', 'wanderer']], [/^(cozinhando|cozinhar|cozinha)$/, ['cozinha', 'cozinheira', 'kitchen', 'cozinhando']],
  [/^(tocando|tocar)$/, ['tocando', 'toca', 'musico', 'musica', 'alaude', 'violao', 'piano', 'violino', 'guitarra']], [/^(brincando|brincar)$/, ['brincando', 'brincam', 'brincadeiras', 'playing', 'games']], [/^(amamentando|amamentar|amamentacao)$/, ['amamentando', 'amamenta', 'amamentacao', 'nursing', 'lactans', 'seio']],
  [/^(nu|nua|nus|nudez|pelad[oa])$/, ['nu', 'nua', 'nudez', 'nude', 'nus']], [/^(gravida|gravidez)$/, ['gravida', 'gravidez', 'pregnant', 'gestante', 'visitacao']], [/^(costas)$/, ['costas']], [/^(cachorr[oa]s?|cao|caes)$/, ['cachorro', 'cachorra', 'cao', 'caes', 'dog', 'dogs']]];
/* o que se vê num quadro, em inglês: muita obra do acervo só tem o título original ("Woman at a Window") */
const _EN_OBRA = new Map(('mulher:woman women lady|homem:man men gentleman|crianca:child children boy girl menino menina infant|menina:girl girls|menino:boy boys|casal:couple lovers amantes|bebe:baby infant|janela:window windows|porta:door doorway|casa:house houses cottage|ponte:bridge|igreja:church|torre:tower|cidade:city town|rua:street|jardim:garden|floresta:forest wood woods bosque pinhal pinheiros mata|bosque:wood forest floresta|arvore:tree trees|montanha:mountain mountains mount|' +
  'mar:sea ocean seashore seascape|praia:beach shore seashore|rio:river|barco:boat boats ship ships barca navio|navio:ship ships boat barco|ilha:island isle|neve:snow snowy|chuva:rain|tempestade:storm|fogo:fire|sol:sun|lua:moon moonlight|noite:night nocturne luar moonlight noturno noturna|noturno:nocturne night|estrela:star stars starry|nuvem:cloud clouds|cavalo:horse horses equestrian|gato:cat cats|passaro:bird birds|leao:lion lions|lobo:wolf|peixe:fish fishes|borboleta:butterfly butterflies|serpente:serpent snake cobra|cobra:snake serpent serpente|' +
  'flor:flower flowers|rosa:rose roses|girassol:sunflower sunflowers|trigo:wheat|maca:apple apples|espelho:mirror|livro:book books|carta:letter|mascara:mask masks masked|caveira:skull cranio|cranio:skull caveira|esqueleto:skeleton|vela:candle flame|espada:sword|coroa:crown|escada:staircase stairs ladder|chapeu:hat|guarda:umbrella parasol|vestido:dress|anjo:angel angels|demonio:devil demon demons diabo|diabo:devil demon demonio|rei:king|rainha:queen|mae:mother maternity|pai:father|filho:son|filha:daughter daughters|irma:sister sisters|' +
  'familia:family|casamento:wedding marriage|morte:death|guerra:war|batalha:battle|sonho:dream|pesadelo:nightmare|sombra:shadow shadows|circo:circus|palhaco:clown pierrot harlequin arlequim|banho:bath bathing bathers|velho:old|velha:old|jovem:young|duas:two|dois:two|tres:three|branc:white|pret:black negr|vermelh:red|azul:blue|amarel:yellow|verde:green|mort:dead|sozinh:solitary solitario solitaria lone alone|xamanismo:shaman shamanic shamanism xama|xama:shaman shamanic|dente:tooth teeth|dourad:gold golden|escur:dark sombri').split('|').map(x => { const [a, b] = x.split(':'); return [a, b.split(' ')]; }));
const _enObra = w => { for (const k of [w, w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/[ao]s?$/, ''), w.replace(/ns$/, 'm')]) if (_EN_OBRA.has(k)) return _EN_OBRA.get(k); return []; };
const _COR_ADJ = /^(branc|pret|negr|vermelh|azul|azuis|amarel|verde|dourad|escur|roxo|rosad|cinz)/;
const _acao = w => [...((_ACOES.find(x => x[0].test(w)) || [])[1] || []), ..._enObra(w)];
function variantesBusca(q) {
  const lit0 = nB(q).replace(/ sem (motivo|razao|causa|explicacao|porque) /, ' ').trim().split(' ').filter(w => w.length > 2 && !(typeof PARE_TX !== 'undefined' && PARE_TX.has(w)));
  /* "tristeza sem motivo": o "sem" não é assunto; só conta se a busca não tiver outra palavra */
  const cheias = lit0.filter(w => !_VAZIAS.has(w)), lit = cheias.length ? cheias : lit0;
  const g = _gruposSin(), sin = new Set();
  for (const w of lit) { const c = SINON.get(w) || w; [...(g.get(c) || []), ..._acao(w)].forEach(x => x !== w && sin.add(x)); }
  return { lit, sin: [...sin].filter(w => w.length > 2) };
}
/* palavra curta (até 4 letras) só vale inteira, no plural ou numa derivação comum: mar → mares, marinha, marítimo; mãe → mães, mãezinha.
   Assim "mar" não casa com Marte, Maria, mármore, Mars. */
const _DERIV = ['', 'es', 'inh', 'itim', 'zinh', 'zit'];
const _NAO_DIM = /^(sombrinh|camisinh|calcinh|folhinh)/;
/* plural digitado acha o singular: "pesadelos" → pesadelo, "leões" → leão ("Deus", "Vênus" não são plural) */
const _singular = w => w.length < 5 || !w.endsWith('s') || /^(venus|jesus|zeus|marcus|atlas|lapis|onibus|campus|corpus|logos|cosmos|caos|chronos|cronos|eros|pathos|simples|paris|tenis|virus|ulisses|moises|hercules|tres|mais|depois|atras|antes|alias)$|(ss|us|is)$/.test(w) && !/(ais|eis|ois)$/.test(w) ? '' :
  /oes$/.test(w) ? w.slice(0, -3) + 'ao' : /[aeo]is$/.test(w) ? w.slice(0, -2) + 'l' : /ns$/.test(w) ? w.slice(0, -2) + 'm' : /[rz]es$/.test(w) ? w.slice(0, -2) : w.slice(0, -1);
/* as expressões de cada palavra ficam guardadas: montá-las de novo a cada obra era o que mais demorava */
const _reW = new Map();
const _prepW = w => {
  let x = _reW.get(w);
  if (!x) {
    if (_reW.size > 4000) _reW.clear();
    const sg = _singular(w); x = { sg: sg && sg.length > 2 ? ' ' + sg + ' ' : '' };
    /* palavra longa: inteira, no plural ou em -inho/-zinho ("sombra" → sombras; "anima" não casa com animal, "persona" não casa com personagem) */
    if (w.length > 4) { const r = w.replace(/[aeo]$/, ''); x.f = [w, w + 's', w + 'es'].map(y => ' ' + y + ' '); if (r !== w) { x.r = ' ' + r; x.dim = new RegExp(' (' + r + '(?:inh|zinh)[aeo]s?) ', 'g'); } }
    else { x.f = [' ' + w + ' ']; const fim = /[aeiou]$/.test(w) ? ['s', 'zinh', 'zit'] : _DERIV; for (const d of fim) if (d) x.f.push(' ' + w + d + (d === 's' || d === 'es' ? ' ' : '')); }
    _reW.set(w, x);
  }
  return x;
};
const _temW = (n, w) => {
  const x = _prepW(w);
  for (const f of x.f) if (n.includes(f)) return true;
  if (x.sg && n.includes(x.sg)) return true;
  if (!x.dim || (!n.includes(x.r + 'inh') && !n.includes(x.r + 'zinh'))) return false;
  /* diminutivo que é outra palavra não vale: sombrinha (guarda-sol) não é sombra pequena */
  return (n.match(x.dim) || []).some(y => !_NAO_DIM.test(y.trim()));
};

/* sentimento digitado no Acervo → emoção marcada na obra (a primeira é a principal) */
const _EMO_BUSCA = [
  [/^(solidao|solitari[oa]|sozinh[oa]|isolamento)$/, ['Solidão']], [/^(raiva|ira|furia|colera|odio)$/, ['Raiva', 'Indignação']],
  [/^(vergonha|envergonhad[oa])$/, ['Vergonha']], [/^(depressao|deprimid[oa])$/, ['Melancolia', 'Tristeza', 'Vazio', 'Desamparo']],
  [/^(tristeza|triste)$/, ['Tristeza', 'Melancolia']], [/^(melancolia|melancolic[oa])$/, ['Melancolia']], [/^(ansiedade|ansios[oa])$/, ['Ansiedade', 'Angústia']],
  [/^angustia$/, ['Angústia', 'Ansiedade']], [/^(medo|temor|pavor)$/, ['Medo', 'Pânico']], [/^panico$/, ['Pânico', 'Medo']], [/^(culpa|remorso)$/, ['Culpa', 'Arrependimento']],
  [/^arrependimento$/, ['Arrependimento', 'Culpa']], [/^(luto|enlutad[oa])$/, ['Luto']], [/^(ciumes?|ciument[oa])$/, ['Ciúme']], [/^(inveja|invejos[oa])$/, ['Inveja']],
  [/^saudades?$/, ['Saudade', 'Nostalgia']], [/^nostalgia$/, ['Nostalgia', 'Saudade']], [/^(alegria|alegre|felicidade|feliz)$/, ['Alegria', 'Plenitude']], [/^ternura$/, ['Ternura']],
  [/^(paz|serenidade|calma)$/, ['Paz']], [/^esperanca$/, ['Esperança']], [/^coragem$/, ['Coragem']], [/^desejo$/, ['Desejo']], [/^tedio$/, ['Tédio']], [/^vazio$/, ['Vazio']],
  [/^desamparo$/, ['Desamparo']], [/^cansaco$/, ['Cansaço']], [/^(gratidao|grat[oa])$/, ['Gratidão']], [/^nojo$/, ['Nojo']], [/^rejeicao$/, ['Rejeição']], [/^compaixao$/, ['Compaixão']]];
/* Acervo: busca curta ordenada pela palavra */
/* que obras têm cada palavra: guardado, porque a busca por partes pergunta o mesmo várias vezes */
const _obW = new Map();
const _temObra = (o, tudo, w) => {
  if (_obW.n !== AMP.length) { _obW.clear(); _obW.n = AMP.length; if (AMP[AMP.length - 1]?._ix !== AMP.length - 1 || AMP[0]._ix !== 0) AMP.forEach((x, i) => { x._ix = i; }); }
  if (o._ix == null || o._msn == null) return _temW(tudo, w);
  let a = _obW.get(w); if (!a) { if (_obW.size > 600) _obW.clear(); _obW.set(w, a = new Uint8Array(AMP.length)); }
  return (a[o._ix] || (a[o._ix] = _temW(tudo, w) ? 1 : 2)) === 1;
};
/* _soTodas: a busca por partes só quer as obras que têm todas as palavras; a lista por tema (a parte lenta) fica de fora */
let _soTodas = false; const _filtraAmpTema = filtraAmp, _filtraAmpCurta = () => _soTodas && ampQ ? [] : _filtraAmpTema();
filtraAmp = function () {
  window._ampInfo = null; let l = _filtraAmpCurta();
  const ex = ampQ ? expressaoB(ampQ) : null;
  /* a mesma expressão escrita do outro jeito (com espaço no lugar do hífen e ao contrário) */
  if (ex) { const q0 = ampQ, ja = new Set(l.map(x => x[1])), tem = o => { const n = o._bn || (o._bn = nB(o.busca || '')); return ex.re.test(n) || (ex.eq && ex.eq.test(n)); };
    ampQ = ''; l = [...l, ..._filtraAmpCurta().filter(x => !ja.has(x[1]) && tem(x[0]))]; ampQ = q0; }
  /* sentimento: entram também as obras em que ele foi marcado, mesmo sem a palavra na descrição */
  const qE = nB(ampQ || '').trim(), emoQ = (_EMO_BUSCA.find(x => x[0].test(qE)) || [])[1] || null;
  if (emoQ) { const q0 = ampQ, ja = new Set(l.map(x => x[1])); ampQ = ''; l = [...l, ..._filtraAmpCurta().filter(x => !ja.has(x[1]) && emoDaObra(x[0], x[1]).some(e => emoQ.includes(e)))]; ampQ = q0; }
  /* só filtro, sem palavra: o tema escolhido como tema principal da obra vem primeiro */
  if (!ampQ && ampTema) return l.map((x, k) => ({ x, k, v: x[0].temas.indexOf(ampTema) })).sort((a, b) => a.v - b.v || a.k - b.k).map(y => y.x);
  if (!ampQ || !ehBuscaCurta(ampQ)) return l;
  const ws = variantesBusca(ampQ); if (!ws.lit.length && !ex) return l;
  if (!ws.lit.length && ex) { return l.map((x, k) => { const t = x[0]._tn || (x[0]._tn = nB(x[0].t + ' ' + (x[0].en || ''))), b = x[0]._bn || (x[0]._bn = nB(x[0].busca || '')); const v = ex.re.test(t) ? 24 : ex.re.test(b) ? 22 : (ex.eq && ex.eq.test(t + b)) ? 1.8 : 0; return { x, k, v }; }).filter(y => y.v).sort((a, b) => b.v - a.v || a.k - b.k).map(y => y.x); }
  /* o que a obra retrata (mitos e símbolos ligados por fonte) entra na busca: "Ícaro" acha as quedas de Ícaro */
  const msN = o => { if (o._msn != null) return o._msn; const sim = (typeof OBRA_SIM !== 'undefined' && OBRA_SIM.get(o.q)) || [], mit = (typeof OBRA_MIT !== 'undefined' && OBRA_MIT.get(o.q)) || [];
    if (!sim.length && !mit.length && typeof OBRA_SIM !== 'undefined' && !OBRA_SIM.size) return ' ';
    return (o._msn = nB([...mit.map(k => pcNomeMS(['m', k])), ...sim.map(k => pcNomeMS(['s', k]))].join(' '))); };
  /* frase de 2 ou 3 palavras ("mãe com filho"): vêm primeiro as obras com todas as palavras (ou sinônimos) */
  const gr = ws.lit.map(w => [w, ...((_gruposSin().get(SINON.get(w) || w)) || []), ..._acao(w)].filter(x => x.length > 2 || x === w));
  /* a lista de partida só tem o que casou com a frase inteira ou com o tema: entram também as obras que têm todas as palavras */
  const dfG = gr.map(() => 0); let nG = 1;
  /* uma palavra só: entram também as obras que a têm em inglês ("barco" → Fishing Boats) */
  if (gr.length > 1 || (gr.length === 1 && _acao(ws.lit[0]).length)) { const q0 = ampQ, ja = new Set(l.map(x => x[1])); ampQ = ''; const mais = _filtraAmpCurta().filter(x => { const o = x[0], b = (o._tn || (o._tn = nB(o.t + ' ' + (o.en || '')))) + (o._bn || (o._bn = nB(o.busca || ''))) + msN(o); const h = gr.map(g => g.some(w => _temObra(o, b, w))); nG++; h.forEach((y, k) => { if (y) dfG[k]++; }); return !ja.has(x[1]) && h.every(Boolean); }); ampQ = q0; l = [...l, ...mais]; }
  const pG = dfG.map(d => Math.log(1 + nG / (1 + d))), pT = pG.reduce((a, b) => a + b, 0) || 1, cor = ws.lit.some(w => _COR_ADJ.test(w));
  /* palavra com maiúscula que é nome de museu (Prado, Louvre, Uffizi): as obras desse museu vêm primeiro */
  const museu = /^\p{Lu}/u.test(ampQ.trim()) && ws.lit.length === 1 && l.filter(x => _temW(' ' + normT(x[0].m || '').trim() + ' ', ws.lit[0])).length >= 3;
  /* sentimento ("solidão", "raiva"): as obras em que ele foi marcado vêm logo depois das que têm a palavra; primeiro onde é a emoção principal */
  const iDe = new Map(l.map(x => [x[0], x[1]]));
  const emoV = o => { if (!emoQ) return 0; const e = emoDaObra(o, iDe.get(o)), k = Math.min(...emoQ.map((n, j) => { const p = e.indexOf(n); return p < 0 ? 99 : j * 5 + p; })); return k < 99 ? .9 - k * .02 : 0; };
  /* "sem culpa" na descrição não faz a obra ser sobre culpa */
  const semNeg = b => ws.lit.length === 1 ? b.replaceAll(' sem ' + ws.lit[0] + ' ', ' ') : b;
  const nivel = o => {
    const t = o._tn || (o._tn = nB(o.t + ' ' + (o.en || ''))), b = semNeg(o._bn || (o._bn = nB(o.busca || ''))), m = msN(o);
    const tudo = t + b + m, todas = gr.length > 1 && gr.every(g => g.some(w => _temObra(o, tudo, w)));
    let v = 0;
    if (ws.lit.some(w => _temW(t, w))) v = 4; else if (ws.lit.some(w => _temW(m, w))) v = 3.5; else if (ws.sin.some(w => _temW(t, w))) v = 3;
    else if (ws.lit.some(w => _temW(b, w))) v = 2; else if (ws.sin.some(w => _temW(b + m, w))) v = 1;
    if (museu && ws.lit.some(w => _temW(' ' + normT(o.m || '').trim() + ' ', w))) v = Math.max(v, 5);
    /* título com a palavra e obra que retrata mesmo o símbolo ou mito (ligação por fonte) vêm antes */
    const lig = ws.lit.length === 1 && ws.lit.some(w => _temW(m, w)) ? .5 : 0;
    if (ex && ex.re.test(t)) return 24 + lig; if (ex && ex.re.test(m)) return 23; if (ex && ex.re.test(b)) return 22;
    if (ex && ex.eq && ex.eq.test(t + b + m)) return (ex.eq.test(t) ? 3.8 : 1.8) + emoV(o);
    if (ex && ex.hif) return 0;
    if (ex && ex.amb) return Math.max(ws.lit.some(w => _temW(m, w)) ? 3.5 : 0, emoV(o));
    /* todas as palavras: conta onde cada uma está (título, descrição da cena, o que o quadro retrata, resto da ficha),
       a palavra rara pesa mais (em "mulher na janela", a janela) e as palavras juntas valem mais do que espalhadas */
    if (gr.length > 1) { if (!todas) return v ? .5 : 0;
      const d = o._dn || (o._dn = nB(o.desc || '')), r = o._rn || (o._rn = nB(o.r || '')), em = (n, g) => g.some(w => _temW(n, w)), K = gr.length - 1;
      const onde = gr.reduce((s, g, k) => s + pG[k] * (em(t, g) ? 3 : em(d, g) ? 2 : em(m, g) ? 1.5 : em(r, g) ? 1.3 : .5), 0) / pT;
      const jt = Math.min(_janela(nB(o.t), gr), _janela(nB(o.en || ''), gr)), jd = _janela(d, gr), jb = _janela(b, gr);
      const junto = jt <= 40 * K ? 5 : jd <= 16 * K ? 4 : jd <= 35 * K ? 2.5 : jb <= 16 * K ? 2 : jd <= 80 * K ? 1 : 0;
      return 10 + 3 * onde + junto - (cor && Math.min(jt, jd, jb) > 22 * K ? 5 : 0) + v / 10; }
    return (v ? v + lig + emoV(o) : 0) || emoV(o);
  };
  /* fica de fora o que só casou por pedaço de outra palavra ("mar" dentro de Marte, Maria, mármore);
     o que veio pelo tema que a palavra puxa (mar → Inconsciente) fica, mas depois das que têm a palavra */
  const xq = expandeBusca(ampQ), r = l.map((x, k) => ({ x, k, v: nivel(x[0]) }))
    .filter(y => y.v || (!emoQ && y.x[0].temas.some(t => xq.temas.includes(t))))
    .filter((y, _, l) => !(gr.length > 1 && (l._n ??= l.filter(z => z.v >= 10).length) >= 5) || y.v >= 10)
    .sort((a, b) => b.v - a.v || a.k - b.k);
  window._ampInfo = { q: ampQ, todas: gr.length > 1 ? r.filter(y => y.v >= 10).length : null, emo: emoQ ? r.filter(y => y.v && y.v < 1 && emoV(y.x[0])).length : 0, emoN: emoQ, lit: r.filter(y => y.v && !(emoQ && y.v < 1)).length, tema: r.filter(y => !y.v).length, temas: xq.temas };
  return r.map(y => y.x);
};

/* Biblioteca: busca curta, primeiro os trechos que têm a palavra (ou um sinônimo) */
const _jListaCitCurta = jListaCit, _citN = new WeakMap();
const _familia = w => {
  if (w.length < 7 || w === 'persona') return '';
  for (const f of ['imento', 'amento', 'acao', 'icao', 'encia', 'ancia', 'idade', 'ismo', 'cao', 'sao', 'ico', 'ica', 'ao', 'ia', 'io']) if (w.endsWith(f) && w.length - f.length >= (/^i[ao]$/.test(f) ? 7 : 6)) return w.slice(0, -f.length);
  const z = w.replace(/(os|as|es|s|o|a|e)$/, ''); return z.length >= 6 ? z : '';
};
/* termo raro nos livros (menos de 12 trechos): depois dos que falam dele, os de tema próximo, com aviso na tela.
   [termo, o que procurar, nome que aparece na tela] */
const _PERTO = [
  [/^metanoia$/, 'segunda metade da vida|(?:meio|metade|meio dia) da vida|meia idade', 'segunda metade da vida'],
  [/^senex$/, 'velhos? sabios?|saturno|cronos|velho rei|rei velho', 'velho sábio, Saturno, velho rei'],
  [/^nemesis$/, 'hybris|hubris|desmedida', 'hybris'],
  [/^privatio boni$/, '(?:ausencia|privacao) do bem|(?:problema|realidade|existencia|origem|natureza|principio) do mal|o bem e o mal|bem e mal', 'o problema do mal'],
  [/^(curador|medico|curandeiro|terapeuta) ferido$/, 'asclepio|esculapio|xamas?', 'Asclépio, o xamã'],
  [/^contratransferencia$/, 'transferencias?|analista e (?:o )?(?:paciente|analisando)', 'transferência'],
  [/^psicoides?$/, 'unus mundus|sincronicidades?', 'unus mundus, sincronicidade'],
  [/^unus mundus$/, 'psicoides?|sincronicidades?', 'psicoide, sincronicidade'],
  [/^pleroma$/, 'abraxas', 'Abraxas'],
  [/^temenos$/, 'circulos? (?:magicos?|protetor(?:es)?|sagrados?)|recintos? sagrados?', 'círculo mágico, recinto sagrado'],
  [/^(perfeccionis(mo|ta)|perfeicao excessiva)$/, 'ser perfeit[oa]s?|perfeito demais|(?:ideal|desejo|busca|ansia) d[ea] perfeicao|perfeicao e (?:a )?(?:inteireza|integralidade)|perfeicao esteril|exigimos demais|imitador do perfeito', 'ser perfeito, a perfeição'],
  [/^(autossabotagem|autosabotagem|auto sabotagem|sabotagem|se sabotar|me saboto)$/, 'autodestru(?:icao|tiv[oa]s?)|(?:voltar|voltam|volta|trabalhar|constantemente) (?:se )?contra si mesm[oa]s?', 'autodestruição, voltar-se contra si mesmo'],
  [/^(procrastinacao|procrastinar|procrastino)$/, 'preguica|preguicos[oa]s?|indolencia|inercia(?! d[oa] )|vida provisoria|adiar|comodismo', 'inércia, preguiça, vida provisória'],
  [/^(acrofobia|medo de alturas?)$/, 'vertigens?|vertiginos[oa]s?|abismos?', 'vertigem, abismo'],
  [/^sizigias?$/, '(?:anima e (?:o )?animus|animus e (?:a )?anima)|(?:par|casal) divino', 'anima e animus, par divino']];
/* menor distância, em letras, entre as palavras no texto */
const _janela = (n, ws) => {
  const p = [];
  for (let k = 0; k < ws.length; k++) { const q = ws[k]; let tem = false;
    for (const w of Array.isArray(q) ? q : [q]) { const x = _prepW(w); for (const f of x.sg ? [...x.f, x.sg] : x.f) for (let i = n.indexOf(f); i >= 0; i = n.indexOf(f, i + 1)) { p.push([i + 1, k]); tem = true; }
      if (x.dim && (n.includes(x.r + 'inh') || n.includes(x.r + 'zinh'))) for (const m of n.matchAll(x.dim)) if (!_NAO_DIM.test(m[0].trim())) { p.push([m.index + 1, k]); tem = true; } }
    if (!tem) return Infinity; }
  p.sort((a, b) => a[0] - b[0]); let m = Infinity; const ult = ws.map(() => -1);
  for (const [a, k] of p) { ult[k] = a; if (ult.every(x => x >= 0)) m = Math.min(m, a - Math.min(...ult)); }
  return m;
};
const _citT = new WeakMap();   /* título e âncora do trecho */
const _nTit = cit => { let n = _citT.get(cit); if (n == null) { n = cit.tl ? nB((cit.tl.tit || '') + ' ' + (cit.tl.anc || '')) : ' '; _citT.set(cit, n); } return n; };
const _nTxt = cit => { let n = _citN.get(cit); if (!n) { n = nB(cit[0]); _citN.set(cit, n); } return n; };
jListaCit = function () {
  if (typeof jQ === 'undefined' || !jQ.trim()) return _jListaCitCurta();
  const todas = todasCitacoes(), ex = expressaoB(jQ), casa = cit => ex.casa(_nTxt(cit) + _nTit(cit));
  /* "meu casamento acabou" tem 3 palavras, mas é frase; "segunda metade da vida" tem 4, mas é expressão dos livros */
  const pessoal = /\s/.test(jQ.trim()) && nB(jQ).trim().split(' ').some(w => /^(meu|minha|meus|minhas|nao|perdi|acabou|terminou|quem|estou|tenho|sou)$/.test(w));
  const temEx = !!ex && !pessoal && !/[.!?;\n]/.test(jQ.trim()) && todas.some(casa);
  if (pessoal || (!ehBuscaCurta(jQ) && !temEx)) return jListaCitFrase();
  if (!temEx && _FRASES.some(x => x[2] && x[0].test(nB(jQ).trim()))) return jListaCitFrase();
  const ws = variantesBusca(jQ), c = ctxCruz({ texto: jQ }), cz = cit => cit.tl ? cruzaTrechoLivro(cit.tl, c, null) : cruzaTrecho(cit, c);
  const conta = (n, w) => { let k = 0, i = n.indexOf(' ' + w); while (i >= 0 && k < 6) { k++; i = n.indexOf(' ' + w, i + 1); } return k; };
  /* uma palavra só: a família dela vem depois (arquétipo → arquetípico; amplificação → amplificar) */
  const fam = !temEx && ws.lit.length === 1 ? _familia(ws.lit[0]) : '';
  let r = todas.map((cit, i) => {
    const n = _nTxt(cit), x = [cit, i], e = temEx ? casa(cit) : 0, t = _nTit(cit);
    if (e) return { x, v: 20 + 5 * e + (ex.re.test(t) ? 2 : ex.eq && ex.eq.test(t) ? 1 : 0) + Math.min(5, ws.lit.reduce((s, w) => s + conta(n, w), 0)) / 10 };
    if (temEx && ex.so) return null;
    /* duas ou três palavras: o trecho com todas vem antes do que só tem uma */
    const lit = ws.lit.some(w => _temW(n, w) || _temW(t, w)), todas3 = ws.lit.length > 1 && ws.lit.every(w => _temW(n + t, w)), jan = todas3 ? Math.min(_janela(n, ws.lit), _janela(t, ws.lit)) : 0;
    /* "criança divina": as palavras juntas valem mais; longe uma da outra, já são outro assunto */
    const v = lit ? (todas3 ? (jan <= 45 * (ws.lit.length - 1) ? 9 - jan / 90 : 4) : 0) + 2 + (ws.lit.some(w => _temW(t, w)) ? .5 : 0) + ws.lit.reduce((s, w) => s + conta(n, w), 0) / 10 : ws.sin.some(w => _temW(n, w)) ? 1 : fam && (n.includes(' ' + fam) || t.includes(' ' + fam)) ? .8 : 0;
    return { x, v };
  }).filter(Boolean);
  /* duas ou três palavras que quase nenhum trecho tem juntas ("relacionamento tóxico"): vale o sentido, não uma palavra solta */
  if (!temEx && ws.lit.length > 1 && r.filter(y => y.v >= 6).length < 3) { const nf = jMaxCit; const l = jListaCitFrase(); if (jListaCit.n >= 3) return l; jMaxCit = nf; }
  /* só entra quem fala do termo; o que cruza só pelo tema (albedo → tudo de alquimia) vale apenas quando nenhum trecho tem a palavra */
  if (r.some(y => y.v)) r = r.filter(y => y.v); else if (r.length) jListaCit.semPalavra = true;
  r.forEach(y => { y.c = cz(y.x[0]); }); r = r.filter(y => y.v || y.c.n);
  /* "Grande Mãe": havendo 5 trechos com a expressão ou com todas as palavras, sai o que só tem "grande" ou só "mãe";
     com hífen e sem a expressão nos livros ("beija-flor"), só vale o trecho com todas as palavras */
  if (ws.lit.length > 1 && (ex && ex.hif || r.filter(y => y.v >= 6).length >= 5)) { const min = r.filter(y => y.v >= 10).length >= 12 ? 10 : 6; r = r.filter(y => y.v >= min); }
  r.sort((a, b) => b.v - a.v || ordemTrecho(a, b));
  const sem = jListaCit.semPalavra, pt = (sem || r.length < 12) && _PERTO.find(x => x[0].test(nB(jQ).trim()));
  if (pt && sem) r = []; /* nenhum trecho com a palavra: os de assunto próximo no lugar dos que só têm o tema */
  if (pt) {
    const re = new RegExp(' (?:' + pt[1] + ') ', 'g'), ja = new Set(r.map(y => y.x[1])), q = n => (n.match(re) || []).length;
    const m = todas.map((cit, i) => ({ x: [cit, i], v: q(_nTit(cit)) * 3 + Math.min(4, q(_nTxt(cit))) })).filter(y => y.v && !ja.has(y.x[1]));
    m.forEach(y => { y.c = cz(y.x[0]); }); m.sort((a, b) => b.v - a.v || ordemTrecho(a, b));
    if (m.length) { jListaCit.perto = { n: m.length, dir: r.length, nome: pt[2] }; r = [...r, ...m]; }
  }
  jListaCit.n = r.length; jListaCit.mais = r.length > jMaxCit; return r.slice(0, jMaxCit).map(y => y.x);
};

/* Biblioteca: busca por frase ("culpa de quem cuida dos pais idosos", "meu casamento acabou").
   A frase vira ideias: cada palavra de conteúdo, com as suas formas (acabou → fim, separação, divórcio…), é uma ideia.
   Palavras de ligação (meu, quem, que, não…) não contam. Pesa mais a ideia rara nos trechos, as ideias que aparecem
   perto uma da outra e o trecho que cobre a frase inteira. Só entra o trecho com metade das ideias, pelo peso;
   casos e sonhos de pacientes descem, menos quando a frase é de sonho. */
const _VAZIAS = new Set(('meu minha meus minhas teu tua seu sua nosso nossa dos das nos nas num numa uns umas que quem nao sim com sem por pra pro aos mais menos ' +
  'sou era foi fui ser sao estou esta estao estava estavam estar tenho tem tinha ter temos vou vai vao ir ficar fico fica ficou consigo consegue conseguir ' +
  'sei sabe saber acho acha faco faz fiz ele ela eles elas eu voce gente pessoa pessoas vez vezes tao sempre nunca mesmo mesma mesmos mesmas repente ate hoje agora ' +
  'preciso precisa ja so tudo nada muito muita demais mim comigo lhe lhes').split(' '));
/* ideias da vida que o livro diz com outras palavras (começo de palavra, sem acento; "=" no fim: palavra inteira) */
const _IDEIAS = [
  [/^(acab(ou|ar|ando|ei)|termin|fim$)/, ['acabou=', 'terminou=', 'termino=', 'fim do', 'ao fim', 'acabar com', 'separa', 'divorci', 'ruptura', 'dissolv', 'dissolu', 'desfaz', 'desfez']],
  [/^(separ|divorc)/, ['separa', 'divorci', 'ruptura', 'dissolu']],
  [/^(casament|casad|casar|casei|matrimon|marid|espos)/, ['casament', 'casad', 'casal=', 'casais=', 'matrimon', 'conjug', 'marido', 'esposa', 'esposo']],
  [/^(relacionament|relacoes$|relacao$|namor)/, ['relacionament', 'vinculo', 'namor', 'parceir', 'amoros']],
  [/^(perdi|perdeu|perder|perda|perdemos)/, ['perdi=', 'perdeu', 'perda', 'perder', 'luto=', 'enlutad', 'morreu=', 'morte=']],
  [/^(morr|morte|faleceu|luto)/, ['morte', 'morreu', 'morrer', 'falec', 'luto=', 'enlutad']],
  [/^chor/, ['chor', 'lagrima', 'pranto']],
  [/^(mae|maes)$/, ['mae=', 'maes=', 'matern']], [/^(pai)$/, ['pai=', 'patern']], [/^pais$/, ['pais=', 'pai=', 'mae=', 'patern', 'matern']],
  [/^filh/, ['filho', 'filha', 'filial']],
  [/^(cuid)/, ['cuida=', 'cuidar', 'cuidam=', 'cuidava', 'cuidador', 'cuidados=', 'tomar conta', 'dever filial', 'obrigac']],
  [/^(culpa)/, ['culpa', 'remorso', 'autorrecrimin', 'auto acusa', 'consciencia pesada', 'ma consciencia']],
  [/^(idos|velh|envelhec)/, ['idos', 'velhice', 'velho=', 'velha=', 'velhos=', 'envelhec', 'segunda metade da vida']],
  [/^(sozinh|solid|solitari|soh$)/, ['sozinh', 'solid', 'solitari', 'isolament']],
  [/^(medo|temor)/, ['medo', 'temor', 'temer', 'angusti']],
  [/^(raiva|odio)/, ['raiva', 'odio', 'colera', 'ira=', 'furia', 'agressiv']],
  [/^(vergonh)/, ['vergonh', 'envergonh', 'humilha', 'pudor']],
  [/^(corpo|corporal)/, ['corpo=', 'corpos=', 'corporal', 'corporais']],
  [/^(autossabot|autosabot|sabot)/, ['autodestru', 'sabot']], [/^(procrastin|adiar$|adio$|adiando$|preguic)/, ['procrastin', 'preguic', 'indolen', 'inercia=', 'vida provisoria', 'adiar=']],
  [/^(perfeccion|perfeit|perfeicao)/, ['perfeccion', 'perfeito=', 'perfeita=', 'perfeitos=', 'perfeitas=', 'perfeicao=']],
  [/^(repit|repet)/, ['repet', 'repit', 'compuls']],
  [/^(mostr|expres)/, ['mostrar', 'expressar', 'expressao', 'exprimir', 'reprim', 'repress']],
  [/^(brig(o|a|as|ar|amos|ando|uei|ou)|discut|discuss)/, ['briga=', 'brigas=', 'brigar', 'brigam', 'discuss', 'discut', 'conflito', 'desaven', 'rivalid', 'hostil']],
  [/^(irmas?|irmaos?|irmandade)$/, ['irma=', 'irmas=', 'irmao=', 'irmaos=', 'fratern', 'fratric']],
  [/^(escut|ouvi|ouve)/, ['escut', 'ouvir', 'ouve=', 'ouvid', 'dialog', 'conversa', 'incompreen']], [/^(entend|compreend)/, ['entend', 'compreend', 'compreens', 'incompreen', 'mal entendid']],
  [/^(cansad|cansac|canso|exaust|esgot)/, ['cansad', 'cansac', 'exaust', 'esgotad', 'esgotam', 'fadiga', 'sobrecar']], [/^(descans|repous|relax)/, ['descans', 'repous', 'lazer', 'ocio=', 'ociosidade', 'pausa', 'produtiv']],
  [/^(fing|finj|disfarc|aparent)/, ['fing', 'disfarc', 'dissimul', 'aparencia', 'mascara', 'persona=', 'fachada', 'papel social']], [/^(abandon|largou|largad)/, ['abandon', 'desampar', 'deixado so', 'deixada so', 'orfa', 'exposta', 'enjeitad']],
  [/^(vazi|oco$|oca$)/, ['vazio', 'vazia', 'sem sentido', 'falta de sentido', 'oco=', 'desolac']], [/^(marido|esposo)$/, ['marido', 'esposo', 'casament', 'conjug', 'parceir', 'casal=']], [/^(mudar|mudanca)/, ['mudar', 'mudanca', 'transforma', 'transic', 'passagem=', 'novo comeco']],
  [/^(recomec)/, ['recomec', 'novo comeco', 'renasc', 'comecar de novo', 'nova vida', 'segunda metade da vida']],
  [/^(sonh)/, ['sonho', 'sonhei', 'sonhou', 'oniric']],
  [/^(cai|caindo|queda)/, ['caindo', 'cair=', 'queda', 'cai=', 'caiu=', 'afund']],
  [/^(voar|voava|voando|voei|voo|voos)$/, ['voar=', 'voava', 'voando', 'voo=', 'voos=', 'voou=', 'alad', 'levit']],
  [/^correspondid/, ['nao correspondid', 'rejeitad', 'rejeic', 'desprezad', 'repudiad', 'amor infeliz']],
  [/^mar$/, ['mar=', 'mares=', 'oceano', 'marinh', 'maritim']],
  [/^(trai|traid|traic)/, ['traic', 'traid', 'traiu', 'infidel', 'adulter']],
  [/^(ansios|ansied|angusti)/, ['ansied', 'ansios', 'angusti']], [/^(triste|depress|deprim)/, ['triste', 'depress', 'deprim', 'melancoli']]];
/* "quem sou eu" só tem palavras de ligação, mas é uma ideia inteira */
const _FRASES = [[/\b(dizer|digo) nao\b|\b(impor|por|colocar|dar|estabelecer) limites?\b/, [['aprender a dizer nao', 'saber dizer nao', 'ter que dizer nao', 'de dizer nao=', 'ou dizer nao=', 'apenas dizer nao=', 'dizer nao ao=', 'dizer nao a=', 'impor limites', 'por limites', 'dar limites', 'colocar limites', 'estabelecer limites', 'agradar a todos', 'agradar aos outros']]],
  [/\bsi mesmo\b(?=.*)|\bself\b/, [['self=', 'si mesmo=', 'selbst=']]], [/\bquem (eu )?(sou|era)\b|\bme (perdi|encontrar|conhecer)\b/, [['quem sou', 'quem eu sou', 'quem somos', 'identidade', 'persona=', 'conhece te a ti', 'autoconhec', 'conhecimento de si', 'conhecer se a si', 'mascara=']]]];
const _VAGAS = /^(sint[oa]|sentir|sentindo|mundo|dentro|ninguem|alguem|vida|virou|virar|coisas?|todos?|todas?|parece|quero|queria|quer|deixa|deixou|dia|dias|anos?|jeito|bem|mal|ainda|saiu|gosto)$/;
const _DF = new Map(); let _dfN = 0;
const _radB = w => { const r = w.replace(/(mente|coes|cao|oes|ado|ada|ados|adas|ando|endo|indo|ar|er|ir|os|as|es|o|a|e|s)$/, ''); return r.length > 4 ? r.slice(0, 7) : r.length === 4 ? r + '+' : w + '='; };
/* raiz de 4 letras: só as formas da palavra (brigo → briga, brigar; não Brigit) */
const _FLEX = /^(s|[aeo]s?|u?ei|ou|iu|am|em|ia[ms]?|i|[aei]r(es|em|am)?|ava[ms]?|[aei]ram|[aei]ndo|[aei]d[ao]s?|[aei]?mos|u?e[ms]?|os[ao]s?|ent[ao]s?|inh[ao]s?|[aei]mento|mente|idade|idao|ez|eza|ca[om]?|[aei]sse)$/;
const _PACIENTE = / (paciente|pacientes|analisand[ao]s?|sonhou|sonhadora?|sonho de um|sonho de uma|minha cliente|meu cliente) /;
function _ideiasDaFrase(q) {
  let n = nB(q).trim(); const l = [], ja = new Set();
  /* [expressão, ideias, a expressão já diz tudo e as palavras dela não contam de novo] */
  for (const [re, gs, tudo] of _FRASES) if (re.test(n)) { l.push(...gs); if (tudo) n = n.replace(re, ' '); }
  let ws = n.split(' ').filter(w => w.length > 2 && !_VAZIAS.has(w) && !PARE_TX.has(w) && w !== 'self');
  /* "me sinto…", "todo mundo", "por dentro", "ninguém": não são o assunto quando a frase tem outra palavra */
  const cheias = ws.filter(w => !_VAGAS.test(w)); if (cheias.length || l.length) ws = cheias;
  else if (ws.length) { /* só palavra vaga ("não sei o que quero da vida"): a vivência mais próxima diz o assunto */
    const v = typeof vivenciasProximas === 'function' && VIV.length ? vivenciasProximas(q, 1)[0] : null;
    if (v && v.s >= .7) { const p = nB(v.v.n).trim().split(' ').filter(w => w.length > 3 && !_VAZIAS.has(w) && !PARE_TX.has(w) && !_VAGAS.test(w) && !/^(saber|qual|propri[oa]|quem|decidir|dificil)$/.test(w)); if (p.length) ws = p; } }
  for (const w of ws) {
    const k = _IDEIAS.findIndex(x => x[0].test(w)); if (k >= 0) { if (!ja.has(k)) { ja.add(k); l.push(_IDEIAS[k][1]); } continue; }
    if (ja.has(w)) continue; ja.add(w);
    const c = SINON.get(w) || w, g = [...(_gruposSin().get(c) || [])].filter(x => x !== w && x.length > 3).map(x => x + '=');
    l.push([_radB(w), ...g, ...(typeof pertoDe === 'function' ? pertoDe(w).map(x => '~' + _radB(x)) : [])]);
  }
  return l;
}
/* o sentimento é o centro da frase: "culpa de quem cuida dos pais" é sobre culpa */
const _CENTRO = /^(culpa|medo|raiva|vergonh|ansied|triste|traic|perdi)/;
/* posições de uma ideia no texto */
const _acha = (n, t) => {
  if (t[0] === '~' || t[0] === '!') t = t.slice(1); const fl = t.endsWith('+'); if (fl) t = t.slice(0, -1);
  const alvo = ' ' + (t.endsWith('=') ? t.slice(0, -1) + ' ' : t), r = []; let i = n.indexOf(alvo);
  while (i >= 0 && r.length < 12) { const f = i + alvo.length; if (!fl || n[f] === ' ' || _FLEX.test(n.slice(f, n.indexOf(' ', f)))) r.push(i); i = n.indexOf(alvo, i + 1); } return r; };
/* a vivência mais próxima da frase (vivencias.json) diz do que se trata: o nome dela, os conceitos e as emoções
   dão preferência aos trechos que falam disso, sobretudo no título e na âncora */
function _pistasDaVivencia(q) {
  if (typeof vivenciasProximas !== 'function' || typeof VIV === 'undefined' || !VIV.length) return [];
  const r = vivenciasProximas(q, 1)[0]; if (!r || r.s < .7) return []; const m = new Map(), poe = (w, p) => { if (w.length > 3 && !_VAZIAS.has(w) && !PARE_TX.has(w) && !_BI_VAZIAS.has(w)) { const k = _radB(w); m.set(k, Math.max(m.get(k) || 0, p)); } };
  nB(r.v.n).trim().split(' ').forEach(w => poe(w, 1)); (r.v.conc || []).forEach(c => nB(c).trim().split(' ').forEach(w => poe(w, .7))); (r.v.emo || []).slice(0, 2).forEach(c => nB(c).trim().split(' ').forEach(w => poe(w, .7)));
  return [...m].map(([t, p]) => ({ t, p: p * Math.min(1, r.s) }));
}
function jListaCitFrase() {
  const todas = todasCitacoes(), ideias = _ideiasDaFrase(jQ), N = todas.length, fortes = ideias.map(g => g.filter(t => t[0] !== '~')), temFraca = ideias.map(g => g.some(t => t[0] === '~'));
  const nt = cit => { let n = _citN.get(cit); if (!n) { n = nB(cit[0]); _citN.set(cit, n); } return n; };
  if (_dfN !== N) { _DF.clear(); _dfN = N; }
  const pos = todas.map(cit => { const n = nt(cit); return ideias.map(g => g.flatMap(t => _acha(n, t))); });
  const peso = ideias.map((g, k) => { const ch = g.join('|'); if (!_DF.has(ch)) _DF.set(ch, pos.reduce((s, p) => s + (p[k].length ? 1 : 0), 0)); const df = _DF.get(ch); return df ? Math.log(1 + (N - df + .5) / (df + .5)) * (_CENTRO.test(ch) ? 1.6 : 1) : 0; });
  const total = peso.reduce((s, x) => s + x, 0), vivas = peso.filter(x => x).length, c = ctxCruz({ texto: jQ }), deSonho = /\bsonh/.test(normT(jQ));
  const pistas = _pistasDaVivencia(jQ), pTot = pistas.reduce((s, x) => s + x.p, 0) || 1, certas = ideias.flat().filter(t => t[0] === '!');
  const r = [];
  if (total) todas.forEach((cit, i) => {
    const p = pos[i], tem = p.map((x, k) => x.length ? k : -1).filter(k => k >= 0); if (!tem.length && !certas.length) return;
    /* "~": palavra só de sentido próximo; vale menos do que a palavra da frase */
    const nn = nt(cit), f = p.map((x, k) => !x.length ? 0 : !temFraca[k] || fortes[k].some(t => _acha(nn, t).length) ? 1 : .6);
    /* "!": expressão que sozinha já é o assunto ("capataz interior" para quem não aguenta o trabalho) */
    const diz = certas.length && certas.some(t => _acha(nn, t).length || _acha(_nTit(cit), t).length);
    const cob = diz ? 1 : tem.reduce((s, k) => s + peso[k] * f[k], 0) / total;
    if (!diz && (cob < .5 || (vivas > 2 && tem.length < 2))) return;
    /* a janela de 250 letras que junta mais ideias da frase */
    let perto = 0, dens = 0;
    for (const k of tem) for (const a of p[k]) { let v = 0; for (const j of tem) if (p[j].some(b => b >= a - 125 && b <= a + 125)) v += peso[j] * f[j]; perto = Math.max(perto, v / total); }
    for (const k of tem) dens += Math.min(p[k].length, 4) * peso[k] * f[k];
    if (diz) perto = 1;
    /* duas ideias longe uma da outra no texto são dois assuntos; juntas, na mesma frase, são um só */
    let junto = 0; if (vivas > 1 && tem.length === vivas) { let c = 0, ult = -999; const [k0, ...ks] = [...tem].sort((x, y) => p[x].length - p[y].length); for (const a of p[k0]) if (a - ult > 60 && ks.every(k => p[k].some(b => Math.abs(b - a) < 70))) { c++; ult = a; } junto = Math.min(3, c); }
    const n = nn, tl = cit.tl, tt = tl ? nB((tl.tit || '') + ' ' + (tl.anc || '')) : ' ';
    /* o título e a âncora dizem do que o trecho trata */
    const tit = ideias.reduce((s, g, k) => s + (fortes[k].some(t => _acha(tt, t).length) ? peso[k] : temFraca[k] && g.some(t => _acha(tt, t).length) ? peso[k] * .6 : 0), 0) / total;
    const viv = pistas.reduce((s, x) => s + x.p * (_acha(tt, x.t).length ? 1 : _acha(n, x.t).length ? .45 : 0), 0) / pTot;
    let v = 3.5 * tit + 1.6 * viv + 2 * cob + 3 * perto + dens / total / Math.sqrt(1 + n.length / 900) + .6 * junto + (diz ? 3.5 : 0);
    if (!diz && vivas > 1 && !junto && perto < .99 && tit < .99) v *= .75;
    if (!deSonho && _PACIENTE.test(n)) v *= .8;
    r.push({ x: [cit, i], v, n });
  });
  /* o cruzamento só desempata (vale até .48): basta lê-lo nos primeiros */
  r.sort((a, b) => b.v - a.v || a.x[1] - b.x[1]); r.forEach((y, k) => { if (k >= Math.max(150, jMaxCit)) { y.c = { n: 0, crit: [] }; return; } const cit = y.x[0]; y.c = cit.tl ? cruzaTrechoLivro(cit.tl, c, null) : cruzaTrecho(cit, c); y.v += .5 + Math.min(y.c.n || 0, 4) * .12; });
  r.sort((a, b) => b.v - a.v || ordemTrecho(a, b));
  jListaCit.n = r.length; jListaCit.mais = r.length > jMaxCit; return r.slice(0, jMaxCit).map(y => y.x);
}

/* texto do post: palavras da perda ("X acabou", "perdi X", "fim do X", "sem X") não puxam obras pelo nome */
const PERDA_DEPOIS = /^(acab|termin|morr|morre|parti|foi|se foi|desmoron|ruiu|desfez|esfri)/;   /* X acabou */
const PERDA_ANTES = /^(perdi|perdeu|perdemos|perda|fim|sem|terminei|terminar|acabei|deixei|larguei|abandonei|separ|divorc)/; /* perdi X */
function palavrasDaPerda(texto) {
  const fora = new Set();
  for (const o of String(texto || '').split(/[.!?;:,\n]+/)) {
    const ws = normT(o).trim().split(' ').filter(Boolean), cont = i => ws[i] && ws[i].length > 3 && !(typeof PARE_TX !== 'undefined' && PARE_TX.has(ws[i]));
    ws.forEach((w, i) => {
      if (PERDA_DEPOIS.test(w)) for (let k = i - 1, n = 0; k >= 0 && k >= i - 3 && n < 2; k--) if (cont(k)) { fora.add(ws[k]); n++; }
      if (PERDA_ANTES.test(w)) for (let k = i + 1, n = 0; k < ws.length && k <= i + 4 && n < 2; k++) if (cont(k)) { fora.add(ws[k]); n++; }
    });
  }
  return fora;
}
const _ctxCruzMotor = ctxCruz;
ctxCruz = function (o = {}) {
  const c = _ctxCruzMotor(o);
  if (o.texto && !ehBuscaCurta(o.texto)) {
    const fora = palavrasDaPerda(o.texto);
    if (fora.size) { c.perda = [...fora]; c.pals = c.pals.filter(w => ![...fora].some(f => f === w || (f.length > 5 && w.startsWith(f.slice(0, 6))))); }
  }
  return c;
};

/* emoções contrárias */
const _OPOSTAS_BASE = [
  ['Alegria', ['Tristeza', 'Luto', 'Melancolia', 'Vazio']], ['Plenitude', ['Vazio', 'Desamparo']],
  ['Paz', ['Angústia', 'Ansiedade', 'Pânico', 'Raiva']], ['Esperança', ['Desamparo', 'Impotência']],
  ['Encantamento', ['Tédio', 'Nojo']], ['Confiança', ['Desconfiança', 'Insegurança']],
  ['Pertencimento', ['Rejeição', 'Solidão']], ['Coragem', ['Medo', 'Pânico']], ['Aceitação', ['Ressentimento', 'Frustração']],
  ['Orgulho saudável', ['Vergonha']], ['Alívio', ['Angústia', 'Ansiedade']], ['Ternura', ['Raiva', 'Nojo']]];
const EMO_OPOSTAS = new Map();
for (const [a, l] of _OPOSTAS_BASE) for (const b of l) { (EMO_OPOSTAS.get(a) || EMO_OPOSTAS.set(a, new Set()).get(a)).add(b); (EMO_OPOSTAS.get(b) || EMO_OPOSTAS.set(b, new Set()).get(b)).add(a); }
function emocoesContrarias(emos) { const s = new Set(); emos.forEach(e => (EMO_OPOSTAS.get(e) || []).forEach(x => s.add(x))); emos.forEach(e => s.delete(e)); return s; }

/* sugestões de obras para o texto do post: DEFINIÇÃO ÚNICA (antes havia camadas em relacoes.js, cruzamento.js,
   curadoria-edit.js, imagens-obras.js e busca-ajustes.js; as regras delas estão todas aqui):
   - obra liberada no programa (desde 15/12 todas são), com imagem, que não seja repetida e que ele não tenha tirado na curadoria;
   - pelo menos um critério; no texto longo, palavra sozinha não basta; emoção contrária perde um critério;
   - as 120 que mais cruzam passam pela leitura de símbolos e cores; fica quem cruza em 2 ou tem leitura forte. */
obrasAmpDoTexto = _memo(function (p, n = 6) {
  if (typeof AMP === 'undefined' || !AMP.length) return [];
  const tirou = new Set(p?.cur?.tira?.amp || []);
  const texto = textoDoPost(p), emoP = emocoesDoPost(p).map(e => e[0]);
  const c = ctxCruz({ texto, temas: p.temas || [], emocoes: emoP, obras: obrasDoPost(p) });
  const curto = ehBuscaCurta(texto), contra = emocoesContrarias(c.emocoes), r = [];
  AMP.forEach((o, i) => {
    if (!o.livre || o.dup || tirou.has(i) || (typeof ampSemImg === 'function' && ampSemImg(i))) return; const x = cruzaObra(o, i, c); if (!x.n) return;
    if (!curto && x.n === 1 && x.crit[0] === 'palavras') return;
    if (contra.size && emoDaObra(o, i).some(e => contra.has(e))) { x.n -= 1; x.s -= 2; }
    if (x.n > 0) r.push({ i, c: x });
  });
  r.sort(ordemCruz);
  const L = leituraTexto(p), top = r.slice(0, 120);
  for (const y of top) { const o = AMP[y.i]; y.l = ligaObra('a' + y.i, o.t + ' ' + (o.en || ''), [o.r, o.g].join(' '), o.pal, L, critTxt(o.q)); y.c.s += y.l.s; }
  return top.filter(y => y.c.n >= 2 || y.l.s >= 4).sort(ordemCruz).slice(0, n);
});

/* preparo com o programa parado: lê cada obra uma vez, para a primeira busca já sair rápida */
(function prepara() {
  const vazio = { tn: ' ', conceitos: [], sentidos: [], verbObras: new Set(), idObras: new Set(), pals: [], temas: [], emocoes: [], simbolos: [] };
  let k = 0; const idle = window.requestIdleCallback || (f => setTimeout(() => f({ timeRemaining: () => 8 }), 50));
  const passo = d => {
    if (typeof AMP === 'undefined' || !AMP.length || (typeof ampEstado !== 'undefined' && ampEstado !== 'ok')) return setTimeout(() => idle(passo), 1500);
    while (k < AMP.length && d.timeRemaining() > 2) { try { cruzaObra(AMP[k], k, vazio); } catch (e) { } k++; }
    if (k < AMP.length) idle(passo);
  };
  setTimeout(() => idle(passo), 3000);
})();

/* "Trechos sobre isso" na ficha da obra: primeiro os trechos dos mitos e símbolos que a obra retrata,
   depois os que o Índice Cruzado liga à obra; em seguida, a busca normal pelo texto (nomes dos mitos, símbolos e temas). */
let jObraTr = null;
function jTrechosDaObra(q, temas) {
  jObraTr = null; if (!q || typeof OBRA_SIM === 'undefined') return '';
  const sim = OBRA_SIM.get(q) || [], mit = OBRA_MIT.get(q) || [];
  const ids = [...new Set([...mit.flatMap(k => (typeof MIT_TR !== 'undefined' && MIT_TR[k]) || []), ...sim.flatMap(k => (typeof SIM_TR !== 'undefined' && SIM_TR[k]) || []),
    ...((typeof TL !== 'undefined' && TL?.indice?.[q]?.t) || [])])];
  const nomes = [...mit, ...sim].map(k => typeof pcNomeMS === 'function' ? pcNomeMS([mit.includes(k) ? 'm' : 's', k]) : k);
  const jq = [...nomes, temas || ''].join(' ').trim() || temas;
  if (ids.length) jObraTr = { jq, ids: new Map(ids.map((id, k) => [id, k])) };
  return jq;
}
const _jListaCitObra = jListaCit;
jListaCit = function () {
  const O = jObraTr; if (!O || typeof jQ === 'undefined' || jQ !== O.jq) return _jListaCitObra();
  const pri = todasCitacoes().map((c, i) => [c, i]).filter(([c]) => c.tl && O.ids.has(c.tl.id)).sort((a, b) => O.ids.get(a[0].tl.id) - O.ids.get(b[0].tl.id));
  const ja = new Set(pri.map(x => x[1])), max = jMaxCit; jMaxCit = max + pri.length;
  const resto = _jListaCitObra().filter(x => !ja.has(x[1])); jMaxCit = max;
  jListaCit.perto = null;
  jListaCit.n = pri.length + (jListaCit.n || 0); jListaCit.mais = jListaCit.mais || pri.length > max;
  return [...pri, ...resto].slice(0, max);
};

/* Biblioteca: com busca, só os trechos que cruzam com ela (antes vinha "o restante" e, sem nenhum resultado,
   60 trechos sem relação). Os que cruzam já vêm primeiro na ordem; aqui a lista só é cortada nesse ponto. */
const _jListaCitTudo = jListaCit;
jListaCit = function () {
  jListaCit.perto = null; jListaCit.semPalavra = false; const l = _jListaCitTudo();
  if (typeof jQ === 'undefined' || !jQ.trim()) return l;
  const n = jListaCit.n || 0; jListaCit.mais = n > jMaxCit;
  return l.slice(0, Math.min(n, jMaxCit));
};

/* Biblioteca: grego como está no livro; nome de autor ou título de livro traz os trechos daquele livro */
const _nGr = s => String(s).normalize('NFD').replace(/[\u0300-\u036f\u0345]/g, '').toLowerCase().replace(/ς/g, 'σ');
let _livN = null;
function _livrosDaBusca(q) {
  if (typeof TL === 'undefined' || !TL) return null; const n = nB(q).trim(); if (n.length < 4) return null;
  if (_livN?.t !== TL) _livN = { t: TL, l: Object.entries(TL.livros).map(([k, v]) => { const m = v.match(/^(.*?)(?:\(([^()]*)\))?\s*$/); return [k, nB(m[1]), / OC \d|^OC/.test(m[2] || '') || /\(OC/.test(v) ? ' c g jung ' : nB(m[2] || '')]; }) };
  const autor = _livN.l.filter(x => x[2].includes(' ' + n + ' ')).map(x => x[0]);
  if (autor.length) return { ids: new Set(autor), autor: true };
  /* título: a busca tem de cobrir quase todo o nome ("inconsciente coletivo" é conceito, não é o livro) */
  const pal = s => nB(s).trim().split(' ').filter(w => w.length > 3), qt = pal(q);
  const tit = qt.length > 1 ? Object.entries(TL.livros).filter(([, v]) => v.replace(/\([^()]*\)\s*$/, '').split(/[:–—]/).some(p => { const ps = pal(p); return ps.length > 1 && nB(p).includes(' ' + n + ' ') && qt.length / ps.length >= .7; })).map(x => x[0]) : [];
  return tit.length ? { ids: new Set(tit), autor: false } : null;
}
const _jListaCitNomes = jListaCit;
jListaCit = function () {
  const q = typeof jQ === 'undefined' ? '' : jQ.trim(); if (!q) return _jListaCitNomes();
  const fim = r => { jListaCit.perto = null; jListaCit.semPalavra = false; jListaCit.n = r.length; jListaCit.mais = r.length > jMaxCit; return r.slice(0, jMaxCit); };
  if (/[\u0370-\u03ff\u1f00-\u1fff]/.test(q)) { const g = _nGr(q); return fim(todasCitacoes().map((c, i) => [c, i]).filter(([c]) => _nGr(c[0] + ' ' + (c.tl?.tit || '')).includes(g))); }
  const L = _livrosDaBusca(q); if (!L) return _jListaCitNomes();
  const max = jMaxCit; let l; try { jMaxCit = 1e6; l = _jListaCitNomes(); } finally { jMaxCit = max; }
  const doLivro = todasCitacoes().map((c, i) => [c, i]).filter(([c]) => c.tl && L.ids.has(c.tl.l));
  /* título que também é conceito ("tipos psicológicos"): primeiro quem fala dele; a busca por palavra solta não entra */
  const nq = nB(q), diz = l.filter(([c]) => (_nTxt(c) + _nTit(c)).includes(nq)), [a, b] = L.autor ? [doLivro, diz] : [diz, doLivro], ja = new Set(a.map(x => x[1]));
  return fim([...a, ...b.filter(x => !ja.has(x[1]))]);
};
