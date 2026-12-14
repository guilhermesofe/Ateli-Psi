from taschen_base import *

IMG_CAO = ('1. Os dois cães do faraó, relevo do túmulo de Sarenput II, XII dinastia, Egipto [fora do acervo]; '
           '2. Cave Canem, mosaico da Casa do Fauno, Pompeia [fora do acervo]; '
           '3. Mulher segurando o cão, escultura pré-colombiana, Tlatilco, México [fora do acervo]; '
           '4. Recipiente em efígie de cão, Colima, México [fora do acervo]; '
           '5. Francis Bacon, Cão (1952) [fora do acervo]; '
           'no acervo: Francisco de Goya, O Cão (1820)')
IMG_GATO = ('1. Bastet com sistro e gatinhos aos pés, Egipto [fora do acervo]; '
            '2. Pablo Picasso, Gato Apanhando um Pássaro (1939) [fora do acervo]; '
            'no acervo: Paul Klee, Cat and Bird (1928)')
IMG_VACA = ('1. Vaca e vitelo em arenito com imagem dupla de Krishna Vaqueiro, Índia [fora do acervo]; 2. Vaca nos subúrbios actuais, com gato e vitelo que não conseguem beber do úbere [fora do acervo]; 3. Hator como vaca celestial, papiro, XIX dinastia, Egipto [fora do acervo]; '
            'no acervo: Franz Marc, World Cow (1913)')
IMG_TOURO = ('1. Selo com zebu, Mohenjo-Daro, Vale do Indo (2600–1900 a. C.) [fora do acervo]; '
             '3. Nandi, o touro de Shiva, escultura em pedra, Índia [fora do acervo]; '
             'no acervo: Franz Marc, White Bull (1911)')
IMG_CAVALO = ('1. Han Kan, Night-Shining White, cavalo do imperador, dinastia Tang, China [fora do acervo]; '
              'no acervo: Franz Marc, Blue Horse I (1911)')
IMG_CABRA = ('1. Francisco de Goya, O Sabat das Bruxas (1820–23); 2. Pã e uma Cabra [fora do acervo]; '
             '3. Bode, relevo, Reino de Khufu, Egipto [fora do acervo]; 4. Pablo Picasso, A Cabra (1950) [fora do acervo]; '
             'no acervo: Francisco de Goya, El Aquelarre (1820)')
IMG_BURRO = ('1. Carpaccio, Fuga para o Egipto (ca. 1515) [fora do acervo]; 2. Bill Traylor, Burro Castanho [fora do acervo]; no acervo: Giotto, A fuga para o Egito (1305)')
IMG_OVELHA = ('1. Jacopo Bassano, Ovelha e Cordeiro [fora do acervo]; 2. Divindade egípcia com cabeça de carneiro [fora do acervo]; no acervo: Paul Klee, The Lamb (1920)')
IMG_GALO = ('1. Mãe-galinha com pintos, pergaminho, China [fora do acervo]; 2. Galo de latão do Benim, século XVIII [fora do acervo]; no acervo: Mandalas · China, Zodiac figure: rooster')
IMG_PORCO = ('1. Crianças a dormir encostadas à barriga de porca, fotografia, China [fora do acervo]; 2. Marichi, deusa budista da alvorada, como porca com sete leitões sobre duplo lótus [fora do acervo]; 3. Deus-porco egípcio, terracota pré-dinástica [fora do acervo]; '
             'no acervo: Mandalas · China, Zodiac figure: pig (late 17th–early 18th century)')

