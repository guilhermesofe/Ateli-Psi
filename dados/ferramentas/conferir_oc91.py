# Confere as citações do JSON do OC 9/1 contra fontes/oc9-1.txt. Rodar dentro de dados/.
import re,json,unicodedata,difflib
def norm(t):
    t=unicodedata.normalize('NFC',t).lower()
    t=re.sub(r'\[\d+\]','',t)
    return re.sub(r'[^\w]','',t)
raw=open('fontes/oc9-1.txt').read()
SRC=norm(raw)
T=json.load(open('trechos/os-arquetipos-oc9-1.json'))['trechos']
res={}
for t in T:
    c=t['citacao'].strip().strip('"').strip()
    for seg in re.split(r'\[\s*(?:\.\.\.|…)\s*\]',c):
        s=norm(seg)
        if len(s)<4 or s in SRC: continue
        # fuzzy: anchor on first 25 chars or last 25
        best=None
        for a in (s[:25],s[-25:],s[len(s)//2:len(s)//2+25]):
            i=SRC.find(a)
            if i>=0:
                st=i if a==s[:25] else (i-len(s)+25 if a==s[-25:] else i-len(s)//2)
                st=max(0,st); w=SRC[st:st+len(s)+40]
                sm=difflib.SequenceMatcher(None,s,w,autojunk=False)
                diffs=[(s[i1:i2],w[j1:j2]) for op,i1,i2,j1,j2 in sm.get_opcodes() if op!='equal']
                if diffs and diffs[-1][0]=='' : diffs=diffs[:-1]
                best=diffs;break
        res.setdefault(t['numero'],[]).append((seg.strip()[:60],best))
nf=[n for n,v in res.items() if any(b is None for _,b in v)]
print('total com divergência:',len(res)); print('não localizados:',nf)
for n,v in res.items():
    for seg,b in v:
        if b is not None: print(n,'|',b[:6])
