"""Integra "Resposta a Jó" (OC 11/4, sigla oc114): recorta as citações de fontes/oc11-4.txt conforme spec.py; nada é digitado.
Capítulo e § saem da posição do parágrafo na fonte. Grava src/trechos-livros.json, dados/trechos/<base>.json, o Índice e as ligações a mitos e símbolos.
Uso: python3 -I mk.py [-w]   (sem -w só confere). Não rodar com -w de novo depois que o Índice ou os textos forem revistos à mão."""
import sys,os,re,json,importlib.util,unicodedata
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..','..')
SP=os.path.join(D,'spec.py'); sp=importlib.util.spec_from_file_location('s',SP); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
SIG='oc114'; NOME='Resposta a Jó (OC 11/4)'; BASE='resposta-a-jo-oc11-4'
PAR={};CAP={};SEC={};c='';sec='';i=0
for l in open(os.path.join(R,'dados','fontes','oc11-4.txt'),encoding='utf-8'):
    l=l.rstrip('\n')
    if l.startswith('⟦c '): c=l[3:-1]; continue
    if l.startswith('⟦§ '): sec=l[3:-1]; continue
    if not l: continue
    i+=1
    if i==11: i=12  # a numeração de leitura pulou a nota do prefácio
    PAR[i]=l; CAP[i]=c; SEC[i]=sec
novos=[];LIG={'m':{},'s':{}}; tits=set()
for n,(tit,cl,anc,ps,lig,tr) in enumerate(m.T,1):
    cit='';ant=None;caps=[];ks=[]
    for p in ps:
        i,a,b=p if isinstance(p,tuple) else (p,'',''); s=PAR[i]
        for q in (a,b): assert not q or s.count(q)==1,(tit,i,q,s.count(q))
        x=s.index(a) if a else 0; y=s.index(b,x)+len(b) if b else len(s)
        j=ant and i==ant[0]+1 and ant[1] and x==0
        cit+=('' if not ant else ' ' if j else ' [...] ')+s[x:y]; ant=(i,y==len(s)); caps.append(CAP[i]); ks.append(SEC[i])
    for a,b in tr: assert cit.count(a)>=1,(tit,a); cit=cit.replace(a,b,1)
    assert re.match(r'[“\[A-ZÀ-Ú]',cit) and cit[-1] in '.!?”)',(tit,cit[:40],cit[-40:])
    for q in re.findall(r'\[\.\.\.\] (.)',cit):
        if not re.match(r'[“\[A-ZÀ-Ú]',q): print('minúscula após corte:',tit)
    assert tit not in tits; tits.add(tit)
    caps=list(dict.fromkeys(caps)); assert len(caps)==1,tit; par='§ '+ks[0] if ks[0]==ks[-1] else '§§ '+ks[0]+'–'+ks[-1]
    cap=caps[0]; ROM='Ao leitor benévolo' if cap.startswith('Ao') else 'Introdução' if cap.startswith('Resposta') else cap[5:]
    novos.append(dict(id=f'{SIG}:{n}',l=SIG,n=n,tit=tit,cit='"'+cit+'"',f=f'C. G. Jung, OC 11/4 Resposta a Jó — {ROM} ({par})',cls=m.C(cl),anc=anc,uso='legenda'))
    for k in lig:
        for z in lig[k]: LIG[k].setdefault(z,[]).append(f'{SIG}:{n}')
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
