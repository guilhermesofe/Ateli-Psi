"""OC 7/2 refeito com a regra de legenda (16/12): partes 01–07 (§202–406, legendas novas) e parte08
(trechos antigos mantidos com o mesmo número: Prefácio e nota da culpa prometeica) e parte09
(Apêndice refeito em 24/12, ids a partir de oc72:336; os antigos 222–241 saem e as ligações passam para a legenda que os contém).
Os trechos antigos de §202–406 saem; as ligações deles (Índice, Mitos, Símbolos) passam para a legenda nova
que contém o mesmo texto. Ids novos começam em oc72:242 para não repetir os antigos.
Não rodar integra_livro.py no oc72 (renumeraria tudo). Uso: python3 integra_oc72.py"""
import sys,os,re,json,glob,importlib.util,unicodedata
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..'); sys.path.insert(0,D); import gen_livro
def norm(t):
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if not unicodedata.combining(c)); return re.sub(r'[^a-z]','',t)
def mod(f):
    sp=importlib.util.spec_from_file_location('p',f); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
novos=[]; doc=[]; k=242; mant=[]
for n in range(1,10):
    f=os.path.join(D,'oc72',f'parte{n:02d}.py'); m=mod(f)
    txt,bad,_=gen_livro.gera('oc72',n,k if n!=8 else 1); assert not bad,(n,bad); doc.append(txt)
    fontes=re.findall(r'^Fonte: (.*)$',txt,re.M)
    for i,(t,fo) in enumerate(zip(m.T,fontes)):
        tit,cl,anc,uso,cit=t[:5]
        if n!=8: id_=f'oc72:{k}'; nn=k; k+=1
        else: id_=m.IDS[i]; nn=int(id_.split(':')[1])
        x={'id':id_,'l':'oc72','n':nn,'tit':tit,'cit':'"'+cit+'"','f':fo,'cls':cl,'anc':anc,'uso':uso}
        (novos if n!=8 else mant).append(x)
p=os.path.join(R,'src','trechos-livros.json'); TL=json.load(open(p))
velhos=[t for t in TL['trechos'] if t['l']=='oc72']; manter={x['id'] for x in mant}
NN=[norm(x['cit']) for x in novos]; mapa={}
for x in velhos:
    if x['id'] in manter or x['id'] in {y['id'] for y in novos}: continue
    ps=[norm(s) for s in x['cit'].strip('"').split('[...]') if norm(s)]
    hit=[i for i,c in enumerate(NN) if all(s in c for s in ps)] or [i for i,c in enumerate(NN) if any(s[:150] in c for s in ps)]
    assert hit,(x['id'],x['tit']); mapa[x['id']]=novos[hit[0]]['id']
TL['trechos']=[t for t in TL['trechos'] if t['l']!='oc72']+sorted(mant+novos,key=lambda x:x['n'])
def troca(lst):
    out=[]
    for i in lst:
        j=mapa.get(i,i)
        if j not in out: out.append(j)
    return out
for v in TL['indice'].values(): v['t']=troca(v['t'])
lig=0
for v in TL['indice'].values():
    for w in v.get('v',[]):
        c=gen_livro.norm(w) if False else None
for q,v in TL['indice'].items():
    for w in v.get('v',[]):
        c=unicodedata.normalize('NFD',w.lower()); c=''.join(ch for ch in c if not unicodedata.combining(ch))
        if len(c)<4 or c=='homem': continue
        rx=re.compile(r'\b'+re.escape(c)+r's?\b')
        for t in novos:
            tt=unicodedata.normalize('NFD',t['tit'].lower()); tt=''.join(ch for ch in tt if not unicodedata.combining(ch))
            if rx.search(tt) and t['id'] not in v['t']: v['t'].append(t['id']); lig+=1
json.dump(TL,open(p,'w'),ensure_ascii=False,separators=(',',':'))
for arq in ('mitos-trechos.json','simbolos-trechos.json'):
    q=os.path.join(R,'src',arq); M=json.load(open(q))
    for kk in M: M[kk]=troca(M[kk])
    json.dump(M,open(q,'w'),ensure_ascii=False,separators=(',',':'))
open(os.path.join(R,'dados','fontes','doc-trechos-o-eu-e-o-inconsciente-oc7-2.txt'),'w').write('Trechos — O Eu e o Inconsciente (OC 7/2)\n\n'+'\n'.join(doc))
json.dump(mapa,open(os.path.join(R,'dados','revisao','oc72','mapa-ids-2412.json'),'w'),indent=1)
print('novos',len(novos),'mantidos',len(mant),'trocados',len(mapa),'Índice por título:',lig)
