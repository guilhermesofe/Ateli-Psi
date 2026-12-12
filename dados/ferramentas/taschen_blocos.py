# Dados dos Blocos de O Livro dos Símbolos (Taschen/ARAS). Lido por gen_taschen.py.
# Citações literais da fonte (ortografia do livro, português europeu). Cortes = [...].

C71 = '7.1. Cosmogonia, Separação dos Opostos e Criação da Consciência'
C76 = '7.6. Mandalas e Simetria Circular Sagrada'
C73 = '7.3. Juízo Final, Apocalipse e Balança Cósmica'
C11 = '1.1. Nascimento da Anima e Epifania da Beleza (Anadyomene / Primavera)'
C94 = '9.4. A Mãe Telúrica, Deméter-Perséfone e o Feminino Primordial'
C103 = '10.3. Eros Juvenil, Voo e Ímpeto Ascensional'
C81 = '8.1. Persona do Poder, Armadura, Império e Autoridade Eclesiástica'
C72 = '7.2. Sibilas, Profetas e a Voz Oracular do Inconsciente Coletivo'
C62 = '6.2. O Triunfo da Morte, Ars Moriendi e Visões do Além'

IMG_OVO = ('1. O ovo cósmico, manuscrito de Bhagavata-Purana, ca. 1730, Punjab [fora do acervo]; '
           '2. Tampa de cântaro de alabastro do túmulo de Tutankhamon [fora do acervo]; '
           '3. Homem-pássaro (deus Make?) com o ovo do universo, Orongo, Ilha da Páscoa [fora do acervo]')
IMG_SOPRO = ('1. Vixnu no Ovo Dourado sobre o mar primordial, pintura em papel, ca. 1760, Índia [fora do acervo]; '
             '2. Ptah sopra sobre o faraó, Pilar de Sesóstris I [fora do acervo]')
IMG_ESTRELA = ('1. Karen Arm, Sem título (Estrelas n.º 1), 1999 [fora do acervo]; '
               '2. Van Gogh, Noite Estrelada, Arles, 1888 = no acervo: Van Gogh, Noite Estrelada Sobre o Ródano (1888); '
               '3. Estrelas de cinco pontas, túmulo de Arensnuphis, Tebas [fora do acervo]')
IMG_SOL = ('1. Jyoti (Luz), têmpera com ouro, séc. XVIII, Índia [fora do acervo]; '
           '2. Horakhti e a dama Taperet, estela de madeira [fora do acervo]; '
           '3. Mandala Shamsa («explosão solar») de Shah Jahan, ca. 1645 [fora do acervo]; '
           '4. Tjamalampuwa, Mulher-Sol na Sua Cabana, 1954 [fora do acervo]')
IMG_LUA = ('1. Ogata Gekko, Lua Cheia e Flores Outonais no Riacho, ca. 1895 [fora do acervo]; '
           '2. As fases da lua [fora do acervo]; '
           '3. Luna no quarto crescente, Le nosse di Costantio Sforsa e Camilla d’Aragona, 1480 [fora do acervo]')
IMG_CRESC = 'René Magritte, O Desasseis de Setembro (Le seize septembre), 1956 [fora do acervo]'
IMG_ECL = ('1. Fotografia do «anel de diamante» num eclipse total, Utah [fora do acervo]; '
           '2. Kala Rauh engolindo o sol, tecto de templo balinês [fora do acervo]')
IMG_COM = 'Cometa Halley fotografado em França, 26 de Maio de 1910 [fora do acervo]'

def T(verb, p, tit, tipo, cl, anc, cruz, cit, uso='legenda', img=None):
    return dict(verb=verb, p=p, tit=tit, tipo=tipo, cl=cl, anc=anc, cruz=cruz, cit=cit, uso=uso, img=img)

