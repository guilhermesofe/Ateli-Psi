import os, re
DIR = os.path.dirname(os.path.abspath(__file__))
RAW = '/tmp/claude-0/s/754424291078/scratchpad/bolen-raw.txt'
OUT = os.path.join(DIR, '..', '..', 'fontes', 'deuses-e-o-homem.txt')

t = open(RAW).read()

# Cut before PREFÁCIO
p = t.find('PREFÁCIO')
t = t[p:]
t = t.rstrip() + '\n'

# Section markers
SECS = [
    ('PREFÁCIO', 'Prefácio'),
    ('PARTE I', 'Parte 1 — Os Deuses e o Homem'),
    ('PARTE II', 'Parte 2 — Os Pais'),
    ('PARTE III', 'Parte 3 — Os Filhos'),
]

# Also find chapter-like patterns: numbered chapters
# The book structure: chapters about each god
# Let me find them dynamically
lines = t.split('\n')
out = []
for line in lines:
    s = line.strip()
    for marker, name in SECS:
        if s == marker:
            out.append(f'⟦s {name}⟧')
            break
    # Detect chapter starts like "1\n\nHÁ DEUSES" or god name headers
    out.append(line)

with open(OUT, 'w') as f:
    f.write('\n'.join(out))

n_secs = sum(1 for l in out if l.strip().startswith('⟦s '))
print(f'{len(out)} linhas, {n_secs} seções marcadas')
