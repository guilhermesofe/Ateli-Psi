# Trechos de "Imaginação: como ativar o potencial criativo das imagens internas" (Verena Kast, Vozes, 2019).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; a seção sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# 1. O que é imaginação?
('A imaginação como liberdade','4.3','A imaginação abre portas que a vida fechou.',[('Crianças num ambiente pouco estimulante devoram livros','provoca um sentimento de liberdade.')],{},[]),

('A imaginação diante da morte','6.2','Quem lembra de ter vivido não morre inteiro.',[('Uma mulher com câncer, pouco antes de sua morte muito precoce','uma perspectiva positiva em relação à vida.')],{},[]),

('Frankl e a imagem da pessoa amada','4.1','Na miséria extrema, a imaginação é o último refúgio da dignidade.',[('Viktor Frankl, em seu livro Trotzdem Ja zum Leben sagen','uma experiência de sentido.')],{},[]),

# 2. A imaginação na neurociência e na psicoterapia
('A imaginação como energia psíquica','7.4','Imaginar é a própria matéria da psique.',[('A imaginação é a atividade reprodutora ou criativa do espírito em geral','sob a forma de imagens ou conteúdos')],{},[('A imaginação é a atividade','[A] imaginação é a atividade')]),

('A realidade imediata da imaginação','7.4','Para Jung, a imaginação é o fenômeno psíquico mais primitivo e real.',[('Estou realmente convencido de que a capacidade criativa','a única realidade imediata')],{},[]),

('Problemas insolúveis e ampliação da personalidade','4.4','Os grandes problemas não se resolvem: superam-se pela expansão do ser.',[('Mas eu já aprendera, nesse ínterim, que os maiores e mais importantes','uma ampliação da personalidade')],{},[]),

('O velho e a jovem na fantasia de Jung','7.2','O velho sábio é uma figura típica que aparece em toda parte.',[('Li muita mitologia antes de me aparecer esta fantasia','geralmente em companhia de uma jovem')],{'m':['senex'],'s':['velho']},[]),

# 3. O método da imaginação — using unique start to avoid duplicate
('O método da imaginação ativa segundo Jung','4.2','Contemplar uma imagem e observar o que muda nela: assim começa a imaginação ativa.',[('1995, p. 124). […] concentra-se a atenção em uma imagem onírica que causa impacto','diálogos ou algo parecido (OC 9/1, §§ 319-320).')],{},[('1995, p. 124). [','[')]),

# 5. O fluxo das imagens internas — conto A flor púrpura
('A flor púrpura','1.4','Um monstro terrível que é, na verdade, um príncipe encantado: o amor que transforma.',[('O conto começa relatando que um comerciante tem três filhas','os dois se casam.')],{'s':['flor','jardim']},[]),

# 6. Imagens de relaxamento — sonho da montanha
('O sonho da montanha e o resgate','4.4','Treinar o enfrentamento do perigo em terra firme antes de enfrentar o precipício.',[('Estou em uma montanha, no alto dela.','Estou até um pouco curiosa.')],{'s':['montanha']},[]),

# 7. Autoimagem
('A mulher e as árvores imaginadas','4.3','Cada árvore revela uma face do eu: firmeza, transparência, aconchego.',[('Paisagem: \u201cEu me vejo numa paisagem muito verde','dessa possibilidade de ternura\u201d.')],{'s':['arvore']},[]),

('A elegante e a de jeans: dois lados no palco','1.5','No palco interior, as personagens que somos se acusam mutuamente.',[('Palco: \u201cEstou tendo um pouco de dificuldade','a mulher elegante se despede\u201d.')],{},[]),

('O gatinho-porquinho e a ilha','4.3','O animal imaginário impossível revela o desejo de reunir qualidades opostas.',[('Eu gosto mais do gatinho-porquinho','nem sempre consigo ser tão leve e vital quanto ele.')],{'s':['ilha','arvore']},[]),

('A araucária e a faia de cobre','4.3','Duas árvores, duas posturas diante do mundo: uma alcança o céu, a outra recolhe o que ama.',[('\u201cA araucária é alta e tem galhos amplos','quero levar tudo para o alto.')],{'s':['arvore']},[]),

