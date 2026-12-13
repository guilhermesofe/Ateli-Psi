/* Ateliê Psi · banco Jung: obras, conceitos, emoções e sentidos.
   Os resumos e definições são paráfrases próprias para orientar a criação (não citações).
   Jung morreu em 1961: os textos dele seguem protegidos por direitos autorais no Brasil
   até 2032. Para citar uma frase literal, confira a edição (Obras Completas, Ed. Vozes). */

/* [volume, título, ano original (aprox.), temas, resumo, conceitos-chave] */
window.JUNG_OBRAS = [
  ['OC 1', 'Estudos psiquiátricos', '1902–1905', 'inconsciente complexo', 'Primeiros trabalhos clínicos, incluindo a tese sobre fenômenos ditos ocultos: a psique produz personalidades parciais que falam por si.', 'personalidades parciais, dissociação, sonambulismo'],
  ['OC 2', 'Estudos experimentais', '1904–1910', 'complexo inconsciente', 'O teste de associação de palavras: hesitações e reações do corpo revelam núcleos emocionais escondidos, os complexos.', 'associação de palavras, complexo de tonalidade afetiva'],
  ['OC 3', 'Psicogênese das doenças mentais', '1907–1958', 'complexo inconsciente angustia', 'A psicose lida como expressão de conteúdos psíquicos com sentido, e não só como degeneração cerebral.', 'demência precoce, complexo autônomo, sentido do sintoma'],
  ['OC 4', 'Freud e a psicanálise', '1906–1930', 'inconsciente desejo sonho', 'O diálogo e a ruptura com Freud: concordâncias sobre o inconsciente e a divergência sobre a libido como energia psíquica geral.', 'libido como energia, crítica ao reducionismo sexual'],
  ['OC 5', 'Símbolos da transformação', '1912/1952', 'transformacao mae heroi arquetipo morte', 'Análise das fantasias de uma jovem à luz dos mitos: a libido regride à mãe e renasce pelo sacrifício do herói. Marco da ruptura com Freud.', 'herói, mãe terrível, renascimento, sacrifício'],
  ['OC 6', 'Tipos psicológicos', '1921', 'persona autoconhecimento conflito', 'Introversão e extroversão, e as quatro funções (pensamento, sentimento, sensação, intuição): modos diferentes de perceber e julgar o mundo.', 'introversão, extroversão, funções, função inferior'],
  ['OC 7/1', 'Psicologia do inconsciente', '1917/1943', 'inconsciente sombra conflito', 'Apresentação acessível da teoria: inconsciente pessoal e coletivo, os opostos e o caminho do tratamento.', 'inconsciente coletivo, enantiodromia, opostos'],
  ['OC 7/2', 'O eu e o inconsciente', '1928', 'persona anima self individuacao', 'Como o eu se relaciona com o inconsciente: a dissolução da persona, o encontro com anima/animus e a figura da personalidade-mana, até o si-mesmo.', 'persona, anima, animus, personalidade-mana, si-mesmo'],
  ['OC 8/1', 'A energia psíquica', '1928', 'inercia transformacao desejo', 'A psique como sistema de energia: progressão, regressão, canalização da libido em símbolos.', 'libido, progressão, regressão, símbolo como transformador'],
  ['OC 8/2', 'A natureza da psique', '1916–1954', 'inconsciente sonho instinto alma', 'Ensaios centrais: a função transcendente, os sonhos, instinto e arquétipo, as etapas da vida.', 'função transcendente, compensação, arquétipo e instinto'],
  ['OC 8/3', 'Sincronicidade', '1952', 'alma arquetipo tempo', 'Coincidências significativas sem ligação causal: quando um acontecimento externo espelha um estado interno.', 'sincronicidade, unus mundus, significado'],
  ['OC 9/1', 'Os arquétipos e o inconsciente coletivo', '1934–1955', 'arquetipo mae crianca anima self', 'Os grandes arquétipos: mãe, criança, renascimento, trickster, espírito, a anima, a individuação e as mandalas.', 'arquétipo da mãe, criança divina, trickster, mandala'],
  ['OC 9/2', 'Aion', '1951', 'self sombra arquetipo', 'O si-mesmo e sua simbologia ao longo da história cristã; a sombra, o peixe, a totalidade.', 'si-mesmo, sombra, símbolo do peixe, quaternidade'],
  ['OC 10/1', 'Presente e futuro', '1957', 'liberdade persona hipocrisia', 'O indivíduo diante da massa: a única defesa contra o coletivismo é a consciência de si.', 'indivíduo e massa, responsabilidade'],
  ['OC 10/2', 'Aspectos do drama contemporâneo', '1936–1946', 'sombra raiva conflito', 'Ensaios sobre a Europa das guerras: a sombra coletiva e a possessão de povos inteiros.', 'sombra coletiva, possessão, Wotan'],
  ['OC 10/3', 'Civilização em transição', '1918–1959', 'tempo conflito alma', 'O homem moderno, o arcaico em nós, a relação entre culturas e o mal-estar contemporâneo.', 'homem arcaico, homem moderno, consciência'],
  ['OC 10/4', 'Um mito moderno sobre coisas vistas no céu', '1958', 'arquetipo self sonho', 'Os relatos de discos voadores lidos como mandalas projetadas no céu: um símbolo de totalidade numa época dividida.', 'projeção coletiva, mandala, mito moderno'],
  ['OC 11/1', 'Psicologia e religião', '1938', 'alma self', 'A experiência religiosa como fato psíquico: o numinoso e os símbolos de totalidade nos sonhos.', 'numinoso, função religiosa da psique'],
  ['OC 11/2', 'Interpretação psicológica do dogma da Trindade', '1942', 'self conflito', 'Da trindade à quaternidade: o quarto elemento que falta (a sombra, o corpo, o feminino).', 'trindade, quaternidade, quarto elemento'],
  ['OC 11/3', 'O símbolo da transformação na missa', '1942', 'transformacao alma morte', 'O rito como símbolo do sacrifício e da transformação interior.', 'sacrifício, transformação, rito'],
  ['OC 11/4', 'Resposta a Jó', '1952', 'sombra culpa alma conflito', 'Uma leitura apaixonada do livro de Jó: o lado sombrio da imagem de Deus e a necessidade de consciência.', 'imagem de Deus, sombra divina, consciência moral'],
  ['OC 11/5', 'Psicologia e religião oriental', '1936–1954', 'self alma autoconhecimento', 'Comentários sobre ioga, zen, o Livro Tibetano dos Mortos e o I Ching: o caminho interior no Oriente.', 'Oriente, meditação, I Ching'],
  ['OC 12', 'Psicologia e alquimia', '1944', 'transformacao sonho self', 'Uma série de sonhos de um paciente comparada aos símbolos da alquimia: a obra alquímica como projeção do processo de individuação.', 'opus alquímico, nigredo, mandalas nos sonhos'],
  ['OC 13', 'Estudos alquímicos', '1929–1945', 'transformacao arvore inconsciente', 'Ensaios sobre o Segredo da Flor de Ouro, Paracelso, o espírito Mercúrio e a árvore filosófica.', 'Mercúrio, árvore filosófica, flor de ouro'],
  ['OC 14', 'Mysterium Coniunctionis', '1955–1956', 'conflito amor self transformacao', 'A obra-prima tardia: a união dos opostos (sol e lua, rei e rainha) como meta da transformação psíquica.', 'coniunctio, sol e lua, união dos opostos'],
  ['OC 15', 'O espírito na arte e na ciência', '1922–1950', 'criatividade arquetipo', 'Sobre Paracelso, Freud, Picasso, Joyce e a relação entre psicologia e obra de arte: o artista como porta-voz do inconsciente coletivo.', 'obra psicológica e visionária, criatividade'],
  ['OC 16/1', 'A prática da psicoterapia', '1935–1951', 'cura amor', 'Princípios do tratamento: a terapia como encontro de duas pessoas inteiras.', 'relação terapêutica, encontro'],
  ['OC 16/2', 'Ab-reação, análise dos sonhos e transferência', '1946', 'cura amor sonho', 'A transferência lida com as imagens do Rosarium Philosophorum: o que se passa entre terapeuta e paciente.', 'transferência, Rosarium, vaso'],
  ['OC 17', 'O desenvolvimento da personalidade', '1910–1945', 'crianca mae individuacao', 'Educação, conflitos da infância, casamento como relação psicológica e a vocação de tornar-se personalidade.', 'personalidade, vocação, casamento'],
  ['OC 18/1', 'A vida simbólica', '1935–1961', 'arquetipo sonho alma', 'Conferências e escritos diversos, incluindo as Conferências de Tavistock e "Símbolos e interpretação dos sonhos".', 'Tavistock, símbolo, interpretação'],
  ['OC 18/2', 'A vida simbólica (vol. 2)', '1901–1961', 'alma tempo', 'Textos menores, prefácios e cartas públicas sobre religião, sociedade e psicologia.', 'escritos diversos'],
  ['—', 'O Livro Vermelho (Liber Novus)', '1914–1930', 'sonho self alma transformacao criatividade', 'O registro pintado e caligrafado do confronto de Jung com o inconsciente: visões, diálogos e mandalas que fundam toda a obra posterior.', 'imaginação ativa, mandalas, Filêmon, alma'],
  ['—', 'Memórias, sonhos, reflexões', '1962', 'autoconhecimento tempo morte alma', 'Autobiografia organizada com Aniela Jaffé: a vida interior como verdadeira biografia.', 'mito pessoal, torre de Bollingen'],
  ['—', 'O homem e seus símbolos', '1964', 'arquetipo sonho', 'Obra de divulgação, com colaboradores: símbolos nos sonhos, mitos e arte. Boa porta de entrada.', 'símbolo, sonho, mito'],
  ['—', 'Seminários sobre análise de sonhos', '1928–1930', 'sonho cura', 'A análise passo a passo dos sonhos de um paciente em seminário.', 'série de sonhos'],
  ['—', 'Seminários sobre o Zaratustra de Nietzsche', '1934–1939', 'sombra self', 'Leitura psicológica de Assim falou Zaratustra: inflação, sombra e o drama de Nietzsche.', 'inflação, sombra'],
  ['—', 'Seminários sobre visões', '1930–1934', 'sonho anima transformacao', 'As visões de uma paciente acompanhadas por imagens: a anima e o processo de transformação.', 'visões, imaginação ativa'],
  ['—', 'A psicologia da ioga Kundalini', '1932', 'alma transformacao instinto', 'Os chakras como etapas simbólicas do desenvolvimento da consciência.', 'chakras, kundalini'],
  ['—', 'Sonhos infantis (seminários)', '1936–1941', 'crianca sonho', 'Sonhos de crianças e o que antecipam da vida.', 'sonho infantil, destino'],
  ['—', 'Cartas', '1906–1961', 'alma amor tempo', 'Correspondência com pacientes, colegas, teólogos e cientistas (Freud, Pauli, White, entre outros).', 'cartas, Pauli, Freud'],
  ['—', 'O livro negro (diários)', '1913–1932', 'sonho autoconhecimento', 'Os cadernos de onde nasceu o Livro Vermelho.', 'diário, fantasias']
];

