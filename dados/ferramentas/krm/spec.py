import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[

# --- I. Sobre o temor da morte ---

("A morte no inconsciente",
 C("4.1"), "É inconcebível para o inconsciente imaginar um fim real para nossa vida",
 [("É inconcebível para o inconsciente imaginar um fim real para nossa vida na terra e, se a vida tiver um fim,",
   "Portanto, a morte em si está ligada a uma ação má, a um acontecimento medonho, a algo que em si clama por recompensa ou castigo.")],
 {"m":[],"s":[]},
 []),

("A culpa inconsciente diante da morte",
 C("2.3"), "Outro fator a ser compreendido é que não podemos distinguir entre o desejo e a realidade",
 [("Outro fator a ser compreendido é que não podemos distinguir entre o desejo e a realidade, em nosso inconsciente.",
   "A criança, não raro, vê a morte como algo não-permanente, quase não a distinguindo de um divórcio em que pode voltar a ver um dos pais.")],
 {"m":[],"s":[]},
 []),

("O homem não mudou: a morte como medo universal",
 C("4.1"), "A morte constitui ainda um acontecimento medonho, pavoroso, um medo universal",
 [("A morte constitui ainda um acontecimento medonho, pavoroso, um medo universal, mesmo sabendo que podemos dominá-lo em vários níveis.",
   "O que mudou foi nosso modo de conviver e lidar com a morte, com o morrer e com os pacientes moribundos.")],
 {"m":[],"s":[]},
 []),

("O fazendeiro que morreu em casa",
 C("6.3"), "Lembro-me da morte de um fazendeiro, quando eu ainda era criança",
 [("Lembro-me da morte de um fazendeiro, quando eu ainda era criança. Ele caíra de uma árvore e não havia",
   "e os mortos só são removidos de casa antes do sepultamento em casos de doenças infecto-contagiosas.")],
 {"m":[],"s":[]},
 []),

("Morrer é solitário, mecânico e desumano",
 C("6.3"), "Há muitas razões para se fugir de encarar a morte calmamente",
 [("Há muitas razões para se fugir de encarar a morte calmamente. Uma das mais importantes é que, hoje em dia, morrer é triste",
   "mudou apenas nossa aptidão em satisfazê-las.")],
 {"m":[],"s":[]},
 []),

# --- III. Negação ---

("Primeiro estágio: a negação",
 C("2.3"), "Ao tomar conhecimento da fase terminal de sua doença",
 [("Ao tomar conhecimento da fase terminal de sua doença, a maioria dos mais de duzentos pacientes",
   "nem perdendo contato com um médico para ajudá-la \u201ca qualquer momento\u201d, como dizia.")],
 {"m":[],"s":[]},
 []),

("A negação como pára-choque",
 C("2.3"), "A negação funciona como um pára-choque depois de notícias inesperadas",
 [("A negação funciona como um pára-choque depois de notícias inesperadas e chocantes, deixando que o paciente se recupere com o tempo,",
   "Adiar este tipo de conversa não beneficia o paciente, mas serve para nos pôr na defensiva.")],
 {"m":[],"s":[]},
 []),

# --- IV. Raiva ---

("Segundo estágio: a raiva",
 C("2.3"), "Quando não é mais possível manter firme o primeiro estágio de negação",
 [("Quando não é mais possível manter firme o primeiro estágio de negação, ele é substituído por sentimentos",
   "as enfermeiras são alvo constante da raiva dos pacientes.")],
 {"m":[],"s":[]},
 []),

("A raiva como grito de vida",
 C("4.1"), "Pode ouvir o noticiário cheio de reportagens de destruição",
 [("Pode ouvir o noticiário cheio de reportagens de destruição, guerra, incêndios, tragédias, tão distantes dele,",
   "Não esqueçam que estou vivo! Vocês podem ouvir minha voz, ainda não estou morto!\u201d")],
 {"m":[],"s":[]},
 []),

# --- V. Barganha ---

("Terceiro estágio: a barganha",
 C("2.3"), "O terceiro estágio, o da barganha, é o menos conhecido",
 [("O terceiro estágio, o da barganha, é o menos conhecido, mas igualmente útil ao paciente,",
   "e a criança venha a conseguir o que antes lhe fora negado.")],
 {"m":[],"s":[]},
 []),

("A cantora de ópera e o casamento do filho",
 C("6.3"), "O paciente em fase terminal usa do mesmo expediente",
 [("O paciente em fase terminal usa do mesmo expediente. Graças a experiências anteriores,",
   "foi logo dizendo: \u201cNão se esqueça de que tenho outro filho!\u201d")],
 {"m":[],"s":[]},
 []),

# --- VI. Depressão ---

("Quarto estágio: a depressão",
 C("2.3"), "Quando o paciente em fase terminal não pode mais negar sua doença",
 [("Quando o paciente em fase terminal não pode mais negar sua doença, quando é forçado a submeter-se",
   "O custo elevado desses tratamentos e hospitalizações tem obrigado muitos pacientes a venderem suas únicas posses,")],
 {"m":[],"s":[]},
 [("a venderem suas únicas posses,","a venderem suas únicas posses.")]),

("Os dois tipos de depressão",
 C("4.1"), "Se eu tentasse diferenciar estes dois tipos de depressões",
 [("Se eu tentasse diferenciar estes dois tipos de depressões, classificaria a primeira como uma depressão reativa",
   "e a segunda como uma depressão preparatória. A primeira é de natureza diferente e deve ser tratada diversamente da segunda.")],
 {"m":[],"s":[]},
 []),

("A depressão preparatória: o silêncio",
 C("4.1"), "Quando a depressão é um instrumento na preparação da perda iminente",
 [("Quando a depressão é um instrumento na preparação da perda iminente de todos os objetos amados,",
   "ou apenas por um silencioso \u201csentar-se ao lado\u201d.")],
 {"m":[],"s":[]},
 []),

# --- VII. Aceitação ---

("Quinto estágio: a aceitação",
 C("6.3"), "Um paciente que tiver tido tempo necessário",
 [("Um paciente que tiver tido tempo necessário (isto é, que não tiver tido uma morte súbita e inesperada)",
   "como um recém-nascido, mas em sentido inverso.")],
 {"m":[],"s":[]},
 []),

("Aceitação não é felicidade",
 C("4.1"), "Não se confunda aceitação com um estágio de felicidade",
 [("Não se confunda aceitação com um estágio de felicidade. É quase uma fuga de sentimentos.",
   "um olhar, um recostar no travesseiro podem dizer mais do que muitas palavras \u201cproferidas\u201d.")],
 {"m":[],"s":[]},
 []),

("Lutar contra a morte dificulta a aceitação",
 C("4.1"), "quanto mais se debatem para driblar a morte inevitável",
 [("quanto mais se debatem para driblar a morte inevitável, quanto mais tentam negá-la,",
   "mais difícil será alcançar o estágio final de aceitação com paz e dignidade.")],
 {"m":[],"s":[]},
 [("quanto mais se debatem","Quanto mais se debatem")]),

("A senhora que queria morrer em paz",
 C("6.3"), "Dias mais tarde, quando conversávamos em circunstâncias mais favoráveis",
 [("Dias mais tarde, quando conversávamos em circunstâncias mais favoráveis, era visível que se cansava",
   "e ela balançou a cabeça agradecida quando a deixei só.")],
 {"m":[],"s":[]},
 []),

# --- VIII. Esperança ---

("A esperança persiste em todos os estágios",
 C("4.1"), "A única coisa que geralmente persiste, em todos estes estágios, é a esperança",
 [("A única coisa que geralmente persiste, em todos estes estágios, é a esperança.",
   "que deve ter se sentido como sendo o escolhido para desempenhar um papel especial na vida.")],
 {"m":[],"s":[]},
 []),

]
