# trocas conferidas uma a uma no texto do livro (roda dentro de corrige.py, depois da limpeza)
def ponto(i,x='.'):
    c=corpo(i).rstrip()
    if not re.search(r'[.!?…]$',c): poe(i,c+x)
# --- Kast, imaginação
troca('kim:37',(' 11.5.4 Excurso: trabalho imaginativo com sonhos * * * ',' [...] '))
c=corpo('kim:39'); poe('kim:39','A analisanda ri, abre os olhos e se espreguiça. [...] '+c)
corta('kim:27','não haverá idade melhor.')
KA='em Verena Kast, Imaginação, Vozes, 2019'
for i,a in {'kim:4':'C. G. Jung, OC 6, § 810','kim:5':'C. G. Jung, 2012, p. 86','kim:6':'C. G. Jung, OC 13, § 18','kim:7':'C. G. Jung, 1995, p. 124','kim:8':'C. G. Jung, OC 9/1, §§ 319–320','kim:32':'C. G. Jung, 2002b, pp. 65–66','kim:33':'C. G. Jung, 2002b, p. 195','kim:36':'C. G. Jung, OC 18/1, § 400'}.items():
    T[i]['f']=a+', cit. em '+T[i]['f']
T['kim:40']['f']='S. Freud, cit. em '+T['kim:40']['f']
# --- Stein
troca('sti:9',('P ara Jung','Para Jung'))
troca('sti:11',('dedicar lhe','dedicar-lhe'));troca('sti:12',('ajudá lo','ajudá-lo'))
troca('sti:19',('[H]efesto','Hefesto'));troca('sti:20',('esconder me','esconder-me'))
troca('sti:26',('[A] partir','A partir'),('circum ambulação','circum-ambulação'));troca('sti:32',('Perdeu se','Perdeu-se'));troca('sti:33',('ocupava me','ocupava-me'))
for i in('sti:4','sti:7','sti:33'): T[i]['f']='C. G. Jung, cit. em '+T[i]['f']
# --- Kast, vítima e medo
troca('ksm:2',('““','“')) if corpo('ksm:2').startswith('“') and corpo('ksm:2').count('“')>corpo('ksm:2').count('”') else None
# --- Fromm
troca('faa:2',('tem, consciência','tem consciência'));troca('faa:3',('a, condição','a condição'));troca('faa:8',('raça humana, clã','raça humana, o clã'));troca('faa:11',('é uma, decisão','é uma decisão'));troca('faa:12',('[S]e','Se'),('incluído, Uma','incluído. Uma'))
troca('faa:13',('falase','fala-se'),('Picam nervosas','Ficam nervosas'),('O homem. moderno','O homem moderno'));troca('faa:14',('falase','fala-se'))
# --- Encontro com a sombra
troca('ens:1',('noturna)','noturno'));troca('ens:3',('mantém, Se','mantém. Se'));troca('ens:5',('grega, Nossa','grega. Nossa'));troca('ens:6',('pessoa] à','pessoal à'),('anormal, A','anormal. A'))
troca('ens:7',("as' partes",'as partes'),('dizem;','dizem:'),('grande, E aí','grande. E aí'),('cm Madison','em Madison'));troca('ens:8',('Dr, Jekyll','Dr. Jekyll'),('agradável, O homem','agradável. O homem'))
troca('ens:9',('observamos, Algumas','observamos. Algumas'));troca('ens:10',('meiaidade','meia-idade'),('E como se','É como se'),('A primeira vista','À primeira vista'));troca('ens:11',('que,.portanto','que, portanto'));troca('ens:12',('E nesse momento','É nesse momento'))
troca('ens:13',('ruas, Havia','ruas. Havia'),('bem-treina-dos','bem-treinados'),('súbito, Essa','súbito. Essa'),('perdeu, Esta','perdeu. Esta'),('sonhador, Esse','sonhador. Esse'),('necessários a consciência','necessários à consciência'))
troca('ens:15',('XI.1','XI.'));troca('ens:16',('melanóia','metanóia'),('bem, Um','bem. Um'));troca('ens:20',('orientai;','oriental;'));troca('ens:21',('di mensão','dimensão'))
troca('ens:22',('peist, Chapeuzinho','peist. Chapeuzinho'),('emergiu a superfície','emergiu à superfície'),('auto-Aniquilação','auto-aniquilação'),('E por isso','É por isso'),('S]ao','São'),('pessoa,em','pessoa, em'))
troca('ens:24',('auto-ima-gem','auto-imagem'),('tomá-la inexata','torná-la inexata'));troca('ens:25',('Juro','furo'),('ira, Minha','ira. Minha'),('e a prática','e à prática'),('não era, Tudo','não era. Tudo'),('amara humanidade','amar a humanidade'))
troca('ens:26',('ENTRAIS.4','ENTRAIS.'),('pés, Alimentando','pés, alimentando'),('fugidia, Ferreteados','fugidia. Ferreteados'),('Inferno, A pena','Inferno. A pena'));troca('ens:27',('Jung, Guardando','Jung. Guardando'))
AU={}
for a,b,n in((1,6,'Connie Zweig e Jeremiah Abrams (Introdução)'),(27,28,'Connie Zweig e Jeremiah Abrams (Introdução)'),(7,9,'Robert Bly'),(10,11,'Edward C. Whitmont'),(12,14,'Marie-Louise von Franz'),(15,18,'C. G. Jung'),(19,21,'James Hillman'),(22,22,'Joseph Campbell'),(23,24,'Ken Wilber'),(25,25,'Connie Zweig (Prólogo)'),(26,26,'Sheldon B. Kopp')):
    for k in range(a,b+1): AU[f'ens:{k}']=n