/* [conceito, temas, paráfrase, onde ler, pergunta para post, imagem (EN)] */
window.JUNG_CONCEITOS = [
  ['Inconsciente pessoal', 'inconsciente', 'Tudo o que foi esquecido, reprimido ou percebido sem atenção, e que continua agindo em nós.', 'OC 7/1, 8/2', 'O que em você age sem pedir licença?', 'objects half-submerged in dark water'],
  ['Inconsciente coletivo', 'inconsciente arquetipo', 'Camada da psique comum a toda a humanidade, herdada, de onde surgem as imagens arquetípicas.', 'OC 9/1', 'Que imagem antiga ainda mora em você?', 'ancient ruins beneath a calm sea'],
  ['Arquétipo', 'arquetipo', 'Forma universal e vazia que organiza a experiência humana; só a conhecemos pelas imagens que produz.', 'OC 9/1, 8/2', 'Que história antiga você está vivendo de novo?', 'a mythic figure carved in stone'],
  ['Complexo', 'complexo', 'Núcleo de lembranças e emoções com vida própria; quando é tocado, reagimos antes de pensar.', 'OC 2, 8/2', 'Qual é o assunto que sempre tira você do eixo?', 'a knot of red thread'],
  ['Persona', 'persona', 'A máscara social: necessária para conviver, perigosa quando confundida com quem somos.', 'OC 7/2', 'Quem você é quando ninguém espera nada de você?', 'a porcelain mask held in a hand'],
  ['Sombra', 'sombra', 'Aquilo que não aceitamos em nós e costumamos ver nos outros. Também guarda força e vida não vividas.', 'OC 9/2, 7/1', 'O que irrita você no outro e também mora em você?', 'a long shadow on a wall'],
  ['Anima', 'anima', 'A imagem interior do feminino na psique do homem: medeia a relação com o inconsciente e com a alma.', 'OC 7/2, 9/1', 'Que voz interior inspira você?', 'a veiled woman in moonlight'],
  ['Animus', 'anima', 'A imagem interior do masculino na psique da mulher: opinião, palavra e direção.', 'OC 7/2, 9/2', 'De quem é a voz que julga dentro de você?', 'a knight in shadow'],
  ['Si-mesmo (Self)', 'self', 'O centro e a totalidade da psique, maior que o eu; o que buscamos ao nos tornar inteiros.', 'OC 9/2, 7/2', 'O que em você é maior do que o seu eu?', 'a golden circle with a quaternity'],
  ['Eu (ego)', 'autoconhecimento narcisismo', 'O centro da consciência: necessário, mas apenas uma parte da psique.', 'OC 9/2', 'Quanto de você o seu eu conhece?', 'a small lamp in a vast hall'],
  ['Individuação', 'individuacao', 'O processo de tornar-se quem se é: integrar sombra, persona e opostos, rumo à totalidade.', 'OC 7/2, 9/1, 12', 'Qual é o próximo passo do seu caminho?', 'a path winding toward a mountain'],
  ['Função transcendente', 'conflito transformacao', 'O que nasce quando sustentamos uma tensão entre opostos sem escolher um lado cedo demais: um terceiro caminho.', 'OC 8/2', 'E se a resposta não for nem um nem outro?', 'a bridge between two cliffs'],
  ['Enantiodromia', 'conflito transformacao', 'Tudo o que é levado ao extremo tende a se converter no seu oposto.', 'OC 6, 7/1', 'O que você exagerou até virar o contrário?', 'a pendulum at the edge of its swing'],
  ['Compensação', 'sonho inconsciente', 'Os sonhos e sintomas equilibram o que a consciência deixou de lado.', 'OC 8/2', 'O que seu sonho está tentando equilibrar?', 'a scale in balance at night'],
  ['Projeção', 'narcisismo sombra', 'Ver fora o que é nosso: no outro amado ou odiado, reconhecemos partes de nós.', 'OC 9/2', 'O que você vê nos outros que pode ser seu?', 'a figure facing its reflection'],
  ['Inflação', 'narcisismo', 'Quando o eu se identifica com algo maior (um arquétipo, um papel) e perde a medida humana.', 'OC 7/2', 'Quando você se sentiu maior do que cabe?', 'Icarus near the sun'],
  ['Libido (energia psíquica)', 'desejo inercia', 'Para Jung, toda energia psíquica, não só sexual: ela flui, se represa e se transforma em símbolos.', 'OC 8/1, 5', 'Para onde está indo a sua energia?', 'a river flowing into a waterfall'],
  ['Regressão e progressão', 'inercia transformacao', 'A energia ora avança para a vida, ora volta para dentro: a volta pode ser necessária para renascer.', 'OC 8/1', 'Este recuo é uma queda ou uma preparação?', 'a seed underground'],
  ['Símbolo', 'arquetipo criatividade', 'A melhor expressão possível de algo ainda desconhecido; diferente de um sinal, ele aponta para além.', 'OC 6, 5', 'Que imagem diz o que você não consegue dizer?', 'a key resting on an open book'],
  ['Imaginação ativa', 'criatividade sonho', 'Dialogar com imagens interiores, desenhando, escrevendo ou imaginando, deixando que respondam.', 'Livro Vermelho, OC 8/2', 'Se a sua tristeza falasse, o que diria?', 'a painter talking to a figure in the canvas'],
  ['Sincronicidade', 'alma tempo', 'Coincidência significativa: um acontecimento de fora que ecoa um estado de dentro, sem causa aparente.', 'OC 8/3', 'Que coincidência pareceu uma mensagem?', 'a golden scarab at a window'],
  ['Numinoso', 'alma', 'A experiência do sagrado que fascina e assusta; marca as viradas da vida interior.', 'OC 11/1', 'O que já deixou você sem palavras?', 'a beam of light in a dark chapel'],
  ['Mandala', 'self', 'Círculo ordenado em torno de um centro: imagem espontânea de totalidade, que surge em tempos de desordem.', 'OC 9/1, 12', 'O que é o centro da sua vida hoje?', 'a hand-painted Jungian mandala'],
  ['Quaternidade', 'self', 'O quatro como símbolo de inteireza: quatro funções, quatro elementos, quatro direções.', 'OC 11/2, 9/2', 'Que parte de você ficou de fora?', 'four rivers meeting in a garden'],
  ['Coniunctio (união dos opostos)', 'amor conflito self', 'A união de sol e lua, masculino e feminino, consciente e inconsciente: a meta da obra interior.', 'OC 14, 16/2', 'Que opostos pedem para se encontrar em você?', 'sun and moon embracing'],
  ['Nigredo', 'morte solidao transformacao', 'A fase negra da alquimia: desagregação, luto, depressão, o começo de toda transformação.', 'OC 12, 14', 'E se este escuro for o início?', 'a black alchemical vessel'],
  ['Albedo', 'verdade cura', 'A fase branca: lavagem, clareza, a primeira luz depois da noite.', 'OC 12', 'O que clareou depois da tempestade?', 'white dove over dark water'],
  ['Rubedo', 'amor transformacao', 'A fase vermelha: vida reencarnada, sentimento, a união que se torna vivida.', 'OC 12, 14', 'O que em você voltou a ter cor?', 'a red rose blooming from ashes'],
  ['Mãe arquetípica', 'mae', 'Imagem que nutre e devora, protege e prende; vive em nós além da mãe real.', 'OC 9/1, 5', 'Como você cuida de si: com ternura ou com controle?', 'a vast mother figure made of earth'],
  ['Pai arquetípico', 'mae', 'A imagem da lei, do espírito e da direção, que pode orientar ou oprimir.', 'OC 4, 17', 'Que regras interiores você herdou?', 'an old king on a throne'],
  ['Criança divina', 'crianca', 'Símbolo do novo, do futuro e da totalidade nascente: frágil e invencível ao mesmo tempo.', 'OC 9/1', 'O que em você está para nascer?', 'a glowing child in a cave'],
  ['Puer aeternus', 'crianca liberdade', 'O eterno jovem: criativo e livre, mas que resiste a se comprometer com a vida concreta.', 'OC 5, 9/1', 'O que você evita escolher para não se prender?', 'a boy flying above the city'],
  ['Senex', 'tempo', 'O velho: sabedoria, limite e estrutura, ou rigidez e amargura.', 'OC 9/1', 'Que sabedoria a idade trouxe a você?', 'an old man holding an hourglass'],
  ['Velho sábio', 'arquetipo verdade', 'Figura de espírito e conselho que aparece quando o eu não sabe mais o caminho.', 'OC 9/1', 'Que conselho você daria a si mesmo há dez anos?', 'an old sage with a lantern'],
  ['Herói', 'arquetipo individuacao', 'O eu que parte, enfrenta o monstro e volta transformado; precisa, um dia, ser sacrificado.', 'OC 5', 'Qual monstro você enfrentou este ano?', 'a hero facing a dragon'],
  ['Trickster', 'arquetipo persona', 'O trapaceiro que bagunça a ordem e revela o que estava rígido demais.', 'OC 9/1', 'O que o caos veio ensinar?', 'a jester in a ruined palace'],
  ['Renascimento', 'morte transformacao', 'Morrer simbolicamente para uma forma de vida e nascer para outra.', 'OC 9/1, 5', 'O que precisa morrer para você renascer?', 'a phoenix rising'],
  ['Tipos psicológicos', 'autoconhecimento', 'Introversão e extroversão, e as funções pensamento, sentimento, sensação e intuição.', 'OC 6', 'Você recarrega para dentro ou para fora?', 'a figure looking inward and another outward'],
  ['Função inferior', 'sombra conflito', 'A função menos desenvolvida: desajeitada, emotiva, porta de entrada do inconsciente.', 'OC 6', 'Em que você se sente sempre principiante?', 'a clumsy hand learning to paint'],
  ['Introversão', 'autoconhecimento solidao', 'A energia voltada para o mundo interior: pensar antes, recolher-se para recarregar.', 'OC 6', 'Silêncio é falta ou é morada?', 'a quiet room with one window'],
  ['Extroversão', 'amor', 'A energia voltada para o mundo de fora: pessoas, ação, ambiente.', 'OC 6', 'Quem você é no meio das pessoas?', 'a lively crowd in warm light'],
  ['Metanoia', 'transformacao tempo', 'A virada da meia-idade: o que serviu à primeira metade da vida já não serve à segunda.', 'OC 8/2', 'O que a segunda metade da vida pede de você?', 'a road turning at sunset'],
  ['Etapas da vida', 'tempo morte', 'A manhã da vida busca o mundo; a tarde busca o sentido. Envelhecer tem tarefa própria.', 'OC 8/2', 'Qual é a tarefa da sua idade?', 'the sun at noon over a valley'],
  ['Possessão', 'complexo raiva', 'Quando um complexo ou arquétipo toma o lugar do eu: "não era eu falando".', 'OC 9/1, 10/2', 'Quando você "não era você"?', 'a puppet with red strings'],
  ['Participation mystique', 'amor complexo', 'Identificação inconsciente com pessoas ou coisas: não sabemos onde termina o eu e começa o outro.', 'OC 6', 'Onde termina você e começa o outro?', 'two figures sharing one shadow'],
  ['Transferência', 'cura amor', 'O que o paciente projeta no terapeuta (e vice-versa): material vivo do tratamento.', 'OC 16/2', 'Quem a outra pessoa lembra para você?', 'two figures in an alchemical vessel'],
  ['Ferido curador', 'cura', 'Só cura quem conhece a própria ferida; a dor vira capacidade de cuidar.', 'OC 16/1', 'Que ferida sua hoje sabe cuidar?', 'a centaur tending a wound'],
  ['Vocação', 'individuacao', 'O chamado para ser quem se é, que exige coragem de se diferenciar da massa.', 'OC 17', 'O que chama você, mesmo em silêncio?', 'a figure answering a distant bell'],
  ['Massa e indivíduo', 'liberdade hipocrisia', 'Na massa a responsabilidade se dilui; a consciência individual é a única defesa.', 'OC 10/1', 'Você pensa isso ou repete isso?', 'a single lit figure in a grey crowd'],
  ['Sombra coletiva', 'sombra raiva', 'O mal que um grupo não admite em si e atribui a um inimigo.', 'OC 10/2', 'Que inimigo comum nos poupa de olhar para nós?', 'a shadow over a whole city'],
  ['Imagem de Deus', 'alma', 'A imagem do divino na psique, que se confunde com o si-mesmo.', 'OC 11/1, 11/4', 'Qual é a sua imagem do sagrado?', 'a radiant circle in the sky'],
  ['Personalidade-mana', 'narcisismo', 'A tentação de se identificar com o saber, o poder ou o mago depois de vencer o inconsciente.', 'OC 7/2', 'Seu saber ainda sabe que não sabe?', 'a magician in a mirror'],
  ['Inferioridade e sentimento', 'culpa', 'A dificuldade de valorar o que se sente quando o sentimento é a função inferior.', 'OC 6', 'Que valor você dá ao que sente?', 'a fragile flower on stone'],
  ['Opostos', 'conflito', 'A psique vive de polaridades: consciência e inconsciente, luz e sombra, razão e afeto.', 'OC 7/1, 14', 'Que contradição você precisa sustentar?', 'black and white chessboard'],
  ['Totalidade', 'self', 'Não perfeição, mas inteireza: incluir também o que é imperfeito.', 'OC 9/2', 'Inteiro é melhor do que perfeito?', 'a repaired bowl with golden seams'],
  ['Sonho como mensagem', 'sonho', 'O sonho é uma autorrepresentação espontânea da situação psíquica, não um disfarce.', 'OC 8/2, 16/2', 'Que sonho voltou a você esta semana?', 'a sleeping figure under stars'],
  ['Sonho prospectivo', 'sonho tempo', 'Sonhos que antecipam possibilidades e caminhos futuros.', 'OC 8/2', 'O que seu sonho mostra do que vem?', 'a door open to a moonlit sea'],
  ['Série de sonhos', 'sonho', 'Os sonhos ganham sentido quando lidos em sequência, como capítulos.', 'OC 12', 'Que tema seus sonhos repetem?', 'a row of glowing windows'],
  ['Amplificação', 'arquetipo', 'Ampliar uma imagem de sonho com mitos, contos e arte que falam da mesma coisa.', 'OC 12, 16/2', 'Que mito conta a sua história?', 'open books and paintings around a candle'],
  ['Morte simbólica', 'morte transformacao', 'O fim de uma identidade antiga: luto necessário para que algo novo viva.', 'OC 5, 9/1', 'Que versão sua já pode descansar?', 'a candle going out at dawn'],
  ['Mercúrio', 'transformacao', 'O espírito alquímico que muda de forma: une opostos, engana e transforma.', 'OC 13', 'O que em você muda de forma o tempo todo?', 'quicksilver drops shaped like a winged figure'],
  ['Árvore filosófica', 'individuacao', 'O crescimento psíquico como árvore: raízes na escuridão, copa na luz.', 'OC 13', 'De onde vêm suas raízes?', 'a tree with roots of gold'],
  ['Flor de ouro', 'self alma', 'Imagem chinesa do centro que se abre pela meditação; símbolo do si-mesmo.', 'OC 13', 'O que floresce quando você para?', 'a golden flower in darkness'],
  ['Unus mundus', 'alma self', 'O mundo uno onde matéria e psique se tocam.', 'OC 14, 8/3', 'Onde dentro e fora se encontram?', 'a sphere where sea and sky merge'],
  ['Vaso alquímico', 'cura transformacao', 'O recipiente que contém a transformação: a relação terapêutica, o setting, a paciência.', 'OC 12, 16/2', 'O que precisa de um lugar seguro para se transformar?', 'a glass alembic glowing'],
  ['Sacrifício', 'morte amor', 'Abrir mão de algo valioso para que a energia siga adiante.', 'OC 5, 11/3', 'Do que você precisa abrir mão?', 'hands releasing a bird'],
  ['Mito pessoal', 'autoconhecimento', 'A história que dá sentido à própria vida, descoberta e não inventada.', 'Memórias, sonhos, reflexões', 'Qual é o mito que você vive?', 'a figure writing in a lantern-lit tower'],
  ['Neurose como sentido', 'cura angustia', 'O sofrimento psíquico como tentativa da alma de encontrar um sentido ainda não vivido.', 'OC 11/1, 16/1', 'O que sua dor está pedindo?', 'a wounded tree sprouting'],
  ['Sentido', 'alma', 'Para Jung, o que torna a vida suportável não é a ausência de dor, mas a presença de sentido.', 'Memórias, OC 11', 'O que dá sentido ao seu dia?', 'a lamp in a vast night'],
  ['Relação conjugal como processo', 'amor', 'O casamento como relação psicológica: um contém o outro até que ambos amadureçam.', 'OC 17', 'O que a relação está ensinando a vocês dois?', 'two trees growing intertwined'],
  ['Família como psique', 'mae', 'Padrões e complexos atravessam gerações; o que não é elaborado é herdado.', 'OC 17, 4', 'Que herança emocional você escolhe não repetir?', 'a family tree with red threads']
];