# 9. Complexos e episódios de complexos
('O menino do estábulo e o pai bêbado','2.4','O filho cuida de tudo na esperança de um elogio que jamais virá.',[('Um homem de 26 anos afirma sentir muita raiva.','eu ia para a escola com as roupas que usava no estábulo e que eu fedia.')],{},[]),

# 10. Capacidade de controle do eu
('O pavão e o estudante que encolhia','1.5','Basta rir de quem o intimida para retomar o tamanho original.',[('\u201cEu me vejo na situação da prova.','a beleza desse pavão.')],{'s':['passaro']},[]),

('A pereira sem folhas','6.3','Ver uma árvore sem folhas no início do verão é ver a própria vitalidade escoando.',[('Vejo uma linda pereira perto da casa dos meus pais.','É o início do verão.')],{'s':['arvore']},[]),

# 11. Estratégias de intervenção
('A bruxa junto ao rio','4.1','O encontro com a bruxa revela a vontade de destruir que mora na própria sombra.',[('\u201cEstou em uma região que me é familiar','As duas querem destruir\u201d.')],{'s':['floresta']},[]),

('A casa trancada e a mulher determinada','5.5','A entrada nem sempre está onde fica a porta: é preciso escavar para achar a passagem.',[('Estou parada em frente a uma casa trancada','sinto-me realmente segura nessa situação terrível.')],{'s':['casa','caverna']},[]),

('A companheira de montanha e o caminho','4.4','O guia não vai na frente: o caminho precisa ser de quem o anda.',[('Eu ando na frente, e uma mulher me segue','Eu teria preferido um caminho mais íngreme.')],{'s':['montanha','caminho']},[]),

('Apenas ser junto ao riacho','1.2','Apenas estar ao lado de alguém sem precisar impressionar: a descoberta de simplesmente ser.',[('Estou andando numa trilha que conheço bem','Apenas ser.')],{'s':['agua']},[]),

('O peixe no esgoto e o mendigo','5.5','No fundo do esgoto, o mendigo ensina que é preciso desobstruir para a vida voltar a correr.',[('Encontro-me num esgoto, embaixo da rua','é como se eu renascesse.')],{'s':['peixe']},[]),

('O golfinho e o rato','4.3','No confronto entre o animal amado e o detestado, aparece o conflito entre elegância e timidez.',[('Um animal que realmente amo é o golfinho.','prefiro lidar com o golfinho.')],{},[]),

('O rio bloqueado que flui por baixo','4.4','Se a montanha barra o rio, a água encontra um caminho subterrâneo.',[('Em sua imaginação espontânea, o homem vê um rio no alto','Eu fluo no fundo da terra\u201d.')],{'s':['agua','montanha']},[]),

('O rio que congelou','4.5','Toda a água congela: o medo pode paralisar o fluxo da vida inteira.',[('\u201cVejo um rio, com uma largura de dez a doze metros','água fluindo por debaixo do gelo\u201d.')],{'s':['agua','neve']},[]),

('O homem gelado e o jogador de tênis','1.5','Dois modos de ser num só homem: o gelo que rejeita e a leveza que seduz.',[('Desta vez, minhas perguntas permanecem no nível simbólico','ele reage de modo defensivo.'),('Esse descongelamento, ele me explica','sentia que ela estava certa.')],{},[]),

# 12. Imaginação como diálogo com o corpo
('O artista do circo que carrega a poltrona','8.2','O pescoço travado fala pelo corpo: eu sustento todos e ninguém me aplaude.',[('\u201cTenho duas imagens. Uma é o jugo de um boi','Não se pode demitir um homem doente que ainda tem boas ideias\u201d.')],{},[]),

('O homem-coração','4.1','O coração quer vida, não calma: quem se protege demais se mata.',[('Ele: \u201cEstou vendo um despertador.','não há nada que eu possa fazer com ele\u201d.')],{'s':['coracao','relogio']},[]),

('O homem-coração e a chantagem do sintoma','8.1','A doença é poder: quem pode morrer a qualquer momento controla a família inteira.',[('No papel do homem-coração, esse analisando extraordinariamente prestativo','é também muito prático\u201d.')],{'s':['coracao']},[]),

