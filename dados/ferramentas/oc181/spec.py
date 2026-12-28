# Trechos de "A Vida Simbólica" (C.G. Jung, OC 18/1, Vozes, 2ª ed., trad. Edgar Orth).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; a seção sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
# Fora: homossexualidade, política, juízos gerais sobre a mulher e o homem, "primitivos", resumos em 3ª pessoa.
# Nota: português brasileiro (tradução de Edgar Orth). Manter tal qual.
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# ══════════════════════════════════════════════════
# I – Primeira conferência — consciência e as quatro funções
# ══════════════════════════════════════════════════
('A consciência como superfície',C('7.1'),'A consciência é como uma película cobrindo o imenso inconsciente; mal conhecemos sua extensão, e cada imagem que a consciência forma pode diferir bastante da realidade dos fatos.',[('A consciência é como uma superfície ou película cobrindo a vasta área inconsciente','podem ser bastante diferentes da imagem que a nossa consciência forma deles.')],{},[]),

('O eu como complexo e centro da consciência',C('7.4'),'O eu é um complexo de fatos psíquicos — percepção do corpo, registros de memória — que atrai conteúdos do inconsciente e impressões do exterior; quando se desintegra, como na esquizofrenia, toda ordem de valores desaparece.',[('Uma consideração importante sobre a consciência é que nada pode ser consciente sem ter um eu como ponto de referência.','Essa é a razão da mudança rápida de personalidade tão característica dos esquizofrênicos.')],{},[]),

('As funções ectopsíquicas: sensação e pensamento',C('7.4'),'Sensação diz que alguma coisa é; pensamento exprime o que ela é — dá nome à coisa e junta-lhe um conceito, pois pensar é perceber e julgar.',[('A seguir, distinguimos a função do pensamento.','fala de \u201capercepção\u201d.')],{},[]),

# ══════════════════════════════════════════════════
# I – Discussão da primeira conferência — sentimento vs emoção
# ══════════════════════════════════════════════════
('Sentimento e emoção: a diferença',C('7.4'),'O sentimento é uma função racional de discriminar valores que não muda a condição fisiológica; a emoção é involuntária, apresenta inervação fisiológica, é contagiosa e arrasta a pessoa para fora de si.',[('É ótimo que se tenha colocado essa questão','fogo continuamente dela se irradia.')],{},[]),

# ══════════════════════════════════════════════════
# I – Segunda conferência — inconsciente pessoal e coletivo, arquétipos
# ══════════════════════════════════════════════════
('Inconsciente pessoal e coletivo, arquétipos',C('7.1'),'O inconsciente pessoal contém material reconhecível de origem individual; o coletivo, conteúdos de caráter mítico próprios da humanidade em geral, que Jung chamou de arquétipos — padrões coletivos de caráter arcaico que surgem em contos de fadas, mitos e lendas.',[('Apesar de os processos inconscientes não serem diretamente observáveis','valendo-me de uma expressão de Santo Agostinho.')],{'m':['heroi','nekyia'],'s':['heroi']},[]),

('Participation mystique: a camada onde somos um',C('7.1'),'Na camada mais profunda da mente, o homem perde sua individualidade particular e se alarga na mente da humanidade — o inconsciente, onde somos todos iguais. Nesse nível coletivo não somos entidades separadas; como o corpo tem a mesma conformação básica, assim a mente.',[('A camada mais profunda que conseguimos atingir na mente do inconsciente é aquela em que o homem','algumas conclusões devem ser exploradas, pois podem explicar muitos fatos estranhos que sucedem aos homens.')],{},[]),

# ══════════════════════════════════════════════════
# I – Terceira conferência — complexos
# ══════════════════════════════════════════════════
('O complexo: um aglomerado com corpo próprio',C('7.4'),'O complexo é um aglomerado de associações de caráter psicológico mais ou menos complicado, dotado de tensão e energia próprias, arraigado no corpo — pode perturbar o coração, o estômago, a pele. O que é dotado de pouco tônus e pouco valor emocional pode ser facilmente posto de lado; não é aderente.',[('Um complexo é um aglomerado de associações','Não é aderente.')],{},[]),

('Complexos como personalidades parciais',C('7.4'),'O complexo tem a tendência de formar uma pequena personalidade por conta própria; quando intervém na intenção consciente, acaba-se dizendo ou fazendo a coisa totalmente oposta ao que se queria. A chamada unidade da consciência é mera ilusão: não somos senhores dentro de nossa própria casa.',[('Senhoras e senhores, isto nos conduz a alguma coisa realmente importante. O complexo','aquele personagem, por um caminho secreto, fez-se a si mesmo.')],{},[]),

