"""Integra A vida simbólica (C.G. Jung, OC 18/1, Vozes, sigla oc181): recorta as citações de fontes/oc181.txt conforme spec.py; nada é digitado.
O capítulo sai da posição na fonte (marcadores ⟦s ...⟧). Grava src/trechos-livros.json, dados/trechos/<base>.json, o Índice e as ligações.
Uso: python3 -I mk.py [-p] [-w]   (sem -w só confere). Não rodar com -w de novo depois que o Índice ou os textos forem revistos à mão."""
import sys,os,re,json,importlib.util,unicodedata,bisect
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..','..')
SP=os.path.join(D,'spec.py'); sp=importlib.util.spec_from_file_location('s',SP); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
SIG='oc181'; NOME='A vida simbólica (C.G. Jung)'; BASE='vida-simbolica-jung'; REF='C.G. Jung, A vida simbólica (OC 18/1)'; FONTE='oc181.txt'
X='';INI=[];SEC=[]
CAP={'Prefácio dos editores':'Prefácio',
     'I – Primeira conferência':'I – Primeira conferência',
     'I – Discussão da primeira conferência':'I – Discussão da primeira conferência',
     'I – Segunda conferência':'I – Segunda conferência',
     'I – Discussão da segunda conferência':'I – Discussão da segunda conferência',
     'I – Terceira conferência':'I – Terceira conferência',
     'I – Discussão da terceira conferência':'I – Discussão da terceira conferência',
     'I – Quarta conferência':'I – Quarta conferência',
     'I – Discussão da quarta conferência':'I – Discussão da quarta conferência',
     'I – Quinta conferência':'I – Quinta conferência',
     'I – Discussão da quinta conferência':'I – Discussão da quinta conferência',
     'II – Símbolos e interpretação dos sonhos':'II – Símbolos e interpretação dos sonhos',
     'III – A vida simbólica':'III – A vida simbólica',
     'IV – Sobre o ocultismo':'IV – Sobre o ocultismo',
     'V – Psicogênese das doenças mentais':'V – Psicogênese das doenças mentais',
     'VI – Freud e a psicanálise':'VI – Freud e a psicanálise'}
for l in open(os.path.join(R,'dados','fontes',FONTE),encoding='utf-8'):
    l=l.rstrip('\n')
    if l.startswith('⟦s '):
        s=l[3:-1]; INI.append(len(X)); SEC.append(CAP.get(s,s)); continue
    if l.startswith('⟦'): continue
    if l: X+=l+' '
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
        if a.startswith('re:'):
            if not re.search(a[3:],cit): print('TROCA',tit,a); continue
            cit=re.sub(a[3:],b,cit,count=1); continue
        if a not in cit: print('TROCA',tit,a); continue
        cit=cit.replace(a,b,1)
    cit=cit.replace('\u00ad','')  # hífen invisível da fonte (quan\u00addo)
    cit=re.sub(r' ?\[(\d[\d.]*[a-z]?(\[\*\])?|\*+)\]','',cit).strip()  # tira os números de § e as chamadas de nota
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
    s1,s2=sec(ini),sec(fim-1); par=s1 if s1==s2 else f'{s1}\u2013{s2}'
    cls=cl if '. ' in cl else m.C(cl)
    novos.append(dict(id=f'{SIG}:{n}',l=SIG,n=n,tit=tit,cit='\u201c'+cit+'\u201d',f=f'{REF} \u2014 {par}',cls=cls,anc=anc,uso='legenda'))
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
