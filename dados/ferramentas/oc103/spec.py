# Trechos de "Civilização em transição" (C.G. Jung, OC 10/3, Vozes, ed. digital 2013, trad. Lúcia Mathilde Endlich Orth).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; a seção sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
# 28/12: o Arthur liberou os juízos gerais sobre a mulher, o homem e o primitivo. Continuam fora: comparação racial (ensaio XXII, "going black"), juízos sobre "o indiano", homossexualidade, política, juízos gerais sobre mulher/homem/"primitivos", comparações raciais.
# Nota: português brasileiro (tradução de Lúcia Mathilde Endlich Orth). Manter tal qual.
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# ══════════════════════════════════════════════════
# I – Sobre o inconsciente (§1-48)
# ══════════════════════════════════════════════════
('Inconsciente pessoal e inconsciente coletivo',C('7.1'),'O inconsciente pessoal consiste em experiências da vida pessoal; o inconsciente coletivo se manifesta na fantasia criativa como um espírito onipresente que conhece o ser humano como mito, e cuja relação vem a ser uma expansão para além de si mesmo.',[('Todo este material constitui o inconsciente pessoal.','Com toda certeza é o artista que mais sabe dizer acerca deste sacrifício do ser humano pessoal, se não nos dermos por satisfeitos com a mensagem dos Evangelhos.')],{},[]),

('Arquétipos como possibilidades inatas',C('7.4'),'Não se trata de ideias hereditárias, mas de possibilidades inatas de ideias, condições a priori de produzir fantasias — a causa da semelhança dos símbolos e dos motivos mitológicos em toda parte do mundo.',[('Mas não se deve confundir fantasias mitológicas com ideias hereditárias.','Aliás mais significativa que as teorias acadêmicas de nossa ciência.')],{},[]),

('O símbolo como caminho do meio e a função criadora',C('7.4'),'A união da verdade racional com a irracional deve ser encontrada no símbolo, pois é da essência do símbolo conter ambos os lados. E a função criadora de símbolos é a função mais importante do inconsciente.',[('Procura-se e com certeza sempre se há de procurar o "caminho do meio"','aquelas forças criativas que sempre de novo conseguem levar a vida do homem a novos desdobramentos, novas formas e novos horizontes.')],{'s':['cruz','arvore']},[]),

('O sonho do touro: instinto e compaixão',C('7.2'),'Uma senhora idosa sonha com um touro que, num salto, quebra a perna. O sonho expõe o valor do cristianismo contrastando-o com a natureza indomável que, abandonada a si mesma, se fere e desperta compaixão — e convida a uma reconciliação simbólica.',[('Ela estava cantando hinos de igreja','tanto mais contrários serão os conteúdos dele e tanto mais nos escapará o verdadeiro valor do inconsciente.')],{'s':['boi']},[]),

('O inconsciente como bússola',C('7.4'),'Os navios não são conduzidos pelo fenômeno da agulha magnética — é preciso fazer da bússola o guia. O mesmo acontece com a função orientadora do inconsciente: pode-se usá-lo como fonte dos símbolos, mas com a necessária correção consciente.',[('Portanto, o inconsciente só terá para nós uma função criadora de símbolos','para que possa servir aos nossos objetivos.')],{},[]),

# ══════════════════════════════════════════════════
# II – Alma e terra (§49-103)
# ══════════════════════════════════════════════════
('Arquétipos como raízes ctônicas da psique',C('7.1'),'Os arquétipos são sistemas de prontidão que são ao mesmo tempo imagens e emoções — a parte ctônica da psique, aquela através da qual a psique está vinculada à natureza.',[('Em "Estrutura da alma" tentei dar uma visão geral','a influência da terra e de suas leis sobre a psique se manifesta com maior nitidez.')],{},[]),

('As camadas da psique: a metáfora do edifício',C('7.4'),'Suponhamos um edifício cujo andar mais alto data do século XIX e cujo porão contém alicerces romanos e uma caverna com instrumentos de pedra. Essa construção se assemelha à estrutura psíquica: vivemos no andar mais alto e só vagamente sabemos que o térreo é antigo.',[('Permitam-me a seguinte comparação:','necessariamente não precisa sê-lo, ou pelo menos não precisa continuar sendo.')],{'s':['casa']},[]),

('A mãe como vivência arquetípica',C('9.4'),'A criança vivencia a mãe não como personalidade individual, mas como arquétipo carregado de infinitos significados. No inconsciente, a mãe continua como poderosa imagem que colore as relações com a mulher, a sociedade, o sentimento.',[('Não foi por acaso que escolhi precisamente o exemplo de uma manifestação infantil do arquétipo.','a "matéria" em geral.')],{'s':['mae'],'m':['grande-mae']},[]),

('Anima e animus: definição e nomeação',C('1.1'),'Com o amadurecimento sexual, um novo arquétipo é constelado: no homem, o arquétipo da mulher; na mulher, o do homem. Jung deu ao arquétipo feminino no homem o nome de anima e ao masculino na mulher o nome de animus.',[('Tudo isso desaparece com a ampliação e desenvolvimento da consciência.','o nome de animus.')],{},[('Tudo isso desaparece','Tudo isso [a "participation mystique" entre pais e filhos] desaparece')]),

