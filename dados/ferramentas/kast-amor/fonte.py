"""Limpa o EPUB de A natureza do amor (Verena Kast, Vozes, trad. Paulo Ferreira Valério).
Entrada: texto extraído do EPUB. Sai da Introdução ao cap. 8; tira linhas vazias e marcação.
⟦s seção⟧ abre cada capítulo. Sem páginas (EPUB).
Uso: python3 -I fonte.py entrada.txt saida.txt"""
import re,sys
T=open(sys.argv[1],encoding='utf-8').read()
T=re.sub(r'\n{3,}','\n\n',T)
T=re.sub(r'^ +','',T,flags=re.M)
T=re.sub(r'  +',' ',T)
lines=[l for l in T.split('\n') if l.strip()]
SEC=[
('Introdução à edição alemã','Introdução à edição alemã'),
('Prefácio','Prefácio'),
('1 Fantasias de relacionamento','Fantasias de relacionamento e casais divinos'),
('2 Shiva e Shakti','Shiva e Shakti'),
('3 Pigmalião','Pigmalião'),
('4 Ishtar e Tamuz','Ishtar e Tamuz'),
('5 Zeus e Hera','Zeus e Hera'),
('6 Merlin e Viviane','Merlin e Viviane'),
('7 Esposo-irmão e esposa-irmã','Esposo-irmão e esposa-irmã'),
('8 Anima e animus','Anima e animus'),
]
o=[];i=0;k=0
while i<len(lines):
    l=lines[i].strip()
    if k<len(SEC):
        chk=SEC[k][0]
        if l.startswith(chk):
            o.append(f'\n⟦s {SEC[k][1]}⟧')
            k+=1; i+=1; continue
    if k==0: i+=1; continue
    if re.fullmatch(r'NaturezaDoAmor-?\d*',l): i+=1; continue
    if re.fullmatch(r'\d+',l) and len(l)<4: i+=1; continue
    if re.fullmatch(r'cover|rosto|autor|DeusOndeEstavas-\d+',l): i+=1; continue
    o.append(l)
    i+=1
out='\n'.join(o).strip()+'\n'
out=re.sub(r'\n{3,}','\n\n',out)
open(sys.argv[2],'w',encoding='utf-8').write(out)
print(f'Seções: {k}/{len(SEC)}, {len(out)} bytes')
