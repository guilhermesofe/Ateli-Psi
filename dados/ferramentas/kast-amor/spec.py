# Trechos de "A natureza do amor" (Verena Kast, Vozes, 2023, trad. Paulo Ferreira Valério).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; o capítulo sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
# Fora: homossexualidade, política, juízos gerais sobre a mulher e o homem, "primitivos", resumos em 3ª pessoa.
# Nota: português brasileiro (tradução de Paulo Ferreira Valério, 2023). Manter tal qual.
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# ══════════════════════════════════════════════════
# Prefácio — Fantasias de relacionamento e casais divinos
# ══════════════════════════════════════════════════
('Fantasias de relacionamento: o que nos move',C('1.2'),'As fantasias de relacionamento são os desejos e padrões inconscientes que orientam nosso amor, idealizam o parceiro e buscam a totalidade na união com um tu.',[('Nas fantasias de relacionamento que cultivamos','mesmo que delas não estejamos conscientes.')],{},[]),

('Ver o parceiro como Deus o concebeu',C('1.1'),'Amar alguém é ver nele possibilidades que nem ele mesmo conhece; a idealização pertence ao amor, e o mistério do amor é despertar na pessoa amada algo que ela ainda não sabia ter.',[('Dostoiévski expressou-o assim sugestivamente:','o interesse por isso.')],{},[]),

('A cegueira do amor é o dom da profecia',C('1.1'),'Ver na pessoa amada possibilidades que ficam ocultas a quem não ama parece cegueira; por dentro, é o dom da profecia.',[('Isso certamente não deve ser compreendido como um ato de violência imaginativo.','a oportunidade do amor.')],{},[]),

# ══════════════════════════════════════════════════
# Shiva e Shakti
# ══════════════════════════════════════════════════
('O ideal de Shiva e Shakti: a supressão da separação',C('1.4'),'Shiva e Shakti personificam o ideal de suprimir todo estado de separação: um é tudo para o outro, bastam-se mutuamente, transcendem-se no abraço eterno — símbolo de totalidade.',[('O ideal de relacionamento que ambos personificam','não poderia também se tornar entediante.')],{},[]),

('O abraço eterno e a necessidade da separação',C('1.4'),'O abraço eterno de Shiva e Shakti é imagem da necessidade humana de suprimir a existência como indivíduos; porém até os casais divinos enfrentam a separação.',[('O abraço eterno de ambos é uma imagem da necessidade','torna-se necessário.')],{},[]),

('Shiva atravessa o luto',C('6.2'),'Quando Shakti morre, Shiva percorre todas as fases do luto: negação, irrupção de emoções caóticas, confusão de sentimentos — como todo ser humano enlutado.',[('Não obstante, quando fica sabendo da morte de sua esposa,','fase da irrupção de emoções caóticas que o mito assim descreve:'),('ora agachando-se junto ao cadáver de Shakti e olhando-o fixamente,','também se encontra nessa fase.')],{},[('ora agachando-se','[O]ra agachando-se')]),

('A ideia fundamental do amor humano',C('1.3'),'No casal Shiva-Shakti expressa-se a sensação de totalidade inerente ao amor, mas também a dor de separar-se e, pelo luto, ser lançado de volta a si mesmo.',[('No casal Shiva-Shakti expressa-se uma ideia fundamental do amor humano:','deixar-se envolver novamente pelo amor de forma mais fecunda.')],{},[]),

# ══════════════════════════════════════════════════
# Pigmalião
# ══════════════════════════════════════════════════
('Pigmalião: criador e criatura',C('1.5'),'O problema de Pigmalião é fazer com que um seja criador e outro criatura, em vez de ambos poderem ser tanto criador quanto criatura.',[('O problema de uma fantasia do tipo Pigmalião é fazer com que um','ele tenha se tornado digno do amor.')],{},[]),

('Querer formar o parceiro',C('1.5'),'Querer formar o parceiro é uma fantasia de relacionamento comum — a maioria quer que o outro mude na direção desejada, num processo educacional sutil, subproduto do amor.',[('Querer formar o parceiro é uma fantasia de relacionamento','de tal maneira que, sem se dar conta, mude na direção em que a outra pessoa quer.')],{},[]),

# ══════════════════════════════════════════════════
# Ishtar e Tamuz
# ══════════════════════════════════════════════════
('Ishtar será abandonada: a vida é passageira',C('1.3'),'O mito diz que a consciência de vida dinâmica é passageira; quando projetada em pessoas, expressa-se em ligações que trazem em si a despedida.',[('O mito diz: Ishtar será abandonada,','as despedidas que se fazem necessárias.')],{},[]),

('Mães e filhos: a separação necessária',C('9.1'),'A fantasia Ishtar-Tamuz tem papel importante no distanciamento entre mãe e filho; a mãe que quer libertar o filho precisa separar-se dele para que ele possa desligar-se.',[('A fantasia de relacionamento de Ishtar e Tamuz tem papel importante','a separação, de fato, também possa ocorrer naturalmente.')],{'m':['grande-mae']},[]),