('Anima como companheira ou prostituta; animus como opinião',C('1.1'),'A imagem da anima é supraindividual: se o caso for propício, é companheira e amiga; se for adverso, é prostituta. E o animus irrompe não como sentimento, mas como opinião — um pensamento irracional que sempre tem razão e a última palavra.',[('Há realmente muitos homens que sabem descrever exatamente','o animus pensamento irracional.')],{},[]),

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
# ══════════════════════════════════════════════════
# VII – A importância da psicologia para a época atual (§276-332)
# ══════════════════════════════════════════════════
('Pecado original como tomada de consciência',C('7.1'),'O relato bíblico colocou a harmonia no começo e declarou a primeira tomada de consciência — "sereis iguais a Deus" — como o pecado fatal. Mas a conquista da consciência foi o fruto mais precioso da árvore da vida.',[('O primitivo sente a divisão da alma sempre como inconveniente e doentia','lhe dê a vitória maior ainda sobre si mesmo.')],{'s':['arvore','serpente']},[]),

('O sonho como porta oculta',C('7.2'),'O sonho é a porta pequena e oculta no interior da psique — abre para a noite primordial que era psique quando não havia consciência do eu. No sonho entramos no mais profundo, mais verdadeiro e mais eterno da pessoa.',[('O sonho é a porta pequena e oculta','nele procurar aqueles critérios que nos possam aproximar novamente dos fatos básicos do ser humano?')],{},[]),

('Os grandes acontecimentos da história são os de menor importância',C('7.4'),'O fator realmente histórico está oculto: guerras e revoluções são sintomas superficiais. Essencial é a vida subjetiva do indivíduo — só ela faz história, somente nela acontecem as grandes transformações. Nossa época somos nós!',[('Olhando para a história da humanidade só vemos a superfície','levou para este beco sem saída".')],{},[]),

# ══════════════════════════════════════════════════
# VIII – A situação atual da psicoterapia (§333-370)
# ══════════════════════════════════════════════════
('A personalidade do médico, não a técnica',C('7.4'),'Na psicoterapia, a personalidade do doente exige a presença da personalidade do médico. O importante não é a técnica, mas a pessoa que usa o método — pois o objeto da terapia não é a neurose, mas a pessoa que tem neurose.',[('Por muito tempo imaginamos ser possível tratar a psicoterapia "tecnicamente"','experiência psíquica vivida num grupo familiar ou social.')],{},[]),

('A neurose contém ouro',C('7.4'),'A neurose não é apenas algo negativo; é também algo positivo. Nela está um pedaço ainda não desenvolvido da personalidade, parte preciosa da psique sem a qual o homem está condenado à resignação e amargura.',[('A neurose absolutamente não é apenas algo negativo','resignação, amargura e outras coisas hostis à vida.')],{},[]),

('Cada caso como novo e único',C('7.4'),'A regra fundamental do psicoterapeuta é considerar cada caso como novo e único. Assim se chega mais próximo da verdade.',[('A técnica é sempre um esquema sem alma','Assim se chega mais próximo da verdade.')],{},[]),

('Não é a neurose que é curada: é ela que nos cura',C('7.4'),'Não se deveria procurar como liquidar uma neurose, mas o que ela significa, o que ensina, qual sua finalidade. Uma neurose estará realmente liquidada quando tiver liquidado a falsa atitude do eu.',[('O simbolismo neurótico é ambíguo;','por medo ou por outra razão qualquer, sempre procurou excluir.'),('Não se deveria procurar saber como liquidar uma neurose','sua mais audaz tentativa e sua melhor aventura.')],{},[]),

('Religiões como sistemas psicoterapêuticos',C('8.2'),'As religiões são sistemas psicoterapêuticos no sentido mais exato da palavra e em grande escala. São o credo e o reconhecimento da alma e, ao mesmo tempo, revelação da natureza da alma.',[('Há milênios que o espírito da humanidade se preocupou com a alma doente','de que a pessoa necessita para sua existência psíquica.')],{},[]),

# ══════════════════════════════════════════════════
# XVI – A consciência na visão psicológica (§825-857)
# ══════════════════════════════════════════════════
('O arquétipo: definição e natureza',C('7.4'),'O arquétipo é derivado da observação de que mitos e contos contêm motivos que aparecem sempre e em toda parte. São formas irrepresentáveis, inconscientes e pré-existentes, parte da estrutura hereditária da psique, que se manifestam como fenômeno espontâneo — e determinam o antropomorfismo das imagens de Deus.',[('O conceito de arquétipo foi tantas vezes mal entendido','Mas isto não é razão suficiente para qualquer juízo metafísico, seja positivo ou negativo.')],{},[]),

# ══════════════════════════════════════════════════
# XVII – O bem e o mal na psicologia analítica (§858-886)
# ══════════════════════════════════════════════════
('Só os deuses conhecem o bem e o mal',C('7.4'),'Bem e mal são princípios que existem antes e depois de nós; quem tem certeza de antemão do que é bom ou mau se comporta como se fosse um deus. Só o sabemos abstratamente, e o juízo depende do critério de cada um.',[('Se quisermos entender uma questão tão complexa quanto o bem e o mal','outra pessoa pode nem se interessar.')],{},[]),

