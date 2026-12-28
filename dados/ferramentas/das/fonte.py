"""Limpa OCR de O homem à descoberta da sua alma (C.G. Jung, Livraria Tavares Martins, Porto, 1975, 2ª ed., trad. Camilo Alves Pais).
Entrada: OCR concatenado das 6 partes. Sai do Prefácio de Cahen ao Epílogo; tira cabeçalhos de página, número de página e marcas de OCR.
⟦s seção⟧ abre cada capítulo. Sem páginas (OCR de escaneamento).
Uso: python3 -I fonte.py entrada.txt saida.txt"""
import re,sys

lines=open(sys.argv[1],encoding='utf-8').read().split('\n')

# Headers to strip (page headers repeated throughout)
HEADERS=re.compile(r'^(O PROBLEMA FUNDAMENTAL DA PSICOLOGIA CONTEMPORÂNEA|'
    r'A PSICOLOGIA E OS TEMPOS PRESENTES|'
    r'PREFÁCIO DA TRADUÇÃO PORTUGUESA|'
    r'PREFÁCIO|'
    r'INTRODUÇÃO À PSICOLOGIA ANALÍTICA|'
    r'UTILIZAÇÃO PRÁTICA DA ANÁLISE ONÍRICA|'
    r'A PSICOLOGIA DO SONHO|'
    r'CONSIDERAÇÕES GERAIS SOBRE|'
    r'A TEORIA DOS COMPLEXOS|'
    r'OS SONHOS|OS COMPLEXOS|EXPOSIÇÃO|'
    r'EPÍLOGO)\s*\d*\s*$')

# Section markers with their line triggers
SEC=[
    (334, 'Prefácio de Roland Cahen'),
    (1412, 'O problema fundamental da psicologia contemporânea'),
    (2393, 'A psicologia e os tempos presentes'),
    (3574, 'Introdução à psicologia analítica: Psicologia geral'),
    (5726, 'Introdução à psicologia analítica: Os complexos'),
    (7531, 'Considerações gerais sobre a teoria dos complexos'),
    (8299, 'A psicologia do sonho'),
    (10666, 'A utilização prática da análise onírica'),
    (11914, 'Introdução à psicologia analítica: Os sonhos'),
    (14809, 'Epílogo'),
]

# Skip: before Prefácio Cahen (line 334), after Epílogo end (~14880), and the index
START=334
END=14880

o=[]
sec_idx=0
i=0
for i,l in enumerate(lines,1):
    if i<START: continue
    if i>END: break
    s=l.strip()
    if not s: continue
    # Insert section markers
    while sec_idx<len(SEC) and i>=SEC[sec_idx][0]:
        o.append(f'\n⟦s {SEC[sec_idx][1]}⟧')
        sec_idx+=1
    # Skip page headers
    if HEADERS.match(s): continue
    # Skip standalone page numbers
    if re.fullmatch(r'\d{1,3}',s): continue
    # Skip OCR artifacts
    if re.fullmatch(r'[|"\'\-—–\s]{0,5}',s): continue
    # Clean OCR noise
    s=re.sub(r'\s*\|\s*',' ',s)  # pipe artifacts
    s=re.sub(r'  +',' ',s)
    o.append(s)

out='\n'.join(o).strip()+'\n'
out=re.sub(r'\n{3,}','\n\n',out)
open(sys.argv[2],'w',encoding='utf-8').write(out)
print(f'Seções: {sec_idx}/{len(SEC)}, {len(out)} bytes, {out.count(chr(10))} linhas')