# ══════════════════════════════════════════════════
# Zeus e Hera
# ══════════════════════════════════════════════════
('Zeus e Hera: casal contencioso',C('8.1'),'Um casal contencioso, humilhação mútua, busca competitiva de poder — a fantasia de relacionamento do tipo Zeus e Hera é frequente e resistente ao processo terapêutico.',[('Temos diante de nós um casal contencioso, um casamento','resistente ao processo terapêutico.')],{'m':['hera']},[]),

('A razão profunda da disputa entre Zeus e Hera',C('8.1'),'A disputa permanente entre Zeus e Hera tem raiz no confronto entre matriarcado persistente e patriarcado incipiente; Hera quer sua antiga importância, Zeus quer afirmar a soberania.',[('Assim, foi consumada a transição do matriarcado pré-olímpico','uma problemática de transição.')],{'m':['hera']},[]),

('Proximidade mediante a disputa',C('1.2'),'O casal contencioso alcança a maior proximidade possível no maior distanciamento possível; o conflito permite superar a separação, ainda que de forma penosa.',[('Eles alcançam proximidade recíproca mediante a disputa,','ainda que seja de forma penosa.')],{'m':['hera']},[]),

# ══════════════════════════════════════════════════
# Merlin e Viviane
# ══════════════════════════════════════════════════
('Merlin e Viviane na floresta de Broceliande',C('1.4'),'Na floresta encantada, Merlin revela a Viviane a fórmula do encantamento; a ele cabe a juventude dela, a ela a sabedoria da idade. Ele fica enfeitiçado; ela vai e vem conforme lhe agrada.',[('Na floresta de Broceliande, o antiquíssimo e extratemporal Merlin','conforme lhe agrada.')],{},[]),

('A floresta como símbolo da alma',C('7.4'),'A floresta faz limite com o Além; é símbolo dos aspectos da alma que delimitamos na vida cotidiana, onde predomina o crescimento selvagem, nosso lado animal, nossos instintos.',[('Essa floresta faz limite com o Além;','os impulsos que nos arrastam.')],{'s':['arvore']},[]),

('Merlin como personificação do velho sábio',C('7.4'),'Merlin personifica a sabedoria ligada à natureza, a intuição, a visão. Nele se exprime que quem tem capacidades imaginativas é um mago, pode mudar o mundo de modo mágico.',[('Merlin pode ser considerado personificação da sabedoria','e nos encantamos.')],{'s':['velho']},[]),

('O feitiço e o perigo da imaginação',C('2.1'),'Na força transformadora da imaginação oculta-se o perigo de enfeitiçar, de não abrir mão; as imagens devem permanecer em movimento, do contrário se tornam mesquinhas reivindicações do eu.',[('No entanto, resta um problema: no feitiço,','mesquinhas reivindicações do eu.')],{},[]),

('A mútua revitalização entre o idoso e a jovem',C('1.4'),'Sempre que um casal é representado por um idoso e uma jovem, trata-se da renovação da vida; a pessoa jovem rejuvenesce a idosa e recebe dela uma condensada experiência de vida.',[('Se Merlin e Viviane já estão estabelecidos em um ambiente tão semelhante,','um \u201cesboço preliminar\u201d de toda a vida.')],{},[]),

# ══════════════════════════════════════════════════
# Hatem e Zuleica (Goethe)
# ══════════════════════════════════════════════════
('Pois a vida é o amor',C('1.2'),'Marianne responde a Goethe que o amor dá força ao amor; ela cria uma das mais profundas afirmações: pois a vida é o amor, vida da vida é o espírito.',[('Goethe desfruta mais uma vez todo o seu arrebatamento','vida da vida é o espírito.')],{},[]),

# ══════════════════════════════════════════════════
# Esposo-irmão e esposa-irmã
# ══════════════════════════════════════════════════
('Esposo-irmão e esposa-irmã: solidariedade sem dominação',C('1.2'),'No casal esposo-irmão/esposa-irmã exprime-se uma forma de relacionamento sem dominação nem submissão, com solidariedade especial e confiança de poder contar um com o outro.',[('Para ambos, no casal esposo-irmão/esposa-irmã','porque há confiabilidade.')],{},[]),

('A passagem de uma fantasia relacional para outra',C('1.2'),'Toda mudança de relacionamento depende de quais fantasias dominam e de que novas fantasias podem ser compartilhadas; a passagem é uma fase de transformação, frequentemente uma crise.',[('Com esse casal tentei mostrar como uma mudança de relacionamento','em uma nova fantasia relacional.')],{},[]),