/* [emoção, família, temas, sinônimos e expressões, sensação no corpo, cores, imagem (EN)] */
window.EMOCOES = [
  ['Alegria', 'alegria', 'criatividade amor', ['alegr', 'feliz', 'felicid', 'content', 'radiante', 'euforia', 'euforic', 'jubilo', 'animad', 'sorri', 'riso', 'rir', 'celebr', 'festa', 'leveza', 'leve'], 'peito leve, energia', ['#e8b84a', '#f2d27a', '#c94f2e'], 'sunlit meadow with dancing figures'],
  ['Gratidão', 'alegria', 'alma amor', ['gratid', 'grato', 'grata', 'agradec', 'reconhec', 'bencao', 'abencoad'], 'calor no peito', ['#d9b44a', '#e9dfcc', '#7a4b2a'], 'hands offering bread in warm light'],
  ['Esperança', 'alegria', 'alma transformacao', ['esperanc', 'esperanc', 'otimis', 'fe no', 'acreditar', 'amanhecer', 'horizonte', 'promessa', 'possibilidad'], 'respiração que se abre', ['#7fa6c2', '#e9dfcc', '#d9b44a'], 'dawn over a calm sea'],
  ['Encantamento', 'alegria', 'crianca criatividade', ['encant', 'maravilh', 'deslumbr', 'fascin', 'admira', 'espanto bom', 'magia', 'magic'], 'olhos abertos, arrepio', ['#5b74e0', '#d9b44a', '#e9dfcc'], 'a child looking at a starry sky'],
  ['Paz', 'alegria', 'cura alma self', ['paz', 'sereno', 'serenid', 'calma', 'acalm', 'tranquil', 'quietude', 'repouso', 'descans', 'aconcheg', 'conforto'], 'ombros soltos, respiração lenta', ['#7fa6c2', '#e9dfcc', '#2f5a3f'], 'a still lake at dusk'],
  ['Orgulho saudável', 'alegria', 'autoconhecimento', ['orgulho de', 'conquist', 'realiz', 'vitoria', 'consegui', 'capaz', 'dignidad'], 'postura erguida', ['#c9a440', '#6b2e3b'], 'a figure on a summit at sunrise'],
  ['Amor', 'amor', 'amor', ['amor', 'amar', 'ternura', 'carinho', 'afeto', 'paixao', 'apaixon', 'querer bem', 'adora'], 'calor, aproximação', ['#c94f2e', '#e9b4a0', '#d9b44a'], 'two hands almost touching'],
  ['Saudade', 'tristeza', 'tempo solidao amor', ['saudad', 'falta de', 'sinto falta', 'nostalg', 'lembranc', 'longe de', 'distancia'], 'aperto doce no peito', ['#7fa6c2', '#6b2e3b', '#e9dfcc'], 'an empty chair by a window with old letters'],
  ['Tristeza', 'tristeza', 'solidao', ['triste', 'tristez', 'chor', 'lagrim', 'abatid', 'desanim', 'pesar', 'melancol', 'cabisbaix', 'coracao partido', 'magoad'], 'peso, cansaço, olhos baixos', ['#1f3a5f', '#4a5a6a', '#e9dfcc'], 'a figure under grey rain'],
  ['Luto', 'tristeza', 'morte', ['luto', 'enlut', 'perda', 'perdi', 'falec', 'partiu', 'morreu', 'despedid', 'ausenc', 'vazio que'], 'oco no peito', ['#121114', '#4a4a52', '#e9dfcc'], 'a black veil over white lilies'],
  ['Solidão', 'tristeza', 'solidao', ['solid', 'sozinh', 'isolad', 'ninguem', 'excluid', 'abandon', 'desamp', 'invisivel', 'esquecid'], 'frio, distância', ['#1f3a5f', '#7fa6c2'], 'a lone lighthouse in fog'],
  ['Vazio', 'tristeza', 'solidao alma', ['vazio', 'oco', 'sem sentido', 'apatia', 'apatic', 'indiferen', 'nada importa', 'anestesi', 'entorpec'], 'dormência', ['#8a8780', '#121114'], 'an empty white room'],
  ['Desamparo', 'tristeza', 'crianca angustia', ['desamp', 'indefes', 'sem chao', 'sem rumo', 'perdido', 'perdida', 'naufrag'], 'chão sumindo', ['#1f3a5f', '#121114'], 'a small boat in a vast night sea'],
  ['Medo', 'medo', 'angustia', ['medo', 'temor', 'receio', 'assust', 'pavor', 'terror', 'apavor', 'arrepi', 'fobia'], 'coração acelerado, frio na barriga', ['#121114', '#4a3a5a', '#e0492f'], 'a dark forest with glowing eyes'],
  ['Ansiedade', 'medo', 'angustia', ['ansied', 'ansios', 'apreens', 'preocup', 'inquiet', 'nervos', 'agitac', 'tensao', 'aperto', 'mil pensamentos', 'cabeca nao para', 'insonia'], 'respiração curta, mente acelerada', ['#4a3a5a', '#c94f2e', '#e9dfcc'], 'a storm of birds in a narrow sky'],
  ['Pânico', 'medo', 'angustia', ['panico', 'desesper', 'falta de ar', 'sufoc', 'colapso', 'crise'], 'falta de ar, tontura', ['#e0492f', '#121114'], 'a figure screaming on a bridge under a red sky'],
  ['Insegurança', 'medo', 'culpa persona', ['insegur', 'duvid de mim', 'nao sou capaz', 'incapaz', 'impostor', 'inadequ', 'insuficien', 'comparac', 'comparar'], 'encolhimento', ['#8a8780', '#1f3a5f'], 'a small figure in a huge doorway'],
  ['Vergonha', 'medo', 'culpa persona', ['vergonh', 'envergonh', 'humilh', 'constrang', 'exposto', 'exposta', 'ridicul'], 'rosto quente, vontade de sumir', ['#b8452f', '#e9b4a0'], 'a figure hiding its face behind a curtain'],
  ['Culpa', 'medo', 'culpa', ['culpa', 'culpad', 'remors', 'arrepend', 'deveria ter', 'nao devia', 'pecad', 'peso na consciencia'], 'peso nos ombros', ['#6b2e3b', '#121114', '#d9b44a'], 'a penitent figure by a single candle'],
  ['Raiva', 'raiva', 'raiva', ['raiva', 'irrita', 'ira', 'furia', 'furios', 'brav', 'odio', 'odei', 'revolt', 'explod', 'perder a cabeca'], 'calor, mandíbula tensa', ['#e0492f', '#121114', '#d9b44a'], 'a volcano erupting at night'],
  ['Ressentimento', 'raiva', 'raiva complexo', ['ressent', 'rancor', 'magoa', 'mago', 'nao perdoo', 'guardar', 'vinganc'], 'nó no estômago', ['#6b2e3b', '#2e2a26'], 'a rusted chain around a heart'],
  ['Indignação', 'raiva', 'hipocrisia verdade', ['indign', 'injustic', 'absurdo', 'inaceitavel', 'revolt'], 'energia de luta', ['#e0492f', '#1f3a5f'], 'a raised torch in a dark square'],
  ['Inveja', 'raiva', 'sombra desejo', ['invej', 'cobic', 'queria ser', 'por que ele', 'por que ela'], 'amargor', ['#2f5a3f', '#6b2e3b'], 'a figure watching a lit window from the dark'],
  ['Ciúme', 'raiva', 'amor sombra', ['ciume', 'ciumes', 'possessiv', 'medo de perder', 'trai'], 'aperto e vigilância', ['#2f5a3f', '#e0492f'], 'a green-tinted mirror'],
  ['Nojo', 'raiva', 'instinto sombra', ['nojo', 'repulsa', 'asco', 'repugn', 'aversao'], 'recuo, estômago revirado', ['#5a6a2f', '#2e2a26'], 'rotting fruit in a still life'],
  ['Surpresa', 'surpresa', 'verdade', ['surpres', 'espant', 'inesperad', 'susto', 'choque', 'de repente', 'nao esperava'], 'sobressalto', ['#5b74e0', '#e9dfcc'], 'lightning revealing a landscape'],
  ['Curiosidade', 'surpresa', 'criatividade autoconhecimento', ['curios', 'pergunt', 'investig', 'descobr', 'explorar', 'querer saber'], 'inclinação para frente', ['#d9b44a', '#5b74e0'], 'a hand opening a mysterious box'],
  ['Confusão', 'surpresa', 'conflito', ['confus', 'perdid', 'nao sei', 'nao entendo', 'baralh', 'caos', 'neblina'], 'cabeça pesada', ['#8a8780', '#7fa6c2'], 'a labyrinth in fog'],
  ['Desejo', 'desejo', 'desejo', ['desej', 'vontade', 'anseio', 'ansei', 'querer', 'tentac', 'atrac', 'fome de', 'sede de'], 'impulso para frente', ['#c94f2e', '#6b2e3b', '#d9b44a'], 'a ripe pomegranate split open'],
  ['Tédio', 'inercia', 'inercia', ['tedio', 'entedi', 'monoton', 'mesmice', 'rotina', 'sem graca', 'tanto faz'], 'lentidão', ['#8a8780', '#c9c2b0'], 'a clock in an empty afternoon room'],
  ['Cansaço', 'inercia', 'inercia cura', ['cansac', 'cansad', 'exaust', 'esgot', 'burnout', 'sem energia', 'sobrecarg', 'nao aguento'], 'corpo pesado', ['#4a5a6a', '#8a8780'], 'a sleeping figure on a stone bench'],
  ['Coragem', 'forca', 'individuacao liberdade', ['corag', 'ousad', 'enfrent', 'bravura', 'atrever', 'arriscar', 'determin'], 'firmeza no peito', ['#c94f2e', '#d9b44a', '#1f3a5f'], 'a figure walking into the storm'],
  ['Aceitação', 'forca', 'cura self', ['aceit', 'acolh', 'abracar', 'permitir', 'deixar ser', 'tudo bem', 'render-se', 'entrega'], 'soltura', ['#e9dfcc', '#7fa6c2', '#2f5a3f'], 'open hands holding water'],
  ['Compaixão', 'amor', 'cura amor', ['compaix', 'empatia', 'empatic', 'compreens', 'bondade', 'gentil', 'gentileza', 'solidari'], 'peito aberto', ['#e9b4a0', '#d9b44a'], 'a figure covering another with a cloak'],
  ['Admiração', 'alegria', 'criatividade', ['admir', 'inspirad', 'reverenc', 'respeito por'], 'elevação', ['#d9b44a', '#5b74e0'], 'a figure before a great cathedral'],
  ['Melancolia', 'tristeza', 'solidao tempo', ['melancol', 'spleen', 'tristeza mansa', 'cinza', 'outono'], 'lentidão doce', ['#4a5a6a', '#b8452f', '#e9dfcc'], 'a figure leaning on a hand, autumn light'],
  ['Angústia', 'medo', 'angustia alma', ['angust', 'aflic', 'aflit', 'agonia', 'aperto no peito', 'opressao'], 'aperto no peito', ['#121114', '#e0492f', '#4a3a5a'], 'a narrow corridor with a far red light']
];