L = [
 # CÃO
 T('CÃO', 'p. 296', 'O cão à porta da outra margem', 'poesia', C55,
   'Epígrafe huichol: o cão como guardião da passagem dos mortos, imagem forte para obras de catábase.',
   'cão, psicopompo, rio dos mortos, passagem, huichol, Xolotl; acervo: Francisco de Goya, O Cão (1820)',
   'Há água nesse lugar, por onde tem de passar a alma daquele que morreu. E há lá um cão, um cão pequeno e preto com uma mancha branca na garganta.',
   img=IMG_CAO),
 T('CÃO', 'p. 296', 'Entre a mente consciente e a selva da psique', 'explicação', C114,
   'O cão como guia entre mundos opostos: definição junguiana do animal-guia.',
   'cão, guia, vida e morte, consciente e inconsciente, animal-guia; acervo: Gustave Courbet, Autorretrato com um cachorro preto (1842)',
   'Ao fazê-lo, o cão assumiu um lugar central em inúmeras mitologias, como guia entre os mundos da vida e da morte, do conhecido e do desconhecido, do humano e do animal, e, simbolicamente, entre a mente consciente e a selva da psique inconsciente e da alma.',
   uso='base'),
 T('CÃO', 'p. 296', 'O cão negro da depressão', 'explicação', C24,
   'O lado sombrio do cão: o devorador infernal e o «cão negro» de Churchill.',
   'cão negro, depressão, Cérbero, cão de Corascino, alquimia, sombra; acervo: Francisco de Goya, O Cão (1820)',
   'Mordidos pela alquímica «cão de Corascino», podemos cair na boca da depressão, engolidos pelo cão devorador de um inferno pessoal, tornando-nos macabramente ferozes, mordazes, encurralados e famintos. Churchill referia-se às suas depressões recorrentes como o seu «cão negro».'),
 T('CÃO', 'p. 298', 'O guia que fareja o caminho nas profundezas', 'explicação', C55,
   'Anúbis e Xolotl: o cão que pesa o coração e conduz ao renascimento.',
   'cão, Anúbis, Xolotl, renascimento, psicopompo, pesagem do coração',
   'Ou então podemos implorar a Anúbis, o deus-cão egípcio, para pesar o nosso coração e assim avaliar a nossa capacidade para amar, como se lhe pedíssemos para sermos mais abertos à alma animal que nos acompanha, que pode estar a farejar o nosso caminho nas profundezas onde nos perdemos.'),
 # GATO
 T('GATO', 'p. 300', 'Como é e não é a adorada criatura', 'explicação', C16,
   'O gato como limiar e mistério: entra e sai como o nevoeiro, desconhecido mesmo quando familiar.',
   'gato, limiar, noite, lua, mistério, feminino velado; acervo: Franz Marc, The White Cat (1912); Gustave Courbet, Woman with a Cat (1864)',
   'Observaremos como atravessa de um modo familiar o limiar e a noite, olhando para fora das suas escuridões com olhos de lua cheia e sorrisos secretos.',
   img=IMG_GATO),
 T('GATO', 'p. 300', 'Selvas primordiais nas salas de estar', 'explicação', C114,
   'O gato traz o selvagem para dentro de casa: imagem rica para legendas.',
   'gato, selvagem, doméstico, tigre, instinto; acervo: Franz Marc, Cat behind a tree (1911)',
   'Nos seus limites incessantemente inventivos, as selvas primordiais brotam invisíveis nas salas de estar, os ribeiros das florestas inundam uma tigela de água, afloramentos rochosos elevam-se dos peitoris.'),
 T('GATO', 'p. 302', 'O gato interior que conduz à lareira', 'explicação', C114,
   'O gato interior como guia para o Lar Original e para as energias criativas.',
   'gato, musa, criatividade, lar, instinto, tapetum lucidum',
   'Mas a pessoa que tem a sorte de ser chamada pelo gato interior, que vagueia na sua psique, pode descobrir que esse gato tem a capacidade de a conduzir à lareira central do seu Lar Original.',
   uso='base'),
 T('GATO', 'p. 302', 'Caçar nas paisagens escuras da psique', 'explicação', C24,
   'O olho felino que concentra a luz: imagem da visão no escuro do inconsciente.',
   'gato, olho, noite, sombra, luz, visão; acervo: Paul Klee, Cat and Bird (1928)',
   'Olhando através do «tapete luminoso» (tapetum lucidum) que forra a retina dos olhos felinos e concentra todos os raios isolados de luz disponível, podemos aprender a caçar nas paisagens mais escuras da psique que as partes ocultas de nós próprios, trazendo-as, sem qualquer desculpa, para a vigília do dia.'),
 # VACA
 T('VACA', 'p. 304', 'A brandura da solicitude materna', 'explicação', C91,
   'A vaca que aconchega o vitelo: imagem nutriz por excelência.',
   'vaca, vitelo, leite, mãe, nutrição, Índia, ghee; acervo: Vincent van Gogh, Lying Cow (1883)',
   'Levemente desgastada pelos elementos e talvez pelo toque dos devotos, uma vaca aconchega com eterna ternura o vitelo recém-nascido em posição para beber o seu leite quente [...]. Todo o ser da vaca irradia a brandura da solicitude materna.',
   img=IMG_VACA),
 T('VACA', 'p. 304', 'A deusa-mãe que cria toda a vida', 'mito', C94,
   'Hator e Audumbla: a vaca primordial que lambe os deuses do gelo e alimenta o mundo.',
   'vaca, Hator, Audumbla, Via Láctea, deusa-mãe, cosmogonia; acervo: Franz Marc, World Cow (1913)',
   'Não admira que a vaca tenha sido venerada como a deusa-mãe que cuida, alimenta e cria toda a vida. Ela estava lá «antes do início do mundo».'),
 T('VACA', 'p. 304', 'Hator dobra-se sobre a terra', 'mito', C71,
   'A vaca celeste com o estômago cheio de estrelas: imagem cósmica.',
   'vaca celeste, Hator, Nut, Ísis, estrelas, sol, vitelo dourado',
   'Como vaca celestial, Hator dobra-se protectoramente sobre a terra, com o estômago cheio de estrelas.'),
 T('VACA', 'p. 306', 'A vereda da vaca', 'explicação', C93,
   'Fecho do verbete: a Via Láctea como caminho de identidade amorosa com toda a vida.',
   'vaca, Via Láctea, Maya, leite, identidade, Krishna, Gandhi; acervo: Franz Marc, Yellow Cow (1911)',
   'A partir desta visão cósmica podemos evocar a cena simples e terra-a-terra por onde começámos, com a vaca esculpida e o seu vitelo; e agora reconhecemos Maya incitando a sua prole (afinal de contas, nós próprios), ao longo da «vereda da vaca» – um nome antigo para a Via Láctea – para beber o seu leite, de amorosa identidade com toda a vida.'),
 # TOURO
 T('TOURO', 'p. 308', 'Quase encantado por uma energia reprimida', 'explicação', C114,
   'O zebu do selo do Indo: força inerente, animalidade e poder fecundador.',
   'touro, zebu, selo, fertilidade, força, Indo; acervo: Franz Marc, Lying bull (1913)',
   'Embora esteja imóvel, parece, segundo as palavras de Stella Kramrisch, «quase encantado por uma energia reprimida».',
   img=IMG_TOURO),
 T('TOURO', 'p. 308', 'Um urro profundo e cornos imponentes', 'explicação', C94,
   'O touro ligado ao trovão, ao sol e à lua: o tremendo poder da natureza.',
   'touro, trovão, relâmpago, sol, lua crescente, Shiva, Ganges, Ápis; acervo: Ticiano, The Rape of Europa (1560)',
   'O seu urro profundo e cornos imponentes evocavam as divindades do trovão e do relâmpago. O corpo maciço do touro parecia tão sólido como a terra.'),
 T('TOURO', 'p. 310', 'A criança com cornos', 'mito', C101,
   'Dioniso-touro e Zagreus: o touro como zoë, a força absoluta de vida.',
   'touro, Dioniso, Zagreus, Titãs, zoë, prana, renascimento; acervo: Francisco de Zurbarán, Hercules and the Cretan Bull (1634)',
   'Dioniso, o deus do vinho e da sexualidade exuberante, era chamado «a criança com cornos», «a divindade com cornos», o da «cabeça de touro» e «nascido do touro».'),
 T('TOURO', 'p. 310', 'Surpreendentemente brando', 'explicação', C114,
   'Leitura psicológica: a relação com a natureza instintiva e o touro amansado.',
   'touro, instinto, tourada, Taurus, amansar, self; acervo: Édouard Manet, Corrida: a morte do touro (1865)',
   'Psicologicamente, é a história do nosso relacionamento com a natureza instintiva, em que os humanos são confrontados com a energia animal do touro em investida, como totalmente «outra». [...] Quando apropriadamente amansado, o touro enraivecido pode demonstrar-se surpreendentemente brando.',
   uso='base'),
 # CAVALO
 T('CAVALO', 'p. 312', 'Como se quisesse fugir da própria pele', 'explicação', C114,
   'O cavalo como beleza selvagem e liberdade: legenda vigorosa.',
   'cavalo, liberdade, vento, galope, selvagem; acervo: Franz Marc, Blue Horse I (1911); Théodore Géricault, Riderless Horse Race (1817)',
   'Voa pela paisagem com o estrondo dos seus cascos como se quisesse fugir da própria pele por amor à liberdade.',
   img=IMG_CAVALO),
 T('CAVALO', 'p. 314', 'A transcendência do homem', 'mito', C103,
   'Posídon e Atena, Sleipnir e Kalki: o cavalo que ascende, alado, e conduz o sol.',
   'cavalo, Posídon, Atena, Pégaso, Sleipnir, Kalki, Apocalipse; acervo: William Blake, Death on a Pale Horse (1800)',
   'O cavalo é a transcendência do homem. Posídon, deus do mar e da terra que estremece, deu o cavalo à humanidade, mas Atena, na sua sapiência, deu-nos a rédea.'),
 T('CAVALO', 'p. 314', 'O cavaleiro em busca de algo', 'explicação', C43,
   'O cavaleiro medieval e o cavalo mágico dos contos: rendição ao instinto como guia.',
   'cavaleiro, demanda, contos de fadas, Falada, Grimm, Epona, Deméter; acervo: Gustave Moreau, Horse Rider (1870)',
   'O cavaleiro medieval em busca de algo é uma imagem arquetípica da mais elevada sintonia ao longo de um caminho perigoso em direcção à verdade interior e espiritual.',
   uso='base'),
 T('CAVALO', 'p. 314', 'Pesadelos com cavalos', 'explicação', C24,
   'O cavalo descontrolado e a etimologia de Nightmare: a sombra do instinto.',
   'cavalo, pesadelo, Faetonte, mara, bruxa-a-cavalo, Hel; acervo: Henry Füssli, The Night-Hag Visiting Lapland Witches (1796); Eugène Delacroix, Horse Frightened by Lightning (1824)',
   'Existem pesadelos com cavalos com poder frenético e louco, cavalos fora do controlo, cavalos a fugir connosco, a soltar-se, a pisar tudo, a destruir.'),
 # BURRO
 T('BURRO', 'p. 316', 'A firmeza do burro é lendária', 'explicação', C44,
   'O burro da fuga para o Egipto, que leva mãe e filho à segurança.',
   'burro, fuga para o Egipto, Carpaccio, Maria, José, humildade; acervo: Giotto, A fuga para o Egito (1305); Pieter Bruegel, Fuga para o Egito (1563)',
   'A contrastar com as figuras humanas da representação de Carpaccio da fuga para o Egipto [...] está o pequeno burro cinzento do qual todos dependem, transportando mãe e filho até à segurança. A firmeza do burro é lendária.',
   img=IMG_BURRO),
 T('BURRO', 'p. 316', 'Sob a pele do burro', 'mito', C55,
   'Contos de redenção: aceitar a sombra indecorosa e recuperar o esplendor.',
   'burro, asno, «Pele de Burro», Apuleio, sombra, redenção, unicórnio',
   'Ambos são redimidos através da graça e diligência resistentes ao estar «sob a pele do burro»; uma vez que aceitam a sombra indecorosa das suas naturezas, o seu real esplendor é finalmente restaurado.',
   uso='base'),
 T('BURRO', 'p. 316', 'O asno que viu o anjo', 'mito', C72,
   'Balaão e a jumenta: o instinto humilde vê a presença divina invisível ao arrogante.',
   'burro, Balaão, anjo, instinto, humildade, Números; acervo: Rembrandt, Balaão e a Jumenta (1626)',
   'O burro é um velho veículo de tal transcendência: na famosa lenda bíblica do livro dos Números, Balaam chicoteia o seu asno por ter parado abruptamente, mas o asno tinha parado por o seu instinto firme e inerente humildade lhe terem permitido ver um anjo a bloquear o seu caminho, presença divina invisível ao seu arrogante passageiro humano.'),
 # CABRA/BODE
 T('CABRA/BODE', 'p. 318', 'O bode levará as iniquidades', 'poesia', C41,
   'Epígrafe do Levítico: o bode expiatório enviado ao deserto.',
   'bode expiatório, Levítico, deserto, culpa, sombra',
   'O bode levará sobre si todas as iniquidades deles, para uma região solitária e será abandonado nesse deserto.',
   img=IMG_CABRA),
 T('CABRA/BODE', 'p. 318', 'O bode-expiatório psicológico', 'explicação', C23,
   'A projecção da sombra no bode e o custo psíquico do bode expiatório.',
   'bode, diabo, sombra, projecção, individuação, Afrodite; acervo: Francisco de Goya, El Aquelarre (1820); Francisco de Goya, O Sabá das Bruxas (1798)',
   'O bode-expiatório psicológico derrota o crescimento psicológico criativo, pois a difícil compreensão consciente das sombras interiores fertilizam a individuação e a capacidade para amar, sabedoria reflectida na imagem mítica da cabra enquanto montada preferida da deusa Afrodite.',
   uso='base'),
 T('CABRA/BODE', 'p. 320', 'Pã, o lascivo «bode velho»', 'mito', C104,
   'O bode como inspiração de Pã: paixões e pânico no deserto da mente.',
   'bode, Pã, Arcádia, pânico, sátiros, Dioniso, tragédia; acervo: Mandalas · China, Zodiac figure: goat (late 17th–early 18th century)',
   'O selvagem, robusto e independente bode, foi a inspiração para a figura grega Pã, o lascivo «bode velho», deus dos pastos de Arcádia que impele às paixões mundanas indomadas e agita a insaciabilidade e pânico no deserto da mente.'),
 T('CABRA/BODE', 'p. 320', 'As mais elevadas alturas', 'explicação', C114,
   'Ovelha e cabra em contraste: a cabra da imaginação segue o seu próprio caminho.',
   'cabra, ovelha, imaginação, independência, alturas',
   'A boa ovelha permanece com o rebanho, pastando pacificamente pelos vales seguindo as outras, enquanto a poderosa, irascível, selvagem e esforçada cabra da nossa imaginação agita problemas e segue o seu próprio caminho frequentemente desavergonhado, ao mesmo tempo que atinge as mais elevadas alturas.'),
 # OVELHA
 T('OVELHA', 'p. 322', 'A pequena criatura que mama de joelhos', 'explicação', C102,
   'O cordeiro como símbolo de inocência e da simplicidade da infância.',
   'cordeiro, ovelha, inocência, infância, Primavera; acervo: Paul Klee, The Lamb (1920); William Blake, Our Lady with the Infant Jesus riding on a Lamb (1800)',
   'Não há símbolo mais duradouro de inocência do que o cordeiro, a pequena criatura que mama de joelhos, que se esconde timidamente por trás da mãe e segue maravilhada a música suave do balido e dos chocalhos.',
   img=IMG_OVELHA),
 T('OVELHA', 'p. 322', 'O Cordeiro de Deus', 'explicação', C53,
   'O cordeiro imaculado oferecido: inocência sacrificada à adaptação.',
   'cordeiro, Cordeiro de Deus, sacrifício, inocência; acervo: Jan van Eyck, Adoration of the Lamb from the Ghent Altarpiece (1432)',
   'Da mesma forma que desde tempos imemoriais o cordeiro imaculado é oferecido, também a nossa ingenuidade é sacrificada ao serviço da adaptação e da independência.',
   uso='base'),
 T('OVELHA', 'p. 322', 'O velo dourado', 'mito', C93,
   'O carneiro mítico e o velo de ouro: o tesouro da consciência solar.',
   'carneiro, velo de ouro, Jasão, Hermes, Khnum, Amun-Ré; acervo: Caravaggio, Young Saint John the Baptist with ram (1602)',
   'O carneiro mítico está coberto por um velo dourado que brilha como o sol, evocando o tesouro da consciência solar «difícil de obter» e prezada nas buscas heróicas iniciáticas.'),
 T('OVELHA', 'p. 322', 'Pedaços de lã presos nas roseiras', 'mito', C16,
   'Psique e as ovelhas douradas: recolher do self, sob a lua, os pedaços dourados.',
   'ovelha, Cupido e Psique, lã dourada, lua, self, Bom Pastor; acervo: Franz Marc, Young Boy with a Lamb; The Good Shepherd (1911)',
   'No mito romano de Cupido e Psique, um rebanho de ovelhas douradas num bosque sagrado é tão feroz durante o dia que ninguém se pode aproximar, mas que na calma nocturna, sob as emanações suaves da lua, se podem apanhar em segurança pedaços de lã presos nas roseiras, tal como retiramos dos matagais da mente os pedaços dourados do self (indirectamente) sob o esplendor lunar da imaginação.'),
 # PORCO
 T('PORCO', 'p. 324', 'A massa robusta e maternal de uma porca', 'explicação', C94,
   'A porca associada à Grande Mãe: fertilidade e imortalidade.',
   'porco, porca, Grande Mãe, fertilidade, útero; acervo: Mandalas · China, Zodiac figure: pig (late 17th–early 18th century)',
   'Aninhados contra a massa robusta e maternal de uma porca, um grupo de crianças chinesas encontra reconfortante repouso. Desde os tempos primordiais este animal «uterino» tem sido associado, com alguma ambivalência, à deusa Grande Mãe, em todo o mundo.',
   img=IMG_PORCO),
 T('PORCO', 'p. 324', 'Nut engole os seus leitões', 'mito', C71,
   'A porca celeste e os leitões-estrelas; Hainuwele e os Mistérios Eleusinos.',
   'porca, Nut, estrelas, Hainuwele, Deméter, Perséfone, Elêusis',
   'A Grande Deusa egípcia do céu, Nut, era muitas vezes representada como uma porca que engolia os seus leitões, as estrelas, todas as manhãs e que os dava à luz de novo todas as noites (Jackson, 17).'),
 T('PORCO', 'p. 324', 'O símbolo do pecado mortal', 'explicação', C23,
   'Com o patriarcado, o porco feminino e fecundo torna-se receptáculo de demónios.',
   'porco, gula, concupiscência, pecado, patriarcado, Orwell',
   'O porco tornou-se o símbolo do pecado mortal da concupiscência.'),
 # GALINHA/GALO
 T('GALINHA/GALO', 'p. 328', 'O chocar do ovo alquímico', 'explicação', C91,
   'A galinha que choca: imagem alquímica da meditação e da protecção materna.',
   'galinha, ovo, chocar, alquimia, maternidade, pintos, Jesus',
   'As galinhas a chocar os ovos inspiraram a imagem alquímica do «chocar» do ovo enquanto germe mítico ou centro que é chocado para a existência através do calor do inconsciente e a meditação do adepto.',
   img=IMG_GALO),
 T('GALINHA/GALO', 'p. 328', 'O canto que desperta as coisas', 'explicação', C71,
   'O galo como símbolo solar, de iluminação e ressurreição.',
   'galo, sol, aurora, Apolo, Mercúrio, Amaterasu, ressurreição, Hamlet; acervo: Mandalas · China, Zodiac figure: rooster (late 17th–early 18th century)',
   'O canto anunciador do galo que desperta as coisas para a vida e para o conhecimento, a fogosa crista do galo reminiscente dos raios brilhantes e o poder fecundante do galo tornaram-no um símbolo do sol revitalizante e da iluminação.'),
 T('GALINHA/GALO', 'p. 328', 'O galo branco que é anjo', 'mito', C55,
   'O galo cósmico de Maomé e o Galo de Ouro de Yggdrasil, que vigia o universo.',
   'galo, Maomé, anjo, Alá, Yggdrasil, Galo de Ouro, mitologia nórdica',
   'O galo cósmico da mitologia nórdica, o Galo de Ouro, observa o universo a partir dos ramos mais elevados da árvore do mundo Yggdrasil e relata aos deuses o que viu.'),
]

BLOCO = (13, 'Animais Domésticos: CÃO a GALINHA/GALO', '296–329', L)
