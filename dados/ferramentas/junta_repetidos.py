"""Junta trecho que está inteiro dentro de outro do mesmo livro (Arthur, 27/12): fica o mais completo e recebe as ligações do outro
(mitos, símbolos e Índice das obras). Grava também o mapa em dados/revisao/repetidos-juntados-2712.json.
Uso: python3 dados/ferramentas/junta_repetidos.py [-w]"""
import json,re,sys,glob,collections
def le(p): return json.load(open(p,encoding='utf-8'))
def grava(p,d,cru):
    # mantém o formato do arquivo (compacto ou com recuo)
    m=re.match(r'[\[{]\n( +)',cru); s=json.dumps(d,ensure_ascii=False,indent=len(m[1])) if m else json.dumps(d,ensure_ascii=False,separators=(',',':') if '": ' not in cru[:300] else None)
    open(p,'w',encoding='utf-8').write(s+('\n' if cru.endswith('\n') else ''))
B='src/trechos-livros.json'; D=le(B); T=D['trechos']
chave=lambda x: re.sub(r'\W','',x['cit'].lower())
by=collections.defaultdict(list)
for x in T: by[x['l']].append((x['id'],x['n'],chave(x)))
em={}
for v in by.values():
    for a,n,s in v:
        q=[b for b,m,u in v if a!=b and s in u and (s!=u or n<m)]
        if q: em[a]=q
fim={a:[b for b in q if b not in em] for a,q in em.items()}
assert all(fim.values())
def troca(l):
    o=[]
    for i in l:
        for j in fim.get(i,[i]):
            if j not in o: o.append(j)
    return o
print(len(fim),'trechos juntados')
if '-w' in sys.argv:
    cru=open(B,encoding='utf-8').read()
    D['trechos']=[x for x in T if x['id'] not in fim]
    for v in D['indice'].values(): v['t']=troca(v['t'])
    grava(B,D,cru)
    for q in('mitos','simbolos'):
        p=f'src/{q}-trechos.json'; c=open(p,encoding='utf-8').read(); d=json.loads(c); grava(p,{k:troca(v) for k,v in d.items()},c)
    json.dump(fim,open('dados/revisao/repetidos-juntados-2712.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
