# Trechos de "A Criança" (Erich Neumann, Cultrix, 1991, trad. Pedro Ratis e Silva).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; a página sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# --- Cap. 1: A relação primal mãe-filho ---

('A fase embrionária extra-uterina','9.1','O filhote humano nasce inacabado: precisa de mais um ano dentro da mãe para se tornar gente.',
 [('Uma das características fundamentais que diferencia o homem dos animais','experimentar aspec tos novos dq mundo.')],
 {'s':['mae','crianca']},
 []),

('A relação primal é decisiva','9.1','Nos primeiros meses a mãe é o mundo inteiro, e o ego nasce ali ou não nasce.',
 [('A relação primal mãe-filho é decisiva nos primeiros meses','que podemos falar num ego infan til mais ou menos estruturado.')],
 {'s':['mae','crianca']},
 []),

('Automorfismo: a necessidade de formar-se','4.3','Toda criatura humana precisa fazer-se a si mesma, dentro do grupo ou contra ele.',
 [('automorfismo do indivíduo, uma necessidade de formar seu próprio ser','em oposição a ela.')],
 {},
 [('automorfismo do indivíduo','[A]utomorfismo do indivíduo')]),

('Centroversão e o nascimento do ego','7.1','O Self fabrica o ego como seu representante no mundo: um filho encarregado de defender o todo.',
 [('centroversão à função da totalidade, que na primei ra metade da vida','encontra-se estreitamente ligado aos arquétipos paren tais.')],
 {},
 [('centroversão à função da totalidade','[C]entroversão à função da totalidade')]),

# --- Cap. 2: Relação primal e desenvolvimento ego-Self ---

('O Self duplo da criança','7.1','A criança tem dois centros ao mesmo tempo: o Self do próprio corpo e a mãe como Self vivo.',
 [('Com a observação de que na fase embrionária a mãe é também o Self da criança','mas é na realidade esse Self.')],
 {'s':['mae']},
 []),

('A realidade unitária da relação primal','7.1','Antes do eu e do outro existe um mundo inteiro que não se dividiu: a realidade unitária.',
 [('A união dual da relação primal é cósmica e transpessoal','a mãe representa tanto o mundo como o Self.'),
  ('Só quando interpretamos corretamente o simbolismo da condição de es tar contido','polarização entre sujeito e objeto.')],
 {'s':['ouroboros','mar']},
 []),

('O eixo ego-Self nasce na relação primal','7.1','Mãe e filho são o primeiro esboço do eixo que liga o eu ao centro da alma.',
 [('Na união dual da relação primal ainda não existe tensão intrapsíquica en tre o ego e o Self.','condição paradoxal prevalente na relação primal.')],
 {},
 []),

('A relação primal é o fundamento','9.1','Todo relacionamento posterior repete o molde do primeiro: mãe-filho, continente-contido.',
 [('A relação primal é o fundamento de todos os relacionamentos','no co meço de toda existência.')],
 {'s':['mae']},
 []),

('O Self se desloca para dentro da criança','4.3','O que a mãe era por fora precisa mudar-se para dentro: assim nasce a independência.',
 [('o Self encarnado na mãe da re lação primal','Self completo e aberta para rela cionamentos.')],
 {},
 [('o Self encarnado na mãe da re lação primal','[O] Self encarnado na mãe da re lação primal')]),

# --- Cap. 3: Distúrbios da relação primal ---

('O ego negativizado','2.5','Quando a mãe falha, as agressões não se integram mais e o narcisismo patológico aparece.',
 [('ego negativizado, as agres sões resultantes não podem mais ser integradas','o termo narcisismo poderá ser aplicado com propriedade.')],
 {},
 [('ego negativizado, as agres','[O] ego negativizado, as agres')]),

('O sentimento de culpa primário','2.4','Não ser amado vira ser condenado: a criança não julga a mãe, julga a si mesma.',
 [('sentimento de culpa primário, entenda-se, não é uma questão de reflexão','sobretudo, " condenado " .')],
 {'m':['grande-mae'],'s':['sombra']},
 [('sentimento de culpa primário, entenda-se','[O] sentimento de culpa primário, entenda-se')]),

# --- Cap. 4: Do matriarcado ao patriarcado ---

('A consciência matriarcal','7.4','A consciência da mãe é feita de emoção, de lua, de proximidade: ela sabe sem explicar.',
 [('A consciência matriarcal, sendo não apenas uma precursora','que observa as coisas a distância.')],
 {'s':['lua']},
 []),

