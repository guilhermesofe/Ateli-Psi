#!/usr/bin/env python3
"""Gera src/acervo-ampliado.json a partir do Wikidata + Wikimedia Commons.

Para cada artista do acervo curado: busca o QID, baixa as obras com imagem
(título pt/en, ano, museu, técnica, gênero, o que retrata, dimensões) e, para
cada obra, mede a cor de fundo (mediana das bordas) e a paleta (5 cores).
As 221 obras curadas também recebem fundo/paleta (chave "curadas").

Uso:  python3 ferramentas/gerar_acervo.py base.json [--por-artista 80]
base.json = {"artistas": {nome: mov}, "obras": [[titulo, artista, ano, termoEN]]}
"""
import json, sys, time, hashlib, io, urllib.parse, urllib.request, statistics, threading
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

UA = {'User-Agent': 'AtelierPsi/1.0 (open-source catalog builder; https://github.com/guilhermesofe/ateli-psi)'}
SPARQL = 'https://query.wikidata.org/sparql'
POR_ART = int(sys.argv[sys.argv.index('--por-artista') + 1]) if '--por-artista' in sys.argv else 80
_lock = threading.Lock()
_ultimo = [0.0]


def get(url, tent=4, pausa=0.0):
    for i in range(tent):
        if pausa:
            with _lock:
                esp = _ultimo[0] + pausa - time.time()
                if esp > 0:
                    time.sleep(esp)
                _ultimo[0] = time.time()
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except Exception as e:
            if i == tent - 1:
                raise
            time.sleep(3 * (i + 1) + (10 if '429' in str(e) else 0))


def sparql(q):
    d = get(SPARQL + '?format=json&query=' + urllib.parse.quote(q), pausa=1.0)
    return json.loads(d)['results']['bindings']


def v(b, k):
    return b[k]['value'] if k in b else ''


def qid_artista(nome):
    q = '''SELECT ?it ?l WHERE { SERVICE wikibase:mwapi { bd:serviceParam wikibase:endpoint "www.wikidata.org";
      wikibase:api "EntitySearch"; mwapi:search "%s"; mwapi:language "pt". ?it wikibase:apiOutputItem mwapi:item.
      ?n wikibase:apiOrdinal true. } ?it wdt:P31 wd:Q5. FILTER EXISTS { ?o wdt:P170 ?it }
      ?it wikibase:sitelinks ?l } ORDER BY DESC(?l) LIMIT 1''' % nome.replace('"', '')
    r = sparql(q)
    return r[0]['it']['value'].rsplit('/', 1)[1] if r else None


def obras_de(qid, lim):
    q = '''SELECT ?w ?pt ?en ?dpt ?den (MIN(?ano) AS ?a) (SAMPLE(?img) AS ?i) (SAMPLE(?colL) AS ?col)
      (GROUP_CONCAT(DISTINCT ?matL; separator=", ") AS ?mat) (GROUP_CONCAT(DISTINCT ?genL; separator=", ") AS ?gen)
      (GROUP_CONCAT(DISTINCT ?depL; separator=", ") AS ?dep) (SAMPLE(?h) AS ?alt) (SAMPLE(?lg) AS ?larg) (SAMPLE(?sl) AS ?pop)
    WHERE { ?w wdt:P170 wd:%s; wdt:P18 ?img; wikibase:sitelinks ?sl.
      OPTIONAL { ?w wdt:P571 ?d. BIND(YEAR(?d) AS ?ano) }
      OPTIONAL { ?w rdfs:label ?pt FILTER(LANG(?pt)="pt") } OPTIONAL { ?w rdfs:label ?en FILTER(LANG(?en)="en") }
      OPTIONAL { ?w schema:description ?dpt FILTER(LANG(?dpt)="pt") } OPTIONAL { ?w schema:description ?den FILTER(LANG(?den)="en") }
      OPTIONAL { ?w wdt:P195 ?c. ?c rdfs:label ?colL FILTER(LANG(?colL) IN ("pt","en")) }
      OPTIONAL { ?w wdt:P186 ?m. ?m rdfs:label ?matL FILTER(LANG(?matL)="pt") }
      OPTIONAL { ?w wdt:P136 ?g. ?g rdfs:label ?genL FILTER(LANG(?genL)="pt") }
      OPTIONAL { ?w wdt:P180 ?p. ?p rdfs:label ?depL FILTER(LANG(?depL)="pt") }
      OPTIONAL { ?w wdt:P2048 ?h } OPTIONAL { ?w wdt:P2049 ?lg }
    } GROUP BY ?w ?pt ?en ?dpt ?den ORDER BY DESC(?pop) LIMIT %d''' % (qid, lim * 2)
    vist, out = set(), []
    for b in sparql(q):
        w = v(b, 'w').rsplit('/', 1)[1]
        if w in vist:
            continue
        vist.add(w)
        arq = urllib.parse.unquote(v(b, 'i').rsplit('/', 1)[1]).replace(' ', '_')
        if not arq.lower().endswith(('.jpg', '.jpeg', '.png', '.tif', '.tiff')):
            continue
        dims = ''
        if v(b, 'alt') and v(b, 'larg'):
            dims = '%s × %s cm' % (round(float(v(b, 'alt')), 1), round(float(v(b, 'larg')), 1))
        out.append({'q': w, 't': v(b, 'pt') or v(b, 'en'), 'en': v(b, 'en'), 'a': v(b, 'a'),
                    'd': v(b, 'dpt') or v(b, 'den'), 'm': v(b, 'col'), 'tec': v(b, 'mat'),
                    'g': v(b, 'gen'), 'r': ', '.join(v(b, 'dep').split(', ')[:8]), 'dim': dims, 'f': arq, 'h': hashlib.md5(arq.encode()).hexdigest()[:2]})
        if len(out) >= lim:
            break
    return out