('O bem e o mal como aspectos de Deus',C('7.4'),'Diante do conflito do paciente, o terapeuta procede empiricamente. Levados à raiz, bem e mal são princípios, aspectos e nomes de Deus: algo numinoso, mais forte do que nós, que não se pode dominar, só deixar-se dominar por ele.',[('Minha posição diante desse problema é empírica','Aqui temos algo insuperável em ação.')],{},[('Minha posição diante desse problema','Minha posição diante desse problema [o do bem e do mal]')]),

('Cair na lama para amadurecer: a feliz culpa',C('7.4'),'Às vezes a pessoa precisa experimentar e sofrer o mal para largar o farisaísmo e amadurecer; quem foge da própria sombra e se gaba da túnica imaculada não sabe do que deveria ser redimido. O mal não deixa de ser mal: é preciso acostumar-se com o paradoxo.',[('É presunção nossa poder dizer sempre o que é bom ou mau para o paciente.','Não há outra saída a não ser acostumar-se com esta ideia paradoxal.')],{'s':['sombra']},[]),

('Confrontar a sombra revela a luz: o si-mesmo',C('7.1'),'Quem percebe ao mesmo tempo sua sombra e sua luz enxerga-se dos dois lados e fica no meio. É o segredo da atitude oriental: a observação dos opostos ensina o caráter do maia. O "si-mesmo" não é apenas um eu mais intensificado, mas a totalidade psíquica que está em todos os seres.',[('Quando observamos o comportamento das pessoas que se veem confrontadas','É a totalidade psíquica.')],{'s':['sombra','mandala']},[]),

('Os verdadeiros mistérios nos possuem',C('7.4'),'Os verdadeiros mistérios não se pode revelá-los porque ninguém sabe o que são. O homem necessita de mistérios e, por não ter noção dos verdadeiros, forja alguns artificiais. Não somos nós que temos mistérios secretos: são os verdadeiros mistérios que nos têm.',[('Fala-se, por exemplo, que a psicologia do inconsciente leva a uma ética esotérica.','são os verdadeiros mistérios que nos têm.')],{},[]),

# ══════════════════════════════════════════════════
# Acrescentadas em 28/12 (o mk.py ordena pela posição no livro)
# ══════════════════════════════════════════════════
# V – O problema amoroso do estudante (fora: homossexualidade, prostituição, juízos gerais sobre a mulher e o homem, casamento de estudantes)
('O amor, força do destino',C('1.2'),'O amor é problema em qualquer idade, uma das grandes forças do destino, do céu ao inferno. Toca todos os aspectos da vida, mas é sobretudo um problema individual: como a crença religiosa, não se curva a nenhuma regra.',[('O amor é sempre um problema em qualquer idade.','não se curvando a nenhuma regra tradicional.')],{},[]),

('Todo amor verdadeiro é um sacrifício',C('1.2'),'Não há meio simples de tornar fácil o que é difícil. O amor verdadeiro pede vínculo duradouro e responsável e sacrifica as ilusões das próprias possibilidades; como a fé, exige entrega total e só se revela aos seus mais bravos cavaleiros.',[('Não é possível discutir hoje o problema do amor sem falar também da utopia do amor livre','tentativas de tornar fácil o que real e irrestritamente é difícil.'),('Como não existe erva contra a morte','ambos só se revelam aos seus mais bravos cavaleiros.')],{},[]),

('O amor custa caro',C('1.2'),'Egoísmo, covardia e ambição querem convencer-nos a não levar o amor a sério; mas ele só recompensa quem o leva a sério. A sexualidade vivida só como sexualidade é animalesca; como expressão do amor, é santificada.',[('O amor custa caro e nunca deveríamos tentar torná-lo barato.','pois está enobrecido.')],{},[]),

# XVIII – Prólogo aos Estudos de Toni Wolff
('O ponto cego do analista',C('7.4'),'No grupo aparecem reações que nunca se constelam diante de um só indivíduo. Só o que o analista viveu e tornou consciente pode ser discutido; o perigo é que, por medo de se sentir inferior, oponha à realidade psicológica um teorema esquemático.',[('É no grupo que acontecem os fatos que nunca são constelados a um indivíduo','distinguir entre resistência justificada e injustificada por parte do paciente.')],{},[]),

('O grupo e o autoesquecimento',C('2.1'),'Quanto maior o grupo, mais a pessoa funciona como ser coletivo, até o autoesquecimento. O grupo seduz como os pais: promete livrar do doloroso confronto consigo mesmo. A tarefa é ter consciência da própria singularidade, sem a qual a pessoa submerge no coletivo.',[('Da mesma forma que o indivíduo, o grupo é influenciado por muitos fatores típicos','podem ocorrer efeitos prejudiciais sob vários aspectos.')],{},[]),