/* sentidos do corpo: ajudam a traduzir o texto em cena */
window.SENTIDOS = [
  ['Visão', ['ver', 'olhar', 'enxerg', 'luz', 'cor', 'cores', 'brilho', 'escuro', 'imagem'], 'strong play of light and colour, a gaze as focal point'],
  ['Audição', ['ouvir', 'escut', 'som', 'silencio', 'voz', 'grito', 'music', 'ruido', 'sussurr'], 'a figure listening, a shell or instrument, visible silence'],
  ['Tato', ['tocar', 'toque', 'pele', 'abraco', 'mao', 'maos', 'carinho', 'aspero', 'macio'], 'hands and textures in close-up, fabric and skin'],
  ['Olfato', ['cheiro', 'perfume', 'aroma', 'cheir', 'odor'], 'flowers, incense smoke, open window with garden air'],
  ['Paladar', ['sabor', 'gosto', 'doce', 'amargo', 'fome', 'comer', 'beber'], 'still life of fruit, bread and wine'],
  ['Corpo', ['corpo', 'peito', 'coracao', 'respir', 'estomago', 'garganta', 'ombro', 'cansac', 'tremer'], 'the body as landscape, breath made visible']
];

/* emoções somam ao reconhecimento de temas */
for (const e of EMOCOES) for (const k of e[2].split(' ')) if (SINONIMOS[k]) SINONIMOS[k].push(...e[3]);

