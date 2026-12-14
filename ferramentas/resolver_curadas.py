#!/usr/bin/env python3
"""Acha no Wikimedia Commons o arquivo das obras curadas que ainda não têm imagem,
para que TODAS tenham miniatura no instalador. Ritmo lento (evita 429); só aceita
arquivo cujo nome traga o sobrenome do artista. Grava em src/acervo-ampliado.json."""
import hashlib, json, sys, time, urllib.parse, urllib.request, unicodedata
UA = {'User-Agent': 'AtelierPsi/1.0 (thumbnail cache for a desktop catalog)'}
P = 'src/acervo-ampliado.json'
n = lambda s: unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
d = json.load(open(P, encoding='utf-8')); B = json.load(open('ferramentas/curadas_busca.json', encoding='utf-8'))
ok = 0
for t, b in B.items():
    c = d['curadas'].setdefault(t, {})
    if c.get('f'): continue
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrnamespace': 6, 'gsrlimit': 8, 'gsrsearch': b['q'] + ' filetype:bitmap'})
    for tent in range(5):
        try:
            j = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30)); break
        except Exception as e:
            j = None; time.sleep(10 * (tent + 1))
    ps = sorted((j or {}).get('query', {}).get('pages', {}).values(), key=lambda p: p['index'])
    f = next((p['title'][5:].replace(' ', '_') for p in ps if n(b['art']) in n(p['title'])), None)
    if f: c['f'] = f; c.setdefault('q', 'cur' + hashlib.md5(t.encode()).hexdigest()[:10]); ok += 1; print('ok', t, '=>', f, flush=True)
    else: print('sem', t, flush=True)
    time.sleep(3)
json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('resolvidas', ok, 'de', len(B))
