"""Limpa o texto de A Vida Simbólica vol. 1 (C.G. Jung, OC 18/1, Vozes).
Entrada: texto extraído do AZW3 via Calibre. Sai do Prefácio dos editores ao fim da seção VI.
⟦s seção⟧ abre cada parte. Sem páginas (ebook).
Uso: python3 -I fonte.py entrada.txt saida.txt"""
import re, sys
T = open(sys.argv[1], encoding='utf-8').read()
T = re.sub(r'\n{3,}', '\n\n', T)
T = re.sub(r'^ +', '', T, flags=re.M)
T = re.sub(r'  +', ' ', T)
lines = [l for l in T.split('\n') if l.strip()]

SEC = [
    ('Prefácio dos editores', 'Prefácio dos editores'),
    ('Primeira conferência', 'I – Primeira conferência'),
    ('Discussão', 'I – Discussão da primeira conferência'),
    ('Segunda conferência', 'I – Segunda conferência'),
    ('Discussão', 'I – Discussão da segunda conferência'),
    ('Terceira conferência', 'I – Terceira conferência'),
    ('Discussão', 'I – Discussão da terceira conferência'),
    ('Quarta conferência', 'I – Quarta conferência'),
    ('Discussão', 'I – Discussão da quarta conferência'),
    ('Quinta conferência', 'I – Quinta conferência'),
    ('Discussão', 'I – Discussão da quinta conferência'),
    ('Símbolos e interpretação dos sonhos', 'II – Símbolos e interpretação dos sonhos'),
    ('A vida simbólica', 'III – A vida simbólica'),
    ('Sobre o ocultismo', 'IV – Sobre o ocultismo'),
    ('Psicogênese das doenças mentais', 'V – Psicogênese das doenças mentais'),
    ('Freud e a psicanálise', 'VI – Freud e a psicanálise'),
]

# Skip until first section; ignore TOC duplicates (they appear before line 275)
o = []; k = 0; i = 0; corpo = False
while i < len(lines):
    l = lines[i].strip()
    # Start of real content (after TOC)
    if not corpo and l == 'Prefácio dos editores' and i > 100:
        corpo = True
    if not corpo:
        i += 1; continue
    if k < len(SEC):
        chk = SEC[k][0]
        if l.startswith(chk) or l == chk:
            o.append(f'\n⟦s {SEC[k][1]}⟧')
            k += 1; i += 1; continue
    if k == 0:
        i += 1; continue
    # Drop bibliography and ads at the end
    if l == 'Referências[*]' or (l == 'Textos de capa' and i > 1800):
        break
    # Also stop at the final bibliography block (entries like "ADLER, G. ...")
    if l.startswith('ADLER, G. Entdeckung'):
        break
    o.append(l)
    i += 1

out = '\n'.join(o).strip() + '\n'
out = re.sub(r'\n{3,}', '\n\n', out)
open(sys.argv[2], 'w', encoding='utf-8').write(out)
print(f'Seções: {k}/{len(SEC)}, {len(out)} bytes')
