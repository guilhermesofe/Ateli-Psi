"""Revisão das legendas pedida pelo Arthur em 27/12: começos e finais no meio do raciocínio, referentes soltos, ponto final e restos de leitura.
Texto acrescentado foi copiado de dados/fontes (ou do PDF do Drive: Campbell e OC 6); o que é da edição vai entre colchetes.
Uso: python3 dados/ferramentas/revisao2712/corrige.py [-w]"""
import json,re,sys
B='src/trechos-livros.json'; D=json.load(open(B,encoding='utf-8')); I={x['id']:x for x in D['trechos']}
FORA_J=json.load(open('dados/revisao/repetidos-juntados-2712.json')) if __import__('os').path.exists('dados/revisao/repetidos-juntados-2712.json') else {}
muda={}; erro=[]
def tr(i,a,b):
    if i in FORA_J: print('já juntado',i,'→',FORA_J[i]); return
    c=muda.get(i,I[i]['cit'])
    if c.count(a)!=1: erro.append((i,c.count(a),a[:60])); return
    muda[i]=c.replace(a,b)
# 1. abre a frase sem o conector que dependia da anterior
CON=r'(Assim sendo|Assim, pois|Assim é que|Assim|Pois bem|Pois, afinal de contas|Pois|Mas|Então|Portanto|Entretanto|Além disso|Deste modo|Desta forma|Por isso|Contudo|Aqui|Neste caso|Neste contexto)'
for i in '''dic:129 dic:213 dic:215 dic:441 dic:460 dic:471 dic:559 dic:657 dic:842 dic:988 dic:1210 dic:1454 dic:1752 dic:243 dic:913 liv:113 liv:318 liv:856 liv:870
hom:2 hom:19 oc9:41 oc9:318 oc5:12 oc5:21 oc5:92 oc5:94 oc5:260 oc5:284 oc5:289 bul:39 bul:121 bul:396 oc6:148 oc83:14 oc83:58 oc3:10 oc71:37 oc71:49 oc71:78 oc71:79 oc71:83 oc71:187
cam:3 cam:26 cam:33 cam:109 cam:200 cam:268 deu:6 deu:67 mem:47 hil:81 hil:98 hil:103 hil:108 hil:167 hil:172 vfi:8 vfi:14 vff:13 vff:76 oc81:13 bach:13 bach:15 bach:20 bach:23 vfa:37 oc10:65 oc10:83 oc10:93 oc10:105
edi:68 vfp:28 oc72:260 oc72:333 oc72:354 vfr:37 vfs:69 vfs:81'''.split():
    if i in FORA_J: print('já juntado',i,'→',FORA_J[i]); continue
    c=muda.get(i,I[i]['cit']); m=re.match(r'^("*)'+CON+r',? (\w)',c)
    if not m: erro.append((i,'conector',c[:50])); continue
    muda[i]=m[1]+'['+m[3].upper()+']'+c[m.end():]
