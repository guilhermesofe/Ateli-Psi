#!/usr/bin/env python3
"""Junta Blocos prontos ao Doc: python3 ferramentas/junta_taschen.py N1 N2 ... (em ordem, só os ainda não juntados).
Numera a partir do último trecho de fontes/doc-trechos-livro-dos-simbolos.txt e regenera json/md."""
import re, sys, subprocess, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from ptbr import conv  # grafia do Brasil no Doc
D = os.path.dirname(os.path.abspath(__file__)); DOC = os.path.join(D, '..', 'fontes', 'doc-trechos-livro-dos-simbolos.txt')
for n in map(int, sys.argv[1:]):
    t = open(DOC, encoding='utf-8').read()
    assert not re.search(rf'^Bloco {n:02d} —', t, re.M), f'Bloco {n} já está no Doc'
    ult = max(map(int, re.findall(r'^Trecho (\d+) —', t, re.M)))
    out = f'/tmp/junta_b{n}.txt'
    r = subprocess.run(['python3', os.path.join(D, 'gen_taschen.py'), str(n), str(ult + 1), str(ult), out], capture_output=True, text=True, cwd=D)
    print(r.stdout.strip()); assert r.stdout.strip().endswith('ERROS: []'), 'há erros'
    open(DOC, 'a', encoding='utf-8').write('\n\n' + conv(open(out, encoding='utf-8').read()))
os.chdir(os.path.join(D, '..'))
print(subprocess.run(['python3', '-I', 'ferramentas/parse_trechos.py', 'fontes/doc-trechos-livro-dos-simbolos.txt', 'O Livro dos Símbolos (Taschen/ARAS)', 'trechos/livro-dos-simbolos.json', 'trechos/livro-dos-simbolos.md'], capture_output=True, text=True).stdout)
