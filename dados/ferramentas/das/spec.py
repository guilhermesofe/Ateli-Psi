# Trechos de "O homem à descoberta da sua alma" (C.G. Jung, Livraria Tavares Martins, Porto, 1975, 2ª ed., trad. Camilo Alves Pais).
# (título, classe, âncora, partes, ligações {m: mitos, s: símbolos}, trocas). Parte = ('começo','fim') do texto corrido da fonte; o capítulo sai da posição.
# Trocas = [(como está, como fica)]: só entre colchetes (maiúscula nova, referente ou erro evidente da edição).
# Fora: homossexualidade, política, juízos gerais sobre a mulher e o homem, "primitivos", resumos em 3ª pessoa.
# Nota: português europeu (tradução de Camilo Alves Pais, 1975). Manter tal qual.
import os
C=lambda n:next(l.strip() for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','classes-arvore-mestre.txt'),encoding='utf-8') if l.startswith(n+'. '))
T=[
# ══════════════════════════════════════════════════
# Cap. I — O problema fundamental da psicologia contemporânea
# ══════════════════════════════════════════════════
('Uma psicologia sem alma',C('1.1'),'O materialismo científico reduziu a alma a epifenómeno da matéria, mas a matéria é-nos tão desconhecida como o espírito.',[('Sob a influência do materialismo científico, tudo quanto','ao materialismo.')],{},[('Sob a influência','[S]ob a influência')]),

('A alma como força vital',C('1.1'),'Os nomes que a humanidade deu à alma revelam-na como força movente, sopro, fogo — nunca como coisa passiva.',[('Os nomes que o homem dá às suas experiências são','uma força vital.')],{},[]),

('A alma e a sombra',C('6.2'),'Para o homem antigo, a sombra era a própria alma: calcá-la era ofensa mortal, e ao meio-dia a vida estava em perigo.',[('A alma é também frequentemente confundida','chamaram sombra à alma dos mortos.')],{'s':['sombra']},[]),

('A alma como presença objectiva',C('1.1'),'A experiência original mostra a alma como qualquer coisa de objectivo — não o subjectivo e arbitrário que nós vemos, mas um brotar espontâneo.',[('O psíquico aparece aí como uma fonte','a sua razão de ser.')],{},[('O psíquico aparece aí','[O] psíquico [na experiência dos povos antigos] aparece aí')]),

('Senhores em nossa própria casa',C('2.1'),'Gostamos de nos gabar de que somos senhores em casa, mas dependemos, em proporções angustiosas, de um psiquismo que não controlamos.',[('A nossa memória realiza as variações mais loucas, sem aí','dos seus repentes e das suas falhas ocasionais.')],{},[]),

('Se o inconsciente pudesse ser personificado',C('1.1'),'Ele seria um ser colectivo, vivendo à margem da juventude e da velhice, da morte e do nascimento, com a experiência de um ou dois milhões de anos.',[('Se o inconsciente pudesse ser personificado, revestiria as','do apogeu e da decadência.')],{},[]),

('Consciência é rebento tardio da alma',C('1.1'),'O inconsciente preexiste sempre; a consciência é um rebento tardio da alma inconsciente. Explicar o inconsciente pelo consciente é explicar os antepassados pelos epígonos.',[('Todavia, o inconsciente preexiste','é, sem dúvida, mais exacto.')],{},[('Todavia, o inconsciente preexiste','[O] inconsciente preexiste')]),

('A psique é a entidade real no supremo grau',C('1.1'),'Tudo aquilo de que adquirimos conhecimento é feito de materiais psíquicos. A psique é a entidade real no supremo grau, visto ser a única imediata.',[('Achamo-nos de tal modo envolvidos nas nossas imagens','apojar-se.')],{},[]),

('A alma poderia ser um ponto e ter a imensidade de um mundo',C('1.1'),'A alma existe à margem do espaço; é incorporal. Os corpos morrem, mas como se aniquilaria o invisível e inextensivo?',[('A alma poderia ser ao mesmo tempo um ponto matemático','dos instintos.')],{},[]),

('Se eu soubesse o sentido da minha existência',C('3.3'),'Jung ouve dos seus doentes: "Se eu soubesse o sentido e a finalidade da minha existência, pouco teria que me incomodar com perturbações nervosas."',[('Quantas vezes tenho ouvido um doente exclamar','a um insucesso.')],{},[]),

('A alma impenetrável',C('1.1'),'A investigação psicológica não conseguiu tirar do rosto da alma os seus múltiplos véus, porque ela está longe, inabordável e obscura como todos os segredos profundos da vida.',[('À investigação psicológica não conseguiu tirar do rosto','desse impenetrável enigma.')],{},[]),

# ══════════════════════════════════════════════════
# Cap. II — A psicologia e os tempos presentes
# ══════════════════════════════════════════════════
('Cada um crê que a sua psicologia é a de todos',C('2.1'),'A psicologia é sempre, para o primeiro que chega, a sua psicologia, que só ele conhece — e ao mesmo tempo «psicologia simplesmente».',[('A psicologia é sempre, para o primeiro que chega, a','sempre que se descobre que outra pessoa é realmente outra.')],{},[]),

('O inconsciente colectivo como um mar',C('1.1'),'A igualdade colectiva perpetua-se no inconsciente colectivo, comparável a um mar sobre o qual a consciência do eu vogaria como um barco.',[('apesar de toda a nossa consciência individual,','a consciência do eu vogarta como um barco.')],{},[('apesar de toda a nossa consciência individual,','[A]pesar de toda a nossa consciência individual,')]),

('A consciência rodeada pelos abismos',C('2.1'),'A consciência individual anda rodeada pelos abismos do inconsciente. Basta um poderoso afecto para perturbar o estado de equilíbrio.',[('A consciência individual anda rodeada pelos abismos do','fenómenos de dissociação.')],{},[]),

('A conquista da consciência',C('1.3'),'A conquista da consciência foi o fruto mais precioso da Árvore da Vida, a arma que deu ao homem vitória sobre a Terra.',[('Contudo, a conquista da consciência foi o fruto mais','uma vitória ainda maior sobre si mesmo.')],{'s':['arvore']},[]),

('O sonho, porta estreita da alma',C('7.4'),'O sonho é uma porta estreita, dissimulada no que a alma tem de mais obscuro e de mais íntimo, aberta sobre a noite original cósmica.',[('O sonho é uma porta','nele, no seio da natureza indiferenciada e impersonalizada.')],{'s':['porta']},[]),

('Meditar os sonhos é fazer um retorno sobre si mesmo',C('7.4'),'No sonho, a consciência detém-se diante dos dados objectivos como diante de uma mensagem proveniente da alma inconsciente e única da humanidade.',[('Meditar os sonhos, é fazer um retorno sobre s1 mesmo.','seguindo os trâmites da nossa consciência.')],{},[]),

('A história é feita de vida psíquica',C('1.3'),'As guerras, as dinastias, as religiões são sintomas superficiais de uma atitude secreta do indivíduo. Os grandes acontecimentos são, no fundo, de uma insignificância profunda.',[('Às guerras, as dinastias, as convulsões sociais, as conquistas','fontes escondidas e individuais.')],{},[]),

('O nosso tempo somos nós',C('1.3'),'Somos, no que a nossa vida tem de mais privado e de mais subjectivo, não somente as vítimas, mas também os obreiros do nosso tempo.',[('Somos, no que a nossa vida','o erro que o levou 20 beco sem saída ».')],{},[('Somos, no que a nossa vida','[S]omos, no que a nossa vida')]),

('Sonhamos com nós mesmos',C('7.4'),'As pessoas que aparecem no sonho não são os outros: são o outro em nós, de quem dizemos com satisfação "dou-te graças por me não teres feito como ele".',[('O «outro», com quem sonhamos, não é nem o nosso','mergulham na terra as suas fortes raízes.')],{},[]),

# ══════════════════════════════════════════════════
# Cap. III — Introdução à psicologia analítica: Psicologia geral
# ══════════════════════════════════════════════════
('A consciência é intermitente',C('1.1'),'A consciência é intermitente, interrupta. O inconsciente é um estado constante, duradouro, que se perpetua, semelhante a si mesmo.',[('A consciência não é contínua.','a sensação que disso temos é apenas fruto da lembrança.'),('O inconsciente, pelo contrário, é um estado constante,','semelhante a si mesmo.')],{},[]),

('Somos eternamente inacabados',C('1.1'),'A nossa futura personalidade existe já, mas escondida na sombra. O eu é como uma fenda móvel que se desloca progressivamente sobre um filme.',[('Somos eternamente inacabados, crescemos e mudamos.','mas ignoramos o que seremos.')],{'s':['sombra']},[]),

('As quatro funções de orientação',C('7.4'),'Sensação, pensamento, sentimento e intuição são as quatro funções de orientação, que nos dizem se uma coisa existe, o que é, donde vem e o que representa para nós.',[('Por estas quatro funções de orientação que nos dizem','somos orientados no nosso espaço psíquico.')],{},[]),

('A consciência como camada superficial',C('1.1'),'A consciência é uma espécie de epiderme flutuante sobre o inconsciente que se estende como um vasto oceano. Kant designou por inconsciente o domínio das representações obscuras.',[('A consciência é por natureza uma espécie de camada','um reduzido número de representações.')],{},[]),

('Os afectos vêm-nos do interior',C('2.1'),'Os afectos não são uma função voluntária, mas acontecimentos internos. Quando nos encolerizamos, não é já o eu que é senhor da praça, mas uma outra pessoa.',[('Os afectos vêm-nos igualmente do interior.','um carácter completamente diferente daquele que, ordinariamente, lhes conhecemos.')],{},[]),

# ══════════════════════════════════════════════════
# Cap. IV — Os complexos
# ══════════════════════════════════════════════════
('A palavra indutora e os diques da vida interior',C('2.1'),'Quando uma palavra toca e atravessa os diques protectores da vida interior, determina uma perturbação e desencadeia um automatismo que subjuga o sujeito.',[('Quando uma palavra indutora só interessa à superfície da consciência,','as instruções dadas *.')],{},[]),

# ══════════════════════════════════════════════════
# Cap. V — Considerações gerais sobre a teoria dos complexos
# ══════════════════════════════════════════════════
('Não há processos psíquicos isolados',C('1.1'),'Não há processos psíquicos isolados, como não existem processos vitais isolados. Não se descobriu ainda o meio de os isolar experimentalmente.',[('Não há processos psíquicos isolados, como não existem processos vitais isolados.','o meio de os isolar experimentalmente.')],{},[]),

('O complexo e o Numinoso',C('2.1'),'A liberdade do eu cessa nas proximidades da esfera dos complexos, que são potências psíquicas cuja natureza última nos é ainda desconhecida.',[('A liberdade do eu cessa nas proximidades da esfera dos complexos,','atacar a intangibilidade dos seus complexos.')],{},[]),

# ══════════════════════════════════════════════════
# Cap. VI — A psicologia do sonho
# ══════════════════════════════════════════════════
('O sonho é uma criação psíquica',C('7.4'),'O sonho é uma criação psíquica que se situa à margem do desenvolvimento contínuo dos factos conscientes. É um incidente exterior, resíduo de uma curiosa actividade psíquica exercida durante o sono.',[('O sonho é uma criação psíquica que, em contraste com','exercida durante o sono.')],{},[('acontecimentos " da vida','acontecimentos da vida')]),

('O inconsciente como contrapeso',C('2.1'),'O inconsciente é aquilo que, de um momento para o outro, não é consciente. O sonho acrescenta tudo o que seria essencial a uma atitude radicalmente diferente: um contrapeso indispensável.',[('O inconsciente é aquilo que, de um momento para o outro,','toda a actividade ordenada.')],{},[]),

('O corpo conserva os traços filogenéticos',C('1.1'),'O nosso corpo conserva os traços do seu desenvolvimento filogenético; o mesmo se dá com o espírito humano. Nos sonhos arcaicos vemos vestígios dessa herança.',[('O nosso corpo conserva os traços do seu desenvolvimento filogenético ;','vestígios arcaicos.')],{},[]),

('O sonho num vocabulário simbólico',C('7.4'),'O sonho, num vocabulário simbólico, por meio de representações figuradas e sensoriais, comunica-nos ideias, juízos, concepções, directrizes e tendências que se encontravam no estado de inconsciência.',[('O sonho, portanto, num vocabulário simbólico,','se encontravam no estado de inconsciência.')],{},[]),

# ══════════════════════════════════════════════════
# Cap. VII — A utilização prática da análise onírica
# ══════════════════════════════════════════════════
('A imagem manifesta do sonho é o próprio sonho',C('7.4'),'A imagem manifesta do sonho é o próprio sonho, cujo sentido contém inteiramente. O que Freud chama «fachada do sonho» é a projecção da nossa incompreensão.',[('a imagem manifesta do sonho é o próprio sonho,','a projecção da nossa incompreensão.')],{},[]),

('O inconsciente não é nenhum monstro demoníaco',C('2.1'),'O inconsciente não é nenhum monstro demoníaco. É um organismo natural. Quanto mais nos recalcarmos, maiores se tornam os perigos. A dissociação atenua-se à medida que a assimilação progride.',[('O inconsciente não é nenhum monstro demoníaco. É um organismo natural,','a ssimilação progride.')],{},[]),

('Todo o sonho é um órgão de informação',C('7.4'),'Todo o sonho é um órgão de informação e de «contrôle» e por tal facto o mais eficaz auxiliar na edificação da personalidade.',[('todo o sonho é um órgão de informa','na edificação da personalidade.')],{},[]),

# ══════════════════════════════════════════════════
# Cap. VIII — Introdução à psicologia analítica: Os sonhos
# ══════════════════════════════════════════════════
('O sonho é realmente um sonho',C('7.4'),'Como o diz a Cabala, o sonho é realmente um sonho. Traz em si o seu significado. Não é uma fachada, mas uma construção acabada.',[('Como o diz a Cabala, o sonho é realmente um sonho,','uma construção acabada *.')],{},[]),

('Em todos nós há qualquer coisa dum assassino',C('2.3'),'Em todos nós, em determinada percentagem, há qualquer coisa dum assassino. Não devemos orgulhar-nos das nossas virtudes, sempre acompanhadas pela sombra.',[('Em todos nós, em determinada percentagem','portadores do mal, que é uma das características absolutas do humano.')],{'s':['sombra']},[]),

('Há tão pouco mérito em se ser bom',C('2.1'),'Há tão pouco mérito em se ser bom, como pouco vício ou pecado em ser mau: nada mais fazemos do que desempenhar os papéis que nos foram atribuídos.',[('há tão pouco mérito em se ser bom, como pouco vício ou pecado em ser mau :','a vontade dos deuses ».')],{},[('há tão pouco mérito','[H]á tão pouco mérito'),('ser mau :','ser mau:')]),

# ══════════════════════════════════════════════════
# Epílogo
# ══════════════════════════════════════════════════
('O estudo científico da alma é a ciência do futuro',C('1.1'),'O homem é o maior dos perigos para o homem. Não há protecção eficaz contra as doenças psíquicas, que são epidemias infinitamente mais destruidoras do que as piores catástrofes naturais.',[('Estou convencido de que o estudo científico da alma','o perigo psíquico.')],{},[('Estou convencido','[E]stou convencido')]),

('As armas amontoadas invocam a guerra',C('8.3'),'As nações não conseguirão preservar-se armando-se até aos dentes. As armas amontoadas invocam e chamam a guerra.',[('Eis porque é preciso desejar, ardentemente,','As armas amontoadas invocam e chamam a guerra.')],{},[('Eis porque é preciso','[É] preciso')]),

# ══ Releitura inteira (28/12): legendas novas, no fim para manter os ids ══
('A expansão horizontal da consciência',C('3.3'),'Quando a era gótica, erguida num só impulso para o céu, desmoronou com a Reforma, a ascensão vertical do espírito europeu deu lugar à expansão horizontal da consciência moderna: as grandes descobertas. Em quatro séculos, a crença na substancialidade do espírito cedeu à do mundo físico, até que o espírito passou a depender totalmente da matéria.',[('Quando a era gótica, erguida num só impulso para o','e das causas materiais.')],{},[('Foi 1 Conferência feita em Viena, em 1931, no «Kulturbund », e publicada em IPirklichkeit der Seele ( Rascher, Zurique, 1934 ). a época','Foi a época')]),
('Espírito e matéria, símbolos de factores desconhecidos',C('7.1'),'Convulsões tão fortes na concepção do mundo não vêm de reflexões racionais. Espírito e matéria são apenas símbolos de factores desconhecidos: tanto se pode reduzir a psique a um jogo de electrões como ver vida espiritual no átomo. Intelectualmente, a troca da metafísica do espírito pela da matéria é jogo de palavras; psicologicamente, foi uma revolução inaudita: todo o além tomou lugar no mundo.',[('Não julguemos que convulsões tão fortes no seio da','como a espécie animal do homem.')],{},[('"Esses dois conceitos','Esses dois conceitos'),('critério de facto.. e - É caminhar','critério de facto. É caminhar')]),
('O espírito do tempo é uma fé',C('2.1'),'Não se pode brincar com o espírito do tempo: é uma religião, um credo irracional que se quer critério supremo de toda a verdade. Age por motivos inconscientes com força de sugestão sobre os espíritos fracos; pensar de outro modo parece doentio e blasfematório. Antes, tudo vivia pela vontade de um Deus espiritual; hoje, é a matéria que, pelo seu quimismo, gera a alma.',[('Não se pode brincar com o espírito do tempo, pois que','aos seus olhos, uma heresia.')],{},[('pri- “vilégio','privilégio'),('aparecido somente na idade glaciar, mas teria existido já em idades anteriores, sob uma forma de réptil, só aparecendo como mamifero na idade terciária. As lendas dos dragões fariam reviver a lembrança da época em que o homem vívia entre os sáurios da idade secundária. ( Nota do Tradutor ). 3 Em francês, no texto ( Nota do Tradutor ). ','')]),
('A matéria omnipotente, um Deus Criador',C('2.1'),'Os antepassados supunham uma alma substancial e imortal que edifica o corpo. Mas é igualmente presunçoso admitir que a matéria gera a alma, que a Crítica da Razão Pura brotou da fome, do amor e da vontade de poder, ou que as células cerebrais engendram os pensamentos. A matéria omnipotente é ainda um Deus Criador, despido do antropomorfismo.',[('Descobrimos agora que os nossos antepassados se entre','o velho Aristóteles já dizia que... etc.')],{},[]),
('Nada sabemos das coisas últimas',C('7.1'),'O poder do espírito do tempo é um preconceito: a tendência horizontal dos últimos quatro séculos é reacção à verticalidade exclusiva da era gótica. Agimos inconscientes e só depois racionalizamos. Se o soubéssemos, veríamos que cometemos o erro inverso do passado: damos valor demasiado às causas materiais, quando a matéria nos é tão desconhecida como o espírito. Só esta confissão nos restitui o equilíbrio.',[('Esta situação obriga-nos a perguntar sinceramente de','este esboço científico da alma.')],{},[('Esta situação obriga-nos','[A força do espírito do tempo] obriga-nos')]),
('As psicologias sem alma são psicologias da consciência',C('1.1'),'Censurou-se a concepção que faz do pensamento uma secreção cerebral: uma psicologia sem alma, para a qual a alma não é entidade existente em si, mas expressão dos processos físicos. Que esses processos tenham consciência temos de aceitar; a consciência é condição do psíquico, a própria alma. Por isso as psicologias sem alma são psicologias da consciência, que excluem o psiquismo inconsciente.',[('Censurou-se já esta concepção por assimilar o psíquico','excluindo todo o psiquismo inconsciente.')],{},[]),
('Uma psicologia com alma',C('1.1'),'A convicção moderna do primado do físico leva a uma psicologia sem alma; ninguém ousaria fundar uma sobre um espírito autónomo. Mas em 1914, em Londres, sábios ingleses debateram se as almas individuais estão contidas em Deus. Ignorando como o psíquico derivaria do físico, temos o direito de inverter a hipótese: a do espírito não é mais fantástica que a da matéria. Segundo a velha concepção, a alma era o sopro da vida, à margem do tempo.',[('A convicção moderna do primado do físico conduz em','da imortalidade.')],{},[]),
('A alma como vento e como chama',C('1.1'),'Psyché significa também borboleta. Animus e anima são o mesmo que o grego anemos, vento; pneuma é vento e espírito; em árabe, vento e alma têm a mesma raiz. Em latim, grego e árabe, o nome da alma evoca o vento agitado, o "sopro gelado dos espíritos"; a respiração, sinal da vida, designa-a. Outra concepção primitiva vê a alma como fogo ou chama, porque o calor é característica da vida.',[('A palavra grega psyché signi','sendo também o calor uma característica da vida.')],{'s':['fogo']},[]),
('O psíquico é objectivo',C('2.1'),'Ver o psíquico como objectivo é empiricamente justificado, também no homem civilizado: não conseguimos reprimir as emoções, transformar mau humor em bom humor, dirigir os sonhos; o homem mais inteligente pode ficar preso de ideias de que não se livra, a despeito dos maiores esforços de vontade.',[('É um modo de ver empírico, perfeitamente justificado.','a despeito dos maiores esforços de vontade.')],{},[('É um modo de ver empírico','[Ver o psíquico como qualquer coisa de objectivo] é um modo de ver empírico')]),
('A alma, fonte da vida',C('1.1'),'A psicologia dos neuróticos pouco difere da dos normais: quem tem a certeza de não ser neurótico? Isso justifica a velha concepção da alma como realidade autónoma e perigosamente arbitrária, fonte da vida: o eu e a consciência brotam da vida inconsciente, como mostra a criança. De onde vêm as boas ideias de improviso, o entusiasmo, a inspiração? O primitivo sente nas profundezas da alma a fonte da vida, da qual depende.',[('Além disso, se estudarmos a psicologia dos neuróticos','sob todos os aspectos.')],{},[('Além disso, se estudarmos','[S]e estudarmos')]),

('O saber do inconsciente',C('7.2'),'As culturas antigas, a hindu e a chinesa, usaram sonhos e visões como fonte de conhecimento, e com razão: o inconsciente tem percepções subliminais de alcance maravilhoso. Como o instinto infalível dos insectos, o inconsciente humano encerra as funções herdadas dos antepassados, preformadas antes da consciência. A consciência é intensa mas efémera, com memória de papel impresso; o inconsciente, crepuscular, tem uma extensão imensa.',[('Compreende-se que a velha concepção tenha conferido à','contribuiram para a diferenciação da espécie.')],{},[]),
('Um oceano de imagens e de formas',C('7.4'),'O inconsciente colectivo sonha, e não sabemos se tem consciência de seus conteúdos. Não parece uma pessoa, mas uma onda infinita, um oceano de imagens e formas que emergem nos sonhos. Seria lastimável tomá-lo por ilusão: o corpo também guarda os traços das primeiras idades. Freud tentou explicar o inconsciente a partir do consciente, o que só daria certo se ele fosse produto da existência individual.',[('Infelizmente, ou melhor, felizmente, ele sonha,','um produto da existência individual e do consciente.')],{'s':['mar']},[('Infelizmente, ou melhor, felizmente, ele sonha,','Infelizmente, ou melhor, felizmente, [o inconsciente colectivo] sonha,'),('anormais, - Seria','anormais. Seria')]),
('Deus, o ser mais real',C('7.4'),'A velha psicologia, pressentindo o tesouro de experiências obscuras abaixo do limiar da consciência, via a alma individual na dependência de um sistema cósmico espiritual, dotado de vontade e consciência, a que chamou Deus, a prima causa. Psicologicamente, isso tem razão de ser: chamar divino a um ser quase imortal, de experiência quase eterna, não é injustificado.',[('Este ponto de vista oposto era, precisamente, o da velha','nem um estado energético, mas Deus.')],{},[('Este ponto de vista oposto era','[Pôr o consciente na dependência do inconsciente] era')]),
('Matéria ou espírito: uma questão de vida ou de morte',C('4.3'),'Chamar Deus à energia é inofensivo na filosofia especulativa, mas não na psicoterapia, que precisa de resultados. Para o doente é questão de vida ou de morte: reduzir tudo à natureza destrói seu desenvolvimento espiritual; reduzir tudo ao céu violenta sua existência física. A maior parte dos suicídios durante uma psicoterapia vem de falsas manobras desse tipo. O psicólogo oscila entre as duas atitudes, tentado por um oportunismo sem carácter.',[('Encontramo-nos aqui sujeitos à tentação, invocando a','tomar uma posição nitidamente definida.')],{},[]),
('A essência paradoxal da alma',C('7.1'),'O conflito entre Natureza e Espírito traduz a essência paradoxal da alma, que tem um aspecto físico e um espiritual: quando o entendimento quer apreender o que não compreende, cinde o objecto em aparências opostas. Tudo de que faço experiência é psíquico, até a dor física; as percepções dos sentidos são imagens psíquicas, minha única experiência imediata, e a psique falsifica tanto a realidade que preciso de expedientes para saber o que as coisas são.',[('Chocamos aqui com um problema difícil.','que uma cor é um dos comprimentos de onda da luz.')],{},[]),
('O fogo e o medo do fantasma',C('7.4'),'Umas imagens vêm do mundo físico, outras de uma fonte espiritual, igualmente reais: pensar no carro a comprar ou na alma do pai falecido. Centrando a realidade na psique, o conflito entre Natureza e Espírito se resolve: são designações da origem dos conteúdos psíquicos. A chama que queima e o medo de um fantasma são imagens psíquicas igualmente reais; e a operação mental do medo é tão desconhecida como a natureza da matéria.',[('Se tentarmos penetrar mais esta última noção, vemos,','senão por factores psíquicos.')],{},[]),
('Ocidente e Oriente: a alma única',C('7.1'),'Só a experiência psíquica é imediata; por isso o primitivo sente os espíritos com o mesmo realismo dos acontecimentos externos: nele espírito e matéria se compenetram e os deuses povoam florestas e campos, como a criança no casulo dos sonhos. Da desagregação do mundo original, o Ocidente salvou a Natureza e o Oriente escolheu o Espírito. Mas a terra é una, e a realidade psíquica aguarda que as duas sejam reconhecidas como partes da alma única.',[('O facto de que só a experiência psíquica é imediata','elementos constitutivos da alma única.')],{'s':['floresta']},[]),
('As forças do coração',C('7.4'),'A ideia da realidade psíquica seria a conquista mais importante da psicologia moderna: sem ela, violenta-se metade do psíquico, o que se exprime nas superstições, mitologias, religiões e filosofias. A verdade sensorial basta à razão, mas não revela um sentido que mova o coração, e as forças do coração decidem no bem e no mal. A razão nos preservou da guerra mundial? As maiores transformações nasceram da razão?',[('A ideia da realidade psíquica, se lhe prestássemos','à expansão quase explosiva da cultura islâmica ?')],{'s':['coracao']},[]),
('A professora que pagava as férias',C('2.3'),'Hoje se recomenda tratar o doente, não a doença: o mal psíquico é sintoma de uma atitude defeituosa de toda a personalidade. Um jovem inteligente escreveu uma monografia sobre sua neurose e não entendia por que não se curava. Passava o inverno em Saint-Moritz e Nice pago por uma pobre professora que o amava e economizava da própria comida. A neurose vinha dessa amoralidade: a atitude moral é um factor real, como certas convicções religiosas.',[('Até ao presente, era preconceito corrente em medicina','capazes tanto de causar como de curar doenças.')],{},[]),
('A história natural do espírito',C('7.4'),'As representações espirituais existem em todos os povos que têm consciência um pouco independente; sua ausência nos civilizados é sinal de degenerescência. A psicologia estudou o condicionamento físico da alma; no futuro estudará o espiritual. Estamos como a medicina no século XVI: sabemos que há na alma metamorfoses espirituais, na base das iniciações primitivas e do ioga, e que a maioria das neuroses vem de perturbações delas.',[('De facto, as representações espirituais gerais são elemento','resulta de uma perturbação desses processos.')],{},[('De facto, as representações','[A]s representações')]),
]
