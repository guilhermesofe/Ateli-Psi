# Trechos de "Jung e o caminho da individuação" (Murray Stein, Cultrix, 2020, trad. Marta Rosas).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; a página sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# --- Introdução ---
('Individuação não é individualismo','4.3','Virar quem se é dá trabalho: a natureza prefere o rebanho.',[('Essa construção é praticamente o acúmulo de formações biogenéticas e psicogenéticas e de influências culturais.','Jung a denominava um opus contra naturam.')],{},[]),
('A individuação é um processo dinâmico','4.3','A alma nunca para de se fazer.',[('A individuação é um processo dinâmico e permanente.','A individuação é um processo dinâmico e permanente.')],{},[]),

# --- Cap. 1: O Duplo Movimento da Individuação ---
('Os dois movimentos da individuação','4.3','Separar para ver e juntar para ser: o duplo passo da alma.',[('o processo de individuação em adultos [5] se desdobra em dois movimentos principais.','a separação de uma mescla de elementos.')],{},[]),

('A análise como purificação','4.2','Antes de transformar é preciso limpar: reduzir as impurezas é o primeiro passo.',[('O que a análise faz','antes que o processo psicológico de transformação possa começar. [6]')],{},[]),
('Sara e a linha da vida','6.1','Aos oitenta e cinco, ela desenhou a própria vida inteira numa linha.',[('Aceitei ser o analista de Sara,','A individuação é movimento psíquico.')],{},[]),

# --- Cap. 2: O Papel da Experiência Numinosa ---
('O herói da individuação não é o herói da guerra','4.3','O verdadeiro herói não conquista terras: conquista a si mesmo.',[('herói/heroína psicológico trabalha para se livrar','seria absurdo acreditar que alguém possa se livrar deles por completo.')],{'m':['heroi'],'s':['heroi']},[]),

('O numinoso como verdadeira terapia','7.4','O acesso ao numinoso é a única cura real: a doença se transforma quando a alma se expande.',[('Sempre me pareceu que os verdadeiros marcos','A própria doença assume um caráter numinoso. [40]')],{},[]),

('Bill W. e a escolha do próprio Deus','4.3','Por que você não escolhe a sua própria concepção de Deus? — essa pergunta libertou um homem e fundou uma organização mundial.',[('O anseio de Roland','Uma vez encarado e integrado à vida diária o verdadeiro anseio subjacente no álcool, o desejo do êxtase alcoólico pôde ser mantido sob controle.')],{},[]),

('As imagens interiores como prima materia','4.2','Os anos em que buscou suas imagens internas foram os mais importantes: matéria-prima de toda uma vida.',[('Os anos em que estive em busca de minhas imagens interiores','e compor sua identidade definitiva:')],{},[]),

('O perigo do numinoso','7.4','Quando o sagrado agarra a mente, a verdade simples vira A Verdade e o erro menor vira fatalidade.',[('Sempre que uma experiência numinosa tumultua a mente','Desnecessário dizer, esse é o exato oposto do projeto de individuação, que consiste em tornar o conteúdo numinoso o mais consciente possível, em sublimá-lo e integrá-lo, e relacioná-lo com outros aspectos bem diferentes do Self, fazendo-o assim se relativizar.')],{},[]),

# --- Cap. 3: Um Conto de Iniciação ---
('As três provas da individuação','4.4','Peixes na água, formigas na terra, corvos no céu: a alma inteira precisa responder.',[('chega a um pequeno lago onde vê três peixes presos em uma touceira de juncos,','Ele pode se apresentar ao rei como um pretendente bem-sucedido.')],{'s':['peixe']},[]),
('As formigas e a noite escura','4.2','Juntar os grãos no escuro é provar que se aguenta o pior.',[('Talvez apenas o rei das formigas,','Está estável.')],{},[]),
('A maçã da Árvore da Vida','5.5','A última prova é trazer do impossível a fruta que cura o mundo.',[('para obter sua mão em casamento, o pretendente deve trazer-lhe uma maçã da Árvore da Vida.','a dimensão interpessoal e política.')],{'s':['arvore']},[('para obter sua mão em casamento, o pretendente deve trazer-lhe','[P]ara obter sua mão em casamento, o pretendente deve trazer-lhe')]),
('Os corvos e o sacrifício do cavalo','4.3','Dar o que mais se tem para ganhar o que não se pode comprar.',[('Não é desprovido de sentido o fato de serem precisamente corvos que trazem a maçã dourada para o nosso herói.','um mestre espiritual.')],{},[]),

# --- Cap. 4: Quebra do Encantamento ---
('A pomba branca e o espírito interior','7.2','Do nada, o pássaro traz a chave de ouro que abre a árvore.',[('A pomba branca é um símbolo clássico do espírito','Espírito em si.')],{'s':['passaro']},[]),
('A bruxa e a mãe que prende','9.4','O pior dragão da mulher pode ser a mãe que a ensinou a obedecer.',[('Por que o vilão não é um homem?','a mesma coisa com a filha.')],{},[]),
('O anel simples e o animus livre','1.2','Tirar o pássaro da gaiola é libertar a própria voz.',[('O próprio animus da heroína quer voltar à vida.','Ela será companheira e colaboradora.')],{},[]),
('Passos da individuação feminina','4.3','Perder a máscara de serva, rezar sem saber a quem, e arrancar a gaiola da bruxa.',[('O que fazer para que isso aconteça?','produzindo arte de um modo cativante.')],{},[]),