# ══════════════════════════════════════════════════
# Anima e animus
# ══════════════════════════════════════════════════
('Por que nos apaixonamos',C('1.1'),'Se nosso encontro ativa imagens da anima ou do animus, ficamos fascinados, certos de ter encontrado a pessoa certa; projetamos um conteúdo psíquico e o outro assume a projeção.',[('O conceito de anima e animus se tornou popular','comportando-se em conformidade com ela.')],{},[]),

('Anima e animus: arquétipos do vínculo',C('1.2'),'Anima e animus regulam o relacionamento no mais amplo sentido: com um tu, as relações amorosas, eróticas e sexuais, mas também com o mundo interior e a transcendência.',[('Anima e animus são imagens arquetípicas que regulam o relacionamento no mais amplo sentido:','arquétipos de relação e vínculo.')],{},[]),

('A atitude amorosa',C('1.2'),'Para a atitude amorosa, tudo adquire alma; ela é atenciosa, deixa o outro livre, seus gestos são abraçar e largar, acariciar; não é doce, está aberta ao emocional e à verdade do coração.',[('Para a atitude amorosa, tudo adquire alma,','tendência de harmonização trata-se do eu.')],{},[]),

('O amor cria relacionamento',C('1.2'),'O amor prazerosamente une o que está separado, mas sabe que devemos permanecer indivíduos; entrar em um relacionamento pode ser o primeiro passo para que o amor germine.',[('Considero o amor aquilo que prazerosamente une o que está separado','a irrupção do amor.')],{},[]),

('A ânsia pelo totalmente Outro',C('1.1'),'O estranho misterioso em nossa psique pode ser compreendido como o Outro; mediante o relacionamento com o semelhante abre-se a dimensão para um Outro que ultrapassa a pessoa amada.',[('O estranho misterioso, a estranha misteriosa em nossa psique','uma profundidade muito especial.')],{},[]),

# ══════════════════════════════════════════════════
# Releitura inteira (28/12): legendas novas, no fim para não mudar os ids
# ══════════════════════════════════════════════════
('O que o parceiro falecido despertou em nós',C('1.3'),'No luto, aceita melhor a perda quem reconhece as fantasias que o ligaram ao parceiro falecido e os aspectos de si que ele despertou: isso a morte não pode tirar.',[('Em meu trabalho com pessoas enlutadas','para o próprio processo de desenvolvimento e para a própria vida.')],{},[]),

('O casal barqueiro: a travessia para a outra margem',C('4.4'),'Depois de conhecer uma mulher que o fascinou, um homem sonha que deixa sua paisagem natal, segue um rio e, onde havia uma ponte, encontra um casal de barqueiros que se ama sem gestos, como deuses encarnados. O casal o leva para a outra margem: para novas possibilidades.',[('Deixei para trás nossa paisagem montanhosa','Os dois não pareciam pessoas humanas, pareciam deuses encarnados...'),('Também preocupa o sonhador o fato de que ele','Este casal transpõe-no para a outra margem – para novas possibilidades.')],{'s':['barco','agua','ponte']},[]),

('O que o outro amou em nós permanece',C('1.2'),'Toda pessoa que nos fascina ama algo em nós por nós mesmos e o traz para a vida. Mesmo quando nos separamos, permanece o que ela amou em nós; ao reconhecê-lo, não nos perdemos a nós mesmos quando um relacionamento se desfaz.',[('Essa mulher poderia amar o lado inteligente e vivaz dele','tornou tangíveis e palpáveis alguns aspectos de nós mesmos. Quando nos conscientizamos disso, com os relacionamentos que se desfazem, nem sempre nos perdemos a nós mesmos.')],{},[('Essa mulher poderia amar o lado inteligente e vivaz dele','Essa mulher [por quem o sonhador se apaixonou] poderia amar o lado inteligente e vivaz dele')]),

('Apelidos carinhosos: nomes novos dos amantes',C('1.2'),'Os apelidos carinhosos são nomes novos que os amantes se dão: exprimem uma fantasia de relacionamento de um certo tempo, e retomá-los anos depois faz reviver a fantasia que esteve na base da parceria.',[('Nas fantasias, quando acordado, os apelidos carinhosos','os quais têm seu sentido somente em conexão com o parceiro.')],{},[]),

('Quando amamos, tocamos o divino',C('1.4'),'Quando amamos, tocamos os aspectos ideais do humano: o que atribuímos aos deuses entra, como utopia, no que pode ser vivido. Por trás de toda relação de casal há fantasias ideais que se refletem nos mitos dos casais divinos; a vida vivida se desenrola no confronto entre esse ideal e o possível.',[('O próprio sonho estimula essa visão ideal do relacionamento','e nela mudam-se também as fantasias de relacionamento.')],{},[('O próprio sonho estimula','O próprio sonho [do casal barqueiro] estimula')]),

