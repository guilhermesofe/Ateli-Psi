# Trechos de "WE: a chave da psicologia do amor romântico" (Robert A. Johnson, Mercuryo, 1987).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; a seção sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# Introdução
('O amor romântico como sistema energético do Ocidente','1.4','O amor romântico é o maior sistema energético dentro da psique ocidental.',[('O amor romântico é o maior sistema energético dentro da psique ocidental.','sentido para a vida.')],{},[]),

('Estar apaixonado: a ilusão de completude','1.4','Quando estamos apaixonados, acreditamos ter encontrado o verdadeiro sentido da vida revelado num outro ser humano.',[('O amor romântico não significa apenas amar alguém; significa "estar apaixonado".','com esta sensação de êxtase e de emoção intensa.')],{},[]),

('A ferida psíquica do Ocidente','4.4','Se descobrimos a ferida psíquica num indivíduo ou num povo, aí descobrimos também o caminho para a conscientização.',[('Esta é a grande ferida na psicologia ocidental','uma nova consciência de si próprios.')],{},[]),

# A Respeito de Mitos
('O que é um mito','7.4','Um mito é uma coisa que é verdade por dentro, mas não é verdade por fora.',[('Há alguns anos, uma professora. primária perguntou','o que está se passando lá dentro, em um nível inconsciente.')],{},[]),

('O mito como sonho coletivo','7.4','Um mito é o sonho coletivo de um povo inteiro em um determinado ponto de sua história.',[("""Um mito é o "sonho" coletivo de um povo inteiro""",'na vida diária, prática, das pessoas.')],{},[]),

('A evolução psíquica e o amor romântico','4.4','O amor romântico é a máscara atrás da qual se oculta uma gama incrível de novas possibilidades.',[('Esta visão da evolução psíquica é decisiva','integrá-Ia e transformá-Ia em consciência.')],{},[]),

# Cap. 1 — Blanchefleur
('A morte de Blanchefleur e a perda do feminino','1.1','A morte de Blanchefleur não significa que tenhamos perdido o feminino para sempre.',[('A morte de Blanchefleur, todavia, não significa que tenhamos perdido','encontrar Blanchefleur.')],{'s':['flor']},[]),

('Quando Blanchefleur morreu','6.2','Quando Blanchefleur morreu, a alma feminina do Ocidente foi-se embora.',[('Quando Blanchefleur morreu, naquele dia frio em Lyonesse','retornar ao convívio da humanidade.')],{},[]),

# Cap. 3 — Ilhas de Consciência
('As ilhas de consciência','7.4','O ego é uma pequena ilha de consciência cercada pela imensidão do inconsciente.',[('Para ter uma idéia clara disso, podemos imaginar uma ilha de corais','consciência de si mesma.')],{'s':['ilha','mar']},[]),

# Cap. 4 — A Espada e a Harpa
('A espada e a harpa','1.2','Duas coisas são necessárias a um herói: uma espada e uma harpa.',[('Duas coisas são necessárias a um herói: uma espada e uma harpa.','a harpa une e cicatriza.')],{'s':['espada','musica']},[]),

# Cap. 5 — A Sedução do Vinho do Amor
('A plenitude ilusória do amor romântico','1.4','Quando estamos apaixonados, sentimo-nos completos, como se uma parte que nos faltava nos tivesse sido devolvida.',[("""Quando estamos "apaixonados", sentimo-nos completos""",'sensação de plenitude.')],{},[]),

# Cap. 6 — O Vinho de Ervas
('A poção do amor: o natural e o sobrenatural','1.4','O mito diz que o amor romântico tem as mesmas características da poção do amor.',[('O mito diz que o amor romântico tem as mesmas características da poção','é evocado por estes símbolos?')],{'s':['vinho']},[]),

# Cap. 8 — A Poção do Amor na História
('O amor cortês e o eterno feminino','10.1','O cavaleiro vê uma bela dama e se sente tocado por sua beleza: passa então a adorá-la como a personificação do seu ideal interior.',[('O ideal do amor cortês apossou-se','o feminino arquetípico na sua essência divina.')],{},[]),

# Cap. 11 — Traição sob o Pinheiro
('As duas moralidades: romance contra compromisso','1.3','As duas moralidades iniciam um duelo: a moralidade humana e a moralidade do romance.',[('As duas moralidades iniciam um duelo.','uma mulher que não é a sua esposa')],{},[]),

