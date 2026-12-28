# Trechos de "Civilização em transição" (C.G. Jung, OC 10/3, Vozes, 2ª ed., trad. Edgar Orth).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; a seção sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
# Fora: homossexualidade, política, juízos gerais sobre mulher/homem/"primitivos", comparações raciais.
# Nota: português brasileiro (tradução de Edgar Orth). Manter tal qual.
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# ══════════════════════════════════════════════════
# I – Sobre o inconsciente (§1-48)
# ══════════════════════════════════════════════════
('Inconsciente pessoal e inconsciente coletivo',C('7.1'),'O inconsciente pessoal consiste em experiências da vida pessoal; o inconsciente coletivo se manifesta na fantasia criativa como um espírito onipresente que conhece o ser humano como mito, e cuja relação vem a ser uma expansão para além de si mesmo.',[('Todo este material constitui o inconsciente pessoal.','Com toda certeza é o artista que mais sabe dizer acerca deste sacrifício do ser humano pessoal, se não nos dermos por satisfeitos com a mensagem dos Evangelhos.')],{'s':['inconsciente']},[]),

('Arquétipos como possibilidades inatas',C('7.4'),'Não se trata de ideias hereditárias, mas de possibilidades inatas de ideias, condições a priori de produzir fantasias — a causa da semelhança dos símbolos e dos motivos mitológicos em toda parte do mundo.',[('Mas não se deve confundir fantasias mitológicas com ideias hereditárias.','Aliás mais significativa que as teorias acadêmicas de nossa ciência.')],{},[]),

('O símbolo como caminho do meio e a função criadora',C('7.4'),'A união da verdade racional com a irracional deve ser encontrada no símbolo, pois é da essência do símbolo conter ambos os lados. E a função criadora de símbolos é a função mais importante do inconsciente.',[('Procura-se e com certeza sempre se há de procurar o "caminho do meio"','aquelas forças criativas que sempre de novo conseguem levar a vida do homem a novos desdobramentos, novas formas e novos horizontes.')],{'s':['cruz','arvore']},[]),

('O sonho do touro: instinto e compaixão',C('7.2'),'Uma senhora idosa sonha com um touro que, num salto, quebra a perna. O sonho expõe o valor do cristianismo contrastando-o com a natureza indomável que, abandonada a si mesma, se fere e desperta compaixão — e convida a uma reconciliação simbólica.',[('Ela estava cantando hinos de igreja','tanto mais contrários serão os conteúdos dele e tanto mais nos escapará o verdadeiro valor do inconsciente.')],{'s':['touro','sacrificio']},[]),

('O inconsciente como bússola',C('7.4'),'Os navios não são conduzidos pelo fenômeno da agulha magnética — é preciso fazer da bússola o guia. O mesmo acontece com a função orientadora do inconsciente: pode-se usá-lo como fonte dos símbolos, mas com a necessária correção consciente.',[('Portanto, o inconsciente só terá para nós uma função criadora de símbolos','para que possa servir aos nossos objetivos.')],{},[]),

# ══════════════════════════════════════════════════
# II – Alma e terra (§49-103)
# ══════════════════════════════════════════════════
('Arquétipos como raízes ctônicas da psique',C('7.1'),'Os arquétipos são sistemas de prontidão que são ao mesmo tempo imagens e emoções — a parte ctônica da psique, aquela através da qual a psique está vinculada à natureza.',[('Em "Estrutura da alma" tentei dar uma visão geral','a influência da terra e de suas leis sobre a psique se manifesta com maior nitidez.')],{},[]),

('As camadas da psique: a metáfora do edifício',C('7.4'),'Suponhamos um edifício cujo andar mais alto data do século XIX e cujo porão contém alicerces romanos e uma caverna com instrumentos de pedra. Essa construção se assemelha à estrutura psíquica: vivemos no andar mais alto e só vagamente sabemos que o térreo é antigo.',[('Trata-se de um problema não só muito complexo','aquelas forças criativas que sempre de novo conseguem levar a vida do homem a novos desdobramentos, novas formas e novos horizontes.')],{},[]),

('A mãe como vivência arquetípica',C('9.4'),'A criança vivencia a mãe não como personalidade individual, mas como arquétipo carregado de infinitos significados. No inconsciente, a mãe continua como poderosa imagem que colore as relações com a mulher, a sociedade, o sentimento.',[('Não foi por acaso que escolhi precisamente o exemplo de uma manifestação infantil do arquétipo.','a "matéria" em geral.')],{'s':['mae']},[]),

