"""Corrige os textos dos livros da outra sessão (pedido do Arthur: "Corrigir os textos").
Começos e finais que faltavam são tirados direto da fonte (dados/fontes), entre duas âncoras.
Uso: python3 corrige.py [--gravar]"""
import json,re,sys,glob,unicodedata,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from limpa import limpa,vocab,LIV
F=dict(kim='kast-imaginacao',sti='stein-individuacao',kvp='kast-vitima',ksm='kast-sentido-medo',nec='neumann-crianca',rjp='rilke-cartas',faa='fromm-arte-amar',ens='encontro-sombra',fsv='frankl-sentido-vida',krm='kubler-ross-morte',jwe='johnson-we',bpe='bachelard-poetica-espaco',bpf='bachelard-psicanalise-fogo',deh='deuses-e-o-homem',jab='jung-abreacao',sfg='sontag-fotografia')
ARQ='src/trechos-livros.json'
J=json.load(open(ARQ));D=J['trechos'];T={t['id']:t for t in D};V=vocab(D)
ORIG={i:json.dumps(t,ensure_ascii=False) for i,t in T.items()}
CLS={}
for x in open('dados/ferramentas/classes-arvore-mestre.txt').read().split('\n'):
    if x.strip(): CLS.setdefault(x[:x.index(' ')-1],x.strip())
def nz(s):
    o=[];p=[]
    for i,c in enumerate(s):
        for d in unicodedata.normalize('NFKD',c.lower()):
            if d.isalnum(): o.append(d);p.append(i)
    return ''.join(o),p
_f={}
def fonte(l):
    if l not in _f:
        S=re.sub(r'⟦[^⟧]*⟧',' ',open(f'dados/fontes/{F[l]}.txt').read())
        if l=='sti': S=re.sub(r'\[\s*\d+\s*/?\s*\]?',' ',S)
        _f[l]=(S,)+nz(S)
    return _f[l]
erros=[]
def corpo(i): 
    c=T[i]['cit']; return c[1:-1] if c[0]=='“' and c[-1]=='”' else c
def poe(i,c): T[i]['cit']='“'+c.strip()+'”'
def pos_ini(i):
    S,N,P=fonte(T[i]['l']); q=nz(re.sub(r'^\W*\[(\w+)\]',r'\1',corpo(i)))[0]
    k=N.find(q[:45])
    if k<0: k=N.find(q[1:40]); k=k-1 if k>0 else k
    return k
def pos_fim(i):
    S,N,P=fonte(T[i]['l']); q=nz(corpo(i))[0]; k=N.find(q[-45:],max(0,pos_ini(i)))
    return k+45 if k>=0 else -1
def ini(i,a):
    "estende o começo: da âncora a até onde o trecho começa hoje"
    S,N,P=fonte(T[i]['l']); f=pos_ini(i); k=N.rfind(nz(a)[0],0,f+len(nz(a)[0])-1)
    if f<0 or k<0 or f-k>3500: erros.append(('ini',i,k,f)); return
    c=re.sub(r'^\W*\[(\w+)\]',r'\1',corpo(i)); c=re.sub(r'^[“"]+','',c); m=re.match(r'\w+',c)
    # a primeira palavra volta a ser como está no livro
    w=len(nz(m[0])[0]); c=S[P[f]:P[f+w-1]+1]+c[m.end():]
    poe(i,S[P[k]:P[f]]+c)
def fim(i,b,ate=1500):
    "estende o final até o fim da âncora b, com a pontuação do livro"
    S,N,P=fonte(T[i]['l']); f=pos_fim(i); n=nz(b)[0]; k=N.find(n,max(0,f-len(n)))
    if f<0 or k<0 or k-f>ate: erros.append(('fim',i,k,f)); return
    e=P[k+len(n)-1]+1; m=re.match(r'[”"»)]*[.!?…]*[”"»)]*',S[e:]); c=re.sub(r'\W+$','',corpo(i))
    poe(i,c+S[P[f-1]+1:e+m.end()])
def tudo(i,a,b,ate=6000):
    S,N,P=fonte(T[i]['l']); k=N.find(nz(a)[0]); n=nz(b)[0]; e=N.find(n,k)
    if k<0 or e<0 or e-k>ate: erros.append(('tudo',i,k,e)); return
    x=P[e+len(n)-1]+1; m=re.match(r'[”"»)]*[.!?…]*[”"»)]*',S[x:]); poe(i,S[P[k]:x]+m[0])
def corta(i,b):
    "o trecho passa a terminar em b (texto exato já presente)"
    c=corpo(i); k=c.find(b)
    if k<0: erros.append(('corta',i,b)); return
    poe(i,c[:k+len(b)])
def troca(i,*ps):
    for a,b in ps:
        c=corpo(i)
        if a not in c: erros.append(('troca',i,a)); continue
        poe(i,c.replace(a,b))
def tira(i,a,b,por=' '):
    "tira do texto o que vai de a até b (inclusive): nota, cabeçalho"
    c=corpo(i); k=c.find(a); e=c.find(b,k)
    if k<0 or e<0: erros.append(('tira',i,a,b)); return
    poe(i,c[:k].rstrip()+por+c[e+len(b):].lstrip())
# ---------- 1. antes da limpeza
troca('kvp:22',('Unha- de-boi','Unha-de-boi'),('situação- chave','situação-chave')) if 'Unha- de-boi' in corpo('kvp:22') else None
troca('bpe:4',('um .privilégio','um privilégio'))
for t in D:
    if t['l']=='sti': poe(t['id'],re.sub(r'\s*\[\s*\d+\s*\]','',corpo(t['id'])))