('Só tem direito às peculiaridades quem lutou por elas',C('7.4'),'Proteger a individualidade do aluno sem confrontá-la com os valores coletivos forma individualistas inadaptados. As peculiaridades não são mérito: só ganham valor quando a consciência reflete e decide sobre elas, e o educador só tem autoridade se fez o próprio autoconhecimento.',[('Quanto mais "científica" pretende ser a educação','Estas qualidades não se conseguem jamais através de ganância mimada e indulgente.')],{},[]),

('Ampliação e comparação: as pontes da psique',C('7.4'),'Os fenômenos da psicologia dos complexos quase não se deixam experimentar: é preciso descrevê-los e explicá-los pela ampliação e pela comparação, sem desprezar as analogias superficiais e casuais, que são justamente as pontes das associações psíquicas.',[('Mas o conhecimento empírico é constituído de muitas experiências individuais','pois estas são precisamente as pontes para as associações psíquicas.')],{},[]),

# XXII – As complicações da psicologia americana: fora inteiro (comparações raciais, "contágio racial", estereótipos nacionais).
# XXIII – A Índia, um mundo de sonhos (fora: juízos sobre "o hindu", a mulher indiana e a europeia, roupas, vozes inglesas; comparação entre religiões no § 990)
('Um hospício de abstrações',C('7.4'),'Talvez a Índia seja o mundo verdadeiro e o branco viva num hospício de abstrações. Lá a vida não se retraiu para a cápsula da cabeça: é o corpo todo que vive. O europeu vive numa redoma de ar europeu e se afogaria no que só conquistou em fantasia.',[('É possível que a Índia seja o mundo verdadeiro','que o branco viva num hospício de abstrações.'),('A vida na Índia não se retraiu para dentro da cápsula da cabeça.','uma vez que se transpõe a barreira de vidro.')],{},[]),

('O Taj Mahal: eros em sua forma mais pura',C('1.3'),'Num mundo de tirania e crueldade, o Taj Mahal é um sonho celeste cristalizado em pedra, arrancado do coração de um grande amante por uma perda incurável. Nada de misterioso nem de simbólico: é a sublime expressão do amor humano por um ser humano.',[('Num mundo de tirania e crueldade, um sonho celeste cristalizado em pedra: o Taj Mahal.','É a sublime expressão do amor humano por um ser humano.')],{},[]),

('A stupa de Sanchi: a forma redonda da perfeição',C('7.6'),'Buda indicou que seus restos fossem enterrados entre duas tigelas de arroz, uma sobre a outra: a stupa é a de cima. A forma arredondada, símbolo da perfeição desde os tempos antigos, tem a simplicidade, a austeridade e a lucidez da doutrina de Buda; é o segredo da Índia.',[('Nas mesmas planícies do norte da Índia, em torno de dois mil anos antes do tempo dos mongóis','Ao menos é tolerado como sendo um avatar de Vishnu.')],{'s':['circulo','templo']},[]),

# XXIV – O que a Índia nos pode ensinar (fora: "o indiano não pensa" e as comparações com o primitivo, §§ 1.007, 1.011–1.012; "negros ou polinésios" e "o branco … sua própria raça", cortados com [...])
('O gênio diz as coisas erradas no tempo certo',C('7.4'),'Buda ensinou que o homem iluminado é o redentor até de seus deuses, cedo demais para a Índia. O gênio fala a um mundo temporal a partir de um mundo eterno: perturba o processo histórico, que precisa parar para digerir o que ele trouxe, mas é o curador do seu tempo.',[('Por que a Índia perdeu sua maior luz','tudo o que revela de verdade eterna é salutar.')],{},[]),

('A mente sobe aos céus, o bárbaro desce ao inferno',C('7.1'),'A evolução do Ocidente foi interrompida por uma espiritualidade superior à sua, e a consciência se separou do inconsciente: disciplinados de um lado, primitivos oprimidos do outro. Por isso, quanto mais alto o êxito técnico, mais diabólico o seu mau uso. Melhor seria diferenciar o homem todo.',[('Nossa evolução ocidental a partir de um grau primitivo foi repentinamente interrompida','pertencentes a um nível superior de civilização.'),('Fomos parados no meio de um politeísmo ainda bárbaro','mas nós devemos envergonhar-nos de nós mesmos.'),('Com certeza não é este o único modo pelo qual o homem se torna civilizado','evitar a dissociação fatal entre a metade superior e inferior.')],{},[]),

('A lição de Konarak',C('2.2'),'A melhor lição da Índia: sentar à sombra do Pagode Preto de Konarak, coberto de obscenidades, e analisar com honestidade as próprias reações, sentimentos e pensamentos. Quem fizer bem esse trabalho aprenderá algo sobre si mesmo que nunca ouviu de ninguém.',[('Se alguém quiser aprender a melhor lição que a Índia pode ensinar','ainda que lhe possa trazer muita dor de cabeça.')],{'s':['templo']},[]),

# III – O homem arcaico (fora: os juízos gerais sobre "o primitivo", §§ 106, 108–112, 132–134, 143; ficam os trechos em que a observação se volta para nós)
('Os acasos vêm em séries',C('7.2'),'"Uma desgraça nunca vem sozinha": a sabedoria proverbial é ciência primitiva. Três copos que se partem em seguida bastam para alguém trocar a crença nas causas naturais pela de um poder arbitrário. Negamos esses fatos porque rompem nossa ordem do mundo.',[('De preferência os acasos acontecem em séries ou grupos maiores e menores.','E, daí, o que mais não é possível?')],{},[]),

