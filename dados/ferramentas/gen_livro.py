"""Gerador genérico de Doc de trechos (OC 3, OC 7/1 e próximos livros sem página impressa).
Fonte do livro: fontes/<arq>.txt com marcas ⟦c Capítulo⟧ e ⟦§ n⟧ (feitas do PDF que o Arthur importou).
Partes: ferramentas/<sigla>/parteNN.py com TITULO e T = [(titulo, classe, ancora, 'legenda', citacao), ...]
O capítulo e o § não são digitados: saem da posição da citação no livro.
Uso: python3 gen_livro.py <sigla> NN [trecho_inicial] [saida.txt]
"""
import re,sys,os,unicodedata,bisect,importlib.util
D=os.path.dirname(os.path.abspath(__file__))
LIVROS={'oc3':('oc3.txt','OC 3'),'oc81':('oc8-1.txt','OC 8/1'),'oc82':('oc8-2.txt','OC 8/2'),'oc71':('oc7-1.txt','OC 7/1'),'oc72':('oc7-2.txt','OC 7/2'),
       'oc10':('oc10.txt','OC 10/4'),'oc15':('oc15.txt','OC 15'),
       'oc92':('oc9-2.txt','OC 9/2'),
       'bach':('agua-e-sonhos.txt','A Água e os Sonhos','Gaston Bachelard'),
       'oc161':('oc16-1.txt','OC 16/1'),
       'nise':('nise-jung.txt','Jung: Vida e Obra','Nise da Silveira'),
       'oc111':('oc11-1.txt','OC 11/1'),
       'vfa':('vonfranz-alquimia-imaginacao-ativa.txt','Alquimia e a Imaginação Ativa','Marie-Louise von Franz'),
       'kast':('kast-sombra.txt','A Sombra em Nós','Verena Kast'),
       'kast2':('kast-conflitos.txt','O Significado dos Conflitos','Verena Kast'),
       'edi':('edinger-ego-e-arquetipo-conferido.txt','Ego e Arquétipo','Edward F. Edinger'),
       'vfp':('von-franz-puer-aeternus.txt','Puer Aeternus','Marie-Louise von Franz'),
       'kat':('kast-alma-precisa-de-tempo.txt','A alma precisa de tempo','Verena Kast'),
       'kal':('kast-luto-conferido.txt','Luto','Verena Kast'),
       'oc182':('oc18-2.txt','OC 18/2 A Vida Simbólica')}
# Terceiro campo (opcional) = autor da Fonte; sem ele, "C. G. Jung".
# oc10 e oc15: o repositório é privado desde 16/12, então fontes/oc10.txt e fontes/oc15.txt podem ir para o repositório (saíram do .gitignore).
# Marca ⟦p n⟧ = início da página n do livro (quando a edição não tem §); vira "p. n" ou "pp. n–m" na Fonte.
def norm(t):
    t=unicodedata.normalize('NFD',t.lower().replace('ﬁ','fi').replace('ﬂ','fl')); t=''.join(c for c in t if not unicodedata.combining(c))
    t=re.sub(r'⟦[^⟧]*⟧','',t); return re.sub(r'[^a-zα-ω]','',t)
def prepara(sigla):
    arq,rot=LIVROS[sigla][:2]; RAW=open(os.path.join(D,'..','fontes',arq),encoding='utf-8').read()
    SRC='';CAP=[];PAR=[];PAG=[]
    for seg in re.split(r'(⟦[^⟧]*⟧)',RAW):
        m=re.fullmatch(r'⟦(c|§|p) ([^⟧]+)⟧',seg)
        if m: {'c':CAP,'§':PAR,'p':PAG}[m.group(1)].append((len(SRC),m.group(2)))
        else: SRC+=norm(seg)
    gera.PAG=PAG
    return SRC,CAP,PAR,rot
