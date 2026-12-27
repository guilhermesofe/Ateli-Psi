"""Limpa o EPUB de A dinâmica dos símbolos: fundamentos da psicoterapia junguiana (Verena Kast, Vozes, trad. Milton Camargo Mota).
Entrada: pasta OEBPS/Text do EPUB extraído. Vai do Prefácio ao fim do cap. 6; tira notas e suas chamadas. ⟦s seção⟧ abre capítulo e subtítulo; ⟦p N⟧ abre a página N da edição impressa
(no EPUB, //N// marca o FIM da página N; o texto até a marca é da página N). Uso: python3 -I fonte.py pasta saida.txt"""
import re,sys,os,html
ARQ=['PREFACIO','CAP_1','CAP_2','CAP_3','CAP_4','FIG_1-2','FIG_3-4','FIG_5-6','FIG_7','FIG_8','FIG_9','FIG_10','FIG_11','CAP_4_','CAP_5','CAP_6','FIG_12','FIG_13','FIG_14','FIG_15','FIG_16','FIG_17','FIG_18','FIG_19-20','CAP_6_']
o=[];nc=nn=0;ant=None
S=''
for a in ARQ:
    t=open(os.path.join(sys.argv[1],a+'.xhtml'),encoding='utf-8').read()
    for cl,c in re.findall(r'<p class="([^"]*)"[^>]*>(.*?)</p>',t,re.S):
        cl=cl.split()[0]
        if cl=='FIGURA': continue
        if cl.startswith('NOTAS'):
            nn+=1
            for z in re.findall(r'//\d+//',c): S+=z
            continue
        c,k=re.subn(r'<span class="CALL-NOTA">.*?</span>|<a class="footnote-link".*?</a>','',c,flags=re.S); nc+=k
        c=re.sub(r'<br\s*/?>',' ',c); c=html.unescape(re.sub(r'<[^>]*>','',c)).replace('\u00ad','').replace('\u200b','')
        c=re.sub(r'\s+',' ',c).strip()
        if not re.sub(r'//\d+//','',c).strip(): S+=c; continue
        if cl in('CAPITULO','TITULO-1','TITULO-2','TITULO-3'):
            pp=''.join(re.findall(r'//\d+//',c)); S+='\n'+pp+f'⟦s {re.sub(r" ?//[0-9]+// ?"," ",c).strip()}⟧\n'
        else: S+='\n'+(f'⟦fig {c}⟧' if cl=='LEG-FIG' else c)
P=re.split(r' ?//(\d+)// ?',S)
out='';dup=[]
ns=[int(x) for x in P[1::2]]
for i,n in enumerate(ns):
    x=P[2*i]
    if i and n!=ns[i-1]+1: dup.append((ns[i-1],n))
    out+=f'\n⟦p {n}⟧\n'+x
print('sobra depois da última marca:',repr(P[-1][:80])); print('saltos',dup,'| chamadas',nc,'notas',nn)
out=re.sub(r'\n(⟦p \d+⟧)\n([,;:.]) ?',r'\2\n\1\n',re.sub(r'\n\s*\n+','\n',out)) # pontuação que caiu depois da marca
out=re.sub(r'\n\s*\n+','\n',out).strip()+'\n'
open(sys.argv[2],'w',encoding='utf-8').write(out)