('Tropeçar: o presságio que vem de dentro',C('7.2'),'Quem não está bem consigo mesmo tropeça, deixa cair, esquece. Para o civilizado são futilidades; na selva, perigo mortal. O que chamamos de estado psicológico alterado, o homem arcaico lê como presságio ou bruxaria.',[('Quando um pueblo não se sente interiormente bem','são presságios objetivamente condicionados ou bruxaria.')],{},[]),

('O que combatemos no outro é nossa própria inferioridade',C('2.4'),'A participation mystique também existe entre nós: emprestamos ao outro a nossa psicologia e lhe atribuímos o mal que não reconhecemos em nós. Já não queimamos ninguém, mas o fazemos sofrer com nossos juízos; o mundo continua cheio de bodes expiatórios.',[('Lévy-Bruhl usou para essas estranhas relações a expressão participation mystique.','O que combatemos nele é, em geral, nossa própria inferioridade.')],{'s':['sombra']},[('essas estranhas relações','essas estranhas relações [entre homens, animais e coisas]')]),

('O sol ou o olho: desespiritualizar a natureza',C('7.1'),'O homem arcaico projeta a psique nas coisas e não percebe que o extraordinário o impressiona porque ele lhe empresta seu espanto. É o sol que ilumina o mundo, ou o sol é produto do olho? O arcaico crê no sol; o civilizado, no olho, e desespiritualiza a natureza para dominá-la.',[('Em resumo poderíamos dizer que o principal traço do homem arcaico','pelo menos quando procura ser objetivo.')],{'s':['sol']},[]),

('A psique veio de fora?',C('7.1'),'Se a teoria do mana estivesse certa, a beleza nos atingiria por si, e o existente seria um campo de forças. Levada ao fim, ela pergunta se a psique nasce em nós ou se, no começo da consciência, estava fora, como espíritos e poderes, e foi aos poucos tomando lugar dentro da pessoa.',[('Será que, ao menos por um momento, teríamos a coragem','esse mundo que agora chamamos psique?')],{},[]),

('Senhor, em tuas mãos entrego meu espírito',C('8.2'),'Os Elgonyi sopram e cospem nas mãos e as voltam para o sol nascente, sem saber por quê, como o sr. Müller esconde ovos de Páscoa sem saber por quê. A saliva é mana, o sopro é espírito: o gesto é uma oração sem palavras que oferece a Deus a alma viva.',[('É impossível inferir qualquer sistema filosófico a partir do pensamento primitivo da humanidade.','absolutamente nada encontrei.'),('Eles não tinham qualquer costume religioso.','"Senhor, em tuas mãos entrego meu espírito".')],{'s':['sol','ovo']},[]),

# VI – A mulher na Europa (fora quase inteiro: juízos gerais sobre a mulher e o homem, casamento, escravos e "going black" nos §§ 249–250, política)
('Fazer história: começar, não continuar',C('4.3'),'Quem vive no presente já não pode voltar ao passado sem perda irreparável: é construtor e destruidor, e abre caminho em terreno virgem. Ninguém faz história sem arriscar a própria pele; continuar até os animais sabem, começar é prerrogativa do homem, e criar cultura é tarefa de quem passou do meio da vida.',[('Mas o homem que é do presente – seja qual for a razão – já não pode retornar ao passado','já fez tropeçar mais de um inovador.'),('Trata-se, afinal, de saber se queremos ser a-históricos','é a única prerrogativa do homem que o coloca acima dos animais.'),('Ninguém pode dispor previamente do presente','dos que já transpuseram o meridiano da vida.')],{},[]),

('Sepulcros caiados: a respeitabilidade como máscara',C('1.6'),'Respeitável é quem corresponde à expectativa pública e apresenta uma máscara ideal, que no fundo é fraude. A boa forma não é fraude; mas quando a respeitabilidade reprime a psique, nos tornamos o que Jesus chamou de sepulcros caiados.',[('Qualquer pessoa é respeitável quando pode mostrar-se abertamente','aquilo que Jesus Cristo chamou "sepulcros caiados".')],{'s':['mascara']},[]),

('O homem mais feio: não há luz sem sombra',C('2.3'),'Bem entendido, o "humano" é uma média por baixo: o passo que Zaratustra não conseguiu dar, em direção ao homem mais feio. Separar-se do que está embaixo é ilusão: não há altura sem profundidade, nem luz sem sombra, e ninguém é redimido de um pecado que não cometeu.',[('A palavra "humano", que parece soar tão bela','não é aquilo que trará prazer, mas aquilo que ele teme.')],{'s':['sombra']},[]),

