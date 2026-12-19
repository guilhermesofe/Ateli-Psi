# Para as obras do Art Institute que só têm a imagem de 400 px (img == imgm): procura candidatas
# grandes no Commons (Wikidata P4610 e busca por título). Só lista candidatas; a troca é conferida à mão.
# Grava dados/aic-grandes.json {aicID: {t, cand:[{f, w, h, via}]}}.
import json, re, time, urllib.parse, urllib.request
UA = {'User-Agent': 'AteliePsi/1.0 (conferencia de acervo)'}
def get(u):
    for t in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r: return json.load(r)
        except Exception: time.sleep(5 * (t + 1))
    return {}
A = json.load(open('src/acervo-ampliado.json', encoding='utf-8'))
obras = [o for v in A['artistas'].values() for o in v['obras'] if 'artic.edu' in str(o.get('img', '')) and o.get('img') == o.get('imgm')]
def aid(o):
    m = re.search(r'artworks/(\d+)', json.dumps(o)); return str(o.get('q', ''))[3:] if str(o.get('q', '')).startswith('aic') else (m.group(1) if m else '')
out = {}
ids = [aid(o) for o in obras if aid(o)]
q = 'SELECT ?id ?img WHERE { VALUES ?id { %s } ?i wdt:P4610 ?id; wdt:P18 ?img }' % ' '.join('"%s"' % i for i in ids)
wd = {}
for b in get('https://query.wikidata.org/sparql?format=json&query=' + urllib.parse.quote(q)).get('results', {}).get('bindings', []):
    wd.setdefault(b['id']['value'], urllib.parse.unquote(b['img']['value'].rsplit('/', 1)[1]).replace('_', ' '))
for o in obras:
    k = aid(o) or o['t']; c = []
    if aid(o) in wd: c.append({'f': wd[aid(o)], 'via': 'wikidata'})
    for termo in (o['t'][:80], '"Art Institute of Chicago" ' + o['t'][:60]):
        s = get('https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=5&srsearch=' + urllib.parse.quote(termo))
        for h in s.get('query', {}).get('search', []):
            f = h['title'][5:]
            if re.search(r'\.(jpe?g|png|tiff?)$', f, re.I) and f not in [x['f'] for x in c]: c.append({'f': f, 'via': 'busca'})
        time.sleep(1)
    for x in c:
        ii = get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=size|url&titles=' + urllib.parse.quote('File:' + x['f']))
        for p in ii.get('query', {}).get('pages', {}).values():
            if p.get('imageinfo'): x['w'], x['h'] = p['imageinfo'][0]['width'], p['imageinfo'][0]['height']
        time.sleep(0.5)
    out[k] = {'t': o['t'], 'img': o['img'], 'cand': c}
json.dump(out, open('dados/aic-grandes.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(obras), 'obras;', sum(1 for v in out.values() if any(x.get('via') == 'wikidata' for x in v['cand'])), 'com Wikidata;', sum(1 for v in out.values() if v['cand']), 'com candidatas')
