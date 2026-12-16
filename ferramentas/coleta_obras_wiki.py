#!/usr/bin/env python3
"""Coleta, para conferência, obras que o Wikimedia Commons não hospeda (artistas ainda protegidos por direito
autoral): parte do artigo da obra na Wikipédia em inglês, onde a imagem da obra fica em baixa resolução.
Para cada linha "Artista|Título do artigo" da lista: o item do Wikidata (título, ano, museu, técnica, gênero,
o que retrata, dimensões), a imagem do artigo (arquivo, licença, URL), os resumos pt/en e a miniatura
(220 × 330 px no máximo, .webp, como em src/miniaturas). Quando o Wikidata tem imagem no Commons, ela vem
primeiro. Nada entra em src/: o resultado fica em dados/acervo-novos/<rótulo>.json para ser conferido obra a obra.
Uso: python3 ferramentas/coleta_obras_wiki.py <rótulo> <lista.txt>"""
import hashlib, io, json, os, sys, time, urllib.parse, urllib.request
sys.path.insert(0, 'ferramentas')
from gerar_acervo import sparql, v, thumb
_argv = sys.argv; sys.argv = sys.argv[:1]   # baixar_miniaturas lê sys.argv ao ser importado
from baixar_miniaturas import cores
sys.argv = _argv
from PIL import Image

UA = {'User-Agent': 'AtelierPsi/1.0 (open-source catalog builder; https://github.com/guilhermesofe/ateli-psi)'}
rot, lista = sys.argv[1], sys.argv[2]
OUT = 'dados/acervo-novos'; MIN = os.path.join(OUT, 'miniaturas'); os.makedirs(MIN, exist_ok=True)
EN = 'https://en.wikipedia.org/w/api.php?format=json&formatversion=2&'


import urllib.error
def _tenta(u, n, espera):
    """Repete só em erro de rede, 429 ou 5xx; 404 e outros 4xx não mudam com nova tentativa."""
    for i in range(n):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500: print('não existe (%s)' % e.code, u[:90], flush=True); return None
            print('falhou', e.code, u[:90], flush=True); time.sleep(espera(i))
        except Exception as e: print('falhou', u[:90], str(e)[:60], flush=True); time.sleep(espera(i))
    return None


def get(u):
    r = _tenta(u, 5, lambda i: 3 + 5 * i)
    return json.loads(r) if r else {}


def baixa(u):
    return _tenta(u, 4, lambda i: 5 + 10 * i)


def resumo(lg, nome):
    return get('https://%s.wikipedia.org/api/rest_v1/page/summary/%s' % (lg, urllib.parse.quote(nome.replace(' ', '_')))).get('extract', '')


def pagina(tit):
    j = get(EN + 'action=query&redirects=1&prop=pageimages|pageprops|langlinks&piprop=original|name|thumbnail&pithumbsize=330'
            '&pilicense=any&lllang=pt&titles=' + urllib.parse.quote(tit))
    return (j.get('query', {}).get('pages') or [{}])[0]


QART = {}
def q_artista(art):
    if art not in QART: QART[art] = (pagina(art).get('pageprops') or {}).get('wikibase_item', '')
    return QART[art]


def criadores(q):
    j = get('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids=' + q)
    cl = ((j.get('entities') or {}).get(q) or {}).get('claims', {}).get('P170', [])
    return {((c.get('mainsnak') or {}).get('datavalue') or {}).get('value', {}).get('id') for c in cl}


def boa(p):
    return p.get('pageid') and not p.get('missing') and 'disambiguation' not in (p.get('pageprops') or {}) and p.get('pageimage')


def procura(art, tit):
    """Quando o título dado não leva a um artigo com imagem: busca na Wikipédia (en) pelo título e pelo sobrenome
    do artista, e só aceita a página cuja obra, no Wikidata, tem esse artista como autor (P170)."""
    qa = q_artista(art)
    base = tit.split(' (')[0]
    for termo in ('%s %s' % (base, art.split()[-1]), base):
        j = get(EN + 'action=query&list=search&srlimit=8&srnamespace=0&srsearch=' + urllib.parse.quote(termo))
        for r in (j.get('query') or {}).get('search', []):
            p = pagina(r['title'])
            q = (p.get('pageprops') or {}).get('wikibase_item', '')
            if boa(p) and q and qa and qa in criadores(q):
                print('  achado pela busca:', tit, '->', p['title'], flush=True); return p
            time.sleep(.2)
    return {}


import unicodedata, re
def nt(s):
    s = unicodedata.normalize('NFKD', s or '').encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()


