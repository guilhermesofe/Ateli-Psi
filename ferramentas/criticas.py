#!/usr/bin/env python3
"""Crítica e contexto de cada obra (Wikipédia pt, senão en) -> src/criticas.json
{QID: {"l": "pt"|"en", "u": url, "r": resumo, "c": contexto/intenção do artista, "i": interpretação e crítica}}
Texto da Wikipédia sob licença CC BY-SA 4.0: o app mostra a fonte e o link."""
import json, re, sys, time, urllib.parse, urllib.request
sys.path.insert(0, 'ferramentas')
from titulos_pt import sparql

UA = {'User-Agent': 'AtelierPsi/1.0 (desktop art catalog; https://github.com/guilhermesofe/ateli-psi)'}
P, OUT = 'src/acervo-ampliado.json', 'src/criticas.json'
CTX = r'(contexto|hist[oó]ria|cria[cç][aã]o|origem|antecedentes|g[eê]nese|encomenda|background|history|creation|origin|commission|inspiration|inspira[cç][aã]o|composi[cç][aã]o|composition)'
INT = r'(interpreta|an[aá]lise|simbolismo|simbologia|significado|tema|recep[cç][aã]o|cr[ií]tica|legado|influ[eê]ncia|analysis|interpretation|symbolism|meaning|theme|reception|critical|legacy|influence|description|descri[cç][aã]o)'


ESPERA = [1.0]


def get(u):
    for i in range(6):
        try:
            j = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())
            ESPERA[0] = max(1.0, ESPERA[0] * .8); return j
        except Exception as e:
            if '429' in str(e): ESPERA[0] = min(90, ESPERA[0] * 2 + 5)
            time.sleep(ESPERA[0] + 3 * i)
    return {}


def secoes(txt):
    partes = re.split(r'\n(={2,3})\s*([^=\n]+?)\s*\1\n', '\n' + txt)
    intro, out = partes[0].strip(), []
    for k in range(1, len(partes) - 2, 3):
        out.append((partes[k + 1].strip(), partes[k + 2].strip()))
    return intro, out


def corta(t, n):
    t = re.sub(r'\n{2,}', '\n', t).strip()
    if len(t) <= n: return t
    c = t[:n]; return c[:c.rfind('.') + 1] or c


def main():
    t0 = time.time(); limite = float(sys.argv[1]) * 60 if len(sys.argv) > 1 else 1e9
    d = json.load(open(P, encoding='utf-8'))
    obras = [o for a in d['artistas'].values() for o in a['obras']] + [c for c in d['curadas'].values() if c.get('q')]
    ids = sorted({o['q'] for o in obras if o.get('q')})
    try: res = json.load(open(OUT, encoding='utf-8'))
    except Exception: res = {}
    links = {}
    for k in range(0, len(ids), 300):
        q = '''SELECT ?w ?site ?nome WHERE { VALUES ?w { %s } ?a schema:about ?w; schema:isPartOf ?site; schema:name ?nome.
          FILTER(?site IN (<https://pt.wikipedia.org/>, <https://en.wikipedia.org/>)) }''' % ' '.join('wd:' + x for x in ids[k:k + 300])
        for b in sparql(q):
            w = b['w']['value'].rsplit('/', 1)[1]; lg = 'pt' if 'pt.' in b['site']['value'] else 'en'
            links.setdefault(w, {})[lg] = b['nome']['value']
        time.sleep(1)
    print('obras com artigo:', len(links), '| pt:', sum('pt' in v for v in links.values()), flush=True)
    n = 0
    for w, L in links.items():
        if w in res: continue
        if time.time() - t0 > limite:
            print('tempo da rodada esgotado; continua no próximo build', flush=True); break
        for lg in ('pt', 'en'):
            if lg not in L: continue
            j = get(f'https://{lg}.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&explaintext=1&redirects=1&titles=' + urllib.parse.quote(L[lg]))
            pg = next(iter(j.get('query', {}).get('pages', {}).values()), {}); txt = pg.get('extract', '')
            if len(txt) < 200: continue
            intro, secs = secoes(txt)
            ctx = '\n'.join(f'{h}: {t}' for h, t in secs if re.search(CTX, h, re.I) and t)
            inte = '\n'.join(f'{h}: {t}' for h, t in secs if re.search(INT, h, re.I) and not re.search(CTX, h, re.I) and t)
            res[w] = {'l': lg, 'u': f'https://{lg}.wikipedia.org/wiki/' + urllib.parse.quote(L[lg].replace(' ', '_')), 'r': corta(intro, 900)}
            if ctx: res[w]['c'] = corta(ctx, 1500)
            if inte: res[w]['i'] = corta(inte, 1800)
            break
        n += 1; time.sleep(1.0)
        if n % 100 == 0:
            json.dump(res, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print(n, '/', len(links), flush=True)
    json.dump(res, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('FIM', len(res), 'obras com texto;', sum('c' in v for v in res.values()), 'com contexto;', sum('i' in v for v in res.values()), 'com interpretação')


if __name__ == '__main__':
    main()
