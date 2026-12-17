# Para as obras do Art Institute of Chicago no acervo: acha a mesma obra no Wikimedia Commons
# pela Wikidata (P4610 = ID da obra no AIC, P18 = imagem) e, se faltar, pela busca do Commons.
# Grava dados/aic-commons.json {aicID: {f, w, h, via}}.
import json, re, time, urllib.parse, urllib.request
UA = {'User-Agent': 'AteliePsi/1.0 (conferencia de acervo)'}
def get(u):
    for t in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r: return json.load(r)
        except Exception as e: time.sleep(5 * (t + 1))
    return {}
A = json.load(open('src/acervo-ampliado.json', encoding='utf-8'))
obras = [o for v in A['artistas'].values() for o in v['obras'] if str(o.get('q', '')).startswith('aic')]
ids = [o['q'][3:] for o in obras]
q = 'SELECT ?id ?img WHERE { VALUES ?id { %s } ?i wdt:P4610 ?id; wdt:P18 ?img }' % ' '.join('"%s"' % i for i in ids)
r = get('https://query.wikidata.org/sparql?format=json&query=' + urllib.parse.quote(q))
out = {}
for b in r.get('results', {}).get('bindings', []):
    out.setdefault('aic' + b['id']['value'], {'f': urllib.parse.unquote(b['img']['value'].rsplit('/', 1)[1]).replace('_', ' '), 'via': 'wikidata'})
for o in obras:
    if o['q'] in out: continue
    s = get('https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=3&srsearch=' + urllib.parse.quote('"Art Institute of Chicago" ' + o['t'][:80]))
    hits = [h['title'][5:] for h in s.get('query', {}).get('search', []) if re.search(r'\.(jpe?g|png|tiff?)$', h['title'], re.I)]
    if hits: out[o['q']] = {'f': hits[0], 'via': 'busca', 'cand': hits}
    time.sleep(1)
for k, v in out.items():
    ii = get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=size&titles=' + urllib.parse.quote('File:' + v['f']))
    for p in ii.get('query', {}).get('pages', {}).values():
        if p.get('imageinfo'): v['w'], v['h'] = p['imageinfo'][0]['width'], p['imageinfo'][0]['height']
    time.sleep(0.5)
json.dump(out, open('dados/aic-commons.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(obras), 'obras AIC;', sum(v['via'] == 'wikidata' for v in out.values()), 'pela Wikidata;', sum(v['via'] == 'busca' for v in out.values()), 'pela busca')
