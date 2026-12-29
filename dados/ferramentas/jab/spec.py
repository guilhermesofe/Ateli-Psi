import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))

T=[]

# 1. A análise de sonhos como problema central
T.append(("A análise de sonhos como problema central do tratamento",
  C("7.2"), "sonhos como problema central",
  [("A análise de sonhos é o problema central do tratamento analítico, porque é o meio técnico mais importante para abrir um caminho para o inconsciente.",
    "aceitar os fatos imparciais da natureza, realidades científicas.")],
  {},
  []
))

# 2. Sonhos são fatos objetivos
T.append(("Os sonhos são fatos objetivos e independentes da consciência",
  C("7.2"), "sonhos fatos objetivos",
  [("Sonhos são fatos objetivos. Eles não respondem às nossas expectativas, e nós não os inventamos;",
    "é impossível.")],
  {},
  []
))

# 3. A independência dos sonhos
T.append(("A independência dos sonhos em relação à vida consciente",
  C("7.2"), "independência dos sonhos",
  [("Nossos sonhos são muito peculiarmente independentes de nossa consciência e excepcionalmente valiosos, porque não trapaceiam.",
    "pontos de vista - o freudiano, por exemplo.")],
  {},
  []
))

# 4. O caso da cobra e o calcanhar - análise de sonhos na prática
T.append(("O sonho da serpente: como um sonho revela o problema reprimido",
  C("7.2"), "sonho da serpente",
  [("Um tenente suíço",
    "Este sonho levou diretamente ao cerne da questão.")],
  {"m":[],"s":["serpente"]},
  []
))

# 5. O sonho como tentativa de cura
T.append(("O sonho como tentativa de cura e assimilação",
  C("7.2"), "sonho tentativa de cura",
  [("Provavelmente na realidade absoluta não há uma tal coisa como corpo e mente",
    "É uma tentativa de cura.")],
  {},
  []
))

# 6. Interpretação subjetiva vs objetiva
T.append(("A interpretação subjetiva e objetiva dos sonhos",
  C("7.2"), "interpretação subjetiva objetiva",
  [("Quando eu digo que um sonho é corretamente interpretado no nível subjetivo, quero dizer que a imagem no sonho primária ou exclusivamente se refere ao próprio sujeito",
    "Eu devo insistir no valor objetivo de tais imagens objetivas.")],
  {},
  []
))

# 7. O inconsciente diz o que quer
T.append(("O inconsciente diz aquilo que quer dizer",
  C("7.2"), "inconsciente diz o que quer",
  [("Não há razão para acreditar que o inconsciente não diz o que quer dizer; em aguda contradição com Freud.",
    "o inconsciente falou de Dr. Jones e não disse uma palavra de Dr. Jung.")],
  {},
  []
))

# 8. A ovelha negra e a sombra no sonho
T.append(("A ovelha negra no sonho e a projeção da sombra",
  C("2.3"), "ovelha negra sombra",
  [("Muitas pessoas pensam que são muito boas e que a substância negra é quase não-existente nelas",
    "ou há sujeira entre vocês.")],
  {},
  []
))

# 9. A sombra como seguidora
T.append(("A sombra como seguidora e o dáimon pessoal",
  C("2.4"), "sombra seguidora",
  [("A sombra é sempre a seguidora.",
    "é a idéia de um dáimon pessoal:")],
  {},
  []
))

# 10. Quanto mais luz, maior a sombra
T.append(("Quanto mais alguém se volta para a luz, maior é a sombra",
  C("2.3"), "luz e sombra",
  [("quanto mais alguém volta seus olhos para a luz da consciência, tanto mais sente a sombra detrás de si.",
    "não pode resistir.")],
  {},
  []
))

# 11. A anima como contraparte da persona
T.append(("A anima como contraparte da persona e a cisão do mundo",
  C("1.1"), "anima contraparte persona",
  [("A cisão entre o consciente e o inconsciente atravessa o mundo.",
    "sombra específica do homem.")],
  {},
  []
))

# 12. A criança imaginária como produto da sombra e da anima
T.append(("A criança imaginária: produto da união da sombra e da anima",
  C("10.2"), "criança imaginária sombra anima",
  [("Como a sombra é uma entidade definida, assim a anima é, uma entidade definida, e assim a criança é, uma entidade definida",
    "é um produto da união da sombra e da anima -"),],
  {},
  []
))

# 13. Mandala - meditação oriental
T.append(("A mandala como instrumento de meditação",
  C("7.6"), "mandala meditação",
  [("Nós no ocidente não temos concepção de tais figuras. Nós podemos chamar isso de círculo mágico.",
    "rumo a uma certa meta.")],
  {"s":["mandala"]},
  []
))

# 14. O sonho do chefe africano sobre o bezerro
T.append(("O sonho do chefe africano sobre o bezerro da vaca preta",
  C("7.2"), "sonho chefe africano bezerro",
  [("Um dia um velho chefe apareceu, muito orgulhoso e exaltado",
    "Assim sendo, somos informados por nossos sonhos sobre todas as coisas que vão mal em nossa psicologia, em nosso mundo subjetivo, as coisas que devíamos saber sobre nós mesmos.")],
  {},
  []
))

# 15. Os primitivos e os dois tipos de sonhos
T.append(("Os dois tipos de sonhos dos primitivos: ota e vudota",
  C("7.2"), "ota vudota tipos sonhos",
  [("Os primitivos acreditam em dois tipos diferentes de sonhos: ota, a grande visão",
    "o conselho dado.")],
  {},
  []
))

# 16. O excesso de correção e a sombra
T.append(("O excesso de correção como compensação da sombra",
  C("2.3"), "excesso correção sombra",
  [("A pessoa de cujos sonhos vamos falar é um homem de negócios com quarenta e cinco anos",
    "não acontecerá novamente\", como é com a masturbação - até o dia depois de amanhã.")],
  {},
  []
))

# 17. Sonhos dos filhos refletem problemas dos pais
T.append(("Os sonhos dos filhos refletem os problemas inconscientes dos pais",
  C("9.1"), "sonhos filhos problemas pais",
  [("os sonhos de crianças pequenas são algumas vezes muito claros",
    "os sonhos das crianças pertencem ao fenômeno mais interessante da psicologia analítica.")],
  {},
  []
))

# 18. O jeu de paume e o ritual de comunhão
T.append(("O jogo de bola medieval como ritual de comunhão e sacrifício",
  C("8.2"), "jeu de paume ritual comunhão",
  [("Comparem também a comunhão cristã, na qual deus é desmembrado e comido.",
    "renovado por meio do sacrifício, na época da Páscoa.")],
  {},
  []
))

# 19. participation mystique
T.append(("A participation mystique como base das relações próximas",
  C("1.4"), "participation mystique",
  [("Provavelmente a razão pela qual certas pessoas chegam particularmente perto de você",
    "uma chave para sua alma.")],
  {},
  []
))

# 20. A função social do sonho entre os primitivos
T.append(("A função social e política do sonho entre os primitivos",
  C("7.2"), "função social sonho primitivos",
  [("Isso mostra que o sonho tem formalmente uma função social e política",
    "guiando seu povo diretamente de seu inconsciente.")],
  {},
  []
))
