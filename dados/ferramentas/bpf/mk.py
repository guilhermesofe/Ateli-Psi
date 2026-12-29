"""Integra A psicanálise do fogo (Bachelard, sigla bpf): recorta as citações de fontes/bachelard-psicanalise-fogo.txt conforme spec.py.
Uso: python3 -I mk.py [-p] [-w]   (sem -w só confere)."""
import sys,os,re,json,importlib.util,unicodedata,bisect
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..','..')
SP=os.path.join(D,'spec.py'); sp=importlib.util.spec_from_file_location('s',SP); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
SIG='bpf'; NOME='A psicanálise do fogo (Gaston Bachelard)'; BASE='bachelard-psicanalise-fogo'; REF='Bachelard, 1999'; FONTE='bachelard-psicanalise-fogo.txt'
X='';PGS=[];PG_POS=[];SEC=[];SEC_POS=[]
for l in open(os.path.join(R,'dados','fontes',FONTE),encoding='utf-8'):
    l=l.rstrip('\n')
    if l.startswith('⟦p '):
        try: PGS.append(int(l[3:-1])); PG_POS.append(len(X))
        except: pass
        continue
    if l.startswith('⟦s '): SEC.append(l[3:-1]); SEC_POS.append(len(X)); continue
    if l.startswith('⟦'): continue
    if l: X+=l+' '
def pag(i):
    j=bisect.bisect_right(PG_POS,i)-1
    return PGS[j] if j>=0 else '?'
sec=lambda i:SEC[bisect.bisect_right(SEC_POS,i)-1] if SEC_POS else '?'
novos=[];LIG={'m':{},'s':{}}; tits=set()
for n,(tit,cl,anc,ps,lig,tr) in enumerate(m.T,1):
    cs=[];ini=fim=None
    for a,b in ps:
        ca=X.count(a); cb=X.count(b)
        if ca!=1:
            print(f'ERRO início não-único ({ca}x): {tit} | {a[:60]}')
            continue
        fa=X.find(a); fb=X.find(b,fa)
        if fb<0:
            print(f'ERRO fim não encontrado após início: {tit} | {b[:60]}')
            continue
        x=fa; y=fb+len(b)
        assert fim is None or x>=fim,tit
        ini=x if ini is None else ini; fim=y; cs.append(X[x:y])
        if y-x>5000: print('longo:',tit,y-x)
    if not cs: continue
    cit=' [...] '.join(cs)
    for a,b in tr:
        if a==b: print('troca nula',tit)
        if a not in cit: print('TROCA NÃO ENCONTRADA',tit,a[:60]); continue
        cit=cit.replace(a,b,1)
    cit=re.sub(r'" (?=[,.;])','"',cit.replace(' - ',' – ').replace(' -,',' –,').replace(' -;',' –;').replace(' -.',' –.'))
    if cit.count('\u201c')!=cit.count('\u201d'): print('curvas ímpares:',tit)
    if cit.count('"')%2: print('aspas ímpares:',tit)
    k=[0]
    def asp(_): k[0]+=1; return '\u201c' if k[0]%2 else '\u201d'
    cit=re.sub('"',asp,cit)
    if not(re.match(r'["\u201c\[A-ZÀ-Ú]',cit) and cit[-1] in '.!?\u201d)\u2019'): print('PONTA',tit,cit[:40],'...',cit[-40:])
    for q in re.findall(r'\[\.\.\.\] (.)',cit):
        if not re.match(r'["\u201c\[A-ZÀ-Ú]',q): print('minúscula após corte:',tit)
    assert tit not in tits; tits.add(tit)
    p_=pag(ini); s_=sec(ini)
    novos.append(dict(id=f'{SIG}:{n}',l=SIG,n=n,tit=tit,cit='\u201c'+cit+'\u201d',f=f'{REF}, p. {p_}',cls=cl,anc=anc,uso='legenda'))
    for k_ in lig:
        for z in lig[k_]: LIG[k_].setdefault(z,[]).append(f'{SIG}:{n}')
print(len(novos),'trechos; média',sum(len(t['cit']) for t in novos)//max(len(novos),1))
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