('Totalidade e separação',C('1.2'),'Quando um casal, sonhado ou real, nos dá o sentimento de totalidade, sentimo-nos inteiros e em sintonia com a vida; por isso procuramos o parceiro que desperte essa sensação. Mas o parceiro não está aí para mantê-la, e a separação também é realidade: as pessoas precisam, uma e outra vez, estar sozinhas.',[('Este é outro aspecto essencial das fantasias de relacionamento','comportamentos de apego e também com a necessidade da separação.')],{},[('Este é outro aspecto essencial','Este [a sensação de unidade que emana do casal] é outro aspecto essencial')]),

('Do espaço de liberdade à prisão',C('1.2'),'Na fantasia de relacionamento crio um casal que me promete totalidade e que vai além do outro, rumo ao transcendente. Ela depende dos pais, das normas sociais e das imagens arquetípicas. Quando a decepção reduz o parceiro a "você é assim, e somente assim", o espaço inicial de liberdade vira prisão.',[('Minha tese é: em minhas fantasias de relacionamento crio um casal','o espaço inicial da liberdade se transforma em uma prisão.')],{'s':['gaiola']},[]),

('Espaços de relacionamento',C('1.2'),'Duas pessoas se ligam quando suas fantasias de relacionamento se correspondem e se enriquecem: cria-se um espaço em que o amor pode sempre reacender. As fantasias mudam ao longo da vida; é preciso partilhá-las como anseios, não como censuras ao parceiro.',[('A possibilidade de duas pessoas entrarem em uma relação','ou quando ainda não estamos conscientes de nossos novos desejos.')],{},[]),

('Os mitos dos casais divinos',C('7.4'),'Os anseios e medos fundamentais do amor mudam pouco ao longo dos tempos e já estão nos mitos dos casais divinos. Os mitos são histórias coletivamente válidas sobre a vida e a morte, com excesso de significado; ainda os traduzimos, como os heróis nos super-homens.',[('Os ideais que se ocultam por trás das fantasias de relacionamento','nas apresentações de super-homem encontram-se facilmente os mitos dos heróis.')],{},[]),

('O amor e a criação do mundo',C('1.4'),'Herbert sonha com uma parceira que o compreenda totalmente, num abraço constante, mas foge de todo relacionamento que "faísca". Seu anseio é o do mito de Shiva e Shakti, em que amor e criação do mundo são uma só coisa: em todo amor surge um mundo para os dois, e no tu nos tornamos eu.',[('Herbert formula, agora, seu ideal de relacionamento:','o mito da criação é, ao mesmo tempo, o mito do amor.')],{},[]),

('Kama, o deus do amor, recebe o arco de flores',C('1.4'),'Da contemplação de Brahma surge uma mulher morena maravilhosa, e depois um homem reluzente com arco e flechas de flores: Kama, o deus do amor, encarregado de enfeitiçar homens e mulheres para continuar a criação do mundo. Nem os deuses resistem às suas flechas, cujo alvo é o coração.',[('O texto narra que Brahma, a partir de uma concentração interior','E uma maravilhosa sensação de si mesmo tomou conta dele, completamente.”')],{'s':['flor','coracao']},[]),

('Maya, a Mãe do Mundo',C('9.4'),'Para que Shiva aceite uma esposa, só a grande Maya pode encantá-lo. Brahma a louva durante 36 mil anos: espírito puro, desejo e satisfação, luz e escuridão do mundo. Ela aparece escura, de cabelos soltos, sobre um leão, e aceita nascer como filha de Daksha para ser a consorte de Shiva.',[('Brahma também, em perfeita concentração, agora ao longo de 36 mil anos','para, em seguida, ser a consorte de Shiva.')],{'s':['leao'],'m':['grande-mae']},[]),

('Shiva e Shakti acima das nuvens',C('1.4'),'Shiva leva Shakti ao Himalaia e os dois desfrutam longamente do amor. Ela lhe pede uma casa; ele, que vive na selva com uma pele de tigre e serpentes por adorno, em vez de casa a eleva acima das nuvens. A corrente da paixão alimenta a árvore do amor, que estende a coroa na união sem fim.',[('Quando Shiva emergiu de sua concentração, logo sua mente voou de volta para Shaki.','de modo que estendia sua coroa na união sem fim deles”.')],{'s':['nuvem','casa','arvore','montanha']},[]),

('A imaginação da pessoa amada',C('1.4'),'Brahma cria o mundo pela imaginação, como todo ser criativo. O mito mostra a importância da visão interior da pessoa amada: o deus do amor estimula as fantasias, mas não as desenvolve sem os amantes. Com o amor nasce uma dinâmica incontrolável, sem a qual não haveria nascer, subsistir e perecer.',[('Brahma, o deus criador e, nesse ponto, modelo de todo ser humano criativo','O mito diz até mesmo que sem o amor todo o ciclo do nascer, subsistir e perecer não seria possível.')],{},[]),

