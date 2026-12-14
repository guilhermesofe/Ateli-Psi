"""Gera src/banco.json (banco de conhecimento embarcado) a partir dos arquivos deste diretório.
Sem texto integral de livros: só frases de lâmina (autorais), micro-ensaios (autorais),
citações curtas com referência e as relações semânticas. Uso: python3 tools/banco/build.py"""
import json, re, sys, unicodedata, pathlib
H = pathlib.Path(__file__).resolve().parent; R = H.parent.parent; SRC = R / 'src'
sys.path.insert(0, str(H))
from situacoes_1 import S as S1
from situacoes_2 import S as S2
from mitos import M
from fases import F
from citacoes import C

def js(f): return (SRC / f).read_text(encoding='utf8')
temas = set(re.findall(r"^\s{2}(\w+):\s*\{\s*n:", js('data.js'), re.M))
simbs = set(re.findall(r"^\s*\['(\w+)',\s*'", js('data.js').split('window.SIMBOLOS')[1].split('];')[0], re.M))
emos = set(re.findall(r"^\s*\['([^']+)',", js('jung.js').split('window.EMOCOES')[1].split('];')[0], re.M))
ramos = {r for e in json.loads(js('taxonomia.json'))['eixos'] for r in [x['id'] for x in e.get('ramos', [])]}
mits = {m['id'] for m in M}
assert temas and simbs and emos and ramos, (len(temas), len(simbs), len(emos), len(ramos))
norm = lambda s: unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()
aviso = []
ALIAS = {'eco': ['ninfa eco'], 'grande-mae': ['grande mae'], 'heroi': ['heroi', 'heroic'], 'hermitao': ['eremita'], 'nekyia': ['mundo dos mortos', 'descida ao inferno'], 'self-mandala': ['si mesmo'], 'prodigo': ['filho prodigo']}
GEN = {'mundo','mortos','descida','busca','filha','peso','sombra','crianca','velho','grande','mae','pai','heroi','casa','filho'}
def filtra(o, campo, ok):
    v = o.get(campo, []); fora = [x for x in v if x not in ok]
    if fora: aviso.append(f"{o.get('id')}: {campo} ignorados {fora}")
    return [x for x in v if x in ok]
def lams(o):
    for f in o.get('lam', []):
        n = len(f.split())
        if n > 25 or n < 5: aviso.append(f"{o.get('id')}: lâmina com {n} palavras: {f[:50]}")
    return [f for f in o.get('lam', []) if len(f.split()) <= 25]

sit = []
for s in S1 + S2:
    sit.append(dict(id=s['id'], n=s['n'], ex=sorted({norm(x) for x in s['ex']}), temas=filtra(s, 'temas', temas), emo=filtra(s, 'emo', emos),
        simb=filtra(s, 'simb', simbs), mitos=filtra(s, 'mitos', mits), fase=s.get('fase', ''), ramos=filtra(s, 'ramos', ramos),
        lam=lams(s), leg=s.get('leg', []), perg=s.get('perg', [])))
mit = [dict(id=m['id'], t=m['t'], cat=m['cat'], simb=filtra(m, 'simb', simbs), temas=filtra(m, 'temas', temas), ramos=filtra(m, 'ramos', ramos),
        sint=m['sint'], clin=m['clin'], ref=m['ref'], lam=lams(m), leg=m.get('leg', []), w=sorted({w for w in norm(m['id']).split('-') if len(w) >= 4 and w not in GEN} | set(ALIAS.get(m['id'], [])))) for m in M]
fas = [dict(id=f['id'], n=f['n'], cor=f['cor'], cores=[norm(c) for c in f['cores']], sint=f['sint'], linha=f['linha'],
        simb=filtra(f, 'simb', simbs), temas=filtra(f, 'temas', temas), lam=lams(f), leg=f['leg']) for f in F]
cit = []
for t, a, o, ref, conf, tm in C:
    bad = [x for x in tm if x not in temas]
    if bad: aviso.append(f'citação temas ignorados {bad}')
    cit.append([t, a, o, ref, conf, [x for x in tm if x in temas]])
for s in sit:
    if s['fase'] and s['fase'] not in {f['id'] for f in fas}: aviso.append(f"{s['id']}: fase {s['fase']}"); s['fase'] = ''
out = dict(v=1, sit=sit, mit=mit, fas=fas, cit=cit)
(SRC / 'banco.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
nl = sum(len(x['lam']) for x in sit + mit + fas); ng = sum(len(x['leg']) for x in sit + mit + fas)
print(f'situações {len(sit)} · mitos {len(mit)} · fases {len(fas)} · citações {len(cit)} · frases de lâmina {nl} · micro-ensaios {ng} · {len(json.dumps(out, ensure_ascii=False))//1024} KB')
print('\n'.join(aviso[:60]), f'\n({len(aviso)} avisos)' if aviso else '')
