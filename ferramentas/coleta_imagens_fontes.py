#!/usr/bin/env python3
"""Para obras coletadas sem imagem em nenhuma Wikipédia nem no Commons: procura candidatas de imagem em
fontes de fora da Wikimedia e grava miniaturas CANDIDATAS para conferência obra a obra (nada entra em src/).
Fontes, nesta ordem: páginas dos museus ligadas ao item do Wikidata (MoMA P2014, Art Institute of Chicago
P4610, Met P3634, URL "descrito em" P973: imagem og:image da página) e a WikiArt (lista de pinturas do
artista, casada pelo título em qualquer das línguas da lista e pelo ano).
Uso: python3 ferramentas/coleta_imagens_fontes.py <coleta.json> <lista.txt> <rótulo>
Saída: dados/acervo-novos/<rótulo>.json e dados/acervo-novos/miniaturas-cand/<chave>-<n>.webp"""
import io, json, os, re, sys, time, unicodedata, urllib.error, urllib.parse, urllib.request
sys.path.insert(0, 'ferramentas')
_argv = sys.argv; sys.argv = sys.argv[:1]
from baixar_miniaturas import cores
sys.argv = _argv
from PIL import Image

UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 AtelierPsi/1.0',
      'Accept-Language': 'en,pt;q=0.8'}
coleta, lista, rot = sys.argv[1], sys.argv[2], sys.argv[3]
OUT = 'dados/acervo-novos'; CAND = os.path.join(OUT, 'miniaturas-cand'); os.makedirs(CAND, exist_ok=True)

SLUG = {'Salvador Dalí': 'salvador-dali', 'René Magritte': 'rene-magritte', 'Giorgio de Chirico': 'giorgio-de-chirico',
        'Max Ernst': 'max-ernst', 'Joan Miró': 'joan-miro', 'Marc Chagall': 'marc-chagall',
        'Leonora Carrington': 'leonora-carrington', 'Remedios Varo': 'remedios-varo', 'Dorothea Tanning': 'dorothea-tanning',
        'Kay Sage': 'kay-sage', 'Paul Delvaux': 'paul-delvaux', 'André Masson': 'andre-masson', 'Victor Brauner': 'victor-brauner',
        'Óscar Domínguez': 'oscar-dominguez', 'Man Ray': 'man-ray', 'Leonor Fini': 'leonor-fini', 'Toyen': 'toyen',
        'Wifredo Lam': 'wifredo-lam', 'Pablo Picasso': 'pablo-picasso', 'Frida Kahlo': 'frida-kahlo'}


def tenta(u, n=4, hdr=None):
    for i in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=hdr or UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            print('  http', e.code, u[:100], flush=True)
            if e.code != 429 and e.code < 500: return None
            time.sleep(5 + 10 * i)
        except Exception as e:
            print('  falhou', u[:100], str(e)[:60], flush=True); time.sleep(5 + 10 * i)
    return None


def jget(u):
    r = tenta(u)
    try: return json.loads(r) if r else None
    except Exception: return None


def norm(s):
    s = unicodedata.normalize('NFKD', s or '').encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'\(.*?\)', ' ', s)
    s = re.sub(r"[^a-z0-9 ]", ' ', s)
    w = [x for x in s.split() if x not in {'the', 'a', 'an', 'le', 'la', 'les', 'l', 'el', 'il', 'lo', 'de', 'du', 'des', 'of', 'd', 'di', 'del'}]
    return ' '.join(w)


def nota(tit, alvos, ano_obra, ano_cand):
    t = norm(tit); best = 0
    for a in alvos:
        a = norm(a)
        if not a or not t: continue
        if a == t: s = 3
        elif (len(a) > 5 and a in t) or (len(t) > 5 and t in a): s = 2
        else:
            A, T = set(a.split()), set(t.split()); j = len(A & T) / max(1, len(A | T))
            s = 1 if j >= .6 else 0
        best = max(best, s)
    if best and ano_obra and ano_cand and str(ano_obra)[:4] == str(ano_cand)[:4]: best += 1
    return best


def og_image(u):
    r = tenta(u, 2)
    if not r: return None
    h = r.decode('utf-8', 'ignore')
    m = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', h) or \
        re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image', h)
    return m.group(1).replace('&amp;', '&') if m else None