# ══════════════════════════════════════════════════
# I – Quarta conferência — mito e cura, compensação onírica
# ══════════════════════════════════════════════════
('Mito e cura: elevar o caso pessoal ao universal',C('7.2'),'Na medicina antiga, transportar uma doença pessoal a um nível impessoal tinha efeito curativo: se o doente percebe que o problema não é apenas seu mas um mal geral, até mesmo o sofrimento de um Deus, então reencontra seu lugar entre os homens. Um símbolo adequado pode mobilizar as forças do inconsciente a ponto de o sistema nervoso ser afetado, levando o corpo a reagir de maneira normal novamente.',[('A habilidade de empregar um ponto de vista geral é de grande valor terapêutico.','que até o sistema nervoso seja afetado, levando o corpo a reagir de maneira normal novamente.')],{'m':['heroi']},[]),

('Sonhos como compensação',C('7.2'),'Os sonhos têm função compensatória: são indicações de que o indivíduo não está em sintonia com as condições do inconsciente, e prova de que, em algum ponto, desviou-se de seu caminho natural. Caso não se dê importância a esses avisos, a fenda irá ficando cada vez mais larga.',[('Os sonhos históricos, bem como todos os outros, têm função compensatória:','ele nela cairá, como o paciente que estamos hoje examinando.')],{},[]),

# ══════════════════════════════════════════════════
# I – Quinta conferência — transferência e contratransferência
# ══════════════════════════════════════════════════
('Transferência como caso especial de projeção',C('7.4'),'A transferência é uma forma específica da projeção: um mecanismo psicológico geral que carrega conteúdos subjetivos sobre o objeto. A projeção nunca é um ato voluntário; ninguém pode fazer projeções intencionais e conscientes, pois aí saberia que está projetando. A ilusão é abolida quando se descobre que os fatos aparentemente objetivos são realmente conteúdos subjetivos.',[('O processo psicológico da transferência é uma forma específica do desenvolvimento mais generalizado da projeção.','são próprios da pessoa e não do objeto.')],{},[]),

('Contratransferência e participação mútua',C('7.4'),'Quando os conteúdos projetados pelo paciente são idênticos aos elementos do inconsciente do terapeuta, ambos despencam na mesma caverna da inconsciência — o fenômeno que Freud denominou contratransferência. Se o analista não se mantiver em contato com seu inconsciente, o paciente pode cair no inconsciente dele.',[('As emoções dos pacientes são sempre ligeiramente contagiosas','venha a fazer as mesmas projeções que o paciente.')],{},[]),

('O gato egípcio: projeção num objeto',C('1.5'),'Um homem extremamente inteligente projetou sua imagem inconsciente da mulher numa estátua egípcia de um gato; comprou-a por uma fortuna e não conseguia mais trabalhar, tendo que olhá-la a cada instante. Quando entendeu a projeção da imagem feminina, acabou-se todo o encanto e fascínio da estátua.',[('Há não muito tempo atrás, tratei o caso de um homem extremamente inteligente','acabou-se todo o encanto e fascínio da estátua.')],{'s':['gato','espelho']},[]),

('O sonho compensatório do analista',C('7.2'),'Jung sonhou que olhava para cima e via a paciente — que ele desprezava — num terraço elevado; ao acordar compreendeu que estava diminuindo a moça. No dia seguinte disse-lhe a verdade; isso produziu um milagre — não houve mais problema de transferência.',[('Tive então o seguinte sonho: Encontrava-me numa autoestrada ao pé de uma grande colina','isso produziu um milagre!')],{'s':['torre']},[]),

# ══════════════════════════════════════════════════
# II – Símbolos e interpretação dos sonhos
# ══════════════════════════════════════════════════
('Símbolo versus signo',C('7.4'),'Signo é um conceito que só tem sentido para quem o conhece; símbolo é um conceito, figura ou nome cujo conteúdo é oculto, obscuro e desconhecido — significa mais do que indica ou expressa, e tem um aspecto inconsciente que nunca se deixa definir com exatidão.',[('Chamamos de símbolo um conceito, uma figura ou um nome que nos podem ser conhecidos em si','animais eram símbolos dos evangelistas.')],{'s':['cruz','circulo']},[]),

('Circumambulação: voltar ao sonho',C('7.4'),'A livre associação leva sempre aos complexos, não importa o ponto de partida; para entender o sonho é preciso concentrar-se no próprio texto do sonho, rodeá-lo sem perdê-lo de vista. Jung abandonou a associação livre e passou a contornar o sonho como quem toma um objeto na mão, examinando-o de todos os lados.',[('Esta experiência abriu-me os olhos','impor uma restrição que está no próprio sonho.')],{},[]),

