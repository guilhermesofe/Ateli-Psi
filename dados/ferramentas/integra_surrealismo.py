"""Lote 16: surrealismo, Yves Tanguy, Picasso e os principais nomes do movimento entram no acervo ampliado.
Entradas (dados/acervo-novos/lote16/): candidatas.json (obras já com miniatura, juntadas por junta.py), fichas.txt
(Q|título|ramo|descrição pela imagem), fichas-novas.txt (chave|id|título|ano|acervo|técnica|ramo|descrição) e
miniaturas-escolhidas.json (chave -> miniatura conferida em dados/acervo-novos/miniaturas-cand/).
Saídas: src/acervo-ampliado.json, src/miniaturas/<id>.webp, src/miniaturas/cores.json, src/taxonomia.json,
src/descricoes-obras.json e src/trechos-livros.json (Índice: só trechos que tratam da obra).
Uso: python3 -I dados/ferramentas/integra_surrealismo.py  (pode rodar de novo: substitui o lote 16)"""
import json, os, re, sys, urllib.parse
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
sys.path.insert(0, os.path.join(R, 'ferramentas'))
from baixar_miniaturas import cores
J = lambda *p: os.path.join(R, *p)
L16 = J('dados', 'acervo-novos', 'lote16')
NV = J('dados', 'acervo-novos')
ld = lambda p: json.load(open(p, encoding='utf-8'))
LOTE = 'surrealismo'   # mesmo lote das 40 obras surrealistas que entraram antes (f191003)
# das fichas novas, só entram as que têm ficha oficial conferida; as outras estão em dados/acervo-novos/surrealismo-fora.md
NOVAS_OK = {'Q3622793', 'and-then-we-saw-daughter-minotaur', 'Q62057618'}

EXCL = {'Q3054192', 'Q111797408', 'Q3232010'}   # fora do lote: não conferidas, ou já no acervo (Q3232010)
# miniatura trocada por uma reprodução melhor (a antiga era selo postal, cópia em preto e branco ou foto de sala)
TROCA = {q: q + '-p1' for q in ['Q3823469', 'Q7730357', 'Q2663568', 'Q19882479', 'Q1943810', 'Q134884751', 'Q3698207', 'Q6753412', 'Q20816340']}
# acervo corrigido (o Wikidata trazia valor errado)
ACERVO = {'Q19882802': 'Solomon R. Guggenheim Museum', 'Q30521': 'National Gallery of Art, Washington'}
# dimensões conferidas na ficha do museu ou no catálogo raisonné (as do Wikidata vêm sem unidade conferida)
DIM = {'Q19883704': '185.5 × 139.7 cm', 'Q19883706': '89.6 × 70.1 cm', 'xcarrington1953filhaminotauro': '60.0 × 70.0 cm',
       'Q3622793': '83.2 × 61.3 cm', 'Q62057618': '65.0 × 54.0 cm'}
REFS_EXTRA = {'Q3622793': ['https://www.metmuseum.org/art/collection/search/489124'],
              'xcarrington1953filhaminotauro': ['https://www.moma.org/collection/works/393384'],
              'Q62057618': ['https://www.masilugano.ch/en/masi/in-corso/agenda/events/evento~mostre~2018~lac~magritte~.html']}
FONTE_EXTRA = {'Q3622793': 'imagem e dados: ficha do Metropolitan Museum of Art (60.87), impressa e enviada pelo Arthur',
               'xcarrington1953filhaminotauro': 'imagem e dados: ficha do MoMA',
               'Q62057618': 'imagem: WikiArt; dados: MASI Lugano, exposição Magritte. La Ligne de vie (2018–19), e Wikidata Q62057618'}

# Comentários junguianos: só de fonte real, com obra, autor e página. Onde o autor não cita a obra, está dito.
JAF = 'Aniela Jaffé, em O Homem e seus Símbolos (livro concebido e dirigido por Jung), cap. 4'
OC15_AZUL = ('Jung escreveu sobre Picasso em 1932 (OC 15, "Picasso", p. 89) sem citar quadros pelo nome. Do período azul diz: '
             '"PICASSO começa a pintar os quadros ainda objectivos em azul, o azul da noite, do luar e da água, o azul-Tuat do mundo inferior do Egipto." '
             'Para ele, com a mudança das cores "entramos no mundo inferior": é o começo da Nekyia, a descida ao inconsciente. '
             'A ligação desta tela ao texto é nossa, em leitura junguiana, porque ela é do período azul.')