('Para que ela precisava de uma casa?',C('1.2'),'Shiva e Shakti não têm propriamente uma história: estão absortos um no outro. Mas por duas vezes Shakti quer ampliar o espaço do relacionamento, pedindo uma casa para o verão e um abrigo contra a chuva. Shiva recusa: para ele já são pequenas propostas de separação, e quer ser o tudo dela.',[('Shiva e Shakti, portanto, não têm realmente uma história de relacionamento','Por agora, a fusão de ambos não é ameaçadora para nenhum deles.')],{'s':['casa']},[]),

('Maupassant: o paraíso que acaba em tédio',C('1.2'),'No conto de Maupassant, os amantes se pertencem de corpo e alma e têm o paraíso na terra, até que começam a se entediar. O remédio é o marido contar à mulher seus amores passados: um ato de distanciamento. O amor mais íntimo se esgota se não der direito à separação e não deixar que os dois sejam indivíduos.',[('Guy de Maupassant escreve em seu conto','com a necessidade de uma vida própria.')],{},[]),

('Ciúmes de um livro',C('1.2'),'Um casal moderno combinou não proibir amor algum, desde que o relacionamento continuasse especial. Quando o marido se interessa por outra mulher, a esposa se sente desvalorizada; quando ela se encanta com um livro de Erich Fromm, ele critica Fromm sem conhecê-lo. "Não é possível que vás ficar enciumado por causa de um livro." Por trás da parceria, havia a fantasia de ser tudo um para o outro.',[('Outro exemplo da constelação Shiva-Shakti','como conexão de nossas próprias possibilidades anímicas.')],{'s':['livro']},[]),

('A totalidade não se presenteia',C('1.2'),'Talvez simplifiquemos demais ao censurar o parceiro por uma relação nova, em vez de perguntar o que ela exige de cada um. Só em momentos decisivos realizamos a totalidade numa parceria; depois ela volta a ser tarefa de cada um, porque nenhuma pessoa pode presenteá-la à outra. As pequenas separações cotidianas devem ser vividas, e a dor delas lida como sinal, não como censura.',[('Talvez as pessoas simplifiquem demais quando censuram o parceiro','o tema da separação se torna concomitantemente importante.')],{},[]),

('A escultura de Shiva e Shakti que dança',C('1.4'),'Um homem de 43 anos, em "percurso de desilusão", queria ver tudo como é e desmontar as idealizações do casamento. Sonha com uma escultura de Shiva e Shakti cujas figuras ganham carne e dançam diante dele. Acorda sabendo o que é a totalidade e com a dor de perdê-la: ela tem seu ritmo, vem e vai, e não se deve vivê-la só na projeção.',[('Um homem de 43 anos disse que se encontrava em um','por mais que nos esforcemos reiteradamente por equilíbrio.')],{'s':['danca']},[]),

('O amor sem palavras',C('1.2'),'Há a fantasia do amor sem palavras com um estranho misterioso, numa cidade desconhecida: os corpos dialogam, sem a linguagem que perturba. Nela se esconde o desejo de ser compreendido sem falar, como se o parceiro devesse adivinhar até o que não sentimos. O amor vê as possibilidades do outro, mas para os desejos cotidianos precisa de palavras, que sempre separam um pouco.',[('Um estado de fascinação por meio da fantasia de relacionamento de Shiva e Shakti','mas nisso também, um aspecto do sincero confronto mútuo.')],{},[]),

('Agnes e o coronel: sem medo e sem fingimento',C('1.3'),'Na peça de Max Frisch, Agnes esconde o marido no porão e, toda noite, visita o coronel russo alojado em sua casa, com quem se entende sem palavras: "tão sem receio e fingimento, tão real". Quando o marido invade o idílio, o coronel parte. O amor sem palavras só dura pouco tempo, longe do cotidiano.',[('Esse amor sem palavras é esboçado por Max Frisch','da qual o mundo do cotidiano permanece quase totalmente excluído.')],{},[]),

('A morte de Shakti',C('1.3'),'Os amantes que bastam um ao outro se fecham ao mundo e são excluídos dele. Daksha não convida Shiva para seu grande sacrifício, porque Shiva traz na mão uma caveira em forma de taça. Furiosa, Shakti decide morrer para voltar como filha do Himalaia e dar um filho a Shiva: fecha os nove portões do corpo e explode o corpo. O abraço eterno era infecundo.',[('Na fantasia de relacionamento, como nos sugere o mito de Shiva e Shakti','exatamente como está expresso na reflexão de Shakti de retornar ao mundo como filha de Meneka.')],{'s':['cranio']},[]),

('A ira de Shiva',C('1.3'),'Na fúria do luto, Shiva envia Virabhadra, o senhor de seus exércitos com cara de leão, que devasta o recinto sagrado de Daksha, e ele mesmo entra no combate. A vítima do sacrifício vira gazela; perseguindo-a, Shiva se vê de novo diante do cadáver de Shakti. Como os enlutados, só a raiva o faz esquecer a morta, até que ele prorrompe em soluços como um mortal.',[('Em sua fúria, envia Virabhadra','e ele prorrompeu em soluços selvagens como um mortal comum”.')],{'s':['fogo','leao']},[]),