('Anima e animus: definição e nomeação',C('1.1'),'Com o amadurecimento sexual, um novo arquétipo é constelado: no homem, o arquétipo da mulher; na mulher, o do homem. Jung deu ao arquétipo feminino no homem o nome de anima e ao masculino na mulher o nome de animus.',[('Tudo isso desaparece com a ampliação e desenvolvimento da consciência.','o nome de animus.')],{'s':['anima']},[]),

('Anima como companheira ou prostituta; animus como opinião',C('1.1'),'A imagem da anima é supraindividual: se o caso for propício, é companheira e amiga; se for adverso, é prostituta. E o animus irrompe não como sentimento, mas como opinião — um pensamento irracional que sempre tem razão e a última palavra.',[('Há realmente muitos homens que sabem descrever exatamente','o animus pensamento irracional.')],{'s':['anima']},[]),

# ══════════════════════════════════════════════════
# III – O homem arcaico (§104-147)
# ══════════════════════════════════════════════════
('A magia é a ciência da selva',C('7.4'),'O homem primitivo tem sua psique fora, nos objetos. Seu território não é geográfico: contém sua mitologia e religião, todo seu pensamento e sentimentos, na medida em que tudo isso lhe é inconsciente.',[('\"A magia é a ciência da selva\".','Hoje em dia, Deus fala com os ingleses através de sonhos, mas não com o curandeiro dos Elgonyi, porque são os ingleses que detêm o poder.')],{},[]),

# ══════════════════════════════════════════════════
# IV – O problema psíquico do homem moderno (§148-196)
# ══════════════════════════════════════════════════
('O homem moderno: solitário no ápice',C('4.2'),'Moderno é aquele que vive no presente mais imediato: sobre ele só o céu, debaixo dele toda a humanidade, e à frente o abismo do futuro. Quem chega a esta consciência é necessariamente solitário.',[('O problema psíquico do homem moderno é uma dessas questões indefinidas','do qual tudo pode surgir.')],{},[]),

('A descoberta da psicologia como sintoma',C('7.4'),'Enquanto uma religião viva continha toda a plenitude da vida, não havia problema psíquico. A descoberta da psicologia se deu quando a religião já não continha a vida — e o próprio fato de termos uma psicologia é sintoma de profundo estremecimento da psique.',[('Se existe alguma forma ideal e ritual externa','simplesmente considerado rebelde, louco ou delinquente.')],{},[]),

# ══════════════════════════════════════════════════
# VI – A mulher na Europa (§236-275)
# ══════════════════════════════════════════════════
('Eros e Logos: o amor precisa do espírito',C('7.4'),'A mulher está cada vez mais consciente de que só o amor pode dar satisfação plena, assim como o homem percebe que só o espírito dá à vida sentido. No fundo, ambos buscam a relação psíquica: o amor precisa do espírito e o espírito do amor.',[('Certamente a mulher de hoje está preocupada','e o espírito do amor.')],{},[]),

# ══════════════════════════════════════════════════
# VII – A importância da psicologia para a época atual (§276-332)
# ══════════════════════════════════════════════════
('Pecado original como tomada de consciência',C('7.1'),'O relato bíblico colocou a harmonia no começo e declarou a primeira tomada de consciência — "sereis iguais a Deus" — como o pecado fatal. Mas a conquista da consciência foi o fruto mais precioso da árvore da vida.',[('O primitivo sente a divisão da alma sempre como inconveniente e doentia','lhe dê a vitória maior ainda sobre si mesmo.')],{'m':['queda','paraiso'],'s':['arvore','serpente']},[]),

('O sonho como porta oculta',C('7.2'),'O sonho é a porta pequena e oculta no interior da psique — abre para a noite primordial que era psique quando não havia consciência do eu. No sonho entramos no mais profundo, mais verdadeiro e mais eterno da pessoa.',[('Aqui Mefistófeles murmura aprovando:','nele procurar aqueles critérios que nos possam aproximar novamente dos fatos básicos do ser humano?')],{},[]),

('Os grandes acontecimentos da história são os de menor importância',C('7.4'),'O fator realmente histórico está oculto: guerras e revoluções são sintomas superficiais. Essencial é a vida subjetiva do indivíduo — só ela faz história, somente nela acontecem as grandes transformações. Nossa época somos nós!',[('Olhando para a história da humanidade só vemos a superfície mais externa','Sua dificuldade aparentemente insolúvel deve, evidentemente, ser insolúvel para que você não continue procurando remédios que sabemos de antemão serem ineficazes.')],{},[]),

