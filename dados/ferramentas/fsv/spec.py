"""Especificação de trechos: Em busca de sentido (Viktor Frankl)."""
import os
C=lambda n:n

T=[
# 1. Liberdade interior — passagem central do livro
("A liberdade interior de escolher a atitude", C("4.2"),
 "liberdade interior, atitude, campo de concentração, estoicismo",
 [("A experiência da vida no campo de concentração mostrou-me que a pessoa pode muito bem agir",
   "permite-lhe até o último suspiro configurar a sua vida de modo que tenha sentido.")],
 {'m':[],'s':[]},
 []),

# 2. Amor como valor último — passagem da esposa
("O amor como bem último e supremo", C("1.2"),
 "amor, sentido da vida, contemplação, campo de concentração",
 [("Um pensamento me sacode. É a primeira vez na vida que experimento a verdade daquilo que tantos pensadores ressaltaram",
   "a sua \"presença\" e seu \"estar aqui comigo\" podem ser reais sem sua existência física em si e independentemente de seu estar com vida.")],
 {'m':[],'s':[]},
 []),

# 3. Perguntar pelo sentido da vida
("A vida espera algo de nós", C("4.3"),
 "sentido, suicídio, vocação, responsabilidade",
 [("Importava mostrar a ambos que a vida esperava algo deles,",
   "Ela sabe do \"porquê\" de sua existência - e por isso também conseguirá suportar quase todo \"como\".")],
 {'m':[],'s':[]},
 []),

# 4. Duas raças humanas
("As duas raças humanas: direitas e torpes", C("2.3"),
 "bem e mal, natureza humana, campo de concentração",
 [("De tudo isso podemos aprender que existem sobre a terra duas raças humanas",
   "e se revela até no fundo desse abismo aberto pelo campo de concentração.")],
 {'m':[],'s':[]},
 []),

# 5. Câmaras de gás — definição do ser humano
("O ser que inventou as câmaras de gás e o que entrou nelas com uma oração", C("7.1"),
 "natureza humana, bem e mal, liberdade",
 [("Ficamos conhecendo o ser humano como talvez nenhuma geração humana antes de nós.",
   "com uma oração nos lábios.")],
 {'m':[],'s':[]},
 []),

# 6. Vontade de sentido
("A vontade de sentido como motivação primária", C("4.3"),
 "vontade de sentido, psicanálise, Freud, Adler, motivação",
 [("A busca do indivíduo por um sentido é a motivação primária em sua vida,",
   "é capaz de viver e até de morrer por seus ideais e valores!")],
 {'m':[],'s':[]},
 []),

# 7. Vazio existencial
("O vazio existencial", C("2.1"),
 "vazio existencial, tédio, sentido, modernidade",
 [("O vazio existencial é um fenômeno muito difundido no século XX.",
   "às vezes ele não sabe sequer o que deseja fazer.")],
 {'m':[],'s':[]},
 []),

# 8. Sentido do amor — definição logoterapêutica
("Amor como única forma de captar outro ser humano", C("1.2"),
 "amor, logoterapia, potencialidade, pessoa",
 [("Amor é a única maneira de captar outro ser humano no íntimo da sua personalidade.",
   "experiência daquela união chamada de amor.")],
 {'m':[],'s':[]},
 []),

# 9. Sentido do sofrimento
("Encontrar sentido no sofrimento inevitável", C("5.2"),
 "sofrimento, sentido, tragédia, conquista humana",
 [("Não devemos esquecer nunca que também podemos encontrar sentido na vida quando",
   "em converter nosso sofrimento numa conquista humana.")],
 {'m':[],'s':[]},
 []),

# 10. Noodinâmica
("Noodinâmica: a tensão saudável", C("4.2"),
 "noodinâmica, tensão, sentido, saúde mental, homeostase",
 [("Ouso dizer que nada no mundo contribui tão efetivamente para a sobrevivência,",
   "mas daquilo que chamo de \"noodinâmica\", isto é, da dinâmica existencial num campo polarizado de tensão, onde um pólo está representado por um sentido a ser cumprido e o outro pólo, pela pessoa que deve cumprir.")],
 {'m':[],'s':[]},
 []),

# 11. Auto-transcendência
("A auto-transcendência da existência humana", C("4.3"),
 "auto-transcendência, auto-realização, sentido",
 [("Quanto mais a pessoa esquecer de si mesma",
   "como um efeito colateral da auto-transcendência.")],
 {'m':[],'s':[]},
 []),

# 12. Três formas de encontrar sentido
("Três formas de encontrar sentido na vida", C("4.3"),
 "sentido, trabalho, amor, sofrimento, logoterapia",
 [("Até aqui mostramos que o sentido da vida sempre se modifica, mas jamais deixa de existir.",
   "A terceira forma de encontrar um sentido na vida é sofrendo.")],
 {'m':[],'s':[]},
 []),

# 13. Estátua da Responsabilidade
("Liberdade e responsabilidade — Estátua da Responsabilidade", C("7.4"),
 "liberdade, responsabilidade, ética",
 [("A liberdade, no entanto, não é a última palavra.",
   "a Estátua da Liberdade na Costa Leste.")],
 {'m':[],'s':[]},
 []),

# 14. O ser humano se determina a si mesmo
("O ser humano não é uma coisa entre outras", C("4.3"),
 "liberdade, autodeterminação, decisão, condições",
 [("O ser humano não é uma coisa entre outras;",
   "depende de decisões e não de condições.")],
 {'m':[],'s':[]},
 []),

# 15. Transitoriedade — celeiros do passado
("A transitoriedade da vida e os celeiros do passado", C("6.1"),
 "transitoriedade, passado, morte, sentido",
 [("Nunca me canso de dizer que os únicos aspectos realmente transitórios da vida são as potencialidades;",
   "eu diria que ter sido é a mais segura forma de ser.")],
 {'m':[],'s':[]},
 []),

# 16. Otimismo trágico
("Otimismo trágico: dizer sim à vida apesar de tudo", C("5.2"),
 "otimismo trágico, dor, culpa, morte, sentido",
 [("Vamos começar perguntando-nos o que se deve entender por \"otimismo trágico\".",
   "fazer da transitoriedade da vida um incentivo para realizar ações responsáveis.")],
 {'m':[],'s':[]},
 []),

# 17. Imperativo categórico da logoterapia
("O imperativo categórico da logoterapia", C("4.3"),
 "responsabilidade, imperativo, logoterapia, finitude",
 [("Esta ênfase sobre a responsabilidade se reflete no imperativo categórico da logoterapia,",
   "o caráter irrevogável (finality) daquilo que ela faz de sua vida e de si mesma.")],
 {'m':[],'s':[]},
 []),

# 18. Sentido específico — xadrez
("O sentido da vida é sempre específico", C("4.3"),
 "sentido, vocação, missão, singularidade",
 [("Duvido que um médico possa responder esta questão em termos genéricos.",
   "Assim, a tarefa de cada um é tão singular como a sua oportunidade específica de levá-la a cabo.")],
 {'m':[],'s':[]},
 []),

# 19. Pandeterminismo — liberdade de mudar
("Crítica do pandeterminismo", C("4.3"),
 "pandeterminismo, liberdade, determinismo, autodeterminação",
 [("Refiro-me à visão do ser humano que descarta a sua capacidade de tomar uma posição frente a condicionantes quaisquer que sejam.",
   "de crescer para além delas.")],
 {'m':[],'s':[]},
 []),

# 20. Desistite — desistência no campo
("Desistite: quando o sentido desaparece", C("2.1"),
 "desistência, sentido, morte, campo de concentração",
 [("Nestes, como ouvi de soldados americanos, surgiu um padrão de comportamento que eles chamavam de \"desistite\".",
   "A percepção de sentido havia desaparecido e, consequentemente, a busca do prazer imediato havia tomado as rédeas.")],
 {'m':[],'s':[]},
 []),

# 21. O médico viúvo — sofrimento como sacrifício
("O médico viúvo: dar sentido ao sofrimento", C("5.2"),
 "sofrimento, sentido, sacrifício, luto, logoterapia",
 [("Certa vez um clínico geral de mais idade veio consultar-me por causa de uma depressão muito profunda.",
   "ele pelo menos podia ver um sentido em seu sofrimento.")],
 {'m':[],'s':[]},
 []),

# 22. Felicidade não pode ser buscada
("A felicidade não pode ser buscada diretamente", C("4.3"),
 "felicidade, sentido, hiperintenção, logoterapia",
 [("Mas a felicidade não pode ser buscada, precisa ser decorrência de algo.",
   "da manifestação concreta do significado potencial inerente e latente numa situação dada.")],
 {'m':[],'s':[]},
 []),
]