B1 = [
 T('OVO', 'p. 14', 'O ovo cósmico: terra e céu nas duas metades da casca', 'explicação', C71,
   'Na Índia védica o mundo cabe num ovo dourado: a casca parte-se em céu e terra e a gema é o sol.',
   'ovo, criação, sol, origem; Bosch, O Concerto no Ovo (o ovo como mundo fechado que contém tudo); Michelangelo, Criação do Sol, Lua e Plantas (o nascimento dos astros)',
   'A imagem indiana de um ovo cósmico retrocede aos Vedas. Brahmanda, o ovo de Brahma, o Criador, contém o mundo dos fenómenos. Hiranyagarbha é o ventre dourado, germe ou embrião, incubador luminoso. A casca do ovo bifurca, como duas conchas, em terra e céu; a gema é o sol.',
   img=IMG_OVO),
 T('OVO', 'p. 14', 'A Noite de asas negras põe o ovo de onde nasce o Amor', 'explicação', C71,
   'Quase todos os mitos de criação começam num ovo que só precisa de ser chocado, muitas vezes por uma ave divina.',
   'ovo, ave, noite, Eros, criação; Bosch, O Concerto no Ovo; [fora do acervo] Orfismo, Fanes',
   'Em muitos mitos da criação, o universo tem origem num ovo, que contém tudo no seu interior e que apenas necessita de ser incubado (von Franz, 265). Muitas vezes é uma ave, ou divindade com aspecto de ave, combinando o ctónico e o espiritual, a pôr e a chocar o ovo. O orfismo, por exemplo, conta como a Noite, com as suas asas negras, pôs o seu ovo sem casca no abismo do Tártaro e como dele nasceu o brilhante Fanes, ou «Amor ciclónico» (Aristófanes, 51).'),
 T('OVO', 'p. 14', 'Incubar até que um sonho cure', 'explicação', C71,
   'A incubação ritual na gruta é um ovo psíquico: quem incuba e quem é incubado tornam-se um só, e o sonho faz renascer.',
   'ovo, gruta, incubação, sonho, renascimento, cura, centro, espiral',
   'Assim como a vida é concebida no ovo, também nos antigos rituais de cura os iniciados eram isolados numa gruta ou num buraco escuro para «incubarem» até que um sonho os curasse e lançasse, renascidos, para o exterior, do mesmo modo que o pinto se arrasta para fora do ovo. De modo semelhante, nos estados profundamente introspectivos e auto-reflexivos, aquele que incuba e aquele que é incubado transformam-se num só, em processos de cristalização nucleares, semelhantes a um ovo. Também aqui, o ovo evoca o início, o simples, a origem. O ovo é o «centro» misterioso à volta do qual as energias inconscientes se movem em desenvolvimentos com a forma de espiral, trazendo à luz, gradualmente, a substância vital.'),
 T('OVO', 'p. 14', 'O ponto solar: a alma no meio do coração', 'explicação', C71,
   'Na alquimia o embrião do ovo é o ponto solar, a quinta-essência chocada pelo calor da atenção.',
   'ovo, alquimia, sol, ponto, quinta-essência, coração, calor',
   'A alquimia representava o embrião do ovo contido na gema como o «ponto solar», a «partícula» invisível e infinitamente pequena a partir da qual todo o ser se origina. É também o «ponto de ignição» dentro de nós, a «alma no meio do coração», a quinta-essência ou o embrião dourado «que é posto em movimento pelo calor de galinha» da nossa dedicada atenção (CW 14:41).'),
 T('RESPIRAÇÃO/SOPRO', 'p. 16', 'O sopro anima o barro do nosso ser', 'explicação', C11,
   'O sopro é vento, espírito, musa e som; até os sentimentos se mostram como variações da respiração.',
   'sopro, vento, espírito, musa, criação; Michelangelo, A Criação de Adão (o sopro que anima o barro); Botticelli, O Nascimento de Vênus (os ventos que sopram a deusa)',
   'O sopro anima o barro do nosso ser. É o choro forte do recém-nascido e a essência do vento, do espírito, da musa, do som. Os nossos sentimentos manifestam-se em variações de sopro, desde a respiração breve do pânico aos soluços, «demasiado profundos para pôr em palavras», do intenso pesar.',
   img=IMG_SOPRO),
 T('RESPIRAÇÃO/SOPRO', 'p. 16', 'Inspirar: os deuses como influxo repentino', 'explicação', C72,
   'Inspiração vem de respirar: os deuses chegam como um sopro súbito de amor, coragem, cólera ou profecia.',
   'sopro, inspiração, consciência, profecia, peito, Grécia antiga',
   'O sopro era identificado com a consciência, localizando-se o pensamento e os sentimentos nos pulmões, que interagiam com o coração, o sangue e a pulsação. «Nos homens sábios, os olhos, a língua, as orelhas e a mente estão enraizados no meio do peito» (ibid., 70). E os deuses como inspiração, do latim inspirare, «respirar», devem ser experienciados num repentino influxo de amor, coragem, cólera, profecia ou esplendor.'),
 T('RESPIRAÇÃO/SOPRO', 'p. 16', 'Nós respiramos ou somos respirados?', 'explicação', C71,
   'O sopro de Vixnu adormecido é a melodia da criação e da dissolução do mundo; o iogue ouve-a em si.',
   'sopro, prana, Vixnu, serpente, oceano cósmico, ciclo, Atman; God Vishnu Measures the Universe in Three Strides (Trivikrama) (Vixnu medindo o universo)',
   'Nós respiramos ou somos respirados? O prana sânscrito, «sopro», refere-se à fonte e força da vida e à energia vibratória de toda a manifestação (EoR, 11:483–5). [...] No intervalo entre sucessivas criações, o deus Vixnu, após ter retomado o universo para si, adormece, flutuando sobre o oceano cósmico nos meandros da serpente Ananta, «Infinita». O seu sopro é profundo, sonoro, rítmico, «a melodia mágica da criação e da dissolução do mundo» (Zimmer, 35ss).'),
 T('ESTRELA', 'p. 18', 'Van Gogh: saio pela noite dentro a pintar estrelas', 'poesia', C72,
   'Epígrafe do verbete: a necessidade de religião levou Van Gogh a pintar o céu estrelado.',
   'estrela, noite, religião; Van Gogh, Noite Estrelada Sobre o Ródano (a tela de Arles de que fala a carta); Van Gogh, A Noite Estrelada; Van Gogh, Road with Cypress and Star',
   'Não me impede de ter uma terrível necessidade de, para dizer a palavra, religião. Então saio pela noite dentro a pintar estrelas... Vincent van Gogh, em carta ao irmão Theo, Arles, Setembro de 1888',
   img=IMG_ESTRELA),
 T('ESTRELA', 'p. 18', 'As estrelas como fósforos do firmamento psíquico', 'explicação', C72,
   'Como o navegante se orienta pelas estrelas, a consciência orienta-se pelas cintilações das imagens da psique.',
   'estrela, orientação, viagem, alma dos mortos, infinito; Van Gogh, A Noite Estrelada; Friedrich, Dois Homens Contemplando a Lua (contemplação do céu nocturno)',
   'Olhamos as estrelas para fazer um desejo, oramos às estrelas e vemos nelas os fósforos do nosso firmamento psíquico. Durante milhares de anos as estrelas serviram de orientação ao viajante, ao marinheiro e ao peregrino, assim como a consciência, navegando na sua desconhecida escuridão, tira as suas coordenadas a partir das cintilações das formas imagéticas da psique. As estrelas falam-nos do infinito, do visionário, de algo estelar em nós. Quando perdemos alguém, olhamos para cima e encontramos na incandescência atractiva de uma única estrela a ansiada alma dos que partiram.'),
 T('ESTRELA', 'p. 18', 'Nut dá à luz as estrelas como o inconsciente dá à luz a consciência', 'explicação', C71,
   'A deusa do céu nocturno segura as estrelas contra a barriga escura: imagem da consciência nascida da escuridão.',
   'estrela, Nut, noite, nascimento, consciência, Egipto, imortalidade',
   'Nut, a adorável deusa egípcia do céu nocturno, era desenhada a dar à luz as estrelas e a segurá-las contra a sua barriga escura (Clark, 50), do mesmo modo que a inconsciência dá à luz a consciência e circunda de escuridão o esplendor da sua centelha individual. Nos Textos das Pirâmides, o morto era transformado numa «estrela imperecível» e assim vivia para sempre (Quirke, 50).'),
 T('ESTRELA', 'p. 18', 'A estrela polar, centro da mandala celeste', 'explicação', C76,
   'Imóvel no meio do céu, a estrela polar é o nó do universo e o centro que organiza: uma mandala.',
   'estrela polar, centro, mandala, imperador, Mercúrio, alquimia',
   'Evocando o «centro» magnético e a sua capacidade para organizar e sintetizar, a estrela polar, conhecida no Egipto como «aquele lugar» ou «a grande cidade», era vista como o nó do universo, o centro da sua regulação e o trono do grande deus que preside ao circuito cósmico das estrelas (Clark, 58). Numa solidão imóvel no meio dos céus, como centro de uma mandala, a estrela polar aparecia aos chineses como a quietude de um imperador rodeado da sua corte esplendorosa, e a alquimia descrevia-a como o coração fogoso do seu espírito Mercúrio.'),
 T('ESTRELA', 'p. 18', 'Heimarmene: a compulsão dos céus', 'explicação', C72,
   'O que parece escrito nas estrelas são padrões inconscientes; tornar-se consciente deles quebra-lhes o poder.',
   'estrela, destino, zodíaco, astrologia, compulsão, cura, tornar consciente',
   'Contudo, o que aparecia «escrito nos céus» podia parecer destinado. Heimarmene, a «compulsão dos céus», referia-se a padrões inconscientes de comportamento que pareciam inalteráveis e determinados; um dos objectivos dos ritos religiosos e dos processos de cura, mesmo nas suas formas mais antigas, era o de tornar conscientes estes padrões, quebrando assim o seu poder compulsório.'),
 T('ESTRELA', 'p. 20', 'A luz da natureza constrói formas no sono', 'explicação', C72,
   'Para Paracelso a luz da natureza, única em cada pessoa, só se aprende por intuição, fantasia e sonhos.',
   'estrela, imaginação, Paracelso, luz da natureza, sonho, autoconhecimento',
   'Os alquimistas chamavam à imaginação uma estrela celestial ou supercelestial, por causa da sua capacidade em derramar luz sobre a existência, transformando e transcendendo os seus grilhões (CW 12:394). [...] Apenas o autoconhecimento, acreditava ele, nos pode ensinar esta «quinta-essência», e a aprendizagem é não convencional, implicando intuição, sentimento, fantasia e sonhos: «Como a luz da natureza não pode falar, construiu formas no sono» (CW 8:390–391). Estas também são como estrelas, reflexos de eternidade no lago escuro do nosso ser.'),
 T('SOL', 'p. 22', 'Três epígrafes do sol: Roethke, Ovídio e Praxila', 'poesia', C71,
   'O sol que desce sobre as flores, o sol que fecunda a terra depois do dilúvio, o sol como o que mais se lamenta deixar.',
   'sol, luz, flores, dilúvio, fecundidade; Monet, Impressão, nascer do sol; Van Gogh, Doze Girassóis numa Jarra; Munch, The Sun',
   'Ter o ar todo! – A lus, o sol cheio Descendo sobre as flores ... Theodore Roethke, «The Shape of the Fire» Assim, quando a terra, Após esse dilúvio, ainda lamacenta, recebeu o calor, Sentiu o ardente fogo da luz do sol e concebeu ... Ovídio, Metamorfoses, Bk 1:432–434 O mais adorável do que deixo para trás É a luz do sol... Praxila de Sícion',
   img=IMG_SOL),
 T('SOL', 'p. 22', 'O sol brilhante da consciência', 'explicação', C71,
   'Comparamos naturalmente o conhecer e o criar ao sol; plantas e animais viram-se para ele como para o Centro.',
   'sol, consciência, centro, girassol, graça; Van Gogh, Doze Girassóis numa Jarra (as flores que se viram para o sol); Klimt, Girassol; Schiele, Sun Flower',
   'Como é fácil deixarmo-nos encantar pelo puro esplendor do brilho do sol, pela sua capacidade de mostrar um mundo que semeia com o seu próprio fogo... Com que naturalidade comparamos a nossa capacidade para conhecer e para criar ao sol brilhante da consciência... Das milhares de percepções impressas no corpo e na mente durante uma vida, quantas se devem ao sol; quão instintivamente a flora e a fauna se viram para o sol, como se se estivessem a dirigir para o Centro.'),
 T('SOL', 'p. 22', 'Ícaro e Fáeton: voar perto do sol é perder a terra', 'explicação', C103,
   'O intelecto solar sem raiz devora; identificar-se com energias arquetípicas que excedem o humano traz destruição.',
   'sol, Ícaro, Fáeton, inflação, queda, loucura; Bruegel, Paisagem com a Queda de Ícaro (a queda de quem voou perto do sol)',
   'Mas do mesmo modo que o deus hindu Rudra, na sua faceta de «fogo, raio e sol» destrutivamente «devora carne, sangue e medula com o seu calor ardente e horrível» (Kramrisch, 15), também a ferocidade do sol exaure o corpo, confunde o cérebro e leva à loucura. [...] Os conhecidos mitos gregos de Ícaro e Fáeton são instrutivos: Voar perto do sol é perder a (ligação à) terra; tornar-se identificado com as energias inflamáveis e arquetípicas que excedem de longe as limitações humanas é provocar a destruição e a morte.'),
 T('SOL', 'p. 22', 'Rei Sol e rei doente; o Sol dos Filósofos, luz e sombra', 'explicação', C81,
   'O Rei Sol é a autoridade que coroa a consciência; o rei doente, o declínio dela; o sol regenerado é luz e sombra ao mesmo tempo.',
   'sol, rei, alquimia, ouro, veritas, regeneração, luz e sombra; Schiele, Crucifixion with Darkened Sun (o sol escurecido)',
   'Enquanto Rei Sol representa a autoridade de princípios específicos que coroam a consciência; enquanto rei «doente», o declínio e a desintegração desses princípios. Mas Sol também era «ouro», o «bálsamo amarelo», a veritas, a verdade, por trás da capacidade de auto-cura e de rejuvenescimento da consciência, através da imersão na humidade, sentimentos lunares, humores e sonhos que reflectem o mágico e o mercurial. O regenerado «Sol dos Filósofos» era a um tempo transparente e opaco, um sol e uma consciência que, paradoxalmente, é luz e sombra.'),
 T('LUA', 'p. 26', 'Três epígrafes da lua: Kunitz, Lorca e Saigyō', 'poesia', C62,
   'O pé na lua e a peregrinação para novas Jerusaléns; a lua que dança na quinta dos mortos; a lua como única visita.',
   'lua, noite, morte, solidão, viagem; Friedrich, Nascer da Lua ao Mar; Moreau, Orpheus on Eurydice\'s Tomb (a lua sobre o túmulo); Munch, Moonlight',
   'Eu era um estranho na terra. Pondo o pé na lua, iniciei A alegre peregrinação para novos Jerusaléns Em galáxias estrangeiras. Calor. Frio. Crateras de silêncio. O Mar da Tranquilidade rolando sobre as praias da entropia. E, acolá, a inteligência das estrelas. Stanley Kunitz, The Flight of Apollo Mãe, a lua está a dançar Na quinta dos mortos. Federico Garcia Lorca, Dance of the Moon in Santiago Nunca uma só alma visita a minha cabana A não ser a luz amiga da lua, Que espreita através do bosque. Saigyō',
   img=IMG_LUA),
 T('LUA', 'p. 26', 'Bendita seja a inconstância da lua', 'explicação', C94,
   'A lua é a consciência nocturna: muda, oculta e revela, e torna essenciais as coisas comuns do dia.',
   'lua, consciência lunar, ciclo, reflexo, rio, água; Friedrich, Dois Homens Contemplando a Lua; Redon, Nocturne; Kirchner, Paisagem de inverno com luar',
   'Bendita seja a inconstância da lua – o encanto, o espanto, o portento das suas propositadas dissimulações e revelações; a repartida variabilidade da sua sombra e da sua luz. Como tranquiliza a cadência do tempo lunar, os seus ajustes de aumento e necessária diminuição. Como é poderosa a «predominância nocturna» (James Joyce) da lua e do modo particular de consciência em que pensamos como «lunar». São incontáveis os encantos da lua: o modo como objectos e espaços, comuns durante o dia, assumem uma tranquila essencialidade ao luar; o modo como a lua se reflectirá num rio e as inúmeras liquidezes físicas, emocionais e mentais dos seres vivos.'),
 T('LUA', 'p. 26', 'A lua, dona da humidade e de toda a transformação em ser', 'explicação', C94,
   'Das deusas lunares vem o domínio sobre concepção, gestação, nascimento e todos os líquidos da vida.',
   'lua, Hator, Ísis, gestação, nascimento, colheita, humidade, líquidos; Klimt, Grécia Antiga e Egito Antigo (Ísis)',
   'Encarnada no reprodutor «Touro do Céu» ou na deusa Hator com cabeça de vaca, cujo leite alimenta o mundo, em Nana-Sin o médico celeste ou na Ísis de manto negro, cuja «radiação enevoada cuida das sementes felizes sob o solo» (Apuleio), a lua preside à concepção, gestação e nascimento, aos ciclos agrícolas da semeadura e da colheita, a toda a transformação em ser. É a dona da humidade; dos líquidos da vida incluindo a seiva, a saliva, o sémen, o sangue menstrual, o néctar e os venenos de plantas e animais.'),
 T('LUA', 'p. 28', 'Qualquer pessoa é uma lua: o lado escuro', 'explicação', C72,
   'O lado distante da lua nunca se vê: o perito alquímico navega sem mapa esse território da alma.',
   'lua, lado escuro, sombra, alquimia, autoconhecimento, perigo; Gauguin, The Moon and the Earth',
   '«Qualquer pessoa é uma lua», escreveu Mark Twain, «e tem um lado escuro que nunca mostra a ninguém». Para os alquimistas, é tarefa do perito navegar o território da alma sem mapa, e trazê-lo, tanto quanto possível, à consciência. Os perigos da empresa são intrínsecos às atracções e à influência gravitacional da própria Luna. O perito pode emergir do lado distante da psique, iniciado no autoconhecimento, ou ver-se irrecuperavelmente perdido na escuridão.'),
 T('LUA', 'p. 28', 'Sylvia Plath: a lua e o completo desespero', 'poesia', C62,
   'O frio lunar da sombra entorpece a alma; Plath vê a desolação espelhada na face da lua.',
   'lua, sombra, desespero, frio, mar; Moreau, The Parca and the Angel of Death (lua sobre a morte)',
   'O frio lunar que emana da sombra de cada um pode entorpecer a alma, espelhando-se a sua desolação na face da lua: Branca como os nós dos dedos e terrivelmente perturbada. Arrasta o mar atrás de si como um crime sombrio; está quieta Com a abertura do completo desespero. Eu vivo aqui. Sylvia Plath, «The Moon and the Yew Tree»'),
 T('CRESCENTE', 'p. 30', 'A Madona sobre o crescente: virgem casta e vaso do nascimento divino', 'explicação', C94,
   'O crescente é a barca da vida de Ishtar e a coroa das deusas virgens; a Madona pousa nele os pés.',
   'crescente, lua nova, virgem, Madona, Ishtar, Ártemis; Blake, The Great Red Dragon and the Woman Clothed with the Sun (a mulher com a lua aos pés); Ticiano, Assunção de Maria',
   'A forma de barco da lua crescente lembra a Ishtar babilónica, o «Barco da Vida», que transporta as sementes de todas as coisas vivas (Jung, 370). [...] Evoca o aspecto virginal da deusa grega da lua, com as suas três cabeças, a beleza e o poder empolgantes da kore: Atena, Perséfone, Ártemis, «deusa da noite, glória das estrelas», que segura uma lua crescente ou a usa no cabelo. De igual modo, a Madona cristã descansa os pés numa lua crescente, uma imagem paradoxal de virgem casta e vaso de nascimento divino.',
   img=IMG_CRESC),
 T('CRESCENTE', 'p. 30', 'O crescente tem um gume afiado: começo e fim', 'explicação', C62,
   'O crescente que nasce é igual ao que se apaga: a anima jovem coincide com a bruxa velha; todo o fim promete um início.',
   'crescente, foice, morte, anima, bruxa, ciclo, transitoriedade',
   'Contudo, o crescente em si tem um gume afiado. Como a foice da morte, o arco e as flechas com que Ártemis matava, a alquímica Luna, como noiva que é, «não só adorável e inocente mas também feiticeira e terrível», a lua crescente testemunha a cativante beleza e o perigo potencial da psique inconsciente «animada» (CW, 14, 24ss). O crescente que começa com o crescimento da lua é idêntico ao crescente que completa o seu declínio. A solteira e brilhante anima, alma, coincide com a bruxa velha. [...] Em vez disso, sugere o portão com cornos do eterno ciclo da lua e, se promete um fim para todo o início, também significa a promessa de um início onde quer que haja um fim.'),
 T('ECLIPSE', 'p. 32', 'Eclipse: abandono, falha, cessação', 'explicação', C73,
   'Ekleipsis é abandono: o eclipse solar era sentido como a terra abandonada pelo seu emblema de vida e consciência.',
   'eclipse, sol, escuridão, apocalipse, presságio; Malevich, Partial Eclipse; Schiele, Crucifixion with Darkened Sun (o sol escurecido na morte do salvador)',
   'A palavra eclipse, do grego ekleipsis, significa abandono, falha, cessação, omissão ou defeito. [...] Um eclipse solar era sentido como o abandono da terra por «omissão» do seu emblema de criação, vida, calor, luz e consciência. Antes de tempo, a escuridão reina, por breve que seja, associando o eclipse a possibilidades assustadoras – praga, terramoto, apocalipse, morte de um governante ou de um salvador.',
   img=IMG_ECL),
 T('ECLIPSE', 'p. 32', 'O sol devorado e a descida do Sol à fonte lunar', 'explicação', C71,
   'O eclipse foi visto como devoramento do sol por um monstro e, na alquimia, como coito de Sol e Luna que pode gerar um novo espírito.',
   'eclipse, dragão, devoramento, coniunctio, Sol e Luna, renascimento',
   'Muitas pessoas imaginaram um eclipse do sol como um ferimento ou devoramento do princípio solar por uma serpente, um jaguar, um demónio ou um dragão cósmicos, forças da noite, escuras e ctónicas; na China, os ideogramas para eclipse e comer (ch’u) são idênticos. [...] A alquimia representava o eclipse solar como a descida do Sol à «fonte» lunar, ou o macho a ser rodeado pela fêmea – Osíris por Ísis, Cristo pela Virgem Maria. Tais imagens combinavam os temas da união, a dissolução, o casamento mortal ou o «equilíbrio morto» dos opostos cancelando-se um ao outro. Mas também pressagiava a possibilidade de renascimento da matriz psíquica ou, a partir do coito simbólico, a concepção de um novo espírito de natureza dupla, solar e lunar.'),
 T('ECLIPSE', 'p. 32', 'O ego ofuscado pelo inconsciente, e a luz que volta', 'explicação', C72,
   'Afectos, traumas e compulsões eclipsam a luz interior; mas o eclipse é uma extinção provisória seguida do regresso da luz.',
   'eclipse, ego, inconsciente, sono, sonho, afecto, regresso da luz',
   'O eclipse significa que as luzes comuns de que dependemos são temporariamente extintas. À noite, o sono eclipsa a nossa consciência desperta, que mergulha, exausta, no domínio líquido dos sonhos. Mais aflitivo é que a luz da natureza dentro de nós possa ser eclipsada pelos afectos, humores, traumas e compulsões. O eclipse transmite a ideia do ego a ser ofuscado pelo inconsciente ou que o próprio ego pode interromper a fonte essencial de iluminação. Mas se a vida pode ser eclipsada de muitos modos, o simbolismo e a ciência do eclipse celestial confirma uma extinção provisória da luz, inevitavelmente seguida do seu bem-vindo reaparecimento.'),
 T('COMETA', 'p. 34', 'Cometa: o «com cabelo comprido» e a estrela de Belém', 'explicação', C73,
   'O cometa anuncia ruptura da ordem e o nascimento de algo novo; a estrela de Belém pode ter sido um cometa.',
   'cometa, presságio, estrela de Belém, guerra, peste; Giotto, Adoração dos Magos (a estrela de Belém pintada como cometa)',
   'Como um mau presságio, o cometa assinalava a perturbação da ordem estabelecida mas também anunciava o aparecimento de algo novo sob o sol. [...] A palavra cometa vem de kometes, uma palavra grega que significa «com cabelo comprido» (Partridge, 112), referência à cauda do cometa, com aspecto de cabeleira. [...] Especulou-se que a estrela de Belém que anunciou o nascimento de Cristo fosse um cometa de invulgar brilho (Krupp, 307, 314).',
   img=IMG_COM),
 T('COMETA', 'p. 34', 'Conteúdos estranhos ao inconsciente coletivo', 'explicação', C72,
   'Para Jung, o cometa recebe projecções de conteúdos novos que a cultura ainda não consegue integrar; o temido pode ser a semente criativa.',
   'cometa, projecção, OVNI, mudança, inconsciente coletivo, início criativo; Giotto, Adoração dos Magos',
   'Por causa da sua origem nos céus e da sua subitaneidade e brilho, os cometas, como os meteoros e os OVNI’s, são poderosos anzóis de projecções psíquicas. Jung especulou que eles representam «conteúdos estranhos» ao inconsciente colectivo e que se opõem aos valores conscientes da cultura. Por causa da sua estranheza e da sua insinuação de mudança revolucionária, tais conteúdos não podem ser integrados directamente. [...] Assim, os «conteúdos estranhos» que tantas vezes foram temidos podem ser a essência do início criativo (Broad, C1).'),
]