for i,n in AU.items():
    p=re.search(r'pp?\. ?[\d–-]+',T[i]['f']); T[i]['f']=n+', em Zweig e Abrams (orgs.), Ao Encontro da Sombra, 1994'+(', '+p[0] if p else '')
# --- Jung, seminário
troca('jab:1',('cul-de-sac 40','cul-de-sac'))
# --- Johnson
troca('jwe:1',('da índia','da Índia'));troca('jwe:3',('seIf','self'));troca('jwe:4',('naquela faça','naquela taça'));troca('jwe:7',('o que á a alma','o que é a alma'));troca('jwe:11',('tornar-mos','tornarmos'));troca('jwe:16',('encorajar. aquele','encorajar aquele'))
# --- Frankl
troca('fsv:1',('transformála','transformá-la'),('(Ge setzm. Éssigkeit)','(Gesetzmässigkeit)'));troca('fsv:2',('A minha frente','À minha frente'));troca('fsv:14',('qual ser concretizada','qual será concretizada'))
# --- Kübler-Ross
for a,b,n in((1,5,'I. Sobre o temor da morte'),(6,7,'III. Primeiro estágio: negação e isolamento'),(8,9,'IV. Segundo estágio: a raiva'),(10,11,'V. Terceiro estágio: barganha'),(12,14,'VI. Quarto estágio: depressão'),(15,18,'VII. Quinto estágio: aceitação'),(19,19,'VIII. Esperança')):
    for k in range(a,b+1): T[f'krm:{k}']['f']='Kübler-Ross, 2017 — '+n
troca('krm:11',('mostravase','mostrava-se'))
# --- Bachelard
BP='Bachelard, 1978 — '
T['bpe:1']['f']=BP+'Introdução';T['bpe:7']['f']=T['bpe:8']['f']=BP+'cap. IV. O ninho';T['bpe:9']['f']=BP+'cap. V. A concha'
troca('bpe:1',('pesquisa» filosóficas','pesquisas filosóficas'),('Aqui. 0 passado','Aqui, o passado'),('imagem, A imagem','imagem. A imagem'),('causai','causal'))
troca('bpe:4',('autovalorização^Ele','autovalorização. Ele'),('ondg_se._WyeM','onde se viveu'));troca('bpe:5',('É 0 primeiro','É o primeiro'),('sem pre','sempre'))
troca('bpe:7',('estava,- por','estava, por'),('consubstanciai','consubstancial'))
troca('bpe:8',('escreve:9 6','escreve:'),('bemestar','bem-estar'))
troca('bpe:9',(' 111 ',' '),(" 1 ' 2 ",' '),('É & formação','É a formação'),('logarítimica','logarítmica'));troca('bpe:10',('se sentira bem','se sentirá bem'))
troca('bpe:11',('najnedita^ão','na meditação'),('contemrjlação','contemplação'),('EJe_fogejloj3bjeto próximo e logo está longe^além, no esjmço do além.1 5 7','Ele foge do objeto próximo e logo está longe, além, no espaço do além.'),('contemplarãojprimeira','contemplação primeira'),('formai como','forma: como'))
troca('bpf:2',(' A PSICANÁLISE DO FOGO ',' '));troca('bpf:3',(' FOGO E RESPEITO. O COMPLEXO DE PROMETEU ',' '));troca('bpf:6',(' FOGO E DEVANEIO. O COMPLEXO DE EMPEDOCLES ',' '),('cremalha\\!','cremalha!'))
troca('bpf:4',('a lenda em si bastante pobre – do pai','a lenda – em si bastante pobre – do pai'))
# --- Bolen
troca('deh:4',('ho- 35 mens','homens'));troca('deh:5',('ou- 88 tros','outros'));troca('deh:6',('ameaçá-lo, Cronos','ameaçá-lo. Cronos'));troca('deh:7',('e 22 belas','e belas'));troca('deh:10',('deuses-Zeus','deuses – Zeus'))
# --- Sontag
for t in D:
    if t['l']=='sfg':
        c=corpo(t['id']); c=re.sub(r'\b([Dd]?e)!(?= ?\w)',r'\1l ',c).replace('el  ','el '); poe(t['id'],c)