# Cap. 12 — O Quarto Ano de Morois
('O quarto ano de Morois: o fim do feitiço','4.4','Ao fim de três anos, o sortilégio abruptamente é quebrado.',[('Ao fim de três anos, o sortilégio abruptamente é quebrado.','é tempo de uma nova vida ser desvelada.')],{},[]),

('A lição da Floresta de Morois','4.4','Se um homem tira sua lição da Floresta de Morois, ela lhe abre um mundo novo.',[('Se um homem tira sua lição da Floresta de Morois','da vida que leva com a mulher.')],{},[]),

('A lei do sacrifício','4.4','Se o homem sinceramente abrir mão daquilo que possui na dimensão errada, será devolvido na dimensão certa.',[('Essa é a lei do sacrifício','Isolda, a mulher.')],{},[]),

# Cap. 14 — Isolda da Terra
('Isolda das Mãos Brancas: o feminino terrestre','1.2','O feminino terrestre é o elemento interior que dá ao homem a possibilidade de amar em um nível humano.',[("""Chamaremos de "feminino terrestre" este aspecto""",'construindo relacionamentos humanos.')],{},[]),

# Cap. 16 — Isolda-Maya: a Dança da Ilusão
('Maya: a deusa da ilusão','5.3','Na mitologia hindu, Maya é a deusa que executa a dança da ilusão, tecendo um véu de fina teia entre a realidade e o mundo dos homens.',[('Na mitologia hindu, Maya é a deusa que executa','"ver através do véu de Maya".')],{'s':['danca','veu']},[]),

# Cap. 17 — A Mulher-Espírito Bisão Branco
('A anima como mulher sagrada','1.1','A anima é uma mulher sagrada, e nossa disposição em tratá-la como um ser sagrado é que faz toda a diferença.',[('A anima é uma mulher sagrada','formas de conhecer o outro mundo.')],{},[]),

('O sagrado que buscamos sem saber','10.1','O que procuramos sem saber é o sagrado, e ele não é redutível a nada.',[('Passamos parte da vida sentindo a falta de algo','e ele não é redutível a nada.')],{},[]),

# Cap. 18 — O Sonho Com o Sino da Santa Virgem
('O sino da Virgem: devolver a anima à catedral','4.4','Devolver a anima à basílica é um ato de sacrifício.',[('Devolver a anima à basílica é um ato de sacrifício.','e recolocá Ia num outro lugar, num outro nível')],{'s':['templo']},[]),

('A catedral interior e a vida simbólica','10.1','A suprema basílica é interior: a vida religiosa é encontrada na meditação solitária, no ritual simbólico, na imaginação ativa.',[('Para estas pessoas - e elas existem em quantidades cada vez maiores','encontros pessoais com os seres do mundo interior.')],{},[]),

# Cap. 19 — Do Amor Humano
('O amor humano como aceitação do outro','1.2','O amor é o poder que dentro de nós aceita e valoriza o outro ser humano tal como ele é.',[('O amor é o poder que dentro de nós aceita','Ele aceita a totalidade do outro.')],{},[]),

('Mexer mingau de aveia: o amor concreto','1.2','Mexer mingau de aveia é encontrar a afeição, o valor, até mesmo a beleza, nas pequenas coisas corriqueiras.',[(""""Mexer mingau de aveia" é um ato humilde""",'os gestos espontâneos de amor.')],{},[]),

('A amizade como base do amor','1.2','Dentro do amor humano está a amizade: a amizade no relacionamento, no casamento, entre marido e mulher.',[('Necessariamente, dentro do amor humano está a amizade','ajudar-se mutuamente, a se desgastarem com exigências e imposições.')],{},[]),

('O hindu e o amor sem romance','1.2','Os hindus sabem como manter a experiência do lado divino da vida distinta de seus relacionamentos pessoais.',[('Os hindus são instintivamente mestres na arte','Nesses assuntos, sabem agir melhor do que nós.')],{},[]),

('Amar é mais necessário que ser amado','1.2','O que mais necessitamos não é tanto sermos amados, mas sim amar.',[('Podemos aprender que o relacionamento humano é inseparável','mas sim amar.')],{},[]),
]
