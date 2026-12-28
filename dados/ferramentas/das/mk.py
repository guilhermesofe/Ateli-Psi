"""Integra O homem à descoberta da sua alma, de C.G. Jung (Livraria Tavares Martins, Porto, 1975, 2ª ed., trad. Camilo Alves Pais; sigla das): recorta as citações de fontes/das.txt conforme spec.py; nada é digitado.
A seção sai da posição na fonte. Grava src/trechos-livros.json, dados/trechos/<base>.json, o Índice e as ligações.
Uso: python3 -I mk.py [-p] [-w]   (sem -w só confere). Não rodar com -w de novo depois que o Índice ou os textos forem revistos à mão."""
import sys,os,re,json,importlib.util,unicodedata,bisect
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..','..')
SP=os.path.join(D,'spec.py'); sp=importlib.util.spec_from_file_location('s',SP); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
SIG='das'; NOME='O homem à descoberta da sua alma (C.G. Jung)'; BASE='homem-descoberta-alma-jung'; REF='C.G. Jung, O homem à descoberta da sua alma'; FONTE='das.txt'
X='';INI=[];PG=[]
for l in open(os.path.join(R,'dados','fontes',FONTE),encoding='utf-8'):
    l=l.rstrip('\n')
    if l.startswith('⟦s '):
        z=l[3:-1]
        X+='\x01'; PG.append(z); continue
    if l: X+=l+' '
X=re.sub(r'(\w)- (\w)',r'\1\2',X)
# posições dos capítulos medidas depois de juntar as palavras partidas
while '\x01' in X: INI.append(X.index('\x01')); X=X.replace('\x01','',1)
pg=lambda i:PG[bisect.bisect_right(INI,i)-1]
novos=[];LIG={'m':{},'s':{}}; tits=set()
for n,(tit,cl,anc,ps,lig,tr) in enumerate(m.T,1):
    cs=[];ini=fim=None
    for a,b in ps:
        ca=X.count(a)
        if ca!=1:
            print('ERRO',tit,'|',repr(a[:60]),ca,'|',repr(b[:60]),X.count(b)); continue
        x=X.index(a); y=X.index(b,x)+len(b)
        assert fim is None or x>=fim,tit
        ini=x if ini is None else ini; fim=y; cs.append(X[x:y])
        if y-x>3300: print('longo:',tit,y-x)
    if not cs: continue
    cit=' [...] '.join(cs)
    for a,b in tr:
        if a==b: print('troca nula',tit)
        if a.startswith('re:'):  # padrão: tira nota de rodapé ou lixo de OCR que corta a frase
            if not re.search(a[3:],cit): print('TROCA',tit,a); continue
            cit=re.sub(a[3:],b,cit,count=1); continue
        if a not in cit: print('TROCA',tit,a); continue
        cit=cit.replace(a,b,1)
    # limpeza do OCR: marcas de nota (*), hífen partido em duas linhas ("comunica- -nos") e espaços repetidos
    cit=re.sub(r' ?\*+(?=[\s,.;:!?»”)]|$)','',cit); cit=re.sub(r'(\w)- -(\w)',r'\1-\2',cit); cit=re.sub(r'  +',' ',cit).strip()
    if cit[0].islower(): cit='['+cit[0].upper()+']'+cit[1:]
    cit=re.sub(r'" (?=[,.;])','"',cit.replace(' - ',' – ').replace(' -,',' –,').replace(' -;',' –;').replace(' -.',' –.'))
    if cit.count('"')!=cit.count('"'): print('curvas ímpares:',tit)
    if cit.count('"')%2: print('aspas ímpares:',tit)
    k=[0]
    def asp(_): k[0]+=1; return '\u201c' if k[0]%2 else '\u201d'
    cit=re.sub('"',asp,cit)
    if not(re.match(r'["\u201c\[A-ZÀ-Ú]',cit) and cit[-1] in '.!?\u201d)'): print('PONTA',tit,cit[:40],cit[-40:])
    for q in re.findall(r'\[\.\.\.\] (.)',cit):
        if not re.match(r'["\u201c\[A-ZÀ-Ú]',q): print('minúscula após corte:',tit)
    assert tit not in tits; tits.add(tit)
    p=pg(ini)
    p2=pg(fim-1)
    if p!=p2:
        pi=bisect.bisect_right(INI,ini)-1; pf=bisect.bisect_right(INI,fim-1)-1
        if pf==pi+1 and INI[pf]-ini<200: p=PG[pf]
        else: assert False,f'{tit}: ini={p} fim={p2}'
    novos.append(dict(id=f'{SIG}:{n}',l=SIG,n=n,tit=tit,cit='\u201c'+cit+'\u201d',f=f'{REF} \u2014 {p}',cls=cl,anc=anc,uso='legenda'))
    for k_ in ('m','s'):
        for z in lig.get(k_,[]): LIG[k_].setdefault(z,[]).append(f'{SIG}:{n}')
print(len(novos),'trechos; média',sum(len(t['cit']) for t in novos)//len(novos) if novos else 0)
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