OC15_ARLEQ = ('Jung escreveu sobre Picasso em 1932 (OC 15, "Picasso", p. 90) sem citar quadros pelo nome. Sobre o Arlequim diz: '
              '"A figura de Arlequim reveste uma dualidade trágica, embora suas vestes ostentem os símbolos dos próximos estágios de desenvolvimento, visíveis para os iniciados. '
              'É ele o herói que deverá atravessar os perigos do Hades; mas, conseguirá?" '
              'A ligação desta tela ao texto é nossa, em leitura junguiana, porque ela mostra o Arlequim.')
MANEQ = (JAF + ', pp. 255–257, fala dos manequins de De Chirico em geral, sem citar este quadro: neles o homem "torna-se um manichino, '
         'um boneco sem rosto (e portanto também sem consciência)", talvez "uma premonição do homem massificado, sem face". Leitura junguiana aplicada por nós a esta tela.')
TANG = ('Em Um Mito Moderno sobre Coisas Vistas no Céu (OC 10/4, §§ 748–751), Jung analisa um quadro de Yves Tanguy de 1927, '
        'que mostrou a muitas pessoas "como se aplicasse um teste de Rorschach": a maioria viu no fundo uma planície e, numa figura verde-amarela, fumaça ou chama. '
        'Jung não dá o título, e não conseguimos saber qual é; esta tela é ligada ao texto só por ser de 1927.')
LAGR = ('O Livro dos Símbolos do ARAS (Archive for Research in Archetypal Symbolism, arquivo junguiano), verbete Lágrimas, p. 356: '
        '"Como se a sua mágoa fosse inconsolável, Picasso pintou esta e outras versões da mulher que chora no seu mural Guernica como protesto contra o massacre de civis '
        'a 26 de Abril de 1937".')
JUNG = {
 'Q1154410': JAF + ', p. 255, comenta este quadro: ao lado da cabeça de mármore de uma deusa, De Chirico pôs um par de luvas de borracha vermelhas, '
             '"um \'objeto mágico\', no sentido moderno"; "uma bola verde no chão atua como um símbolo, unindo estes contrários absolutos". '
             'Para ela, o quadro "deve ser apreciado como a imagem de um sonho".',
 'Q133839': JAF + ', pp. 257–258, cita este quadro: em telas surrealistas "como A Girafa em Fogo" sentimos "a riqueza da fantasia e a pujança das imagens inconscientes", '
            'e também "o horror e o simbolismo de um fim para todas as coisas". O inconsciente, "entregue a si próprio e sem a reação humana da consciência", pode destruir os próprios dons.',
 'Q3339457': JAF + ', p. 253, põe lado a lado o quadrado negro de Malevich (1913) e o porta-garrafas que Duchamp expôs um ano depois: um gesto "em direção do objeto puro (matéria)", '
             'o outro "em direção da abstração pura (espírito)". Os dois, para ela, indicam "uma cisão psicológica coletiva" nos anos anteriores à Primeira Guerra.',
 'Q7042852': JAF + ', reproduz uma destas janelas ("criada em 1962 para uma sinagoga de Jerusalém") e, na p. 256, contrapõe Chagall a De Chirico: o simbolismo de Chagall '
             '"está enraizado na piedade do judaísmo oriental e em um sentimento de cálida ternura pela vida"; citando Herbert Read, diz que ele conservou "um pé na terra que o alimentara", '
             'a relação que ela chama de "correta" com o inconsciente.',
 'Q56305199': JAF + ', reproduz Os Sapatos Vermelhos (Le Modèle rouge) de Magritte, sem dizer qual das versões, como exemplo de arte surrealista: '
              '"Grande parte do efeito perturbador da pintura surrealista vem da associação e justaposição de objetos sem nenhuma relação entre si — muitas vezes absurdas, irracionais e oníricas."',
 'Q910199': ('Jung escreveu sobre Picasso em 1932 (OC 15, "Picasso", p. 89) sem citar quadros pelo nome; a "obra-prima horripilante das prostitutas adolescentes" de que fala '
             'parece ser esta tela. Para ele, ela marca a entrada no mundo inferior, a Nekyia, depois do período azul. Identificação nossa, em leitura junguiana.'),
 'Q7730357': MANEQ, 'Q19883706': MANEQ,
 'Q3267954': LAGR, 'Q175036': LAGR,
}
for q in ['Q3228112', 'Q1799228', 'Q17278728']: JUNG[q] = OC15_AZUL
for q in ['Q3622793', 'Q5433371', 'Q28128884', 'Q24046506', 'Q3234200']: JUNG[q] = OC15_ARLEQ
for q in ['Q19883963', 'Q21713164', 'Q27668274']: JUNG[q] = TANG
# Índice: trechos que tratam da obra (ou, onde dito acima, do grupo a que ela pertence)
INDICE = {'Q1154410': ['hom:254'], 'Q133839': ['hom:260'], 'Q3339457': ['hom:250'], 'Q7730357': ['hom:257'], 'Q19883706': ['hom:257'],
          'Q3267954': ['liv:506'], 'Q175036': ['liv:506'], 'Q910199': ['oc15:2']}