def mini(raw, nome):
    im = Image.open(io.BytesIO(raw)).convert('RGB')
    w0, h0 = im.size
    im.thumbnail((220, 330), Image.LANCZOS)
    im.save(os.path.join(CAND, nome + '.webp'), 'WEBP', quality=72)
    bg, pal = cores(im)
    return {'w0': w0, 'h0': h0, 'bg': bg, 'pal': pal}


WA = {}
def wikiart(art):
    if art not in WA:
        s = SLUG.get(art); WA[art] = []
        if s:
            j = jget('https://www.wikiart.org/en/App/Painting/PaintingsByArtist?artistUrl=%s&json=2' % s)
            WA[art] = j if isinstance(j, list) else []
            print('wikiart', art, len(WA[art]), flush=True)
    return WA[art]


if coleta == 'paginas':   # lista "chave|URL da ficha do museu" ou "chave|wikiart:<artista>|título;título"
    res = []
    for l in open(lista, encoding='utf-8'):
        l = l.strip()
        if not l or l.startswith('#'): continue
        ch, src = l.split('|', 1); cands = []
        if src.startswith('img:'):   # imagem direta da ficha do museu: "chave|img:<URL da imagem>|<URL da ficha>"
            u, pg = src[4:].rsplit('|', 1)
            cands.append({'fonte': urllib.parse.urlparse(pg).netloc, 'pagina': pg, 'img': u, 'titulo': '', 'ano': ''})
        elif src.startswith('wikiart:'):
            slug, tits = src[8:].split('|', 1); tits = tits.split(';')
            art = next((k for k, v in SLUG.items() if v == slug), slug); SLUG.setdefault(art, slug)
            ws = sorted(((nota(p.get('title', ''), tits, '', None), p) for p in wikiart(art)), key=lambda x: -x[0])
            for sc, p in ws[:3]:
                if sc >= 2: cands.append({'fonte': 'WikiArt', 'pagina': 'https://www.wikiart.org/en/%s/%s' % (p.get('artistUrl', ''), p.get('url', '')),
                                         'img': (p.get('image') or '').replace('!Large.jpg', ''), 'titulo': p.get('title', ''), 'ano': p.get('completitionYear')})
        else:
            r = tenta(src, 2); h = r.decode('utf-8', 'ignore') if r else ''
            def meta(k):
                m = re.search(r'<meta[^>]+(?:property|name)=["\']%s["\'][^>]+content=["\']([^"\']+)' % k, h) or \
                    re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']%s' % k, h)
                return m.group(1).replace('&amp;', '&') if m else ''
            t = meta('og:title') or (re.search(r'<title>(.*?)</title>', h, re.S) or [None, ''])[1] if h else ''
            cands.append({'fonte': urllib.parse.urlparse(src).netloc, 'pagina': src, 'img': meta('og:image') or meta('twitter:image'),
                          'titulo': (t or '').strip()[:200], 'ano': '', 'desc_pagina': meta('og:description')[:400]})
        n = 0
        for cd in cands:
            if not cd.get('img'): continue
            raw = tenta(urllib.parse.urljoin(cd['pagina'], cd['img']), 3)
            if not raw: continue
            try:
                n += 1; nome = '%s-p%d' % (ch, n); cd.update(mini(raw, nome)); cd['arq'] = nome + '.webp'
            except Exception as e: print('  imagem inválida', str(e)[:60]); n -= 1
        print(ch, [(c['fonte'], c.get('titulo', '')[:60], c.get('arq')) for c in cands], flush=True)
        res.append({'chave': ch, 'cands': cands}); time.sleep(1)
    json.dump(res, open(os.path.join(OUT, rot + '.json'), 'w'), ensure_ascii=False, indent=1)
    sys.exit(0)

