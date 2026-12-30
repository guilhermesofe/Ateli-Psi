"""Faz src/palavras-perto.json: para cada palavra do dia a dia pouco presente nos livros, as palavras de sentido próximo que os livros ou as obras têm,
e os erros de escrita comuns com a forma certa ("=" na frente). Usado por src/busca-entende.js.
Fonte: vetores fastText em português do pacote pt_core_news_lg 3.8.0 (Explosion, spaCy; vetores CC0), do GitHub explosion/spacy-models.
Uso: python3 -I faz.py <pasta com w2r.json, vectors.npy e app.json>  (w2r = palavra → linha dos vetores; app.json = textos das obras tirados do app).
Só precisa rodar de novo se quiser refazer a lista: livro novo não exige."""
import json,sys,re,os,collections,unicodedata,numpy as np
D=sys.argv[1];R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
V=np.load(D+'/vectors.npy',mmap_mode='r');w2r=json.load(open(D+'/w2r.json'));A=json.load(open(D+'/app.json'))
sa=lambda s:''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c))
tok=lambda s:re.findall('[a-z]+',sa(s))
TR=[t for t in json.load(open(R+'/src/trechos-livros.json'))['trechos'] if t['l']!='hel']
dl=collections.Counter(w for t in TR for w in set(tok(t['tit']+' '+t['anc']+' '+t['cit'])));do=collections.Counter(w for o in A['o'] for w in set(tok(' '.join(o[:3]))))
rad=lambda w:re.sub(r'(mente|coes|cao|oes|ado|ada|ados|adas|ando|endo|indo|ar|er|ir|os|as|es|o|a|e|s)$','',w)[:7] if len(re.sub(r'(mente|coes|cao|oes|ado|ada|ados|adas|ando|endo|indo|ar|er|ir|os|as|es|o|a|e|s)$','',w))>=4 else w
dr=collections.Counter();[dr.update({rad(w):n}) for w,n in dl.items()]
K={}
for w,i in w2r.items():
    if not re.fullmatch('[a-zà-ú]+',w) or not 3<len(w)<16: continue
    k=sa(w)
    if k not in K or i<K[k][0]: K[k]=(i,w)
alvo=[k for k in K if (dl[k]>=4 or do[k]>=6) and K[k][0]<200000]
E=np.array(V[[K[k][0] for k in alvo]],dtype='f4');E/=np.linalg.norm(E,axis=1,keepdims=True)+1e-9
keys=sorted(k for k in K if K[k][0]<130000 and dr[rad(k)]<25)
print(len(alvo),'alvos',len(keys),'chaves')
def dist1(a,b):
    if abs(len(a)-len(b))>1 or a==b: return False
    i=0
    while i<min(len(a),len(b)) and a[i]==b[i]: i+=1
    j=0
    while j<min(len(a),len(b))-i and a[-1-j]==b[-1-j]: j+=1
    if j<3: return False  # diferença no fim é flexão, não erro
    return max(len(a),len(b))-i-j<=1 or (len(a)==len(b) and len(a)-i-j==2 and a[i]==b[i+1] and a[i+1]==b[i])
FORA={'aborto'} # par ruim ou ofensivo
VZ=set('para pela pelo como mais menos muito quando onde porque sobre entre desde ainda algo nada tudo todo cada esse essa isso isto'.split())
P={};err=0
for s in range(0,len(keys),2000):
    ks=keys[s:s+2000];Q=np.array(V[[K[k][0] for k in ks]],dtype='f4');Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9
    C=Q@E.T;O=np.argpartition(-C,40,axis=1)[:,:40]
    for a,k in enumerate(ks):
        if k in FORA: continue
        o=O[a][np.argsort(-C[a][O[a]])];c=[(alvo[j],float(C[a][j])) for j in o]
        e=[w for w,v in c if v>.6 and dl[k]<3 and do[k]<3 and k[0]==w[0] and dist1(k,w) and dl[w]>=8 and K[w][0]*30<K[k][0]]
        if e: P[k]='='+e[0];err+=1;continue
        ja={rad(k)};r=[]
        for w,v in c:
            if v<.6 or w in VZ or rad(w) in ja or w[:5]==k[:5]: continue
            ja.add(rad(w));r.append(w)
            if len(r)==5: break
        if len(r)>1 or (r and c[0][1]>.7): P[k]=' '.join(r)
txt=json.dumps(P,ensure_ascii=False,separators=(',',':'));open(R+'/src/palavras-perto.json','w').write(txt);print(len(P),err,len(txt)//1024,'KB')
for w in 'cachorro pelada celular narcisista toxico impostor inconciente ansiedadde fraude dinheiro namorado ex chefe emprego demitido internet autoestima timidez estudar vestibular gravidez aborto tatuagem academia dieta gorda magra feia ciumento cansada exausta sobrecarregada casar separei traido corno sogra enteado adotado escola bullying lendo dormindo barriga chorando praia chuva carro dirigir perseguida afogar'.split(): print(w,dl[w],P.get(w))
print([ (k,v) for k,v in P.items() if v[0]=='='])