troca('sfg:2',('mun do','mundo'),('lascualessuministran','las cuales suministran'));troca('sfg:7',('forograf','fotograf'),('objero','objeto'),('rodas','todas'),('memento morí','memento mori'));troca('sfg:8',('desaparecido--','desaparecido-'))
troca('sfg:10',('(<<es sólo una fotografla»)','(«es sólo una fotografía»)'));troca('sfg:15',('esadependencia','esa dependencia'));troca('sfg:16',('consu mir','consumir'))
# --- Neumann
troca('nec:1',('dq mundo','do mundo'),('qual quer','qualquer'));troca('nec:3',('coma atitude','com a atitude'),('de la ou','dela ou'));troca('nec:4',('Coma formação','Com a formação'));troca('nec:5',('coma totalidade','com a totalidade'))
troca('nec:6',('noRedondo','no Redondo'),('transpessoal mente','transpessoalmente'),('obje t o','objeto'));troca('nec:12',('matriarcal ê uma','matriarcal é uma'));troca('nec:13',('e como inconsciente','e com o inconsciente'))
troca('nec:14',('adjacên cias, comoéo caso','adjacências, como é o caso'),('ex posta','exposta'))
troca('nec:16',('etodo afastamen t o','e todo afastamento'),('para como mundo','para com o mundo'),('Toma-se má','Torna-se má'),('toma-se escuro','torna-se escuro'),('mãe-e-senhora-da-cama,-do-quarto, -do-lar','mãe-e-senhora-da-cama, -do-quarto, -do-lar'),('obomeo ruim','o bom e o ruim'),('quan d o','quando'))
troca('nec:17',('antecipatória é preparatória','antecipatória e preparatória'),('0 mundo','O mundo'));troca('nec:18',('por tanto','portanto'));troca('nec:20',('fazen d o','fazendo'),('fáli co-mágico','fálico-mágico'));troca('nec:21',('ego grupai','ego grupal'));troca('nec:23',('identifica do com','identificado com'));troca('nec:24',('coma mulher','com a mulher'),('epelo','e pelo'))
# --- o que faltava
corta('sti:26','separação seguida de união.')
troca('sti:28',(' Hermes, uma Introdução ',' [...] '),('yugèn ai´tos','ψυχῶν αἴτιος'),('҆ερμα','ἕρμα'),('’rmhs','Ἑρμῆς'))
troca('kim:36',(' (OC 18/1, § 400)',''));troca('kim:32',('individuação alguma”','individuação alguma.'));troca('kim:37',('pensar em mais nada. A analisanda','pensar em mais nada.” A analisanda'))
if '[...]' not in corpo('kim:39')[:70]: erros.append('kim:39')
troca('fsv:19',('auto-determinate','autodeterminante')) if False else None
tira('fsv:12','O sentido do amor Amor é a única','chamada de amor.',' [...] ')
tira('krm:19','O sol formou um veio','“Numa tarde ensolarada”',' [...] ')
tira('jwe:2','1. Robert A. Johnson','(N.T.)')
troca('bpe:7',('diz ele, 9 5 a','diz ele, a'))
c=corpo('bpe:8');k=c.index('9 5 Victor');e=c.index('dade do refúgio',k);poe('bpe:8',c[:k]+c[e:])
tira('bpe:11','1 5 7 Cf. Supervielle','exílio móvel.”')
tira('jab:5','74(N. do T.)','14 de novembro de 1928')
troca('jab:6',('participation mystique 87.','participation mystique.'));tira('jab:6','87Jung considera','21 de novembro de 1928')
tira('jab:9','Sugestão: Com','está atrás.',' [...] ');troca('jab:9',('synopados 102 é','synopados é'),('ater. - um deus','ater - um deus'))
troca('jab:10',('Sombra 104,','Sombra,'))
tira('jab:15','39(N. do T.):','7 de novembro de 1928');troca('jab:19',('mystique 87.','mystique.'))
tira('kvp:9','12. KAST, V.','Göttingen, 1981.');troca('kvp:9',(' Vítima e sombra de vítima ',' '))
troca('kvp:22',(' Rumpelstiltskin – o conto ',' '),(' A demanda excessiva da grandiosidade ',' '))
# --- ligaduras (fi, fim) perdidas no livro de Kast sobre o medo
LG=[('afilosofia','a filosofia'),('dafilosofia','da filosofia'),('ofinito','o finito'),('humanofinito','humano finito'),('da nitude','da finitude'),('vertentefilosófica','vertente filosófica'),('coisasficam','coisas ficam'),('comofigura','como figura'),('umafigura','uma figura'),('definalmente','de finalmente'),('nofinal','no final'),('próprioficaminho','próprio caminho'),('longoficaminho','longo caminho'),('nessesficaminhos','nesses caminhos'),('àficarência','à carência'),('estáficiente','está ciente'),('honra,ficamos','honra, ficamos'),('é o m','é o fim'),('exempli ca','exemplifica'),('repelido sicamente','repelido fisicamente'),('desa a a','desafia a'),('a m de','a fim de'),('con a nas','confia nas'),('simesmo','si-mesmo'),('perdêlo','perdê-lo'),('admitilos','admiti-los')]
us=set()
for t in D:
    if t['l']=='ksm':
        c=corpo(t['id'])
        for a,b in LG:
            c,n=re.subn(r'(?<![\wÀ-ÿ])'+re.escape(a)+r'(?![\wÀ-ÿ])',b,c)
            if n: us.add(a)
        poe(t['id'],c)
