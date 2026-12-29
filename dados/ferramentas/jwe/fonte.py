"""Adiciona marcadores de seção ⟦s …⟧ ao texto de johnson-we.txt (extraído de MOBI, sem paginação).
Uso: python3 -I fonte.py          (grava dados/fontes/johnson-we.txt no lugar)"""
import re, os
D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, '..', '..', 'fontes', 'johnson-we.txt')

SECS = {
    36: 'Introdução',
    56: 'A Respeito de Mitos',
    76: 'Parte 1 — Narrativa',
    112: 'Cap. 1 — Blanchefleur',
    134: 'Cap. 2 — O Filho da Tristeza',
    146: 'Cap. 3 — Ilhas de Consciência, Mares de Deus',
    173: 'Cap. 4 — A Espada e a Harpa',
    195: 'Parte 2 — Narrativa',
    227: 'Cap. 5 — A Sedução do Vinho do Amor',
    247: 'Cap. 6 — O Vinho de Ervas',
    286: 'Cap. 7 — Isolda a Bela',
    310: 'Cap. 8 — A Poção do Amor na História',
    329: 'Cap. 9 — Astúcia e Força',
    350: 'Parte 3 — Narrativa',
    421: 'Cap. 10 — A Rainha do Mundo Interior',
    436: 'Cap. 11 — Traição sob o Pinheiro',
    469: 'Cap. 12 — O Quarto Ano de Morois',
    571: 'Cap. 13 — Enigmas e Paradoxos',
    590: 'Cap. 14 — Isolda da Terra',
    634: 'Cap. 15 — Do Sofrimento e da Morte',
    690: 'Cap. 16 — Isolda-Maya: a Dança da Ilusão',
    725: 'Conclusão',
    726: 'Cap. 17 — A Mulher-Espírito Bisão Branco',
    784: 'Cap. 18 — O Sonho Com o Sino da Santa Virgem',
    819: 'Cap. 19 — Do Amor Humano',
}

lines = open(SRC, encoding='utf-8').readlines()
out = []
for i, l in enumerate(lines, 1):
    if i in SECS:
        out.append(f'⟦s {SECS[i]}⟧\n')
    out.append(l)

open(SRC, 'w', encoding='utf-8').writelines(out)
print(f'{len(SECS)} seções inseridas em {len(lines)} linhas')
