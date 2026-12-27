# Trechos de "A sombra e o mal nos contos de fada" (Marie-Louise von Franz, Paulus, 3ª ed 2002, trad. Maria Christina Penteado Kujawski).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = nº do parágrafo inteiro ou (nº, 'começo', 'fim'); '' = desde o início ou até o fim.
# Trocas = [(como está, como fica)]: só colchetes (maiúscula nova ou referente) e erros de impressão do livro.
C=lambda n:next(l.strip() for l in open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# ========== PRIMEIRA PARTE: O PROBLEMA DA SOMBRA NOS CONTOS DE FADA ==========

# --- Cap 1: A sombra e conto de fada ---
('Definição de sombra em psicologia junguiana','2.4','Sombra não é só o reprimido: Jung dizia que a sombra é simplesmente todo o inconsciente.',[1,2],{'s':['sombra']},[]),
('Sombra pessoal e sombra coletiva','2.4','A sombra é um conglomerado de elementos pessoais e coletivos que se misturam.',[3],{'s':['sombra']},[]),
('A sombra de cada civilização','2.4','Cada civilização tem sua sombra: a Índia com o descaso social, o Ocidente com a ingenuidade espiritual.',[7,8],{'s':['sombra','espelho']},[]),
('A contaminação pela sombra coletiva','2.4','No grupo, qualidades negativas que não sentimos sozinhos crescem; basta a infecção da multidão.',[9],{'s':['sombra']},[('Assim, podemos dizer que os europeus','[P]odemos dizer que os europeus')]),
('O diabo como personificação da sombra coletiva','2.3','Quando a sombra pessoal não está integrada, a porta da psique se abre à sombra coletiva.',[11],{'s':['sombra','porta']},[]),
('Rituais da sombra: carnaval e bode expiatório','8.2','Festivais anti-religiosos e bufões tentam mostrar ao grupo a sua sombra; quando isso não existe, a ovelha negra carrega a sombra dos outros.',[14],{'s':['sombra','mascara','bode']},[]),
('A sombra nos contos de fada é coletiva','2.4','Nos contos, o que se examina é a sombra coletiva e grupal, não a sombra pessoal.',[(23,'O exame da sombra nos contos de fada','')],{'s':['sombra']},[('O exame da sombra nos contos de fada','[O] exame da sombra nos contos de fada')]),
('O alfaiate como Hermes-Mercúrio','1.6','O alfaiate pertence a Mercúrio, deus trapaceiro: faz roupas, isto é, talha a persona e revela a verdade nua.',[37,38],{'m':['hermes'],'s':['mascara','nudez']},[]),
('O sapato como ponto de vista frente à realidade','2.4','O sapateiro está ligado ao poder e à atitude diante da realidade concreta.',[42,43],{'m':['saturno']},[]),
('Todos são sombra de todos nos contos de fada','2.4','As figuras do conto são comparáveis entre si e possuem função compensatória; a palavra sombra deve ser usada cum grano salis.',[46],{'s':['sombra']},[]),
('O rei como símbolo do Self na consciência coletiva','8.1','O rei encarna a Divindade e o princípio vital da tribo; é o portador da projeção do Self, não o arquétipo em si.',[47,48],{'m':['self-mandala'],'s':['coroa']},[]),
('O desgaste dos símbolos religiosos','6.1','Todo simbolismo se desgasta com o tempo e resiste à renovação por inércia da consciência.',[49,50],{'m':['self-mandala'],'s':['coroa']},[]),
('A renovação vem de baixo','7.2','Nos contos, uma pessoa simples se torna o novo rei: a renovação vem de fora do sistema dominante.',[51],{'m':['self-mandala','heroi']},[]),
('O sofrimento indefinido e a cura pelo símbolo','7.4','O sofrimento indefinido pode ser superado por uma forma simbólica; quanto mais primitivo o estado, mais intensa a reação de cura.',[53,54],{'s':['sombra']},[]),
('A sombra de cada arquétipo','7.1','Cada figura arquetípica possui uma polaridade luminosa e outra sombria; quando a consciência focaliza o objeto, ele se duplica em Sim e Não.',[60,61],{'s':['sombra']},[]),

# --- Cap 3: A renovação da consciência dominante ---
('O Self que perde o poder de unir os opostos','7.1','Se o Self perde sua força, os opostos se separam e o rei deixa de governar com justiça.',[65,(66,'','um contra o outro.')],{'m':['self-mandala'],'s':['coroa']},[]),
('O ego dividido entre os opostos','7.1','Se o ego não se relaciona diretamente com o Self, ele se divide entre os opostos; o conflito só se resolve pelo sofrimento e uma nova forma de vida.',[70],{'m':['self-mandala']},[]),
('A forca e os deuses enforcados','6.2','Todos os enforcados ou crucificados são dedicados a um deus: a forca pertence ao campo dos sacrifícios sagrados.',[73],{'s':['cruz','arvore']},[]),
('O deus suspenso e o Self como árvore','7.1','O Self é a árvore — aquilo que no homem é maior que seu ego; o sofrimento na árvore é o drama do processo de individuação.',[77],{'m':['self-mandala'],'s':['arvore','cruz']},[('0 Self é a árvore','O Self é a árvore')]),
('O conflito interior que sobrepuja','7.1','Quando a personalidade consciente entra em conflito com o processo de crescimento interior, algo nos crucifica e nos impede o movimento.',[79],{'m':['self-mandala']},[]),
('Átis e a crise do puer aeternus','10.2','O jovem deus que não envelhece precisa morrer; na plenitude, o princípio materno que o gerou o engole numa forma negativa.',[80],{'m':['puer','grande-mae'],'s':['arvore']},[('0 mito de Átis','O mito de Átis')]),
('A sombra arrogante sob o perdão cristão','2.3','Sob a máscara de uma atitude cristã, o ressentimento cresce por anos; a discussão franca restauraria o fluxo.',[85],{'s':['sombra','mascara']},[]),
('Os pássaros como verdade do inconsciente','9.3','Os pássaros pertencem a Wotan e a Apolo: representam a capacidade intuitiva que traz a verdade do inconsciente.',[87],{'s':['passaro','sombra']},[]),
('Castigos psicológicos inconscientes','7.2','Ações erradas não precisam ser punidas por outros; o inconsciente pune internamente com terríveis castigos psicológicos.',[88],{'s':['sombra']},[]),
('O cavalo e a água da vida','7.4','O cavalo faz brotar a água do poço: somente investindo o inconsciente instintivo é que ele produz a água da vida.',[(93,'O cavalo faz brotar','novamente fluir.')],{'s':['cavalo','agua','coroa']},[]),
('A harmonia instintiva e a cooperação arquetípica','8.2','Quando o arquétipo mantém as pessoas juntas, elas cooperam sem regulamentos exteriores; há liberdade real.',[(94,'A harmonia instintiva com o trabalho','num grupo.')],{},[('A harmonia instintiva com o trabalho','[A] harmonia instintiva com o trabalho')]),
('A cegonha como função transcendente','9.3','Guiada pelo impulso interior, a cegonha obedece à verdade de dentro; ela traz a criança e o renascimento.',[(95,'No livro de Jung','o novo rei.')],{'s':['passaro','crianca','arvore','serpente']},[]),

# --- Cap 4: A anima e a renovação ---
('Deus perambulando pela terra','6.2','Nos contos, Deus vagueia pela terra como um velho pobre; é Wotan redivivo, compensação à imagem cristã de Deus.',[116],{'m':['hermes'],'s':['velho']},[]),
('A chave de São Pedro e Janus','1.6','O velho pobre possui uma chave que abre a montanha de ouro; São Pedro herdou qualidades de Janus, deus das portas.',[117,118],{'s':['chave','porta','montanha']},[]),
('A função transcendental e o mendigo','7.2','Uma figura arcaica de Deus, que reaparece como mendigo, protege o herói e o prepara para ser o novo rei.',[120],{'m':['hermes']},[]),
('Os cristãos e a incapacidade de mudança','6.1','Os cristãos já não são mais capazes de mudanças de atitude e acabam frente a problemas insolúveis.',[124],{'s':['sombra']},[]),
('A anima e o nariz perdido do rei','2.4','O rei sem nariz perdeu a intuição instintiva; a princesa não o ama, e a renovação deve vir de fora.',[(125,'Uma pergunta me foi feita durante o intervalo','levado em consideração.')],{},[('Uma pergunta me foi feita durante o intervalo: se o nariz','[O] nariz')]),
('O conflito deve ser suportado até a solução criativa','7.4','O conto diz que o conflito deve ser suportado até se encontrar a solução criativa; é o caminho da cruz.',[128],{'s':['cruz']},[]),
('A anima que corta a cabeça','1.4','Se a anima quiser acabar com um homem, cortará a cabeça dele psicologicamente; a possessão pela anima é o grande perigo.',[(130,'Se a anima quiser acabar com um homem','')],{},[('Se a anima quiser acabar com um homem','[S]e a anima quiser acabar com um homem')]),

# --- Cap 5: A rendição do ego ---
('A relatividade da sombra nos contos','2.4','A palavra sombra tem um sentido muito relativo e funcional nos contos; alfaiate e sapateiro representam contrastes arquetípicos.',[146],{'s':['sombra']},[]),
('A anima impaciente como Zeitgeist','1.4','A anima capta o novo espírito do tempo e, impaciente, traz os fatos até a consciência.',[(149,'Se eu fosse fazer uma palestra a respeito da anima','até a consciência.')],{},[('Se eu fosse fazer uma palestra a respeito da anima','[S]e eu fosse fazer uma palestra a respeito da anima')]),
('A mulher como inspiração e a mente crítica','1.4','A mulher pode inspirar o mundo mental do homem pela leveza com que capta novos conteúdos; mas sem a mente crítica, ela esteriliza o desenvolvimento.',[152,153],{},[]),
('O rei moribundo e a cura além-mar','7.1','O princípio dominante da consciência coletiva está moribundo; a cura está do outro lado de um grande mar, longe da consciência.',[154],{'s':['mar','coroa']},[]),
('A exclusão do princípio feminino na civilização cristã','9.4','No protestantismo o princípio feminino não tem representação; a imagem mais elevada é reprimida.',[155],{'m':['grande-mae'],'s':['mae']},[]),
('Mercúrio e a imaginação ativa','7.4','O Fiel João é um paralelo de Mercúrio: a imaginação ativa constela o inconsciente como o ouro atrai a princesa.',[160,162],{'m':['hermes']},[]),
('O caso do paciente e o ataque psicológico','4.1','A bebida abria a porta ao inconsciente; o ataque que o levara à morte tinha sido, na verdade, um ataque psicológico.',[163,164],{'s':['sombra']},[]),
('Magia negra e imaginação ativa','4.1','A bruxaria projeta e destrói; a imaginação ativa recolhe a projeção e cria uma relação com o inconsciente.',[(170,'Nos casos em que observamos o efeito de bruxaria','')],{'s':['sombra']},[('Nos casos em que observamos o efeito de bruxaria','[N]os casos em que observamos o efeito de bruxaria')]),
('Contaminação esquizofrênica e níveis do inconsciente','7.1','As pessoas esquizofrênicas mergulham no inconsciente coletivo a ponto de perderem sua identidade; nos níveis mais baixos há contaminação completa.',[174],{'s':['sombra']},[]),

# --- Cap 6: A anima e o retorno ---
('A introversão na análise','4.4','A travessia do oceano é a introversão; na análise, criamos essa situação artificial para chegar à introversão.',[182,185],{'s':['mar']},[]),
('O retorno: ligar insight interior e vida exterior','4.4','Depois de mergulhar no inconsciente, o problema é voltar à vida real sem perder o que se ganhou.',[(190,'Nesse caso devemos insistir em nossa interpretação','tridimensional.')],{},[('Nesse caso devemos insistir em nossa interpretação','[D]evemos insistir em nossa interpretação')]),
('A anima entre o celeste e o terrestre','1.4','A primeira tentativa de encontrar a anima deve usar meios adequados; a imagem se torna real pela graça da qual a consciência permanece na terra.',[(195,'Era nossa estória a primeira tentativa de encontrar a anima','permanece na terra.')],{},[('Era nossa estória a primeira tentativa de encontrar a anima é feita','[A] primeira tentativa de encontrar a anima é feita')]),
('O instinto e a individuação','7.4','O instinto tem a mesma natureza que uma reação de tudo ou nada; a consciência deve interferir até que harmonize com o impulso inconsciente, em direção à individuação.',[198],{'s':['cavalo']},[]),

# --- Cap 7: A grande mãe e a unicidade ---
('O Fiel João como imagem de Deus','5.1','O Fiel João revela o que é: somente a Deus se sacrifica o próprio filho; a criança representa o Self e a sombra infantil ao mesmo tempo.',[205],{'m':['self-mandala'],'s':['crianca']},[]),
('O rei e a continuidade da vida','7.1','O rei recebeu tudo do Fiel João e foi protegido por ele; o Self pouco se importa com os opostos e garante a continuidade da vida.',[210],{'m':['self-mandala'],'s':['coroa']},[]),
('A Grande Mãe negligenciada e a destruição','9.4','Quando o princípio feminino é ignorado, ele se torna destrutivo; a bruxa é a Grande Mãe não acolhida.',[(250,'No campo da consciência as pessoas têm um conflito','atingindo primeiro o Fiel João e depois o jovem rei.')],{'m':['grande-mae'],'s':['mae','sombra']},[]),
('As crianças de ouro e o risco da consciência','7.2','A criança de ouro se arrisca na vida, condição para se tornar consciente; sem risco não há individuação.',[254],{'m':['heroi'],'s':['crianca']},[]),
('A civilização cristã e a sombra coletiva','6.1','A civilização cristã reprimiu metade da natureza humana; a mulher deve se unir ao Corpus Mysticum da humanidade.',[256],{'m':['grande-mae'],'s':['sombra','mae']},[]),

# ========== SEGUNDA PARTE: LIDANDO COM O MAL NOS CONTOS DE FADA ==========

# --- Cap P2-1: Níveis primitivos do mal ---
('A reação ética do inconsciente','7.2','O que Jung chama de reação ética da psique não é o super-ego freudiano: é uma voz pessoal que pode colidir com o código coletivo.',[278,280],{'s':['sombra']},[]),
('O conflito de deveres e a sensibilidade ética','4.2','Não é difícil saber o que fazer na maioria dos casos; a questão real é o conflito de deveres, como contar a verdade e poupar o paciente.',[282],{},[]),
('A sensibilidade ética e o processo de individuação','4.2','As reações éticas do inconsciente são objetivas e diferentes dos padrões conscientes; o processo de individuação as refina.',[(290,'Assim, as chamadas reações éticas','apreendê-la em detalhe.')],{},[('Assim, as chamadas reações éticas','[A]s chamadas reações éticas')]),
('A estrutura contraditória da verdade','7.1','Estórias dizem que se deve lutar contra o mal e estórias dizem que se deve fugir; o impasse é a terrível verdade da estrutura contraditória.',[292],{'s':['sombra']},[]),
('O monstro e a barricada psicológica','4.1','Diante da personificação do fenómeno primitivo do mal, a pessoa levanta uma barricada ou se retira para um lugar mais alto.',[316],{'s':['sombra','montanha']},[]),
('As regras de convívio contra o mal','8.2','É imprescindível observar regras de convívio para se viver em regiões selvagens; o mal natural exige respeito e rituais.',[330],{'s':['sombra','floresta']},[]),
('O espírito dos mortos prematuros','6.2','Os que morrem antes do tempo deixam um excesso de libido que os vivos sentem como força demoníaca.',[(340,'Esse tipo de fenômeno sinistro e mau','transformar-se nesse demônio, se morrerem antes do tempo.')],{'s':['sombra','cranio']},[('Esse tipo de fenômeno sinistro e mau','[E]sse tipo de fenômeno sinistro e mau')]),
('O suicídio contagioso entre gerações','6.2','O avô que se suicida tenta atrair o neto para o mesmo processo: um morticínio que passa de geração a geração.',[360],{'s':['sombra']},[]),

# --- Cap P2-2: A possessão pelo mal ---
('As portas do mal: solidão, embriaguez e curiosidade','4.1','A solidão, a bebida e a ousadia infantil frente ao numinoso abrem a porta da possessão.',[(390,'Se observarmos as condições sob as quais','')],{'s':['sombra','floresta','porta']},[('Se observarmos as condições sob as quais','[S]e observarmos as condições sob as quais')]),
('O ISSO sem nome nem forma','4.1','O boiadeiro ouve uma voz do alto que lhe diz ISSO; os pastores não dão forma nem nome definidos ao fenômeno do mal.',[396],{'s':['sombra','floresta']},[]),
('A possessão como unilateralidade','2.3','Ser levado por um único padrão arquetípico é ser possuído; perde-se a melodia inteira das possibilidades interiores.',[(410,'Provavelmente é este o fundamento natural do homem','ou o que seja.')],{},[('Provavelmente é este o fundamento natural do homem','[É] o fundamento natural do homem')]),
('A solidão e os vinte mil demônios','4.1','A solidão dá vida ao que existe no inconsciente; os santos do deserto sabiam que a solidão significava lutar com vinte mil demônios.',[(415,'Poderíamos nos perguntar se é uma solidão física','lutar com vinte mil demônios diferentes.')],{'s':['sombra','floresta']},[('Poderíamos nos perguntar se é uma solidão física','[P]oderíamos nos perguntar se é uma solidão física')]),
('A cabana desocupada e o "ISSO"','4.1','Quando uma cabana fica desocupada, a inconsciência e a natureza a invadem: o mesmo acontece na psique.',[(420,'Nossos pastores alpinos acreditam','dos objetos queridos.')],{},[('Nossos pastores alpinos acreditam','[O]s pastores alpinos acreditam')]),

# --- Cap P2-3: Confrontando os poderes do mal ---
('Noventa por cento do mal é natural','2.3','Nos contos de fada, o mal é em grande parte natural, como incêndios e enchentes; são forças da natureza psicológica.',[(430,'Assim, vemos que o problema do mal','nossa natureza psicológica.')],{},[('Assim, vemos que o problema do mal','[V]emos que o problema do mal')]),
('A batalha entre vida e morte na competição mágica','3.4','A grande batalha entre vida e morte, bem e mal, é representada como uma competição mágica: um dos problemas mais importantes.',[469],{'s':['sombra']},[]),
('O tratamento diferente de Baba-Yaga','3.4','Um homem enfrenta Baba-Yaga com golpe baixo e ela se torna amável; uma menina usa outras armas: o tratamento do mal depende de quem o confronta.',[494],{'m':['grande-mae'],'s':['sombra']},[]),
('O mal como esqueleto sem vida','6.2','O mal é um esqueleto, um espírito sem vida e sem amor: a música o faz dançar e retornar ao lugar de onde veio.',[512],{'s':['cranio','musica','danca','sombra']},[]),
('A criatividade não vivida como veneno','7.4','Não se tornar consciente quando há a possibilidade de fazê-lo é o pior pecado; a criatividade não vivida se torna destrutiva.',[530],{'s':['sombra']},[]),
('A pergunta proibida e a sabedoria de não saber','4.2','Wassilissa não fez a quarta pergunta; às vezes a sabedoria é saber onde parar de investigar.',[(534,'Nós discutimos o conto de fada russo','uma razão urgente.')],{'s':['porta']},[('Nós discutimos o conto de fada russo','[N]o conto de fada russo')]),

# --- Cap P2-4: O mal quente e o mal frio ---
('A simplicidade como arma contra o mal','10.2','Aquele que permanece humano e simples vence o que é tomado por sua natureza inconsciente.',[545],{'s':['heroi','sombra']},[]),
('Esconder a própria integridade','2.3','Esconder a própria integridade sob as sombras pode ser uma estratégia diante do abaixamento automático do nível ético coletivo.',[625],{'s':['sombra','mascara']},[]),
('O gigante como inflação emocional','3.4','O gigante é meio-deus, meio-homem: a pessoa sofre o influxo emocional do arquétipo sem perceber seu aspecto de ordem e significado.',[(680,'Quando um conteúdo arquetípico se aproxima','útil e poderosa.')],{'s':['sombra','heroi']},[('Quando um conteúdo arquetípico se aproxima','[Q]uando um conteúdo arquetípico se aproxima')]),
('O lobo como animal do demônio e dos deuses da guerra','3.4','O lobo pertence a Marte e tem um relacionamento secreto com o princípio feminino; devora com voracidade apaixonada.',[(700,'O lobo é também um dos animais do demônio','uma espécie de voracidade apaixonada.')],{'s':['lobo','sombra']},[]),

# --- Cap P2-5: À procura do coração secreto ---
('A ilha como espaço liminar do inconsciente','7.4','A ilha é um domínio do inconsciente longínquo, sem ligação com a consciência coletiva.',[(730,'Na alta Idade Média','desconhece completamente.')],{'s':['ilha','mar']},[('Na alta Idade Média','[N]a alta Idade Média')]),
('O pato como animal que transita entre os elementos','3.4','O pato pode se movimentar na terra, na água e no ar; representa a ideia que toma forma e conduz a uma nova situação.',[745],{'s':['passaro','agua']},[]),

# --- Cap P2-6: Competições mágicas ---
('A espontaneidade criativa do centro da psique','7.4','A espontaneidade criativa que nasce da profundeza essencial do centro da psique é a arma definitiva contra as forças diabólicas.',[868],{'m':['self-mandala'],'s':['sombra']},[]),
('A competição mágica como modelo arquetípico','3.4','Curandeiros competem entre si, profetas desafiam, cientistas rivais disputam: o arquétipo da competição mágica é universal.',[870],{'s':['sombra']},[]),
('Magia negra e a atitude de quem usa as armas','4.1','A mãe reprimia o problema do mal, e ele voltou como magia negra; a diferença entre magia branca e negra depende da atitude com que usamos nossas armas.',[875],{'s':['sombra','mae']},[]),
('O cavalo-mandala: transformação do instinto em totalidade','7.6','O cavalo é morto e se transforma numa mandala: o instinto sacrificado revela a totalidade.',[(900,'Mas o que nos leva adiante aqui','linguagem psicológica?')],{'m':['self-mandala'],'s':['mandala','cavalo']},[]),

# --- Cap P2-7: O núcleo da psique ---
('A filha do demônio e a ajuda interior','1.4','A filha do demônio é uma figura feminina que mora no mundo sombrio e ajuda o herói: ela traz o que ele precisa para vencer.',[925],{'m':['heroi'],'s':['sombra']},[]),
('A imitação institucional do mal','8.1','Hitler copiou os jesuítas, o Estado comunista a Igreja católica: o demônio tenta construir sua própria Igreja.',[(930,'Hitler estudou realmente o procedimento','desta estória.')],{'s':['sombra']},[]),
('Além dos opostos: a solução oriental e a ocidental','7.4','A solução oriental é ficar além dos opostos; nos contos ocidentais, a luta é travada pelo princípio feminino que destrói o mal ao engoli-lo.',[940],{'s':['sombra']},[]),
('Os contos de fada navegam em águas profundas','7.4','Aparentemente estórias inocentes, os contos são tão profundos que não se pode explicá-los superficialmente.',[945],{},[]),
]
