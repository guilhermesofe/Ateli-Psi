"""Junta as mandalas coletadas (tools/mandalas.py) em src/acervo-ampliado.json.
Cada origem vira um grupo de "artista" com o prefixo "Mandalas · ". Refaz esses grupos a cada execução.
Uso: python3 tools/mandalas_junta.py mandalas_brutas.json"""
import json, re, sys
P = 'src/acervo-ampliado.json'
brutas = json.load(open(sys.argv[1], encoding='utf-8'))
amp = json.load(open(P, encoding='utf-8'))
amp['artistas'] = {k: v for k, v in amp['artistas'].items() if not k.startswith('Mandalas · ')}

def grupo(o):
    c = (o.get('cult') or '').split(',')[0].strip()
    a = o.get('autor') or ''
    if re.search(r'tibet', c + a, re.I): return 'Mandalas · Tibete'
    if re.search(r'nepal', c + a, re.I): return 'Mandalas · Nepal'
    if re.search(r'india|indian', c + a, re.I): return 'Mandalas · Índia'
    if re.search(r'china|chinese', c + a, re.I): return 'Mandalas · China'
    if re.search(r'japan', c + a, re.I): return 'Mandalas · Japão'
    if re.search(r'mongol|bhutan', c + a, re.I): return 'Mandalas · Mongólia e Butão'
    if re.search(r'france|french|germany|german|england|italy|netherland|europe|flemish|spain', c + a, re.I): return 'Mandalas · Europa'
    if re.search(r'iran|persia|islamic|turk|egypt|syria', c + a, re.I): return 'Mandalas · Mundo islâmico'
    return 'Mandalas · Outras tradições'

n = 0
for o in brutas.values():
    g = amp['artistas'].setdefault(grupo(o), {'obras': [], 'col': 'mandala'})
    d = {k: o[k] for k in ('q', 't', 'a', 'tec', 'm', 'img', 'imgm', 'fonte', 'lic') if o.get(k)}
    d['d'] = (o.get('autor') or '') + (', ' + o['cult'] if o.get('cult') and o['cult'] not in (o.get('autor') or '') else '')
    if o.get('desc'): d['desc'] = o['desc']
    d['g'] = 'mandala'; d['col'] = 'mandala'; d['lote'] = 'mandalas'
    g['obras'].append(d); n += 1
json.dump(amp, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(n, 'mandalas em', len([k for k in amp['artistas'] if k.startswith('Mandalas')]), 'grupos')
