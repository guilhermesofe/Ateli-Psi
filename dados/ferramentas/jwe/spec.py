import os
C=lambda n:n

T=[
# 1. O amor romântico como sistema energético
("O amor romântico como sistema energético do Ocidente", C("1.2"),
 "amor romântico, Ocidente, transcendência, plenitude",
 [("O amor romântico é o maior sistema energético dentro da psique ocidental.",
   "sem que percebamos, dominam nossos comportamentos e reações.")],
 {'m':[],'s':[]},
 []),

# 2. Estar apaixonado: ilusão e exigência
("Estar apaixonado: ilusão de completude", C("1.5"),
 "paixão, completude, ilusão, expectativa",
 [("O amor romântico não significa apenas amar alguém; significa \"estar apaixonado\".",
   "as exigências que impomos aos nossos relacionamentos e às demais pessoas.")],
 {'m':[],'s':[]},
 []),

# 3. Ilhas de consciência e evolução psíquica
("Ilhas de consciência: a evolução da psique", C("7.1"),
 "inconsciente coletivo, ego, evolução, consciência",
 [("Como o vasto oceano, o inconsciente coletivo dá origem a uma minúscula ilha;",
   "à espera de serem integradas ao consciente.")],
 {'m':[],'s':[]},
 []),

# 4. A poção do amor: Tristão e Isolda
("A poção do amor: Tristão e Isolda", C("10.1"),
 "poção do amor, Tristão, Isolda, feitiço, romance",
 [("Brangien encontrou Tristão e Isolda, ainda sentados no mesmo lugar,",
   "os dois entregaram-se totalmente ao amor.")],
 {'m':[],'s':[]},
 []),

# 5. A poção e a reviravolta dos valores
("O efeito da poção: reviravolta dos valores", C("4.3"),
 "poção, cavaleiro, valores, conversão",
 [("Antes de tomar a poção, Tristão é apenas um cavaleiro",
   "vê-se disposto a trocar tudo, até mesmo a própria vida, por uma noite nos braços de Isolda.")],
 {'m':[],'s':[]},
 []),

# 6. Separar amor e romance
("Separar amor e romance para unir de verdade", C("1.2"),
 "análise, síntese, amor humano, diferenciação",
 [("O amor não sofre ao ser libertado do esquema de crenças do amor romântico.",
   "manifestadas em nossa capacidade para o amor, seja ele o amor humano ou o amor divino.")],
 {'m':[],'s':[]},
 []),

# 7. A projeção da anima
("A projeção da anima e a ilusão do romance", C("1.1"),
 "anima, animus, projeção, alma, ilusão",
 [("Quando uma mulher se apaixona, é o animus que ela vê projetado",
   "secretamente, duvidamos que eles o saibam.")],
 {'m':[],'s':[]},
 []),

# 8. Isolda a Bela é a anima
("Isolda a Bela: a anima que deve ser vivida por dentro", C("1.1"),
 "Isolda, anima, mundo interior, símbolo",
 [("Isolda a Bela é a anima. É o amor divino que Tristão procura nela;",
   "ele procura uma passagem para o mundo interior.")],
 {'m':[],'s':[]},
 []),

# 9. A rainha do mundo interior
("Isolda: a Rainha do Mundo Interior", C("9.4"),
 "rainha, anima, Rei Mark, mundo interior, casamento sagrado",
 [("O casamento de Isolda com o Rei Mark da Cornualha tem um significado profundo",
   "ser a rainha, ocupar o trono ao lado do Rei Mark, o rei interior.")],
 {'m':[],'s':[]},
 []),

# 10. O amor romântico como experiência religiosa
("O amor romântico como experiência religiosa", C("1.4"),
 "religião, transcendência, controle, alma",
 [("O único poder que resta na vida, capaz de destruir a ilusão de \"controle\"",
   "Ele vai se apaixonar.")],
 {'m':[],'s':[]},
 []),

# 11. Jung e a função religiosa da psique
("A função religiosa da psique", C("7.4"),
 "Jung, religião, psique, significado, alma",
 [("Jung nos leva de volta às raízes da religião. Ele descobriu que a estrutura psicológica de cada indivíduo inclui uma função \"religiosa\" independente.",
   "de virmos a nos conhecer totalmente.")],
 {'m':[],'s':[]},
 []),

# 12. Amor como arquétipo e deus
("O amor como arquétipo: Eros", C("1.2"),
 "Eros, arquétipo, amor, ego, ser",
 [("Quando eu digo que \"amo\", não sou eu quem ama;",
   "Acontece que o amor é, ele é aquilo que \"eu sou\", e não o que o ego gostaria que ele fosse.")],
 {'m':[],'s':[]},
 []),

# 13. Amor humano vs romântico: ver o outro
("Amor humano versus amor romântico", C("1.2"),
 "amor humano, amor romântico, pessoa, projeção",
 [("O amor humano vê a pessoa como indivíduo e constrói com ela um relacionamento individualizado,",
   "O romance nunca está satisfeito e feliz com o outro, tal qual é.")],
 {'m':[],'s':[]},
 []),

# 14. Amizade como base do amor
("Amizade: a base do amor humano", C("8.2"),
 "amizade, casamento, relacionamento, compromisso",
 [("No amor romântico há ausência de amizade.",
   "e substitui o drama por algo humano e real.")],
 {'m':[],'s':[]},
 []),

# 15. Lição do Oriente: hindus e o amor
("A lição do Oriente: amor sem romance", C("1.2"),
 "Oriente, Índia, hindus, casamento, projeção, estabilidade",
 [("No casamento tradicional hindu, o compromisso que o marido assume",
   "sem construir qualquer relacionamento verdadeiro ou qualquer compromisso com uma delas.")],
 {'m':[],'s':[]},
 []),

# 16. O que mais necessitamos é amar
("O que mais necessitamos não é ser amados, mas amar", C("4.3"),
 "amor, servir, amizade, compromisso",
 [("Podemos aprender que a essência do amor não é usar o outro para a nossa felicidade,",
   "poderemos descobrir para nossa surpresa - que o que mais necessitamos não é tanto sermos amados, mas sim amar.")],
 {'m':[],'s':[]},
 []),

# 17. Amor como aceitação
("O amor aceita e valoriza o outro tal como é", C("1.2"),
 "amor, aceitação, valorização, sombra, totalidade",
 [("O amor é o poder que dentro de nós aceita e valoriza o outro ser humano tal como ele é,",
   "Quando alguém realmente ama um ser humano - e não uma projeção - ele ama a sombra assim como ama todo o resto.")],
 {'m':[],'s':[]},
 []),
]
