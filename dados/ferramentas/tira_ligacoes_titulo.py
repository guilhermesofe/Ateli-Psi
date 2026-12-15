"""Tira do Índice Cruzado (src/trechos-livros.json, campo "indice") as ligações que vinham só do título da obra
(aprovado pelo Arthur em 15/12): os verbetes da obra que só o título dava (planilha de ligações, origem "Título da obra")
e os trechos ligados à obra só por esses verbetes. Fica o trecho que também passa por um mito ou símbolo que a obra
retrata (src/mitos-obras.json, src/simbolos-obras.json). Também tira essas linhas da planilha de ligações.
Uso: python3 -I dados/ferramentas/tira_ligacoes_titulo.py"""
import json, re, os, csv, unicodedata, collections
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def norm(s):
    s = unicodedata.normalize('NFD', s.lower()); return ''.join(c for c in s if not unicodedata.combining(c))
J = lambda *p: json.load(open(os.path.join(R, *p), encoding='utf-8'))
pl = os.path.join(R, 'dados', 'planilhas', 'indice-cruzado-ligacoes.csv')
lig = list(csv.DictReader(open(pl, encoding='utf-8')))
wd, tit = collections.defaultdict(set), collections.defaultdict(set)
for x in lig: (wd if x['Origem'].startswith('Wikidata') else tit)[x['Q']].add(x['Verbete do Dicionário'])
SO, MO, ST, MT = J('src', 'simbolos-obras.json'), J('src', 'mitos-obras.json'), J('src', 'simbolos-trechos.json'), J('src', 'mitos-trechos.json')
prot = collections.defaultdict(set)
for k, qs in SO.items():
    for q in qs: prot[q].update(ST.get(k, []))
for k, qs in MO.items():
    for q in qs: prot[q].update(MT.get(k, []))
p = os.path.join(R, 'src', 'trechos-livros.json'); TL = json.load(open(p, encoding='utf-8')); TID = {t['id']: t for t in TL['trechos']}
rx = lambda w: re.compile(r'\b' + re.escape(norm(w)) + r's?\b')
antes = sum(len(v['t']) for v in TL['indice'].values()); sai_v = sai_t = fica_prot = 0
for q, v in TL['indice'].items():
    so_tit = [w for w in v.get('v', []) if w in tit[q] and w not in wd[q]]
    if not so_tit: continue
    rt, ro = [rx(w) for w in so_tit], [rx(w) for w in v['v'] if w not in so_tit]
    novo = []
    for i in v['t']:
        tt = TID.get(i); nt = norm(tt['tit']) if tt else ''
        if tt and any(r.search(nt) for r in rt) and not any(r.search(nt) for r in ro):
            if i in prot[q]: fica_prot += 1; novo.append(i)
            else: sai_t += 1
        else: novo.append(i)
    v['t'] = novo; v['v'] = [w for w in v['v'] if w not in so_tit]; sai_v += len(so_tit)
TL['indice'] = {q: v for q, v in TL['indice'].items() if v['t'] or v['v']}
json.dump(TL, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
fica = [x for x in lig if x['Origem'] != 'Título da obra']
with open(pl, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(lig[0].keys())); w.writeheader(); w.writerows(fica)
depois = sum(len(v['t']) for v in TL['indice'].values())
r = {'verbetes_tirados': sai_v, 'ligacoes_obra_trecho_tiradas': sai_t, 'mantidas_por_mito_ou_simbolo': fica_prot,
     'ligacoes_antes': antes, 'ligacoes_depois': depois, 'obras_no_indice': len(TL['indice']),
     'linhas_da_planilha_tiradas': len(lig) - len(fica), 'linhas_da_planilha': len(fica)}
json.dump(r, open(os.path.join(R, 'dados', 'mitos-simbolos', 'titulo-tirado-do-indice.json'), 'w'), ensure_ascii=False, indent=1)
print(r)
