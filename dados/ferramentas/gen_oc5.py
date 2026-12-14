"""Gera as Partes do Doc de trechos do OC 5 (Símbolos da Transformação) e confere cada citação contra fontes/oc5.txt.

Cada parte fica em ferramentas/oc5/parteNN.py com:
    TITULO = "Parte I — II. As duas formas de pensamento"
    T = [(titulo_curto, classe, ancora, 'legenda'|'base', citacao), ...]
    FIX = {'texto corrigido': 'forma errada do livro'}     # opcional: erro de digitação do livro
    OBS = {'trecho da citação': 'Obs. editorial: ...'}     # opcional: a nota sai no trecho que contém a chave
O capítulo, o § e a página NÃO são digitados: saem da posição da citação no livro.
Uso:  python3 gen_oc5.py NN [trecho_inicial] [saida.txt]
"""
import re,sys,os,unicodedata,bisect,importlib.util
D=os.path.dirname(os.path.abspath(__file__))
S=os.path.join(D,'..','fontes')+'/'
def norm(t):
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if not unicodedata.combining(c))
    t=re.sub(r'⟦[^⟧]*⟧','',t)
    return re.sub(r'[^a-zα-ω]','',t)          # dígitos fora: chamadas de nota coladas às palavras
# texto normalizado + marcas de página e § com suas posições
RAW=open(S+'oc5.txt',encoding='utf-8').read()
SRC='';PG=[];PAR=[]
for seg in re.split(r'(⟦[^⟧]*⟧)',RAW):
    m=re.fullmatch(r'⟦(p|§) (\d+)⟧',seg)
    if m:
        (PG if m.group(1)=='p' else PAR).append((len(SRC),int(m.group(2))))
    else: SRC+=norm(seg)
# § só valem em ordem crescente (descarta números soltos que não são parágrafo)
ok=[];ult=0
for pos,n in PAR:
    if ult<n<=ult+12: ok.append((pos,n)); ult=n
PAR=ok; PPOS=[p for p,_ in PAR]; GPOS=[p for p,_ in PG]
CAPS=[(7,None,'Prefácio dos editores'),(11,None,'Prefácio à quarta edição'),(17,None,'Prefácio à terceira edição'),(19,None,'Prefácio à segunda edição'),
(23,'I','I. Introdução'),(27,'I','II. As duas formas de pensamento'),(55,'I','III. Preâmbulo'),(60,'I','IV. O hino ao Criador'),(102,'I','V. O canto da mariposa'),
(149,'II','I. Introdução'),(162,'II','II. Sobre o conceito de libido'),(173,'II','III. A transformação da libido'),(205,'II','IV. O nascimento do herói'),
(246,'II','V. Símbolos da mãe e do renascimento'),(328,'II','VI. A luta pela libertação da mãe'),(364,'II','VII. A dupla mãe'),(461,'II','VIII. O sacrifício'),(513,'II','IX. Epílogo')]
def cap(p):
    c=[x for x in CAPS if x[0]<=p][-1]
    return c[2] if not c[1] else f'Parte {c[1]}, {c[2]}'
def local(pos):
    pg=PG[bisect.bisect_right(GPOS,pos)-1][1]
    i=bisect.bisect_right(PPOS,pos)-1
    if i<0: return pg,(f'§§ 1–{PAR[0][1]-1}' if pg>=23 else None)
    n=PAR[i][1]; prox=PAR[i+1][1] if i+1<len(PAR) else n+1
    return pg,(f'§ {n}' if prox==n+1 else f'§§ {n}–{prox-1}')
FIX={}   # correções de digitação (texto corrigido → livro)
OBS={}
def acha(c):
    """posição da citação no livro, ou (None, motivo). Os pedaços entre [...] têm de vir em ordem e perto."""
    for a,b in FIX.items(): c=c.replace(a,b)
    ps=[norm(p) for p in re.split(r'\[\.\.\.\]',c) if norm(p)]
    if not ps: return None,'vazia'
    ini=SRC.find(ps[0])
    while ini>=0:
        q=ini+len(ps[0]); okk=True
        for p in ps[1:]:
            j=SRC.find(p,q)
            if j<0 or j-q>8000: okk=False;break
            q=j+len(p)
        if okk: return ini,None
        ini=SRC.find(ps[0],ini+1)
    falta=[i for i,p in enumerate(ps) if p not in SRC]
    return None,('pedaço(s) não achado(s): '+','.join(str(i+1) for i in falta)) if falta else 'pedaços fora de ordem ou longe demais'
CLASSES=set(l.strip() for l in open(os.path.join(D,'classes-arvore-mestre.txt'),encoding='utf-8') if l.strip())
def classe_ok(cl): return cl in CLASSES or bool(re.fullmatch(r'SEM ENCAIXE \(.+\)',cl))
def carrega(n):
    f=os.path.join(D,'oc5',f'parte{n:02d}.py')
    sp=importlib.util.spec_from_file_location(f'p{n}',f); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    return m
def gera(n,ini):
    m=carrega(n); T=m.T; out=[]
    FIX.update(getattr(m,'FIX',{})); OBS.update(getattr(m,'OBS',{})); k=ini; nl=sum(t[3]=='legenda' for t in T)
    out.append(f"Parte {n:02d} ({m.TITULO})\nTotal da Parte {n:02d}: {len(T)} trechos — {nl} legenda e {len(T)-nl} base.\n")
    bad=[]
    for t in T:
        if len(t)!=5: bad.append((k,'tupla com %d campos'%len(t))); k+=1; continue
        titulo,cl,anc,uso,cit=t
        pos,mot=acha(cit)
        if pos is None: bad.append((k,titulo,mot)); fonte='?'
        else:
            pg,par=local(pos)
            if pg<11: bad.append((k,titulo,'prefácio dos editores não é texto de Jung'))
            fonte=f"C. G. Jung, OC 5 — {cap(pg)} ({par+', ' if par else ''}p. {pg})"
        if not classe_ok(cl): bad.append((k,titulo,'classe fora da árvore: '+cl))
        if uso not in ('legenda','base'): bad.append((k,titulo,'uso inválido'))
        out.append(f"\nTrecho {k:02d} — {titulo}\nFonte: {fonte}\nClassificação Taxonômica: {cl}\nÂncora editorial (Ateliê Psi): {anc}\nUso: {uso}\nCitação: \"{cit}\"\n"+''.join(o+"\n" for k2,o in OBS.items() if k2 in cit))
        k+=1
    return ''.join(out),bad,k
if __name__=='__main__':
    n=int(sys.argv[1]); ini=int(sys.argv[2]) if len(sys.argv)>2 else 1
    txt,bad,k=gera(n,ini); open(sys.argv[3] if len(sys.argv)>3 else '/dev/stdout','w').write(txt)
    print('ERROS:',bad,'| próximo trecho:',k,file=sys.stderr)