# XVI – A consciência na visão psicológica
('Mãos sujas de lama: a consciência que julga no sonho',C('7.2'),'Um comerciante recebe uma oferta que parece honesta e sonha com as mãos cobertas de lama preta: o negócio era sujo. Sem que ele soubesse, uma personalidade inconsciente reconheceu a fraude e a própria ganância e deu a sentença da consciência.',[('Não raro o juízo moral é deslocado para um sonho subsequente','O sonho apresentou este raciocínio de modo plástico.'),('O que aconteceu foi, na verdade, um ato inconsciente','uma personalidade inconsciente que realiza o ato necessário da consciência.')],{},[]),

('A psique é natureza, não vontade',C('7.4'),'Se o inconsciente dependesse da consciência, a psique poderia ser transformada em algo premeditado. Mas ela é natureza: deixa-se modificar em alguns pontos, com arte, ciência e paciência, e os melhores resultados vêm quando o inconsciente colabora.',[('Se o inconsciente dependesse da consciência psicológica','mas não em um ser ideal imaginado.'),('Ainda que certas pessoas vivam na ilusão','quando a natureza não vem em nosso auxílio.')],{},[]),

('O sonho que exorta e o sonho que seduz',C('7.2'),'Uma senhora de conduta irrepreensível era perseguida por sonhos obscenos. O inconsciente tanto exorta quanto seduz: ao lado da consciência reta há uma falsa, que troca o bem pelo mal. Sem o apoio do código moral, a consciência sucumbe facilmente à fraqueza.',[('Fui procurado certa vez por uma senhora muito distinta','a consciência sucumbe facilmente a um ataque de fraqueza.')],{},[]),

('O demônio que bate no ombro',C('4.1'),'A reação moral é anterior às leis morais, e a diferença aparece no conflito de deveres: dizer a verdade e causar uma catástrofe, ou mentir para salvar uma vida? Quem obedece à consciência fica só diante de uma voz cujos motivos não conhece, e por trás das melhores ações o demônio sussurra: "Isto foi o máximo!"',[('Também a reação moral é um comportamento primitivo da psique','O que lhe dá a coragem de achar que não se trata de uma "falsa" consciência, de autoilusão?')],{},[]),

('Daimon e tentador: as duas vozes interiores',C('4.1'),'O daimon de Sócrates, o gênio, o anjo da guarda, a voz interior: a reação moral é uma dinâmica autônoma. Ao lado dela está a falsa consciência, o demônio tentador. Só quem não se critica pensa que pode permanecer bom; por isso se teme o autoconhecimento.',[('A autonomia da psique cheira ao primitivo como algo demoníaco e mágico.','para tratar a psique com menosprezo.')],{'s':['anjo']},[]),

('Duas almas moram em meu peito',C('7.1'),'Nenhum fenômeno mostra melhor a polaridade da psique do que a consciência: um potencial baseado em opostos, de que não se pode livrar. Ou Deus contém os opostos, como Javé, ou somos o cocheiro de Platão com o cavalo branco e o preto, ou Fausto com suas duas almas.',[('É difícil encontrar outro fenômeno psíquico que mostre com maior clareza a polaridade da psique','conforme o demonstra claramente o destino de Fausto.')],{'s':['cavalo']},[]),

('A má consciência que é do outro',C('7.2'),'Às vezes a má consciência surge sem motivo diante de alguém que tem razões para senti-la e não sabe: ativa-se em nós um arquétipo paralelo. Quando a conversa chega ao essencial, as psiques se interpenetram, e a culpa de um passa a ser a culpa do outro.',[('Pode acontecer que alguém sinta a consciência profundamente má','que confessou tudo na hora.'),('Assim que a conversa entre duas pessoas chega a coisas fundamentais','Para isso é necessário um ato especial de reflexão.')],{},[]),

('Moral e ética: a força criadora do etos',C('7.4'),'A consciência moral reage ao desvio dos costumes; só é ética quando reflete, no conflito de deveres. Ali o código moral não decide, e o intelecto fica como o burro de Buridan: só a força criadora do etos, a pessoa inteira, decide, unindo consciente e inconsciente, como a razão e a graça.',[('Resumindo, gostaria de dizer que a consciência é uma reação psíquica','expresso na linguagem religiosa como a razão e a graça.')],{},[]),

# Liberadas pelo Arthur em 28/12 (juízos gerais sobre a mulher, o homem e o primitivo)
('Eros e Logos: o amor precisa do espírito',C('1.2'),'A mulher sente cada vez mais que só o amor pode satisfazê-la plenamente; o homem começa a perceber que só o espírito dá à vida seu sentido mais alto. Os dois buscam a relação psíquica, porque o amor precisa do espírito, e o espírito do amor.',[('A mulher está cada vez mais consciente de que só o amor','e o espírito do amor.')],{},[]),

('O princípio do Eros e o do Logos',C('1.2'),'A psicologia da mulher se funda no Eros, que une e separa; a do homem, no Logos. Eros é relação psíquica, Logos é interesse objetivo. O homem confunde Eros com sexualidade e julga possuir a mulher quando menos a possui; para ele o Eros é região de sombras, e para ela o Logos é sutileza enfadonha.',[('A psicologia da mulher se baseia no princípio do Eros','quando não categoricamente temida e abominada por ela.')],{},[]),