def thumb(arq, w=250):
    h = hashlib.md5(arq.encode()).hexdigest()
    q = urllib.parse.quote(arq)
    suf = '.jpg' if arq.lower().endswith(('.tif', '.tiff')) else ''
    return 'https://upload.wikimedia.org/wikipedia/commons/thumb/%s/%s/%s/%dpx-%s%s' % (h[0], h[:2], q, w, q, suf)


def hexc(c):
    return '#%02x%02x%02x' % tuple(int(x) for x in c[:3])


def cores(arq):
    im = Image.open(io.BytesIO(get(thumb(arq), pausa=0.35))).convert('RGB')
    W, H = im.size
    px = im.load()
    b = max(2, min(W, H) // 12)
    borda = [px[x, y] for x in range(W) for y in list(range(b)) + list(range(H - b, H))]
    borda += [px[x, y] for y in range(H) for x in list(range(b)) + list(range(W - b, W))]
    fundo = [statistics.median(c[i] for c in borda) for i in range(3)]
    q = im.resize((80, int(80 * H / W) or 1)).quantize(colors=12, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    paleta, esc = [], []
    for _, i in sorted(q.getcolors(), reverse=True):
        c = pal[i * 3:i * 3 + 3]
        if all(sum((a - b) ** 2 for a, b in zip(c, e)) > 1600 for e in esc):
            esc.append(c); paleta.append(hexc(c))
        if len(paleta) == 5:
            break
    return hexc(fundo), paleta, round(W / H, 3)


def busca_curada(termo):
    q = '''SELECT ?it WHERE { SERVICE wikibase:mwapi { bd:serviceParam wikibase:endpoint "www.wikidata.org";
      wikibase:api "EntitySearch"; mwapi:search "%s"; mwapi:language "en". ?it wikibase:apiOutputItem mwapi:item.
      ?n wikibase:apiOrdinal true. } ?it wdt:P18 ?i; wdt:P170 ?c. } ORDER BY ?n LIMIT 1''' % termo.replace('"', '')
    r = sparql(q)
    return r[0]['it']['value'].rsplit('/', 1)[1] if r else None


def main():
    base = json.load(open(sys.argv[1], encoding='utf-8'))
    saida = 'src/acervo-ampliado.json'
    try:
        res = json.load(open(saida, encoding='utf-8'))
    except Exception:
        res = {'artistas': {}, 'curadas': {}}
    for nome in base['artistas']:
        if nome in res['artistas'] and res['artistas'][nome].get('obras'):
            continue
        try:
            qid = qid_artista(nome)
            obras = obras_de(qid, POR_ART) if qid else []
        except Exception as e:
            print('ERRO', nome, e); continue
        res['artistas'][nome] = {'q': qid, 'obras': obras}
        print(nome, qid, len(obras), flush=True)
        json.dump(res, open(saida, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    # obras curadas -> item do Wikidata
    for t, art, ano, termo in base['obras']:
        if t in res['curadas']:
            continue
        cand = [o for o in res['artistas'].get(art, {}).get('obras', []) if termo and o['en'] and
                (termo.lower().split(' by ')[0] in o['en'].lower() or o['en'].lower() in termo.lower())]
        o = cand[0] if cand else None
        if not o:
            try:
                q = busca_curada(termo.split(' by ')[0] + ' ' + art.split()[-1])
            except Exception:
                q = None
            if q:
                r = sparql('SELECT ?i WHERE { wd:%s wdt:P18 ?i } LIMIT 1' % q)
                if r:
                    o = {'q': q, 'f': urllib.parse.unquote(v(r[0], 'i').rsplit('/', 1)[1]).replace(' ', '_')}
        res['curadas'][t] = {'q': o['q'], 'f': o['f'], 'h': hashlib.md5(o['f'].encode()).hexdigest()[:2]} if o else {}
        print('curada', t, bool(o), flush=True)
    json.dump(res, open(saida, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    # cores
    todas = [o for a in res['artistas'].values() for o in a['obras'] if 'bg' not in o]
    todas += [o for o in res['curadas'].values() if o.get('f') and 'bg' not in o]
    print('medindo cores de', len(todas), flush=True)

    def faz(o):
        try:
            o['bg'], o['pal'], o['ar'] = cores(o['f'])
        except Exception as e:
            print('img', o['f'][:50], str(e)[:60], flush=True)
    with ThreadPoolExecutor(3) as ex:
        for k, _ in enumerate(ex.map(faz, todas)):
            if k % 200 == 0:
                print('cores', k, flush=True)
                json.dump(res, open(saida, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(res, open(saida, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    n = sum(len(a['obras']) for a in res['artistas'].values())
    print('FIM', n, 'obras;', sum(1 for c in res['curadas'].values() if c.get('bg')), 'curadas com fundo')


if __name__ == '__main__':
    main()
