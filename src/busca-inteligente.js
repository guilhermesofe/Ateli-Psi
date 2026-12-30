/* Ateliê Psi · busca inteligente do Acervo (Arthur, 27/12: "quero uma busca inteligente")
   A pessoa escreve uma frase da vida ("trabalhar demais e não viver") ou um conceito ("persona"), e a busca entende:
   1. a vivência: a mais próxima das ~680 de vivencias.json, com as emoções, símbolos, mitos e temas dela;
   2. o que a frase diz: emoções, símbolos e coisas citadas;
   3. a ponte dos livros: os mitos e símbolos dos trechos que a Biblioteca acha para a mesma frase;
   e procura as obras que têm essas emoções marcadas e retratam esses símbolos e mitos (ligações por fonte).
   Busca de uma palavra concreta (mar, máscara, Prado) continua no motor de busca, como estava.
   A tela diz como a frase foi entendida. */

/* conceito → o que o mostra numa imagem: [conceito, símbolos (o primeiro é o principal), mitos, emoções] */
const _CONC_OBRA = [
  [/^(persona|papel social|mascara social)$/, ['mascara'], [], [], 'persona'],
  [/^(self|si mesmo|o si mesmo|totalidade)$/, ['mandala', 'circulo'], ['self-mandala'], [], 'self'],
  [/^(ego|eu|o eu|inflacao|inflacao do ego|inflacao psiquica|hybris|hubris)$/, ['coroa', 'torre', 'espelho'], ['icaro', 'babel', 'narciso'], ['Orgulho saudável'], ''],
  [/^(complexo de edipo|edipo)$/, ['esfinge'], [], [], '', / (edipo|oedipus|oedipe|esfinge|sphinx|jocasta|antigona) /],
  [/^(anima)$/, ['musa', 'concha'], ['afrodite', 'musas', 'psique'], [], 'anima'],
  [/^(animus)$/, ['heroi', 'espada'], ['heroi', 'eros-psique', 'psique'], [], 'anima'],
  [/^(anima e animus|sizigia|coniunctio|conjunctio|uniao dos opostos|casamento sagrado|hierogamia)$/, ['beijo'], ['eros-psique', 'androgino'], ['Amor'], ''],
  [/^(individuacao|processo de individuacao|jornada|jornada interior)$/, ['labirinto', 'escada', 'ponte', 'caminho'], ['ulisses', 'parsifal', 'dante'], [], 'individuacao'],
  [/^(inconsciente|o inconsciente|inconsciente coletivo|inconsciente pessoal)$/, ['caverna', 'mar', 'noite'], ['nekyia'], [], 'inconsciente'],
  [/^(puer|puer aeternus|eterno adolescente|eterna crianca)$/, ['asas'], ['icaro', 'narciso', 'puer'], [], 'crianca'],
  [/^(senex|velho sabio)$/, ['velho', 'saturno', 'ampulheta'], ['senex', 'saturno', 'hermitao'], [], 'tempo'],
  [/^(grande mae|mae arquetipica|mae terrivel|complexo materno)$/, ['mae'], ['grande-mae', 'demeter', 'medusa'], [], 'mae'],
  [/^(mae devoradora|mae negativa|mae ma)$/, ['serpente', 'caverna'], ['medusa'], ['Medo'], '', / (medusa|medeia|medea|lilith|lamia|gorgon\S*|gorgona) /],
  [/^(acrofobia|medo de alturas?|vertigem|vertigens)$/, ['torre', 'montanha'], ['icaro'], ['Medo'], ''],
  [/^(trickster|malandro|embusteiro)$/, ['mascara'], ['hermes'], [], ''],
  [/^(narcisismo|narcisista)$/, ['espelho', 'narciso'], ['narciso', 'eco'], [], 'narcisismo'],
  [/^(projecao|projecoes)$/, ['espelho', 'sombra'], ['narciso', 'eco'], [], 'narcisismo'],
  [/^(nekyia|catabase|katabasis|descida ao inferno|descida aos infernos|noite escura da alma|noite escura)$/, ['caverna', 'noite'], ['nekyia', 'dante', 'orfeu', 'persefone'], ['Angústia'], ''],
  [/^(viagem noturna|viagem noturna (pelo|por) mar|travessia noturna|ventre da baleia)$/, ['barco', 'noite', 'mar'], ['nekyia', 'ulisses', 'dante'], [], 'inconsciente', / (jonas|jonah|caronte|charon|barca de dante|barque of dante|ilha dos mortos|isle of the dead) /],
  [/^(nigredo|putrefacao|mortificatio)$/, ['cranio', 'ruina', 'noite'], ['nekyia', 'saturno'], ['Melancolia', 'Luto'], 'morte'],
  [/^(albedo)$/, ['lua', 'lirio', 'neve'], [], ['Paz'], ''], [/^(rubedo)$/, ['fogo', 'sol', 'rosa'], ['fenix'], ['Plenitude'], ''],
  [/^(metanoia|segunda metade da vida|meia idade|crise da meia idade)$/, ['ampulheta', 'relogio', 'caminho', 'velho'], ['senex', 'dante'], ['Melancolia', 'Nostalgia'], 'tempo'],
  [/^(renascimento|renascimento interior|renascer|recomeco|recomecar|transformacao)$/, ['fenix', 'borboleta', 'ovo'], ['fenix', 'persefone'], ['Esperança'], 'transformacao', / (ressurrei|resurrection|fenix|phoenix|renasc(er|e|ido) )/],
  [/^(curador ferido|medico ferido|ferido curador)$/, ['serpente'], ['quiron'], ['Compaixão'], 'cura'],
  [/^(heroi|jornada do heroi|mito do heroi)$/, ['heroi', 'espada'], ['heroi', 'perseu', 'teseu', 'ulisses'], ['Coragem'], ''],
  [/^(finitude|mortalidade|memento mori|vanitas)$/, ['cranio', 'ampulheta', 'vela'], [], ['Luto', 'Melancolia'], 'morte'],
  [/^(sagrado|numinoso|espiritualidade)$/, ['templo', 'anjo', 'cruz', 'mandala'], [], ['Admiração', 'Encantamento'], 'alma'],
  [/^(sombra|a sombra|lado escuro|lado sombrio)$/, ['sombra', 'mascara', 'espelho', 'noite'], ['nekyia'], ['Medo', 'Vergonha', 'Culpa'], 'sombra']];