('O animus: a opinião que se pretende verdade absoluta',C('1.6'),'No homem, o inconsciente aparece em humores; na mulher, em opiniões que se pretendem verdades absolutas, coletivas, como se um homem, o pai, as tivesse pensado. A mulher que exerce função masculina pode ser tomada por essa masculinidade inconsciente: rigidez de princípios, argumentos à margem do problema e, no extremo, neurose.',[('Na mulher, o que provém do inconsciente é uma espécie de opinião','em outras palavras, numa neurose.')],{},[]),

('A mulher, mais psicológica que o homem',C('1.6'),'Boa parte do material da psicologia dos complexos veio de mulheres: a mulher é mais "psicológica", quer saber o que o homem sente sobre a coisa, e não a coisa. A relação humana se passa no mundo da psique, e o homem precisa aventurar-se nele e desenvolver seu lado feminino se quiser encontrar a mulher.',[('Grande porcentagem do material empírico da psicologia dos complexos provém das mulheres.','com o risco de ser colocado no bolso por ela.')],{},[]),

('O amor quer o homem inteiro',C('1.2'),'A sombra faz parte da personalidade: o forte precisa poder ser fraco, senão vira pose. O amor da mulher quer o homem inteiro, inclusive sua negação, e quem é amado assim não escapa do próprio lado inferior. Na força somos isolados e donos do destino; na fraqueza, unidos e instrumentos da vontade da espécie.',[('Por outro lado, a sombra também faz parte da personalidade como um todo.','mas a vontade da espécie.')],{'s':['sombra','mascara']},[]),

('A relação pressupõe distância',C('1.2'),'Depois da guerra, enquanto o homem repara os danos materiais, a mulher trata das feridas psicológicas com seu instrumento mais importante, a relação psíquica. Mas a relação só é possível com distância psíquica, assim como a moralidade pressupõe liberdade.',[('A psique europeia foi dilacerada pela infernal barbaridade da guerra.','mas também doentio.')],{},[]),

('Nem mais lógico nem mais ilógico: os pressupostos',C('7.4'),'A explicação "pré-lógica" só parece absurda porque partimos de pressupostos diferentes. O primitivo não é nem mais nem menos lógico do que nós: para ele não existe sobrenatural, tudo faz parte da experiência, e, como nós, não reflete sobre suas hipóteses.',[('Este interessante episódio é um perfeito exemplo','a diferença está simplesmente nos pressupostos.')],{},[('Este interessante episódio','Este interessante episódio [o do crocodilo com os anéis de duas mulheres devoradas]')]),

('Encaixado na natureza, não seu senhor',C('6.3'),'Pela projeção, o primitivo se confunde com o mundo: não é seu senhor, mas um fragmento dele, e na sua escala dos seres o elefante vem antes do homem. O civilizado quer dominar a natureza e por isso repugna a ideia de poderes arbitrários, em que pressente a inutilidade desse domínio.',[('Esta identificação que resulta da projeção cria um mundo','a tentativa de dominar a natureza é de todo inútil.')],{},[]),

('O flirt e o amor sério',C('1.2'),'O flirt, sem compromisso, ensina os sexos a se conhecerem, mas pode virar hábito insípido. O amor sério cultivado cedo protege e incentiva, mas torna-se exclusivista: o jovem fica longe das outras mulheres, e pode fazer depois do casamento as experiências que não fez antes.',[('A relação platônica dos sexos na idade estudantil é assunto de grande importância.','que não fez antes do casamento.')],{},[]),

('O jovem que procura uma mãe',C('9.1'),'O rapaz tímido e infantil que se liga a uma mulher mais velha procura uma mãe. Essa relação pode educar seu sentimento e abrir-lhe o mundo, mas só para quem a supera: quem fica nela é arruinado pelo cuidado materno, o pior veneno para quem precisa preparar-se para a luta da vida.',[('Entre os relacionamentos sexuais do período estudantil','ficando ao nível dos papagaios, cachorrinhos e gatos de mulheres mais velhas.')],{'s':['mae'],'m':['grande-mae']},[]),

# I – Sobre o inconsciente, releitura inteira (fora: §§ 17–19, "besta loira" e comparação entre judeus e germânicos; a frase sobre "negros histéricos" do § 26)
('Não sexualidade, mas eros e energia',C('1.2'),'O que Freud chama de sexualidade vai muito além dela: melhor seria chamá-lo de eros, o antigo pan-eros que fecunda toda a natureza viva. A psique não se reduz a um instinto; por isso Jung propõe uma energia, a libido, sem afirmar sua substância. Dizer que a religião é "nada mais" que sexualidade sublimada é como dizer que a eletricidade é só água que cai.',[('Por pouco simpático que seja este conceito, temos que fazer-lhe justiça.','Freud frequentemente quer dizer "amor" quando fala exclusivamente de "sexualidade".'),('Estou convencido de que um verdadeiro espírito científico','a eletricidade "nada mais" é que uma queda d’água conduzida por fios.')],{},[]),

('Esquecido não é extinto',C('7.4'),'Estar esquecido não é estar extinto: a lembrança só perdeu energia para chegar à consciência. Tiradas as lembranças, quem leu mil livros e quem nunca leu sabem o mesmo; mesmo assim se reconhece quem leu, porque o vivido deixa vestígios na psique.',[('Estar esquecido não significa estar "extinto"','que são conservadas mesmo quando não mais conseguem chegar ao consciente.')],{'s':['livro']},[]),