('As lágrimas de Shiva e a correnteza sem travessia',C('6.2'),'Os deuses temem que as lágrimas ardentes de Shiva queimem a terra; Saturno não consegue agarrar o braseiro, que cai no mar e se torna a correnteza sem travessia que cinge o reino do deus dos mortos. Este mito da criação trata do surgimento do mundo pelo amor e também do surgimento da morte.',[('Quando Brahma vê as lágrimas cálidas de Shiva','amor e morte são verdadeiramente seus temas.')],{'s':['saturno','mar','fogo']},[]),

('Shiva carrega Shakti e se torna pedra',C('1.3'),'Shiva leva o cadáver de Shakti nos ombros rumo ao Oriente, como o enlutado que quer continuar vivendo com o morto. Os deuses a fazem cair pedaço por pedaço, e onde cada membro cai a deusa é adorada: o despedaçamento é necessário para a vida continuar. Envergonhado da dor, Shiva petrifica-se num grande linga, símbolo de sua própria natureza criadora.',[('Agora, para Shiva, segue-se a fase do desapego paulatino da falecida','talvez justamente então somos lançados novamente à nossa natureza primordial e, portanto, seria muito importante refletirmos sobre isso?')],{'s':['pedra']},[]),

('Sacrificar a dor',C('1.3'),'Em todo luto chega a hora de sacrificar a dor, que às vezes ocupa o lugar do morto; para isso é preciso refletir sobre si mesmo e a própria tarefa de vida. Brahma acompanha Shiva até um lago da solidão no Himalaia, onde ele se recolhe, até que a deusa volta como Parvati. Só quando se passa pelo amor e pela separação o amor se torna criador.',[('Nessa fase os deuses pedem que Shiva abandone sua dor','a fim de que cada parceiro possa voltar a refletir mais sobre si mesmo e sobre sua tarefa de vida.')],{'s':['agua','montanha']},[]),

('Os ciúmes como sinal',C('1.2'),'O casal que se dizia só parceiro descobriu que vivia de outra fantasia. O dilema entre ideal e realidade não se resolve: a realidade só se mantém em confronto com o ideal. Os ciúmes não são só querer possuir; são sinal de que o ciumento ficou para trás no relacionamento. Os estímulos de fora não podem vir todos do parceiro e, se não forem repelidos, enriquecem a relação.',[('O casal, que queria construir um relacionamento fundado na parceria','caso não devam ser repelidos.')],{},[]),

('Eu pareceria o bom Deus',C('3.2'),'Herbert queixa-se da namorada enfadonha, que escolheu para modelá-la e então amá-la, mantendo tudo sob controle, como em My Fair Lady: "Eu pareceria o bom Deus". A mulher o admiraria e jamais se separaria dele. A fantasia lhe dá a sensação do poder criador, mas ele sabe que uma mulher é um ser autônomo, "não um pedaço de cera".',[('Chamou-me a atenção o fato de que ele sempre se queixava de sua namorada enfadonha','e por isso fica temporariamente distante.')],{},[]),

('Fantasia amorosa e despotismo oculto',C('1.2'),'Mudar o parceiro sem que ele perceba é um processo educacional sutil, um subproduto do amor ou um ato criador? Perscrutar as melhores possibilidades do outro fica muito perto das intenções pedagógicas de moldá-lo aos próprios desejos. Fantasia amorosa e despotismo oculto estão próximos; o que decide é haver grande amor e autonomia para o outro.',[('Um processo educacional sutil, um subproduto do amor','e se há concessão de autonomia à outra pessoa.')],{},[]),

('Pigmalião e a estátua de marfim',C('1.1'),'Enojado das mulheres, Pigmalião vive só e esculpe em marfim uma mulher como nenhuma poderia ser, e se apaixona pela obra: beija-a, veste-a, deita-a. Na festa de Vênus pede uma esposa semelhante à estátua; em casa, o marfim amolece como cera ao sol e a donzela enrubesce ao beijo e vê, ao mesmo tempo, o céu e o amado.',[('Porque viu mulheres passarem sua vida na prostituição','Ela gerou Pafos, de quem a ilha recebe o nome.')],{'m':['afrodite'],'s':['flor','lirio']},[]),

('Pigmalião: uma fantasia que ganha vida',C('1.1'),'Brahma imaginou uma mulher; Pigmalião a esculpe, mais enérgico, como na Grécia patriarcal. Não encontra mulher que partilhe suas fantasias e nega autonomia à mulher, que fica bela, perfeita, passiva e vazia. Mas não é só desprezo: ele modela tanto sua fantasia de relacionamento que ela ganha vida, e por trás dela está o desejo de poder amar de fato uma mulher.',[('Enquanto Brahma observou, viu e criou uma mulher em sua imaginação','Por trás de sua fantasia de relacionamento também se oculta o desejo de realmente poder amar uma mulher.')],{},[]),

