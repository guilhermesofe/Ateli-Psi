"""Prepara Rilke, Cartas a um jovem poeta: limpa números de página e insere marcadores de seção."""
import os, re
D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, '..', '..', 'fontes', 'rilke-cartas.txt')

CARTAS = {
    '17 de fevereiro de 1903': 'Carta 1 — Paris, 17 de fevereiro de 1903',
    '5 de abril de 1903': 'Carta 2 — Viareggio, 5 de abril de 1903',
    '23 de abril de 1903': 'Carta 3 — Viareggio, 23 de abril de 1903',
    '16 de julho de 1903': 'Carta 4 — Worpswede, 16 de julho de 1903',
    '29 de outubro de 1903': 'Carta 5 — Roma, 29 de outubro de 1903',
    '23 de dezembro de 1903': 'Carta 6 — Roma, 23 de dezembro de 1903',
    '14 de maio de 1904': 'Carta 7 — Roma, 14 de maio de 1904',
    '12 de agosto de 1904': 'Carta 8 — Borgeby gård, 12 de agosto de 1904',
    '4 de novembro de 1904': 'Carta 9 — Furuborg, 4 de novembro de 1904',
    'dia posterior ao Natal, 1908': 'Carta 10 — Paris, 26 de dezembro de 1908',
}

lines = open(SRC, encoding='utf-8').readlines()

# Remove existing markers
lines = [l for l in lines if not l.startswith('⟦s ')]

# 1. Remove standalone page numbers
lines = [l for l in lines if not re.match(r'^\d+\s*$', l.strip())]

# 2. Fix words split by page numbers: "necessi26\n\ndade" → "necessidade"
text = ''.join(lines)
# Pattern: letter+digits+newline(s)+lowercase continuation
text = re.sub(r'([a-zà-ü])(\d+)\s*\n\s*\n?\s*([a-zà-ü])', r'\1\3', text)
# Also: "56\nleva" → standalone page number at start of line after blank
# These are handled by the standalone removal above

# 3. Remove footnote markers like "3." or "4." that pdftotext produced mid-text
# (e.g. "de3. Uma das novelas" → keep as-is since they're footnote refs)

lines = text.split('\n')
# Re-add newlines
lines = [l + '\n' for l in lines]

# Insert section markers at letter dates
out = []
n = 0
for l in lines:
    s = l.strip()
    if s in CARTAS:
        out.append(f'⟦s {CARTAS[s]}⟧\n')
        n += 1
    out.append(l)

open(SRC, 'w', encoding='utf-8').writelines(out)
print(f'{n} seções inseridas, {len(lines)} linhas, limpeza de números de página feita')
