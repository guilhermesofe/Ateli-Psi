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

]
