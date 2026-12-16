"""OC 12, revisão 16/12 (regra da legenda): trechos curtos (<350), que começam por um referente de fora
ou que terminam no meio da frase passam a ser o(s) parágrafo(s) inteiro(s) do livro (fontes/oc12.txt).
Sonho + comentário vão juntos. Notas de rodapé [n] saem do texto. Uso: python3 oc12_legendas_inteiras.py"""
import re,json,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..')
def norm(t):
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if not unicodedata.combining(c))
    t=re.sub(r'\[[\d*]+\]','',t); return re.sub(r'[^a-z0-9α-ω]','',t)
REF=r'(Isso|Isto|Este|Esta|Esse|Essa|Estes|Estas|Ele|Ela|Eles|Elas|Tal|Tais|Aquilo|Assim|Por isso|Daí|Dessa|Desse|Deste|Desta|Nesse|Neste|Nessa|Nesta|Também|Mas|Entretanto|Contudo|Portanto|Pois|O processo|O sonho)\b'
P=[];lin=open(os.path.join(R,'dados','fontes','oc12.txt'),encoding='utf-8').read().split('\n');prev='';cap=False
HEAD=r'\s*(SONHO|IMPRESS|VIS[ÃA]O|[IVX]+\. |\d+\. [A-ZÁÉÓ“]|Fig\. \d|[A-H]\. [A-ZÁÉÓ“]|Epílogo|Parte )'
for l in lin:
    s=l.strip()
    if not s: continue
    m=re.match(r'\[(\d+)\] (.*)',l)
    if m:
        P.append({'n':int(m.group(1)),'t':m.group(2).strip(),'sonho':bool(re.match(r'\s*(SONHO|IMPRESS|VIS[ÃA]O)',prev))}); cap=False
    elif re.match(r'\[\d+\]\.',l): cap=True
    elif re.match(HEAD,l): cap=True
    elif P and not cap: P[-1]['t']+=' '+s
    elif cap and len(s)>200 and P: cap=False; P[-1]['t']+=' '+s
    prev=s
for p in P: p['N']=norm(p['t'])
def acha(s):
    for i,p in enumerate(P):
        if s in p['N']: return i
    return None
TL=json.load(open(os.path.join(R,'src','trechos-livros.json')))
mud=[];falha=[]
for x in TL['trechos']:
    if x['l']!='oc12': continue
    c=x['cit'].strip('"').strip()
    alvo=len(c)<350 or re.match(REF,c) or not re.search(r'[.!?…”"»)\]]$',c)
    if not alvo: continue
    ps=[norm(s) for s in c.split('[...]') if norm(s)]
    a=next((acha(ps[0][:k]) for k in (60,30,20) if acha(ps[0][:k]) is not None),None); b=next((acha(ps[-1][-k:]) for k in (60,30,20) if acha(ps[-1][-k:]) is not None),None)
    if a is None or b is None or b<a: falha.append(x['id']); continue
    if P[a]['sonho']: b=max(b,a+1)
    elif a>0 and P[a-1]['sonho']: a-=1
    if re.match(REF,P[a]['t']) and a>0 and not P[a]['sonho']:
        a-=1
        if a>0 and P[a-1]['sonho']: a-=1
    novo=' '.join(re.sub(r'\[\d+\]','',P[i]['t']).strip() for i in range(a,b+1))
    novo=re.sub(r'\s+',' ',novo)
    if novo!=c:
        sec=f"§ {P[a]['n']}" if a==b else f"§§ {P[a]['n']}–{P[b]['n']}"
        x['f']=re.sub(r'\(§[^)]*\)$',f'({sec})',x['f']); x['cit']='"'+novo+'"'; mud.append((x['id'],len(c),len(novo)))
json.dump(TL,open(os.path.join(R,'src','trechos-livros.json'),'w'),ensure_ascii=False,separators=(',',':'))
print('mudados',len(mud),'falhas',falha); print(mud)

# Depois de inteirar, trechos que ficaram com o mesmo texto viram um só (o de número menor);
# as ligações do outro (Índice, Mitos, Símbolos) passam para ele.
def nn(t):
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if not unicodedata.combining(c)); return re.sub(r'[^a-z0-9]','',t)
vis={};mapa={}
for x in sorted([t for t in TL['trechos'] if t['l']=='oc12'],key=lambda t:t['n']):
    k=nn(x['cit'])
    if k in vis: mapa[x['id']]=vis[k]
    else: vis[k]=x['id']
TL['trechos']=[t for t in TL['trechos'] if t['id'] not in mapa]
def troca(lst):
    out=[]
    for i in lst:
        j=mapa.get(i,i)
        if j not in out: out.append(j)
    return out
for v in TL['indice'].values(): v['t']=troca(v['t'])
json.dump(TL,open(os.path.join(R,'src','trechos-livros.json'),'w'),ensure_ascii=False,separators=(',',':'))
for arq in ('mitos-trechos.json','simbolos-trechos.json'):
    q=os.path.join(R,'src',arq); M=json.load(open(q))
    for kk in M: M[kk]=troca(M[kk])
    json.dump(M,open(q,'w'),ensure_ascii=False,separators=(',',':'))
json.dump(mapa,open(os.path.join(R,'dados','revisao','oc12-juntados-1612.json'),'w'),indent=1)
print('juntados',mapa)
