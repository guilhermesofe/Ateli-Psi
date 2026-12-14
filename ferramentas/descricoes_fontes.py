"""Coleta, de fontes reais, o texto sobre cada obra que ainda não tem descrição em português,
e os dados que faltam na ficha (onde está, técnica, ano, o que retrata).

Fontes:
  - Wikidata: local/coleção (P276/P195), material/técnica (P186), data (P571), o que retrata (P180, nome em pt
    ou, se não houver, em inglês), artigos da Wikipédia em todas as línguas, ids do museu (AIC P4610, Met P3634);
  - Wikipédia: introdução do artigo na primeira língua disponível (en, es, fr, it, de, nl, ca, pl, ru, sv);
  - museus: Art Institute of Chicago (api.artic.edu), Metropolitan (collectionapi.metmuseum.org),
    Cleveland Museum of Art (openaccess-api.clevelandart.org) e Europeana (api.europeana.eu).
Grava dados/descricoes-fontes.json (textos originais, com língua e link da fonte). Retoma de onde parou.
A tradução para o português é feita depois, à parte, e guardada com a fonte.
Uso: python ferramentas/descricoes_fontes.py [minutos]
"""
import json, os, re, sys, time, html, urllib.parse, urllib.request, urllib.error

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(RAIZ, 'src', 'acervo-ampliado.json')
DESC = os.path.join(RAIZ, 'src', 'descricoes-obras.json')
CRIT = os.path.join(RAIZ, 'src', 'criticas.json')
OUT = os.path.join(RAIZ, 'dados', 'descricoes-fontes.json')
UA = {'User-Agent': 'AtelierPsi/1.0 (acervo de obras de arte; https://github.com/guilhermesofe/Ateli-Psi)',
      'AIC-User-Agent': 'AtelierPsi (desktop art catalog; https://github.com/guilhermesofe/Ateli-Psi)'}
FIM = time.time() + 60 * float(sys.argv[1] if len(sys.argv) > 1 else 150)
LINGUAS = ['en', 'es', 'fr', 'it', 'de', 'nl', 'ca', 'pl', 'ru', 'sv']


def pede(url, json_=True):
    for t in range(7):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                b = r.read()
            if not json_: return b.decode('utf-8', 'replace')
            j = json.loads(b)
            if isinstance(j, dict) and j.get('error') and 'maxlag' in str(j['error']): raise Exception('maxlag')
            return j
        except urllib.error.HTTPError as e:
            if e.code in (404, 410, 400): return None
            espera = int(e.headers.get('Retry-After') or 0) or 5 * (t + 1)
            print('HTTP', e.code, url[:80], 'esperando', espera, flush=True); time.sleep(min(60, espera))
        except Exception as e:
            print('erro', str(e)[:80], url[:80], flush=True); time.sleep(4 * (t + 1))
    return None


def limpa(s):
    s = html.unescape(re.sub(r'<[^>]+>', ' ', str(s or '')))
    return re.sub(r'\s+', ' ', s).strip()


