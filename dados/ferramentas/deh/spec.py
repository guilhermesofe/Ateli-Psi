import os
C=lambda n:n

T=[
# 1. Deuses em todos os homens
("Os deuses que existem em todos os homens", C("7.4"),
 "arquétipos, deuses, personalidade, autenticidade",
 [("Este livro trata dos deuses que existem em todos os homens,",
   "e custo isso acarreta para sua mais pro- funda autenticidade.")],
 {'m':[],'s':[]},
 [("pro- funda", "profunda"),
  ("en- contram", "encontram"),
  ("entendi- mento", "entendimento")]),

# 2. Deuses e estágios da vida
("Os deuses e os estágios da vida", C("6.1"),
 "fases da vida, Hermes, Dioniso, Apolo, Zeus, Hades",
 [("O homem, como indivíduo, atravessa muitas fases da vida.",
   "a morte da esposa ou descobrir que tem o vírus da AIDS pode trazer Hades à tona.")],
 {'m':[],'s':[]},
 [("compro- meter-se", "comprometer-se"),
  ("críti- ca:", "crítica:")]),

# 3. O que é amputado permanece vivo
("O que é amputado permanece vivo na psique", C("2.3"),
 "sombra, amputação, psique, Dioniso, escândalo",
 [("O que os homens amputam, em geral, são os aspec tos emocionais,",
   "pela exposição de seu pró- prio Dioniso desrespeitado.")],
 {'m':[],'s':[]},
 [("aspec tos", "aspectos"),
  ("pró- prio", "próprio")]),

# 4. Conhecer os deuses é poder pessoal
("Conhecer os deuses é uma fonte de poder pessoal", C("4.2"),
 "autoconhecimento, arquétipos, patriarcado, contentamento",
 [("Conhecer os deuses é uma fonte de poder pessoal.",
   "a experiência da realização das próprias potencia- lidades\".")],
 {'m':[],'s':[]},
 [("potencia- lidades", "potencialidades")]),

# 5. Zeus, o pai celeste
("Zeus: o arquétipo do pai de dinastia", C("8.1"),
 "Zeus, pai, dinastia, poder, filhos",
 [("O impulso para ter filhos faz parte do arquétipo de Zeus.",
   "vinculada às expectativas que tem a respeito deles.")],
 {'m':[],'s':[]},
 [("equi valente", "equivalente")]),

# 6. O pai que tenta matar o filho
("O pai que tenta destruir o filho: de Cronos a Laio", C("3.3"),
 "Cronos, Zeus, Laio, Édipo, complexo edípico, parricídio, profecia",
 [("O malogrado esforço de Laio para matar seu filho Édipo repete os mitos dos deuses celestes paternos dos gregos,",
   "\"por causa de uma idéia paranoide\".")],
 {'m':[],'s':[]},
 [("racionaliza- ção", "racionalização"),
  ("psiquiá- trica", "psiquiátrica")]),

# 7. Hefesto e Hermes: trabalho e vocação
("Hefesto e Hermes: trabalho e natureza arquetípica", C("4.5"),
 "Hefesto, Hermes, trabalho, vocação, satisfação",
 [("Se, por exemplo, se é como Hefesto, o artífice e in- ventor, deus da forja,",
   "o trabalho só é capaz de trazer satisfação quando coincide com nossa natureza arquetípica e com nossos talentos naturais.")],
 {'m':[],'s':[]},
 [("in- ventor,", "inventor,"),
  ("ab- sorto", "absorto"),
  ("especi- almente", "especialmente")]),

# 8. Reações arquetípicas à infidelidade
("Reações arquetípicas à infidelidade", C("2.5"),
 "infidelidade, Zeus, Apolo, Hermes, Hefesto",
 [("A infidelidade também provoca ampla gama de rea- ções.",
   "como Hefesto?")],
 {'m':[],'s':[]},
 [("rea- ções.", "reações."),
  ("consi- dera", "considera")]),

# 9. Mitos sobre Zeus: histórias de família patriarcais
("Os mitos de Zeus: genealogia patriarcal", C("8.1"),
 "Zeus, patriarcado, indo-europeus, deusas, conquista",
 [("Os mitos sobre Zeus e os olímpicos são \"histórias de família\"",
   "o contexto matriarcal que os precedeu.")],
 {'m':[],'s':[]},
 []),

# 10. Divisão do universo: Zeus, Poseidon, Hades
("A repartição do universo entre os três irmãos", C("7.1"),
 "Zeus, Poseidon, Hades, céu, mar, mundo inferior",
 [("Depois de sua vitória, os três irmãos deuses-Zeus, Poseidon e Hades tiraram a sorte para repartir o uni- verso igualmente entre si.",
   "Zeus terminou estendendo seus domínios e tornou-se senhor desses planos também.")],
 {'m':[],'s':[]},
 [("uni- verso", "universo"),
  ("Poseidon. o", "Poseidon o")]),

# 11. Deuses denegridos
("Os deuses denegridos: arquétipos rejeitados", C("2.3"),
 "Dioniso, Ares, Poseidon, Hefesto, Hades, sombra, preconceito",
 [("Os deuses denegridos ou rejeitados, aqueles cujos atributos não eram prezados naqueles tempos nem ago- ra,",
   "a introspecção de Hades.")],
 {'m':[],'s':[]},
 [("ago- ra,", "agora,")]),

# 12. Criança que não combina com a família
("A criança que não combina com a família", C("10.2"),
 "família, expectativas, Hades, Apolo, Poseidon, Ares",
 [("É comum que uma criança de uma família não \"com- bine\" com as suposições",
   "suas necessidades de contato seriam desaprovadas e não obteriam resposta.")],
 {'m':[],'s':[]},
 [("\"com- bine\"", "\"combine\""),
  ("consi- 29 derada", "considerada")]),
]