/* palavra do dia a dia que as vivências não têm (ou têm de outro jeito) → [começo da palavra, símbolos, mitos, emoções, tema,
   (opcional) o que se procura no título da obra, (opcional) o que se procura na descrição] */
const _PAL_VIDA = [
  [/^(envelhec|velhice|idade$|rugas?$)/, ['ampulheta', 'velho', 'relogio', 'cranio'], ['senex'], [], 'tempo', / (velh[oa]s?|velhice|old (man|men|woman|women|lady|age)|anci(ao|a|aos)|idades|ages of)/, / (velhice|envelhec\S*|anciaos?|anciao|idos[oa]s?) /],
  [/^(dormir|durmo|insonia|madrugada|noites?$|escur(o|idao)$)/, ['noite', 'lua'], [], [], 'sonho', / (noites?|night|nightmare|pesadelo|escur[oa]|escuridao|dark|darkness|nocturne|noturno) /, / (escuridao|pesadelo|insonia) /],
  [/^(autossabot|sabot)/, ['espelho', 'sombra', 'labirinto', 'serpente'], ['sisifo', 'narciso'], ['Impotência', 'Frustração', 'Ambivalência', 'Vergonha'], 'complexo', / (sisifo|sisyphus|icar[ou]|icarus|narcis|tantalus|tantal|self.destruct|autodesstrui|ruina|ruin) /, / (auto.?destru\S*|sabot\S*|armadilha|autoengano|se pune|se destro|proprio inimigo) /],
  [/^(procrastin|adiar|adio$|preguic)/, ['relogio', 'ampulheta', 'gaiola'], ['sisifo'], ['Tédio', 'Cansaço', 'Ambivalência', 'Impotência'], 'inercia', / (cockaigne|cocanha|preguic|ocios|idle|idleness|sloth|acedia|oci?o ) /, / (preguic|ocios|indolen|procrastin|adiar|acomod|inerc|paralisa) /],
  [/^(perfeccion|perfeit)/, ['espelho', 'ouro', 'balanca'], ['narciso', 'sisifo'], ['Frustração', 'Cansaço', 'Insegurança', 'Vergonha'], 'persona', / (pigmal|pygmal|narcis|perfei[tc]\S*|ideali[sz]\S*|flawless|impeccab) /, / (perfei[tc]\S*|ideali[sz]\S*|sem erro|sem falha|obsess\S* (?:com|pela|pelo)) /],
  [/^(limites?$)/, ['porta', 'gaiola', 'torre'], [], [], 'liberdade'],
  [/^(trai|traic|infidel)/, ['serpente', 'mascara', 'espada'], [], ['Desconfiança', 'Ciúme', 'Indignação'], 'amor'],
  [/^(vicio|viciad|dependencia|compuls)/, ['vinho', 'gaiola', 'serpente'], ['apolo-dioniso'], ['Vazio', 'Impotência'], 'complexo'],
  [/^(dinheir|riquez|gananc|avarent|avarez|avaro|divida|endividad|falencia|pobrez)/, ['balanca'], ['midas'], [], '', / (avarent\S*|avareza|avarice|miser|money|midas|moedas?|dinheiro|cambista|mendig\S*|beggars?|wealth) /, / (avarent\S*|avareza|moedas?(?! italiana)|(?<!ter )dinheiro|usurari\S*|ganancia|pobreza) /],
  [/^(recomec|renasc|ressurg)/, ['fenix', 'borboleta', 'ovo', 'ponte'], ['fenix', 'persefone'], ['Esperança', 'Alívio'], 'transformacao', / (ressurrei\S*|resurrection|primavera|spring|amanhecer|aurora|dawn|sunrise|nascer do sol) /, / (recomeco|renasce|renascer|nova vida|ressurreicao) /],
  [/^(trabalh|emprego|servico$)/, ['relogio', 'pedra', 'trigo'], ['sisifo', 'atlas'], ['Cansaço'], 'inercia'],
  [/^(am[ao]|amar|amam|apaix|paix)/, ['beijo', 'coracao', 'rosa'], ['eros-psique', 'eco', 'afrodite'], ['Amor', 'Desejo'], 'amor', / (amor|love|lovers|amantes|beijo|kiss|paixao|passion) (?!(of christ|de cristo))/, / (apaixonad\S*|amantes|amada|amado) /],
  [/^(chor|lagrim|prant)/, ['agua'], ['demeter'], ['Tristeza', 'Luto'], '', / (chor\S*|lagrimas?|pranto|weep\S*|crying|tears|lament\S*|pieta|mourn\S*) /, / (chora|choram|chorando|lagrimas?|pranto|soluc\S*) /],
  [/^(gaslight|manipul|mentir|mentira|engan)/, ['mascara', 'serpente', 'xadrez'], [], ['Desconfiança'], 'sombra', / (cheat\S*|trapace\S*|cardsharps|fraud|calunia|calumny|mask\S*|mascaras?|juda[hs]?|judas) /, / (trapace\S*|engana\S*|mentira|traicao|calunia) /],
  [/^(voar|voava|voando|voei|voos?)$/, ['asas', 'passaro'], ['icaro'], [], 'liberdade', / (voo|voando|voar|flying|flight|icar[ou]|icarus) /, / (voo|voando|voar|voa|voam) /],
  [/^(liberdade|livre$|libert)/, ['passaro', 'asas', 'cavalo'], ['icaro'], ['Coragem', 'Alívio'], 'liberdade'],
  [/^(segredo|esconder|escondo)/, ['veu', 'mascara', 'chave', 'porta'], [], ['Vergonha', 'Desconfiança'], 'sombra'],
  [/^(despedida|adeus|partir|partiu)/, ['barco', 'caminho', 'mar'], ['ulisses'], ['Saudade', 'Tristeza', 'Luto'], 'morte'],
  [/^(terapia|terapeuta|analise$|psicolog)/, ['lanterna', 'espelho', 'ponte'], ['quiron'], ['Compaixão', 'Esperança'], 'cura'],
  [/^(filhos?$|filhas?$|maternidade|gravidez|gravid)/, ['mae', 'crianca', 'ninho'], ['demeter'], [], 'mae'], [/^(pai$|pais$|paternidade)/, ['velho'], ['saturno', 'prodigo'], [], 'mae', / (pai|(?<!god the )father|prodigo|prodigal|isaac) /, / (seu pai|pai e filh[oa]) /],
  /* situações: a expressão inteira da busca (último item true), com o que o acervo mostra dela */
  [/\b(casamento|casad\S*|marido|esposa|esposo|namoro|namorad\S*|relacionamento|relacao|parceir\S*|casal)\b.*\b(crise|acab\S*|termin\S*|fim|ruim|infeliz|toxic\S*|abusiv\S*|nao|briga\S*|frio|fri[oa])\b|\b(fim|termin\S*|crise|briga\S*|brigo|brigamos|brigand\S*|discut\S*|sair) .*\b(casamento|namoro|namorad\S*|relacionamento|relacao|marido|esposa|casal)\b|\b(divorc\S*|separac(ao|oes)|separei)\b/, ['mascara', 'espada'], ['hera', 'orfeu', 'ariadne', 'eco'], ['Ciúme', 'Solidão', 'Ressentimento'], 'amor', / (separation|separacao|ashes|jealousy|ciumes?|quarrel|discord|divorc\S*|ariadne|medea|medeia|absinthe|absinto|vampir\S*|samson and delilah|sansao e dalila) /, / (casal|marido|esposa|esposo|amantes|casamento|conjugal|conjuges)( \S+){0,7} (distan\S*|separa\S*|conflit\S*|ciume\S*|crise|tens(ao|oes|o|a)|trai\S*|abandon\S*|infeliz|isola\S*|briga\S*) | (distancia|separacao|conflito|ciume|crise|tensao|traicao|abandono|isolamento)( \S+){0,5} (casal|marido|esposa|amantes|casamento|conjugal|conjuges) /, true],
  [/\b(mae|sogra)\b.*\b(control\S*|sufoc\S*|prende|domin\S*|toxic\S*|possessiv\S*|narcisista|manda|raiva|odio|briga\S*)\b|\b(raiva|odio|briga\S*|magoa|culpa) .*\bmae\b/, ['serpente', 'gaiola'], ['medusa', 'grande-mae'], ['Raiva', 'Impotência', 'Ambivalência'], 'conflito', / (medea|medeia|medusa|clytemnestra|clitemnestra|lilith|lamia|agrippina|agripina) /, / (mae|materna|materno|maternidade)( \S+){0,7} (domin\S*|devora\S*|control\S*|possessiv\S*|sufoc\S*|conflit\S*|opress\S*|terrivel|mata|matar|ambival\S*) /, true],
  [/\b(pai|pais)\b.*\b(nunca|nao|ausente|frio|distante|autoritario|sever\S*|elogi\S*|aban\S*|raiva|odio)\b|\b(raiva|odio|medo|aprovacao) .*\bpai\b/, ['espada'], ['saturno', 'prodigo'], ['Rejeição', 'Desamparo'], 'conflito', / (prodig\S*|saturn\S*|isaac|isaque|icar\S*|father) /, / (pai|paterna|paterno|filho)( \S+){0,7} (sever\S*|autorit\S*|conflit\S*|distan\S*|devora\S*|temor|rejei\S*|perdao|reconcilia\S*) /, true],
  [/\bcompar(o|ar|ando|acao)\b|\binferior\S*/, ['espelho'], ['narciso'], ['Inveja', 'Insegurança', 'Vergonha'], 'narcisismo', / (envy|inveja|narcis\S*|arachne|aracne|marsyas|marsias|mirror|espelho) /, / (inveja|invejos\S*|rivalidade|inferioridade|comparar.se) /, true],
  [/\bninho vazio\b|\bfilh[oa]s? (saiu|saiam|sairam|foi|foram|cresc\S*|partiu)\b/, ['ninho'], ['demeter', 'persefone'], ['Saudade', 'Nostalgia', 'Tristeza'], 'mae', / (demeter|persephone|persefone|proserpin\S*|ceres|departure|despedida|farewell|partida|adeus) /, / (demeter|persefone|proserpina|despedida|saudades?)( |s ) */, true],
  [/\b(pessoa|homem|cara|mulher|parceir\S*|tipo)s? errad\S*|\bama demais\b|\bamo demais\b|\bdependencia (emocional|afetiva)\b/, ['mascara', 'fio'], ['eco', 'narciso', 'eros-psique'], ['Desejo', 'Ambivalência', 'Rejeição'], 'anima', / (sirens?|sereias?|circe|vampir\S*|dalila|delilah|salome|calypso|calipso|echo|eco|merlin|pygmalion|pigmaliao) /, / (sereias?|seduc\S*|paixao fatal|femme fatale|idealiza\S*|amor nao correspondido|nao correspondid\S*) /, true],
  [/\b(sumir|desaparecer|fugir|largar tudo|isolar)\b/, ['barco', 'caminho', 'ilha'], ['hermitao'], ['Solidão', 'Cansaço'], 'solidao', / (hermit|eremita|solitude|solidao|solitary|solitari[oa]|wanderer|caminhante|exile|exilio|isle of the dead|ilha dos mortos) /, / (isolamento|solidao|exilio|recolhimento|afasta.se do mundo|fuga do mundo) /, true],
  [/\b(vida|mundo|tudo) (virou|desab\S*|desmoron\S*|caiu|ruiu)\b|\bcabeca para baixo\b|\bperdi o chao\b/, ['tempestade', 'torre', 'ruina', 'raio'], ['babel', 'icaro'], ['Pânico', 'Confusão', 'Desamparo'], 'transformacao', / (naufrag\S*|shipwreck|wreck|deluge|diluvio|deluvio|tempest\S*|storm|fall|queda|babel|ruins?|ruinas|earthquake) /, / (naufragio|catastrofe|colapso|desmorona\S*|destruicao|caos) /, true],
  [/\b(impostor\S*|fraude|farsa|finjo|fingir|fingindo|disfarc\S*)\b/, ['mascara', 'espelho'], [], ['Insegurança', 'Vergonha', 'Desconfiança'], 'persona', / (masks?|masked|mascaras?|clowns?|palhacos?|pierrot|harlequin|arlequim|arlequins|saltimban\S*|actors?|atores|ator) /, / (mascaras?|disfarce\S*|fingi\S*|aparencias?|palhaco|arlequim) /, true],
  [/\b(irmas?|irmao|irmaos)\b.*\b(brig\S*|raiva|odio|inveja|ciume)\b|\b(brig\S*|raiva|odio|inveja|ciume) .*\b(irmas?|irmao|irmaos)\b/, ['espada'], ['cain-abel'], ['Raiva', 'Inveja', 'Ciúme'], 'conflito', / (cain|caim|abel|jacob and esau|sisters?|irmas|irmaos|brothers) /, / (caim|fratric\S*|rivalidade|entre irma[os]s?) /, true],
  [/\bnao sei (o )?que (eu )?(quero|fazer|escolher)\b|\b(indecis\S*|encruzilhada|qual caminho)\b/, ['labirinto', 'caminho', 'balanca'], ['ulisses', 'ariadne'], ['Confusão', 'Ambivalência'], 'individuacao', / (labirint\S*|labyrinth|crossroads|encruzilhada|wanderer|caminhante|choice|escolha|enigma) /, / (encruzilhada|indecis\S*|hesita\S*|labirinto|duvida) /, true],
  [/\bvontade de viver\b|\bnada (faz|tem) (mais )?(sentido|graca)\b|\bvazi[oa] por dentro\b|\bme sinto (vazi|oc)[oa]\b/, ['noite', 'cadeira', 'cranio'], [], ['Vazio', 'Melancolia', 'Desamparo'], 'morte', / (melanchol\S*|melancol\S*|sorrow\S*|despair|desespero|at eternity s gate|solitude|solidao|absinthe|absinto) /, / (melancolia|desespero|vazio (existencial|interior)|sem esperanca|desola\S*|apatia) /, true],
  [/\brepit\S*\b|\brepetir\b|\bmesmos? (erros?|padr(ao|oes))\b/, ['ouroboros', 'labirinto', 'circulo'], ['sisifo', 'minotauro'], ['Impotência', 'Frustração'], 'complexo', / (sisifo|sisyphus|ixion|tantal\S*|tityus|ticio|danaid\S*|prisoners exercising|labirint\S*|labyrinth) /, / (sisifo|castigo eterno|repetitiv\S*|sem saida|sem fim|circulo vicioso) /, true],
  [/\b(perdoar|perdao|perdoo)\b/, ['cruz'], ['prodigo'], ['Ressentimento', 'Arrependimento', 'Compaixão'], 'culpa', / (prodig\S*|adulter\S*|reconcil\S*|perdao|forgiv\S*|penitent\S*|arrependi\S*) /, / (perdao|perdoa\S*|reconcilia\S*) /, true]];