L = json.load(open(coleta))
linhas = [l.strip() for l in open(lista, encoding='utf-8') if l.strip() and not l.startswith('#')]
assert len(L) == len(linhas)
alvo = []
for e, l in zip(L, linhas):
    q = e.get('q')
    if q and os.path.exists(os.path.join(OUT, 'miniaturas', q + '.webp')): continue
    art, resto = l.split('|', 1)
    tits = [x for x in resto.split(';') if x and x != 'wd:']
    tits += [x for x in (e.get('en'), e.get('t')) if x and not re.match(r'^Q\d+$', x)]
    alvo.append({'artista': art, 'q': q, 'titulos': tits, 'ano': e.get('a', ''), 'chave': q or re.sub(r'\W+', '-', norm(tits[0]))[:40]})
print(len(alvo), 'obras sem imagem', flush=True)

# 1) páginas de museu ligadas ao Wikidata
qs = [a['q'] for a in alvo if a['q']]
CL = {}
for i in range(0, len(qs), 40):
    j = jget('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids=' + '|'.join(qs[i:i + 40])) or {}
    for q, ent in (j.get('entities') or {}).items(): CL[q] = ent.get('claims', {})


def vals(c, p):
    return [x['mainsnak'].get('datavalue', {}).get('value') for x in c.get(p, []) if x['mainsnak'].get('datavalue')]




res = []
for a in alvo:
    print('==', a['artista'], '|', a['titulos'][0], a['q'], flush=True)
    cands = []
    c = CL.get(a['q'], {})
    for mid in vals(c, 'P2014'):
        u = 'https://www.moma.org/collection/works/%s' % mid
        cands.append({'fonte': 'MoMA', 'pagina': u, 'img': og_image(u), 'titulo': '', 'ano': ''})
    for aid in vals(c, 'P4610'):
        j = jget('https://api.artic.edu/api/v1/artworks/%s?fields=id,title,date_display,image_id' % aid) or {}
        d = j.get('data') or {}
        if d.get('image_id'):
            cands.append({'fonte': 'Art Institute of Chicago', 'pagina': 'https://www.artic.edu/artworks/%s' % aid,
                          'img': 'https://www.artic.edu/iiif/2/%s/full/843,/0/default.jpg' % d['image_id'],
                          'titulo': d.get('title', ''), 'ano': d.get('date_display', '')})
    for mid in vals(c, 'P3634'):
        j = jget('https://collectionapi.metmuseum.org/public/collection/v1/objects/%s' % mid) or {}
        im = j.get('primaryImageSmall') or j.get('primaryImage')
        if im: cands.append({'fonte': 'The Met', 'pagina': j.get('objectURL', ''), 'img': im, 'titulo': j.get('title', ''), 'ano': j.get('objectDate', '')})
    for u in vals(c, 'P973')[:3]:
        if isinstance(u, str) and u.startswith('http'):
            cands.append({'fonte': urllib.parse.urlparse(u).netloc, 'pagina': u, 'img': og_image(u), 'titulo': '', 'ano': ''})
    ws = sorted(((nota(p.get('title', ''), a['titulos'], a['ano'], p.get('completitionYear')), p) for p in wikiart(a['artista'])),
                key=lambda x: -x[0])
    for s, p in ws[:3]:
        if s >= 2:
            cands.append({'fonte': 'WikiArt', 'pagina': 'https://www.wikiart.org/en/%s/%s' % (p.get('artistUrl', ''), p.get('url', '')),
                          'img': (p.get('image') or '').replace('!Large.jpg', ''), 'titulo': p.get('title', ''),
                          'ano': p.get('completitionYear'), 'nota': s})
    n = 0
    for cd in cands:
        if not cd.get('img'): continue
        raw = tenta(cd['img'], 3)
        if not raw: continue
        try:
            n += 1; nome = '%s-%d' % (a['chave'], n)
            cd.update(mini(raw, nome)); cd['arq'] = nome + '.webp'
        except Exception as e:
            print('  imagem inválida', str(e)[:60]); n -= 1
    a['cands'] = [cd for cd in cands if cd.get('arq')]
    a['sem_img'] = [cd['pagina'] for cd in cands if not cd.get('arq')]
    print('  candidatas:', [(cd['fonte'], cd.get('titulo'), cd.get('ano')) for cd in a['cands']], flush=True)
    res.append(a)
    time.sleep(1)

json.dump(res, open(os.path.join(OUT, rot + '.json'), 'w'), ensure_ascii=False, indent=1)
print('com candidata:', sum(1 for a in res if a['cands']), 'de', len(res))
