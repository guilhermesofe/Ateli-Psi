#!/usr/bin/env python3
"""Corrige o OCR de fontes/livro-dos-simbolos.txt com as citações de um Bloco JÁ CONFERIDAS NA IMAGEM.
Uso: python3 corrige_fonte.py N pagOCRini pagOCRfim
Para cada citação do Bloco N que não está na fonte, acha o trecho parecido entre === p. ini === e === p. fim+1 ===
e troca pelo texto da citação. Imprime a semelhança: abaixo de 0.85, confira à mão."""
import re, sys, os, difflib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from taschen_blocos import BLOCOS
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fontes', 'livro-dos-simbolos.txt')
def norm(s):
    s = s.replace('\xad', ''); s = re.sub(r'-\n(?=[a-zà-ú])', '', s); return re.sub(r'\s+', ' ', s).strip()
n, pi, pf = map(int, sys.argv[1:4])
src = open(P, encoding='utf-8').read()
a = src.index(f'=== p. {pi} ==='); m = re.search(r'=== p\. (\d+) ===', src[src.index(f'=== p. {pf} ===')+5:])
b = src.index(f'=== p. {pf} ===') + 5 + m.start() if m else len(src)
zone = src[a:b]
for t in BLOCOS[n][2]:
    for seg in re.split(r'\s*\[\.\.\.\]\s*', t['cit']):
        seg = seg.strip(' .')
        if not seg or norm(seg) in norm(src[:a] + zone + src[b:]): continue
        L = len(seg); ns = norm(seg); best = (0, 0)
        for i in range(0, max(1, len(zone) - 40), 10):
            r = difflib.SequenceMatcher(None, ns[:120], norm(zone[i:i + 200])[:120], autojunk=False).ratio()
            if r > best[0]: best = (r, i)
        bs = (0, best[1])
        for j in range(max(0, best[1] - 25), best[1] + 25):
            r = difflib.SequenceMatcher(None, ns[:60], norm(zone[j:j + 90])[:60], autojunk=False).ratio()
            if r > bs[0]: bs = (r, j)
        st = bs[1]; tail = ns[-50:]; be = (0, st + L)
        for e in range(st + int(L * 0.8), min(len(zone), st + int(L * 1.4) + 60)):
            r = difflib.SequenceMatcher(None, tail, norm(zone[max(st, e - 70):e])[-50:], autojunk=False).ratio()
            if r >= be[0]: be = (r, e)
        print(f"{t['verb']}: {best[0]:.2f}/{bs[0]:.2f}/{be[0]:.2f} | {zone[st:st+40]!r} ... {zone[be[1]-30:be[1]]!r}")
        zone = zone[:st] + seg + zone[be[1]:]
src = src[:a] + zone + src[b:]
open(P, 'w', encoding='utf-8').write(src)
print('Confira o fim de cada troca (resto de letras colado depois da citação):')
for t in BLOCOS[n][2]:
    for seg in re.split(r'\s*\[\.\.\.\]\s*', t['cit']):
        seg = seg.strip(' .'); k = src.find(seg)
        if k >= 0 and src[k+len(seg):k+len(seg)+1].isalpha(): print('  RESTO:', repr(src[k+len(seg)-20:k+len(seg)+15]))
