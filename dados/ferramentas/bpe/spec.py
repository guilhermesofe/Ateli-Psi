import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[

# --- Introdução ---

("A imagem poética e a fenomenologia",
 C("4.1"), "Um filósofo que formou todo o seu pensamento",
 [("Um filósofo que formou todo o seu pensamento ligando-se aos temas fundamentais da filosofia das ciências,",
   "É com essa ontologia que desejamos trabalhar.")],
 {"m":[],"s":[]},
 []),

# --- I. A casa. Do porão ao sótão ---

("A casa como ser privilegiado",
 C("6.3"), "a casa é, evidentemente, um ser privilegiado",
 [("a casa é, evidentemente, um ser privilegiado, sob a condição, bem entendido,",
   "Eis o problema central.")],
 {"m":[],"s":["casa"]},
 [("a casa é, evidentemente,","A casa é, evidentemente,")]),

("A casa é nosso canto do mundo",
 C("6.3"), "a casa é nosso canto do mundo",
 [("a casa é nosso canto do mundo. Ela é, como se diz freqüentemente, nosso primeiro universo.",
   "uma primitividade que pertence a todos, ricos e pobres, se aceitarem sonhar.")],
 {"m":[],"s":["casa"]},
 [("a casa é nosso canto","A casa é nosso canto")]),

("A casa abriga o devaneio",
 C("4.1"), "a casa abriga o devaneio, a casa protege o sonhador, a casa nos permite sonhar em paz.",
 [("a casa abriga o devaneio, a casa protege o sonhador, a casa nos permite sonhar em paz.",
   "as moradias do passado são em nós imperecíveis.")],
 {"m":[],"s":["casa"]},
 [("a casa abriga o devaneio,","A casa abriga o devaneio,")]),

("A casa: poder de integração",
 C("6.3"), "a casa é um dos maiores poderes de integração para os pensamentos, as lembranças e os sonhos do homem.",
 [("a casa é um dos maiores poderes de integração para os pensamentos, as lembranças e os sonhos do homem.",
   "A vida começa bem; começa fechada, protegida, agasalhada no seio da casa.")],
 {"m":[],"s":["casa"]},
 [("a casa é um dos maiores","A casa é um dos maiores")]),

("A topoanalise",
 C("4.1"), "A topoanalise seria então o estudo psicológico sistemático",
 [("A topoanalise seria então o estudo psicológico sistemático dos lugares físicos de nossa vida íntima.",
   "O espaço serve para isso.")],
 {"m":[],"s":["casa"]},
 []),

# --- IV. O ninho ---

("O ninho e a função de habitar",
 C("6.3"), "Victor Hugo associa as imagens e os seres da função de habitar.",
 [("Victor Hugo associa as imagens e os seres da função de habitar.",
   "para não tomar ao pé da letra as figuras que somos obrigados a empregar aqui para exprimir esta submissão singular, simétrica, imediata, quase consubstanciai, de um homem a um edifício.")],
 {"m":[],"s":["ninho","casa"]},
 []),

("O bem-estar animal do refúgio",
 C("4.1"), "o bem-estar apela para as comparações com os animais em seus refúgios.",
 [("o bem-estar apela para as comparações com os animais em seus refúgios.",
   "se pudéssemos dar as imagens valorizadas do refúgio, mostrando que, compreendendo suas imagens, nós as vivemos um pouco.")],
 {"m":[],"s":["ninho"]},
 [("o bem-estar apela","O bem-estar apela")]),

# --- V. A concha ---

("A concha e a geometria da vida",
 C("6.3"), "À concha corresponde um conceito tão claro",
 [("À concha corresponde um conceito tão claro, tão seguro, tão rígido que,",
   "que fina imagem da vida!")],
 {"m":[],"s":["concha"]},
 []),

# --- VII. A miniatura ---

("A imaginação miniaturizadora",
 C("4.1"), "para entrar no domínio em que se imagina, nos fizessem saltar no limiar do absurdo.",
 [("para entrar no domínio em que se imagina, nos fizessem saltar no limiar do absurdo.",
   "participar dos brinquedos, da realidade do brinquedo.")],
 {"m":[],"s":[]},
 [("para entrar no domínio","Para entrar no domínio")]),

# --- VIII. A imensidão íntima ---

("A imensidão como categoria do devaneio",
 C("4.1"), "A imensidão é, poderíamos dizer, uma categoria filosófica do devaneio.",
 [("A imensidão é, poderíamos dizer, uma categoria filosófica do devaneio.",
   "Sentimo-nos promovidos à dignidade do ser que admira.")],
 {"m":[],"s":[]},
 []),

("A imensidão está em nós",
 C("4.1"), "A imensidão está em nós.",
 [("A imensidão está em nós. Está presa a uma espécie de expansão do ser",
   "que a vida refreia, que a prudência detém, mas que volta de novo na solidão.")],
 {"m":[],"s":[]},
 []),

# --- IX. Dialética do exterior e do interior ---

("A dialética do exterior e do interior",
 C("4.1"), "O exterior e o interior formam uma dialética de dissecação",
 [("O exterior e o interior formam uma dialética de dissecação, e a geometria evidente dessa dialética nos cega",
   "uma geometria que — queiramos ou não — espacializa o pensamento; se o metafísico não desenhasse, será que ele pensaria?")],
 {"m":[],"s":["porta"]},
 []),

]