ORDEM = ['en', 'pt', 'it', 'es', 'fr', 'ca', 'de', 'nl', 'sv', 'ru', 'he', 'ja', 'cs', 'pl', 'hu', 'uk', 'fa', 'ar', 'zh', 'ko']
def procura_wd(art, titulos):
    """Outras línguas: busca o item no Wikidata pelo título (em qualquer língua) com o artista como autor (P170)
    e só aceita se um dos rótulos do item for igual ao título procurado. A imagem vem da primeira Wikipédia,
    em qualquer língua, que tenha imagem no artigo da obra."""
    qa = q_artista(art)
    if not qa: return {}
    for t in titulos:
        j = get('https://www.wikidata.org/w/api.php?action=query&format=json&list=search&srlimit=10&srsearch='
                + urllib.parse.quote('%s haswbstatement:P170=%s' % (t, qa)))
        for r in (j.get('query') or {}).get('search', []):
            q = r['title']
            e = (get('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels|aliases|sitelinks&ids=' + q)
                 .get('entities') or {}).get(q, {})
            nomes = {nt(x['value']) for x in (e.get('labels') or {}).values()} | {nt(a['value']) for v in (e.get('aliases') or {}).values() for a in v}
            if nt(t) not in nomes and not any(len(x) > 5 and (nt(t) in x or x in nt(t)) for x in nomes): continue
            sl = {k[:-4]: v['title'] for k, v in (e.get('sitelinks') or {}).items() if k.endswith('wiki') and k not in ('commonswiki', 'specieswiki')}
            for lg in [x for x in ORDEM if x in sl] + [x for x in sl if x not in ORDEM]:
                api = 'https://%s.wikipedia.org/w/api.php?format=json&formatversion=2&' % lg
                k = get(api + 'action=query&redirects=1&prop=pageimages|langlinks&piprop=original|name|thumbnail&pithumbsize=330&pilicense=any&lllang=pt&titles='
                        + urllib.parse.quote(sl[lg]))
                pg = (k.get('query', {}).get('pages') or [{}])[0]
                if pg.get('pageimage'):
                    pg['pageprops'] = {'wikibase_item': q}; pg['_lg'] = lg; pg['_wikis'] = sl
                    print('  achado no Wikidata:', t, '->', q, lg, sl[lg], flush=True); return pg
                time.sleep(.2)
            print('  item sem imagem em nenhuma Wikipédia:', t, q, flush=True)
            return {'pageid': -1, 'title': sl.get('en') or t, 'pageprops': {'wikibase_item': q}, '_lg': None, '_wikis': sl}
    return {}


linhas = [l.strip() for l in open(lista, encoding='utf-8') if l.strip() and not l.startswith('#')]
res = []
for l in linhas:
    art, tit = [x.strip() for x in l.split('|', 1)]
    titulos = [x.strip() for x in tit.split(';') if x.strip()]; tit = titulos[0]
    if tit.startswith('wd:'):
        p = procura_wd(art, titulos[1:])
    else:
        p = pagina(tit)
        if not boa(p): p = procura(art, tit) or procura_wd(art, titulos) or p
    if p.get('missing') or not p.get('pageid'):
        nome = ' / '.join(titulos[1:] if tit.startswith('wd:') else titulos)
        print('NÃO ACHADO', art, nome, flush=True); res.append({'artista': art, 'artigo': nome, 'erro': 'não achado'}); continue
    lg = p.get('_lg', 'en')
    o = {'artista': art, 'artigo': p['title'], 'q': (p.get('pageprops') or {}).get('wikibase_item', ''), 'wiki_img': lg,
         'wiki': {lg: p['title']} if lg else {}, 'arq_en': p.get('pageimage', ''), 'img_en': (p.get('original') or {}).get('source', ''),
         'mini_en': (p.get('thumbnail') or {}).get('source', '')}
    for x in ('pt', 'en'):
        if x in (p.get('_wikis') or {}): o['wiki'][x] = p['_wikis'][x]
    for ll in p.get('langlinks') or []: o['wiki']['pt'] = ll.get('title')
    if o['arq_en']:
        k = get('https://%s.wikipedia.org/w/api.php?format=json&formatversion=2&' % lg + 'action=query&prop=imageinfo&iiprop=extmetadata|size|url&titles=' + urllib.parse.quote('File:' + o['arq_en']))
        ii = ((k.get('query', {}).get('pages') or [{}])[0].get('imageinfo') or [{}])[0]; m = ii.get('extmetadata', {})
        g = lambda c: (m.get(c) or {}).get('value', '')
        o['lic_en'] = {'lic': g('LicenseShortName'), 'nao_livre': g('NonFree'), 'autor': g('Artist')[:300], 'credito': g('Credit')[:300],
                       'w': ii.get('width'), 'h': ii.get('height'), 'pagina': ii.get('descriptionurl', '')}
    res.append(o); print(art, '|', p['title'], '|', o['q'], '|', o['arq_en'], flush=True); time.sleep(.4)