('A entrega ao uroboros patriarcal','4.3','Quando a relação primal é boa, a criança consegue morrer e renascer diante do poder que a assalta.',
 [('Nos casos em que a relação primal é positiva, a criança pode suportar','para sua relação com o mundo, com o " t u " e como inconsciente.')],
 {'s':['ouroboros']},
 []),

('Do matriarcado ao patriarcado: o desmame','6.1','O desmame é o primeiro passo para a cultura: sair do seio e entrar no grupo.',
 [('O desmame é não só um passo crucial','a criança é ex posta — em geral cedo demais — ao processo de assimilação da cultura que irá determinar toda sua vida futura.')],
 {'s':['mae']},
 []),

('A mãe como Sofia e guardiã da consciência','7.2','A mãe boa traz a luz junto com o leite: ela é Sofia, guardiã do despertar da consciência.',
 [('mãe boa da relação primal é também a guardiã da cons ciência e de seu desenvolvimento, é Sofia','desempenha um papel positivo no desenvolvimento da consciência durante a primeira metade da vida.')],
 {'s':['sol','lua']},
 [('mãe boa da relação primal é também','[A] mãe boa da relação primal é também')]),

('A separação dos Pais do Mundo','7.1','O mundo se parte em dois: mãe boa e mãe terrível, dia e noite, eu e não-eu.',
 [('mais independência significa sempre desamparo','torna possível a transição para o arquétipo do pai.')],
 {'m':['grande-mae'],'s':['mae','noite','sol']},
 [('mais independência significa sempre desamparo','[M]ais independência significa sempre desamparo')]),

# --- Cap. 5: Os estágios no desenvolvimento do ego ---

('A fantasia como forma criativa','7.4','A fantasia não é fuga: é o primeiro rascunho do mundo novo. Toda civilização nasceu da imaginação.',
 [('fantasia humana não é uma função regressiva','fantasia criativa do homem.')],
 {},
 [('fantasia humana não é uma função regressiva','[A] fantasia humana não é uma função regressiva')]),

('O círculo e a mandala da criança','7.6','Dos rabiscos ao círculo: a criança desenha a mandala antes de saber o que é um centro.',
 [('O círculo, a mandala, que desempenha um papel','reúne-se em comunidade.')],
 {'s':['mandala','circulo','danca']},
 []),

('O eixo ego-Self como eixo da personalidade','7.1','Self é a raiz, ego é o tronco: o eixo que os liga sustenta a pessoa inteira.',
 [('eixo ego-Self se estabelece como o eixo da personalidade','coloca-se à parte da realidade unitária.')],
 {},
 [('eixo ego-Self se estabelece como o eixo','[O] eixo ego-Self se estabelece como o eixo')]),

('O ego mágico e o centro do mundo','8.1','O ego descobre que pode mover o corpo e pensa que pode mover o mundo: nasce a magia.',
 [('O ego mágico vivencia a onipotência do poder sobre o corpo.','Enraizado no Self, o ego se sente senhor de si.')],
 {},
 []),

('A magia dos primeiros caçadores','3.4','A mais antiga magia é a do grupo de machos que mata a imagem do animal para matar o real.',
 [('Esse ato psíquico de ritual mágico é a expressão','um mundo que precisava ser dominado.')],
 {'s':['fogo']},
 []),

# --- Cap. 5 cont.: Higiene, postura ereta e o mal ---

('A rejeição anal e o bode expiatório','2.3','Expulsar as fezes vira expulsar o mal: nasce a psicologia do bode expiatório.',
 [('desenvolvimento especificamente humano da rejeição anal','nascido inter urinas et faeces.')],
 {'s':['bode']},
 [('desenvolvimento especificamente humano da rejeição anal','[O] desenvolvimento especificamente humano da rejeição anal')]),

('A postura ereta e o superego','6.1','Ficar de pé separa alto e baixo, céu e terra, puro e impuro: nasce o superego.',
 [('A postura ereta e a correspondente rejeição do pólo inferior','sempre cria o mal.')],
 {},
 []),

# --- Cap. 6: O patriarcado ---

('Do matriarcado ao patriarcado','4.4','O passo decisivo: a consciência masculina se liberta do mundo da mãe e da magia da lua.',
 [('O passo decisivo do matriarcado para o patriarcado','epelo inconsciente.')],
 {},
 []),
]
