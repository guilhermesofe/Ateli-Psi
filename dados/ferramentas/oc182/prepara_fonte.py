# OC 18/2 A Vida Simbólica: texto do PDF (pdftotext) -> fontes/oc18-2.txt com ⟦c ensaio⟧ e ⟦§ n⟧
import re,os,unicodedata
D=os.path.dirname(os.path.abspath(__file__))
R=open(os.path.join(D,'vida-simbolica-pdf.txt'),encoding='utf-8').read().replace('\f','\n')
i=R.index('Prefácio dos editores\nQuando'); S0=R[:i]; R=R[i:]
TIT=[l.strip() for l in open(os.path.join(D,'titulos.txt'),encoding='utf-8') if l.strip()]
pars=re.split(r'\n\s*\n',R); keep=[]
for p in pars:
    q=p.strip()
    if re.match(r'\[(\d+|\*)\]\.?\s',q) or q=='[*]': continue
    keep.append(q)
s=' '.join(re.sub(r'\s+',' ',p) for p in keep)
s=re.sub(r'\[\d+\]|\[\*\]','',s)
s=re.sub(r'\[(\d)\.(\d{3}a?)\]',lambda m:'⟦§ '+m.group(1)+m.group(2)+'⟧',s)
s=re.sub(r'\[(\d{1,3})\]',lambda m:'⟦§ '+m.group(1)+'⟧',s)
def n(t): return ''.join((unicodedata.normalize('NFD',c.lower())[:1] or c) if len(unicodedata.normalize('NFD',c.lower())[:1])==1 else c for c in t)
pos=0; out=[]; s2=n(s.replace('-','\u2060') if False else s)
out.append((0,'Prefácio dos editores'))
for t in TIT:
    base=t; k=n(base)
    j=s2.find(k,pos) if 'Frauen' not in k else s2.find(k.replace('frauen','frauen'),pos)
    if j<0: print('SEM:',t); continue
    out.append((j,base)); pos=j+len(k)
fim=s2.find('referências',pos) if False else len(s)
r=''; last=0
for j,t in out: r+=s[last:j]+f'\n⟦c {t}⟧\n'; last=j
r+=s[last:]
r=r[:r.rfind('⟦c Palestra na entrega do Códice Jung')] if False else r
open(os.path.join(D,'..','..','fontes','oc18-2.txt'),'w',encoding='utf-8').write(r)
print(len(out),'ensaios', r.count('⟦§'),'§')
