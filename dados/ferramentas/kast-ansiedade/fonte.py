"""Limpa o PDF (convertido de epub) de A ansiedade e formas de lidar com ela nos contos de fadas (Verena Kast, Paulus, trad. Gustavo Gerheim).
Entrada: saída de pdftotext -layout. Sai do Prefácio às Observações finais; tira número de página, chamadas e notas; ⟦s seção⟧ abre cada capítulo. O PDF não traz a página da edição em papel.
Uso: python3 -I fonte.py a.txt saida.txt"""
import re,sys
P=open(sys.argv[1],encoding='utf-8').read().split('\f')
SEC=[('PREFÁCIO À EDIÇÃO ALEMÃ','Prefácio'),('INTRODUÇÃO','Introdução'),('O RAPAZ SEM MEDO','O rapaz sem medo'),('A MOÇA DOS GANSOS','A moça dos gansos'),('PALETÓ CINZA','Paletó Cinza'),('A ONDINA DO LAGO','A ondina do lago'),
('INTRODUÇÃO','Introdução à simbiose'),('VIAGEM AO MUNDO SUBTERRÂNEO ATRAVÉS DO','Viagem ao mundo subterrâneo'),('RUIVO DE OLHOS VERDES','Ruivo de olhos verdes'),('A FILHA DO PÉ DE LIMÃO','A filha do pé de limão'),('JORINDA E JORINGEL','Jorinda e Joringel'),('OBSERVAÇÕES FINAIS','Observações finais'),('BIBLIOGRAFIA',None)]
L=[]
for p in P[4:]:
    l=[x.rstrip() for x in p.split('\n')]
    while l and not l[-1].strip(): l.pop()
    if l and l[-1].strip().isdigit(): l.pop()
    L+=l
o=[];s='';k=0;nota=False;tot=0
def fim():
    global s
    if s.strip(): o.append(re.sub(r' +',' ',s.strip()))
    s=''
for x in L:
    y=x.strip()
    if k<len(SEC) and y==SEC[k][0]:
        fim()
        if SEC[k][1] is None: break
        o.append(f'⟦s {SEC[k][1]}⟧'); k+=1; nota=False; continue
    if not y or k==0: continue
    if re.fullmatch(r'_+',y): fim(); continue
    if re.match(r'1 [A-ZÀ-Ú“]',y): nota=True; fim(); print('nota:',y[:70])
    if nota:
        tot+=1; continue
    if x.startswith('    '): fim()
    s+=(y if not s else (s.endswith('-') and y or ' '+y))
fim()
z='\n'.join(o)+'\n'
R=re.compile(r'(?<=[a-zà-ú”)?!])([.,;:]?)\d{1,2}(?=[\s.,;:?!)”—–]|$)')
print(k,'seções;',len(R.findall(z)),'chamadas;',tot,'linhas de nota'); z=re.sub(R,r'\1',z)
z=re.sub(r'(?<=\.\.\.)\d{1,2}$','',z,flags=re.M) # chamada depois de reticências
open(sys.argv[2],'w',encoding='utf-8').write(z)