CLASSES=set(l.strip() for l in open(os.path.join(D,'classes-arvore-mestre.txt'),encoding='utf-8') if l.strip())
def classe_ok(cl): return cl in CLASSES or bool(re.fullmatch(r'SEM ENCAIXE \(.+\)',cl))
# distância máxima entre os pedaços de uma citação; em 'kal' é maior porque a apresentação de Elena e Georg abre cada sonho da série
LONGE={'kal':60000}
def acha(SRC,c,longe=8000):
    ps=[norm(p) for p in re.split(r'\[\.\.\.\]',c) if norm(p)]
    if not ps: return None,'vazia'
    ini=SRC.find(ps[0])
    while ini>=0:
        q=ini+len(ps[0]); ok=True
        for p in ps[1:]:
            j=SRC.find(p,q)
            if j<0 or j-q>longe: ok=False;break
            q=j+len(p)
        if ok: return ini,None
        ini=SRC.find(ps[0],ini+1)
    falta=[i+1 for i,p in enumerate(ps) if p not in SRC]
    return None,('pedaço(s) não achado(s): '+','.join(map(str,falta))) if falta else 'pedaços fora de ordem ou longe'
def acha_fim(SRC,c):
    ps=[norm(p) for p in re.split(r'\[\.\.\.\]',c) if norm(p)]; ini,_=acha(SRC,c,60000); q=ini
    for p in ps: q=SRC.find(p,q)+len(p)
    return q
def gera(sigla,n,ini):
    SRC,CAP,PAR,rot=prepara(sigla); CP=[p for p,_ in CAP]; PP=[p for p,_ in PAR]
    f=os.path.join(D,sigla,f'parte{n:02d}.py'); sp=importlib.util.spec_from_file_location('p',f); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    T=m.T; nl=sum(len(t) in (5,6) and t[3]=='legenda' for t in T); k=ini; bad=[]
    out=[f"Parte {n:02d} ({m.TITULO})\nTotal da Parte {n:02d}: {len(T)} trechos — {nl} legenda e {len(T)-nl} base.\n"]
    for t in T:
        if len(t) not in (5,6): bad.append((k,'tupla com %d campos'%len(t))); k+=1; continue
        tit,cl,anc,uso,cit=t[:5]; pos,mot=acha(SRC,cit,LONGE.get(sigla,8000)); fonte='?'
        if pos is None: bad.append((k,tit,mot))
        else:
            cap=CAP[bisect.bisect_right(CP,pos)-1][1]
            if 'editores' in cap: bad.append((k,tit,'prefácio dos editores não é texto de Jung'))
            i=bisect.bisect_right(PP,pos)-1
            par=f"§ {PAR[i][1]}" if i>=0 and CAP[bisect.bisect_right(CP,PP[i])-1][1]==cap else None
            if par and sigla in ('oc10','oc15','oc92','oc161','oc111','oc182'):
                j=bisect.bisect_left(PP,acha_fim(SRC,cit))-1
                if j>i: par=f"§§ {PAR[i][1]}–{PAR[j][1]}"
            PAG=gera.PAG; pg=None
            if PAG and not par:
                fim=pos+len(norm(cit.split('[...]')[0])) if '[...]' not in cit else acha_fim(SRC,cit)
                PP2=[p for p,_ in PAG]; a=PAG[max(bisect.bisect_right(PP2,pos)-1,0)][1]; b=PAG[max(bisect.bisect_left(PP2,fim)-1,0)][1]
                pg=f"p. {a}" if a==b else f"pp. {a}–{b}"
            aut=LIVROS[sigla][2] if len(LIVROS[sigla])>2 else 'C. G. Jung'
            fonte=f"{aut}, {rot} — {cap}"+(f" ({par})" if par else (f" ({pg})" if pg else ''))
        if not classe_ok(cl): bad.append((k,tit,'classe fora da árvore: '+cl))
        if uso!='legenda': bad.append((k,tit,'só existe legenda (22/12): não há mais base'))
        out.append(f"\nTrecho {k:02d} — {tit}\nFonte: {fonte}\nClassificação Taxonômica: {cl}\nÂncora editorial (Ateliê Psi): {anc}\nUso: {uso}\nCitação: \"{cit}\"\n"+(f"Obs. editorial: {t[5]}\n" if len(t)==6 else ''))
        k+=1
    return ''.join(out),bad,k
if __name__=='__main__':
    s=sys.argv[1]; n=int(sys.argv[2]); ini=int(sys.argv[3]) if len(sys.argv)>3 else 1
    txt,bad,k=gera(s,n,ini); open(sys.argv[4] if len(sys.argv)>4 else '/dev/stdout','w').write(txt)
    print('ERROS:',bad,'| próximo trecho:',k,file=sys.stderr)
