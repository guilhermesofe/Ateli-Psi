import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[

# --- I. Fogo e respeito. O complexo de Prometeu ---

("O fogo é o ultravivo",
 C("6.1"), "O fogo e o calor fornecem meios de explica-",
 [("O fogo e o calor fornecem meios de explica- ção nos domínios mais variados",
   "É doçura e tortura.")],
 {"m":[],"s":["fogo"]},
 []),

("O fogo como ser social",
 C("4.1"), "o fogo é muito mais um ser social do que um ser natural.",
 [("o fogo é muito mais um ser social do que um ser natural.",
   "as interdições relati- vas ao fogo.")],
 {"m":[],"s":["fogo"]},
 [("o fogo é muito mais","O fogo é muito mais")]),

("A base do respeito diante da chama",
 C("4.1"), "Eis, então, a verdadeira base do respeito dian-",
 [("Eis, então, a verdadeira base do respeito dian- te da chama:",
   "pelas lendas sobre o fogo do céu.")],
 {"m":[],"s":["fogo"]},
 []),

("O complexo de Prometeu",
 C("4.1"), "o problema do conhecimento pessoal do fogo é o problema da de-",
 [("o problema do conhecimento pessoal do fogo é o problema da de- sobediência engenhosa.",
   "do pai do Fogo.")],
 {"m":[],"s":["fogo"]},
 [("o problema do conhecimento","O problema do conhecimento")]),

# --- II. Fogo e devaneio. O complexo de Empédocles ---

("O devaneio diante do fogo",
 C("4.1"), "O fogo encerrado na lareira foi certamente",
 [("O fogo encerrado na lareira foi certamente o primeiro tema de devaneio para o homem,",
   "aceitar o devaneio objetivamente específico.")],
 {"m":[],"s":["fogo"]},
 []),

("Comer o fogo: a memória da lareira",
 C("6.3"), "Dos dentes da cremalheira pendia o caldei-",
 [("Dos dentes da cremalheira pendia o caldei- rão negro.",
   "O homem é uma criação do desejo, não uma criação da necessidade.")],
 {"m":[],"s":["fogo"]},
 []),

("O fogo como desejo de mudar",
 C("4.1"), "o fogo sugere o desejo de mudar, de apressar",
 [("o fogo sugere o desejo de mudar, de apressar o tempo,",
   "é uma renovação.")],
 {"m":[],"s":["fogo"]},
 [("o fogo sugere","O fogo sugere")]),

("O complexo de Empédocles",
 C("4.1"), "Esse devaneio muito especial, no entanto bastante geral",
 [("Esse devaneio muito especial, no entanto bastante geral, determina um verdadeiro comple- xo",
   "o instinto de viver e o instinto de morrer.")],
 {"m":[],"s":["fogo"]},
 []),

]
