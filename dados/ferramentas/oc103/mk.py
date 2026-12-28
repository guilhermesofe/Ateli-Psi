"""Integra Civilização em transição (C.G. Jung, OC 10/3, Vozes, sigla oc103): recorta as citações de fontes/oc103.txt conforme spec.py; nada é digitado.
O ensaio e o § saem da posição na fonte. Grava src/trechos-livros.json, dados/trechos/<base>.json, o Índice e as ligações.
Uso: python3 -I mk.py [-p] [-w]   (sem -w só confere). Não rodar com -w de novo depois que o Índice ou os textos forem revistos à mão."""
import sys,os,re,json,importlib.util,unicodedata,bisect
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..','..')
SP=os.path.join(D,'spec.py'); sp=importlib.util.spec_from_file_location('s',SP); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
SIG='oc103'; NOME='Civilização em Transição (OC 10/3)'; BASE='civilizacao-em-transicao-oc10-3'; REF='C. G. Jung, OC 10/3 Civilização em transição'; FONTE='oc103.txt'
# A fonte (EPUB da Vozes) não tem marcas ⟦⟧: o ensaio é a linha com o número romano seguida do título; o § é o [n] no começo da linha.
# As notas de rodapé ([n]. ...) e o que vem antes do ensaio I ficam fora do texto corrido. Aspas curvas viram retas para casar com o spec.
X='';INI=[];SEC=[];PI=[];PN=[]
L=[l.rstrip('\n') for l in open(os.path.join(R,'dados','fontes',FONTE),encoding='utf-8')]
L=[l for l in L if l.strip()]
ini=next(i for i in range(len(L)-1) if L[i].strip()=='I' and L[i+1].startswith('Sobre o inconsciente'))
i=ini
while i<len(L):
    l=L[i].strip()
    if l=='Referências': break
    if re.fullmatch(r'[IVXL]+',l) and i+1<len(L):
        INI.append(len(X)); SEC.append(l+' \u2013 '+re.sub(r'\[\*+\]','',L[i+1]).strip()); i+=2; continue
    if re.match(r'\[(\d+|\*+)\]\.',l) : i+=1; continue
    m_=re.match(r'\[(\d{1,3}(?:\.\d{3})?[ab]?)\](?:\[\*+\])?\s*',l)
    if m_: PI.append(len(X)); PN.append(m_.group(1).replace('.','')); l=l[m_.end():]
    l=re.sub(r'\[(\d+|\*+)\]','',l).replace('\u201c','"').replace('\u201d','"')
    X+=l+' '; i+=1
X=re.sub(r' +',' ',X)
def par(a,b):
    i=bisect.bisect_right(PI,a)-1; j=bisect.bisect_right(PI,b)-1
    if i<0: return ''
    return f' (\u00a7 {PN[i]})' if i==j else f' (\u00a7\u00a7 {PN[i]}\u2013{PN[j]})'
m.T=sorted(m.T,key=lambda e:X.find(e[3][0][0]))  # ordem do livro, qualquer que seja a ordem no spec
sec=lambda i:SEC[bisect.bisect_right(INI,i)-1]
novos=[];LIG={'m':{},'s':{}}; tits=set()
for n,(tit,cl,anc,ps,lig,tr) in enumerate(m.T,1):
    cs=[];ini=fim=None
    for a,b in ps:
        if X.count(a)!=1 or X.find(b,X.find(a))<0: print('ERRO',tit,'|',a,X.count(a),'|',b,X.count(b)); continue
        x=X.index(a); y=X.index(b,x)+len(b)
        assert fim is None or x>=fim,tit
        ini=x if ini is None else ini; fim=y; cs.append(X[x:y])
        if y-x>3300: print('longo:',tit,y-x)
    if not cs: continue
    cit=' [...] '.join(cs)
    for a,b in tr:
        if a==b: print('troca nula',tit)
        if a not in cit: print('TROCA',tit,a); continue
        cit=cit.replace(a,b,1)
    cit=re.sub(r'" (?=[,.;])','"',cit.replace(' - ',' – ').replace(' -,',' –,').replace(' -;',' –;').replace(' -.',' –.'))
    if cit.count('\u201c')!=cit.count('\u201d'): print('curvas ímpares:',tit)
    if cit.count('"')%2: print('aspas ímpares:',tit)
    k=[0]
    def asp(_): k[0]+=1; return '\u201c' if k[0]%2 else '\u201d'
    cit=re.sub('"',asp,cit)
    if not(re.match(r'["\u201c\[A-ZÀ-Ú]',cit) and cit[-1] in '.!?"\u201d)'): print('PONTA',tit,cit[:40],cit[-40:])
    for q in re.findall(r'\[\.\.\.\] (.)',cit):
        if not re.match(r'["\u201c\[A-ZÀ-Ú]',q): print('minúscula após corte:',tit)
    assert tit not in tits; tits.add(tit)
    s1,s2=sec(ini),sec(fim-1); assert s1==s2,tit; pp=s1+par(ini,fim-1)
    cls=cl if '. ' in cl else m.C(cl)
    novos.append(dict(id=f'{SIG}:{n}',l=SIG,n=n,tit=tit,cit='\u201c'+cit+'\u201d',f=f'{REF} \u2014 {pp}',cls=cls,anc=anc,uso='legenda'))
    for k_ in lig:
        for z in lig[k_]: LIG[k_].setdefault(z,[]).append(f'{SIG}:{n}')
print(len(novos),'trechos; média',sum(len(t['cit']) for t in novos)//len(novos))
if '-w' not in sys.argv: json.dump(novos,sys.stdout if '-p' in sys.argv else open('/dev/null','w'),ensure_ascii=False,indent=1); sys.exit()
json.dump(novos,open(os.path.join(R,'dados','trechos',BASE+'.json'),'w'),ensure_ascii=False,indent=1)
p=os.path.join(R,'src','trechos-livros.json');TL=json.load(open(p)); TL['trechos']=[t for t in TL['trechos'] if t['l']!=SIG]+novos; TL['livros'][SIG]=NOME
def norm(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c))
lg=0
for v in TL['indice'].values():
    v['t']=[x for x in v['t'] if not x.startswith(SIG+':')]
    for w in v.get('v',[]):
        c=norm(w)
        if len(c)<4 or c in ('homem','pelo'): continue
        rx=re.compile(r'\b'+re.escape(c)+r's?\b')
        for t in novos:
            if rx.search(norm(t['tit'])) and t['id'] not in v['t']: v['t'].append(t['id']); lg+=1
json.dump(TL,open(p,'w'),ensure_ascii=False,separators=(',',':')); print('Índice:',lg)
for k,arq in (('m','mitos'),('s','simbolos')):
    p=os.path.join(R,'src',arq+'-trechos.json'); s=open(p).read(); J=json.loads(s); q=0
    for z,L in LIG[k].items():
        assert z in J,z
        for i in L:
            if i not in J[z]: J[z].append(i); q+=1
    sep=(',',':') if '": [' not in s else None
    open(p,'w').write(json.dumps(J,ensure_ascii=False,separators=sep,indent=1 if s.startswith('{\n ') else None)+('\n' if s.endswith('\n') else '')); print(arq,q)
