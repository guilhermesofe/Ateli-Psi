#!/usr/bin/env python3
"""Gera os Blocos de trechos de O Livro dos Símbolos (Taschen/ARAS).
Uso: python3 ferramentas/gen_taschen.py N primeiroTrecho acumAntes saida.txt
Cada citação é conferida literalmente contra fontes/livro-dos-simbolos.txt
(trechos separados por [...] são conferidos um a um)."""
import re, sys, os
from taschen_blocos import BLOCOS

AQUI = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(AQUI, '..', 'fontes', 'livro-dos-simbolos.txt'), encoding='utf-8').read()
def norm(s):
    s = s.replace('­', '')
    s = re.sub(r'-\n(?=[a-zà-ú])', '', s)  # hifenização no fim da linha
    return re.sub(r'\s+', ' ', s).strip()
NSRC = norm(SRC)

def checa(cit):
    erros = []
    for seg in re.split(r'\s*\[\.\.\.\]\s*', cit):
        seg = seg.strip(' .')
        if seg and norm(seg) not in NSRC:
            erros.append(seg[:90])
    return erros

def main():
    n, ini, acum = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    titulo, paginas, trechos = BLOCOS[n]
    leg = sum(1 for t in trechos if t['uso'] == 'legenda')
    out, erros = [], []
    fim = ini + len(trechos) - 1
    out.append(f'Bloco {n:02d} — ({titulo} | Livro pp. {paginas})')
    out.append(f'Total do Bloco {n:02d}: {len(trechos)} trechos ({leg} legenda / {len(trechos)-leg} base) — Trechos {ini}–{fim}')
    out.append(f'Total acumulado (O Livro dos Símbolos): {acum+len(trechos)} trechos')
    out.append('')
    for i, t in enumerate(trechos):
        k = ini + i
        e = checa(t['cit'])
        if e: erros.append((k, e))
        out.append(f"Trecho {k} — {t['tit']}")
        out.append(f"Fonte: Archive for Research in Archetypal Symbolism (ARAS) — O Livro dos Símbolos (Taschen): verbete {t['verb']} ({t['p']})")
        out.append(f"Tipo: {t['tipo']}")
        out.append(f"Classificação Taxonômica: {t['cl']}")
        out.append(f"Âncora editorial (Ateliê Psi): {t['anc']}")
        out.append(f"Uso: {t['uso']}")
        out.append(f"Cruzamentos: {t['cruz']}")
        if t.get('img'): out.append(f"Imagens do livro: {t['img']}")
        out.append(f"Citação completa: \"{t['cit']}\"")
        out.append('')
    open(sys.argv[4], 'w', encoding='utf-8').write('\n'.join(out).rstrip() + '\n')
    print('TRECHOS', ini, fim, 'ERROS:', erros)

if __name__ == '__main__':
    main()