# 2. referentes e contexto
R=[('dic:342','"Pois, como se vê, essa brancura neutra é','"[E]ssa brancura neutra [a do branco] é'),
('dic:995','"Neste caso, porém, a Força de que se trata','"[A] Força de que se trata [no Tarô]'),
('dic:1949','"Entretanto, não é essa a serpente à qual se refere com maior freqüência o pensamento da Idade Média, mas à serpente de Eva','"[O] pensamento da Idade Média [refere-se com maior freqüência] à serpente de Eva'),
('dic:240','"Seu nascimento foi','"Seu nascimento [o de Atena] foi'),('dic:158','"Sua morte tem','"Sua morte [a de Antígona] tem'),('dic:137','"Sua magia, porém, só funciona','"Sua magia [a do anel], porém, só funciona'),
('dic:230','"Seu formato de onda','"Seu formato de onda [o da asna]'),('dic:264','"Seu movimento, para','"Seu movimento [o do azul], para'),('dic:1393','"Aquele que odeia a luz.','"[Mefistófeles:] Aquele que odeia a luz.'),
('dic:91','"A mesma ambivalência se encontra','"A mesma ambivalência [da maçã] se encontra'),('dic:585','"Essa mesma idéia está','"Essa mesma idéia [a do canto do cisne] está'),('dic:1649','"Esse simbolismo geral, que','"[O] simbolismo geral, que'),
('liv:53','"Então, abruptamente','"Em muitos mitos, houve tempos em que esse deus [do céu] e o seu domínio estavam próximos da terra, em fácil contacto. Então, abruptamente'),
('liv:126','"[...] e acima de tudo, o nascer do sol evoca nascimento, recomeço, manifestação."','"No entanto, e acima de tudo, o nascer do sol evoca nascimento, recomeço, manifestação. E numa manhã de Primavera, quem questionaria a razão por que o poeta «desperta cedo» para saudar o sol nascente: Olá, sol no meu rosto. Olá, tu que fazes a manhã e a espalhas pelos campos e à superfície das tulipas e das oscilantes glórias matinais, e às janelas, até, dos desgraçados e dos rabugentos — o melhor pregador que já houve, caro astro, que simplesmente acontece estar onde tu estás no universo para nos proteger da eterna escuridão, para nos aliviar com o toque do seu calor, para nos segurar nas grandiosas mãos da luz - bom dia, bom dia, bom dia. Observa, agora, como eu começo o dia em felicidade e benevolência."'),
('liv:235','"Esta mesma energia vital, no entanto, a mesma força','"[A] mesma energia vital [da Yakshi, a ninfa das árvores], [...] a mesma força'),
('liv:811','"Aqui, o trono simboliza','"No sufismo, o trono de Deus encontra-se no coração da mística e o trono do Buda corresponde ao Lótus Tântrico do Coração. Nestas imagens, o trono implica um assento que transcende o pessoal, que é maior do que o ego, um «colo» que abrange o que é consciente e o que é transconsciente. Aqui, o trono simboliza'),
('liv:811','mas também O assento','mas também o assento'),
('liv:1089','"Assim começa a Metamorfose','"«Certa manhã, ao despertar de sonhos perturbadores, Gregor Samsa viu-se na sua cama, transformado num monstruoso insecto.» Assim começa a Metamorfose'),
('liv:712','«ordem, a justa medição das coisas, que suporta o mundo» [...]."','«ordem, a justa medição das coisas, que suporta o mundo» [...]. O monstro Ammit espera por baixo da balança, pronto para devorar o coração desequilibrado. Não sabemos o que era considerado o equilíbrio adequado em termos de peso e leveza para alcançar o acesso à vida depois da morte; mas as imagens atestam o significado atribuído ao funcionamento harmonioso do coração do indivíduo, o centro simbólico da vida psíquica."'),
('hom:181','"[...] o Dr. Jung','"[O] Dr. Jung'),('hom:250','"[...] em 1913','"[E]m 1913'),('hom:139','o se/f','o self'),
('hom:268','"Seu objetivo era','"Seu objetivo [o dos artistas abstratos] era'),("hom:305",'"Assim, é dada à figura do santo','"[É] dada à figura do santo [do sonho de Henry]'),('hom:332',"\"Esta 'solteirona' é","\"Esta 'solteirona' [que, no sonho de Henry, carrega uma criança] é"),
('oc9:126','"Tais dissociações ocorrem','"Tais dissociações [entre o estado presente e o passado] ocorrem'),('oc9:152','"Este último é um método','"[A imaginação ativa] é um método'),('oc9:176','"Sua relação (do Velho) com','"Sua relação [a do Velho] com'),
('oc9:238','"Este quadro surgiu','"Este quadro [o terceiro da paciente] surgiu'),('oc9:255','"Neste caso e neste preciso momento','"[N]este preciso momento'),
('oc9:268','"O mesmo tema é expresso','"O mesmo tema [o dos invólucros que protegem a unidade interior] é expresso'),('oc9:272','"Sua esfera é espiritual','"Sua esfera [a da paciente] é espiritual'),
('oc9:289','"Este problema não pode','"Este problema [o do rebaixamento do indivíduo na massa] não pode'),('oc9:297','"A mesma ideia ressurge em outra passagem,','"A mesma ideia [a de que há em nós uma multidão de seres] ressurge em outra passagem [de Orígenes],'),
('oc9:298','"Aqui os vários animais são substituídos por estados afetivos','"Aqui [em Orígenes] os vários animais [que o homem traz em si] são substituídos por estados afetivos'),('oc9:304','"Seu tema básico','"Seu tema básico [o do mandala]'),('oc9:368','"Seu objeto é','"Seu objeto [o do mandala] é'),
('oc9:344','"Aqui o lugar do germe','"Aqui [no centro do mandala] o lugar do germe'),
('oc5:89','"Esta libido é','"[A] libido é'),('oc5:98','"Estes exemplos, por serem','"Estes exemplos [de fogo aceso por fricção junto a ritos fálicos], por serem'),('oc5:112','"Este relato tem','"Este relato [o da cerimônia de preparo do fogo] tem'),
('oc5:194','"A mesma imagem nos','"A mesma imagem [a do mártir sacrificado a Deus] nos'),('oc5:199','"Este raciocínio primitivo descreve','"Este raciocínio primitivo [o mito em que Vishnu, feito peixe, traz os Vedas de volta do fundo das águas] descreve'),
('oc5:239','"Esta imagem por certo','"Esta imagem [a do Sol que sai do mar materno e nele torna a mergulhar] por certo'),('oc5:246','"Este material mostra que a','"[A]'),
('oc5:268','"Estas palavras indicam','"Deus perto está, Difícil de captar, Mas onde há perigo, cresce O que salva também. [...] Estas palavras [de Hölderlin, em Patmos] indicam'),
('oc5:274','"Desta simples ideia básica resulta','"Desta simples ideia básica [a de que o mundo nasce da renúncia à imagem da mãe] resulta'),
('oc5:291','"Esta aparente contradição na natureza da libido é','"[A] aparente contradição na natureza da libido [que quer crescimento e também o próprio declínio] é'),
('bul:74','"Suas irmãs, as Helíades','"Suas irmãs [as de Faetonte], as Helíades'),('bul:76','"Então verificou, horrorizado','"[Midas] verificou, horrorizado'),('bul:165','"Suas lágrimas caíram','"Suas lágrimas [as de Narciso] caíram'),
('bul:197','"Estes monstros tinham','"Estes monstros [os centauros] tinham'),('bul:215','"Então, por quatro vezes tenta','"[P]or quatro vezes [Altéia] tenta'),('bul:217','"Seu destino fora','"Seu destino [o de Atalanta] fora'),('bul:217','será tua ruína. Atemorizada','será tua ruína". Atemorizada'),
('bul:550','"Sua história consistia','"Sua história [a dos druidas] consistia'),
('sha:70','"Tais pessoas são, não obstante,','"Tais pessoas [os extrovertidos intuitivos] são, não obstante,'),('sha:48','oposta. ["','oposta."'),('sha:55','. ["','."'),
('oc6:293','"Neste fragmento, Epimeteu','"Neste fragmento [o “Prometeu” de Goethe], Epimeteu'),('oc6:344','devorá-lo [...] [...]”','devorá-lo [...]”'),
('oc83:33','"Daí se conclui que o fator','"[O] fator'),('oc83:49','"Esta apreensão','"[A] apreensão'),('oc83:80','Olhamos para ele e','Olhamos para ele [o Tao] e'),('oc83:87','"Nesta totalidade, como','"Nesta totalidade [a que o pensamento chinês considera], como'),
('oc83:105','"Tal era o pano de fundo intelectual, quando surgiu Gottfried','"[Surgiu] Gottfried'),('oc83:146','"Esta história destina-se','"Esta história [a do escaravelho de ouro que bateu à janela durante o relato do sonho] destina-se'),
('oc83:147','"Esta visão de conjunto deste vasto campo de observação','"Esta visão de conjunto deste vasto campo de observação [o das coincidências significativas]'),
('oc3:86','"Deste modo, o investigador se coloca','"Os doentes devem ser levados a sério e acompanhados de maneira consequente. Deste modo, o investigador se coloca'),
('cam:35','"[...] numa história da terra','"[C]omo declarou Heráclito: "Os diferentes são reunidos, e das diferenças resulta a mais bela harmonia, e todas as coisas se manifestam pela oposição". [...] Essa difícil questão é colocada de forma vivida numa história da terra'),
('cam:35',"eu mais gosto.' \"\"","eu mais gosto.'\"\""),
('cam:48','"[...] no chamado do deus grego Apoio à','"A mesma voz misteriosa e dilacerante [a do Deus que chama quem foge dele] seria ouvida no chamado do deus grego Apolo à'),('cam:48','Apoio, o sol','Apolo, o sol'),
('cam:102','"Assim expresso, em termos','"O casamento místico com a rainha-deusa do mundo representa o domínio total da vida por parte do herói; pois a mulher é vida e o herói, seu conhecedor e mestre. E os testes por que passou o herói, preliminares de sua experiência e façanha últimas, simbolizaram as crises de percepção por meio das quais sua consciência foi amplificada e capacitada a enfrentar a plena posse da mãe-destruidora, de sua noiva inevitável. Com isso, ele aprendeu que ele e seu pai são um só: ele está no lugar do pai. Assim expresso, em termos'),
('cam:219','"Este texto cabalístíco é','"Este texto cabalístico [em que a alma desce à terra separada em duas metades, que o casamento volta a unir] é'),('cam:191','"Assim se permite que o momento seguinte venha a ocorrer. Quando','"Quando'),
('mem:62','"Esta transformação confere','"Esta transformação [a de quem decide o conflito dentro de si, e não pela regra coletiva] confere'),('mem:64','"Esta situação grotesca, entretanto,','"Esta situação grotesca [em que o homem acredita possuir a energia que o possui], entretanto,'),
('ste:14','"Nessa fase da vida,','"Nessa fase da vida [a adulta madura],'),('hil:68','"Assim, o movimento rumo à existência psicológica procede através dela,','"[O] movimento rumo à existência psicológica procede através dela [da anima],'),
('hil:116','"Esta primeira entrada nos mitos','"Esta primeira entrada nos mitos [a de quem procura neles a própria figura]'),('hil:198','"Tal humanismo tem','"[O] humanismo tem'),
('hil:1','"Esta agenda está','"Esta agenda [a deste livro] está'),
('hil:100','sonhosl\\1as','sonhos. Mas'),('hil:101','nOvamente','novamente'),('hil:104','aIquímicos','alquímicos'),('hil:107','" " maIs nos movem .','"mais nos movem".'),('hil:107','péS.','pés.'),('hil:113','eIll termos','em termos'),('hil:113','qUe','que'),('hil:113','inicioU','iniciou'),('hil:113','derivam .','derivam.'),('hil:113','excesso"S.','excesso".'),
('hil:125','depOis','depois'),('hil:138','lvlostramos','Mostramos'),('hil:152','autojustifica~se','autojustifica-se'),('hil:161','naturez<lt','natureza'),('hil:161','imaginaI','imaginal'),('hil:163','oeu/os','oculus'),
('dic:1472','mosCas','moscas'),
('oc92:42','"Nesta concepção, o ponto','"Nesta concepção [a de Plotino], o ponto'),('oc111:46','"Estes “filósofos” imaginaram','"Estes “filósofos” [os alquimistas] imaginaram'),
('nise:3','"Seu último livro é','"Seu último livro [o de Jung] é'),('nise:95','"Este momento crucial da epistemologia','"Este momento crucial da epistemologia [em que a ciência reconhece a participação do sujeito]'),
('oc10:101','"Este centro é','"Este centro [o si-mesmo] é'),
('edi:14','"Aqui, a atitude','"Aqui [no mito platônico do homem original, que era redondo], a atitude'),('edi:18','"O mesmo se aplica aos problemas','"O mesmo [que se diz do estado paradisíaco, desejável e também inflado] se aplica aos problemas'),
('oc182:13','"Esta constatação empírica mostra que o inconsciente','"[O] inconsciente'),('oc182:46','"Aqui o senhor pode ver','"Aqui [no corredor que só partiu depois de muita mímica, gritos e chicote no ar] o senhor pode ver'),('oc182:185','"Sua figura é','"Sua figura [a de Paracelso] é'),('oc182:185','darlhe','dar-lhe'),('oc182:175','pósParacelso','pós-Paracelso'),
('vfp:8','"Sua vida foi','"Sua vida [a de Saint-Exupéry] foi'),('vfp:47','"Este é um processo','"Este [a individuação] é um processo'),
('vfp:43',' 9 Cari Gustav Jung, Aion: Research into the Phenomelogy of Self, vol. 9 parte II, Collected Works. Princeton: Princeton University Press, 1959; 2- ed., §22. ',' '),('vfp:47',' 11 Cari Gustav Jung, Sy mbols of Transformation , §§ 661 em diante. ',' '),('vfp:47','e/e se voltará','ele se voltará'),
('vfp:51',' 13 Ibidem, pp. 134 e 135. Jung, Two Esaays. §§ 252 em diante, e 461 em diante. ',' '),('vfp:51','desemaranhar os dois fatores','desemaranhar os dois fatores [a sombra infantil e o Self]'),('vfp:40','ofYoung','of Young'),('vfp:134','ferroMarte','ferro-Marte'),('vfp:134','(mercúrio)Mercúrio','(mercúrio)-Mercúrio'),
('oc72:246','"Neste meio tempo os sonhos','"[O]s sonhos [da paciente]'),('oc72:269','"Tal solução seria perfeita','"Tal solução [contentar-se com o mundo exterior e dar as costas ao inconsciente] seria perfeita'),
('vfs:43','"Este é um caso clássico.','"Este é um caso clássico [de contaminação].'),('vfs:22','aconte-uNem','aconteceu. Nem'),('vfs:68','um n°" mem adulto','um homem adulto'),('vfs:68','jovem criatur ','jovem criatura '),('vfs:81','junguian&s','junguianos'),('vfs:81','influência da índia','influência da Índia'),
# 3. finais completados com o livro
('oc9:139','doença da alma [...]."','doença da alma, pois uma tal superstição sempre afasta o homem cada vez mais de seus fundamentos, levando-o à identificação desastrosa da personalidade com o slogan em que acredita naquele momento."'),
('oc9:146',"difícil de alcançar' [...].\"","difícil de alcançar', ocasionalmente ligada a orgias rituais, sexuais ou sacrifícios à Lua do sangue menstrual.\""),
('oc9:166','mau espírito [...]."','mau espírito, ou é por eles cavalgado, ou que um espírito dessa categoria entrou nele."'),
('oc9:182','contra ele mesmo [...]."','contra ele mesmo; o que naturalmente não pode ocorrer se o submundo mágico do caçador tenebroso permanecer inconsciente e os homens mais eminentes da nação preferirem pregar suas teorias e dogmas, em vez de considerar corajosamente a alma humana."'),
('oc9:189','tempos e lugares [...]."','tempos e lugares, obviamente um “psicologema”, isto é, uma estrutura psíquica arquetípica antiquíssima."'),
('oc9:193','tudo é idiotice [...]."','tudo é idiotice, não oferecendo a possibilidade de ocorrer algo inteligente ou, excepcionalmente, só no último momento."'),
('emj:40','montanhas e florestas [...]."','montanhas e florestas[.]"'),('eli:79','sua entrada é difícil [...]."','sua entrada é difícil."'),
('she:49','uma de suas flechas [...]."','uma de suas flechas e faz-lhe uma admoestação por haver ela sucumbido à curiosidade, o que quase vem a matá-la."'),
('jhe:49','um padrinho [...]."','um padrinho, para consertar o que foi transmitido pelo pai mas que não o favoreceu no uso desse valiosíssimo bem."'),
('oc12:354','que surge); [...]."','que surge)."'),
('oc5:170','(“prisão noturna no mar”"','(“prisão noturna no mar”)."'),
('oc9:297','porque não se modifica."','porque não se modifica”."'),('oc12:259','(Basilius Valentinus e','(Basilius Valentinus) e'),('oc10:83',' Zentralbibliothek de Zurique)"','"'),('hil:171','pobres , da','pobres, da'),
('oc3:21','mais conhecida)"','mais conhecida), existem naturalmente várias outras espécies de complexos sexuais que podem provocar igualmente fortes efeitos."'),
]
for r in R: tr(*r)
for i in 'oc12:126 oc12:143 oc12:171 oc12:176 oc12:183 oc12:207 oc12:259 oc12:269 oc12:306 oc12:369 oc12:391 oc12:459 oc12:489 oc12:517 oc12:541'.split():
    if i in FORA_J: continue
    c=muda.get(i,I[i]['cit']); n=re.sub(r'\.?\s*\[\.\.\.\]\.?(["”]*)$',r'.\1',c)
    if n==c: erro.append((i,'fim'))
    muda[i]=n
# 4. ponto final que ficou fora das aspas
FIM=re.compile(r'[.!?…]["”»’\')\]]*\s*$')
FORA='lib:7 lib:27 lib:33 lib:36'.split()
for i,x in I.items():
    c=muda.get(i,x['cit'])
    if not FIM.search(c) and i not in FORA:
        muda[i]=c.rstrip()[:-1]+'."'
print(len(muda),'trechos mudados'); print('ERROS',erro)
if '-p' in sys.argv:
    import difflib
    for i,n in muda.items():
        a=I[i]['cit']; print(f'\n@{i}\n  de: {a[:90]} … {a[-60:]}\n  p/: {n[:230]} … {n[-110:]}')
if '-w' in sys.argv and not erro:
    for i,n in muda.items(): I[i]['cit']=n
    open(B,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,separators=(',',':')))
