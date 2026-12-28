"""Limpa o PDF (edição digital, sem página do papel) de Complexo, arquétipo e símbolo na psicologia de C.G. Jung (Jolande Jacobi, Vozes, trad. Milton Camargo Mota).
Entrada: saída de pdftotext -layout. Vai do Prefácio à Conclusão; tira as chamadas [n], as notas e os cabeçalhos; ⟦s seção⟧ abre cada subtítulo do sumário.
Uso: python3 -I fonte.py j.txt saida.txt"""
import re,sys
P=open(sys.argv[1],encoding='utf-8').read().split('\f')
SUM=[x.strip() for x in '\n'.join(P[5:9]).split('\n')]
SUM=[x for x in SUM[SUM.index('Sumário')+1:] if x]
tit=[];
for x in SUM:                      # subtítulos que o sumário quebrou em duas linhas
    if tit and x[0].islower(): tit[-1]+=' '+x
    else: tit.append(x)
tit=[re.sub(r'^(Parte I+) – ',r'\1 ',x) for x in tit]
L='\n'.join(P[9:]).split('\n')
FIM=r'(Notas|Referências|Bibliografia|Lista|Índice|Obras|Textos de capa|\[1\]|1\.? )'
o=[];s='';cit=False;k=0;nota=False;tot=0
def fim():
    global s
    if s.strip(): o.append(re.sub(r' +',' ',s.strip()))
    s=''
i=0
while i<len(L):
    y=L[i].strip();x=L[i]
    if k==len(tit) and re.match(FIM,y): break
    if k<len(tit) and y:
        j=i;t=y
        if y in ('Parte I','Parte II'):
            while t!=tit[k] and j<i+8: j+=1; t=(t+' '+L[j].strip()).strip()
        while t!=tit[k] and tit[k].startswith(t+' ') and j+1<len(L): j+=1; t=(t+' '+L[j].strip()).strip()
        if t==tit[k]: nota=False; fim(); o.append(f'⟦s {t}⟧'); k+=1; i=j+1; continue
    if not y: i+=1; continue
    if re.match(r'\[\d+\]\. ',y): nota=True; fim()   # notas no fim de cada parte, até o próximo título
    if nota: tot+=1; i+=1; continue
    ind=len(x)-len(x.lstrip())
    if ind>=4: fim(); cit=False
    elif (ind>=2)!=cit: fim(); cit=ind>=2
    s+=(y if not s else (y if s.endswith('-') and not s.endswith(' -') else ' '+y)); i+=1
fim()
z='\n'.join(o)+'\n'
z,n=re.subn(r'\[\d{1,3}\]','',z)
print(k,'de',len(tit),'seções;',n,'chamadas;',tot,'linhas de nota; falta:',tit[k:][:3])
open(sys.argv[2],'w',encoding='utf-8').write(z)
