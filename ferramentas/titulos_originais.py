#!/usr/bin/env python3
"""Título original de cada obra (propriedade P1476 do Wikidata, com o idioma) -> campo "orig"/"lg"."""
import json, sys, time
sys.path.insert(0, 'ferramentas')
from titulos_pt import sparql  # noqa: reaproveita a consulta (o módulo só roda o resto quando executado)

P = 'src/acervo-ampliado.json'
d = json.load(open(P, encoding='utf-8'))
obras = [o for a in d['artistas'].values() for o in a['obras']]
ids = sorted({o['q'] for o in obras}); orig = {}
for k in range(0, len(ids), 300):
    q = 'SELECT ?w ?t WHERE { VALUES ?w { %s } ?w wdt:P1476 ?t }' % ' '.join('wd:' + x for x in ids[k:k + 300])
    for b in sparql(q):
        orig.setdefault(b['w']['value'].rsplit('/', 1)[1], (b['t']['value'], b['t'].get('xml:lang', '')))
    time.sleep(1)
n = 0
for o in obras:
    if o['q'] in orig:
        t, lg = orig[o['q']]
        if t and t not in (o.get('t'), ) and lg != 'pt':
            o['orig'] = t; o['lg'] = lg; n += 1
json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('títulos originais:', len(orig), '| guardados (diferentes do título exibido):', n)
from collections import Counter
print(Counter(o.get('lg') for o in obras if o.get('orig')).most_common(10))
