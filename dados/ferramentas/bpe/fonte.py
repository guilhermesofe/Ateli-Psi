"""Limpa o PDF de A poética do espaço (Bachelard) e gera dados/fontes/bachelard-poetica-espaco.txt."""
import subprocess, re, os

D = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(D, '..', '..', '..')
PDF = os.path.join(R, 'dados', 'fontes', 'bachelard-poetica-espaco.pdf')

# If PDF not present, check tool-results
if not os.path.exists(PDF):
    alt = '/root/.claude/projects/-home-user-Ateli-Psi/09b897af-ff76-5972-a170-f6bf7b509c8f/tool-results/mcp-Google_Drive-blob-1798559415535-qc7t6g.pdf'
    if os.path.exists(alt):
        PDF = alt

r = subprocess.run(['pdftotext', PDF, '-'], capture_output=True, text=True)
lines = r.stdout.split('\n')

CHAPTERS = {
    4: "Introdução",
    553: "I. A casa. Do porão ao sótão. O sentido da cabana",
    1446: "II. A casa e o universo",
    2389: "III. A gaveta, os cofres e os armários",
    2820: "IV. O ninho",
    3228: "V. A concha",
    4015: "VI. Os cantos",
    4324: "VII. A miniatura",
    5193: "VIII. A imensidão íntima",
    5950: "IX. A dialética do exterior e do interior",
    6485: "X. A fenomenologia do redondo",
}

out = []
for i, l in enumerate(lines):
    ls = l.strip()
    # Skip running headers
    if ls == 'A POÉTICA DO ESPAÇO' and i > 2:
        continue
    # Page numbers -> markers
    if ls and all(c.isdigit() for c in ls):
        out.append(f'⟦p {ls}⟧')
        continue
    # Chapter markers
    if i in CHAPTERS:
        out.append(f'⟦s {CHAPTERS[i]}⟧')
    out.append(l)

dst = os.path.join(R, 'dados', 'fontes', 'bachelard-poetica-espaco.txt')
with open(dst, 'w', encoding='utf-8') as f:
    f.write('\n'.join(out))

# Stats
secs = sum(1 for l in out if l.startswith('⟦s'))
pgs = sum(1 for l in out if l.startswith('⟦p'))
print(f"{len(out)} linhas, {secs} seções, {pgs} marcas de página")
