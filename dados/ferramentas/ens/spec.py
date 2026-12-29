import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[

# --- INTRODUÇÃO (Zweig & Abrams) ---

("A sombra pessoal: Jekyll e Hyde",
 C("2.3"), "Cada um de nós contém um Dr. Jekyll e um Mr. Hyde",
 [("Cada um de nós contém um Dr. Jekyll e um Mr. Hyde: uma persona agradável para o uso",
   "que continua a ser um território indomado e inexplorado para a maioria de nós.")],
 {"m":[],"s":["sombra"]},
 []),

("O sonho de Jung com a sombra",
 C("4.1"), "Carl Jung viu em si mesmo a inseparabilidade do ego e da sombra",
 [("Carl Jung viu em si mesmo a inseparabilidade do ego e da sombra, num sonho que",
   "ela ainda é uma luz, a minha única luz.")],
 {"m":[],"s":["sombra"]},
 []),

("A projeção da sombra",
 C("2.4"), "A analista junguiana Marie-Louise von Franz sugere que essa projeção",
 [("A analista junguiana Marie-Louise von Franz sugere que essa projeção é como disparar",
   "até redescobri-las em confrontos desagradáveis com os outros.")],
 {"m":[],"s":["sombra"]},
 []),

("A sombra coletiva na aldeia global",
 C("2.1"), "Hoje em dia, defrontamo-nos com o lado escuro da natureza humana",
 [("Hoje em dia, defrontamo-nos com o lado escuro da natureza humana toda vez que abrimos",
   "O mundo tornou-se um palco para a sombra coletiva.")],
 {"m":[],"s":["sombra"]},
 []),

("Dioniso e a sombra nos tempos antigos",
 C("7.4"), "Em tempos remotos, o ser humano reconhecia as diversas dimensões da sombra",
 [("Em tempos remotos, o ser humano reconhecia as diversas dimensões da sombra: a pessoal,",
   "glorificavam a poderosa e criativa presença do deus da natureza, Dioniso, nos seres humanos.")],
 {"m":["apolo-dioniso"],"s":["sombra"]},
 []),

("O objetivo de encontrar a sombra",
 C("4.1"), "O objetivo de encontrar a sombra é desenvolver um relacionamento progressivo",
 [("O objetivo de encontrar a sombra é desenvolver um relacionamento progressivo com ela e",
   'A sombra é, ao mesmo tempo, aquela coisa horrível que precisa de redenção e o sofrido salvador que pode redimi-la."')],
 {"m":[],"s":["sombra"]},
 []),

# --- ROBERT BLY: A comprida sacola ---

("A comprida sacola que arrastamos",
 C("2.3"), "Falemos primeiro sobre a sombra pessoal",
 [("Falemos primeiro sobre a sombra pessoal. Com um ou dois anos de idade, temos uma",
   "Nossas sacolas já tinham um quilômetro de comprimento!")],
 {"m":[],"s":["sombra"]},
 []),

("A sacola lacrada e Mr. Hyde",
 C("2.3"), "Passamos nossa vida até os 20 anos decidindo",
 [("Passamos nossa vida até os 20 anos decidindo quais as partes de nós mesmos que poremos",
   "qualquer pessoa que veja uma coisa dessas fica aterrorizada!")],
 {"m":[],"s":["sombra"]},
 []),

("A sombra como projetor de cinema",
 C("2.4"), "Quero falar sobre a ligação entre as energias da sombra e o projetor de cinema",
 [("Quero falar sobre a ligação entre as energias da sombra e o projetor de cinema.",
   "podemos recuperar as imagens que guardamos enroladas na lata e projetá-las para os outros ou sobre os outros.")],
 {"m":[],"s":["sombra"]},
 []),

# --- WHITMONT: A evolução da sombra ---

("O sonho da sogra: a sombra projetada",
 C("2.4"), "Este é um exemplo clássico de uma situação que nos é familiar",
 [("Este é um exemplo clássico de uma situação que nos é familiar. Uma paciente de meiaidade queixava-se",
   "Uma projeção sempre embaça a nossa visão da outra pessoa.")],
 {"m":[],"s":["sombra"]},
 []),

("A sombra como bode expiatório",
 C("2.4"), "Peça para um amigo lhe descrever o tipo de personalidade",
 [("Peça para um amigo lhe descrever o tipo de personalidade que ele acha mais desprezível,",
   "todo o mal que deixo de reconhecer dentro de mim mesmo.")],
 {"m":[],"s":["sombra"]},
 []),

# --- VON FRANZ: A percepção da sombra nos sonhos ---

("A sombra nos sonhos",
 C("2.3"), "A sombra não constitui o todo da personalidade inconsciente",
 [("A sombra não constitui o todo da personalidade inconsciente. Ela representa qualidades e",
   "o equivalente psicológico aos trabalhos de Hércules.")],
 {"m":[],"s":["sombra"]},
 []),

("O sonho do casarão inexplorado",
 C("4.1"), "O sonhador era um homem de 48 anos",
 [("O sonhador era um homem de 48 anos que tentava viver para e por si mesmo",
   "ainda não é capaz de ocupá-las.")],
 {"m":[],"s":["sombra","casa"]},
 []),

("A sombra amiga ou inimiga",
 C("2.3"), "Se a sombra se torna nosso amigo ou nosso inimigo depende muito de nós mesmos",
 [("Se a sombra se torna nosso amigo ou nosso inimigo depende muito de nós mesmos.",
   "A sombra só se torna hostil quando é ignorada ou mal compreendida.")],
 {"m":[],"s":["sombra"]},
 []),

# --- JUNG: O problema do mal no nosso tempo ---

("O mal como realidade no nosso tempo",
 C("4.1"), "O mito cristão permaneceu vivo e inalterado durante um milênio",
 [("O mito cristão permaneceu vivo e inalterado durante um milênio",
   "precisamos aprender a conviver com ele, pois ele está aqui e aqui permanecerá.")],
 {"m":[],"s":["sombra"]},
 []),

("Bem e mal relativos: a decisão ética",
 C("4.1"), "De qualquer modo, precisamos de uma nova orientação, de uma melanóia",
 [("De qualquer modo, precisamos de uma nova orientação, de uma melanóia.",
   '"conflito de deveres".')],
 {"m":[],"s":["sombra"]},
 []),

("O autoconhecimento como resposta ao mal",
 C("4.2"), "A pessoa que deseja ter uma resposta para o problema do mal",
 [("a pessoa que deseja ter uma resposta para o problema do mal, conforme ele se apresenta",
   "o autoconhecimento aprofundado também exige ciência, isto é, psicologia.")],
 {"m":[],"s":["sombra"]},
 [("a pessoa que deseja ter uma resposta","A pessoa que deseja ter uma resposta")]),

("A alma humana esquecida",
 C("4.1"), "Atualmente precisamos da psicologia por razões que envolvem a nossa própria existência",
 [("Atualmente precisamos da psicologia por razões que envolvem a nossa própria existência.",
   "trata-se da alma humana, há muito esquecida.")],
 {"m":[],"s":["sombra"]},
 []),

# --- HILLMAN: A cura da sombra ---

("A cura da sombra: moral e amor",
 C("4.1"), "A cura da sombra é, por um lado, uma questão moral",
 [("A cura da sombra é, por um lado, uma questão moral",
   "descobrir a capacidade de amar até mesmo o mais insignificante desses traços.")],
 {"m":[],"s":["sombra"]},
 []),

("O paradoxo da cura da sombra",
 C("4.1"), "Amar a sombra pode começar com o trazê-la consigo",
 [("Amar a sombra pode começar com o trazê-la consigo, mas isso ainda não é suficiente.",
   "cada um contém apenas um lado da verdade.")],
 {"m":[],"s":["sombra"]},
 []),

("Freud e Jung: o lixo que fertiliza",
 C("4.1"), "A descrição que Freud fez do mundo escuro que encontrou",
 [("A descrição que Freud fez do mundo escuro que encontrou não faz justiça à psique",
   "mostra que se trata de símbolos paradoxais.")],
 {"m":[],"s":["sombra"]},
 []),

# --- CAMPBELL: A barriga da baleia ---

("A barriga da baleia: auto-aniquilação e renascimento",
 C("5.5"), "A idéia de que a passagem do portal mágico é uma transição para uma esfera de",
 [("A idéia de que a passagem do portal mágico é uma transição para uma esfera de",
   "ambas denotam, em linguagem figurada, o ato de centrar e renovar a vida.")],
 {"m":["heroi"],"s":["sombra"]},
 []),

# --- KEN WILBER: Assumindo responsabilidade ---

("Projeção de qualidades negativas",
 C("2.4"), "Assim como a projeção de emoções negativas",
 [("Assim como a projeção de emoções negativas, também a projeção de qualidades negativas",
   "teria respondido apenas que havia mudado de idéia.")],
 {"m":[],"s":["sombra"]},
 []),

("Os dois passos para curar projeções",
 C("4.1"), "Se o primeiro passo para",
 [('Se o primeiro passo para "curar" as projeções da sombra consiste em assumir a',
   "nos recusamos a conceder o benefício de um mínimo da nossa atenção consciente.")],
 {"m":[],"s":["sombra"]},
 []),

# --- PRÓLOGO (Connie Zweig) ---

("O confronto com a sombra na meia-idade",
 C("6.1"), "Na meia-idade, defrontei-me com meus demônios",
 [("Na meia-idade, defrontei-me com meus demônios. Muitas coisas que eu considerava",
   "é uma experiência extraordinária.")],
 {"m":[],"s":["sombra"]},
 []),

# --- KOPP: A narrativa da descida ao inferno ---

("A descida de Dante ao inferno interior",
 C("5.5"), "A meio caminho de sua vida, Dante, na véspera da Sexta-Feira Santa",
 [("A meio caminho de sua vida, Dante, na véspera da Sexta-Feira Santa de 1300, descobre",
   "o castigo o faz sofrer da maneira que ele próprio trouxe para si mesmo.")],
 {"m":["dante"],"s":["sombra"]},
 []),

# --- Introdução: definição da sombra ---

("A sombra: definição e nomes",
 C("2.3"), "A sombra é conhecida por muitos nomes",
 [("A sombra é conhecida por muitos nomes: o eu reprimido, o self inferior",
   "uma personalidade relativamente autônoma no inconsciente, onde fica protegida e oculta.")],
 {"m":[],"s":["sombra"]},
 []),

# --- Introdução: self e sombra ---

("O self fica escondido na sombra",
 C("4.1"), "Tão logo começamos a desenvolver a percepção de porções da personalidade",
 [("tão logo começamos a desenvolver a percepção de porções da personalidade inconsciente, a sombra assume uma forma pessoal",
   'e é só fazendo amizade com a sombra que ganhamos a amizade do self."')],
 {"m":[],"s":["sombra"]},
 [("tão logo começamos","Tão logo começamos")]),

]
