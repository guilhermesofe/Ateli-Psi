/* Ateliê Psi · identificação sensível dos temas: sinônimos, radicais e expressões.
   Cada termo casa no INÍCIO de uma palavra (radical), sem acento e sem maiúsculas:
   "abandon" pega abandono, abandonada, abandonar... e não pega pedaços de outras palavras. */
window.SINONIMOS = {
  sombra: ['sombr', 'escurid', 'obscur', 'trevas', 'noturn', 'esconde', 'escondi', 'segredo', 'secret', 'reprim', 'recalc', 'proibid', 'maldad', 'mal que', 'lado escuro', 'o que nao quero ver', 'o que evito', 'feio em mim', 'inveja', 'invej', 'ciume', 'ciumes', 'mesquinh', 'crueldad', 'cruel', 'perversa', 'perverso', 'demonio', 'diabo', 'besta', 'fera', 'nega', 'rejeic'],
  persona: ['mascara', 'fachada', 'parecer', 'aparencia', 'aparenta', 'personag', 'papel', 'palco', 'teatro', 'atuar', 'atuac', 'performance', 'fingir', 'fingimento', 'falso eu', 'agradar', 'para os outros', 'o que os outros pensam', 'redes sociais', 'curtida', 'like', 'perfeit', 'filtro', 'vitrine', 'status', 'reputac', 'imagem publica', 'expectativ'],
  anima: ['anima', 'animus', 'feminin', 'masculin', 'musa', 'deusa', 'donzela', 'amada', 'amado', 'princesa', 'principe', 'sereia', 'bruxa', 'feiticeir', 'mulher interior', 'homem interior', 'inspiradora'],
  self: ['self', 'si mesmo', 'si-mesmo', 'totalid', 'inteir', 'inteireza', 'complet', 'centro', 'centrad', 'mandala', 'unidade', 'unific', 'integr', 'equilibr', 'harmon', 'plenitude', 'pleno', 'essencia', 'essencial', 'nucleo', 'eixo', 'quem eu sou de verdade', 'circulo'],
  individuacao: ['individuac', 'caminh', 'jornada', 'travessia', 'trajet', 'percurso', 'process', 'tornar-se', 'tornar se', 'vir a ser', 'desenvolv', 'cresc', 'amadurec', 'maturid', 'evolu', 'singular', 'autentic', 'ser quem', 'propria vida', 'proprio caminho', 'vocac', 'chamado', 'destino', 'missao', 'partida', 'passo'],
  inconsciente: ['inconscien', 'subconscien', 'profund', 'abismo', 'abissal', 'oceano', 'mar ', 'submers', 'submerg', 'latent', 'subterr', 'porao', 'caverna', 'poco', 'raiz', 'raizes', 'misterio', 'misterios', 'enigma', 'intuic', 'pressent', 'sem saber', 'nao sei por que', 'automatic', 'lapso', 'ato falho', 'esquec'],
  sonho: ['sonh', 'oniric', 'pesadel', 'dormir', 'dormi', 'sono', 'noite', 'madrugad', 'imaginac', 'fantasia', 'fantasi', 'devaneio', 'delirio', 'visao', 'visoes', 'acordar', 'despert', 'cochil', 'insonia'],
  arquetipo: ['arquetip', 'mito', 'mitic', 'mitolog', 'deus', 'deuses', 'heroi', 'heroic', 'simbol', 'coletiv', 'lenda', 'conto', 'fabula', 'saga', 'ritual', 'rito', 'ancestral', 'primordial', 'universal', 'humanidade', 'era uma vez'],
  complexo: ['complexo', 'gatilho', 'padrao', 'padroes', 'repet', 'compuls', 'ferida', 'feridas', 'trauma', 'traumat', 'reativ', 'reacao', 'sempre a mesma', 'de novo', 'outra vez', 'ciclo', 'vicio', 'vici', 'dependen', 'mania', 'obsess', 'insistent', 'automatismo', 'cair no mesmo'],
  mae: ['mae', 'maes', 'matern', 'mamae', 'pai', 'pais', 'patern', 'papai', 'famil', 'filh', 'origem', 'origens', 'heranc', 'herdad', 'geracao', 'geracoes', 'avo', 'avos', 'lar', 'casa', 'berco', 'colo', 'nutri', 'proteg', 'devor', 'sufoc', 'autoridade', 'lei do pai', 'irma', 'irmao', 'parentes', 'sistema familiar'],
  crianca: ['crianc', 'infanc', 'infantil', 'menin', 'brincar', 'brinquedo', 'brincadeira', 'inocen', 'puer', 'pequen', 'bebe', 'nascer', 'escola', 'primeira vez', 'encantament', 'espontane', 'ludic', 'curios', 'quando eu era'],
  morte: ['morte', 'mort', 'morre', 'morri', 'falec', 'fim', 'final', 'luto', 'enlut', 'perda', 'perdi', 'perder', 'renasc', 'recomec', 'finit', 'despedi', 'adeus', 'partiu', 'ausenc', 'tumulo', 'cemiter', 'caveira', 'efemer', 'passageir', 'terminar', 'termino', 'encerrar', 'fechar um ciclo', 'deixar ir', 'soltar'],
  transformacao: ['transform', 'mudanc', 'mudar', 'muda ', 'metamorf', 'alquim', 'transmut', 'renov', 'reinvent', 'reconstru', 'virada', 'ruptura', 'casulo', 'borboleta', 'fenix', 'florescer', 'desabroch', 'semente', 'germin', 'ressignific', 'superar', 'supera', 'nova fase', 'novo ciclo'],
  amor: ['amor', 'amar', 'amei', 'amo ', 'eros', 'paix', 'apaixon', 'relac', 'vincul', 'vinculo', 'laco', 'casal', 'namor', 'casament', 'conjug', 'parceir', 'outra pessoa', 'proxim', 'intimid', 'encontr', 'afeto', 'afetiv', 'carinho', 'ternura', 'abraco', 'beijo', 'amizad', 'amig', 'juntos', 'convivenc', 'confianc', 'compromisso', 'separac', 'divorci', 'termino', 'traic', 'interpess'],
  desejo: ['desej', 'vontade', 'prazer', 'tentac', 'seduc', 'seduz', 'atrac', 'libido', 'sensual', 'erotic', 'fome', 'sede', 'querer', 'quero', 'cobic', 'anseio', 'ansei', 'saciar', 'falta que'],
  angustia: ['angust', 'ansied', 'ansios', 'medo', 'medos', 'temor', 'panico', 'panic', 'desesper', 'aflic', 'aflit', 'preocup', 'apreens', 'grito', 'gritar', 'nervos', 'tensao', 'aperto no peito', 'sufoc', 'falta de ar', 'insegur', 'incertez', 'inquiet', 'agonia', 'pavor', 'terror', 'assust', 'estresse', 'estress', 'burnout', 'esgot', 'sobrecarg', 'pressao', 'cobranc'],
  solidao: ['solid', 'sozinh', 'so eu', 'vazio', 'vazia', 'tristez', 'triste', 'melancol', 'depress', 'deprimid', 'desanim', 'saudad', 'isola', 'desamp', 'abandon', 'chor', 'lagrim', 'dor ', 'dores', 'sofri', 'sofre', 'desalent', 'apatia', 'cinza', 'silencio', 'nostalgia', 'ninguem', 'excluid', 'invisivel', 'falta'],
  raiva: ['raiva', 'odio', 'odei', 'violen', 'agress', 'ira ', 'irad', 'irrita', 'furia', 'furios', 'brutal', 'destrut', 'revolta', 'indign', 'ressentiment', 'magoa', 'rancor', 'vinganc', 'explod', 'explosao', 'briga', 'brigar', 'discuss', 'grit'],
  verdade: ['verdad', 'luz', 'luzes', 'raio', 'ilumin', 'consciencia', 'conscien', 'clarez', 'claro', 'desperta', 'revel', 'ofusc', 'ceg', 'enxerg', 'perceb', 'percepc', 'lucid', 'sincer', 'honest', 'mentira', 'menti', 'ilusao', 'iludi', 'desilus', 'realidade', 'encarar', 'olhar de frente', 'insight', 'compreend', 'entend'],
  autoconhecimento: ['autoconhec', 'conhecer a si', 'conhece-te', 'si propri', 'introspec', 'interior', 'interno', 'interna', 'olhar para dentro', 'dentro de mim', 'propria natureza', 'quem sou', 'quem eu sou', 'identidad', 'reflet', 'reflexao', 'pensar sobre', 'autoestima', 'auto-estima', 'autocritic', 'autocompaix', 'aceitac', 'aceitar', 'me conhecer', 'escutar a si', 'eu mesmo', 'eu mesma'],
  narcisismo: ['narcis', 'vaidad', 'vaidos', 'projec', 'projet', 'transfer', 'espelh', 'reflexo', 'ego ', 'egoic', 'egoism', 'egocentr', 'admirac', 'aprovac', 'validac', 'elogio', 'centro das atenc', 'superior', 'grandios', 'orgulho', 'arrogan', 'selfie'],
  inercia: ['inerc', 'estagn', 'parad', 'paralis', 'travad', 'trava', 'empac', 'mobilid', 'moviment', 'mover', 'fluxo', 'fluir', 'irides', 'mutav', 'dinam', 'acomod', 'comodismo', 'zona de conforto', 'procrastin', 'adiar', 'adia', 'preguic', 'cansac', 'rotina', 'mesmice', 'tedio', 'sem energia', 'impulso', 'coragem'],
  alma: ['alma', 'psique', 'espirit', 'sagrad', 'divin', 'numinos', 'transcend', 'fe ', 'oracao', 'rezar', 'mistic', 'sentido da vida', 'sentido', 'proposito', 'significad', 'eternid', 'infinito', 'ceu', 'graca', 'milagre', 'misterio', 'contempla', 'medita', 'silencio interior', 'gratidao', 'esperanc'],
  instinto: ['instint', 'natureza', 'natural', 'animal', 'selvag', 'corpo', 'corporal', 'carne', 'primitiv', 'pulsa', 'pulsao', 'visceral', 'bicho', 'lobo', 'terra', 'sangue', 'sexualid', 'sexo', 'fome', 'sobreviv', 'sentidos', 'pele'],
  culpa: ['culpa', 'culpad', 'vergonh', 'envergonh', 'pecad', 'castig', 'juizo', 'julgament', 'julgar', 'julgad', 'remors', 'arrepend', 'punic', 'punir', 'erro', 'errei', 'errar', 'falha', 'falhei', 'fracass', 'perdao', 'perdoar', 'desculp', 'dever', 'devia', 'deveria', 'exigenc', 'autocobranc', 'insuficien', 'nao sou bom'],
  hipocrisia: ['hipocri', 'respeit', 'etic', 'consider', 'moral', 'moralis', 'falsid', 'falso', 'coerenc', 'incoerenc', 'violencia que', 'contra nossa', 'injustic', 'justic', 'preconceit', 'discrimin', 'aparencias', 'dois pesos', 'julgam os outros', 'apontar o dedo', 'valores', 'principios', 'dignidad'],
  tempo: ['tempo', 'passad', 'passou', 'futur', 'memori', 'lembr', 'recorda', 'envelhec', 'velhice', 'idoso', 'idosa', 'idade', 'ontem', 'amanha', 'relogio', 'ampulheta', 'pressa', 'demora', 'espera', 'nostalg', 'historia', 'biografia', 'aposentad', 'maturid', 'finitude'],
  liberdade: ['liberd', 'livre', 'libert', 'prisao', 'prisio', 'preso', 'presa', 'amarr', 'acorrent', 'grilhao', 'gaiola', 'escolh', 'decid', 'decisao', 'voo', 'voar', 'asas', 'autonom', 'independ', 'limite', 'limites', 'escape', 'fugir', 'fuga', 'aprisionad', 'permissao', 'dizer nao', 'controle', 'controlar'],
  conflito: ['conflit', 'oposto', 'opostos', 'dualid', 'contradi', 'dividid', 'divisao', 'fragment', 'tensao', 'ambival', 'paradox', 'dilema', 'duvid', 'indecis', 'entre dois', 'luta interna', 'batalha', 'guerra', 'dois lados', 'parte de mim', 'razao e emocao', 'cabeca e coracao', 'polaridade'],
  cura: ['cura', 'curar', 'cuidad', 'cuidar', 'terap', 'psicoterap', 'psicolog', 'acolh', 'escut', 'sessao', 'analise', 'analista', 'tratament', 'ajuda', 'pedir ajuda', 'apoio', 'suporte', 'consultorio', 'falar sobre', 'cicatriz', 'sarar', 'bem-estar', 'bem estar', 'saude mental', 'autocuidado', 'repouso', 'descanso', 'respirar', 'gentileza', 'compaix', 'empatia', 'ser ouvido'],
  criatividade: ['criativ', 'criar', 'criac', 'arte', 'artist', 'artistic', 'imagin', 'inspira', 'poesia', 'poet', 'poema', 'pintar', 'pintura', 'escrever', 'escrita', 'musica', 'cancao', 'danc', 'obra', 'beleza', 'belo', 'estetic', 'expressar', 'expressao', 'invent', 'brincar com', 'cor ', 'cores']
};

