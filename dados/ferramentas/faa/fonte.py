"""Prepara Fromm, A arte de amar: insere marcadores de seção."""
import os
D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, '..', '..', 'fontes', 'fromm-arte-amar.txt')

SECS = [
    (186, 'Cap. I — É o amor uma arte?'),
    (325, 'Cap. II — A teoria do amor'),
    (1299, 'II.3 — Dos objetos do amor'),
    (1321, 'II.3a — Amor fraterno'),
    (1369, 'II.3b — Amor materno'),
    (1458, 'II.3c — Amor erótico'),
    (1578, 'II.3d — Amor próprio'),
    (1735, 'II.3e — Amor de Deus'),
    (2097, 'Cap. III — O amor e sua desintegração na sociedade contemporânea'),
    (2794, 'Cap. IV — A prática do amor'),
]

lines = open(SRC, encoding='utf-8').readlines()
if any(l.startswith('⟦s ') for l in lines):
    print('Já tem marcadores'); exit()

insert = {ln: sec for ln, sec in SECS}
out = []
n = 0
for i, l in enumerate(lines, 1):
    if i in insert:
        out.append(f'⟦s {insert[i]}⟧\n')
        n += 1
    out.append(l)

open(SRC, 'w', encoding='utf-8').writelines(out)
print(f'{n} seções inseridas em {len(lines)} linhas')
