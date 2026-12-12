"""Teste do cruzamento trecho-obra (fora do app).
Elos: símbolo (mesmo verbete, do Índice Cruzado) = 3 por verbete (máx. 2 contados);
subitem igual = 2; só eixo igual = 1. SEM ENCAIXE liga apenas por símbolo.
Uso: python3 teste_cruzamento.py acervo.json taxonomia.json indice.xlsx saida.xlsx trechos1.json ..."""
import sys, json, re, collections, openpyxl
from openpyxl.styles import Font
ac, tx, idx, out, *tj = sys.argv[1:]
A = json.load(open(ac)); OB = {}
for art, v in A['artistas'].items():
    for o in v['obras']: OB[o['q']] = (o['t'], art, o.get('a', ''))
TXO = json.load(open(tx))['obras']; RAM = {q: [r[0] for r in v] for q, v in TXO.items()}
STOP = set('entre sobre como contra diante mesmo outra outro pelo pela pelos pelas desde ainda quando onde sendo seus suas aquele aquela isto isso este esta essa esse coisa porque'.split())
import unicodedata
def pal(x): x = unicodedata.normalize('NFD', (x or '').lower()); x = ''.join(ch for ch in x if not unicodedata.combining(ch)); return {w[:6] for w in re.findall(r'[a-z]{5,}', x) if w not in STOP}
ANC = {q: pal(' '.join(r[1] for r in v)) for q, v in TXO.items()}
USO = collections.Counter()
COL = {'Psicologia e Alquimia (OC 12)': 'Trechos do OC 12', 'Os Arquétipos e o Inconsciente Coletivo (OC 9/1)': 'Trechos do OC 9/1', 'O Homem e seus Símbolos': 'Trechos de O Homem e seus Símbolos'}
wb = openpyxl.load_workbook(idx, read_only=True); ws = wb['Ligações']; rows = ws.iter_rows(values_only=True); H = list(next(rows))
SIM = collections.defaultdict(lambda: collections.defaultdict(set))  # (col,num) -> q -> {verbete}
for r in rows:
    d = dict(zip(H, r))
    for col in COL.values():
        for m in re.finditer(r'(?:^|; )(\d+) — ', d.get(col) or ''):
            SIM[(col, int(m.group(1)))][d['Q']].add(d['Verbete do Dicionário'] or d['Elemento'])
sub = lambda c: (re.match(r'(\d+\.\d+)', c or '') or [None, None])[1] if c and not c.startswith('SEM') else None
P = []; RES = []
for f in tj:
    L = json.load(open(f)); col = COL.get(L['livro'])
    for t in L['trechos']:
        s = sub(t['classificacao']); e = s.split('.')[0] if s else None
        cand = collections.defaultdict(lambda: [0, [], 0, 0])
        for q, vs in SIM.get((col, t['numero']), {}).items():
            c = cand[q]; c[1] = sorted(vs); c[2] = 3 * min(len(vs), 2)
        tp = pal(t['titulo'] + ' ' + t['ancora'] + ' ' + t['citacao'])
        if s:
            for q, rs in RAM.items():
                if s in rs:
                    cand[q][3] = 2; ov = len(tp & ANC.get(q, set()))
                    cand[q].append(ov)
                elif any(r.split('.')[0] == e for r in rs) and q in cand: cand[q][3] = max(cand[q][3], 1)
        lst = []
        for q, c in cand.items():
            if q not in OB: continue
            c[0] = c[2] + c[3]
            if c[0] < 2: continue
            mot = []
            if c[1]: mot.append('símbolo: ' + ', '.join(c[1]))
            if c[3] == 2: mot.append('subitem ' + s)
            elif c[3] == 1: mot.append('eixo ' + e)
            ov = c[4] if len(c) > 4 else 0
            if ov >= 2: c[0] += 1; mot.append('âncora: %d palavras em comum' % ov)
            lst.append((c[0], bool(c[1]), q, ' + '.join(mot), ov))
        lst.sort(key=lambda x: (-x[0], -x[1], -x[4], USO[x[2]], x[2]))
        top, vis = [], set()
        for x in lst:
            k = (OB[x[2]][0].split(' · nº')[0], OB[x[2]][1])
            if k in vis: continue
            vis.add(k); top.append(x)
            if len(top) == 5: break
        for x in top: USO[x[2]] += 1
        for i, (n, b, q, m, _) in enumerate(top, 1):
            P.append([L['livro'], t['numero'], t['titulo'], t['classificacao'], i, n, OB[q][0], OB[q][1], OB[q][2], q, m,
                      'forte' if n >= 5 else 'média' if n >= 3 else 'fraca'])
        RES.append([L['livro'], t['numero'], t['titulo'], t['classificacao'], len(lst), sum(x[1] for x in lst), top[0][0] if top else 0])
o = openpyxl.Workbook(); w = o.active; w.title = 'Pares'
w.append(['Livro', 'Trecho', 'Título', 'Classificação', 'Posição', 'Nota', 'Obra', 'Artista', 'Ano', 'Q', 'Motivo da ligação', 'Força'])
for p in P: w.append(p)
w2 = o.create_sheet('Por trecho'); w2.append(['Livro', 'Trecho', 'Título', 'Classificação', 'Candidatas', 'Com símbolo', 'Melhor nota'])
for r in RES: w2.append(r)
# testes
T = o.create_sheet('Testes'); T.append(['Teste', 'Resultado', 'Detalhe'])
tot = len(RES); semp = [r for r in RES if r[4] == 0]
T.append(['Trechos com pelo menos 1 obra', f'{tot-len(semp)}/{tot}', ''])
T.append(['Trechos sem nenhuma obra', len(semp), '; '.join(f'{r[0][:12]} {r[1]}' for r in semp[:40])])
fo = collections.Counter(p[11] for p in P); T.append(['Pares por força', str(dict(fo)), 'forte = símbolo+subitem ou 2 símbolos'])
# 1º lugar com símbolo
pri = [p for p in P if p[4] == 1]; T.append(['1º lugar ligado por símbolo', f'{sum("símbolo" in p[10] for p in pri)}/{len(pri)}', ''])
# mandalas: trechos 7.6 devem trazer obras 7.6
m = [p for p in pri if p[3].startswith('7.6')]; T.append(['Trechos 7.6 → obra 7.6 no 1º lugar', f'{sum("7.6" in RAM.get(p[9], []) for p in m)}/{len(m)}', ''])
# coerência: obra no 1º lugar fora do eixo do trecho e sem símbolo (não deveria existir)
bad = [p for p in pri if 'símbolo' not in p[10] and sub(p[3]) not in RAM.get(p[9], [])]
T.append(['1º lugar sem símbolo e fora do subitem (erro)', len(bad), ''])
# concentração: mesma obra repetida demais
cnt = collections.Counter(p[9] for p in P); T.append(['Obras mais repetidas', '; '.join(f'{OB[q][0]} ({n})' for q, n in cnt.most_common(8)), 'repetição alta = obra "coringa"'])
for s in o.worksheets:
    for c in s[1]: c.font = Font(bold=True)
o.save(out); print('pares', len(P), 'trechos', tot)
for r in T.iter_rows(values_only=True): print(r)