for q in ['Q3228112', 'Q1799228', 'Q17278728']: INDICE[q] = ['oc15:2']
for q in ['Q3622793', 'Q5433371', 'Q28128884', 'Q24046506', 'Q3234200']: INDICE[q] = ['oc15:5']
for q in ['Q19883963', 'Q21713164', 'Q27668274']: INDICE[q] = ['oc10:1', 'oc10:2']

def limpa(u): return (u or '').split('?utm_')[0]
def wikiart_pag(img):
    m = re.search(r'wikiart\.org/(?:\d+/)?images/([^/]+)/([^/!]+?)(?:\(\d\))?\.jpg', img or '')
    if not m: return ''
    return 'https://www.wikiart.org/en/%s/%s' % (m.group(1), m.group(2)) if not re.match(r'^\d', m.group(2)) else 'https://www.wikiart.org/en/' + m.group(1)
def wlink(lg, t): return 'https://%s.wikipedia.org/wiki/%s' % (lg, urllib.parse.quote(t.replace(' ', '_')))
def retrata(r):
    it = [x.strip() for x in (r or '').split(',') if x.strip() and x.strip()[0].isupper()]
    return (' Segundo o Wikidata, retrata: %s.' % ', '.join(it)) if it else ''

C = ld(J(L16, 'candidatas.json')); CO = C['obras']
F1 = {l.split('|')[0]: l.split('|') for l in open(J(L16, 'fichas.txt'), encoding='utf-8').read().strip().split('\n')}
F2 = [l.split('|') for l in open(J(L16, 'fichas-novas.txt'), encoding='utf-8').read().strip().split('\n')]
ESC = ld(J(L16, 'miniaturas-escolhidas.json'))
# candidatas de imagem (WikiArt, fichas de museu) por arquivo
IDX = {}
for f in ['surrealismo-fontes', 'surrealismo-paginas', 'surrealismo-paginas-2', 'surrealismo-paginas-3']:
    for e in ld(J(NV, f + '.json')):
        for c in e.get('cands', []):
            if c.get('arq'): IDX[c['arq'].replace('.webp', '')] = (c, e)
PROT = {o['q']: o for f in ['surrealismo-protegidos', 'surrealismo-protegidos-2', 'surrealismo-protegidos-3'] for o in ld(J(NV, f + '.json')) if o.get('q')}

obras = {}   # id -> (artista, obra, arquivo da miniatura ou função)
def img_de(cand):
    img = cand['img'].split('!')[0] if 'wikiart.org' in cand['img'] else cand['img']
    imgm = img + '!Large.jpg' if 'wikiart.org' in img else img
    pag = wikiart_pag(img) if 'wikiart.org' in img else cand.get('pagina', '')
    return img, imgm, pag