('A compensação: o que não teve voz nem vez',C('7.4'),'O elemento bárbaro reprimido é perigoso, mas também um tesouro e uma promessa de renascimento. O inconsciente não é fonte de revelações: é o passado animado pela unilateralidade da consciência, e compensa o que nela não teve voz nem vez. Quando tudo vai bem, não dá sinal; falar dele hoje mostra que nem tudo vai bem.',[('Parece-me que o problema do inconsciente deve ser encarado como algo muito sério.','já é um sinal de que nem tudo está bem.')],{},[]),

('Entre duas imagens do mundo',C('7.1'),'A linguagem do inconsciente é forte e cheia de imagens, como nos sonhos. A consciência está entre dois mundos: a imagem exterior explica tudo por forças físicas; a interior, mitológica, por deuses, demônios e espíritos. Nenhuma lógica as une, mas filósofos, fundadores de religiões e artistas sempre tentaram.',[('A linguagem do inconsciente é uma linguagem forte, rica em imagens','Nesta tarefa se empenharam filósofos, fundadores de religiões e artistas.')],{},[]),

('As religiões, artifício a favor do inconsciente',C('8.2'),'No homem civilizado, a função compensatória é fraca demais. As religiões a reforçaram, lendo sonhos e visões como sinais divinos ou demoníacos e dando aos conteúdos inconscientes um valor carregado de emoção. Ignorados, esses conteúdos acabam se impondo de forma patológica.',[('Esta função age automaticamente, mas, devido à atrofia dos instintos','tanto no homem primitivo como no europeu civilizado.')],{},[('Esta função age automaticamente','Esta função [compensatória do inconsciente] age automaticamente')]),

('O shofar e o chifre de bode: como se mata um símbolo',C('7.4'),'Um velho rabino mostra o shofar ao jovem discípulo de Kant, e este responde: "É o chifre de um bode". O símbolo só é chifre de bode quando está morto; mata-se um símbolo reduzindo-o a isso, e um chifre de bode, pela simbolização, pode tornar-se o shofar.',[('É natural que a função compensatória do inconsciente não contenha em si a avaliação consciente','pode tornar-se o shofar.')],{'s':['bode']},[]),

('Ideia e instinto: um polo consciente, o outro inconsciente',C('7.4'),'Ideias são forças tão ativas quanto a sexualidade. Entre o mundo das ideias e o dos instintos, em geral só um polo é consciente: quem vive sob o instinto tem o inconsciente do lado da ideia, e o instinto vira ideia fixa; quem vive nas ideias vê o instinto rebaixá-las a instrumento de desejos inconscientes.',[('A meu ver, uma psicologia científica precisa simplesmente ajustar-se aos fatos vivos da psique','suas ideias à condição de instrumento dos desejos inconscientes.')],{},[]),

('A carapuça',C('2.4'),'O inconsciente de uma pessoa se projeta sobre outra: o que alguém não vê em si, censura no outro. Antes de criticar, seria bom ponderar se a carapuça que se quer enfiar na cabeça do outro não é a que serve perfeitamente em nós.',[('Como os tempos atuais e seus jornais parecem uma clínica psiquiátrica gigantesca','se ajusta perfeitamente a eles.')],{'s':['sombra']},[]),

('A casa assombrada: a magia dos lugares',C('7.4'),'Certos lugares, paisagens, obras de arte e pessoas têm uma magia inexplicável: é a projeção do inconsciente coletivo. A casa assombrada, onde mora a bruxa, houve um crime ou se esconde um tesouro, é um motivo dos mitos; quando uma casa real nos dá essa sensação, todo o lugar parece simbólico.',[('Mas toda a extensão do caráter projetivo do inconsciente','a projeção de uma fantasia inconsciente de caráter coerente.')],{'s':['casa']},[]),

('A terra como topografia do inconsciente',C('6.3'),'Para o primitivo, a terra é ao mesmo tempo o mapa do seu inconsciente: na árvore mora o deus do trovão, na fonte "a velha", na rocha um demônio. Esse mundo de sentimentos se perdeu para nós numa pálida satisfação estética, mas vive no inconsciente, e a parte perdida da natureza se vinga voltando deformada.',[('Podemos encontrar este fenômeno em sua mais bela forma entre os primitivos.','como insensatez e mau gosto.')],{'s':['arvore']},[]),

('Quebrar o princípio do poder em nós mesmos',C('8.3'),'A fúria da guerra também está em cada indivíduo, e cada um precisa encontrar o modo de enfrentar o mal. Leis e organizações não bastam: só a mudança de mentalidade de cada um renova o espírito das nações. É preciso quebrar o princípio do poder primeiro em nós mesmos e ouvir a voz da natureza que fala do inconsciente.',[('E, não obstante, este fenômeno coletivo também se encontra em cada indivíduo','desistirá de querer organizar o mundo.')],{},[('este fenômeno coletivo','este fenômeno coletivo [a fúria assassina da guerra]')]),
]