# ══════════════════════════════════════════════════
# III – A vida simbólica
# ══════════════════════════════════════════════════
('Católicos e neurose: a experiência de Jung',C('8.2'),'Em quarenta anos de experiência, Jung não teve mais que seis católicos praticantes entre seus pacientes — a prática religiosa, a confissão e o culto explicam o fato peculiar de haver menos complexos entre os católicos.',[('Os senhores me ouviram dizer que os católicos são menos ameaçados por neuroses','tive mais que seis.')],{},[]),

('A missa como mistério vivo',C('8.2'),'O cerne da missa contém um mistério vivo — um mysterium tremendum. A bênção da fonte batismal, por exemplo, ainda contém parte dos mistérios de Elêusis. Quando nos aprofundamos na história do rito, vemos que ele retrocede muito além dos inícios do cristianismo: a hóstia pertencia ao culto de Mitra, a água divina é uma concepção alquímica.',[('O cerne da missa contém um mistério vivo','a hóstia, pertenciam ao culto de Mitra.')],{},[]),

('Não temos vida simbólica',C('7.1'),'Não temos vida simbólica, mas temos necessidade premente dela. Somente a vida simbólica pode expressar a necessidade diária da alma. Sem ela, as pessoas não saem da roda viva, da vida assustadora e banal onde são "nada mais do que". No rito estão próximas de Deus; são até mesmo divinas.',[('Portanto, não temos vida simbólica, mas temos necessidade premente dela.','algo que é maior do que nós\u201d.')],{},[]),

('Os filhos do Sol: os índios pueblo e a vida simbólica',C('8.2'),'O mestre de cerimônias dos índios pueblo disse a Jung: "Nós somos os filhos do Pai, o Sol. Temos que ajudá-lo todo dia a despontar no horizonte — não só para nós mesmos, mas para o mundo todo". Essas pessoas não têm problemas; levantam-se de manhã sentindo sua grande e divina responsabilidade.',[('Conversei certa vez com o mestre de cerimônias de uma tribo dos índios pueblo','já não poderemos ajudá-lo\u201d.')],{'s':['sol']},[]),

('A jovem hassídica curada pelo sentido',C('4.3'),'Uma jovem judia, neta de um rabi milagroso hassídico, sofria de neurose de ansiedade. Jung lhe disse: "Você tornou-se infiel ao seu Deus; pertence ao povo eleito, e que vida está levando?" Dentro de uma semana a neurose desapareceu — ela havia perdido o sentido das coisas, vivendo em plena contradição com todo o seu sistema natural.',[('A paciente era uma jovem judia.','Toda a sua neurose se esboroou.')],{},[]),

('O Cristo dentro de nós',C('5.5'),'Encontramos em toda pessoa a ideia do Adão Cadmon — o Cristo em nós: não o Cristo histórico fora de nós, mas o Cristo dentro de nós. O argumento é que é imoral deixar Cristo sofrer por nós; devemos finalmente carregar nossos próprios pecados. Cristo expressa: "Eu estou presente no menor de vossos irmãos" — e se o menor de seus irmãos fosse você mesmo?',[('Encontramos em toda pessoa a ideia do Adão Cadmon','saberá que Cristo é seu irmão.')],{'s':['cruz']},[]),

# ══════════════════════════════════════════════════
# V – Psicogênese das doenças mentais
# ══════════════════════════════════════════════════
('O menino e o homenzinho: a personificação do instinto criminal',C('2.4'),'Um garoto de nove anos cravou uma tesoura na cabeça da irmã menor. Desde os sete anos, um homenzinho de barba lhe aparecia e queria "passar-lhe a culpa". A cada aparição se aproximava mais, e ficou especialmente próximo quando o garoto feriu a irmã. Esta aparição era a personificação do instinto criminoso, e a "culpa", um símbolo daquele segundo eu que o impelia ao crime.',[('Um garoto de nove anos cravou uma tesoura na cabeça','nada mais do que um símbolo daquele segundo eu que o impelia ao crime.')],{'s':['sombra']},[]),

# ══════════════════════════════════════════════════
# VI – Freud e a psicanálise
# ══════════════════════════════════════════════════
('Condensação onírica: estruturas mistas',C('7.4'),'Num sonho confuso, o material latente é bem mais amplo que a imagem onírica. A cada ideia do sonho manifesto se associam ao menos três ou quatro outras ideias. O sonho combina elementos dissímiles, cria símbolos e alegorias, fala em tropos e metáforas — tudo para disfarçar e cobrir com teias enganadoras. As figuras de um sonho confuso são principalmente estruturas mistas.',[('Ao examinar um sonho confuso, a primeira coisa que nos chama a atenção','Portanto, as figuras de um sonho confuso são principalmente estruturas mistas.')],{},[]),
]
