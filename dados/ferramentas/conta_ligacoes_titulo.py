"""Conta as ligações que hoje existem só pelo título da obra (regra do Arthur, 15/12: contar, sem apagar).
(a) símbolos da obra no programa (simbolosDaObra, relacoes.js): a raiz do nome do símbolo aparece no título
    e não no que o Wikidata diz que a obra retrata nem no título em inglês do registro;
(b) Índice Cruzado: verbetes da obra que vêm só do título (planilha de ligações, origem "Título da obra")
    e os trechos ligados à obra só por esses verbetes;
(c) mitos: obras que a tela de Mitos mostrava só por trechos ligados pelo título.
Em cada caso diz quantas dessas ligações a imagem ou o Wikidata confirmam agora (src/*-obras.json).
Uso: python3 -I dados/ferramentas/conta_ligacoes_titulo.py"""
import json, re, os, csv, unicodedata, collections
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def normT(s):
    s = unicodedata.normalize('NFD', (s or '').lower()); s = ''.join(c for c in s if not unicodedata.combining(c))
    return ' ' + re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9\- ]+', ' ', s)) + ' '
def norm(s):
    s = unicodedata.normalize('NFD', s.lower()); return ''.join(c for c in s if not unicodedata.combining(c))
J = lambda *p: json.load(open(os.path.join(R, *p), encoding='utf-8'))
A = J('src', 'acervo-ampliado.json'); obras = [o for a in A['artistas'].values() for o in a['obras']]
txt = open(os.path.join(R, 'src', 'data.js'), encoding='utf-8').read()
SIMB = re.findall(r"^\s*\['([a-z]+)', '([^']+)',", txt[txt.index('window.SIMBOLOS'):], re.M)[:69]
SIMB_N = [(k, normT(nm).strip().split(' ')[0][:6]) for k, nm in SIMB]
SO, MO = J('src', 'simbolos-obras.json'), J('src', 'mitos-obras.json')
SOs = {k: set(v) for k, v in SO.items()}; MOs = {k: set(v) for k, v in MO.items()}
out = {}
# (a)
a_tot = a_tit = a_conf = 0; a_por = collections.Counter(); a_conf_por = collections.Counter()
for o in obras:
    t, outro = normT(o.get('t')), normT(' '.join([o.get('r') or '', o.get('en') or '']))
    for k, r in SIMB_N:
        if len(r) <= 2: continue
        if (' ' + r) in t or (' ' + r) in outro:
            a_tot += 1
            if (' ' + r) in t and (' ' + r) not in outro:
                a_tit += 1; a_por[k] += 1
                if o['q'] in SOs.get(k, ()): a_conf += 1; a_conf_por[k] += 1
out['simbolos_da_obra'] = {'ligacoes': a_tot, 'so_pelo_titulo': a_tit, 'destas_confirmadas_agora': a_conf,
    'so_pelo_titulo_sem_confirmacao': a_tit - a_conf, 'por_simbolo': {k: [a_por[k], a_conf_por[k]] for k, _ in SIMB if a_por[k]}}
# (b)
lig = list(csv.DictReader(open(os.path.join(R, 'dados', 'planilhas', 'indice-cruzado-ligacoes.csv'), encoding='utf-8')))
wd, tit = collections.defaultdict(set), collections.defaultdict(set)
for x in lig: (wd if x['Origem'].startswith('Wikidata') else tit)[x['Q']].add(x['Verbete do Dicionário'])
TL = J('src', 'trechos-livros.json'); TID = {t['id']: t for t in TL['trechos']}
v_tit = 0; t_tot = t_tit = 0; obras_t = set(); tit_por_livro = collections.Counter(); tit_ids = collections.defaultdict(set)
for q, v in TL['indice'].items():
    so_tit = [w for w in v.get('v', []) if w in tit[q] and w not in wd[q]]; v_tit += len(so_tit)
    rx = lambda w: re.compile(r'\b' + re.escape(norm(w)) + r's?\b')
    rx_tit = [rx(w) for w in so_tit]; rx_ok = [rx(w) for w in v.get('v', []) if w not in so_tit]
    for i in v['t']:
        t_tot += 1; tt = TID.get(i)
        if not tt or not rx_tit: continue
        nt = norm(tt['tit'])
        if any(r.search(nt) for r in rx_tit) and not any(r.search(nt) for r in rx_ok):
            t_tit += 1; obras_t.add(q); tit_por_livro[tt['l']] += 1; tit_ids[q].add(i)
out['indice_cruzado'] = {'verbetes_de_obra': sum(len(v.get('v', [])) for v in TL['indice'].values()), 'verbetes_so_pelo_titulo': v_tit,
    'ligacoes_obra_trecho': t_tot, 'ligacoes_so_por_verbete_do_titulo': t_tit, 'obras_com_alguma': len(obras_t),
    'por_livro': dict(tit_por_livro.most_common())}
# (c)
MT = J('src', 'mitos-trechos.json'); c = {}
for m, ids in MT.items():
    ids = set(ids); antes = {q for q, v in TL['indice'].items() if ids & set(v['t'])}
    so = {q for q in antes if not (ids & (set(TL['indice'][q]['t']) - tit_ids[q]))}
    if so: c[m] = [len(antes), len(so), len(so & MOs.get(m, set()))]
out['mitos_obras_pelo_indice'] = {'nota': '[obras ligadas pelo Índice, só pelo título, destas confirmadas agora]', 'por_mito': c,
    'total_so_pelo_titulo': sum(x[1] for x in c.values())}
json.dump(out, open(os.path.join(R, 'dados', 'mitos-simbolos', 'ligacoes-so-pelo-titulo.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: {kk: vv for kk, vv in v.items() if not isinstance(vv, dict)} for k, v in out.items()}, ensure_ascii=False, indent=1))
