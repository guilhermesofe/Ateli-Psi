"""Monta parteNN.py e a fonte de "Luto" (Verena Kast) a partir do texto do EPUB, com parágrafos numerados.
A citação é recortada do livro, nunca digitada. A fonte gravada tem só os parágrafos citados.
Uso: python3 -I mk.py <texto-numerado.txt>   (feito do EPUB do Drive do Arthur; não fica no repositório)"""
import re,os,sys,json,importlib.util
D=os.path.dirname(os.path.abspath(__file__))
sp=importlib.util.spec_from_file_location('s',os.path.join(D,'spec.py')); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
PAR={}; CAP={}; ordem=[]; k=0; c1=c=''
for l in open(sys.argv[1],encoding='utf-8'):
    l=l.rstrip('\n'); h=re.match(r'⟦h(\d) ([^⟧]*)⟧ ?(.*)',l)
    if h:
        k+=1; t=h.group(2).replace('Apêndice O luto','Apêndice: O luto')
        if h.group(1)=='1': c1=t; c=t
        else: c=c1+': '+t
        i,x=f'a{k}',h.group(3)
    else: i,x=l.split('| ',1); i=int(i)
    PAR[i]=x.strip(); CAP[i]=c; ordem.append(i)
def corta(p):
    if not isinstance(p,tuple): return p,0,len(PAR[p])
    n,a,b=p; s=PAR[n]
    for q in (a,b): assert not q or s.count(q)==1,(n,q,s.count(q))
    i=s.index(a) if a else 0; j=s.index(b,i)+len(b) if b else len(s); return n,i,j
usados=set(); n=0; LIG={'mitos':{},'simbolos':{}}
for np,(tit,T) in enumerate(m.PARTES,1):
    out=[f'TITULO = {tit!r}','T = [']
    for t in T:
        n+=1; cit=''; ant=None
        for p in t[4]:
            i,a,b=corta(p); usados.add(i); assert re.match(r'["“A-ZÀ-Ú]',PAR[i][a:]),(t[0],PAR[i][a:a+40]); assert PAR[i][b-1] in '.!?”:…)]',(t[0],PAR[i][b-30:b])
            junto=ant and ordem.index(i)==ordem.index(ant[0])+1 and ant[1]==len(PAR[ant[0]]) and a==0
            cit+=('' if not ant else ' ' if junto else ' [...] ')+PAR[i][a:b]; ant=(i,b)
        assert '⟦' not in cit and cit[-1]!=':'
        out.append(' ('+', '.join(repr(x) for x in (t[0],t[1],t[2],t[3],cit))+'),')
        for tp,l in (t[5] if len(t)>5 else {}).items():
            for x in l: LIG[tp].setdefault(x,[]).append(n)
    open(os.path.join(D,f'parte{np:02d}.py'),'w',encoding='utf-8').write('\n'.join(out+[']'])+'\n')
f=[]; c=''
for i in ordem:
    if i in usados:
        if CAP[i]!=c: c=CAP[i]; f.append(f'⟦c {c}⟧')
        f.append(PAR[i])
open(os.path.join(D,'..','..','fontes','kast-luto-conferido.txt'),'w',encoding='utf-8').write('\n'.join(f)+'\n')
print(n,'trechos;',len(usados),'parágrafos de',len(ordem)); print(" 'kal':"+repr(LIG)+',')
