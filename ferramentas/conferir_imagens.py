"""Confere as imagens do acervo: se o link abre e qual a resolução.
Wikimedia (campo f): API do Commons (imageinfo, 50 por pedido).
Museus (campo img/imgm): baixa só o começo do arquivo e lê o tamanho.
Grava dados/conferencia-imagens.json. Uso: python ferramentas/conferir_imagens.py"""
import json, time, urllib.request, urllib.parse, io, sys
from PIL import ImageFile
UA = {'User-Agent': 'AteliePsi-conferencia/1.0 (github.com/guilhermesofe/Ateli-Psi)'}
MIN = 1000
def get(url, n=None, tent=5):
    for i in range(tent):
        try:
            h = dict(UA)
            if n: h['Range'] = f'bytes=0-{n}'
            with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=40) as r:
                return r.status, r.read(n + 1 if n else -1)
        except urllib.error.HTTPError as e:
            if e.code in (429, 503): time.sleep(10 * (i + 1)); continue
            return e.code, b''
        except Exception as e:
            if i == tent - 1: return 'erro: ' + type(e).__name__, b''
            time.sleep(3)
    return 429, b''
def tamanho(data):
    p = ImageFile.Parser()
    try:
        p.feed(data)
        return p.image.size if p.image else None
    except Exception: return None
d = json.load(open('src/acervo-ampliado.json', encoding='utf-8'))
obras = [(art, o) for art, a in d['artistas'].items() for o in a['obras']]
res = {}
# Commons
fs = sorted({o['f'] for _, o in obras if o.get('f')})
info = {}
for i in range(0, len(fs), 50):
    lote = fs[i:i+50]
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'iiprop': 'size|url',
                                'maxlag': 5, 'titles': '|'.join('File:' + f.replace('_', ' ') for f in lote)})
    st, b = get('https://commons.wikimedia.org/w/api.php?' + q)
    try: j = json.loads(b)
    except Exception: j = {}
    norm = {x['to']: x['from'] for x in j.get('query', {}).get('normalized', [])}
    for p in j.get('query', {}).get('pages', {}).values():
        nome = norm.get(p['title'], p['title'])[5:].replace(' ', '_')
        ii = (p.get('imageinfo') or [{}])[0]
        info[nome] = {'ok': 'imageinfo' in p, 'w': ii.get('width'), 'h': ii.get('height')}
    time.sleep(1)
    print('commons', i + len(lote), '/', len(fs), flush=True)
# Museus
for n, (art, o) in enumerate(obras):
    chave = o.get('q') or (art + ':' + o.get('t', ''))
    if o.get('f'):
        x = info.get(o['f'], {'ok': False})
        res[chave] = {'fonte': 'commons', **x}
    else:
        url = o.get('imgm') or o.get('img')
        if not url: res[chave] = {'fonte': 'nenhuma', 'ok': False}; continue
        st, b = get(url, 262144)
        sz = tamanho(b) if b else None
        res[chave] = {'fonte': 'museu', 'url': url, 'status': st, 'ok': bool(sz), 'w': sz and sz[0], 'h': sz and sz[1]}
        time.sleep(0.3)
    if n % 200 == 0: print('obras', n, '/', len(obras), flush=True)
for r in res.values():
    r['baixa'] = bool(r.get('ok') and max(r.get('w') or 0, r.get('h') or 0) < MIN)
resumo = {}
for r in res.values():
    k = r['fonte'] + (' ok' if r['ok'] else ' quebrada') + (' baixa' if r['baixa'] else '')
    resumo[k] = resumo.get(k, 0) + 1
print(json.dumps(resumo, ensure_ascii=False, indent=1))
json.dump({'resumo': resumo, 'minimo_px': MIN, 'obras': res}, open('dados/conferencia-imagens.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