('O homem-coração fala com a família','8.1','O coração fala com cada membro da família e revela como o sintoma domina todos.',[('O homem-coração diz aos filhos:','o que pode acontecer?')],{'s':['coracao']},[]),

# 13. Episódio de complexo
('O bêbado no parque e os malabaristas','4.1','Na imaginação, o agressor bêbado é confrontado e perde o poder.',[('Um homem mais velho, bêbado e sujo, grita com os jovens','Acordei animado\u201d.')],{},[]),

# 14. A imaginação ativa
('Como fazer imaginação ativa — carta de Jung','4.2','Contemplar a imagem sem forçá-la: assim o inconsciente analisa você.',[('Na \u201cimaginação ativa\u201d, é importante que o senhor','não haverá individuação alguma\u201d')],{},[]),

('Entrar na imaginação e forçar o diálogo','4.2','Não basta observar: é preciso entrar na imaginação e preservar o ego enquanto se ouve o inconsciente.',[('Você mesmo precisa entrar na imaginação','impedido de suprimir e assimilar o ego')],{},[]),

('O juiz implacável','8.1','O juiz interior que diz que você está totalmente errada nunca fica satisfeito.',[('Vejo um juiz em túnica preta','Pois nunca vou conseguir ser suficiente para você.')],{},[]),

('O velho na fonte e o zombeteiro','7.2','O velho cuida da nascente e ensina a fluir; o zombeteiro desaparece quando se olha para a água.',[('Vejo uma fonte à minha frente.','Eu me alegro e corro para a cidade.')],{'m':['senex'],'s':['agua','velho']},[]),

('Produção consciente na imaginação ativa','4.2','Na imaginação ativa, o material é mais completo que o dos sonhos porque é produzido em estado consciente.',[('Desde que, na imaginação ativa, o material é produzido em estado consciente','a pintar, modelar (OC 18/1, § 400).')],{},[]),

# 11.5 — O gato no fogão da avó (trabalho com sonhos)
('O gato no fogão da avó','4.1','Domar o gato selvagem com leite: o medo animal que se acalma quando alimentado.',[('Um gato está sentado no fogão da minha avó','A analisanda ri, abre os olhos e se espreguiça.')],{'s':['gato']},[]),

('O gato selvagem e os pintinhos','4.1','Proteger os pintinhos e domar o gato ao mesmo tempo: duas partes da psique em conflito.',[('Estou em minha cozinha. Um gato selvagem está chiando','Vou trancar os pintinhos no armário da cozinha por um tempo.')],{'s':['gato']},[]),

('A irmã que era como um gatinho','1.5','A irmã ocupava o lugar quente: o ciúme de quem era fofa demais para ser desalojada.',[('Acredito que ela achava bastante perturbadoras','Ela poderia ter dito: \u201cEste lugar é meu, não vou deixar ninguém tirá-lo de mim\u201d.')],{},[]),

# Freud sobre o devaneio
('A pessoa feliz nunca fantasia','7.4','O devaneio é consolo dos insatisfeitos: só quem não tem o que deseja precisa fantasiar.',[('Suas produções mais conhecidas são os chamados','A pessoa feliz nunca fantasia, só a insatisfeita (2016).')],{},[]),

# 11.8 — Os dois homens: diálogo entre as autoimagens
('Os dois homens: gelo e tênis','1.5','Dentro do mesmo homem vivem o sobrecarregado que congela e o sedutor que encanta — e nenhum dos dois é inteiro.',[('Agora tenho dois sentimentos muito diferentes','esse humano só mostra a armadura como um modo de se proteger. Falando de si, o rapaz diz que pode ser um homem muito sensível e impressionável, com sentimentos que não consegue admitir, e por isso age com frieza.')],{},[]),

# 11.8.2 — O degelo pela viagem no tempo
('O degelo do rio e a ex-namorada','4.5','O gelo se esforça para não derreter, mas já não aguenta: admitir o sentimento é o único caminho.',[('\u201cComo será o bloco de gelo daqui a três semanas?\u201d','sentia que ela estava certa.')],{},[]),
]