/* raiz curta e igual para as formas da palavra: trabalhar, trabalho, trabalhando → traba */
const _biRaiz = w => w.length > 5 ? w.slice(0, 5) : w.replace(/[aeo]s?$|s$/, '');
const _BI_VAZIAS = new Set('demais nunca sempre ainda tudo nada nem nao ser sou sao estar estou esta foi era tem tenho ter vou vai fico ficar fica faz fazer faco coisa coisas gente pessoa pessoas todo toda todos todas dia vida viver vivo outro outra quem quando onde como porque alguem ninguem depois antes hoje agora consigo quero preciso posso sinto sentir parece'.split(' '));
/* cinco letras iguais não bastam em palavra longa: "designação" não é "desigual" */
const _biMesma = (a, b) => { if (a.length < 6 && b.length < 6 && /[oe]$/.test(a) && /[oe]$/.test(b) && a.at(-1) !== b.at(-1)) return false; /* preço não é prece */ let i = 0; while (i < a.length && a[i] === b[i]) i++; return i >= Math.min(6, Math.min(a.length, b.length) - 2); };
const _biPals = s => nB(s).trim().split(' ').filter(w => w.length > 1 && !VIV_VAZIAS.has(w));
let _biViv = null;
function _biPrep() {
  if (_biViv?.n === VIV.length) return _biViv;
  const l = VIV.map(v => ({ v, ex: [v.n, ...v.ex].map(x => [...new Set(_biPals(x).map(_biRaiz))]), pl: [v.n, ...v.ex].map(_biPals) })), df = new Map();
  for (const y of l) for (const r of new Set(y.ex.flat())) df.set(r, (df.get(r) || 0) + 1);
  return (_biViv = { n: VIV.length, l, df });
}
/* as vivências mais próximas da frase, mesmo sem a frase exata: conta as palavras em comum, as raras valem mais */
function vivenciasProximas(q, max = 3) {
  const { l, df, n } = _biPrep(); if (!n) return [];
  const peso = r => Math.log(1 + n / (1 + (df.get(r) || 0))), pals = [...new Set(_biPals(q))], fraca = new Set(pals.filter(w => _BI_VAZIAS.has(w)).map(_biRaiz));
  const qs = [...new Set(pals.map(_biRaiz))], pq = r => peso(r) * (fraca.has(r) ? .35 : 1), fortes = qs.filter(r => !fraca.has(r));
  if (!fortes.length && qs.length < 2) return [];
  const total = qs.reduce((s, r) => s + pq(r), 0) || 1, exatas = new Map(vivenciasDoTexto(q, 5).map(r => [r.v.id, r.h]));
  return l.map(y => {
    let v = 0;
    for (const [j, ex] of y.ex.entries()) {
      const em = qs.filter(r => ex.includes(r) && pals.some(p => _biRaiz(p) === r && y.pl[j].some(w => _biRaiz(w) === r && _biMesma(p, w)))); if (!em.length || (fortes.length && !em.some(r => !fraca.has(r)))) continue;
      const a = em.reduce((s, r) => s + pq(r), 0), tot = ex.reduce((s, r) => s + peso(r), 0);
      v = Math.max(v, .65 * a / total + .35 * em.reduce((s, r) => s + peso(r), 0) / tot);
    }
    if (v && qs.length === 1) v += nB(y.v.n + ' ' + y.v.ex.join(' ')).includes(pals[0]) ? .3 : 0; /* a palavra inteira, não só o começo dela */
    return { v: y.v, s: v + (exatas.has(y.v.id) ? .25 + exatas.get(y.v.id) * .05 : 0) };
  }).filter(r => r.s >= .6).sort((a, b) => b.s - a.s).slice(0, max).filter((r, j, t) => !j || (r.s >= t[0].s * .75 && !r.v.emo.some(e => emocoesContrarias(t[0].v.emo).has(e))));
}