('Tu te tornaste mais belo desde que nos conhecemos',C('1.2'),'Achamos belo o relacionamento quando fazemos o outro crescer pelo nosso amor, como Pigmalião vestindo a estátua. Mas esse ideal deve vir das possibilidades reais do outro, desenvolvido pela confiança e não martelado. Quando demora, somos tentados a empurrar: então a imagem deixa de ser liberdade e vira uma forma em que o outro é forçado a entrar.',[('O desejo de “fazer” algo do parceiro','ambas são tanto criadores quanto criaturas.')],{},[]),

('Reverter Pigmalião',C('1.2'),'Num romance de Geissler, a mulher estimula o marido, um secretário judicial, a ser poeta. Um personagem duvida que a história de Pigmalião possa ser revertida: a estátua feita mulher aprende a cozinhar e põe flores na mesa; o homem criado por uma artista, no terceiro dia, esmurraria a mesa gritando pela comida.',[('A constatação de que a história de Pigmalião','contra esse sujeito arrogante, contra essa terrível personagem.')],{},[]),

('O senhor Pigmai e a olaria',C('4.5'),'Uma mulher de 25 anos sonha que vai como aprendiz à casa de um tal Sr. Pigmai, onde havia uma olaria. Pigmeu quer dizer anão, e os anões são os acompanhantes criativos da Grande Mãe. Na imaginação, ele modela a mulher que ela gostaria de ser; ela, que não gostava de tocar o próprio corpo, passa meses modelando corpos de argila e conquista a relação com seu corpo.',[('O mito de Pigmalião influencia até os sonhos.','e pode, enfim, ousar a entrar também em relacionamentos corporais.')],{'m':['grande-mae']},[]),

('Modele-me como uma obra de arte',C('1.2'),'Há mulheres que clamam por um Pigmalião: "A senhora pode fazer tudo de mim, mas faça algo. Modele-me como uma obra de arte." Exigimos que o parceiro, ou o terapeuta, seja Pigmalião quando não queremos a responsabilidade pela própria vida; e todos corremos o perigo de esperar por um, para depois amaldiçoá-lo.',[('“Pigmalião” não é, de forma alguma, uma fantasia masculina.','ainda que em medida ínfima.')],{},[]),

('O Pigmalião destrutivo: o caso Franza',C('2.5'),'Criação e destruição estão próximas. No romance de Ingeborg Bachmann, o psiquiatra Jordan estuda a esposa como um caso, deixando anotações espalhadas: "Ele me estudava, preparava-me como a um caso". Ele lhe tira o sorriso, a ternura, a compaixão; os lobos não matam o adversário que se humilha. Mas também o Pigmalião destrutivo precisa de quem se deixe destruir.',[('Todos os exemplos do mito de Pigmalião mostram quão próximas','a não ser que o feminino se coloque defensivamente contra esse fator destrutivo.')],{'s':['lobo','maca']},[]),

('Amo a tua forma futura',C('1.2'),'Um homem que se sentia inferior às mulheres se apaixona por uma jovem viciada e organiza sua vida: trabalho, roupas, aulas de dança. "Amo a tua forma futura." Ela se recupera e o deixa por um jovem impetuoso; volta viciada, eles se casam, e quando ela ganha autonomia o casal entra em crise. A fantasia de Pigmalião pode ser positiva, mas deve ter seu tempo e levar a uma nova forma de relacionamento.',[('Uma história de relacionamento na qual Pigmalião desempenhava um importante papel','Então ele pôde abandonar a ideia de punição.')],{},[]),

('A mulher de 45 anos e o jovem de 19',C('1.3'),'Uma mulher de 45 anos se apaixona por um jovem de 19: introduz-o no amor e lhe dá a sensação de ser um jovem deus, sabendo que o amor seria de uma primavera. Ele passa a preferir corridas de motocicleta à cultura que ela lhe mostra, apaixona-se por uma mulher da sua idade, e ela, depois da raiva, aceita o novo amor dele.',[('Uma mulher de 45 anos que estava acostumada a ser cortejada','Também é uma genuína história de amor na qual a sexualidade desempenha importante papel.')],{},[]),

('Ishtar e Tamuz: as núpcias da primavera',C('5.5'),'Na Babilônia, Ishtar, deusa-mãe e do amor, celebra na primavera as núpcias sagradas com Tamuz, o pastor divino, seu filho-amante. No verão seco, Tamuz desce ao reino dos mortos; Ishtar o procura, desce também e morre, até que os deuses lhe mandam a água da vida. Tamuz ressuscita, e as núpcias se repetem: florescer e fenecer seguem-se inevitavelmente.',[('Essa fantasia relacional está apresentada no mito de Ishtar e Tamuz','a abundância e a seca se seguem inevitavelmente uma à outra.')],{'m':['grande-mae','nekyia'],'s':['agua'],},[]),

