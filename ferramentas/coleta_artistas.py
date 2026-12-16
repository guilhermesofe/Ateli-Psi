#!/usr/bin/env python3
"""Coleta, para conferência antes de entrar no acervo, as obras com imagem no Wikimedia Commons
de artistas novos (Wikidata: título, ano, museu, técnica, gênero, o que retrata, dimensões, arquivo),
a licença e o crédito de cada arquivo no Commons, os artigos da Wikipédia (pt/en) e a miniatura
(220 px, .webp, como em src/miniaturas). Nada entra em src/: o resultado fica em dados/acervo-novos/
para ser conferido obra a obra (imagem, descrição, leitura junguiana) e só depois integrado.
Uso: python3 ferramentas/coleta_artistas.py <rótulo> "Nome:QID" (ou "Nome:" para buscar o QID) ["Nome:QID" ...] [--obras Q1,Q2]"""
import io, json, os, sys, time, urllib.parse, urllib.request
sys.path.insert(0, 'ferramentas')
from gerar_acervo import sparql, obras_de, v, qid_artista
_argv = sys.argv; sys.argv = sys.argv[:1]   # baixar_miniaturas lê sys.argv ao ser importado
from baixar_miniaturas import candidatos, cores, cab
sys.argv = _argv
from PIL import Image

UA = {'User-Agent': 'AtelierPsi/1.0 (open-source catalog builder; https://github.com/guilhermesofe/ateli-psi)'}
rot = sys.argv[1]
extra = sys.argv[sys.argv.index('--obras') + 1].split(',') if '--obras' in sys.argv else []
arts = [a for a in sys.argv[2:] if ':' in a and not a.startswith('--') and a not in extra]
OUT = 'dados/acervo-novos'; MIN = os.path.join(OUT, 'miniaturas'); os.makedirs(MIN, exist_ok=True)


def get(u):
    for i in range(5):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())
        except Exception as e: print('falhou', u[:80], str(e)[:60], flush=True); time.sleep(3 + 5 * i)
    return {}


def licencas(arqs):
    out = {}
    for k in range(0, len(arqs), 40):
        tit = '|'.join('File:' + a for a in arqs[k:k + 40])
        j = get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|size&titles=' + urllib.parse.quote(tit))
        for p in j.get('query', {}).get('pages', {}).values():
            ii = (p.get('imageinfo') or [{}])[0]; m = ii.get('extmetadata', {})
            g = lambda c: (m.get(c) or {}).get('value', '')
            out[p['title'][5:].replace(' ', '_')] = {'lic': g('LicenseShortName'), 'cop': g('Copyrighted'), 'autor': g('Artist')[:300],
                                                     'credito': g('Credit')[:300], 'uso': g('UsageTerms'), 'w': ii.get('width'), 'h': ii.get('height')}
        time.sleep(1)
    return out


def artigos(ids):
    L = {}
    for k in range(0, len(ids), 200):
        q = '''SELECT ?w ?site ?nome WHERE { VALUES ?w { %s } ?a schema:about ?w; schema:isPartOf ?site; schema:name ?nome.
          FILTER(?site IN (<https://pt.wikipedia.org/>, <https://en.wikipedia.org/>, <https://fr.wikipedia.org/>, <https://es.wikipedia.org/>)) }''' % ' '.join('wd:' + x for x in ids[k:k + 200])
        for b in sparql(q):
            w = v(b, 'w').rsplit('/', 1)[1]; lg = v(b, 'site').split('//')[1].split('.')[0]
            L.setdefault(w, {})[lg] = v(b, 'nome')
    return L


def resumo(lg, nome):
    j = get('https://%s.wikipedia.org/api/rest_v1/page/summary/%s' % (lg, urllib.parse.quote(nome.replace(' ', '_'))))
    return j.get('extract', '')


res = {'rotulo': rot, 'artistas': {}, 'obras_avulsas': []}
for a in arts:
    nome, qid = a.rsplit(':', 1)
    qid = qid.strip() or qid_artista(nome)
    if not qid: print('sem QID', nome, flush=True); continue
    meta = sparql('''SELECT ?n ?m (GROUP_CONCAT(DISTINCT ?pl; separator=", ") AS ?pais) (GROUP_CONCAT(DISTINCT ?ml; separator=", ") AS ?mov) WHERE {
      OPTIONAL { wd:%s wdt:P569 ?n } OPTIONAL { wd:%s wdt:P570 ?m }
      OPTIONAL { wd:%s wdt:P27 ?p. ?p rdfs:label ?pl FILTER(LANG(?pl)="pt") }
      OPTIONAL { wd:%s wdt:P135 ?mv. ?mv rdfs:label ?ml FILTER(LANG(?ml)="pt") } } GROUP BY ?n ?m''' % (qid, qid, qid, qid))
    b = meta[0] if meta else {}
    ob = obras_de(qid, 120)
    res['artistas'][nome] = {'q': qid, 'nasc': v(b, 'n')[:10], 'morte': v(b, 'm')[:10], 'pais': v(b, 'pais'), 'mov': v(b, 'mov'), 'obras': ob}
    print(nome, qid, len(ob), 'obras com imagem', flush=True)
if extra:
    r = sparql('''SELECT ?w ?l ?img ?cr WHERE { VALUES ?w { %s } OPTIONAL { ?w wdt:P18 ?img } OPTIONAL { ?w wdt:P170 ?c. ?c rdfs:label ?cr FILTER(LANG(?cr)="en") }
      OPTIONAL { ?w rdfs:label ?l FILTER(LANG(?l)="en") } }''' % ' '.join('wd:' + x for x in extra))
    res['obras_avulsas'] = [{'q': v(b, 'w').rsplit('/', 1)[1], 'en': v(b, 'l'), 'img': v(b, 'img'), 'criador': v(b, 'cr')} for b in r]
todas = [o for x in res['artistas'].values() for o in x['obras']]
lic = licencas(sorted({o['f'] for o in todas}))
art = artigos(sorted({o['q'] for o in todas}))
for o in todas:
    o['commons'] = lic.get(o['f'], {}); o['wiki'] = art.get(o['q'], {})
    for lg in ('pt', 'en'):
        if lg in o['wiki']:
            o['resumo_' + lg] = resumo(lg, o['wiki'][lg]); time.sleep(.3)
    arq = os.path.join(MIN, o['q'] + '.webp')
    if os.path.exists(arq): continue
    for url in candidatos(o):
        try:
            raw = urllib.request.urlopen(urllib.request.Request(url, headers=cab(url)), timeout=40).read()
            im = Image.open(io.BytesIO(raw)).convert('RGB'); o['bg'], o['pal'] = cores(im)
            im.thumbnail((220, 330)); im.save(arq, 'WEBP', quality=72, method=6); break
        except Exception as e:
            print('miniatura falhou', o['q'], str(e)[:50], flush=True); time.sleep(2)
    time.sleep(.6)
json.dump(res, open(os.path.join(OUT, rot + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('FIM', len(todas), 'obras;', len(os.listdir(MIN)), 'miniaturas em', MIN)