# ---------- 2. começos e finais
for i,a in {'sti:2':'Para participar desse imenso projeto','sti:3':'Segundo a concepção de Jung','sti:6':'Para concluir este capítulo','sti:9':'Para Jung pessoalmente','sti:10':'Em Memórias, Sonhos, Reflexões, Jung comenta','sti:11':'Mas o criado recusa','sti:28':'O grande mitógrafo','sti:33':'Em 1939 ministrei','sti:34':'A pergunta que desejo analisar',
 'kvp:5':'Barba Azul é alguém que deve ser','kvp:6':'Agressão vem do latim','kvp:3':'Mas para que serve a barba azul',
 'nec:3':'Por isso, já na fase pré-natal','nec:4':'Damos o nome de','nec:9':'Ao longo do desenvolvimento da criança','nec:10':'Se uma relação primal negativa','nec:15':'Por essa razão','nec:16':'Mas mais','nec:17':'Mas a fantasia','nec:19':'Na mandala da psique','nec:21':'Na dança ritual, o homem','nec:22':'Esse desenvolvimento',
 'faa:2':'O homem é dotado de razão','faa:7':'Além do elemento de dar','faa:8':'O desejo de fusão interpessoal','faa:9':'Por sua própria natureza','faa:10':'O amor fraterno é amor entre iguais',
 'bpe:8':'Aliás, é bastante surpreendente','bpe:10':'Tudo ficará claro','bpf:2':'Assim, talvez não se tenha',
 'krm:9':'A esta altura, o paciente','krm:18':'A Sra. W., cinq','fsv:20':'Quero lembrar, por exemplo','ksm:6':'A angústia revela no Dasein','rjp:6':'Primeiro, quanto à ironia',
 'jab:17':'Os sonhos dos camponeses','jab:20':'Os primitivos africanos, agora','jwe:3':'podemos imaginar uma ilha','sfg:16':'una sociedad llega a ser','kim:30':'O analisando vê o homem-coração','kim:27':'Peço a uma pessoa que tem um sintoma'}.items(): ini(i,a)
for i,b in {'sti:3':'pleno sem um ou outro','sti:9':'panorama contemporâneo do mundo','sti:15':'polaridade de matéria e espírito','kvp:1':'nosso ideal de nós mesmos','kvp:2':'nosso ideal de nós mesmos','kvp:4':'aceitar um espaço proibido','kvp:5':'não podem ser transformadas',
 'bpf:8':'complexo de Empedocles','krm:12':'realizarem muitos sonhos','kim:25':'Totalmente congelado','ksm:8':'realmente é valioso para elas','rjp:10':'a viver as respostas','jab:9':'um dáimon de aspectos contraditórios','jab:10':'ele é um homem sem sombra. E o diabo se vai','jab:12':'sete anos antes algo começou','jwe:8':'como um elemento interno, um símbolo','sfg:4':'la meta de los pintores'}.items(): fim(i,b)
tudo('kim:26','Depois de um longo período de silêncio, ele diz','por isso age com frieza')
tudo('kim:28','Senti uma inquietação muito grande','fazer com ele')
tudo('sfg:12','El límite del conocimiento fotográfico','cínico o humanista')
tudo('sfg:13','La fotografía tiene la deslucida','ha abandonado la carrera')
# ---------- 3. limpeza mecânica
W="A-Za-zÀ-ÿ"
def junta(s):
    tk=s.split(' ');out=[];i=0;fr='a o e é de da do se que em um uma por no na as os'.split()
    while i<len(tk):
        a=tk[i]
        if i+1<len(tk):
            b=tk[i+1];ma=re.match(rf'^(.*?)([{W}]+)$',a);mb=re.match(rf'^([{W}]+(?:-[{W}]+)*)(.*)$',b)
            if ma and mb:
                x,y=ma[2].lower(),mb[1].lower();j=V[x+y]
                if j and x+y not in('ea','oa','ao','aos','da','do','de','as','os') and min(V[x],V[y])*4<j and not(x in fr and V[y]>8):
                    tk[i+1]=a+b;i+=1;continue
        out.append(a);i+=1
    return ' '.join(out)
for t in D:
    if t['l'] in LIV:
        c=limpa(corpo(t['id']).replace('\x0c',''),t['l'],V)
        if t['l']=='nec': c=junta(c);c=re.sub(r'“ ?([^“”]*?) ?”',r'“\1”',re.sub(r'" ?([^"]*?) ?"',r'“\1”',c))
        elif t['l'] not in('sfg',): c=re.sub(r'"([^"]*)"',r'“\1”',c)
        poe(t['id'],c)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'corrige_mao.py')).read())
# ---------- fim
for t in D:
    if t['l'] in LIV:
        c=corpo(t['id']).strip()
        if re.search(r'[\wÀ-ÿ)…\]]$',c) and not c.endswith('…'): c+='.'
        if re.match(r'^[a-zà-ÿ]',c): c='['+c[0].upper()+']'+c[1:]
        poe(t['id'],c)
        if re.fullmatch(r'\d+\.\d+',t['cls']): t['cls']=CLS[t['cls']]
MUD=[i for i,t in T.items() if json.dumps(t,ensure_ascii=False)!=ORIG[i]]
if __name__=='__main__':
    print('mudaram',len(MUD));print('ERROS',*erros,sep='\n')
    if '--gravar' in sys.argv and not erros:
        json.dump(J,open(ARQ,'w'),ensure_ascii=False,separators=(',',':'))
        n=0
        for f in glob.glob('dados/trechos/*.json'):
            d=json.load(open(f))
            if not isinstance(d,list) or not d or d[0].get('l') not in LIV: continue
            for k,x in enumerate(d):
                if x.get('id') in T:
                    y={a:T[x['id']].get(a,b) for a,b in x.items()}
                    if y!=x: d[k]=y;n+=1
            json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)
        print('cópias atualizadas',n)
