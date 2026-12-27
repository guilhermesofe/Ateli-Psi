"""Animus e Anima: resolve as dúvidas que o junta.py deixou (olhando a imagem da página), emenda as palavras cortadas entre páginas e grava a fonte.
Uso: python3 -I corrige.py <saída do junta.py> <fonte>"""
import re,sys
s=open(sys.argv[1]).read()
F=[ # correções vistas na imagem: (como estava, como é no livro)
('bem u: unidade','bem uma unidade'),('E: fato expressa-se','Esse fato expressa-se'),('entre t dos os povos','entre todos os povos'),('⟪pessOG|pessoz⟫','pessoas,'),
('⟪nascimel|nascimei⟫ to','nascimento'),('⟪alguftla 01.|alguma ot⟫ tra','alguma outra'),('As V{ zes','Às vezes'),('⟪d;|di:⟫ tribo','da tribo'),('da mata "que','da mata, que'),
('este eu faço" ⟪,2 est:l l>V pressando|2 está o» Pressando⟫ a mesma experiência. 011 , ⟪ou"l>;~ seja,|OU Seja,⟫ aquela que ⟪€s|as⟫ vezes','este eu faço", está expressando a mesma experiência, ou seja, aquela que às vezes'),
('faz se valer','faz-se valer'),('por Jung" Ele','por Jung. Ele'),('trai dor','traidor'),('hós dependemos','nós dependemos'),('comprovamse','comprovam-se'),('mitos ,do','mitos do'),
('mal-desenvolvido ,','mal-desenvolvido,'),('E muito comum','É muito comum'),('com viva::idade','com vivacidade'),('possibilidade :le','possibilidade de'),('que. põe-se','que põe-se'),
('funcio.namento','funcionamento'),(' .educação',' educação'),('outro ladc,','outro lado,'),('rtfletir','refletir'),('e· conhecimento','e conhecimento'),('mediev,al','medieval'),('de Edipo','de Édipo'),
('pensamentO."10','pensamento."'),('Lévy-Bruhl!','Lévy-Bruhl'),('do lo- £os','do logos'),('qualquer outra , forma','qualquer outra forma'),('idéias. verdades','idéias, verdades'),('que .emerge','que emerge'),
('de no À futuro','de no futuro'),('temido monstro. b ','temido monstro. '),('das hiena~.','das hienas.'),('d,ecorrido','decorrido'),('então,. o','então, o'),('t-rês','três'),('so b a','sob a'),('da- amada','da amada'),
('está , destinada','está destinada'),('as Nomas','as Nornas'),('fIlhos','filhos'),('descansar , Elas','descansar, Elas'),('a saudade. o','a saudade, o'),('cavaleiro. tarefas','cavaleiro tarefas'),('[atum,1S','fatum,'),
('morria. quando','morria quando'),('contos de fadas?','contos de fadas.'),('oportUnidade','oportunidade'),('retorna-tam','retornaram'),('E um fato bem conhecido','É um fato bem conhecido'),('cons ciente','consciente'),
('E justamente por isso','É justamente por isso'),('já foi tal mencionado no contexto ⟪dasdesejos Valquírias.|das Valquirias.⟫','já foi mencionado no contexto das Valquírias.'),('árvores, À pedras','árvores, pedras'),('sua k poesia','sua poesia'),
('desejos. graças','desejos, graças'),('ódio. a','ódio, a'),('Vê nus','Vênus'),('Vênus. dá-se','Vênus, dá-se'),('amoroso. onde','amoroso, onde'),('negada. e','negada, e'),('permanece. ainda','permanece, ainda'),
('de,Cibele','de Cibele'),('E psicologicamente significativo','É psicologicamente significativo'),(',épocas','épocas'),('dIferente','diferente'),("ser' desprezado",'ser desprezado'),('A medida que, através','À medida que, através'),
('buscá-l o','buscá-lo'),('nele ligado','nele ligado'),('esseserro',''),('sua Ilha L','sua ilha'),('Avemo','Averno'),('eles, E⟫','eles, E⟫'),
('⟪lagos,|logos,⟫','logos,'),('⟪segui-la;|segui-lo;⟫','segui-la;'),('⟪gratificá-la|gratificálo⟫','gratificá-lo'),('⟪Roscher 1S|Roscher\'*⟫','Roscher'),('⟪E|É⟫','É'),('no ⟪|59','⟪|59'),
('⟪mágico .possuído|má-pico. possuído⟫','mágico possuído'),('⟪Rg- Veda, 1|Rg-Veda,\'⟫','Rg-Veda,'),('⟪que eu reproduzo|⟫ extensa','extensa'),('⟪Satapathabrâmana,2|Satapathabrâmana? que eu reproduzo⟫','Satapathabrâmana, que eu reproduzo'),
('⟪dizendo.1? Aqui também as mulheres|dizendo."⟫ sábias semelhantes a aves ⟪aquáticas surgem como anunciadoras|aquátidoras⟫','dizendo. Aqui também as mulheres sábias semelhantes a aves aquáticas surgem como anunciadoras'),
('viagem. fadas, cujo nome relaciona-se Elas','viagem. Elas'),('⟪serviço." 2. O|serviço," 2.0⟫','serviço." 2. O'),('⟪self 30|self,?º⟫','self.'),('⟪vida". É|vida". " E⟫','vida". É'),('⟪T<LS|Tas⟫','Tais'),('⟪eles. É|eles, E⟫','eles." É'),
('⟪|Aqui também as mulheres cas surgem como anuncia⟫',''),('Pururava, ela se','Pururava, ela se'),('⟪Wunsch','⟪Wunsch'),('⟪(Wunschmãdchen).8 Às|(Wunschmáãdchen)* As⟫','(Wunschmädchen). Às'),("⟪ajaezado:|ajaczado:⟫","ajaezado:"),('⟪matres [amilias|mares familias⟫','matres familias'),
]
F+=[('PIa tão','Platão'),('umas às outras. em','umas às outras, em'),('formas: . A','formas: 1. A'),("sua ilha' só",'sua ilha e só'),("de sua ⟪Ilha L'|ilha «⟫ só",'de sua ilha e só'),('seI!','self'),("le'veza",'leveza'),("examinarei'",'examinarei'),("repr'esentada",'representada'),('contlito','conflito'),('dec1ararent','declararent'),('ne". 19 proelium','ne".'),('utrum usu','utrum proelium committi ex usu'),
('tema 31 a','tema a'),("st1'oogres",'são ogres'),('cetro. S4 Ela','cetro. Ela'),("Ilha L' só",'ilha; só'),('DesonayS9','Desonay'),("L 'Atlantide",'L’Atlantide'),('sono. "72','sono."'),("Pharai's",'Pharais'),('\\\\illiam','William'),('J ohn Rhys,34','John Rhys,'),
('[atatam','fatatam'),('[atam','fatam'),('Ocnghus','Oenghus'),('Wõlund','Wölund'),('Wolund','Wölund'),('aquclL','aquele'),('Tannhiiuser','Tannhäuser'),('Tannhãuser','Tannhäuser'),('nhãuser,','nhäuser,'),('UrvasÍ','Urvasi'),('Lanvai','Lanval'),('trans bordando','transbordando'),('pre paração','preparação'),('ani mus','animus'),('por Jung" ','por Jung. '),('estra*','estra'),('"Ernst"*','"Ernst"'),('selvagens o devorarão','selvagens o devorarão'),('Ipncrotomaclzia','Ipnerotomachia'),('deles,69','deles,'),('Gottin','Göttin')]
n=0
def tudo(s):
    for a,b in F: s=s.replace(a,b)
    return s
