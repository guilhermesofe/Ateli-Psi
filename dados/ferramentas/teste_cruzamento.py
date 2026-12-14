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
def _sem(x): x = unicodedata.normalize('NFD', (x or '').lower()); return ''.join(ch for ch in x if not unicodedata.combining(ch))
import os
SIN = {}
_sp = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sinonimos-grafia.json')
if os.path.exists(_sp):
    for g in json.load(open(_sp, encoding='utf-8'))['grupos']:
        for v in g[1:]: SIN[_sem(v)] = _sem(g[0])
def pal(x): return {SIN.get(w, w)[:6] for w in re.findall(r'[a-z]{4,}', _sem(x)) if len(SIN.get(w, w)) >= 5 and w not in STOP}
ANC = {q: pal(' '.join(r[1] for r in v)) for q, v in TXO.items()}
USO = collections.Counter(); SOLO = collections.Counter()
COL = {'Psicologia e Alquimia (OC 12)': 'Trechos do OC 12', 'Os Arquétipos e o Inconsciente Coletivo (OC 9/1)': 'Trechos do OC 9/1', 'O Homem e seus Símbolos': 'Trechos de O Homem e seus Símbolos', 'O Livro dos Símbolos (Taschen/ARAS)': 'Trechos de O Livro dos Símbolos'}
wb = openpyxl.load_workbook(idx, read_only=True); ws = wb['Ligações']; rows = ws.iter_rows(values_only=True); H = list(next(rows))
SIM = collections.defaultdict(lambda: collections.defaultdict(set))  # (col,num) -> q -> {verbete}
for r in rows:
    d = dict(zip(H, r))
    for col in COL.values():
        for m in re.finditer(r'(?:^|; )(\d+) — ', d.get(col) or ''):
            SIM[(col, int(m.group(1)))][d['Q']].add(d['Verbete do Dicionário'] or d['Elemento'])
FREQ = collections.Counter()
for k, d in SIM.items():
    pass
QV = collections.defaultdict(set)
for k, d in SIM.items():
    for q, vs in d.items():
        for v in vs: QV[v].add(q)
ABST = {'ALMA', 'SONHO', 'MUNDO', 'MORTE', 'VIDA', 'AMOR', 'ESPÍRITO', 'TEMPO', 'DEUS', 'CRIAÇÃO', 'HOMEM', 'MULHER', 'NOITE', 'DIA'}
peso = lambda v: 1 if v in ABST else 3 if len(QV[v]) <= 60 else 2 if len(QV[v]) <= 250 else 1
sub = lambda c: (re.match(r'(\d+\.\d+)', c or '') or [None, None])[1] if c and not c.startswith('SEM') else None
P = []; RES = []; BUS = []
for f in tj:
    L = json.load(open(f)); col = COL.get(L['livro'])
    for t in L['trechos']:
        s = sub(t['classificacao']); e = s.split('.')[0] if s else None
        cand = collections.defaultdict(lambda: [0, [], 0, 0])
        for q, vs in SIM.get((col, t['numero']), {}).items():
            c = cand[q]; c[1] = sorted(vs); c[2] = sum(sorted((peso(v) for v in vs), reverse=True)[:2])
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
            ov = c[4] if len(c) > 4 else 0
            if not c[1] and ov < 1: continue          # só subitem, sem nada concreto: fora
            fraco = (not c[1]) or (len(c[1]) == 1 and c[3] == 0 and ov < 2)
            if fraco and SOLO[q] >= 8: continue   # obra coringa: até 8 trechos por elo fraco
            if c[0] < 2: continue
            if USO[q] >= 12 and c[0] < 5: continue   # obra coringa: depois de 12 usos, só elos fortes
            mot = []
            if c[1]: mot.append('símbolo: ' + ', '.join(c[1]))
            if c[3] == 2: mot.append('subitem ' + s)
            elif c[3] == 1: mot.append('eixo ' + e)
            if ov >= 2: c[0] += 1; mot.append('âncora: %d palavras em comum' % ov)
            lst.append((c[0], bool(c[1]), q, ' + '.join(mot), ov))
        lst.sort(key=lambda x: (-(x[0] - (USO[x[2]] >= 6)), -x[1], -x[4], USO[x[2]], x[2]))   # uso alto custa 1 ponto
        top, vis = [], set()
        for x in lst:
            k = (OB[x[2]][0].split(' · nº')[0], OB[x[2]][1])
            if k in vis: continue
            vis.add(k); top.append(x)
            if len(top) == 5: break
        if not top:   # sem símbolo e sem subitem útil: tenta só pela âncora (fraca, mín. 3 palavras)
            mesmo = lambda q: e and any(r.split('.')[0] == e for r in RAM.get(q, ()))
            alt = sorted(((len(tp & ANC.get(q, set())), q) for q in OB if USO[q] < 12 and len(tp & ANC.get(q, set())) >= (2 if mesmo(q) else 3)), key=lambda x: (-x[0], -bool(mesmo(x[1])), USO[x[1]]))
            for ov, q in alt[:3]: top.append((1, False, q, 'só âncora: %d palavras em comum' % ov, ov))
        for x in top:
            USO[x[2]] += 1
            if ' + ' not in x[3]: SOLO[x[2]] += 1
        for i, (n, b, q, m, _) in enumerate(top, 1):
            P.append([L['livro'], t['numero'], t['titulo'], t['classificacao'], i, n, OB[q][0], OB[q][1], OB[q][2], q, m,
                      'forte' if n >= 5 else 'média' if n >= 3 else 'fraca'])
            BUS.append((n, L['livro'], t['numero'], t['titulo'], OB[q][0], OB[q][1], m))
        RES.append([L['livro'], t['numero'], t['titulo'], t['classificacao'], len(top), sum(x[1] for x in lst), top[0][0] if top else 0])