C44 = '4.4. Travessia das Águas, Peregrinação da Vida e Exílio'
C15 = '1.5. Narcisismo, Espelho, Vaidade e Auto-Contemplação da Anima'
C55 = '5.5. Catábase (Descida ao Limbo), Noli Me Tangere, Ressurreição e Assunção'
C63 = '6.3. Natureza Implacável, Ciclos das Estações e Pequenez Humana'
C102 = '10.2. O Puer Aeternus, Infância Divina e Inocência Lúdica'
IMG_OCEANO = ('1. Karen Arm, Sem título (Oceano n.º 1), 1994 [fora do acervo]; '
              '2. Revolvendo o Oceano Leitoso, guache, final do séc. XIX, Uttar Pradesh [fora do acervo]; '
              '3. Ogata Korin, Hatō Zu («Ondas Furiosas»), 1704–9 [fora do acervo]')
IMG_RIO = ('1. Lily Sandover Kngwarreye, Sandover River, 1989 [fora do acervo]; '
           '2. Maruyama Ōkyo, Ambas as Margens do Rio Yodo, 1765 [fora do acervo]; '
           '3. O Nilo personificado, Livro dos Mortos de Pennesuttawy [fora do acervo]')
IMG_LAGO = 'Georgia O’Keeffe, Lago George, 1922 [fora do acervo]'
IMG_REM = 'Hiroshige, Paisagem com os Remoinhos em Awa, 1857 [fora do acervo; o acervo tem outras folhas de Hiroshige]'
IMG_QUEDA = 'Hokusai, Queda de Água Amida na Estrada Kiso, da série Uma Excursão de Quedas de Água em Várias Províncias [fora do acervo; o acervo tem outras quedas de água da mesma série]'
IMG_INUND = ('1. O dilúvio num dos primeiros manuscritos cristãos [fora do acervo]; '
             '2. Carimbo sumério com o barco do sobrevivente do dilúvio [fora do acervo]; '
             '3. Pintura de fios huichol, o mito de Watakami [fora do acervo]')
