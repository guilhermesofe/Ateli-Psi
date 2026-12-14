"""Descrições das obras do acervo, de fonte real, para a busca e os temas.

Para cada obra com código do Wikidata (Q...):
  - Wikidata: o que a obra retrata (P180), o assunto (P921), o gênero (P136) e a descrição curta em português;
  - Wikipédia em português: a introdução do artigo da obra, quando existe (com o link).
Só entra nome em português (o que só tem nome em inglês fica de fora).
Grava src/descricoes-obras.json e retoma de onde parou. Uso: python ferramentas/descricoes_obras.py [minutos]
"""
import json, os, sys, time, urllib.parse, urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(RAIZ, 'src', 'acervo-ampliado.json')
OUT = os.path.join(RAIZ, 'src', 'descricoes-obras.json')
TMP = os.path.join(RAIZ, 'dados', 'descricoes-trabalho.json')
UA = {'User-Agent': 'AtelieBot/1.0 (acervo de obras de arte; https://github.com/guilhermesofe/Ateli-Psi)'}
FIM = time.time() + 60 * float(sys.argv[1] if len(sys.argv) > 1 else 120)


def pede(url):
    for t in range(8):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                j = json.load(r)
            if 'error' in j:
                raise Exception(j['error'].get('code'))
            return j
        except urllib.error.HTTPError as e:
            espera = int(e.headers.get('Retry-After') or 0) or 5 * (t + 1)
            print('HTTP', e.code, 'esperando', espera, flush=True); time.sleep(min(60, espera))
        except Exception as e:
            print('erro', e, flush=True); time.sleep(5 * (t + 1))
    return None


def wd(p):
    return pede('https://www.wikidata.org/w/api.php?' + urllib.parse.urlencode({**p, 'format': 'json', 'maxlag': 5}))


acervo = json.load(open(SRC, encoding='utf-8'))
obras = {o['q']: o for a in acervo['artistas'].values() for o in a['obras'] if str(o.get('q', '')).startswith('Q')}
W = json.load(open(TMP, encoding='utf-8')) if os.path.exists(TMP) else {'ent': {}, 'rot': {}, 'wiki': {}}
salva = lambda: json.dump(W, open(TMP, 'w', encoding='utf-8'), ensure_ascii=False)

# 1) Wikidata: 50 obras por pedido
falta = [q for q in obras if q not in W['ent']]
print('obras', len(obras), 'faltam no Wikidata', len(falta), flush=True)
for i in range(0, len(falta), 50):
    if time.time() > FIM: break
    r = wd({'action': 'wbgetentities', 'ids': '|'.join(falta[i:i + 50]), 'props': 'claims|sitelinks|descriptions', 'languages': 'pt', 'sitefilter': 'ptwiki'})
    if not r: continue
    for q, e in r.get('entities', {}).items():
        c = e.get('claims', {}); x = {p: [s['mainsnak']['datavalue']['value']['id'] for s in c.get(p, []) if s['mainsnak'].get('datavalue')] for p in ('P180', 'P921', 'P136')}
        if 'pt' in e.get('descriptions', {}): x['d'] = e['descriptions']['pt']['value']
        if 'ptwiki' in e.get('sitelinks', {}): x['pt'] = e['sitelinks']['ptwiki']['title']
        W['ent'][q] = x
    salva(); time.sleep(1)
    if i % 1000 == 0: print('wikidata', i, flush=True)

# 2) nomes em português do que as obras retratam
vs = sorted({v for x in W['ent'].values() for p in ('P180', 'P921', 'P136') for v in x.get(p, [])} - set(W['rot']))
print('nomes a buscar', len(vs), flush=True)
for i in range(0, len(vs), 50):
    if time.time() > FIM: break
    r = wd({'action': 'wbgetentities', 'ids': '|'.join(vs[i:i + 50]), 'props': 'labels', 'languages': 'pt|pt-br'})
    if not r: continue
    for q, e in r.get('entities', {}).items():
        L = e.get('labels', {}); W['rot'][q] = (L.get('pt') or L.get('pt-br') or {}).get('value')
    salva(); time.sleep(1)

# 3) introdução da Wikipédia em português (20 artigos por pedido)
tem = {q for q, o in obras.items() if o.get('resumo_wiki')}
alvo = {x['pt']: q for q, x in W['ent'].items() if x.get('pt') and q not in tem and q not in W['wiki']}
tits = list(alvo); print('artigos da Wikipédia a ler', len(tits), flush=True)
for i in range(0, len(tits), 20):
    if time.time() > FIM: break
    lote = tits[i:i + 20]
    r = pede('https://pt.wikipedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'prop': 'extracts', 'exintro': 1, 'explaintext': 1, 'exlimit': 20, 'redirects': 1, 'titles': '|'.join(lote), 'format': 'json', 'maxlag': 5}))
    if not r: continue
    q_ = r.get('query', {}); red = {x['from']: x['to'] for x in q_.get('normalized', []) + q_.get('redirects', [])}
    por = {p['title']: (p.get('extract') or '').strip() for p in q_.get('pages', {}).values()}
    for t in lote:
        t2 = red.get(red.get(t, t), red.get(t, t))
        W['wiki'][alvo[t]] = [por.get(t2, ''), 'https://pt.wikipedia.org/wiki/' + urllib.parse.quote(t.replace(' ', '_'))]
    salva(); time.sleep(1)

# 4) arquivo do app: só o que tem conteúdo
nome = lambda ids: [W['rot'][v] for v in ids if W['rot'].get(v)]
saida = {}
for q, x in W['ent'].items():
    y = {}
    if nome(x.get('P180', [])): y['r'] = ', '.join(nome(x['P180']))
    if nome(x.get('P921', [])): y['as'] = ', '.join(nome(x['P921']))
    if nome(x.get('P136', [])): y['g'] = ', '.join(nome(x['P136']))
    if x.get('d'): y['d'] = x['d']
    w = W['wiki'].get(q)
    if w and len(w[0]) > 80: y['w'] = w[0][:1500]; y['wu'] = w[1]
    if y: saida[q] = y
json.dump(saida, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('descrições gravadas:', len(saida), 'de', len(obras), '| com resumo da Wikipédia:', sum('w' in y for y in saida.values()),
      '| com "o que retrata":', sum('r' in y for y in saida.values()), flush=True)