/* mitos e símbolos dos trechos que a Biblioteca acha para a frase */
let _biRev = null; const _biPonteMemo = new Map();
function _biPonte(q) {
  if (typeof TL === 'undefined' || !TL) return []; if (_biPonteMemo.tl !== TL) { _biPonteMemo.clear(); _biPonteMemo.tl = TL; }
  if (!_biPonteMemo.has(q)) { const r = _biPonteCalc(q); if (typeof SIM_TR === 'undefined' || !Object.keys(SIM_TR).length || !Object.keys(MIT_TR).length) return r; if (_biPonteMemo.size > 100) _biPonteMemo.clear(); _biPonteMemo.set(q, r); }
  return _biPonteMemo.get(q);
}
function _biPonteCalc(q) {
  if (typeof TL === 'undefined' || !TL || typeof SIM_TR === 'undefined' || !Object.keys(SIM_TR).length) return [];
  if (!_biRev) { _biRev = new Map(); for (const [t, m] of [['s', SIM_TR], ['m', MIT_TR]]) for (const [k, ids] of Object.entries(m)) for (const id of ids) { const a = _biRev.get(id); a ? a.push(t + k) : _biRev.set(id, [t + k]); } }
  const g = [jQ, jMaxCit, jListaCit.n, jListaCit.mais]; let l = [];
  try { jQ = q; jMaxCit = 30; l = jListaCitFrase(); } finally { [jQ, jMaxCit, jListaCit.n, jListaCit.mais] = g; }
  const c = new Map(); l.forEach(([cit], i) => { for (const k of (cit.tl && _biRev.get(cit.tl.id)) || []) c.set(k, (c.get(k) || 0) + 1 / (1 + i / 10)); });
  /* o que é comum em todos os livros (mãe, água) pesa menos do que o que é próprio desta frase */
  const N = TL.trechos.length, tam = k => ((k[0] === 's' ? SIM_TR : MIT_TR)[k.slice(1)] || []).length;
  return [...c].map(([k, v]) => [k, v * Math.log(N / (1 + tam(k)))]).filter(x => x[1] >= 5).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
}