for q, o in CO.items():
    if q in EXCL: continue
    _, t, ramo, desc = F1[q]
    w = {'q': q, 't': t, 'en': o.get('en') or '', 'a': str(o.get('a') or ''), 'd': o.get('d') or '', 'm': ACERVO.get(q, o.get('m') or ''),
         'tec': o.get('tec') or '', 'g': o.get('g') or '', 'r': o.get('r') or ''}
    refs = []
    for lg, tt in (o.get('wiki') or {}).items(): refs.append(wlink(lg, tt))
    if q in TROCA:
        img, imgm, pag = img_de(IDX[TROCA[q]][0]); w.update(img=img, imgm=imgm); refs.append(pag); mini = J(NV, 'miniaturas-cand', TROCA[q] + '.webp')
    else:
        if o.get('f'): w.update(f=o['f'], h=o.get('h') or __import__('hashlib').md5(o['f'].encode()).hexdigest()[:2])
        else: w.update(img=limpa(o['img_en']), imgm=limpa(o.get('mini_en')) or limpa(o['img_en']))
        mini = J(NV, 'miniaturas', q + '.webp')
    w['desc'] = desc + retrata(w['r'])
    if o.get('resumo_pt'):
        w['resumo_wiki'] = o['resumo_pt']; w['fonte_wiki'] = wlink('pt', o['wiki']['pt'])
    elif o.get('resumo_en') and (o.get('wiki') or {}).get('en'):
        w['resumo_wiki_en'] = o['resumo_en']; w['fonte_wiki'] = wlink('en', o['wiki']['en'])
    refs.append('https://www.wikidata.org/wiki/' + q)
    w['refs'] = refs
    w['fonte'] = ('imagem: WikiArt' if q in TROCA else 'imagem: Wikimedia Commons' if w.get('f') else 'imagem: Wikipédia') + '; dados: Wikidata ' + q
    obras[q] = (o['artista'], w, mini, ramo, desc)

for chave, id_, t, ano, museu, tec, ramo, desc in F2:
    if chave not in NOVAS_OK: continue
    e = next(x for x in ld(J(NV, 'surrealismo-fontes.json')) if x['chave'] == chave)
    wq = e.get('q') if e.get('q') == id_ else None          # dados do Wikidata só quando o registro é a mesma obra
    p = PROT.get(wq, {}) if wq else {}
    w = {'q': id_, 't': t, 'en': (e.get('titulos') or [''])[0], 'a': ano, 'd': p.get('d') or 'pintura de ' + e['artista'], 'm': museu, 'tec': tec,
         'g': p.get('g') or '', 'r': p.get('r') or ''}
    refs = [wlink(lg, tt) for lg, tt in (p.get('wiki') or {}).items()]
    if ESC[chave] == 'PDF':
        w['img'] = w['imgm'] = 'obras-hd/%s.jpg' % id_; mini = 'PDF'
    else:
        img, imgm, pag = img_de(IDX[ESC[chave]][0]); w.update(img=img, imgm=imgm); refs.append(pag)
        mini = J(NV, 'miniaturas-cand', ESC[chave] + '.webp')
    w['desc'] = desc + retrata(w['r'])
    if wq: refs.append('https://www.wikidata.org/wiki/' + wq)
    if p.get('resumo_pt') and (p.get('wiki') or {}).get('pt'): w['resumo_wiki'] = p['resumo_pt']; w['fonte_wiki'] = wlink('pt', p['wiki']['pt'])
    elif p.get('resumo_en') and (p.get('wiki') or {}).get('en'): w['resumo_wiki_en'] = p['resumo_en']; w['fonte_wiki'] = wlink('en', p['wiki']['en'])
    w['refs'] = refs
    assert id_ not in obras, id_
    obras[id_] = (e['artista'], w, mini, ramo, desc)

# montagem final de cada obra
for id_, (art, w, mini, ramo, desc) in obras.items():
    refs = []
    w['refs'] = list(dict.fromkeys([r for r in w.get('refs', []) + REFS_EXTRA.get(id_, []) if r]))
    if id_ in FONTE_EXTRA: w['fonte'] = FONTE_EXTRA[id_]
    if id_ in DIM: w['dim'] = DIM[id_]
    if id_ in JUNG: w['jung'] = JUNG[id_]
    w['conf'] = True; w['lote'] = LOTE
    for k in [k for k, v in w.items() if v in ('', None)]: del w[k]

A = ld(J('src', 'acervo-ampliado.json'))
GRAV = J(L16, 'ids-gravados.json')   # o que este script gravou da última vez (para poder rodar de novo)
antes = set(ld(GRAV)) if os.path.exists(GRAV) else set()
for a in A['artistas'].values(): a['obras'] = [o for o in a['obras'] if o['q'] not in antes]
ja = {o['q'] for a in A['artistas'].values() for o in a['obras']}
dup = [q for q in obras if q in ja]; assert not dup, dup
json.dump(sorted(obras), open(GRAV, 'w'), indent=0)

