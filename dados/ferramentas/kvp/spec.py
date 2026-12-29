import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# --- Cap. Qual é o meu tema? ---
('Vítima e agressor no dia a dia','2.5','O tema "vítima e agressor" não trata de violência extrema, mas da dinâmica cotidiana entre poder e impotência, que envolve medo, agressão e autoestima.',[('No dia a dia, sempre há vítimas e sempre há agressores.','delegá-las a')],{},[]),

('O tema da vítima e do agressor','4.1','Poder e impotência são vividos no dia a dia; é preciso investigar onde cada um de nós assume qual papel — mesmo na sombra.',[('O tema \u201cvítima e agressor\u201d trata, de muitas maneiras, das relações entre poder e impotência,','delegá-las a')],{},[]),

# --- Cap. Barba Azul ---
# --- Cap. Barba Azul ---
('A barba azul e a sedução do poder','2.5','A barba era estranha, mas a riqueza seduz: quem aceita o poder do agressor perde o contato consigo.',[('A cor da barba é incomum, tem algo de fantasmagórico','nós nos identificamos com o agressor.')],{},[]),

('Quebrar o tabu é o passo decisivo','4.3','O quarto proibido é o que a vítima tem de encarar; quebrar o tabu exige toda a personalidade — e muda completamente a vida.',[('A esposa de Barba Azul está muito impaciente','para provocar a mudança extraordinária')],{},[]),

('Matar o Barba Azul interior','4.1','A destrutividade não se redime: combate-se com agressão delimitada, no momento certo, também dentro de si.',[('A destrutividade costuma ser eliminada com uma frequência muito maior','combatida de forma muito delimitada e agressiva no momento certo.')],{},[]),

# --- Cap. Agressão e raiva ---
('O que é agressão','2.5','Ir em direção, abordar, enfrentar: a agressão começa pacífica e só se torna violência quando há intenção hostil.',[('A princípio, a palavra apresenta um aspecto intencional','evidentemente, destrutivo.')],{},[]),

('Fantasias de raiva são criativas','7.1','Na raiva, o olho interior projeta filmes vingança; deixá-los correr alivia, e reprimi-los é pior que tê-los.',[('Fantasias de raiva são sequências mais ou menos visíveis de imagens','o quão criativo você é em suas fantasias de raiva.')],{},[]),

('Agressão como redefinição de limites','4.3','A primeira função da agressão é demarcar limites; quem não consegue expandir seu espaço definha.',[('A primeira função importante da agressão é o estabelecimento','ampliar um pouco os nossos limites.')],{},[]),

# --- Cap. A fuga para a grandiosidade ---
('A fuga para a grandiosidade','4.1','Na impotência extrema, a pessoa se identifica com uma ideia de grandeza para sobreviver; a vítima grandiosa desiste da vontade de mudar.',[('Pode acontecer que a impotência surja também em uma área da vida','então nada pode mudar.')],{},[]),

('Autocomiseração versus empatia consigo mesmo','4.3','Autocomiseração estabiliza a posição de vítima; empatia verdadeira consigo mesmo permite perceber necessidades e iniciar mudança.',[('Essa autocomiseração é uma forma equivocada de empatia.','a situação se estabiliza.')],{},[]),

# --- Cap. Vítima e sombra de vítima ---
# --- Cap. O agressor, a vítima e os complexos ---
('Vítima e agressor delegam mutuamente','4.1','A vítima delega agressão ao agressor; o agressor delega medo à vítima. Ambos precisam aprender a admitir seu medo e sua agressão.',[('A vítima delega ao agressor a agressão,','admitir e assumir seu medo e sua agressão.')],{},[]),

('O contrafóbico','4.1','O contrafóbico finge não ter medo e é perigoso: transforma quem mostra medo em vítima, subestima situações reais de perigo.',[('\u201cContrafóbico\u201d significa que a pessoa está com medo, mas finge não temer o diabo.','Nenhum dos dois casos é desejável.')],{},[]),

# --- Cap. O conceito dos complexos ---
('O que são complexos','7.1','Complexos são conteúdos inconscientes conectados por emoção e informação comparável; cada formação de complexo cria uma atmosfera emocional própria.',[('Chamamos de complexos aqueles conteúdos do inconsciente','uma clara atmosfera emocional.')],{},[]),

