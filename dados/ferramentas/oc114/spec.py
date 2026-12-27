# Trechos de "Resposta a Jó" (C. G. Jung, OC 11/4, Vozes, ed. digital 2013, trad. Pe. Dom Mateus Ramalho Rocha).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = nº do parágrafo inteiro ou (nº, 'começo', 'fim'); '' = desde o início ou até o fim.
# Trocas = [(como está, como fica)]: só colchetes (maiúscula nova ou referente) e erros evidentes de impressão.
C=lambda n:next(l.strip() for l in open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# Ao leitor benévolo
('Verdades físicas e verdades psíquicas','7.4','Uma crença comum é um fato em si: existe como realidade psíquica, mesmo quando é impossível no mundo físico.',[(3,'O conceito de “físico” não constitui','')],{},[]),
('Os enunciados religiosos como confissão da alma','7.4','O que se diz do sagrado chega por imagens; não sabemos o quanto elas alcançam o objeto de que falam.',[(5,'A alma é um fator autônomo','seu objeto transcendental.')],{},[]),
('Imagens antropomórficas, arquétipos numinosos','7.2','A razão pode criticar as imagens de Deus, mas não o fundamento emocional em que elas assentam.',[(6,'Embora todo o nosso universo','nunca refutar.')],{},[]),
('As representações mitológicas têm vida própria','7.2','Os temas dos mitos não são inventados: são percebidos por dentro, como nos sonhos, e se comportam como sujeitos.',[(8,'Ainda que os enunciados da consciência','leis próprias.')],{},[]),
# Resposta a Jó
('Jó e o Deus contraditório','7.1','A bondade ao lado da crueldade, a criação ao lado da destruição: a imagem de Deus antes de refletir sobre si mesma.',[12],{},[]),
('O afeto que fere e se torna conhecimento','4.1','Fugir da emoção não a dissolve; é deixando-se afetar que a cegueira vira conhecimento.',[14],{},[]),
# I
('Jó põe a mão sobre a boca','5.2','Diante do poder infinito, o silêncio é a única resposta que resta a quem foi quase aniquilado.',[16,17,18,19],{},[]),
('Javé, perseguidor e defensor de Jó','2.4','Jó não divide Deus em dois: procura no próprio perseguidor o seu advogado.',[21],{'s':['sombra']},[]),
('Zeus é uma figura, Javé uma personalidade','8.1','Zeus governa de longe e pouco quer dos homens; Javé precisa deles e por isso se irrita.',[(22,'Mas os caprichos imprevisíveis','')],{},[('Mas os caprichos','[O]s caprichos')]),
('Só existir quando há um objeto que confirme','1.5','Quem não reflete sobre si depende do olhar e do louvor do outro para saber que existe.',[(36,'O caráter que então se delineia','A moralidade pressupõe a consciência.')],{},[('O caráter que então se delineia','O caráter [de Javé] que então se delineia')]),
# II
('O Criador precisa da consciência humana','7.1','O ser só vale na medida em que alguém o percebe: a criatura é o espelho de que o Criador necessita.',[(37,'Quanto maior é a ressonância','ele se tornasse consciente.')],{},[('ressonância de seu poder','ressonância de seu [de Javé] poder')]),
('O arco-íris e a aliança com Noé','7.3','O arco-íris lembra ao próprio Deus o pacto e o adverte contra a tentação de outro dilúvio.',[(39,'Ele propôs ao ancestral Noé','')],{'s':['nuvem']},[('Ele propôs ao ancestral','[Javé] propôs ao ancestral')]),
('A aposta com Satanás e a dúvida de Javé','4.1','Um pensamento de dúvida basta para que o servo fiel seja entregue à prova.',[(41,'','no caso de vir a consultá-la.')],{},[]),
('A luz pequena e concentrada do homem','2.4','Por ser fraco, o homem precisa refletir; o Onipotente, que não encontra obstáculo, não aprende a fazê-lo.',[(41,'Como já indicamos acima, por causa','explicasse o comportamento de Javé.')],{},[('Como já indicamos acima, por causa','[P]or causa')]),
('O sofrimento que dá a Jó um saber maior','5.2','Aquele que é torturado sem merecer passa a conhecer de Deus o que o próprio Deus ignora.',[(45,'O sofrimento absurdo de Jó','o próprio Deus não tinha.')],{},[]),
('O pensamento de dúvida é Satanás','2.4','Quem precisa proclamar o próprio poder fala, no fundo, com a sua dúvida.',[(50,'A ênfase colocada em sua onipotência','trabalho de sapa.')],{'s':['sombra']},[('colocada em sua onipotência','colocada [por Javé] em sua onipotência')]),
('Javé projeta em Jó o próprio rosto','2.4','O adversário temido é o próprio rosto, visto com um olhar crítico no outro.',[(55,'Javé projeta sobre Jó','')],{'s':['sombra']},[]),
('Satanás escondido atrás de Jó','2.4','Combate-se um espantalho para não reconhecer o contendor que se traz no próprio seio.',[63],{'s':['sombra']},[('Jó é desafiado, como','Jó é desafiado [por Javé], como')]),
('Javé e o lado sombrio projetado','2.4','Quem projeta o seu lado escuro permanece inconsciente dele, à custa do outro.',[(67,'Javé tudo pode','')],{'s':['sombra']},[]),
('Agora os olhos de Jó veem Javé','5.2','Jó conhecia Deus por ouvir dizer; a experiência direta lhe tira a imagem do senhor benevolente e justo.',[68,69,70,71,72,73,74,75],{},[]),
('O simbolismo animal dos deuses','3.1','A forma animal do deus fala de um poder que age sem se conhecer.',[76],{},[]),
('Jó, juiz da divindade','7.3','Ao humilhar o homem com o seu poder, Javé enuncia o próprio julgamento.',[(81,'Os discursos de Javé têm',''),82],{},[('satisfacão','satisfação')]),
# III
('Sofia, companheira da criação','7.1','Antes do mundo, uma sabedoria feminina já brincava na presença do Criador.',[(85,'Refiro-me à ideia da',''),86,87,(89,'','eu estava lá,'),90],{},[]),
('A Sabedoria fala como árvore e mãe','9.4','Cedro, cipreste, palmeira, videira: a Sabedoria cresce como árvore e se diz mãe do puro amor.',[(91,'A sabedoria diz, falando',''),92,93,94,95,97,98,99,101,103,104,(105,'A Sabedoria se apresenta','quanto foi criado.')],{'m':['grande-mae'],'s':['arvore','mae']},[]),
('A Sabedoria, cidade-mãe e árvore sagrada','9.4','As árvores da Sabedoria são as mesmas da deusa-mãe e da deusa do amor.',[(106,'','que morrem prematuramente.')],{'m':['grande-mae'],'s':['arvore','cidade','mae']},[]),
('Sofia, artífice do mundo e guia das almas','7.4','Espírito amigo dos homens, a Sabedoria tudo penetra e conduz as almas à imortalidade.',[107],{},[]),
('Javé se lembra de Sofia','1.1','A injustiça contra Jó obriga Deus a refletir; para isso, ele precisa recordar a Sabedoria esquecida.',[(119,'Ele se recorda de um ser feminino','')],{},[('Ele se recorda','[Javé] se recorda')]),
('Caim e Abel, cópias de um drama celeste','2.5','O fratricídio repete na terra um prólogo já vivido no céu: Caim traz a imagem de Satanás; Abel, a do filho fiel.',[(120,'Numa espécie de correspondência','')],{'m':['cain-abel']},[('Numa espécie de correspondência, estava','[E]stava')]),
('As águas de cima e as águas de baixo','7.1','No dia em que as águas se separam, o Criador não elogia a sua obra: a cisão já está no início.',[(121,'O próprio Criador que achava boa','caráter metafísico.')],{'s':['agua']},[]),
('A serpente do paraíso, mais sábia que o homem','7.1','A serpente parece surgir antes do homem e mais consciente do que ele; por isso virou símbolo do espírito.',[(121,'o Criador, contrariando','identificado com o nous).')],{'s':['serpente']},[('o Criador, contrariando','[O] Criador, contrariando'),(' (τὸ πνευματι χώτατον ζῷον)',' [...]')]),
('Lilith e Eva, as duas mulheres de Adão','2.4','Ao lado de Eva, a lenda põe Lilith, uma Sofia satânica: também o homem tem duas mulheres, como o seu modelo celeste.',[(121,'Uma saga surgida posteriormente','ao povo de Israel.')],{'s':['serpente']},[]),
('Lúcifer e a independência do homem','4.1','Satanás provoca no homem a autonomia, e seus anjos lhe ensinam as ciências e as artes.',[(122,'Enquanto as criaturas inconscientes','“Lúcifer”!)')],{},[]),
('A perfeição estéril e a integralidade','4.5','O inacabado traz os germes do que ainda pode crescer; o perfeito já não tem para onde ir.',[(122,'De fato, da mesma forma que a integralidade','')],{},[('De fato, da mesma','[D]a mesma')]),
('Sofia e o hierógamos eterno','1.4','Da união de Deus com a Sabedoria nasceram os mundos; dela virá também o desejo de tornar-se homem.',[(126,'Ela é a “artífice”','quer tornar-se homem.')],{},[('Ela é a “artífice”','[Sofia] é a “artífice”')]),
# IV
('Maria, a segunda Eva e a nova Sofia','9.1','Na nova criação, a mulher vem primeiro: Maria reúne a Eva sem mancha e a Sabedoria que ama os homens.',[(127,'Assim é que a aproximação','')],{'m':['grande-mae'],'s':['mae','serpente']},[('Assim é que a aproximação','[A] aproximação')]),
# V
('Abel, esboço do Homem-Deus','9.2','No filho bom que morre cedo já se desenha, imperfeito, o Filho que virá.',[(130,'','gerado de Maria.')],{'m':['cain-abel']},[]),
('O acontecimento eterno que se repete no tempo','6.1','O que existe fora do tempo aparece na história como repetição irregular: os irmãos inimigos voltam em toda parte.',[131],{'m':['cain-abel']},[('individuais è ocasionais','individuais e ocasionais')]),
('O que significa Deus tornar-se homem','9.3','A encarnação é uma nova criação: não muda o mundo, muda o próprio Deus.',[(133,'Tenhamos bem presente','é tornar-se homem.')],{},[]),
# VI
('A consciência que percebe sem refletir','7.2','Perceber não é ainda refletir: age-se às cegas quando o sujeito não se inclui no que vê.',[(144,'Parece que a sua consciência','')],{},[('Parece que a sua consciência','Parece que a sua consciência [a de Javé]')]),
('Javé se faz homem porque Jó o superou','9.3','A injustiça feita à criatura precisa ser reparada: o Criador se renova porque foi moralmente vencido.',[146],{},[]),
('Abel e o deus que morre cedo','9.2','O breve destino de Abel antecipa o do deus que morre jovem e o do Deus feito homem.',[(147,'Abel não é, a rigor','mais dedicado ao pai.'),(147,'O breve desenrolar','')],{'m':['cain-abel']},[]),
# VII
('O nascimento de Cristo e o nascimento do herói','9.1','Anúncio, virgem, perseguição, fuga, berço modesto: o nascimento de Cristo segue o modelo antigo do herói.',[149,150],{'m':['heroi'],'s':['heroi']},[(' (F ! G)',' [...]')]),
('O grito na cruz, resposta a Jó','5.3','Na cruz, Deus prova o que fez Jó sofrer: é aí que Jó recebe a sua resposta.',[(153,'','em toda a sua dimensão.')],{'s':['cruz']},[]),
('O mito não é ficção','7.2','Uma vida mítica não é uma vida falsa: é uma vida em que o arquétipo se cumpre.',[(154,'O mito, porém, não é ficção','')],{},[]),
# VIII
('A queda de Satanás como um raio','7.3','Cristo vê Satanás cair: Deus se separa do seu filho tenebroso, que conserva o domínio sobre a terra.',[(156,'Viu Satanás cair do céu','diretamente ao inferno.')],{'s':['raio']},[('Viu Satanás cair','[Cristo viu] Satanás cair')]),
('“Não nos deixeis cair em tentação”','4.1','Mesmo confiando no Pai, Cristo inclui na oração uma advertência cautelosa.',[(157,'Embora Cristo deposite','mas nos livre dele.')],{},[]),
# X
('A cruz e o conflito dos opostos','5.3','Entre o ladrão que sobe e o que desce, a cruz mostra a antinomia que o homem é chamado a suportar.',[(165,'O fato de a ética cristã nos levar','se realiza nele.')],{'s':['cruz','espada']},[]),
# XI
('A visão de Ezequiel: duas quaternidades','7.6','O profeta vê uma figura de totalidade com rosto de homem, como as que ainda hoje surgem espontaneamente.',[(171,'A primeira grande visão é constituída','')],{'m':['self-mandala'],'s':['mandala']},[('A primeira grande visão é constituída','A primeira grande visão [de Ezequiel] é constituída')]),
('Os quatro serafins e os quatro evangelistas','7.6','Os quatro seres ao redor do trono tornam-se os emblemas dos evangelistas e exprimem a totalidade de Cristo.',[173],{'m':['self-mandala']},[('num prefiguração','num[a] prefiguração')]),
('A queda dos anjos e a inflação da consciência','3.3','Os anjos ensinam as ciências e geram gigantes: a consciência cresce demais, e o inconsciente responde com o dilúvio.',[175],{'s':['anjo']},[]),
('O Hades de Henoc, dividido em quatro','7.6','Três regiões escuras e uma luminosa: o mundo dos mortos desenha uma mandala.',[(177,'O mundo inferior, que é',''),178],{'m':['self-mandala'],'s':['mandala']},[('O mundo inferior, que é','O mundo inferior [no livro de Henoc], que é'),]),
('Os quatro pontos cardeais e a água batismal','4.4','A viagem de Henoc e a bênção da água traçam a mesma figura: o quatro reunido em torno de um centro.',[(182,'ele o incita a fazer',''),(183,'ainda hoje, no rito','')],{'m':['self-mandala'],'s':['mandala','agua','cruz']},[('ele o incita a fazer','[O inconsciente] incita [Henoc] a fazer'),('ainda hoje, no rito','[A]inda hoje, no rito')]),
('“Eu sei que meu defensor está vivo”','7.3','Jó apela a um defensor que ainda não tem rosto; a tradição cristã o reconhecerá em Cristo.',[(190,'O próprio Jó pressente','')],{},[('algo de semelhante, ao confessar','algo de semelhante [à exaltação divina de Henoc], ao confessar')]),
# XII
('Cristo mediador entre Deus e o homem','7.6','Humano e divino, o mediador é representado por símbolos de totalidade, como a cruz e o Tetramorfo.',[(196,'Cristo se apresenta','o Tetramorfo).')],{'m':['self-mandala'],'s':['cruz']},[]),
('O Espírito e a encarnação continuada','9.3','Com o Paráclito, o divino passa a nascer também no homem comum, que participa do lado obscuro do mundo.',[(198,'Este Espírito da verdade e do conhecimento','Homem-Deus.'),(199,'A futura inabitação','lado obscuro do mundo.')],{},[('da verdade e do conhecimento é o','da verdade e do conhecimento [o Paráclito] é o')]),
('O Anticristo, contrapartida da luz','2.4','Quando Deus se encarna só em seu aspecto luminoso, o lado excluído retorna como o seu contrário.',[(199,'O que era apenas um pressentimento','seguido pelo Anticristo.'),(200,'E eis que Ele envia agora','')],{'s':['sombra']},[('E eis que Ele envia','E eis que [Deus] envia')]),
# XIII
('João e a revelação que compensa','7.2','Quem se convence de ser perfeito provoca, no inconsciente, uma visão contrária.',[(204,'João está por demais convencido','')],{},[('João está por demais convencido do que afirma','João [autor das Cartas] está por demais convencido do que afirma')]),
('O trono de pedra e o mar de cristal','7.2','No Apocalipse, a divindade já não tem rosto humano: é pedra, vidro e cristal, cercada de olhos.',[(213,'aquele que está sentado no trono','no mar do inconsciente.')],{'s':['pedra','olho']},[('aquele que está sentado no trono','[A]quele que está sentado no trono [do Apocalipse]')]),
('O Cordeiro colérico e os sete selos','7.3','O manso Cordeiro volta como carneiro iracundo: a raiva reprimida irrompe em forma de revelação.',[214],{'s':['sombra']},[('Segue-se a abertura do livro','Segue-se [no Apocalipse] a abertura do livro')]),
('A mulher vestida de Sol','9.4','Sol, lua e estrelas reunidos numa mulher: dela nasce a consciência, e a ela retorna.',[(216,'surge no céu',''),(217,'A visão é introduzida','')],{'m':['grande-mae'],'s':['sol','lua','estrela','mae','mar']},[('surge no céu','[S]urge no céu')]),
('Apolo e Leto na visão de João','7.2','O que a consciência rejeita como pagão reaparece no inconsciente com toda a força.',[(219,'O fato de que João, ao descrever','diferencia os seus objetos.')],{'s':['crianca']},[]),
('Cristo como símbolo do si-mesmo','9.3','Cristo só pôde comover os homens porque exprimia algo que já vivia no inconsciente deles.',[(219,'Para o fiel cristão, Cristo representa','Cristo com o homem.')],{'m':['self-mandala']},[]),
('O menino divino e a primavera','10.2','A beleza da criança divina é a manhã de primavera depois do inverno.',[(221,'A beleza encantadora e primaveril','')],{'m':['puer'],'s':['crianca']},[]),
('O filho do Sol e da Lua','1.2','Nascido do dia e da noite, o menino poderia ter unido o amor e a vingança.',[(222,'Como totalidade, o si-mesmo','autoridade moral.'),(222,'o menino recém-nascido deveria','equilibrante.')],{'m':['self-mandala'],'s':['sol','lua','crianca','sombra']},[('o menino recém-nascido deveria','[O] menino recém-nascido [do Apocalipse] deveria')]),
('O olhar da velhice para o longe','6.1','Na tarde de uma vida longa, o olhar deixa o cotidiano e alcança os séculos.',[(223,'In confinio mortis','datam de séculos.')],{'m':['senex'],'s':['velho']},[]),
# XIV
('Babilônia, o avesso de Sofia','2.3','A luxúria reprimida volta como cidade prostituta; destruí-la é apagar também a alegria de viver.',[(228,'A parte principal desta cena','')],{'s':['cidade']},[('A parte principal desta cena','A parte principal desta cena [do Apocalipse]')]),
('A nova Jerusalém, esposa do Cordeiro','1.2','A cidade quadrada, de ouro e de cristal, desce do céu como noiva.',[233],{'s':['cidade','quadrado','pedra','arvore','agua']},[]),
('O círculo do céu e o quadrado da terra','7.6','Na cidade celeste, o círculo e o quadrado, o céu e a terra, Deus e Sofia voltam a ser um.',[(234,'Esta visão final que','')],{'m':['self-mandala','androgino'],'s':['circulo','quadrado','cidade','pedra','olho']},[('Esta visão final que','Esta visão final [a da nova Jerusalém] que')]),
# XV
('As virtudes de João e os afetos represados','2.3','Quem vive só de virtudes acumula, sem perceber, a irritação que depois explode.',[(236,'A “Revelação” [Apocalipse]','virtuoso crônico.')],{'s':['sombra']},[]),
('Deus pode ser amado e deve ser temido','7.3','Um mar de graça que se choca com um lago de fogo: ao evangelho do amor junta-se o do temor.',[239,(240,'Deus tem dois aspectos terríveis','')],{'s':['fogo']},[]),
# XVII
('Entre dois deveres, o terceiro que o sonho traz','4.3','Quando a consciência não vê saída, o inconsciente pode oferecer um símbolo que une os contrários.',[(245,'A natureza paradoxal de Deus','dos mais frequentes.')],{'s':['quadrado','crianca']},[]),
('A pedra, filha da união dos contrários','1.2','Pedra, homúnculo ou filho da Sabedoria: os alquimistas deram muitos nomes ao que nasce dos opostos.',[(245,'Na verdade, o material específico','relação com o Apocalipse).')],{'s':['pedra']},[('Na verdade, o material','[O] material')]),
('O Deus que quer e não quer ser homem','7.1','O inconsciente deseja chegar à luz e prefere permanecer no escuro: o conflito que o homem deve harmonizar.',[247],{},[]),
('Deus nasce na alma: a visão de Mestre Eckhart','9.3','A criança divina habita cada um: Deus não é feliz sozinho em sua divindade.',[(248,'João é uma criatura humana','')],{'s':['crianca']},[('João é uma criatura humana','João [autor do Apocalipse] é uma criatura humana')]),
('O puer aeternus, claro e escuro','10.2','A criança que reúne os contrários nasce do homem maduro, não da infância que gostaríamos de prolongar.',[(249,'Aquele homem superior e perfeito','gostaríamos de continuar sendo.')],{'m':['puer'],'s':['crianca']},[]),
# XVIII
('Saber o que se faz','7.4','A vida quer a pessoa inteira, com ou contra a sua vontade; não saber não serve de desculpa.',[(252,'Qualquer que seja o significado da totalidade','')],{'m':['self-mandala']},[]),
('De cabeça erguida ou arrastado pelo destino','4.3','A meta é a mesma: muda apenas se caminhamos até ela ou se somos levados.',[(253,'','(numes) do destino.')],{},[]),
('O poder nas mãos e a taça da ira','7.3','Com um poder quase divino nas mãos, o homem já não pode alegar pequenez nem continuar cego.',[254],{},[]),
# XIX
('A Assunção: a esposa no tálamo celeste','5.5','A entrada de Maria no céu retoma as núpcias do Cordeiro e a lembrança de Sofia.',[(255,'Há muito tempo se sabia','')],{'m':['grande-mae'],'s':['mae']},[]),
('A Assunção e o anseio de paz','5.5','O dogma dá uma imagem consoladora à esperança de que os contrários se equilibrem.',[(263,'O novo dogma exprime','expressão consoladora.')],{},[('O novo dogma exprime','O novo dogma [da Assunção] exprime')]),
('A psique é uma realidade','7.4','Perguntaram a Jung se Deus existe; ele responde pela realidade da psique, que não é física nem por isso menos real.',[(260,'já me perguntaram tantas','do ponto de vista físico.')],{},[('já me perguntaram','[J]á me perguntaram')]),
('A individuação: da glande ao carvalho','7.4','Crescer sem saber é natureza; crescer sabendo pede símbolos que unam o que a lógica separa.',[(264,'Este acontecimento metafísico','')],{'m':['self-mandala'],'s':['crianca']},[('Este acontecimento metafísico é','Este acontecimento metafísico [a encarnação do menino divino no homem] é'),('filosofia harmética','filosofia hermética')]),
('A luz que brilha nas trevas e as compreende','1.2','Quando consciência e inconsciente se confrontam, a luz não vence o escuro: passa a compreendê-lo.',[265],{'s':['sol','lua']},[]),
('O si-mesmo e a imagem de Deus','7.6','No inconsciente há um centro que se parece com a imagem de Deus: só é verdadeiro para nós o que atua em nós.',[266],{'m':['self-mandala']},[]),
# XX
('O iluminado continua sendo homem','4.2','Mesmo quem foi tocado pelo divino permanece um eu limitado, diante do ilimitado que o habita.',[(267,'Com a inabitação da terceira pessoa','')],{},[]),
]
