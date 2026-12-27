"""Prepara a fonte de "Interpretação psicológica do Dogma da Trindade" (OC 11/2): texto do PDF (pdftotext -layout) -> fontes/oc11-2.txt (capítulos e §) e um arquivo numerado para leitura.
Uso: python3 -I prepara_fonte.py <texto.txt> <fonte.txt> <numerado.txt>"""
import re,sys
tx='\n'.join(p.rstrip('\n') for p in open(sys.argv[1]).read().split('\f')[10:])
tx=tx[tx.index('Nota preliminar'):re.search(r'\n\s*Referências\s*\n',tx).start()]
NOMES=['Nota preliminar','Paralelos pré-cristãos da ideia da Trindade','Pai, Filho e Espírito','Os símbolos','Análise psicológica da Trindade','O problema do quarto componente','Reflexões finais']
SUB=['1. Babilônia','2. Egito','3. Grécia','1. O símbolo apostólico','2. O símbolo de Gregório, o taumaturgo','3. O Niceno','4. O Niceno-constantinopolitano, o atanasiano e o lateranense','1. A hipótese do arquétipo','2. Cristo como arquétipo','3. O Espírito Santo','1. A ideia de uma quaternidade','2. A psicologia da quaternidade','3. Considerações gerais sobre a simbólica']
out=[];num=[];n=0;buf='';nota=False;cap='';ult=True
def solta():
    global buf,n
    x=re.sub(r'\s+',' ',buf).strip(); x=re.sub(r'\[\*+\]|\[\d{1,2}[a-z]?\]','',x); x=re.sub(r' +',' ',x).replace(') . ','). ').strip(); buf=''
    if x: n+=1; num.append(f'{n}| {x}'); out.append(x)
for l in tx.split('\n'):
    s=re.sub(r'\s+',' ',l).strip()
    vazia=ult; ult=not s
    if not s:
        if re.search(r'[.!?:”"…\])]$',re.sub(r'\[[\d*]+\]$','',buf.strip())): solta()
        continue
    t=re.sub(r'^[IVX]+\.? ','',s); t=re.sub(r'\[[\d*]+\]$','',t)
    if t in NOMES or t in SUB:
        solta(); nota=False
        if t in NOMES: cap=(['','I. ','II. ','III. ','IV. ','V. ','VI. '][NOMES.index(t)])+t; c=cap
        else: c=cap+', '+t
        num.append(f'⟦c {c}⟧'); out.append(f'⟦c {c}⟧'); continue
    if re.match(r'\[(\d{1,2}[a-z]?|\*+)\]\. ',s) and (vazia or nota): solta(); nota=True  # nota só depois de linha em branco; no meio do parágrafo é chamada de nota
    if nota: continue
    m=re.match(r'\[(\d{3})\](.*)',s)
    if m: solta(); num.append(f'⟦§ {m[1]}⟧'); out.append(f'⟦§ {m[1]}⟧'); s=m[2].strip()
    buf=(buf[:-1]+'-'+s) if buf.endswith('-') else (buf+' '+s if buf else s)
solta()
open(sys.argv[2],'w').write('\n'.join(out)+'\n'); open(sys.argv[3],'w').write('\n'.join(num)+'\n'); print(n,'parágrafos')
