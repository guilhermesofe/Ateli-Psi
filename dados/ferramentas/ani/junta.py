"""Animus e Anima (Emma Jung): junta o texto embutido no PDF e um OCR próprio, palavra a palavra.
Iguais -> fica. Diferentes -> fica a forma que existe no vocabulário dos trechos do app; se as duas ou nenhuma existem, marca ⟪embutido|ocr⟫ para olhar na imagem.
Uso: python3 -I junta.py <pasta com e/ e o/> <saída>"""
import re,sys,os,json,difflib,collections
B=sys.argv[1]; R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
V=collections.Counter(re.findall(r'[a-zà-ÿ]+',' '.join(t['cit'].lower() for t in json.load(open(R+'/src/trechos-livros.json'))['trechos'])))
def lim(s,ocr):
    s=s.replace('’',"'").replace('“','"').replace('”','"').replace('‘',"'").replace("''",'"').replace('\x0c','').replace('—','-').replace('–','-')
    s=re.sub(r"(\w)-Ia(s?)\b",r'\1-la\2',s); s=re.sub(r"(\w)-Io(s?)\b",r'\1-lo\2',s)
    L=[l.strip() for l in s.split('\n') if l.strip()]
    while L and re.fullmatch(r'\W*\w{0,3}\W*|[^a-zà-ÿ]{0,8}',L[-1]): L.pop()
    s='\n'.join(L); s=re.sub(r'(\w)-\n(\w)',r'\1-\n\2',s)
    def j(m):  # hífen de fim de linha
        a,b=m[1],m[2]
        if re.fullmatch(r'(se|me|nos|lhe|lhes|la|lo|las|los|a|o|as|os|te|vos|ia)',b.lower()) and V[(a+b).lower()]==0: return a+'-'+b
        return a+'-'+b if V[(a+b).lower()]==0 and V[a.lower()]>3 and V[b.lower()]>3 else a+b
    s=re.sub(r'(\w+)-\n(\w+)',j,s); return s.replace('\n',' ').split()
def conhece(w):
    P=re.findall(r'[A-Za-zÀ-ÿ]+',w); return bool(P) and all(V[p.lower()]>1 for p in P)
nu=lambda w:re.sub(r'\W','',w).lower()
out=[];q=0
import unicodedata
sa=lambda w:''.join(c for c in unicodedata.normalize('NFD',w) if not unicodedata.combining(c))
def escolhe(x,y):
    """decide os casos claros; None = dúvida"""
    if not re.search(r'\w',x) and not re.search(r'\w',y): return y if re.fullmatch(r'[-.,;:!?"()]*',y) else ''
    if 'ü' in x or 'ü' in y: return x if 'ü' in x and re.fullmatch(r"[\wÀ-ÿ\-.,;:]+",x) else y if 'ü' in y else None
    n=lambda w:re.sub(r'[\d*]+$|[\d*]+(?=[.,;:"]*$)','',w.replace(' ',''))   # chamada de nota
    if re.search(r'[\d*]',x+y) and nu(n(x))==nu(n(y)) and len(x.split())<=2: return n(x)
    if 'torn' in y.lower() and nu(x)==nu(y).replace('rn','m'): return y       # rn lido como m
    X,Y=nu(x),nu(y)
    if X and ' ' not in x+y and sa(X)==sa(Y) and X!=Y:
        if V[X]>20*V[Y] : return x
        if V[Y]>20*V[X] : return y
    if X==Y and X and re.fullmatch(r'[\wÀ-ÿ\-.,;:!?"()]+',x): return x
    if ' ' not in x+y and X and Y and X[1:]and Y[1:]:
        if V[X]>30*(V[Y]+1): return x
        if V[Y]>30*(V[X]+1): return y
    return None
for i in range(6,50):
    for h in 'ab':
        k=f'{i:02d}{h}'; pg=2*i+(h=='b')
        a=lim(open(f'{B}/e/{k}.txt').read(),0); b=lim(open(f'{B}/o/{k}.txt').read(),1)
        r=[]
        for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
            x=' '.join(a[i1:i2]);y=' '.join(b[j1:j2])
            if op=='equal': r.append(x); continue
            if x.replace(' ','')==y.replace(' ',''): r.append(x if conhece(x) and len(a[i1:i2])>=len(b[j1:j2]) else y); continue
            cx,cy=conhece(x),conhece(y)
            z=escolhe(x,y)
            if z is not None: r.append(z)
            elif nu(x)==nu(y): r.append(y if len(y)<=len(x) else x) if cx else r.append(f'⟪{x}|{y}⟫'); 
            elif cx and not cy: r.append(x)
            elif cy and not cx: r.append(y)
            else: r.append(f'⟪{x}|{y}⟫')
            if r[-1].startswith('⟪'): q+=1
        t=re.sub(r' +',' ',' '.join(r)); t=re.sub(r'(?<=[a-zà-ÿ])([.,;"]*)\d{1,2}(?=[\s.,;]|$)',r'\1',t); out.append(f'⟦p {pg}⟧\n{t}')
open(sys.argv[2],'w').write('\n'.join(out)+'\n'); print(q,'dúvidas;',sum(len(x) for x in out),'caracteres')
