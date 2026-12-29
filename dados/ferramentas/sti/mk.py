"""Integra Jung e o caminho da individuação, de Murray Stein (Cultrix, sigla sti): recorta as citações de fontes/stein-individuacao.txt conforme spec.py; nada é digitado.
A página sai da posição na fonte. Grava src/trechos-livros.json, dados/trechos/<base>.json, o Índice e as ligações.
Uso: python3 -I mk.py [-p] [-w]   (sem -w só confere). Não rodar com -w de novo depois que o Índice ou os textos forem revistos à mão."""
import sys,os,re,json,importlib.util,unicodedata,bisect
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..','..')
SP=os.path.join(D,'spec.py'); sp=importlib.util.spec_from_file_location('s',SP); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
SIG='sti'; NOME='Jung e o caminho da individuação (Murray Stein)'; BASE='stein-individuacao'; REF='Murray Stein, 2020'; FONTE='stein-individuacao.txt'
X='';INI=[];PG=[]
for l in open(os.path.join(R,'dados','fontes',FONTE),encoding='utf-8'):
    l=l.rstrip('\n')
    if l.startswith('⟦p '): INI.append(len(X)); PG.append(int(l[3:-1])); continue
    if l.startswith('⟦'): continue
    if l: X+=l+' '
pg=lambda i:PG[bisect.bisect_right(INI,i)-1]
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
    if cit.count('"')!=cit.count('"'): print('curvas ímpares:',tit)
    if cit.count('"')%2: print('aspas ímpares:',tit)
    k=[0]
    def asp(_): k[0]+=1; return '\u201c' if k[0]%2 else '\u201d'
    cit=re.sub('"',asp,cit)
    if not(re.match(r'["\[A-ZÀ-Ú]',cit) and cit[-1] in '.!?")'): print('PONTA',tit,cit[:40],cit[-40:])
    for q in re.findall(r'\[\.\.\.\] (.)',cit):
        if not re.match(r'["\[A-ZÀ-Ú]',q): print('minúscula após corte:',tit)
    assert tit not in tits; tits.add(tit)
    p,q=pg(ini),pg(fim-1); par=f'p. {p}' if p==q else f'pp. {p}\u2013{q}'
    novos.append(dict(id=f'{SIG}:{n}',l=SIG,n=n,tit=tit,cit='\u201c'+cit+'\u201d',f=f'{REF} \u2014 {par}',cls=m.C(cl),anc=anc,uso='legenda'))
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
    for z in J:
        J[z]=[x for x in J[z] if not x.startswith(SIG+':')]
    for z,ids in LIG[k].items():
        if z not in J: print('FALTA',arq,z); continue
        J[z]+=ids; q+=len(ids)
    open(p,'w').write(re.sub(r'(?<=\[)\n *| *\n(?=])','',(json.dumps(J,ensure_ascii=False,indent=1)))); print(arq,q)
