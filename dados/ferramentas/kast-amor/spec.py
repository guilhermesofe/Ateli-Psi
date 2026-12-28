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
]
