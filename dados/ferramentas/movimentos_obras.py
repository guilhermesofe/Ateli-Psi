"""Movimento artístico de cada obra, pela Wikidata (P135 da obra; se não houver, P135 do autor, via P170).
Entrada: JSON {"obra": {Q: [[Qmov, rótulo]]}, "art": {Q: [[Qmov, rótulo]]}} gerado por consulta SPARQL.
Saída: src/movimentos-obras.json {Q: {"g": [grupos], "l": [rótulos], "o": 1 se da própria obra}}."""
import json, sys, unicodedata
R = [('Pré-Rafaelismo', ['pre-rafael']), ('Neoimpressionismo', ['neoimpress', 'pontilh', 'divisionis']),
     ('Pós-impressionismo', ['pos-impress', 'cloison', 'sintetis', 'pont-aven', 'nabis']),
     ('Surrealismo', ['surreal']), ('Expressionismo', ['expressionis', 'die brucke', 'blaue reiter']),
     ('Impressionismo', ['impressionis']), ('Maneirismo', ['maneiris']),
     ('Renascimento', ['renasc', 'quattrocento', 'cinquecento', 'escola florentina', 'escola de veneza', 'escola de siena', 'pintura flamenga (seculos xv']),
     ('Barroco', ['barroc', 'caravag', 'seculo de ouro', 'tenebris']), ('Rococó', ['rococ']),
     ('Neoclassicismo', ['neoclass', 'classicismo']), ('Romantismo', ['romantis', 'hudson river']),
     ('Realismo', ['realismo', 'barbizon']), ('Simbolismo', ['simbolis']),
     ('Art Nouveau', ['arte nova', 'jugendstil', 'art nouveau', 'secess', 'modernisme']),
     ('Fauvismo', ['fauv']), ('Cubismo', ['cubis', 'orfis']), ('Futurismo', ['futuris']), ('Dadaísmo', ['dada']),
     ('Abstracionismo', ['abstra', 'bauhaus', 'de stijl', 'construtiv', 'suprematis']),
     ('Ukiyo-e', ['ukiyo', 'xilogravura no japao']), ('Gótico', ['gotic']), ('Art Déco', ['art deco']), ('Pop art', ['pop art'])]
def sem(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')
def grupos(rots):
    g = []
    for r in rots:
        t = sem(r)
        for nome, ks in R:
            if any(k in t for k in ks) and not (nome == 'Realismo' and 'surreal' in t):
                if nome not in g: g.append(nome)
                break
    return g
d = json.load(open(sys.argv[1], encoding='utf-8'))
out = {}
for q in set(d['obra']) | set(d['art']):
    proprio = q in d['obra'] and grupos([x[1] for x in d['obra'][q]])
    fonte = d['obra'][q] if proprio else d['art'].get(q, [])
    rots = sorted({x[1] for x in fonte}); g = grupos(rots)
    if g: out[q] = {'g': g, 'l': rots, **({'o': 1} if proprio else {})}
json.dump(out, open('src/movimentos-obras.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
c = Counter(x for v in out.values() for x in v['g'])
print(len(out), 'obras com movimento'); print(c.most_common())