for a,b in F:
    if a in s: s=s.replace(a,b); n+=1
def esc(m):
    x,y=m[1],m[2]
    if not re.search(r'\w',x): return '' 
    if x in('E','E.'): return y if 'É' in y else x
    if y.startswith('torn') and x.startswith('tom'): return y
    if y.startswith('~') : return x
    if re.search(r'[~<>€{}]',x): return y
    return x
s=re.sub(r'⟪([^|⟫]*)\|([^⟫]*)⟫',esc,s)
s=re.sub(r'(?<=[a-zà-ÿ])([.,;"]*)\d{1,3}(?=[\s.,;]|$)',r'\1',s)
s=tudo(s)
P=re.split(r'⟦p (\d+)⟧\n',s)[1:]; pag=list(zip(map(int,P[::2]),[re.sub(r'\s+',' ',x).strip() for x in P[1::2]]))
LIXO=[(19,r'^[-\s esmn]{8,}(?=nista)'),(19,r' 19 o E$'),(21,r'^o - a e (?=espí)'),(23,r'^a - e é s - o e - , s - - s o z - (?=go )'),(31,r'^- e r (?=sid)'),(33,r'^e e - - - - - s l (?=sua)'),(34,r'- ?$'),(18,r'(?<=femi)$'),(87,r' 87 E ss$'),(91,r' 91 = .*$'),(50,r' ernst = sério \(N\.T\.\)\.$'),(50,r'\*(?= vem)')]
EM={18:1,22:1,24:1,25:0,26:1,27:1,30:1,31:1,36:1,41:1,47:1,49:1,50:1,52:1,53:1,62:1,67:1,71:0,72:1,76:1,77:1,78:1,79:1,82:1,85:1,95:1,96:1,34:1}  # página termina em palavra cortada
out=[]
for p,t in pag:
    for q,r in LIXO:
        if q==p: t=re.sub(r,'',t).strip()
    if EM.get(p): t=t.rstrip('- ')+'¬'
    out.append(f'⟦p {p}⟧\n{t}')
open(sys.argv[2],'w').write('\n'.join(out)+'\n'); print(n,'correções de',len(F))
