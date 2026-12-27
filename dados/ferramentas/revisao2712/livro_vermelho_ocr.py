"""Livro Vermelho (sigla lib): desfaz erros de leitura do OCR nas legendas antigas: palavras coladas ou partidas,
número de nota no meio do texto, nome grego lido como letra latina, e as 6 que começavam ou acabavam cortadas
(ficam só as frases inteiras). Nenhuma palavra é acrescentada. Uso: python3 -I livro_vermelho_ocr.py [-w]"""
import json,os,re,sys
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..','src','trechos-livros.json')
raw=open(P,encoding='utf-8').read(); D=json.loads(raw)
PAL='''campofértil>campo fértil|queproduz>que produz|efértil>e fértil|maisfácil>mais fácil|dapressão>da pressão|quefique>que fique|sentirfalta>sentir falta|nãofordes>não fordes|sefazer>se fazer|éesta>é esta|éa>é a|éum>é um|aporta>a porta|espertofores>esperto fores|Ubertar>libertar|Portantofazei>Portanto fazei|depobreza>de pobreza|terdesparte>terdes parte|mesmojá>mesmo já|elapodiafalar>ela podia falar|dapessoa>da pessoa|defora>de fora|quejá>que já|depobres>de pobres|teufilho>teu filho|ofilhode>o filho de|umfruto>um fruto|olhosficaram>olhos ficaram|novafagulha>nova fagulha|dofogo>do fogo|teusfiéis>teus fiéis|nagagueira>na gagueira|raizElias>raiz. Elias|mãeprimitiva>mãe primitiva|aglória>a glória|eforça>e força|emfogo>em fogo|serglorioso>ser glorioso|depoder>de poder|eufalo>eu falo|defogo>de fogo|Bebifogo>Bebi fogo|descipelos>desci pelos|aface>a face|desejojubiloso>desejo jubiloso|ofogo>o fogo|Ofogo>O fogo|cegoficará>cego ficará|mesmofogo>mesmo fogo|Umfogo>Um fogo|efria>e fria|égrande>é grande|sofremfrio>sofrem frio|suaprofunda>sua profunda|quegravitam>que gravitam|queprotege>que protege|opastor>o pastor|empastos>em pastos|eguarda>e guarda|horasfestivas>horas festivas|umaparturiente>uma parturiente|lheparece>lhe parece|separece>se parece|najuventude>na juventude|aofogo>ao fogo|ospovos>os povos|teprocuramosjunto>te procuramos junto|teprocuramos>te procuramos|teufogo>teu fogo|ofrio>o frio|novãmente>novamente|poios>polos|fiii>fui|OIAHMQN>ΦΙΛΗΜΩΝ|BAYKIE>ΒΑΥΚΙΣ|acresentei>acrescentei|locí>loci'''
PAL=[x.split('>') for x in PAL.split('|')]
LIT={18:[('contra e le 10 2."','contra ele."')],19:[('talvez u m louco','talvez um louco'),('da m inha porta','da minha porta'),('recolhe m inha','recolhe minha'),('civil"10 4."','civil"."')],14:[('os 2$ dias','os 25 dias')],
24:[('à m ort e','à morte'),('da vid a14 2.','da vida.')],25:[('de Deu s14 6.','de Deus.'),('não. D a fund','não. Da fund'),('meu Deu s14 9.','meu Deus.')],28:[('do san t o16 0 -','do santo -')],
29:[('vossosl \\ Quem','vossos. Quem')], # sinal ilegível depois de "vossos": a pontuação fica por conferir no livro
30:[('de u m vulcão','de um vulcão'),('entra n a cratera','entra na cratera')],31:[('prévio16 7 são o Prom eteu','prévio são o Prometeu')],32:[('mãe-terra n ut riz','mãe-terra nutriz'),('Un s preferem','Uns preferem')],
35:[('"°Não','"Não'),('de u m esforço','de um esforço'),('ape- [...] sar disso','apesar disso'),('de t eu si-m esm o,','de teu si-mesmo,'),('e m ou t r a pessoa','em outra pessoa'),('tu te t orn arás','tu te tornarás')],
40:[('é t am bém','é também'),('manifesta n ele','manifesta nele'),('o de m enos','o de menos')],41:[('ao cam in h o','ao caminho')],43:[('cada u m.','cada um.'),('O u tua','Ou tua')],44:[('se in - terponha entre n ós','se interponha entre nós')],
58:[('pois j rodas','pois rodas')],66:[('%ajxaÀecov','χαμαιλέων')]}
C={}
for t in D['trechos']:
    if t['l']!='lib': continue
    n=int(t['id'].split(':')[1]); s=a=t['cit']
    for x,y in PAL: s=re.sub(r'(?<![\wÀ-ú])'+x+r'(?![\wÀ-ú])',y,s)
    for x,y in LIT.get(n,[]):
        if x not in s: print('NÃO ACHEI',n,x); continue
        s=s.replace(x,y)
    s=re.sub(r'(?<=[\wÀ-ú]) (?=[,;.!?:](?:\s|"|$))','',s); s=re.sub(r'(?<=[a-zà-ú])([!?;,])(?=[A-Za-zÀ-ú])',r'\1 ',s); s=re.sub(r'\bafim de\b','a fim de',s)
    def corta(fim=None,ini=None):
        global s
        if fim: assert s.count(fim)==1,(n,fim); s=s[:s.index(fim)+len(fim)]+'"'
        if ini: assert s.count(ini)==1,(n,ini); s='"'+s[s.index(ini):]
    if n==7: corta(fim='o caminho daquele que vem.')
    if n==27: corta(fim='Eles sofrem do não poder como tu.')
    if n==33: corta(fim='seu próprio pensar.')
    if n==36: corta(fim='a liberdade do atar e desatar.')
    if n==39: corta(ini='Se estás irritado contra teu irmão')
    if n==40: corta(ini='Quando te diriges ao pensar')
    if s!=a: C[t['id']]=(a,s); t['cit']=s
print(len(C),'legendas corrigidas')
if '-w' in sys.argv: open(P,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,separators=(',',':')))
else: json.dump(C,open('/tmp/claude-0/s/888870956872/scratchpad/lib.json','w'),ensure_ascii=False)