# ══════════════════════════════════════════════════
# VIII – A situação atual da psicoterapia (§333-370)
# ══════════════════════════════════════════════════
('A personalidade do médico, não a técnica',C('7.4'),'Na psicoterapia, a personalidade do doente exige a presença da personalidade do médico. O importante não é a técnica, mas a pessoa que usa o método — pois o objeto da terapia não é a neurose, mas a pessoa que tem neurose.',[('Por muito tempo imaginamos ser possível tratar a psicoterapia "tecnicamente"','experiência psíquica vivida num grupo familiar ou social.')],{},[]),

('A neurose contém ouro',C('7.4'),'A neurose não é apenas algo negativo; é também algo positivo. Nela está um pedaço ainda não desenvolvido da personalidade, parte preciosa da psique sem a qual o homem está condenado à resignação e amargura.',[('A neurose absolutamente não é apenas algo negativo','esta complexidade é tão grande que de antemão podemos afirmar de cada teoria da neurose ser ela um esboço quase sem valor, a não ser que apresente um quadro gigantesco da psique, de dimensão inconcebível.')],{},[]),

('Cada caso como novo e único',C('7.4'),'A regra fundamental do psicoterapeuta é considerar cada caso como novo e único. Assim se chega mais próximo da verdade.',[('A regra fundamental do psicoterapeuta é considerar cada caso como novo e único.','para que possa servir aos nossos objetivos.')],{},[]),

('Não é a neurose que é curada: é ela que nos cura',C('7.4'),'Não se deveria procurar como liquidar uma neurose, mas o que ela significa, o que ensina, qual sua finalidade. Uma neurose estará realmente liquidada quando tiver liquidado a falsa atitude do eu.',[('Não se deveria procurar saber como liquidar uma neurose','sua mais audaz tentativa e sua melhor aventura.')],{},[]),

('Religiões como sistemas psicoterapêuticos',C('8.2'),'As religiões são sistemas psicoterapêuticos no sentido mais exato da palavra e em grande escala. São o credo e o reconhecimento da alma e, ao mesmo tempo, revelação da natureza da alma.',[('Há milênios que o espírito da humanidade se preocupou com a alma doente','separação dos fundamentos e dimensões do fenômeno psíquico universalmente percebidos e reconhecidos')],{},[]),

# ══════════════════════════════════════════════════
# XVI – A consciência na visão psicológica (§825-857)
# ══════════════════════════════════════════════════
('O arquétipo: definição e natureza',C('7.4'),'O arquétipo é derivado da observação de que mitos e contos contêm motivos que aparecem sempre e em toda parte. São formas irrepresentáveis, inconscientes e pré-existentes, parte da estrutura hereditária da psique, que se manifestam como fenômeno espontâneo — e determinam o antropomorfismo das imagens de Deus.',[('O conceito de arquétipo foi tantas vezes mal entendido','Mas isto não é razão suficiente para qualquer juízo metafísico, seja positivo ou negativo.')],{},[]),

# ══════════════════════════════════════════════════
# XVII – O bem e o mal na psicologia analítica (§858-886)
# ══════════════════════════════════════════════════
('O bem e o mal como princípios',C('7.4'),'Bem e mal são princípios que existem antes de nós e perdurarão depois de nós. "Sereis como Deus, conhecendo o bem e o mal" — só os deuses o sabem, nós não. Nosso julgamento deve ser muito prudente e hipotético, jamais apodítico.',[('Se quisermos entender uma questão tão complexa quanto o bem e o mal','As concepções morais são muitas vezes tão divergentes quanto diverge nosso paladar do dos esquimós no tocante a guloseimas.')],{'s':['sombra']},[]),

('Confrontar a sombra revela a luz: o si-mesmo',C('7.1'),'Quem percebe ao mesmo tempo sua sombra e sua luz enxerga-se dos dois lados e fica no meio. É o segredo da atitude oriental: a observação dos opostos ensina o caráter do maia. O "si-mesmo" não é apenas um eu mais intensificado, mas a totalidade psíquica que está em todos os seres.',[('Quando observamos o comportamento das pessoas que se veem confrontadas','É a totalidade psíquica.')],{'s':['sombra','mandala']},[]),

('Os verdadeiros mistérios nos possuem',C('7.4'),'Os verdadeiros mistérios não se pode revelá-los porque ninguém sabe o que são. O homem necessita de mistérios e, por não ter noção dos verdadeiros, forja alguns artificiais. Não somos nós que temos mistérios secretos: são os verdadeiros mistérios que nos têm.',[('Fala-se, por exemplo, que a psicologia do inconsciente leva a uma ética esotérica.','são os verdadeiros mistérios que nos têm.')],{},[]),
]