IMG_BOLHA = ('1. Kobo Daishi (Kukai) em Rapaz (Chigo Daishi), rolo japonês do séc. XV [fora do acervo]; '
             '2. Bosch, «Dentro da Bolha do Amor», pormenor do Jardim das Delícias = no acervo: Bosch, O Jardim das Delícias Terrenas')

B2 = [
 T('OCEANO', 'p. 36', 'Três epígrafes do oceano: Conrad, Beston e o Rig Veda', 'poesia', C71,
   'O mar enlouquecido como o fim do mundo, a gaivota com o seu reflexo, e a água sem fundo antes da criação.',
   'oceano, mar, tempestade, criação, água primordial; Hokusai, A Grande Onda de Kanagawa; Turner, Nevasca: Barco a Vapor na Entrada do Porto',
   'Não era um mar severo – era um mar enlouque- cido! Imagino que o fim do mundo será algo assim... Joseph Conrad, The Secret Sharer Numa encantadora tarde de Outono, vi uma linda gaivota branca planando sobre a espiral de espuma, acompanhada do seu reflexo na onda. Henry Beston, The Outermost House Não havia não-existência nem existência, então; não havia o domínio do espaço nem o céu que está além. O que se agitava? Onde? Sob protecção de quem? Havia água, profundamente sem fundo? Rig Veda, 10.129 Hino da Criação',
   img=IMG_OCEANO),
 T('OCEANO', 'p. 36', 'O oceano e as profundezas psíquicas: formas da mesma realidade', 'explicação', C72,
   'Os fósseis vivos do mar são como as energias arcaicas da psique: imutáveis e escondidas no escuro.',
   'oceano, profundezas, inconsciente, memória, maré, lua; Friedrich, Nascer da Lua ao Mar',
   'Sejamos inveterados amantes das zonas interiores ou habitemos perpetuamente junto ao mar, temos uma memória oceânica. Na verdade, são tais as correspondências entre o oceano e as nossas profundezas psíquicas que ambos podem ser formas visíveis e invisíveis da mesma realidade. Num e noutro, coalescem os fluidos subterrâneos e celestiais. As suas regiões mais abissais são largamente impenetráveis. Os «fósseis vivos» do mar, como as energias arcaicas da psique, mantiveram-se em grande parte imutáveis ao longo de milhões de anos, emboscados na gelada escuridão das águas profundas.'),
 T('OCEANO', 'p. 36', 'O oceano, mãe das mães', 'explicação', C94,
   'No fluido do oceano começou a vida; o ego entrega-se ao sono e ao sonho como uma criança embalada pelo mar.',
   'oceano, mãe, origem da vida, berço, sono, sonho, inspiração; Botticelli, O Nascimento de Vênus (a deusa nascida do mar)',
   'Antigo e essencial, o oceano é a nossa mãe das mães, a Grande Esfera no interior de cujo fluído se iniciou a vida e de cujas regiões férteis os primeiros pioneiros audaciosos se precipitaram sobre a areia. [...] Podemos ser embalados como uma criança cósmica no berço dos seus bancos de areia, do mesmo modo que o ego se rende à união universal de sono e sonho.'),
 T('OCEANO', 'p. 36', 'Pequenos vasos de consciência sujeitos à submersão', 'explicação', C63,
   'Como o oceano engole navios, as águas mais fundas da psique podem submergir a consciência; mas o sal amargo pode tornar-se sabedoria.',
   'oceano, naufrágio, submersão, monstro marinho, abismo, sabedoria; Géricault, Scène du déluge; Turner, Nevasca: Barco a Vapor na Entrada do Porto',
   'Somos gotas no vasto mar líquido, e assim como o oceano pode engolir todos os nossos navios titânicos e grandes aviões, também os nossos pequenos vasos de consciência humana estão sujeitos à submersão pelas águas mais profundas da psique. As suas energias vitais podem elevar-se como míticos monstros marinhos: absorvendo-nos, cuspindo-nos, desmembrando-nos. [...] O sal amargo do encontro com profundezas desconhecidas pode ser transmutado em sabedoria.'),
 T('RIO', 'p. 40', 'Bachelard e a Upanixade: o ser em fluxo, entre sonho e vigília', 'poesia', C44,
   'Ninguém se banha duas vezes no mesmo rio; como o peixe entre as margens, a pessoa viaja entre o sonho e a vigília.',
   'rio, fluxo, tempo, sonho, vigília, margens; Patinir, Caronte atravessando o Estige',
   '... é impossível banharmo-nos duas vezes no mesmo rio porque, nos seus recessos mais esconsos, o ser humano já partilha o destino da água que flui ... um ser dedicado à água é um ser em fluxo. Ele morre todos os minutos; algo da sua substância está constantemente a diminuir. Gaston Bachelard, Water and Dreams Como um peixe grande viaja entre ambas as margens, a mais próxima e a mais distante, também uma pessoa viaja entre ambos os estados, o estado do sonho e o estado desperto. Upanixade Brihadaranyaka, Livro IV.3:18',
   img=IMG_RIO),
 T('RIO', 'p. 40', 'Tudo o que vive é como um rio', 'explicação', C44,
   'O rio fala da vida como fluxo e afogamento, e transporta a cabeça de Orfeu num rio de poesia.',
   'rio, fluxo, nascente, foz, Orfeu, poesia, música; Waterhouse, Nymphs Finding the Head of Orpheus (a cabeça de Orfeu levada pelo rio)',
   'O rio fala da vida como fluxo, liberdade, movimento, correntes perigosas, afogamento, partir constantemente, ir até ao fim, inundação, e também restrição, direcção, possessão, transmissão. O rio recorda-nos que nunca podemos escapar à nossa nascente [...] A linguagem é um rio de palavras ... um rio de poesia e de música que transporta a cabeça de Orfeu; os rios cansam-se, são fortes, fluem, cintilam, jorram, são rápidos, suaves, abundantes, brilhantes. Tudo o que vive é como um rio.'),
 T('RIO', 'p. 40', 'O Ganges desce pelo cabelo de Shiva', 'explicação', C55,
   'As águas sagradas são fortes demais para a terra; o cabelo de Shiva suaviza a descida e as cinzas dos antepassados sobem ao céu.',
   'rio, Ganges, Shiva, cabelo, descida, renascimento, purificação, Jordão, batismo',
   'As suas orações tiveram resposta, mas o poder das águas sagradas era demasiado para que a Terra o pudesse suportar, portanto Shiva ofereceu o seu cabelo emaranhado para capturar o rio na sua descida, de modo que a sua chegada à terra pudesse ser suavizada para a humanidade. O rio emergiu do cabelo de Shiva em sete correntes, uma das quais é o Ganges. No submundo, as águas caíram em cascata e fluíram sobre as cinzas dos 60 000, fazendo com que as suas almas se elevassem aos céus.'),
 T('RIO', 'p. 42', 'Morrer é atravessar: as duas margens da mente', 'explicação', C62,
   'A travessia do rio é a passagem para a terra dos mortos e também a viagem entre a margem consciente e a inconsciente.',
   'rio, travessia, Caronte, Estige, morte, margem, inconsciente; Patinir, Caronte atravessando o Estige; Böcklin, A Ilha dos Mortos; Delacroix, A barca de Dante',
   'A par da imagem de renascimento, está a travessia do rio, um antigo símbolo da passagem para a outra margem – a terra dos mortos. Morrer é «atravessar». Na mitologia grega, Caronte transporta os mortos através do rio Estige, no submundo. O rio é uma fronteira entre terras e entre os vivos e os mortos. A travessia é uma transição e uma metáfora da possibilidade de viajar entre as duas margens da mente, a margem consciente e familiar e a margem inconsciente, mais longínqua.'),
 T('LAGO/LAGOA', 'p. 44', 'Bachelard: o lago é um grande olho tranquilo', 'poesia', C15,
   'O lago toma a luz e faz dela um mundo: o mundo já contemplado e representado.',
   'lago, olho, reflexo, contemplação, espelho; Caravaggio, Narciso (o olhar no espelho da água)',
   'O lago é um grande olho tranquilo. O lago toma toda a luz e dela faz um mundo. Através dele, o mundo já é contemplado, já é representado. Ele também poderia dizer: «O mundo é a representação que faço dele.» Gaston Bachelard, Water and Dreams',
   img=IMG_LAGO),
 T('LAGO/LAGOA', 'p. 44', 'O lago, entrada das dimensões inconscientes', 'explicação', C15,
   'Lago e lacuna têm a mesma raiz; à beira da água damos forma ao sonho e à ilusão, e o lago abre-se para o submundo.',
   'lago, lacuna, olho da terra, espelho da alma, terra dos mortos, sonho, ilusão; Caravaggio, Narciso; Waterhouse, Eco e Narciso',
   'É por isso que as palavras «lacuna» e «lago» têm a mesma raiz latina, com o significado de algo omitido ou em falta, um hiato. Para muitos povos, o lago tem sido símbolo da terra dos mortos, da vida que desaparece na substância fluida e na escuridão de outro mundo. [...] À beira da água e observando à superfície, fazemos uma pausa e damos forma ao sonho, à reflexão, à imaginação e à ilusão; mas também a outros mundos abaixo e para lá de nós próprios, fazendo com que, simbolicamente, o lago seja a entrada, para o bem e para o mal, das dimensões inconscientes da psique.'),
 T('LAGO/LAGOA', 'p. 44', 'Ninfas do lago e a Dama do Lago', 'explicação', C11,
   'As ninfas do lago atraem para o fundo; a Dama do Lago é benévola com quem respeita as águas femininas e aprisiona Merlin.',
   'lago, ninfa, sedução, afogamento, Dama do Lago, Vivienne, Merlin; Burne-Jones, The Beguiling of Merlin (Vivienne aprisiona Merlin); Waterhouse, Ophelia; Millais, Ofélia',
   'As ninfas e os génios do lago representam, como o próprio lago, um misto de superfície e profundidade, ilusão e realidade. Com as reflexões e fantasias dos anseios do coração, estas criaturas imaginais confundem as suas vítimas, afogando-as nos desejos paradisíacos da mente inconsciente. A Dama do Lago, da lenda arturiana, era benevolente para com os cavalheiros de virtude e compromisso, que respeitavam a sabedoria das águas femininas. Enquanto Vivienne, ela anulava as magias de Merlin, não porque a este lhe faltasse o respeito pela dimensão mágica mas porque a amava demais e acabou por ser aprisionado nela.'),
 T('REMOINHO', 'p. 46', 'Caríbdis: a goela escancarada do maelstrom', 'explicação', C63,
   'O remoinho personificado como cara monstruosa engole e vomita; para a consciência é o aprisionamento no maelstrom da psique.',
   'remoinho, vórtice, Caríbdis, abismo, Odisseia, espiral; Hokusai, A Grande Onda de Kanagawa',
   'O vórtice produzido por estas correntes pode parecer criar uma fenda, desvanecendo-se em profundezas imensuráveis, puxando todas as coisas para o vazio para as vomitar em seguida. Por essa razão, o remoinho é muitas vezes personificado como uma cara monstruosa. Na Odisseia de Homero, o remoinho Caríbdis engole o mar na «goela escancarada» do seu funil, expondo a areia negra do fundo do abismo, e então vomita-a «como um caldeirão fervendo sobre uma fogueira intensa» (Homero, 217), sugerindo o que ainda pode ser, para a consciência, o aprisionamento no maelstrom da psique.',
   img=IMG_REM),
 T('REMOINHO', 'p. 46', 'Poe: a ponte estreita entre o Tempo e a Eternidade', 'explicação', C55,
   'O maelstrom funciona como iniciação: no centro do funil Poe acha a passagem do pavor à esperança.',
   'remoinho, maelstrom, iniciação, centro, portal, submundo, Poe',
   'Muitos mitos náuticos combinam os aspectos benignos e violentos do remoinho, fazendo com que o caótico maelstrom (da palavra holandesa para «corrente em rodopio») funcione como uma iniciação e o centro do vórtice revele uma visão normalmente escondida das percepções humanas. [...] Poe descreve um estado de tranquila inteligibilidade no centro do funil, uma transição do pavor para a esperança, descobrindo no precipício uma «ponte estreita e pouco firme que ... é o único caminho entre o Tempo e a Eternidade».'),
 T('QUEDA DE ÁGUA', 'p. 48', 'A queda de água de Amida e o halo do Buda', 'explicação', C63,
   'Na gravura de Hokusai a queda de água tem a forma do halo de Amida, e as figuras humanas são mínimas diante da natureza.',
   'queda de água, cascata, halo, Amida, sublime, pequenez humana; Hokusai, Pilgrims at Kirifuri Waterfall; Hokusai, Yōrō Waterfall in Mino Province (da mesma série)',
   'A gravura em madeira de Hokusai representa uma queda de água cujo nome, Amida, reflecte a semelhança entre o desfiladeiro redondo da queda de água e o halo luminoso de Amida, o Buda que preside ao Paraíso Ocidental',
   img=IMG_QUEDA),
 T('QUEDA DE ÁGUA', 'p. 48', 'O profundo chama pelo profundo', 'explicação', C63,
   'A queda de água é movimento eterno que gera vida e morte; podemos ser destruídos sob o peso das águas.',
   'queda de água, catarata, submundo, mudança, salmo, dragão, yin; Hokusai, Rōben Waterfall at Ōyama',
   'A queda de água tem sido imaginada como uma corrente que alimenta os domínios sombrios do submundo e que dá a volta para emanar de novo das íngremes alturas.'),
 T('INUNDAÇÃO/DILÚVIO', 'p. 50', 'Dilúvios dentro de nós', 'explicação', C73,
   'Os dilúvios assustam porque anunciam forças semelhantes dentro de nós: afectos e ansiedades que submergem o ego.',
   'dilúvio, inundação, afecto, ansiedade, inconsciente, ego, emoção coletiva; Michelangelo, O Dilúvio Universal; Géricault, Scène du déluge; Turner, O Dilúvio',
   'Os dilúvios são particularmente assustadores porque anunciam forças imprevisíveis, de natureza semelhante, dentro de nós. Tempos de grande tensão ou de mudança, quando a consciência pode ser submersa por ansiedades e afectos que nos inundam.',
   img=IMG_INUND),
 T('INUNDAÇÃO/DILÚVIO', 'p. 50', 'Sobreviver ao dilúvio: sonhos, avisos e a arca', 'explicação', C72,
   'Os mitos dizem que se sobrevive ao dilúvio dando atenção a visões e sonhos e abrigando-se num recipiente; o renascimento começa pelo mais pequeno pedaço de matéria.',
   'dilúvio, arca, sonho, visão, aviso, renascimento; Watts, Depois do Dilúvio; Turner, Light and Colour – The Morning after the Deluge',
   'Os mitos dizem-nos que a sobrevivência a um dilúvio depende da clarividência, da astúcia ou da sorte, da atenção aos avisos que vêm de fontes pouco comuns como visões ou sonhos; também nos dizem que depende do abrigo em recipientes isolantes.'),
 T('INUNDAÇÃO/DILÚVIO', 'p. 50', 'A alquimia do dilúvio: dissolver o que já não serve ao self', 'explicação', C71,
   'O dilúvio dissolve as estruturas psíquicas que já não servem a integridade do self e preserva, como numa arca, as que ainda servem.',
   'dilúvio, alquimia, dissolução, self, arca, Nilo, criação, recomeço',
   'A alquimia intuía na imagem do dilúvio a dissolução das estruturas psíquicas que já não servem a integridade do self, e a preservação do self, como numa arca, daquelas que ainda a servem (Edinger, 81).'),
 T('INUNDAÇÃO/DILÚVIO', 'p. 50', 'Dylan Thomas: e o dilúvio floresce agora', 'poesia', C55,
   'Dylan Thomas (Prólogo): também se é inundado pela exuberância do momento criativo; a arca canta ao sol.',
   'dilúvio, arca, criação, alegria, Verão',
   'A minha arca canta ao sol Para o final do Verão ao ritmo de Deus E o dilúvio floresce agora.'),
 T('BOLHA', 'p. 52', 'O Tao Te Ching: algo informe mas completo', 'poesia', C71,
   'A bolha arquetípica é um nada redondo que é a fonte de tudo, como o Tao antes do céu e da terra.',
   'bolha, Tao, vazio, unicidade, mãe de todas as coisas; Manet, As Bolas de sabão; Millais, Bubbles',
   'Havia alguma coisa informe mas completa Que existia antes do céu e da terra. Quão parada! Quão vazia! Dependente de nada, imutável, Dominando tudo. Infalível. Pode-se pensar nela como a mãe de todas as coisas sob o céu. Não sei o seu nome, Mas chamo-lhe «Significado».',
   img=IMG_BOLHA),
 T('BOLHA', 'p. 52', 'A bolha de sabão e a vida eterna da alma', 'explicação', C102,
   'A bolha leva as crianças ao faz-de-conta e, ao dissolver-se sem vestígio, fala da esperança da alma.',
   'bolha, criança, leveza, imaginação, efemeridade, alma; Manet, As Bolas de sabão; Millais, Bubbles; Bosch, O Jardim das Delícias Terrenas',
   'Como a bolha brilhante de sabão, que logo se dissolve sem deixar vestígios, o símbolo arquetípico da bolha transmite – além da certeza do desaparecimento do corpo – a esperança da vida eterna da alma.'),
]

BLOCOS = {
    1: ('Criação e Cosmo: OVO a COMETA', '14–35', B1),
    2: ('Água: OCEANO a BOLHA', '36–55', B2),
}