/* normaliza: minúsculas, sem acento, pontuação vira espaço */
/* "país" (nação) não pode virar "pais" (pai e mãe) quando o acento sai: vira "nação" antes */
const semPais = s => String(s || '').replace(/(?<![\p{L}])pa[íÍ]s(es)?(?![\p{L}])/giu, (m, pl) => pl ? 'nações' : 'nação')
  .replace(/(?<![\p{L}])ir[áÁ](?![\p{L}])/giu, 'vai'); /* "irá" (verbo) não é "ira" (raiva) */
const normT = s => ' ' + semPais(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\- ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
/* termos de um tema: palavras-chave originais + sinônimos */
const _termosCache = {}, _FORA = new Set(['cria', 'fe', 'outro', 'uno', 'consider', 'representa', 'imagem que', 'muda']);
function termosDoTema(k) {
  if (_termosCache[k]) return _termosCache[k];
  const t = TEMAS[k] || { kw: [] };
  const l = [...new Set([...t.kw, ...(SINONIMOS[k] || []), t.n || ''].map(w => normT(w).trim()).filter(w => w.length > 1 && !_FORA.has(w)))];
  return (_termosCache[k] = l);
}
/* pontua um tema num texto já normalizado com normT: casa só no início de palavra;
   expressões de várias palavras e o nome do tema valem mais */
/* termos que só valem como palavra inteira (ou no plural): pelo começo pegariam outras palavras
   (pais → paisagem; casa → casal, casaco; colo → color; anima → animal; self → self-portrait;
    natureza → natureza-morta; sono → sonoro; bebe → bebedor; arte → Artemisia) */
const TERMO_INTEIRO = new Set(['pais', 'casa', 'colo', 'anima', 'self', 'natureza', 'sono', 'bebe', 'arte', 'obra', 'conto', 'claro', 'raio', 'rito', 'mito', 'deus', 'amor', 'fome', 'sede', 'lar', 'terra', 'corpo', 'pele', 'centro', 'eixo', 'nega', 'papel', 'fera', 'besta', 'cura', 'falta', 'erro', 'dever', 'livre', 'preso', 'presa', 'asas', 'trava', 'palco', 'filtro', 'status', 'like', 'mascara', 'luz', 'ceu', 'cinza', 'poco', 'raiz', 'final', 'fim', 'passo', 'morte', 'interior', 'interno', 'interna', 'superior', 'consider']);
function _contaTermo(txtN, w) {
  let c = 0;
  const alvos = w.length <= 3 || TERMO_INTEIRO.has(w) ? [' ' + w + ' ', ' ' + w + 's ', ' ' + w + 'es '] : [' ' + w];
  for (const alvo of alvos) { let i = txtN.indexOf(alvo); while (i >= 0) { c++; i = txtN.indexOf(alvo, i + 1); } }
  return c;
}
/* todos os termos de todos os temas numa árvore de letras: o texto é lido uma vez só e sai termo → quantas vezes,
   com as mesmas regras de _contaTermo. Procurar termo por termo nos 9 mil trechos travava a abertura do programa por dezenas de segundos. */
let _arvT = null;
function _arvoreTermos() {
  if (_arvT) return _arvT;
  const raiz = { f: new Map(), t: null, i: false }, temas = Object.keys(TEMAS).map(k => ({ k, nome: normT((TEMAS[k] || {}).n || '').trim(), termos: termosDoTema(k) }));
  for (const w of new Set(temas.flatMap(x => x.termos))) {
    let n = raiz; for (let j = 0; j < w.length; j++) { const c = w.charCodeAt(j); let m = n.f.get(c); if (!m) n.f.set(c, m = { f: new Map(), t: null, i: false }); n = m; }
    n.t = w; n.i = w.length <= 3 || TERMO_INTEIRO.has(w);
  }
  return (_arvT = { raiz, temas });
}
function contaTermos(txtN) {
  const { raiz } = _arvoreTermos(), c = new Map(), L = txtN.length;
  for (let e = txtN.indexOf(' '); e >= 0; e = txtN.indexOf(' ', e + 1)) {
    let n = raiz;
    for (let j = e + 1; j < L; j++) {
      n = n.f.get(txtN.charCodeAt(j)); if (!n) break;
      if (n.t !== null && (!n.i || txtN[j + 1] === ' ' || (txtN[j + 1] === 's' && txtN[j + 2] === ' ') || (txtN[j + 1] === 'e' && txtN[j + 2] === 's' && txtN[j + 3] === ' '))) c.set(n.t, (c.get(n.t) || 0) + 1);
    }
  }
  return c;
}
/* a pontuação de pontuaTema para todos os temas de uma vez: [[tema, pontos], …] */
function pontuaTemas(txtN) {
  const c = contaTermos(txtN);
  return _arvoreTermos().temas.map(({ k, nome, termos }) => {
    let sc = 0; if (c.size) for (const w of termos) { const x = c.get(w); if (x) sc += x * (w === nome || w === k ? 2 : w.includes(' ') ? 1.5 : 1); }
    return [k, sc];
  });
}
/* texto de uma obra para achar os temas: tira o que toda obra tem ("pintura de Fulano", "arte", "obra",
   o gênero "interior") e que punha quase todas em Criatividade; soma o que a obra retrata e o resumo/crítica em português */
const _GENERICO = new Set(['casa', 'casas', 'renascimento', 'renascentista', 'renascentistas', 'ceu', 'pintura', 'pinturas', 'painting', 'paintings', 'arte', 'artes', 'obra', 'obras', 'obra-prima', 'artistico', 'artistica', 'interior', 'interiors', 'genero', 'tela', 'oleo']);
const _limpaObra = (...xs) => ' ' + normT(xs.join(' ')).replace(/ corpos? de agua /g, ' agua ').split(' ').filter(w => w && !_GENERICO.has(w)).join(' ') + ' ';
function textoTemaObra(o) {
  return _limpaObra(o.t, o.en, String(o.d || '').replace(/^(pintura|obra|painting|desenho|gravura|escultura)\s+(de|by)\s+.*$/i, ''), o.g, o.r, o.assunto, o.resumo_wiki, o.critica);
}
/* temas de uma obra: o que ela é e retrata (título, gênero, o que retrata, assunto) pesa 2 por termo;
   o resumo e a crítica, textos longos que falam também da técnica e da vida do artista, pesam 0,5.
   Cada termo conta uma vez por texto. Fica o tema com pelo menos 1,5 ponto (um termo no que a obra retrata, ou três no resumo); no máximo 3. */
/* iconografia → tema (só para obras): o que a imagem mostra e que é sinal claro de um tema */
const ICONO_TEMA = [
  [/ (jesus|cristo|anjos?|arcanjo|santos?|santa|sao|anunciacao|arte sacra|pintura religiosa|escultura religiosa|madalena|apostolo|evangelista|ressurreicao|ascensao|transfiguracao|paraiso|buda|bodisatva|bodhisattva|divindade|thangka|christ|angel|angels|saint|saints|st|annunciation|resurrection|holy) /, 'alma'],
  [/ (virgem maria|madona|madonna|nossa senhora|sagrada familia|maternidade|amamenta|virgin|mother)/, 'mae'],
  [/ (menino jesus|crianca|criancas|menino|menina|bebe) /, 'crianca'],
  [/ (crucificacao|crucifixo|pieta|lamentacao|deposicao|sepultamento|calvario|caveira|cranio|vanitas|martirio|esqueleto|morte|crucifixion|crucifix|lamentation|entombment|skull|death) /, 'morte'],
  [/ (autorretrato|auto-retrato|self-portrait|selfportrait) /, 'autoconhecimento'],
  [/ (alegoria|mitologica|mitologia|deusa|deus|ninfa|centauro|sereia|tita|allegory|nymph|venus|apolo|apollo|baco|bacchus|hercules|minerva|diana|juno|jupiter|mercurio) /, 'arquetipo'],
  [/ (batalha|guerra|combate|luta|duelo) /, 'conflito'],
  [/ (espelho|narciso) /, 'narcisismo'],
  [/ (sonho|noite|sono|adormecid|dormindo) /, 'sonho'],
  [/ (alquimia|alquimista|alquimistas|alchemy|alchemist) /, 'transformacao'],
  [/ (casal|beijo|amantes|namorados|casamento|noivos|ramo de noiva) /, 'amor']];
function temasCalcObra(o) {
  const forte = _limpaObra(o.t, o.en, o.dcurta, String(o.d || '').replace(/^(pintura|obra|painting|desenho|gravura|escultura)\s+(de|by)\s+.*$/i, ''), o.g, o.r, o.assunto);
  const fraco = _limpaObra(o.resumo_wiki, o.critica);
  const cF = contaTermos(forte), cf = fraco.length > 2 ? contaTermos(fraco) : new Map();
  return _arvoreTermos().temas.map(({ k, nome, termos }) => {
    let sc = 0; if (cF.size || cf.size) for (const w of termos) { const f = cF.has(w), x = cf.has(w); if (f || x) { const p = w === nome || w === k ? 1.5 : 1; if (f) sc += 2 * p; if (x) sc += .5 * p; } }
    return [k, sc];
  }).map(([k, sc]) => { for (const [re, t] of ICONO_TEMA) if (t === k && re.test(forte)) sc += 2; return [k, sc]; })
    .filter(x => x[1] >= 1.5).sort((x, y) => y[1] - x[1]).slice(0, 3).map(x => x[0]);
}
function pontuaTema(txtN, k) {
  let sc = 0; const nome = normT((TEMAS[k] || {}).n || '').trim();
  for (const w of termosDoTema(k)) {
    const c = _contaTermo(txtN, w);
    if (c) sc += c * (w === nome || w === k ? 2 : w.includes(' ') ? 1.5 : 1);
  }
  return sc;
}
/* expande uma busca com os sinônimos dos temas que ela toca (para o acervo) */
function expandeBusca(q) {
  const n = normT(typeof comAfixos === 'function' ? comAfixos(q) : q); const ks = pontuaTemas(n).filter(x => x[1] > 0).map(x => x[0]);
  return { n, temas: ks, termos: [...new Set(ks.flatMap(termosDoTema))] };
}
