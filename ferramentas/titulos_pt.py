#!/usr/bin/env python3
"""Títulos reais em português para o acervo ampliado: rótulo pt e pt-BR do Wikidata,
título do artigo na Wikipédia em português e, por último, apelidos em português.
Sem título real, usa a tradução de fórmulas (curar_acervo.traduz) só quando ela é completa."""
import json, sys, time, urllib.parse, urllib.request
sys.path.insert(0, 'ferramentas')
from curar_acervo import traduz

UA = {'User-Agent': 'AtelierPsi/1.0 (open-source catalog builder; https://github.com/guilhermesofe/ateli-psi)', 'Accept': 'application/sparql-results+json'}
P = 'src/acervo-ampliado.json'


def sparql(q):
    for i in range(5):
        try:
            r = urllib.request.urlopen(urllib.request.Request('https://query.wikidata.org/sparql', data=urllib.parse.urlencode({'query': q}).encode(), headers=UA), timeout=90)
            return json.loads(r.read())['results']['bindings']
        except Exception as e:
            print('tentativa', i, str(e)[:80], flush=True); time.sleep(5 * (i + 1))
    return []


def main():
    d = json.load(open(P, encoding='utf-8'))
    obras = [o for a in d['artistas'].values() for o in a['obras']]
    ids = sorted({o['q'] for o in obras})
    achados = {}
    for k in range(0, len(ids), 250):
        lote = ' '.join('wd:' + q for q in ids[k:k + 250])
        q = '''SELECT ?w ?pt ?ptbr ?wiki ?alias WHERE { VALUES ?w { %s }
          OPTIONAL { ?w rdfs:label ?pt FILTER(LANG(?pt)="pt") }
          OPTIONAL { ?w rdfs:label ?ptbr FILTER(LANG(?ptbr)="pt-br") }
          OPTIONAL { ?art schema:about ?w; schema:isPartOf <https://pt.wikipedia.org/>; schema:name ?wiki }
          OPTIONAL { ?w skos:altLabel ?alias FILTER(LANG(?alias) IN ("pt","pt-br")) } }''' % lote
        for b in sparql(q):
            w = b['w']['value'].rsplit('/', 1)[1]; a = achados.setdefault(w, {})
            for c in ('ptbr', 'pt', 'wiki', 'alias'):
                if c in b and c not in a: a[c] = b[c]['value']
        print(k + 250, '/', len(ids), flush=True)
        time.sleep(1)

    fonte = {'real': 0, 'formula': 0, 'original': 0}
    for o in obras:
        a = achados.get(o['q'], {})
        real = a.get('ptbr') or a.get('pt') or a.get('wiki') or a.get('alias')
        en = o.get('en') or o.get('t')
        if real:
            o['t'] = real.split(' (')[0] if a.get('wiki') == real and ' (' in real else real; fonte['real'] += 1
        else:
            t = traduz(en) if en else o.get('t', '')
            o['t'] = t; fonte['formula' if t != en else 'original'] += 1
    json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(fonte)


if __name__ == '__main__':
    main()
