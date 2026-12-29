import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# En la caverna de Platón
("A caverna platônica e o código visual da fotografia",
 C("7.4"),"Fotografias como gramática e ética da visão",
 [("La humanidad persiste irredimiblemente en la caverna platónica","podemos contener el mundo entero en la cabeza, como una antología de imágenes.")],
 {},[]),

("Fotografar é apropriar-se do fotografado",
 C("8.1"),"A câmera como instrumento de poder e conhecimento",
 [("Fotografiar es apropiarse de lo fotografiado. Significa establecer con e! mundo una relación determinada que parece conocimiento, y por lo tanto poder.","que las imágenes fotográficas, lascualessuministran hoy la mayoría de los conocimientos que la gente exhibe sobre la apariencia del pasado y el alcance del presente.")],
 {},[]),

("A fotografia como prova e vigilância",
 C("8.1"),"A câmera como instrumento de controle social",
 [("Las fotografías procuran pruebas.","existió algo semejante a lo que está en la imagen.")],
 {},[]),

("Todo uso da câmera implica agressão",
 C("2.5"),"Fotografar como ato de agressão e violação",
 [("Todo uso de la cámara implica una agresión.","emplearon la cámara como medio de obtención de imágenes pictóri")],
 {},
 [("de imágenes pictóri","de imágenes pictóricas.")]),

("Fotografar como não-intervenção",
 C("4.2"),"O fotógrafo que não intervém",
 [("Fotografiar es esencialmente un acto de no intervención.","la persona que registra no puede intervenir.")],
 {},[]),

("Fotografar pessoas é violá-las",
 C("2.5"),"A câmera como sublimação da arma",
 [("hay algo depredador en la acción de hacer una foto. Fotografiar personas es violarlas","un asesinato blando, digno de una época triste, atemorizada.")],
 {},
 [("hay algo depredador","Hay algo depredador")]),

("A fotografia como arte elegíaco",
 C("6.2"),"Nostalgia e memento mori fotográfico",
 [("Ésta es una época nostálgica, y las fotografías promueven la nostalgia activamente.","rodas las fotografías atestiguan la despiadada disolución del tiempo.")],
 {},[]),

("A fotografia como pseudopresença e signo de ausência",
 C("1.3"),"O desejo e a ensoñación fotográfica",
 [("Una fotografía es a la vez una pseudopresencia y un signo de ausencia.","incitan a la ensoñación.")],
 {},[]),

("Fotografias e consciência moral",
 C("7.3"),"A imagem que desperta a consciência",
 [("Las fotografías no pueden crear una posición moral, pero sí consolidarla","contribuir a la construcción de una en cierne.")],
 {},[]),

("A familiaridade com o atroz",
 C("2.4"),"A dessensibilização pela imagem",
 [("El vasto catálogo fotográfico de la miseria y la injusticia en el mundo entero","haciéndolo familiar, remoto (<<es sólo una fotografla»), inevitable.")],
 {},[]),

("A sabedoria da superfície fotográfica",
 C("7.4"),"A fotografia como convite à dedução e fantasia",
 [("ver algo en forma de fotografía es estar ante un objeto de potencial fascinación.","son inagotables invitaciones a la deducción, la especulación y la fantasía.")],
 {},
 [("ver algo en forma","Ver algo en forma")]),

("O limite do conhecimento fotográfico",
 C("7.4"),"O conhecimento ético que a câmera não pode dar",
 [("El límite del conocimiento fotográfico del mundo reside en que","una suerte de s")],
 {},
 [("una suerte de s","una suerte de sentimentalismo, cínico o humanista.")]),

# Objetos melancólicos
("A fotografia como usurpação surrealista",
 C("10.1"),"Surrealismo e fotografia",
 [("La fotografía tiene la deslucida reputación de ser la más realista","una usurpación surrealista de la sensibilidad moderna, mientras que la mayor parte de los candidatos con linaje ha abandonado la ")],
 {},
 [("ha abandonado la ","ha abandonado la contienda.")]),

# El heroísmo de la visión
("Ninguém descobriu a fealdade pela fotografia",
 C("1.1"),"A descoberta da beleza fotográfica",
 [("Nadie jamás descubrió la fealdad por medio de las fotografías. Pero muchos, por medio de las fotografías, han descubierto la belleza.","lo que mueve a la gente a hacer fotografías es el hallazgo de algo bello.")],
 {},[]),

# El mundo de la imagen
("A realidade interpretada através das imagens",
 C("7.4"),"Platão e a dependência das imagens",
 [("Siempre se ha interpretado la realidad a través de las relaciones que ofrecen las imágenes","la retirada de los antiguos esp")],
 {},
 [("la retirada de los antiguos esp","la retirada de los antiguos espejismos no ocasionó la desaparición de las imágenes.")]),

("As imagens como substitutas da experiência",
 C("2.1"),"Imagens indispensáveis para economia e política",
 [("cuando las imágenes ejercen poderes extraordinarios en la determinación de lo que exigimos a la realidad","la búsqueda de la felicidad priva")],
 {},
 [("la búsqueda de la felicidad priva","la búsqueda de la felicidad privada.")]),
]
