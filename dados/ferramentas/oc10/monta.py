"""Monta as partes do OC 10/4 a partir de especificações por §: o texto da citação é copiado da fonte
(dados/fontes/oc10.txt), nunca digitado. Uso: python3 monta.py  (gera parteNN.py a partir de specNN.py)"""
import re,os,glob,importlib.util
D=os.path.dirname(os.path.abspath(__file__))
T=open(os.path.join(D,'..','..','fontes','oc10.txt'),encoding='utf-8').read()
P={}
for m in re.finditer(r'⟦§ (\d+)⟧(.*?)(?=⟦§|⟦c|\Z)',T,re.S):
    s=re.sub(r'-\s*\n\s*','-',m.group(2)); s=re.sub(r'\s*\n\s*',' ',s).strip()
    P[int(m.group(1))]=re.sub(r'\s+',' ',s)
def trecho(a,b,ini=None,fim=None):
    s=' '.join(P[n] for n in range(a,b+1))
    if ini:
        i=s.find(ini); assert i>=0,(a,ini); s=s[i:]
    if fim:
        j=s.find(fim); assert j>=0,(b,fim); s=s[:j+len(fim)]
    return s
def cit(segs):
    out=[]
    for g in segs:
        if isinstance(g,int): g=(g,g)
        out.append(trecho(*g))
    return ' [...] '.join(out)
for f in sorted(glob.glob(os.path.join(D,'spec*.py'))):
    n=re.search(r'spec(\d+)',f).group(1)
    sp=importlib.util.spec_from_file_location('s',f); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    L=[f'TITULO = {m.TITULO!r}','T = [']
    for tit,cl,anc,uso,segs in m.S:
        L.append(f' ({tit!r}, {cl!r}, {anc!r}, {uso!r}, {cit(segs)!r}),')
    L.append(']')
    open(os.path.join(D,f'parte{n}.py'),'w',encoding='utf-8').write('\n'.join(L)+'\n')
    print('parte',n,len(m.S))