if len(us)<len(LG): erros.append(('ksm',[a for a,_ in LG if a not in us]))
if not corpo('ksm:2').startswith('““'): pass
# --- OC 13: §§ inteiros do livro no lugar das paráfrases; números de § e de nota fora
S13=open('dados/fontes/oc13.txt').read()
def curvas(c):
    c=re.sub(r"'([^'\"]{2,60})'",r'‘\1’',c); return re.sub(r'"([^"]*)"',r'“\1”',c)
def limpo13(s): return re.sub(r'\s+',' ',re.sub(r'\[\d+\]','',s)).strip()
def par(n): 
    k=S13.index(f'[{n}] '); return limpo13(S13[k:S13.index(f'[{n+1}] ',k)])
def entre(a,b):
    P=re.sub(r'\s+',' ',S13); k=P.index(a); return limpo13(P[k:P.index(b,k)+len(b)])
NV={1:(par(20),'Wu wei: deixar as coisas acontecerem','§ 20','4.2','o deixar-acontecer do taoismo e de Mestre Eckhart: a consciência que não interfere no processo psíquico'),
 2:(par(33),'A flor de ouro é a luz','§ 33','7.6','a flor de ouro como mandala desenhada por pacientes e lugar germinal de consciência e vida'),
 3:(par(31),'Os mandalas: símbolos da união dos opostos','§ 31','7.6','a união dos opostos se exprime em símbolos; o mandala no Oriente e na Idade Média cristã'),
 4:('[S]'+entre('surge, então, uma personalidade que só','quanto dos felizes.')[1:]+' '+par(68),'O corpo diamantino: a consciência desapegada e a morte como meta','§§ 67–68','6.2','o fruto sagrado e o corpo diamantino como atitude desapegada; a morte como meta da segunda metade da vida'),
 5:(par(67),'O si-mesmo como novo centro da personalidade','§ 67','7.4','o centro de gravidade da personalidade passa do eu para o si-mesmo, entre consciente e inconsciente'),
 6:(entre('E ao dizê-lo adormeci','dilacerou-se e sucumbiu.'),'As visões de Zósimo: o sacerdote sacrificado','§ 86','5.3','Zósimo sonha com o sacerdote Íon, despedaçado e queimado no fogo da arte até tornar-se espírito'),
 7:(entre('a alquimia, a começar pelos tratados','divisão do cadáver'),'A água divina que dissolve e ressuscita','§ 89','5.5','a aqua permanens dos alquimistas, extraída pela tortura do fogo, dissolve os corpos e ressuscita os mortos')}