o = openpyxl.Workbook(); w = o.active; w.title = 'Pares'
w.append(['Livro', 'Trecho', 'Título', 'Classificação', 'Posição', 'Nota', 'Obra', 'Artista', 'Ano', 'Q', 'Motivo da ligação', 'Força'])
for p in P: w.append(p)
w2 = o.create_sheet('Por trecho'); w2.append(['Livro', 'Trecho', 'Título', 'Classificação', 'Candidatas', 'Com símbolo', 'Melhor nota'])
for r in RES: w2.append(r)
B = o.create_sheet('Busca por símbolo'); B.append(['Símbolo', 'Posição', 'Nota', 'Livro', 'Trecho', 'Título', 'Obra', 'Artista', 'Motivo'])
G = collections.defaultdict(list)
for b in BUS:
    m = re.search(r'símbolo: ([^+]*)', b[6])
    if m:
        for v in m.group(1).strip().split(', '): G[v].append(b)
for v in sorted(G):
    vt, vo, i = set(), set(), 0
    for b in sorted(G[v], key=lambda x: -x[0]):   # na busca: 1 par por trecho e 1 por obra
        if (b[1], b[2]) in vt or (b[4], b[5]) in vo: continue
        vt.add((b[1], b[2])); vo.add((b[4], b[5])); i += 1; B.append([v, i, b[0], *b[1:]])
        if i == 10: break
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
T.append(['1º lugar só por âncora (fallback)', sum('só âncora' in p[10] for p in pri), ''])
bad = [p for p in pri if 'símbolo' not in p[10] and 'só âncora' not in p[10] and sub(p[3]) not in RAM.get(p[9], [])]
T.append(['1º lugar sem símbolo e fora do subitem (erro)', len(bad), ''])
# concentração: mesma obra repetida demais
cnt = collections.Counter(p[9] for p in P); T.append(['Obras mais repetidas', '; '.join(f'{OB[q][0]} ({n})' for q, n in cnt.most_common(8)), 'repetição alta = obra "coringa"'])
for s in o.worksheets:
    for c in s[1]: c.font = Font(bold=True)
o.save(out); print('pares', len(P), 'trechos', tot)
for r in T.iter_rows(values_only=True): print(r)
