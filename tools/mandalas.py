"""Coleção "Mandalas": obras em domínio público de acervos abertos (Cleveland Museum of Art, CC0;
Art Institute of Chicago, só is_public_domain). Junta em src/acervo-ampliado.json, num grupo de artista
por origem, com o campo col='mandala'. Idempotente: refaz o grupo a cada execução.
Uso: python3 tools/mandalas.py [saida_bruta.json]"""
import json, re, sys, time, urllib.parse, urllib.request
UA = {'User-Agent': 'AteliePsi/1.0 (catalogo de obras de dominio publico)'}
BOM = re.compile(r'mandala|thangka|wheel of (life|existence|becoming)|bhavacakra|rose window|rosace|cosmic|cosmolog|cosmos|chakra|cakra|zodiac|celestial|yantra|alchem|universe|sun disk|astrolog|rosette|circle of|world map|mappa mundi|labyrinth|tree of life|kalachakra|sri chakra', re.I)
RUIM = re.compile(r'\b(coin|textile fragment|button|bead|ring|earring|pendant|plate|dish|bowl|cup|vase|tile|watch|medal)\b', re.I)

def get(url):
    for t in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40))
        except Exception as e: time.sleep(3 + t * 5); err = e
    print('falhou', url[:90], err, file=sys.stderr); return {}

def cleveland(termos):
    out = {}
    for t in termos:
        skip = 0
        while True:
            d = get('https://openaccess-api.clevelandart.org/api/artworks/?' + urllib.parse.urlencode({'q': t, 'cc0': 1, 'has_image': 1, 'limit': 100, 'skip': skip}))
            for o in d.get('data', []):
                txt = ' '.join(str(o.get(k) or '') for k in ('title', 'description', 'type', 'technique'))
                if not BOM.search(txt) or RUIM.search(o.get('type') or ''): continue
                im = (o.get('images') or {}); web = (im.get('web') or {}).get('url'); pr = (im.get('print') or {}).get('url') or web
                if not web: continue
                cr = (o.get('creators') or [{}])[0].get('description') or ''
                out['cma' + str(o['id'])] = dict(q='cma' + str(o['id']), t=o.get('title') or 'Sem título', a=o.get('creation_date') or '', autor=re.sub(r'\s*\(.*', '', cr) or (o.get('culture') or ['Anônimo'])[0],
                    cult=(o.get('culture') or [''])[0], tec=o.get('technique') or '', desc=re.sub(r'<[^>]+>', '', o.get('description') or '')[:700], m='Cleveland Museum of Art',
                    img=pr, imgm=web, fonte=o.get('url') or '', lic='CC0')
            n = d.get('info', {}).get('total', 0); skip += 100
            if skip >= n or skip > 1500: break
            time.sleep(.5)
    return out

def chicago(termos):
    out = {}
    for t in termos:
        for pg in range(1, 6):
            body = {'q': t, 'query': {'term': {'is_public_domain': True}}, 'limit': 100, 'page': pg,
                    'fields': 'id,title,artist_title,artist_display,date_display,image_id,medium_display,place_of_origin,description,short_description,classification_title'}
            req = urllib.request.Request('https://api.artic.edu/api/v1/artworks/search', data=json.dumps(body).encode(), headers={**UA, 'Content-Type': 'application/json'})
            try: d = json.load(urllib.request.urlopen(req, timeout=40))
            except Exception as e: print('aic', t, e, file=sys.stderr); break
            ds = d.get('data', [])
            for o in ds:
                txt = ' '.join(str(o.get(k) or '') for k in ('title', 'description', 'short_description', 'classification_title'))
                if not o.get('image_id') or not BOM.search(txt) or RUIM.search(o.get('classification_title') or ''): continue
                iid = o['image_id']
                out['aic' + str(o['id'])] = dict(q='aic' + str(o['id']), t=o.get('title') or 'Sem título', a=o.get('date_display') or '', autor=o.get('artist_title') or (o.get('artist_display') or 'Anônimo').split('\n')[0],
                    cult=o.get('place_of_origin') or '', tec=o.get('medium_display') or '', desc=re.sub(r'<[^>]+>', '', o.get('description') or o.get('short_description') or '')[:700], m='Art Institute of Chicago',
                    img=f'https://www.artic.edu/iiif/2/{iid}/full/1686,/0/default.jpg', imgm=f'https://www.artic.edu/iiif/2/{iid}/full/400,/0/default.jpg', fonte=f"https://www.artic.edu/artworks/{o['id']}", lic='Domínio público')
            if len(ds) < 100: break
            time.sleep(.5)
    return out

TERMOS = ['mandala', 'thangka', 'wheel of life', 'rose window', 'cosmic', 'cosmology', 'cosmos', 'chakra', 'zodiac', 'celestial', 'yantra', 'alchemy', 'alchemical',
          'universe', 'rosette', 'astrology', 'labyrinth', 'tree of life', 'world map', 'diagram', 'circle', 'sun']
if __name__ == '__main__':
    tudo = {**cleveland(TERMOS), **chicago(TERMOS)}
    print(len(tudo), 'obras', file=sys.stderr)
    json.dump(tudo, open(sys.argv[1] if len(sys.argv) > 1 else 'mandalas_brutas.json', 'w'), ensure_ascii=False, indent=0)