CL13={8:'4.1',9:'7.4',10:'1.1',11:'1.1',12:'7.4',13:'7.4',14:'7.4',15:'7.4',16:'7.4',17:'7.1',18:'7.1',19:'7.1',20:'7.4',21:'7.1'}
for t in D:
    if t['l']!='oc13': continue
    if t['n'] in NV:
        c,t['tit'],f,k,t['anc']=NV[t['n']]
        if c[-1] not in '.”': c+='.'
        if c[0].islower(): c='['+c[0].upper()+']'+c[1:]
    else:
        c=curvas(re.sub(r'^\[\d+\] ?','',re.sub(r'^“|”$','',t['cit']))); c=re.sub(r'(?<=[\w.,;)”])\[\d+\]','',c); f=t['f'].split(',')[-1].strip(); k=CL13[t['n']]
        if isinstance(t['anc'],list): t['anc']=', '.join(t['anc'])
        c=re.sub(r'^\[\.\.\.\] ','',c)
    t['f']='C. G. Jung, OC 13 — Estudos alquímicos ('+f+')'; t['cls']=CLS[k]; t['uso']='legenda'; poe(t['id'],c)
troca('oc13:17',('Coloca-se porém a tarefa','Coloca-se porém para a biologia humana a tarefa')) if 'Coloca-se porém a tarefa' in corpo('oc13:17') else print('oc13:17 >>',corpo('oc13:17'))
# --- von Franz, Reflexos da Alma: texto conferido nas imagens das páginas
SV=re.sub(r'\s+',' ',open('dados/fontes/vonfranz-reflexos-alma.txt').read())
def vf(a,b,*ps):
    k=SV.index(a); c=SV[k:SV.index(b,k)+len(b)]
    for x,y in ps:
        if x not in c: erros.append(('vf',a[:20],x))
        c=c.replace(x,y)
    return c
SEM=lambda m:f'SEM ENCAIXE ({m})'
NV={1:(vf('Assim, Jung define a projeção','imago dos pais.',('é, imperceptível-e involuntária','é, imperceptível e involuntária'),('exterior! “Vê','exterior. “Vê'),('alguma Coisa','alguma coisa'),('no 10 qual','no qual'),('tranquilo','tranqüilo'),('derque','de que')),'10–11'),
 2:(vf('A identidade arcaica de sujeito e objeto é dominante','espiritual reside nela.',('interior”º O','interior”. O'),('exterior é vice','exterior e vice'),(' ia brincadeira',' na brincadeira'),('mãe é lá filho','mãe e filho'),('se bascia','se baseia')),'14–15'),
 3:(vf('A rigor, O processo de compreensão','fenômeno psíquico extremamente real.',('A rigor, O','A rigor, o'),('etapas.” Como','etapas. Como'),('caso 16 de','caso de'),('idênticas? Uma','idênticas. Uma')),'16–17'),
 4:(vf('Tanto a “perda da alma”','argumentação filosófica.',('homens. À “perda','homens. A “perda'),('Perdese','Perde-se') if 'Perdese' in SV else ('Perde','Perde'),('sentido* Observando','sentido. Observando'),('do Eu. RN) A','do Eu. A'),('recarrega ta isso','recarrega (a isso'),('frequentemente','freqüentemente'),('freglência','freqüência'),('paciente,“ antes','paciente, antes'),('compictamente','completamente'),('tradição, * que','tradição, que')),'35–36'),
 5:(vf('As cinco etapas em que se dá','realidade “metafísica”.',('consequência','conseqüência'),('frequentemente','freqüentemente')),'45')}
PG={6:'55–56',7:'65–67',8:'68–69',9:'72–73',10:'77',11:'82–83',12:'84–85',13:'92–93',14:'96',15:'99',16:'104–105',17:'111',18:'118–119',19:'120',20:'131',21:'139–140',22:'149–150',23:'155–156',24:'159–160',25:'163'}
CV={1:SEM('mecanismo psicológico da projeção'),2:'7.1',3:'7.1',4:SEM('perda da alma e espírito invasor'),5:'7.1',6:'7.4',7:'7.4',8:'7.6',9:'7.6',10:SEM('mana e energia psíquica'),11:'7.4',12:'7.2',13:'7.4',14:'7.4',15:SEM('projeção como revelação do arquétipo'),16:'7.4',17:'4.1',18:'4.1',19:'4.1',20:'4.1',21:'1.1',22:SEM('animus, o guia masculino da alma da mulher'),23:'1.2',24:'5.5',25:'7.2'}
for t in D:
    if t['l']!='vfra': continue
    n=t['n']; c,p=NV[n] if n in NV else (curvas(re.sub(r'^“|”$','',t['cit']) if t['cit'].endswith('”') and not t['cit'].startswith('"') else t['cit']),PG[n])
    t['f']='Marie-Louise von Franz, Reflexos da Alma, '+('pp. ' if '–' in p else 'p. ')+p
    if isinstance(t['cls'],list): t['anc']=', '.join(t['cls'])
    t['cls']=CLS.get(CV[n],CV[n]); t['uso']='legenda'; poe(t['id'],c)
