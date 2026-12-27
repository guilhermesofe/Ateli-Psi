"""Prepara a fonte: texto do PDF (pdftotext -layout) -> fontes/oc11-4.txt (capítulos e §) e um arquivo numerado para leitura.
Uso: python3 -I prepara_fonte.py <texto.txt> <fonte.txt> <numerado.txt>"""
import re,sys
pp=open(sys.argv[1]).read().split('\f')
tx='\n'.join(p.rstrip('\n') for p in pp[9:])
a=tx.index('Ao leitor benévolo'); fim=re.search(r'\n\s*\[1\]\. Jó 39,34s',tx).start()
corpo=tx[a:fim]; notas=tx[fim:]
out=[];n=0;num=[];cap='';par='';buf=''
def solta():
    global buf,n
    if buf.strip():
        x=re.sub(r'\s+',' ',buf).strip(); x=re.sub(r'\[\*+\]|\[\d{1,2}\]','',x); x=re.sub(r' +',' ',x)
        n+=1; num.append(f'{n}| {x}'); out.append(x)
    buf=''
for l in corpo.split('\n'):
    s=l.strip()
    if not s: 
        # linha vazia no meio de frase (quebra de página) não fecha parágrafo
        if re.search(r'[.!?:”"…\]]$',buf.strip()): solta()
        continue
    if re.fullmatch(r'(Ao leitor benévolo|Resposta a Jó|[IVX]{1,5}|Posfácio)',s):
        solta(); cap=s if len(s)>5 else 'Cap. '+s; num.append(f'⟦c {cap}⟧'); out.append(f'⟦c {cap}⟧'); continue
    m=re.match(r'\[(\d{3})\](.*)',s)
    if m: solta(); num.append(f'⟦§ {m[1]}⟧'); out.append(f'⟦§ {m[1]}⟧'); s=m[2].strip()
    buf=(buf[:-1]+'-'+s) if buf.endswith('-') else (buf+' '+s if buf else s)
solta()
s='\n'.join(out)+'\n'
i=s.index(' . As indicações entre colchetes'); s=s[:i]+'\n'+s[s.index('⟦c Resposta a Jó⟧'):]  # notas do prefácio
for x in ('[3a]','[5a]','[8a]'): s=s.replace(x,'')
open(sys.argv[2],'w').write(s); open(sys.argv[3],'w').write('\n'.join(num)+'\n')
print(n,len(' '.join(out)))