QART = {n: v['q'] for n, v in C['artistas'].items()}
QART.update({'Frida Kahlo': A['artistas']['Frida Kahlo']['q']})
for id_, (art, w, *_ ) in obras.items():
    a = A['artistas'].setdefault(art, {'q': QART[art]} if art in QART else {})
    a.setdefault('obras', []).append(w)
# comentário junguiano também nas obras do mesmo pedido que já estavam no acervo
for a in A['artistas'].values():
    for o in a['obras']:
        if o['q'] in JUNG and o['q'] not in obras and not o.get('jung'): o['jung'] = JUNG[o['q']]
# "As duas Fridas" (lote 8) estava com a imagem de outro quadro (Formas Circulares, de Delaunay)
for o in A['artistas']['Frida Kahlo']['obras']:
    if o['q'] == 'Q3232010':
        o.pop('f', None); o.pop('h', None)
        o['img'] = 'https://upload.wikimedia.org/wikipedia/en/f/f9/The_Two_Fridas.jpg'; o['imgm'] = o['img']
json.dump(A, open(J('src', 'acervo-ampliado.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# miniaturas e cores
CORES = ld(J('src', 'miniaturas', 'cores.json'))
def grava(id_, im):
    im = im.convert('RGB'); bg, pal = cores(im); CORES[id_] = [bg, pal]
    im.thumbnail((220, 330)); im.save(J('src', 'miniaturas', id_ + '.webp'), 'WEBP', quality=72, method=6)
for id_, (art, w, mini, *_ ) in obras.items():
    if mini == 'PDF':
        im = Image.open(J(L16, 'Q3622793-met.jpg')).convert('RGB').crop((8, 6, 439, 593))
        im.save(J('src', 'obras-hd', id_ + '.jpg'), quality=90)
    else:
        im = Image.open(mini).convert('RGB')
        if id_ == 'Q3796269': im = im.crop((0, 0, im.width, 270))   # tira a faixa branca da legenda
    grava(id_, im)
grava('Q3232010', Image.open(J(NV, 'miniaturas', 'Q3232010.webp')))
json.dump(CORES, open(J('src', 'miniaturas', 'cores.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
SEM = J('src', 'miniaturas', 'sem-imagem.json'); sem = ld(SEM)
if any(q in sem for q in list(obras) + ['Q3232010']):
    json.dump([q for q in sem if q not in obras and q != 'Q3232010'], open(SEM, 'w', encoding='utf-8'), ensure_ascii=False)

# classes da árvore mestre
T = ld(J('src', 'taxonomia.json'))
for id_, (art, w, mini, ramo, desc) in obras.items(): T['obras'][id_] = [[ramo, desc]]
json.dump(T, open(J('src', 'taxonomia.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# descrições (campos do Wikidata e resumo da Wikipédia)
D = ld(J('src', 'descricoes-obras.json'))
for id_, (art, w, *_ ) in obras.items():
    x = {k: w[k] for k in ('r', 'g', 'd') if w.get(k)}
    if w.get('resumo_wiki') or w.get('resumo_wiki_en'): x['w'] = w.get('resumo_wiki') or w.get('resumo_wiki_en'); x['wu'] = w['fonte_wiki']
    if x: D[id_] = x
json.dump(D, open(J('src', 'descricoes-obras.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# Índice: trechos que tratam da obra (nunca tira ligação que já existe)
TL = ld(J('src', 'trechos-livros.json')); ids = {t['id'] for t in TL['trechos']}
lig = 0
for q, ts in INDICE.items():
    assert q in obras or q in ja, q
    v = TL['indice'].setdefault(q, {'v': [], 't': []})
    for t in ts:
        assert t in ids, t
        if t not in v['t']: v['t'].append(t); lig += 1
json.dump(TL, open(J('src', 'trechos-livros.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

import collections
print('lote surrealismo (este script):', len(obras), 'obras;', collections.Counter(a for a, *_ in obras.values()).most_common())
print('com comentário junguiano:', sum(1 for _, w, *_ in obras.values() if w.get('jung')), '· ligações novas no Índice:', lig)
