# monta kat/parteNN.py a partir de kat/specNN.py: cada citação é copiada da fonte entre a frase inicial e a final
import re,os,sys,importlib.util
D=os.path.dirname(os.path.abspath(__file__))
S=re.sub(r'\s*⟦[^⟧]*⟧\s*',' ',open(os.path.join(D,'..','..','fontes','kast-alma-precisa-de-tempo.txt'),encoding='utf-8').read())
S=re.sub(r'\s+',' ',S)
def cut(a,b):
    i=S.index(a); j=S.index(b,i)+len(b); return S[i:j].strip()
n=sys.argv[1]
sp=importlib.util.spec_from_file_location('s',os.path.join(D,f'spec{n}.py')); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
out=[f"TITULO = {m.TITULO!r}","T = ["]
for tit,cl,res,parts in m.T:
    cit=' [...] '.join(cut(a,b) for a,b in parts)
    out.append(' ('+', '.join(repr(x) for x in (tit,cl,res,'legenda',cit))+'),')
out.append(']'); open(os.path.join(D,f'parte{n}.py'),'w',encoding='utf-8').write('\n'.join(out)+'\n'); print(len(m.T))