('Os complexos e as representações de interações generalizadas','7.1','O conceito de complexos de Jung corresponde ao de representações de interações generalizadas (RIGs) de Daniel Stern; ambos explicam como padrões emocionais se formam e se repetem.',[('O conceito dos complexos apresenta uma semelhança muito grande','animada pela interação.')],{},[]),

# --- Cap. O episódio de complexo ---
('O episódio de complexo: ser ignorada','7.1','A mulher com o complexo de ser ignorada descreve uma cena-chave com a mãe; o complexo se reforça quando a escola repete a mesma mensagem.',[('Uma mulher que tem um complexo sobre \u201cser ignorada\u201d conta:','Essa experiência ativou a experiência-chave original, e o complexo foi reforçado.')],{},[]),

# --- Cap. O complexo como constelação de vítima e agressor ---
('O complexo como constelação de vítima e agressor','2.5','Identificamo-nos com a parte infantil (vítima) do complexo e projetamos a parte adulta (agressor); reconhecer a parte agressora em si é conquista moral.',[('Nós nos identificamos com a parte infantil do complexo,','para muitos de nós é muito mais fácil aceitar a posição de vítima do que a posição de agressor.')],{},[]),

# --- Cap. A transformação dos complexos ---
('Complexos como focos de desenvolvimento','7.1','Complexos são pontos focais da vida psíquica; quando inconscientes, produzem compulsão à repetição. Conscientizar-se do complexo requer identificar-se com ambos os polos.',[('Complexos são pontos focais da vida psíquica.','a transformação se tornou possível.')],{},[]),

('Intervenção de crise: a estudante e o exame','7.1','Uma estudante não consegue ir ao exame; ao imaginar a figura agressora do complexo e identificar-se com ela, descobre a grandiosidade que a bloqueia.',[('Os exames finais na universidade deixam uma estudante aterrorizada.','se parecem um pouco com essa figura enrolada em uma corda.')],{},[]),

('Desistir da identificação com agressores','4.1','Para transformar complexos, é preciso abandonar a identificação inconsciente com o agressor — tanto interpessoal quanto intrapsiquicamente.',[('Para que os complexos possam ser transformados, a identificação com o agressor deve ser abandonada.','desistimos de muito poder.')],{},[]),

('Aceitar sentimentos de culpa','4.3','Sentimentos de culpa reúnem agressão e medo; aceitá-los como parte inevitável da vida permite assumir responsabilidade e sair da posição de vítima.',[('Para que os complexos possam ser transformados e para que possamos nos livrar da dinâmica entre vítima e agressor,','sentimentos de culpa exigem reparação, exigem que a pessoa assuma a responsabilidade por algo.')],{},[]),

('Desenvolver-se onde o complexo não está','4.3','Nem sempre é preciso enfrentar diretamente o complexo: cultivar recursos em áreas livres fortalece o eu, que depois pode encarar o problema.',[('Existem pessoas que têm o que chamamos de identidade de complexo:','permite então enfrentar o complexo em questão.')],{},[]),

# --- Cap. Rumpelstiltskin ---
('Rumpelstiltskin e a grandiosidade','4.1','Rumpelstiltskin encarna a grandiosidade infantil que ajuda a vítima a sobreviver; mas quando a vida se renova, essa grandiosidade deve ser desmascarada e destruída.',[('Como já vimos, vítima e agressor se destacam muitas vezes pela grandiosidade.','essa grandiosidade deve ser desmascarada, então ela se destrói, caso contrário, tudo o que foi criado será destruído.')],{},[]),

# --- Cap. Nem vítima nem agressor ---
('Nem vítima nem agressor: o modelador','4.3','A imagem contrária à vítima e ao agressor é o modelador, que une sacrifício e agressão criativa para tornar possíveis as muitas possibilidades da vida.',[('A imagem contrária à vítima e ao agressor é a imagem do modelador.','possibilidades que existem na vida.')],{},[]),

('Estabilizar a autoestima no dia a dia','4.3','Para não nos tornarmos nem vítima nem agressor, é essencial estabilizar a autoestima repetidamente — reconhecendo emoções elevadas, regulando a autoestima e vivendo a própria vida de forma autorresponsável.',[('Para não nos tornarmos nem vítima nem agressor,','viver nossa própria vida de uma forma autorresponsável.')],{},[]),
]