('O canto nupcial sumério',C('1.4'),'As núpcias sagradas eram reencenadas entre a suma sacerdotisa de Ishtar e o rei. O canto sumério prepara o leito de cedro para a Senhora, que é banhada para o regaço do rei; o rei segue altivo para o regaço sagrado, e ela, saciada, diz: "Pertenço ao herói Idindagã".',[('Tanto as núpcias sagradas quanto a ida ao reino dos mortos','fala-lhe nos lugares santos do acampamento:“Pertenço... ao herói Idindagã”.')],{'s':['banho'],'m':['grande-mae']},[]),

('Menina, ninfa e anciã: a morte feminina',C('9.4'),'Ishtar não entrega simplesmente Tamuz aos mortos: sofre sua morte e desce ela mesma. No matriarcado, a grande deusa era menina na primavera, ninfa no verão e anciã do reino dos mortos no inverno, depois Selene, Afrodite e Hécate. A morte, nesse mito, é feminina: não aniquilamento, mas passagem para uma vida nova.',[('O que é comovente neste mito é que Ishtar de forma alguma','mas participa de seu prazer e de sua dor.')],{'m':['grande-mae','afrodite'],'s':['lua']},[]),

('O fim do complexo de cinderela',C('1.3'),'O mito está por trás da fantasia da mulher mais velha com o jovem: ela se vê como deusa do amor e deusa-mãe, ele como um jovem deus que traz de novo a primavera, e ambos sabem que esse amor é passageiro. Quando a mulher pode identificar-se com as deusas-mãe, criadoras de cultura, perde seu complexo de cinderela.',[('Este mito está por trás da fantasia de relacionamento da mulher mais velha com o jovem','ela perde seu complexo de cinderela.')],{},[]),

('O Cavaleiro da Rosa: o tempo como ampulheta',C('6.1'),'Na ópera de Hofmannsthal, Otaviano, o jovem amante, jura amor eterno à Marechala; ela sente a fragilidade do que é temporal: o tempo corre nos rostos e no espelho e, entre os dois, flui como uma ampulheta; um dia ele a deixará por outra mais jovem. "É preciso ser leve, de coração leve e com mãos leves segurar e tomar, segurar e deixar."',[('Uma relação amorosa entre uma mulher mais velha e um jovem é descrita em O Cavaleiro da Rosa','segurar e tomar, segurar e deixar...”')],{'s':['ampulheta','espelho','rosa']},[]),

('Amar o amor dele por outra',C('1.3'),'Otaviano leva a rosa de prata a Sofia, e os dois se apaixonam. Como autêntica amante, a Marechala ama até o amor dele pela jovem: "Que eu mesma ainda tenha amor por seu amor por outra!" Ele celebra a ressurreição no amor de uma mulher da sua idade; ela fica com a lembrança. No abandonar e ser abandonado, nunca se sabe bem quem deixa quem.',[('Em seguida, Otaviano é escolhido para entregar a rosa argêntea','a fim de que ele possa desligar-se dela.')],{'s':['rosa']},[]),

('O filho adormecido no templo da Grande Mãe',C('9.1'),'Uma mãe preocupada com o filho de 17 anos sonha que ele dorme em posição fetal num templo subterrâneo da Grande Mãe. Triste e comovida, sente que o cedeu à Grande Mãe Vida: ao nos separarmos dos pais pessoais, entram os pais arquetípicos. Na caverna-templo acontece um pós-amadurecimento no abrigo da terra.',[('A este propósito, cito um sonho:','Então Cristóvão se despertará novamente.')],{'m':['grande-mae'],'s':['templo','caverna','crianca']},[]),

('Quando o filho-amante parte, a deusa envelhece',C('9.4'),'O filho-amante exprime o fascínio pelo vir a ser e a energia, amado e nutrido pela Grande Mãe e submetido aos ritmos da natureza. A mulher que vive esse masculino se sente dinâmica e muito feminina. Mas, se o vive no filho, identificada com a deusa, não quer desistir dele; quando ele parte, ela volta a ficar velha, porque perde a vivacidade que ele trazia.',[('Este sonho também sugere, na complexidade do relacionamento Ishtar-Tamuz','pois perde toda a vivacidade que o filho personifica e que também trouxe para dentro de sua vida.')],{'m':['grande-mae','puer']},[]),

('O submarino de casco de tartaruga',C('7.2'),'Um homem de 32 anos sonha que pesca num lago enquanto o filho, mais velho do que é, constrói um submarino com casco de tartaruga; inquieto, vê depois uma bela mulher de 40 anos conversando tranquila com o filho. O filho é sua própria filialidade, criativa e desprotegida, que precisaria unir-se a uma amante maternal para encontrar os ritmos da vida.',[('O mito de Ishtar-Tamuz não diz respeito somente às mulheres.','a sensação de tranquilidade.')],{'s':['agua'],'m':['puer']},[]),
]