troca('vfra:6',('quatro funções seguintes','quatro funções básicas seguintes'),('cheira etc.;','cheira etc. aquilo que é;'))
troca('vfra:10',('o mana para os melanésios. Como','a mana para os melanésios. [...] Como'),('conceito psicológico de energia.','conceito psicológico de energia e, muito provavelmente, do próprio conceito de energia.'))
troca('vfra:13',('que surge nos sonhos. Entre','que, quando surge nos sonhos, só pode ser compreendido através de um questionamento pormenorizado. Entre'),('de um único grupo. Seguem','de um único grupo (por exemplo, quando em uma companhia de soldados, um indivíduo parece representar simbolicamente para todos o “carneiro de batalhão”, “a sombra”, ou seja, quando todo o grupo vê nele inconscientemente a sua “sombra”). O mesmo vale para grupos maiores. Seguem'),('de uma localidade. E finalmente','de uma localidade, de onde se pode deduzir, por exemplo, que certos mitos ou sagas só ocorrem em determinadas regiões geográficas ou que conteúdos, que parecem pertencer a nações inteiras ou continentes — por exemplo o mito da captura do sol —, aparecem em todo o Oriente, mas não entre nós. E finalmente'))
troca('vfra:14',('estimulando a vida. Jung','estimulando a vida. [...] Jung'));troca('vfra:15',('determinadas formas”','determinadas formas em virtude da projeção”'))
troca('vfra:16',('A observação dos fenômenos','[J]ung supôs que os dois pólos — a matéria e o espírito — desembocavam em um, no sentido da existência de um unus mundus, no qual matéria e espírito, exterior e interior não estão separados. No campo da experiência psíquica, não podemos deixar de salientar uma distinção entre as duas esferas; na esfera das camadas mais profundas do inconsciente coletivo, contudo, elas com certeza não são mais aplicáveis. A observação dos fenômenos'),('do diagrama citado. Desse modo poderíamos completar a concepção de uma escala dos acontecimentos psíquicos. Deveríamos','do diagrama citado [...]. Deveríamos'))
troca('vfra:17',('parece impreterível','parece ser impreterível'),('esse discernimento. Na prática','esse discernimento. [...] Na prática'),('evidente. Tais casos','evidente. [...] Tais casos'),('xamãs ou curandeiros.','xamãs ou curandeiros que mantinham muitos “demônios” subjugados por perto para servir-lhes de “espíritos auxiliares”.'))
troca('vfra:18',('outros corpos. É exatamente','outros corpos. [...] É exatamente'),('se tornam quase vivos','se tornam seres quase vivos'))
troca('vfra:19',('Como vimos, isso vale também para os arquétipos em geral. ',''),('reconhecer o seu aspecto','deter o aspecto'),('em estado nascendi','em statu nascendi'));T['vfra:19']['tit']='O demoníaco: o criativo em statu nascendi, ainda não realizado pelo Eu'
troca('vfra:25',('protetor privado, um observador','protetor privado, um guia individual, um observador'),('e ajudar em caso','e ajudar-nos em caso'))
troca('jab:15',('vudota 43,','vudota,'))
poe('vfra:9',vf('Quando tentamos examinar esta tradição','contínuo e descontínuo.')+' '+corpo('vfra:9'))
poe('vfra:10',vf('Na Física moderna, considera-se o conceito de energia','no interior do sujeito.',('matéria, —','matéria —'))+' '+corpo('vfra:10'))
troca('ens:9',('acendem cigarros: ameaçam','acendem cigarros; ameaçam'));troca('ens:21',('prospectivo bem com um','prospectivo bem como um'),('Ele não viu como suficiente','Ele não viu com suficiente'));troca('ens:25',('autosuficiência','auto-suficiência'),('autoimagem','auto-imagem'))
