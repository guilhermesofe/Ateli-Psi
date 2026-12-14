"""Integra o 'acervo-em-lotes.json' (13 lotes, curadoria com descrição, crítica e leitura junguiana)
em src/acervo-ampliado.json, mantendo as 'curadas' e o campo 'est' já existentes.
Uso: python3 tools/acervo_lotes.py caminho/acervo-em-lotes.json"""
import json, re, sys, pathlib
SRC = pathlib.Path(__file__).resolve().parent.parent / 'src'
N = json.load(open(sys.argv[1], encoding='utf8'))['lotes']
A = json.load(open(SRC / 'acervo-ampliado.json', encoding='utf8'))
velho = {o.get('q') or o['t']: o for x in A['artistas'].values() for o in x['obras']}
TPL = re.compile(r'(Técnica:|Dimensões:|Acervo:|Temas:)')
def rica(o):
    d = o.get('descricao', '')
    return bool(d) and (o.get('critica') or (len(d) > 140 and not TPL.search(d)))
art, n, nd = {}, 0, 0
for lote, v in sorted(N.items()):
    for nome, a in v['artistas'].items():
        dst = art.setdefault(nome, {k: x for k, x in a.items() if k != 'obras'} | {'obras': []})
        for o in a['obras']:
            k = o.get('q') or o['t']; ant = velho.get(k, {})
            novo = {f: o[f] for f in ('q', 't', 'en', 'a', 'd', 'm', 'tec', 'g', 'r', 'dim', 'f', 'h', 'orig', 'lg', 'bg', 'pal') if o.get(f)}
            if ant.get('est'): novo['est'] = ant['est']
            if rica(o): novo['desc'] = o['descricao']; nd += 1
            for f in ('critica', 'jung', 'resumo_wiki', 'resumo_wiki_en', 'fonte_wiki'):
                if o.get(f): novo[f] = o[f]
            if o.get('refs'): novo['refs'] = o['refs']
            if o.get('critica'): novo['conf'] = o.get('conferido') == 'sim'
            novo['lote'] = int(lote.split('-')[1])
            dst['obras'].append(novo); n += 1
out = {'artistas': art, 'curadas': A.get('curadas', {})}
(SRC / 'acervo-ampliado.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
print(f'{len(art)} artistas · {n} obras · {nd} com descrição própria · {sum(1 for x in art.values() for o in x["obras"] if o.get("critica"))} com crítica · {(SRC / "acervo-ampliado.json").stat().st_size // 1024} KB')