/* outro nome da mesma coisa: cobra = serpente (a lista de nomes iguais do motor de busca) */
const _outroNome = (w, nome) => { const g = _EQUIV.find(x => !x[2] && x[0].test(w)); return !!g && g[0].test(nome); };

/* o que a frase quer dizer: emoções, símbolos, mitos e temas, cada um com o seu peso */
function entendeBusca(q) {
  const n = nB(q).trim(), E = new Map(), S = new Map(), M = new Map(), T = new Map(), poe = (mp, k, v) => mp.set(k, Math.max(mp.get(k) || 0, v));
  const cc = _CONC_OBRA.find(x => x[0].test(n)), aS = new Set(), aM = new Set(), aR = [];
  if (cc) { if (cc[5]) aR.push([cc[5], cc[5]]); cc[1].forEach((k, i) => poe(S, k, i ? 2.5 : 5)); cc[2].forEach((k, i) => poe(M, k, i ? 3.5 : 5)); cc[3].forEach(k => poe(E, k, 1.5)); if (cc[4]) poe(T, cc[4], 2); return { E, S, M, T, viv: [], pal: [], conc: true, nome: cc[1][0], aS, aM, aR }; }
  /* o que está escrito na frase */
  const perda = palavrasDaPerda(q), ditas = _emoDoTexto(q); ditas.forEach((e, i) => poe(E, e, i ? 3 : 4));
  for (const [re, l] of _EMO_BUSCA) if (n.split(' ').some(w => re.test(w))) l.forEach((e, i) => poe(E, e, i ? 2 : 4));
  /* "saiu de casa", "em casa": a casa não é o assunto */
  const ws = n.replace(/\b(de|em) casa\b/g, '').split(' ').filter(w => w.length > 2 && !_BI_VAZIAS.has(w) && !_VAZIAS.has(w) && !PARE_TX.has(w));
  const haPerda = perda.size || n.split(' ').some(w => PERDA_ANTES.test(w)); /* "perdi minha mãe": o assunto é a perda */
  for (const [s] of SIMB_N) { const nome = nB(s[1]).trim(); const w = ws.find(w => w === nome || w === nome + 's' || w === s[0] || _outroNome(w, nome)); if (w) { poe(S, s[0], 3.5); if (!haPerda) aS.add(s[0]); } }
  let vida = 0; const sit = _PAL_VIDA.some(x => x[7] && x[0].test(n)); /* a situação inteira diz mais do que cada palavra dela */
  for (const [re, ss, ms, es, t, rT, rD, fr] of _PAL_VIDA) if ((fr ? re.test(n) : !sit && ws.some(w => re.test(w))) && ++vida) {
    ss.forEach((k, i) => poe(S, k, i ? 2.4 : 3.5)); ms.forEach(k => poe(M, k, 2.6)); es.forEach((k, i) => poe(E, k, i ? 1.8 : 2.6)); if (t) poe(T, t, 2);
    ss.forEach(k => aS.add(k)); ms.forEach(k => aM.add(k)); if (rT) aR.push([rT, rD, fr]); }
  /* "minha mãe me controla": não interessam as Madonas, que têm mãe e são de ternura */
  if (sit) { for (const k of ['mae', 'crianca']) S.delete(k), aS.delete(k); }
  /* a vivência: a primeira inteira, as outras com metade do peso */
  const viv = vivenciasProximas(/ (dizer|digo) nao /.test(' ' + n + ' ') ? 'o peso de ser sempre o bonzinho' : q);
  viv.forEach((r, j) => { const f = (j ? .5 : 1) * (vida ? r.s >= 1.3 ? .9 : .6 : 1) * Math.min(1, r.s + .2);
    r.v.emo.forEach((e, i) => poe(E, e, (i ? 2.2 : 3) * f)); r.v.simb.forEach((k, i) => poe(S, k, (i ? 1.8 : 2.6) * f));
    (r.v.mitos || []).forEach((k, i) => poe(M, k, (i ? 2.2 : 3) * f)); r.v.temas.forEach((k, i) => poe(T, k, (i ? .7 : 1.2) * f)); });
  if (!viv.length) expandeBusca(q).temas.slice(0, 4).forEach(k => poe(T, k, 1));
  _biPonte(q).forEach((k, i) => poe(k[0] === 's' ? S : M, k.slice(1), i ? .9 : 1.3));
  return { E, S, M, T, viv, pal: sit ? [] : ws.filter(w => w.length > 3 && !perda.has(w)), conc: false, aS, aM, aR };
}