ids = sorted({o['q'] for o in res if o.get('q')})
meta = {}
for k in range(0, len(ids), 60):
    q = '''SELECT ?w ?pt ?en ?dpt ?den (MIN(?ano) AS ?a) (SAMPLE(?img) AS ?i) (SAMPLE(?colL) AS ?col) (SAMPLE(?crL) AS ?cr)
      (GROUP_CONCAT(DISTINCT ?matL; separator=", ") AS ?mat) (GROUP_CONCAT(DISTINCT ?genL; separator=", ") AS ?gen)
      (GROUP_CONCAT(DISTINCT ?depL; separator=", ") AS ?dep) (SAMPLE(?h) AS ?alt) (SAMPLE(?lg) AS ?larg)
    WHERE { VALUES ?w { %s }
      OPTIONAL { ?w wdt:P18 ?img } OPTIONAL { ?w wdt:P571 ?d. BIND(YEAR(?d) AS ?ano) }
      OPTIONAL { ?w wdt:P170 ?c0. ?c0 rdfs:label ?crL FILTER(LANG(?crL)="en") }
      OPTIONAL { ?w rdfs:label ?pt FILTER(LANG(?pt)="pt") } OPTIONAL { ?w rdfs:label ?en FILTER(LANG(?en)="en") }
      OPTIONAL { ?w schema:description ?dpt FILTER(LANG(?dpt)="pt") } OPTIONAL { ?w schema:description ?den FILTER(LANG(?den)="en") }
      OPTIONAL { ?w wdt:P195 ?c. ?c rdfs:label ?colL FILTER(LANG(?colL) IN ("pt","en")) }
      OPTIONAL { ?w wdt:P186 ?m. ?m rdfs:label ?matL FILTER(LANG(?matL)="pt") }
      OPTIONAL { ?w wdt:P136 ?g. ?g rdfs:label ?genL FILTER(LANG(?genL)="pt") }
      OPTIONAL { ?w wdt:P180 ?p. ?p rdfs:label ?depL FILTER(LANG(?depL)="pt") }
      OPTIONAL { ?w wdt:P2048 ?h } OPTIONAL { ?w wdt:P2049 ?lg }
    } GROUP BY ?w ?pt ?en ?dpt ?den''' % ' '.join('wd:' + x for x in ids[k:k + 60])
    for b in sparql(q):
        w = v(b, 'w').rsplit('/', 1)[1]
        if w in meta: continue
        dims = '%s × %s cm' % (round(float(v(b, 'alt')), 1), round(float(v(b, 'larg')), 1)) if v(b, 'alt') and v(b, 'larg') else ''
        f = urllib.parse.unquote(v(b, 'i').rsplit('/', 1)[1]).replace(' ', '_') if v(b, 'i') else ''
        meta[w] = {'t': v(b, 'pt') or v(b, 'en'), 'en': v(b, 'en'), 'a': v(b, 'a'), 'd': v(b, 'dpt') or v(b, 'den'), 'm': v(b, 'col'),
                   'criador_wd': v(b, 'cr'), 'tec': v(b, 'mat'), 'g': v(b, 'gen'), 'r': ', '.join(v(b, 'dep').split(', ')[:8]), 'dim': dims, 'f': f}
    time.sleep(1)

for o in res:
    if o.get('erro'): continue
    o.update(meta.get(o['q'], {}))
    if o.get('f'): o['h'] = hashlib.md5(o['f'].encode()).hexdigest()[:2]
    for lg in ('pt', 'en'):
        if lg in o['wiki']: o['resumo_' + lg] = resumo(lg, o['wiki'][lg]); time.sleep(.3)
    nome = o['q'] or hashlib.md5(o['artigo'].encode()).hexdigest()[:10]
    arq = os.path.join(MIN, nome + '.webp')
    urls = ([thumb(o['f'], 330), thumb(o['f'], 250)] if o.get('f') else []) + [x for x in (o.get('mini_en'), o.get('img_en')) if x]
    for u in urls:
        raw = baixa(u)
        if not raw: continue
        try:
            im = Image.open(io.BytesIO(raw)).convert('RGB'); o['bg'], o['pal'] = cores(im); o['mini_de'] = u
            im.thumbnail((220, 330)); im.save(arq, 'WEBP', quality=72, method=6); break
        except Exception as e: print('miniatura falhou', nome, str(e)[:50], flush=True)
    time.sleep(1.2)
json.dump(res, open(os.path.join(OUT, rot + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('FIM', len(res), 'linhas;', sum(1 for o in res if o.get('mini_de')), 'com miniatura')