# --- Cap. 5: O Confronto com os Complexos ---
('Hefesto, o deus ferido','3.2','O deus coxo é o mais humano de todos: a imperfeição faz o indivíduo.',[('H efesto (Hefaístos; Vulcano para os latinos) é um deus grego associado','A individualidade, enfim, depende da imperfeição, não da equiparação a um ideal.')],{},[('H efesto','[H]efesto')]),

('Hera lança Hefesto ao mar','2.4','A mãe arremessa o filho imperfeito — e ele aprende a criar no fundo do oceano.',[('Segundo a narrativa que chega até nós, com elementos de várias fontes, a deusa grega Hera, infeliz em seu casamento com','Ele se esconde durante a infância e se entretém com fantasias.')],{},[]),
('Hera, Zeus e a família desestruturada','8.1','Pais que se digladiam fazem dos filhos peças de um jogo de poder.',[('Estamos diante do retrato de uma família profundamente desestruturada,','explosivamente agressivo quando afrontado.')],{},[]),
('O complexo materno negativo','2.5','A mãe que rejeita vira hóspede permanente da psique.',[('Tendo sido abandonado e rejeitado, ele devolve o favor.','para continuar avançando no processo de individuação.')],{},[]),
('Dioniso liberta Hefesto','10.1','O vinho dissolve o nó que a força não conseguiu desatar.',[('Toda a família sofre com a posição incômoda de Hera,','a identidade de vítima obstinada que se produziu com seu entrincheiramento no complexo materno negativo.')],{},[]),
('Os cinco instintos de Jung','8.4','Fome, sexo, atividade, reflexão e criação: cinco raízes sob qualquer vida.',[('Em um ensaio escrito em 1936 para ser apresentado na Harvard Tercentenary Conference of Arts and Sciences,','é mais ou menos desprovido de energia e motivação em qualquer direção.')],{},[]),
('Jack e a mão esquerda','4.5','A mão que ninguém ensinou a desenhar conta o que a boca esqueceu.',[('Jack sinalizou-me diversas vezes','além do desenho e da pintura.')],{},[]),
('Hefesto inteiro: o fogo na forja','4.5','Sem a forja, o fogo só queima; com ela, cria mundos.',[('A partir do momento em que Hefesto defronta-se com Hera','mesmo para pessoas modernas que não acreditam na existência metafísica de deuses.')],{},[('A partir do momento em que Hefesto defronta-se com Hera','[A] partir do momento em que Hefesto defronta-se com Hera')]),

# --- Cap. 6: Um Espaço para a Individuação ---
('O complexo como barreira','4.3','Os complexos travam a individuação e obrigam a encarar o impasse.',[('Os complexos retardam o processo de individuação,','depende dessa separação do complexo materno.')],{},[]),
('Hermes, o deus das fronteiras','7.2','O marco na encruzilhada diz: aqui termina o conhecido.',[('Kerényi [121] dá a Hermes o epíteto de \u201cGuia das Almas\u201d,','habita os interstícios.')],{'m':['hermes']},[]),
('A imaginação ativa de Jung','4.2','Descer ao vazio e conversar com quem se encontra lá.',[('Esse é o início da imaginação ativa como técnica para explorar a psique inconsciente.','centenas de outras figuras.')],{},[]),
('Os mortos que voltaram de Jerusalém','5.5','Os espíritos dos mortos batem à porta e pedem sentido.',[('Começou com uma inquietação,','famintos por obter um novo sentido.')],{},[]),

# --- Cap. 7: Contribuição para a Individuação da Tradição ---
('A fantasia da catedral','7.1','Deus sentado no trono destrói o próprio templo: o sagrado se liberta.',[('Sua famosa fantasia de Deus defecando sobre a catedral','Deus desejara que ele o fizesse.')],{},[]),
('A pessoa moderna sem mito','7.2','O espaço que o mito ocupava está vazio, e nenhuma explicação o preenche.',[('A pessoa moderna, descobriu ele, está sem um mito.','elas são apenas objetos de estudo ou curiosidade.')],{},[]),
('O Cristo verde-dourado','5.3','Na cruz ao pé da cama, o filho do espírito e o filho da natureza são um só.',[('acordei e vi ao pé da cama a figura de Cristo crucificado,','a manifesta concepção alquimista de Cristo como a união entre o espírito da vida e a matéria física morta.')],{},[]),

# --- Cap. 8: Individuação e a Política das Nações ---
('Podem as nações individuar-se?','8.2','O que vale para uma alma vale para um povo: separar e juntar.',[('o princípio de individuação pode ser aplicado com proveito também ao cenário da política e das relações internacionais?','Podem também nações e comunidades culturais inteiras individuar-se?')],{},[]),
('Separatio e coniunctio entre Norte e Sul','8.2','Dois continentes se olham e se projetam: eis a individuação coletiva.',[('São duas placas tectônicas culturais que se aproximam cada vez mais uma da outra.','Seus processos de individuação estão entrelaçados.')],{},[]),
('A globalização como teste de individuação','8.2','O comércio global engole identidades, mas também abre abraços novos.',[('Os efeitos econômicos e culturais da globalização aumentaram','É sinal de saúde psíquica lutarem contra isso.')],{},[]),
('Apolo e Dioniso entre as Américas','10.1','O Carnaval assusta quem só conhece o escritório; o escritório sufoca quem só conhece o Carnaval.',[('Os países latinos parecem sedutora e talvez excessivamente dionisíacos','construir uma nova síntese (coniunctio).')],{},[]),
('A política baseada na individuação','8.2','Diferenciar sem demonizar e integrar sem engolir: eis a política da alma.',[('A política baseada no modelo de individuação deve envolver','plenitude cultural para ambos os lados.')],{},[]),
]
