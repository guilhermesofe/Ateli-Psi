"""Coleta extra de mandalas em domínio público: Metropolitan Museum (isPublicDomain) e Europeana
(só Public Domain Mark / CC0). Mesmo formato de tools/mandalas.py; junta com o arquivo bruto existente.
Uso: python3 tools/mandalas2.py entrada_bruta.json saida.json"""
import json, re, sys, time, urllib.parse, urllib.request
sys.path.insert(0, 'tools')
from mandalas import BOM, RUIM, UA

def get(url):
    for t in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40))
        except Exception as e: err = e; time.sleep(2 + t * 4)
    print('falhou', url[:100], err, file=sys.stderr); return {}

TIT = re.compile(r'mandala|thangka|wheel of (life|existence|becoming|the law|dharma)|bhava|rose window|rosace|cosmic|cosmolog|cosmos|chakra|cakra|zodiac|yantra|alchem|kalachakra|labyrinth|tree of life|mappa|celestial|universe|astrolog|planisphere|vajradhatu|garbhadhatu|womb world|diamond world|sri ', re.I)
NAO = re.compile(r'figure of|figurine|mortuary|tile|textile|cup|bowl|vase|box|plate|coin|button|bead|mirror|clasp|statue|sculpture|vessel|incense|bell|ewer', re.I)

def met(termos):
    out = {}
    for t in termos:
        ids, off = [], 0
        while True:
            d = get('https://collectionapi.metmuseum.org/public/collection/v1.1/search?' + urllib.parse.urlencode({'hasImages': 'true', 'q': t, 'limit': 100, 'offset': off}))
            ids += d.get('objectIDs') or []; off += 100
            if off >= min(d.get('total', 0), 600): break
        for i in ids:
            if 'met' + str(i) in out: continue
            o = get(f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{i}')
            if not o.get('isPublicDomain') or not o.get('primaryImage'): continue
            tit = o.get('title') or ''
            if not TIT.search(tit) or NAO.search(tit + ' ' + (o.get('classification') or '') + ' ' + (o.get('objectName') or '')): continue
            out['met' + str(i)] = dict(q='met' + str(i), t=tit, a=o.get('objectDate') or '', autor=o.get('artistDisplayName') or o.get('culture') or 'Anônimo', cult=o.get('culture') or o.get('country') or '',
                tec=o.get('medium') or '', desc='', m='The Metropolitan Museum of Art', img=o['primaryImage'], imgm=o.get('primaryImageSmall') or o['primaryImage'], fonte=o.get('objectURL') or '', lic='CC0')
            time.sleep(.08)
    return out

def europeana(termos):
    out = {}
    for t in termos:
        cur = '*'
        for _ in range(6):
            d = get('https://api.europeana.eu/record/v2/search.json?' + urllib.parse.urlencode({'wskey': 'api2demo', 'query': t, 'media': 'true', 'rows': 100, 'cursor': cur, 'qf': 'RIGHTS:*publicdomain*', 'profile': 'rich'}))
            for o in d.get('items', []):
                tit = (o.get('title') or [''])[0]; img = (o.get('edmIsShownBy') or [''])[0]
                if not img or not TIT.search(tit + ' ' + ' '.join(o.get('dcDescription') or [])[:300]) or NAO.search(tit): continue
                if (o.get('type') or '') not in ('IMAGE',): continue
                k = 'eu' + re.sub(r'\W', '', o['id'])[-24:]
                out[k] = dict(q=k, t=tit[:160], a=(o.get('year') or [''])[0], autor=(o.get('dcCreator') or ['Anônimo'])[0][:80], cult=(o.get('country') or [''])[0],
                    tec='', desc=' '.join(o.get('dcDescription') or [])[:600], m=(o.get('dataProvider') or ['Europeana'])[0][:80], img=img, imgm=(o.get('edmPreview') or [img])[0], fonte=(o.get('guid') or ''), lic='Domínio público')
            cur = d.get('nextCursor')
            if not cur: break
    return out

if __name__ == '__main__':
    base = json.load(open(sys.argv[1], encoding='utf-8'))
    T = ['mandala', 'thangka', 'wheel of life', 'rose window', 'cosmic diagram', 'cosmology', 'zodiac', 'yantra', 'alchemy', 'kalachakra', 'labyrinth', 'tree of life', 'celestial', 'astrology', 'mappa mundi', 'planisphere', 'vajradhatu', 'womb world']
    m = met(T); print('met', len(m), file=sys.stderr)
    e = europeana(T); print('europeana', len(e), file=sys.stderr)
    base.update(m); base.update(e)
    json.dump(base, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
    print('total', len(base), file=sys.stderr)