function emocoesDoTexto(txt) {
  const n = normT(txt);
  return EMOCOES.map(e => [e, e[3].reduce((s, w) => { const ww = normT(w).trim(); return s + (ww.length > 2 && n.includes(' ' + ww) ? 1 : 0); }, 0)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
function sentidosDoTexto(txt) {
  const n = normT(txt);
  return SENTIDOS.filter(s => s[1].some(w => n.includes(' ' + normT(w).trim())));
}
function jungDosTemas(temas) {
  const tem = x => x.split(' ').some(k => temas.includes(k));
  return { conceitos: JUNG_CONCEITOS.filter(c => tem(c[1])), obras: JUNG_OBRAS.filter(o => tem(o[3])) };
}

/* ============ citações com fonte ============
   [texto (tradução livre do inglês), obra, volume/livro, § ou página, edição de referência, confiança, temas]
   Nas Obras Completas, cite pelo parágrafo (§): é o mesmo na edição da Vozes e nas Collected Works.
   A redação da Vozes é outra tradução: para citar literalmente, copie o trecho da edição que você tem. */
window.CITACOES0 = [
  ['Ninguém se ilumina imaginando figuras de luz, mas tornando consciente a escuridão.', 'A árvore filosófica', 'OC 13 (Estudos alquímicos)', '§ 335', 'Collected Works 13 / OC 13, Vozes', 'alta', 'sombra verdade'],
  ['Quando uma situação interior não se torna consciente, ela acontece do lado de fora, como destino.', 'Aion', 'OC 9/2', '§ 126', 'Collected Works 9/2 / OC 9/2, Vozes', 'alta', 'inconsciente complexo'],
  ['O encontro de duas personalidades é como o contato de duas substâncias químicas: se há alguma reação, ambas se transformam.', 'Problemas da psicoterapia moderna', 'OC 16/1 (A prática da psicoterapia)', '§ 163', 'Collected Works 16 / OC 16/1, Vozes', 'alta', 'amor cura transformacao'],
  ['Não podemos mudar nada sem antes aceitar. A condenação não liberta, oprime.', 'Psicoterapeutas ou o clero', 'OC 11/6 (Psicologia e religião ocidental)', '§ 519', 'Collected Works 11 / OC 11, Vozes', 'alta', 'cura culpa'],
  ['Não se pode viver a tarde da vida segundo o programa da manhã.', 'As etapas da vida', 'OC 8/2 (A natureza da psique)', '§ 784', 'Collected Works 8 / OC 8/2, Vozes', 'alta', 'tempo transformacao'],
  ['A criação do novo não é obra do intelecto, mas do instinto lúdico movido por uma necessidade interior.', 'Tipos psicológicos', 'OC 6', '§ 197', 'Collected Works 6 / OC 6, Vozes', 'alta', 'criatividade crianca'],
  ['Sua visão só ficará clara quando você olhar para o seu coração. Quem olha para fora sonha; quem olha para dentro desperta.', 'Carta a Fanny Bowditch (22/10/1916)', 'Cartas, vol. 1 (1906–1945)', 'p. 33', 'C. G. Jung Letters, vol. 1, Princeton/Routledge, 1973', 'média', 'autoconhecimento sonho'],
  ['A solidão não vem de não ter pessoas por perto, mas de não poder comunicar o que nos parece importante.', 'Memórias, sonhos, reflexões', 'cap. "Retrospectiva"', 'p. 356', 'Vintage Books, 1989 (ed. inglesa). Na ed. Nova Fronteira a página muda', 'média', 'solidao'],
  ['Tudo o que nos irrita nos outros pode nos levar a compreender a nós mesmos.', 'Memórias, sonhos, reflexões', 'cap. "Pensamentos tardios"', 'p. 247', 'Vintage Books, 1989 (ed. inglesa). Na ed. Nova Fronteira a página muda', 'média', 'sombra narcisismo'],
  ['Conhecer a própria escuridão é o melhor método para lidar com a escuridão dos outros.', 'Carta (1937)', 'Cartas, vol. 1 (1906–1945)', 'p. 237', 'C. G. Jung Letters, vol. 1, Princeton/Routledge, 1973', 'média', 'sombra amor'],
  ['O ser humano não suporta uma vida sem sentido.', 'Entrevista "Face to Face" (BBC, John Freeman)', 'Entrevista em vídeo, 1959', 'trecho final', 'BBC, 22/10/1959; transcrita em "C. G. Jung Speaking" (Princeton, 1977)', 'média', 'alma'],
  ['O pêndulo da mente oscila entre o sentido e o sem-sentido, não entre o certo e o errado.', 'Memórias, sonhos, reflexões', 'cap. "Confronto com o inconsciente"', 'p. 153', 'Vintage Books, 1989 (ed. inglesa)', 'média', 'conflito verdade']
];
/* frases que circulam como de Jung, mas não aparecem assim na obra dele */
window.NAO_DISSE = [
  ['"Até você tornar o inconsciente consciente, ele dirigirá sua vida e você o chamará de destino."', 'Paráfrase popular de Aion (OC 9/2, § 126). Use a versão com fonte, acima.'],
  ['"Eu não sou o que me aconteceu, eu sou o que escolhi me tornar."', 'Não há fonte na obra de Jung. Circula sem referência.'],
  ['"Conheça todas as teorias, domine todas as técnicas, mas ao tocar uma alma humana seja apenas outra alma humana."', 'Adaptação livre. A ideia aparece em textos sobre psicoterapia, mas não com essa redação.'],
  ['"O que você resiste, persiste."', 'Não é de Jung. Às vezes é atribuído a ele por causa da ideia de sombra.'],
  ['"O privilégio de uma vida é tornar-se quem você realmente é."', 'Sem fonte verificável na obra de Jung.'],
  ['"Quem olha para fora sonha, quem olha para dentro desperta" (sem fonte)', 'É real, mas de uma carta, não de um livro: cite a carta a Fanny Bowditch (1916).']
];

/* ============ autores junguianos ============
   [autor, título em português (ou original), original e ano, temas, resumo]
   Títulos em português variam entre editoras: confira a edição que você tem. */
window.AUTORES_OBRAS = [
  ['Marie-Louise von Franz', 'A interpretação dos contos de fada', 'An Introduction to the Interpretation of Fairy Tales, 1970', 'arquetipo crianca', 'O método junguiano aplicado aos contos: cada personagem como aspecto da psique, e o conto como retrato do processo coletivo.'],
  ['Marie-Louise von Franz', 'A sombra e o mal nos contos de fada', 'Shadow and Evil in Fairy Tales, 1974', 'sombra', 'Como os contos lidam com a sombra pessoal e com o mal arquetípico; quando enfrentar e quando fugir.'],
  ['Marie-Louise von Franz', 'O feminino nos contos de fada', 'The Feminine in Fairy Tales, 1972', 'anima mae', 'Figuras femininas dos contos e o desenvolvimento do feminino na psique.'],
  ['Marie-Louise von Franz', 'Puer aeternus', 'Puer Aeternus, 1970', 'crianca liberdade', 'O eterno jovem (a partir de O Pequeno Príncipe): o fascínio pelo provisório e a dificuldade de encarnar a vida.'],
  ['Marie-Louise von Franz', 'Alquimia: introdução ao simbolismo e à psicologia', 'Alchemy, 1980', 'transformacao', 'Os textos alquímicos lidos como imagens da transformação psíquica.'],
  ['Marie-Louise von Franz', 'Os sonhos e a morte', 'On Dreams and Death, 1984', 'morte sonho', 'Sonhos de pessoas próximas da morte: imagens de continuidade, viagem e transformação.'],
  ['Marie-Louise von Franz', 'Mitos de criação', 'Creation Myths, 1972', 'arquetipo criatividade', 'Os mitos de origem como imagens do nascimento da consciência.'],
  ['Marie-Louise von Franz', 'Adivinhação e sincronicidade', 'On Divination and Synchronicity, 1980', 'alma tempo', 'A psicologia do acaso significativo, do número e dos oráculos.'],
  ['Marie-Louise von Franz', 'C. G. Jung: seu mito em nossa época', 'C. G. Jung: His Myth in Our Time, 1972', 'self individuacao', 'A obra de Jung lida a partir de seu mito pessoal, por sua colaboradora mais próxima.'],
  ['Marie-Louise von Franz', 'O processo de individuação', 'em O homem e seus símbolos, 1964', 'individuacao self', 'Capítulo clássico sobre o caminho da individuação ilustrado por sonhos e mitos.'],
  ['Marie-Louise von Franz', 'Projeção e recolhimento na psicologia junguiana', 'Projection and Re-collection, 1978', 'narcisismo sombra', 'Como projetamos e como recolhemos as projeções: do mundo mágico à consciência.'],
  ['Marie-Louise von Franz', 'A individuação nos contos de fada', 'Individuation in Fairy Tales, 1977', 'individuacao', 'Contos como mapas do processo de individuação.'],
  ['Marie-Louise von Franz', 'Redenção: motivos de libertação nos contos de fada', 'Redemption Motifs in Fairy Tales, 1980', 'cura transformacao', 'O enfeitiçamento e a redenção como imagens de complexos e de sua cura.'],
  ['Verena Kast', 'A dinâmica dos símbolos', 'Die Dynamik der Symbole, 1990', 'arquetipo cura', 'Os símbolos como portadores de transformação na psicoterapia, com muitos exemplos clínicos.'],
  ['Verena Kast', 'Pais e filhas, mães e filhos', 'Vater-Töchter, Mutter-Söhne, 1994', 'mae', 'Complexos materno e paterno e como se libertar dos padrões herdados.'],
  ['Verena Kast', 'Luto: fases e chances do processo psíquico', 'Trauern, 1982', 'morte cura', 'O luto como processo com fases, e a chance de reorganizar a vida após a perda.'],
  ['Verena Kast', 'A imaginação como espaço de liberdade', 'Imagination als Raum der Freiheit, 1988', 'criatividade liberdade', 'A imaginação ativa e guiada como recurso terapêutico e de autonomia.'],
  ['Verena Kast', 'Alegria, inspiração, esperança', 'Freude, Inspiration, Hoffnung, 1991', 'alma cura', 'As emoções que elevam: como cultivá-las e usá-las no tratamento.'],
  ['Verena Kast', 'Inveja e ciúme', 'Neid und Eifersucht, 1996', 'sombra amor', 'Duas emoções difíceis lidas como sinais do que nos falta e do que valorizamos.'],
  ['Verena Kast', 'A alma precisa de tempo', 'Die Seele braucht Zeit, 2010', 'tempo alma', 'Reflexões sobre lentidão, crise e sentido.'],
  ['Verena Kast', 'Sísifo: a mesma pedra, um novo caminho', 'Sisyphos, 1986', 'inercia transformacao', 'O mito de Sísifo e a repetição que pode virar transformação.'],
  ['Verena Kast', 'Casais míticos e o amor', 'Paare, 1984', 'amor', 'Pares de deuses como imagens dos padrões de relacionamento dos casais.'],
  ['Sylvia Brinton Perera', 'Caminho para a iniciação feminina', 'Descent to the Goddess, 1981', 'anima transformacao morte', 'O mito de Inanna e Ereshkigal: a descida ao mundo subterrâneo como iniciação e cura do feminino ferido.'],
  ['Sylvia Brinton Perera', 'O complexo de bode expiatório', 'The Scapegoat Complex, 1986', 'culpa sombra', 'Quem carrega a sombra do grupo: o bode expiatório na família e na psique, e o caminho de saída.'],
  ['Sylvia Brinton Perera', 'Sonhos: portal para a fonte', 'Dreams: A Portal to the Source, 1989 (com E. C. Whitmont)', 'sonho cura', 'Guia clínico do trabalho com sonhos.'],
  ['Sylvia Brinton Perera', 'Queen Maeve and Her Lovers', '1999', 'anima desejo', 'Mito celta, o feminino soberano e as relações de dependência.'],
  ['Murray Stein', 'Jung: o mapa da alma', "Jung's Map of the Soul, 1998", 'self inconsciente', 'Introdução clara e completa ao modelo junguiano da psique: eu, complexos, persona, sombra, anima, self.'],
  ['Murray Stein', 'No meio da vida', 'In MidLife, 1983', 'tempo transformacao individuacao', 'A crise da meia-idade como passagem liminar: separação, travessia e reintegração.'],
  ['Murray Stein', 'Transformação: a emergência do Self', 'Transformation: Emergence of the Self, 1998', 'transformacao self', 'A metáfora da metamorfose (lagarta, crisálida, borboleta) para as grandes viradas da vida adulta.'],
  ['Murray Stein', 'O princípio de individuação', 'The Principle of Individuation, 2006', 'individuacao', 'Individuação como princípio que atravessa a vida inteira e a relação com o outro.'],
  ['Murray Stein', 'Minding the Self', '2014', 'self autoconhecimento', 'Ensaios sobre o self, a consciência e a prática analítica.'],
  ['Murray Stein', 'Os quatro pilares da psicanálise junguiana', 'Four Pillars of Jungian Psychoanalysis, 2022', 'cura', 'Relação analítica, sonhos, imaginação ativa e individuação como fundamentos da clínica.']
,
  ['James Hillman', 'O código do ser', "The Soul's Code, 1996", 'self vocacao destino crianca', 'A "teoria do fruto do carvalho": cada pessoa traz uma imagem própria, um daimon, que a chama à sua vocação.'],
  ['James Hillman', 'Re-vendo a psicologia', 'Re-Visioning Psychology, 1975', 'alma arquetipo', 'Fundamento da psicologia arquetípica: personificar, patologizar, psicologizar e "fazer alma".'],
  ['James Hillman', 'O sonho e o mundo das trevas', 'The Dream and the Underworld, 1979', 'sonho morte', 'O sonho como descida ao mundo subterrâneo: ficar com a imagem, sem traduzi-la de volta para o dia.'],
  ['James Hillman', 'Suicídio e alma', 'Suicide and the Soul, 1964', 'morte alma', 'O impulso de morte como pedido de transformação da alma (tema delicado: use com cuidado e com contatos de ajuda).'],
  ['James Hillman', 'A força do caráter', 'The Force of Character, 1999', 'tempo envelhecer', 'O envelhecer como revelação do caráter: a velhice que mostra quem se é.'],
  ['James Hillman', 'O mito da análise', 'The Myth of Analysis, 1972', 'eros alma criatividade', 'Eros e Psique, a criatividade e o feminino na psicologia.'],
  ['James Hillman', 'Uma busca interior em psicologia e religião', 'Insearch, 1967', 'alma', 'A alma no encontro terapêutico e na vida religiosa.'],
  ['James Hillman', 'Ficções que curam', 'Healing Fiction, 1983', 'cura', 'As histórias que contamos sobre nós mesmos como ficções que podem curar.'],
  ['James Hillman', 'Cidade e alma', 'City and Soul, 2006', 'alma cotidiano', 'A alma do mundo (anima mundi): beleza, cidade e vida em comum.'],
  ['Erich Neumann', 'O medo do feminino e outros ensaios sobre a psicologia feminina', 'Fear of the Feminine, 1994 (ensaios de 1950–1959)', 'anima mae feminino', 'A unilateralidade da cultura patriarcal, a "terapia cultural", o desenvolvimento psicológico da mulher e a consciência matriarcal (a Lua).'],
  ['Erich Neumann', 'A Grande Mãe', 'Die Große Mutter, 1956', 'mae arquetipo feminino', 'Estudo do arquétipo materno nas imagens de todas as culturas: o feminino que nutre, devora e transforma.'],
  ['Erich Neumann', 'História da origem da consciência', 'Ursprungsgeschichte des Bewusstseins, 1949', 'consciencia heroi individuacao', 'Do uróboro ao herói: a consciência nasce separando-se dos pais primordiais, como nos mitos.'],
  ['Erich Neumann', 'Amor e Psiquê', 'Amor und Psyche, 1952', 'amor anima transformacao', 'O conto de Apuleio como caminho do desenvolvimento psíquico feminino.'],
  ['Erich Neumann', 'A criança', 'Das Kind, 1963', 'crianca mae', 'A relação primal mãe-bebê como base do eu e da confiança no mundo.'],
  ['Erich Neumann', 'Psicologia profunda e nova ética', 'Tiefenpsychologie und neue Ethik, 1949', 'sombra culpa etica', 'A velha ética reprime a sombra; a nova pede reconhecê-la e responder por ela.']
];
window.AUTORES = ['C. G. Jung', 'Marie-Louise von Franz', 'Verena Kast', 'Sylvia Brinton Perera', 'Murray Stein', 'James Hillman', 'Erich Neumann', 'Emma Jung'];
