import os, re
DIR = os.path.dirname(os.path.abspath(__file__))
RAW = '/tmp/claude-0/s/754424291078/scratchpad/johnson-we-raw.txt'
OUT = os.path.join(DIR, '..', '..', 'fontes', 'johnson-we.txt')

t = open(RAW).read()

# Cut before actual content
p = t.find('Uma Observação Quanto às Fontes do Mito')
t = t[p:]
t = t.rstrip() + '\n'

# Section markers to insert before matching lines
SECS = [
    ('PARTE 1', 'Parte 1'),
    ('1 - Blanchefleur', '1 — Blanchefleur'),
    ('2 - O Filho da Tristeza', '2 — O Filho da Tristeza'),
    ('3 - Ilhas de Consciência, Mares de Deus', '3 — Ilhas de Consciência'),
    ('4 - A Espada e a Harpa', '4 — A Espada e a Harpa'),
    ('PARTE 2', 'Parte 2'),
    ('5 - A Sedução do Vinho do Amor', '5 — A Sedução do Vinho do Amor'),
    ('6 - O Vinho de Ervas', '6 — O Vinho de Ervas'),
    ('7 - Isolda a Bela', '7 — Isolda a Bela'),
    ('8 - A Poção do Amor na História', '8 — A Poção do Amor na História'),
    ('9 - Astúcia e Força', '9 — Astúcia e Força'),
    ('PARTE III', 'Parte 3'),
    ('10 - A Rainha do Mundo Interior', '10 — A Rainha do Mundo Interior'),
    ('11 - Traição sob o Pinheiro', '11 — Traição sob o Pinheiro'),
    ('12 - O Quarto Ano de Morois', '12 — O Quarto Ano de Morois'),
    ('Parte IV', 'Parte 4'),
    ('13 - Enigmas e Paradoxos', '13 — Enigmas e Paradoxos'),
    ('14 - Isolda da Terra', '14 — Isolda da Terra'),
    ('15 - Do Sofrimento e da Morte', '15 — Do Sofrimento e da Morte'),
    ('16 - Isolda - Maya: a Dança da Ilusão', '16 — Isolda-Maya'),
    ('CONCLUSÃO', 'Conclusão'),
    ('17 - A Mulher - Espírito Bisão Branco', '17 — Mulher-Espírito Bisão Branco'),
    ('18 - O Sonho Com o Sino da Santa Virgem', '18 — O Sonho com o Sino'),
    ('19 - Do Amor Humano', '19 — Do Amor Humano'),
]

lines = t.split('\n')
out = ['⟦s Observação sobre fontes⟧']
for line in lines:
    s = line.strip()
    for marker, name in SECS:
        if s == marker:
            out.append(f'⟦s {name}⟧')
            break
    out.append(line)

with open(OUT, 'w') as f:
    f.write('\n'.join(out))

n_secs = sum(1 for l in out if l.strip().startswith('⟦s '))
print(f'{len(out)} linhas, {n_secs} seções marcadas')