acervo = json.load(open(SRC, encoding='utf-8'))
obras = {o['q']: o for a in acervo['artistas'].values() for o in a['obras']}
D = json.load(open(DESC, encoding='utf-8')) if os.path.exists(DESC) else {}
C = json.load(open(CRIT, encoding='utf-8')) if os.path.exists(CRIT) else {}
R = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {}
R.setdefault('ent', {}); R.setdefault('rot', {}); R.setdefault('obra', {})
salva = lambda: json.dump(R, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
pt_ok = lambda q, o: bool(o.get('resumo_wiki') or D.get(q, {}).get('w') or (C.get(q, {}).get('l') == 'pt') or o.get('critica'))
ob = lambda q: R['obra'].setdefault(q, {})

# 1) Wikidata (50 por pedido)
qs = [q for q in obras if q.startswith('Q')]
falta = [q for q in qs if q not in R['ent']]
print('obras Q', len(qs), 'faltam no Wikidata', len(falta), flush=True)
for i in range(0, len(falta), 50):
    if time.time() > FIM: break
    j = pede('https://www.wikidata.org/w/api.php?' + urllib.parse.urlencode({'action': 'wbgetentities', 'ids': '|'.join(falta[i:i + 50]), 'props': 'claims|sitelinks', 'format': 'json', 'maxlag': 5}))
    for q, e in (j or {}).get('entities', {}).items():
        c = e.get('claims', {})
        ids = lambda p: [s['mainsnak']['datavalue']['value']['id'] for s in c.get(p, []) if s['mainsnak'].get('datavalue') and isinstance(s['mainsnak']['datavalue']['value'], dict) and 'id' in s['mainsnak']['datavalue']['value']]
        txt = lambda p: [s['mainsnak']['datavalue']['value'] for s in c.get(p, []) if s['mainsnak'].get('datavalue')]
        ano = [str(v.get('time', ''))[1:5] for v in txt('P571') if isinstance(v, dict)]
        R['ent'][q] = {'P276': ids('P276'), 'P195': ids('P195'), 'P186': ids('P186'), 'P180': ids('P180'), 'ano': ano[:1],
                       'aic': [str(v) for v in txt('P4610')][:1], 'met': [str(v) for v in txt('P3634')][:1],
                       'wiki': {k[:-4]: v['title'] for k, v in e.get('sitelinks', {}).items() if k.endswith('wiki') and k[:-4] in LINGUAS}}
    salva(); time.sleep(.8)
    if i % 1000 == 0: print('wikidata', i, flush=True)

# 2) nomes (pt; senão en) de local, coleção, técnica e do que retrata
vs = sorted({v for x in R['ent'].values() for p in ('P276', 'P195', 'P186', 'P180') for v in x.get(p, [])} - set(R['rot']))
print('nomes a buscar', len(vs), flush=True)
for i in range(0, len(vs), 50):
    if time.time() > FIM: break
    j = pede('https://www.wikidata.org/w/api.php?' + urllib.parse.urlencode({'action': 'wbgetentities', 'ids': '|'.join(vs[i:i + 50]), 'props': 'labels', 'languages': 'pt|pt-br|en', 'format': 'json', 'maxlag': 5}))
    for q, e in (j or {}).get('entities', {}).items():
        L = e.get('labels', {}); v = L.get('pt') or L.get('pt-br'); l = 'pt'
        if not v: v = L.get('en'); l = 'en'
        R['rot'][q] = [v['value'], l] if v else None
    salva(); time.sleep(.8)

# 3) Wikipédia em outra língua, para quem não tem texto em português
alvo = {}
for q, x in R['ent'].items():
    if pt_ok(q, obras[q]) or 'wiki' in R['obra'].get(q, {}): continue
    for lg in LINGUAS:
        if lg in x.get('wiki', {}): alvo.setdefault(lg, []).append((x['wiki'][lg], q)); break
print('Wikipédia em outra língua:', {k: len(v) for k, v in alvo.items()}, flush=True)
for lg, l in alvo.items():
    for i in range(0, len(l), 20):
        if time.time() > FIM: break
        lote = l[i:i + 20]
        j = pede(f'https://{lg}.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'prop': 'extracts', 'exintro': 1, 'explaintext': 1, 'exlimit': 20, 'redirects': 1, 'titles': '|'.join(t for t, _ in lote), 'format': 'json', 'maxlag': 5}))
        if not j: continue
        q_ = j.get('query', {}); red = {x['from']: x['to'] for x in q_.get('normalized', []) + q_.get('redirects', [])}
        por = {p['title']: (p.get('extract') or '').strip() for p in q_.get('pages', {}).values()}
        for t, q in lote:
            t2 = red.get(red.get(t, t), red.get(t, t)); x = por.get(t2, '')
            ob(q)['wiki'] = {'l': lg, 'x': x[:2500], 'u': f'https://{lg}.wikipedia.org/wiki/' + urllib.parse.quote(t.replace(' ', '_'))} if len(x) > 80 else None
        salva(); time.sleep(1)

# 4) museus
def museu_ids():
    for q, o in obras.items():
        if 'museu' in R['obra'].get(q, {}): continue
        e = R['ent'].get(q, {})
        if q.startswith('aic') or e.get('aic'): yield 'aic', q, q[3:] if q.startswith('aic') else e['aic'][0]
        elif q.startswith('met') or e.get('met'): yield 'met', q, q[3:] if q.startswith('met') else e['met'][0]
        elif q.startswith('cma'): yield 'cma', q, q[3:]
        elif q.startswith('eu') and 'europeana.eu/item/' in o.get('fonte', ''): yield 'eu', q, o['fonte'].split('/item/')[1].split('?')[0]


ms = list(museu_ids()); print('museus a consultar', len(ms), flush=True)
aic = [x for x in ms if x[0] == 'aic']
for i in range(0, len(aic), 80):
    if time.time() > FIM: break
    lote = aic[i:i + 80]
    j = pede('https://api.artic.edu/api/v1/artworks?' + urllib.parse.urlencode({'ids': ','.join(x[2] for x in lote), 'limit': 100, 'fields': 'id,description,short_description,subject_titles,term_titles,place_of_origin,date_display,medium_display,classification_titles,gallery_title'}))
    por = {str(a['id']): a for a in (j or {}).get('data', [])}
    for _, q, id_ in lote:
        a = por.get(id_)
        ob(q)['museu'] = {'src': 'Art Institute of Chicago', 'u': f'https://www.artic.edu/artworks/{id_}', 'l': 'en',
                          'x': limpa(a.get('description') or a.get('short_description'))[:2500],
                          'assuntos': (a.get('subject_titles') or [])[:15], 'origem': a.get('place_of_origin'), 'data': a.get('date_display'),
                          'tec': a.get('medium_display'), 'tipo': a.get('classification_titles') or []} if a else None
    salva(); time.sleep(1)
for k, q, id_ in [x for x in ms if x[0] != 'aic']:
    if time.time() > FIM: break
    if k == 'met':
        a = pede(f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{id_}')
        ob(q)['museu'] = {'src': 'The Metropolitan Museum of Art', 'u': f'https://www.metmuseum.org/art/collection/search/{id_}', 'l': 'en', 'x': '',
                          'assuntos': [t['term'] for t in (a.get('tags') or [])][:15], 'origem': a.get('culture') or a.get('country'),
                          'data': a.get('objectDate'), 'tec': a.get('medium'), 'tipo': [a.get('classification')] if a.get('classification') else []} if a else None
    elif k == 'cma':
        j = pede(f'https://openaccess-api.clevelandart.org/api/artworks/{id_}')
        a = (j or {}).get('data')
        ob(q)['museu'] = {'src': 'Cleveland Museum of Art', 'u': a.get('url') if a else '', 'l': 'en',
                          'x': limpa(a.get('description') or a.get('wall_description') or a.get('digital_description'))[:2500],
                          'assuntos': [], 'origem': a.get('culture', [''])[0] if isinstance(a.get('culture'), list) and a.get('culture') else a.get('culture'),
                          'data': a.get('creation_date'), 'tec': a.get('technique'), 'tipo': [a.get('type')] if a.get('type') else []} if a else None
    elif k == 'eu':
        j = pede(f'https://api.europeana.eu/record/v2/{id_}.json?wskey=api2demo')
        p = ((j or {}).get('object') or {}).get('proxies', [{}])
        def campo(nome):
            out = []
            for px in p:
                for lg, vs in (px.get(nome) or {}).items():
                    for v in vs:
                        if not str(v).startswith('http') and v not in [x[1] for x in out]: out.append((lg, v))
            return out
        desc = campo('dcDescription'); sub = campo('dcSubject') + campo('dcType')
        lg = desc[0][0] if desc else ''
        ob(q)['museu'] = {'src': 'Europeana', 'u': f'https://www.europeana.eu/item/{id_}', 'l': lg if lg != 'def' else '',
                          'x': limpa(' '.join(v for _, v in desc))[:2500], 'assuntos': [v for _, v in sub][:15],
                          'data': ' '.join(v for _, v in campo('dctermsCreated') + campo('dcDate'))[:60]} if j else None
    salva(); time.sleep(.6)

salva()
n = R['obra']
print('FIM | com Wikipédia em outra língua:', sum(1 for x in n.values() if x.get('wiki')),
      '| com texto do museu:', sum(1 for x in n.values() if (x.get('museu') or {}).get('x')),
      '| com assuntos do museu:', sum(1 for x in n.values() if (x.get('museu') or {}).get('assuntos')), flush=True)
