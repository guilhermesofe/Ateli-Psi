"""Gerador genérico de Doc de trechos (OC 3, OC 7/1 e próximos livros sem página impressa).
Fonte do livro: fontes/<arq>.txt com marcas ⟦c Capítulo⟧ e ⟦§ n⟧ (feitas do PDF que o Arthur importou).
Partes: ferramentas/<sigla>/parteNN.py com TITULO e T = [(titulo, classe, ancora, 'legenda'|'base', citacao), ...]
O capítulo e o § não são digitados: saem da posição da citação no livro.
Uso: python3 gen_livro.py <sigla> NN [trecho_inicial] [saida.txt]
"""
import re,sys,os,unicodedata,bisect,importlib.util
D=os.path.dirname(os.path.abspath(__file__))
LIVROS={'oc3':('oc3.txt','OC 3'),'oc81':('oc8-1.txt','OC 8/1'),'oc82':('oc8-2.txt','OC 8/2'),'oc71':('oc7-1.txt','OC 7/1'),'oc72':('oc7-2.txt','OC 7/2')}
def norm(t):
    t=unicodedata.normalize('NFD',t.lower().replace('ﬁ','fi').replace('ﬂ','fl')); t=''.join(c for c in t if not unicodedata.combining(c))
    t=re.sub(r'⟦[^⟧]*⟧','',t); return re.sub(r'[^a-zα-ω]','',t)
def prepara(sigla):
    arq,rot=LIVROS[sigla]; RAW=open(os.path.join(D,'..','fontes',arq),encoding='utf-8').read()
    SRC='';CAP=[];PAR=[]
    for seg in re.split(r'(⟦[^⟧]*⟧)',RAW):
        m=re.fullmatch(r'⟦(c|§) ([^⟧]+)⟧',seg)
        if m: (CAP if m.group(1)=='c' else PAR).append((len(SRC),m.group(2)))
        else: SRC+=norm(seg)
    return SRC,CAP,PAR,rot
CLASSES=set(l.strip() for l in open(os.path.join(D,'classes-arvore-mestre.txt'),encoding='utf-8') if l.strip())
def classe_ok(cl): return cl in CLASSES or bool(re.fullmatch(r'SEM ENCAIXE \(.+\)',cl))
def acha(SRC,c):
    ps=[norm(p) for p in re.split(r'\[\.\.\.\]',c) if norm(p)]
    if not ps: return None,'vazia'
    ini=SRC.find(ps[0])
    while ini>=0:
        q=ini+len(ps[0]); ok=True
        for p in ps[1:]:
            j=SRC.find(p,q)
            if j<0 or j-q>8000: ok=False;break
            q=j+len(p)
        if ok: return ini,None
        ini=SRC.find(ps[0],ini+1)
    falta=[i+1 for i,p in enumerate(ps) if p not in SRC]
    return None,('pedaço(s) não achado(s): '+','.join(map(str,falta))) if falta else 'pedaços fora de ordem ou longe'
def gera(sigla,n,ini):
    SRC,CAP,PAR,rot=prepara(sigla); CP=[p for p,_ in CAP]; PP=[p for p,_ in PAR]
    f=os.path.join(D,sigla,f'parte{n:02d}.py'); sp=importlib.util.spec_from_file_location('p',f); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    T=m.T; nl=sum(len(t)==5 and t[3]=='legenda' for t in T); k=ini; bad=[]
    out=[f"Parte {n:02d} ({m.TITULO})\nTotal da Parte {n:02d}: {len(T)} trechos — {nl} legenda e {len(T)-nl} base.\n"]
    for t in T:
        if len(t)!=5: bad.append((k,'tupla com %d campos'%len(t))); k+=1; continue
        tit,cl,anc,uso,cit=t; pos,mot=acha(SRC,cit); fonte='?'
        if pos is None: bad.append((k,tit,mot))
        else:
            cap=CAP[bisect.bisect_right(CP,pos)-1][1]
            if 'editores' in cap: bad.append((k,tit,'prefácio dos editores não é texto de Jung'))
            i=bisect.bisect_right(PP,pos)-1
            par=f"§ {PAR[i][1]}" if i>=0 and CAP[bisect.bisect_right(CP,PP[i])-1][1]==cap else None
            fonte=f"C. G. Jung, {rot} — {cap}"+(f" ({par})" if par else '')
        if not classe_ok(cl): bad.append((k,tit,'classe fora da árvore: '+cl))
        if uso not in ('legenda','base'): bad.append((k,tit,'uso inválido'))
        out.append(f"\nTrecho {k:02d} — {tit}\nFonte: {fonte}\nClassificação Taxonômica: {cl}\nÂncora editorial (Ateliê Psi): {anc}\nUso: {uso}\nCitação: \"{cit}\"\n")
        k+=1
    return ''.join(out),bad,k
if __name__=='__main__':
    s=sys.argv[1]; n=int(sys.argv[2]); ini=int(sys.argv[3]) if len(sys.argv)>3 else 1
    txt,bad,k=gera(s,n,ini); open(sys.argv[4] if len(sys.argv)>4 else '/dev/stdout','w').write(txt)
    print('ERROS:',bad,'| próximo trecho:',k,file=sys.stderr)