/* quando a busca por sentido entra: conceito, frase, ou palavras que nenhuma obra tem */
const _biFrase = q => { const n = nB(q).trim(), ws = n.split(' '); return ws.length > 3 || (ws.length > 1 && ws.some(w => /^(meu|minha|meus|minhas|nao|perdi|acabou|terminou|quem|estou|tenho|sou|nunca|me|sem|demais)$/.test(w))); };
const _filtraAmpMotor = filtraAmp; let _biMemo = null;
filtraAmp = function () {
  window._ampSmart = null; const q = String(ampQ || '').trim();
  if (q.length < 3 || typeof SIMB_N === 'undefined') return _filtraAmpMotor();
  const conc = _CONC_OBRA.some(x => x[0].test(nB(q).trim())); let ant = null;
  if (!conc) {
    /* título, artista ou expressão que está nas obras: a busca de sempre */
    const nq = nB(q), dita = nq.trim().split(' ').length > 1 && AMP.some(o => (o._bn || (o._bn = nB(o.busca || ''))).includes(nq));
    /* sentimento + assunto ("medo de envelhecer", "medo do escuro"): vale o sentido, não cada palavra solta */
    const pq = nq.trim().split(' '), sit = _PAL_VIDA.some(x => x[7] && x[0].test(nq.trim())), sentAss = sit || pq.length > 1 && pq.some(w => _EMO_BUSCA.some(x => x[0].test(w))) && pq.some(w => _PAL_VIDA.some(x => x[5] && x[0].test(w)));
    if (dita || (!sentAss && !_biFrase(q))) {
      ant = _filtraAmpMotor(); if (dita) return ant;
      /* poucas obras com a palavra ("burnout", "abandono"): elas vêm primeiro e, depois, as que têm o sentido dela */
      const I = window._ampInfo, lit = I ? I.lit + I.emo : ant.length;
      /* duas ou três palavras e quase nenhuma obra com todas ("voz interior"): vale o sentido, não uma palavra solta */
      const solta = I && I.todas != null && I.todas < 5;
      if (!solta && lit >= 12 || (!solta && I && !I.emo && !vivenciasProximas(q, 1).length && !_PAL_VIDA.some(x => x[0].test(nB(q).trim())) && ant.length)) return ant;
      const nA = solta ? I.todas : lit; ant = ant.slice(0, nA); ant.lit = nA;
      /* dinheiro, preguiça…: a palavra solta na descrição não basta para vir na frente; quem ordena é o assunto */
      if (_PAL_VIDA.some(x => x[5] && x[0].test(nq.trim()))) ant = [];
    }
  }
  const ch = [q, ampArt, ampTema, ampMov, ampEmo, VIV.length, OBRA_SIM.size, EMO_OBRAS ? 1 : 0, _pcIdx, AMP.length].join('|');
  if (_biMemo?.ch !== ch) {
    const g = ampQ; let base; try { ampQ = ''; base = _filtraAmpMotor(); } finally { ampQ = g; }
    const x = entendeBusca(q), contra = emocoesContrarias([...x.E].filter(y => y[1] >= 2).map(y => y[0])), N = AMP.length;
    /* símbolo raro no acervo diz mais do que símbolo comum (relógio vale mais do que céu) */
    const raro = (mp, k) => { const n = ((mp === 's' ? SIM_OB : MIT_OB)[k] || []).length; return n ? Math.min(1.25, Math.max(.45, Math.log(N / n) / 4.2)) : 0; };
    let r = base.map(([o, i], ordem) => {
      const e = emoDaObra(o, i), s = OBRA_SIM.get(o.q) || [], m = OBRA_MIT.get(o.q) || [], crit = [];
      let vE = 0, vS = 0, vM = 0, vT = 0, vP = 0;
      e.forEach((k, j) => { vE += (x.E.get(k) || 0) * (j ? .6 : 1); }); if (vE) crit.push('emoções');
      const ss = s.filter(k => x.S.has(k)).map(k => x.S.get(k) * raro('s', k)).sort((a, b) => b - a); vS = ss.reduce((t, v, j) => t + v / (j + 1), 0); if (vS) crit.push('símbolos');
      const mm = m.filter(k => x.M.has(k)).map(k => x.M.get(k)).sort((a, b) => b - a); vM = mm.reduce((t, v, j) => t + v / (j + 1), 0); if (vM) crit.push('mito');
      (o.temas || []).forEach(k => { vT += x.T.get(k) || 0; }); if (vT) crit.push('temas');
      if (x.pal.length) { const t = o._tn || (o._tn = nB(o.t + ' ' + (o.en || ''))), b = o._bn || (o._bn = nB(o.busca || '')); for (const w of x.pal) vP += _temW(t, w) ? 2 : _temW(b, w) ? 1.4 : 0; if (vP) crit.push('palavras'); }
      let v = vE + vS + vM + Math.min(vT, 2.4) + Math.min(vP, 4);
      /* o assunto da frase (envelhecer, em "medo de envelhecer"; a cobra, em "sonhei com uma cobra"):
         a obra que só tem o sentimento, sem o assunto, vale metade */
      let vA = 0; if (x.aR.length) { const t = o._tn || (o._tn = nB(o.t + ' ' + (o.en || ''))), b = o._bn || (o._bn = nB(o.busca || '')); for (const [rT, rD, fr] of x.aR) vA = Math.max(vA, rT.test(t) ? (fr ? 5 : 4) + (rD.test(b) ? .5 : 0) : rD.test(b) ? (fr ? 3 : 1.6) : 0); }
      if (vA) { v += vA; crit.push('assunto'); }
      if (x.conc && x.nome && _temW(o._tn || (o._tn = nB(o.t + ' ' + (o.en || ''))), x.nome)) v += 1.5; /* o símbolo principal está no título */
      if (!x.conc && (x.aS.size || x.aM.size || x.aR.length) && !vA && !s.some(k => x.aS.has(k)) && !m.some(k => x.aM.has(k))) v *= .5;
      if (e.some(k => contra.has(k)) && !x.conc) v -= 2.5;
      return { x: [o, i], v, ordem, a: vA, crit, ok: x.conc ? vS || vM || vA : vA || crit.length > 1 && (vE || vS || vM || vA) };
    }).filter(y => y.ok && y.v > 1.5).sort((a, b) => b.v - a.v || a.ordem - b.ordem);
    const topo = r[0]?.v || 0; if (!x.conc) r = r.filter(y => y.v >= topo * .42 || (y.a && !/\s/.test(q.trim()))); r = r.slice(0, 180);
    _biMemo = { ch, r, x, base: conc ? base : null };
  }
  /* "renascimento": primeiro o renascer; depois as obras do período, que têm a palavra na descrição */
  if (conc && nB(q).trim() === 'renascimento') { const g = _biMemo.r; _biMemo.per ??= _biMemo.base.filter(([o, i]) => _temW(o._bn || (o._bn = nB(o.busca || '')), 'renascimento') && !g.some(z => z.x[1] === i)); }
  const { r, x } = _biMemo; if (!r.length) return _filtraAmpMotor();
  const antes = (ant || []).filter(y => !r.some(z => z.x[1] === y[1]));
  CRUZ_AMP = new Map(r.map(y => [y.x[1], { n: y.crit.length, s: y.v, crit: y.crit }]));
  window._ampInfo = null; window._ampSmart = { q: ampQ, x, n: r.length + antes.length + (_biMemo.per?.length || 0) };
  if (ant && ant.length) { const ja = new Set(ant.map(y => y[1])); return [...ant, ...r.map(y => y.x).filter(y => !ja.has(y[1]))]; }
  return [...r.map(y => y.x), ...(_biMemo.per || [])];
};

/* a tela diz como a frase foi entendida */
const _vistaAmpInt = vistaAmp;
vistaAmp = function () {
  let h = _vistaAmpInt(); const I = window._ampSmart; if (!I || I.q !== ampQ) return h;
  const tops = (mp, n, f) => [...mp].filter(y => y[1] >= 1).sort((a, b) => b[1] - a[1]).slice(0, n).map(y => f(y[0])).filter(Boolean);
  const em = tops(I.x.E, 3, k => k.toLowerCase()), sm = [...tops(I.x.M, 2, k => MIT_OB[k]?.length ? pcNomeMS(['m', k]) : ''), ...tops(I.x.S, 3, k => SIM_OB[k]?.length ? pcNomeMS(['s', k]).toLowerCase() : '')];
  const txt = [I.x.viv[0] && `“${I.x.viv[0].v.n}”`, em.length && `emoções: ${em.join(', ')}`, sm.length && `mitos e símbolos: ${sm.join(', ')}`].filter(Boolean).map(esc).join(' · ');
  return h.replace(/<p class="mut peq accont"[^>]*>[\s\S]*?<\/p>/, () => `<p class="mut peq accont" title="Em ordem: da obra que mais combina com o sentido da busca para a que menos combina."><b>${I.n.toLocaleString('pt-BR')} ${I.n === 1 ? 'obra' : 'obras'} pelo sentido de “${esc(ampQ.trim())}”</b>${txt ? ` · entendi: ${txt}` : ''}</p>`);
};
const _vistaAmpDica = vistaAmp;
vistaAmp = () => _vistaAmpDica().replace('uma palavra basta (mãe, mar, espelho, Prado…)', 'uma palavra (mar, espelho, Prado) ou uma frase (perdi alguém que amo)');
