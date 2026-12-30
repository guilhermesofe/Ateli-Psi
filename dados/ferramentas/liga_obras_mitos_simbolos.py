"""Liga cada mito e cada símbolo às obras do acervo que de fato o retratam (regra do Arthur, 15/12).
Fontes aceitas: o que o Wikidata diz que a obra retrata (campo "r"), a descrição pela imagem ou do museu (campo "desc";
a parte "Segundo o Wikidata, retrata" repete o "r") e, só para mitos, os resumos da Wikipédia e a descrição original
do museu, conferidos um a um (lista CONFERIDOS_WIKI). O título da obra nunca entra.
Saída: src/mitos-obras.json e src/simbolos-obras.json ({id: [q, ...]}) e dados/mitos-simbolos/relatorio.json.
Uso: python3 -I dados/ferramentas/liga_obras_mitos_simbolos.py"""
import json, re, os, unicodedata, collections
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
def n(s):
    s = unicodedata.normalize('NFKD', s or '').encode('ascii', 'ignore').decode().lower()
    return ' ' + re.sub(r'[^a-z0-9]+', ' ', s).strip() + ' '

# r = rótulos do Wikidata (comparados inteiros, sem acento); d = padrões na descrição (texto sem acento)
SIMB = {
 'serpente': dict(r=['serpente', 'cobra', 'mordedura de serpente'], d=r' (serpentes?|cobras?|viboras?) '),
 'espelho': dict(r=['espelho'], d=r' espelhos? '),
 'mascara': dict(r=['mascara'], d=r' mascaras? '),
 'lua': dict(r=['lua', 'lua crescente', 'luar'], d=r' (luas?|meia lua|lua crescente|luar) '),
 'sol': dict(r=['sol', 'por do sol', 'nascer do sol', 'relogio de sol'], d=r'(?<! guarda) sol (?!nascente )|por do sol|nascer do sol'),
 'agua': dict(r=['agua', 'corpo de agua', 'curso de agua', 'lago', 'rio', 'cascata', 'queda de agua', 'riacho', 'lagoa'], d=r' (agua|aguas|lagos?|lagoas?|rios?|cascatas?|riachos?|queda d agua|canal|canais|chafariz|chafarizes) (?!de janeiro)'),
 'mar': dict(r=['mar', 'oceano', 'praia', 'litoral', 'costa', 'mar mediterraneo', 'mar do norte', 'onda'], d=r' (mar|mares|oceano|praia|praias|litoral|beira mar|ondas do mar|baia|baias|enseadas?|golfo) '),
 'poco': dict(r=['poco'], d=r' pocos? '),
 'caverna': dict(r=['caverna', 'gruta'], d=r' (cavernas?|grutas?) '),
 'labirinto': dict(r=['labirinto'], d=r' labirintos? '),
 'escada': dict(r=['escada', 'escadaria', 'escadas'], d=r' (escadas?|escadarias?) '),
 'ponte': dict(r=['ponte'], d=r' pontes? '),
 'chave': dict(r=['chave', 'chaves do ceu'], d=r' chaves? '),
 'porta': dict(r=['porta', 'portao', 'porta da cidade'], d=r' (portas?|portao|portoes) (?!joia|estandarte|voz)'),
 'arvore': dict(r=['arvore', 'latifoliada', 'palmeira', 'cipreste', 'oliveira'], d=r' (arvores?|palmeiras?|pinheiros?|ciprestes?|oliveiras?|salgueiros?|macieiras?|laranjeiras?|figueiras?|betulas?|choupos?) ', x=r' (coroad[ao]s? de (louros? e )?oliveira|coroa de oliveira|ramos? de oliveira|madeira de choupo|flor(es)? de laranjeira|folhas? de palmeira) '),
 'raiz': dict(r=['raiz'], d=r' (raiz|raizes) '),
 'ovo': dict(r=['ovo', 'ovo como alimento', 'ovo de galinha'], d=r' ovos? '),
 'mandala': dict(r=['mandala'], d=r' mandalas? ', g='mandala'),
 'ouroboros': dict(r=['ouroboros'], d=r' ouroboros |serpente mordendo a propria cauda'),
 'fenix': dict(r=['fenix'], d=r' fenix '),
 'lanterna': dict(r=['lanterna'], d=r' (lanternas?|lampiao|lampioes|lamparinas?) '),
 'vela': dict(r=[], d=r' (vela acesa|velas acesas|uma vela|castical|casticais|candelabros?) '),
 'rosa': dict(r=['rosa'], d=r' (uma rosa|rosas|roseiras?|botoes de rosa|ramo de rosas) '),
 'roma': dict(r=[], rraw='romã', d=r' $^ ', draw=r'\bromãs?\b'),   # sem acento, "roma" seria a cidade
 'concha': dict(r=['concha'], d=r' conchas? '),
 'barco': dict(r=['barco', 'barco a vela', 'navio', 'veleiro', 'barca', 'gondola', 'canoa', 'embarcacao', 'bote', 'navio a vela'], d=r' (barcos?|barcas?|navios?|veleiros?|gondolas?|canoas?|embarcac(ao|oes)|botes?|caravelas?|naus?|jangadas?|galeras?|galeoes|galeao|fragatas?|lanchas?) '),
 'ilha': dict(r=['ilha'], d=r' ilhas? '),
 'torre': dict(r=['torre', 'torre sineira', 'torre de babel'], d=r' (torres?|campanarios?|minaretes?) '),
 'jardim': dict(r=['jardim'], d=r' (jardim|jardins) '),
 'floresta': dict(r=['floresta', 'bosque'], d=r' (florestas?|bosques?) '),
 'lobo': dict(r=['lobo', 'loba'], d=r' (lobos?|lobas?) '),
 'cavalo': dict(r=['cavalo', 'egua'], d=r' (cavalos?|eguas?) '),
 'bode': dict(r=['bode', 'cabra'], d=r' (bodes?|cabras?) '),
 'passaro': dict(r=['passaro', 'ave', 'pomba', 'corvo', 'coruja', 'cisne', 'galo', 'papagaio', 'pavao', 'aguia', 'gaivota', 'andorinha', 'garca', 'falcao', 'pato', 'ganso', 'galinha', 'peru', 'abutre', 'cegonha', 'pombo'], d=r' (passaros?|aves|uma ave|pombas?|corvos?|corujas?|cisnes?|galos?|papagaios?|pavoes|pavao|aguias?|gaivotas?|andorinhas?|garcas?|falcoes|falcao|pombos?|galinhas?|patos?|gansos?|perus?|pardais|pardal|cegonhas?|flamingos?|pelicanos?|periquitos?|faisoes|faisao|abutres?|gralhas?|melros?) ', x=r' perus? de brinquedo '),
 'asas': dict(r=['asa'], d=r' (asas?|alados?|aladas?) ', x=r' nas asas '),   # "nas asas" = painéis laterais de retábulo
 'borboleta': dict(r=['borboleta'], d=r'(?<! gravata) borboletas? '),
 'cranio': dict(r=['cranio', 'cranio humano', 'caveira', 'esqueleto'], d=r' (cranios?|caveiras?|esqueletos?) '),
 'ampulheta': dict(r=['ampulheta'], d=r' ampulhetas? '),
 'relogio': dict(r=['relogio', 'relogio de pendulo', 'relogio de sol'], d=r' relogios? '),
 'ruina': dict(r=['ruina', 'ruinas'], d=r' ruinas? '),
 'fio': dict(r=[], d=r' (fio vermelho|novelo) '),
 'veu': dict(r=['veu'], d=r' veus? '),
 'sombra': dict(r=['sombra'], d=r' sombra projetada '),
 'crianca': dict(r=['menino jesus', 'madona e o menino', 'nascimento de jesus', 'virgem amamentando'], d=r' menino jesus '),
 'velho': dict(r=['filosofo', 'o filosofo', 'profeta', 'eremita', 'sabio'], d=r' (velho sabio|eremitas?) '),
 'heroi': dict(r=['heroi', 'heracles', 'hercules', 'perseu', 'teseu', 'odisseu', 'aquiles', 'jasao'], d=r' $^ '),
 'esfinge': dict(r=['esfinge'], d=r' esfinges? '),
 'coroa': dict(r=['coroa', 'coroa de espinhos', 'coroa de louros', 'tiara', 'diadema'], d=r' (coroas?|coroado|coroada|coroados|coroadas|diademas?|tiaras?) '),
 'balanca': dict(r=['balanca'], d=r' balancas? '),
 'olho': dict(r=['olho', 'olho humano'], d=r' (um olho|grande olho) '),
 'raio': dict(r=['raio', 'trovoada', 'relampago'], d=r' (relampagos?|raios? de tempestade) '),
 'estrela': dict(r=['estrela'], d=r' estrelas? '),
 'fogo': dict(r=['fogo', 'chama', 'fogueira', 'incendio'], d=r' (fogo|chamas?|fogueiras?|incendios?) '),
 'pedra': dict(r=['pedra', 'pedras', 'rocha'], d=r' (rochas?|rochedos?|penhascos?) '),
 'prisma': dict(r=['prisma', 'arco iris'], d=r' (prismas?|arco iris) '),
 'gaiola': dict(r=['gaiola'], d=r' gaiolas? '),
 'espada': dict(r=['espada'], d=r' (espadas?|sabres?) '),
 'tempestade': dict(r=['tempestade', 'trovoada'], d=r' (tempestades?|temporal|tormentas?) '),
 'saturno': dict(r=['saturno', 'cronos'], d=r' $^ '),
 'narciso': dict(r=['narcissus'], d=r' narcisos '),
 'peixe': dict(r=['peixe', 'carassius auratus', 'carpa'], d=r' (peixes?|carpas?) '),
 'janela': dict(r=['janela'], d=r' janelas? '),
 'xadrez': dict(r=['xadrez', 'damas', 'tabuleiro de damas', 'tabuleiro de xadrez'], d=r' (jogam xadrez|jogo de xadrez|partida de xadrez|tabuleiros?|jogam damas) '),
 'montanha': dict(r=['montanha', 'monte', 'vulcao', 'cordilheira'], d=r' (montanhas?|vulc(ao|oes)|cordilheiras?) '),
 'caminho': dict(r=['caminho', 'estrada', 'trilho'], d=r' (caminhos?|estradas?|trilhas?|veredas?) '),
 'ninho': dict(r=['ninho'], d=r' ninhos? '),
 'cadeira': dict(r=[], d=r' cadeiras? vazias? '),
 'pena': dict(r=['pena', 'pena de escrever'], d=r' (uma pena|penas de escrever|pena de escrever) '),
 'musa': dict(r=['musa', 'musas', 'caliope', 'clio', 'erato', 'euterpe', 'melpomene', 'polimnia', 'terpsicore', 'talia', 'urania'], d=r' musas? '),
 # símbolos novos (16/12, pedido do Arthur): trechos pelo verbete nos dicionários; obras pela imagem e pelo Wikidata
 'ceu': dict(r=['ceu'], d=r' (ceu|ceus) '),
 'nuvem': dict(r=['nuvem'], d=r' nuvens? '),
 'noite': dict(r=['noite'], d=r' (noite|noturn[ao]s?) '),
 'casa': dict(r=['casa'], d=r' casas? '),
 'cidade': dict(r=['cidade'], d=r' cidades? '),
 'flor': dict(r=['flor', 'flores', 'buque', 'ramo de noiva'], d=r' (flor|flores|floridos?|floridas?|buques?|ramalhetes?) ', x=r' (flor(es)? de lis|estampad[ao]s? de flores|de flores estampad[ao]s?|tecido de flores) '),
 'maca': dict(r=['maca'], d=r' $^ ', draw=r'\bmaçãs?\b'),
 'pao': dict(r=['pao'], d=r' (pao|paes) '),
 'vinho': dict(r=['vinho', 'uva', 'videira'], d=r' (vinho|vinhos|uvas?|videiras?|parreiras?) '),
 'livro': dict(r=['livro'], d=r' livros? '),
 'cruz': dict(x=r' (pas|bracos) em cruz ', r=['cruz', 'crucifixo', 'crucificacao de jesus', 'crucificacao'], d=r' (cruz|cruzes|crucifixos?|crucificado|crucificacao) '),
 'anjo': dict(r=['anjo', 'arcanjo', 'querubim'], d=r' (anjos?|arcanjos?|querubins?) '),
 'cao': dict(r=['cao', 'cachorro'], d=r' (cao|caes|cachorros?|cadelas?|cachorrinhos?) '),
 'gato': dict(r=['gato'], d=r' (gatos?|gatas?|gatinhos?) '),
 'leao': dict(r=['leao', 'leoa'], d=r' (leao|leoes|leoas?) ', x=r' leao [ivxl]+ '),
 'musica': dict(r=['instrumento musical', 'guitarra', 'violino', 'piano', 'alaude', 'harpa', 'flauta', 'bandolim', 'violoncelo', 'lira'], d=r' (violinos?|violoncelos?|guitarras?|violoes|violao|alaudes?|pianos?|harpas?|flautas?|bandolins?|liras?|tambores?|trompetes?|instrumentos? musica(l|is)) '),
 'danca': dict(r=['danca', 'bailarino', 'danca folclorica'], d=r' (danca|dancas|dancam|dancando|danca[mn]? |dancarin[ao]s?|bailarin[ao]s?) '),
 'nudez': dict(r=['nudez', 'mulher nua', 'nu artistico', 'topless'], d=r' (nua|nuas|nu|nus|despid[ao]s?|desnud[ao]s?|seminu[as]*) '),
 'coluna': dict(r=['coluna'], d=r' colunas? '),
 'mae': dict(r=['mae', 'virgem amamentando', 'madona e o menino'], d=r' (no colo|ao colo|amamenta\w*) ', x=r' (livro|gato|cachorro|cao|instrumento|alaude|violino|bandolim|guitarra|maos?|leque|flores|cesto) (no|ao) colo '),
 'banho': dict(r=['banho'], d=r' (banho|banhos|banhistas?|banhando|banha se|banham se|se banha|se banham|banheiras?) '),
 'beijo': dict(r=['beijo'], d=r' (beijo|beijos|beijam|beija|beijando) '),
 'neve': dict(r=['neve'], d=r' (neve|nevad[ao]s?|nevasca) '),
 'templo': dict(r=['templo', 'igreja'], d=r' (templos?|igrejas?|catedral|catedrais|santuarios?|mesquitas?|pagodes?) '),
 'coracao': dict(r=['coracao'], d=r' (coracao|coracoes) '),
 'circulo': dict(r=['circunferencia', 'circulo'], d=r' (circulos?|circunferencias?) '),
 'quadrado': dict(r=['quadrado'], d=r' quadrados? '),
 'espiral': dict(r=['espiral'], d=r' (espiral|espirais) '),
 'lirio': dict(r=['lirio'], d=r' lirios? '),
 'trigo': dict(r=['trigo', 'campo de trigo'], d=r' (trigo|trigal|trigais|espigas?|feixes? de trigo) '),
 'boi': dict(r=['vaca', 'boi', 'touro', 'gado'], d=r' (bois|boi|vacas?|touros?|bezerros?|novilhos?|gado) '),
}
# Mitos: nomes dos personagens no "r" do Wikidata; nas outras fontes, só o que foi conferido (CONFERIDOS_WIKI).
MIT = {
 'demeter': ['demeter', 'ceres'], 'persefone': ['persefone', 'proserpina'], 'sisifo': ['sisifo'], 'saturno': ['saturno', 'cronos'],
 'psique': ['psique'], 'narciso': ['narciso'], 'eco': ['eco ninfa', 'eco'], 'orfeu': ['orfeu'], 'teseu': ['teseu'],
 'minotauro': ['minotauro'], 'icaro': ['icaro'], 'medusa': ['medusa', 'gorgona'], 'perseu': ['perseu'], 'fenix': ['fenix'],
 'dante': ['dante alighieri'], 'ulisses': ['ulisses', 'odisseu'], 'ariadne': ['ariadne'], 'parsifal': ['parsifal', 'percival'],
 'heroi': ['heroi', 'heracles', 'hercules', 'perseu', 'teseu', 'odisseu'], 'hermes': ['hermes', 'mercurio'], 'hera': ['hera', 'juno'],
 'afrodite': ['afrodite', 'venus', 'venus verticordia'], 'atena': ['atena', 'minerva', 'palas atena'], 'hestia': ['hestia', 'vesta'],
 'nekyia': ['inferno', 'submundo', 'descida de cristo ao limbo'], 'graal': ['graal', 'santo graal'],
 'musas': ['musa', 'musas', 'caliope', 'clio', 'erato', 'euterpe', 'melpomene', 'polimnia', 'terpsicore', 'talia', 'urania'],
 'apolo-dioniso': ['apolo', 'dioniso', 'baco'], 'quiron': ['quiron'], 'cain-abel': ['caim', 'abel'], 'midas': ['midas'],
 'atlas': ['atlas'], 'androgino': ['androgino', 'hermafrodito'], 'prodigo': ['filho prodigo', 'parabola do filho prodigo'],
 'babel': ['torre de babel'], 'hermitao': ['eremita'], 'grande-mae': ['grande mae', 'cibele', 'magna mater'],
}
# Rótulos que no Wikidata têm outro sentido nesta obra (conferido na imagem e na ficha):
EXCLUI = {('afrodite', 'Q1171740'): 'Vénus é o planeta', ('fenix', 'Q16020875'): 'Fénix é o preceptor de Aquiles',
          ('xadrez', 'Q22115191'): 'é o padrão quadriculado, não o jogo',
          ('arvore', 'Q59925135'): 'Oliveira é o sobrenome do retratado', ('mar', 'Q28537062'): 'a descrição diz "lago ou baía"',
          ('cranio', 'Q19883040'): '"como esqueletos" é comparação',
          # retiradas com o OK do Arthur em 27/12, depois de conferir a imagem
          ('mar', 'Q311243'): 'é névoa, não mar',
          ('mar', 'Q493792'): 'retrato de Doria como Netuno, sem mar',
          ('mar', 'Q131631447'): '"como o fundo do mar" é comparação',
          ('mar', 'Q142246420'): '"levada pelo mar" é comparação',
          ('mae', 'Q6163639'): 'é um bordado no colo',
          ('escada', 'Q21713169'): '"como escadas" é comparação',
          ('escada', 'Q110683463'): '"como uma escada" é comparação',
          ('espelho', 'Q117213448'): '"como um espelho" é comparação',
          ('asas', 'Q3210559'): '"uma espécie de asa" é comparação',
          ('asas', 'Q5095736'): '"como asas" é comparação',
          ('peixe', 'Q20816856'): 'é comparação',
          ('ceu', 'Q1747569'): '"rainha do céu" é título',
          ('arvore', 'Q28563693'): '"como árvores" é comparação',
          ('flor', 'xcarrington1953filhaminotauro'): '"como uma flor" é comparação',
          # tiradas em 30/12: revisão pedida pelo Arthur, conferidas na imagem
          ('templo', 'Q567833'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q2182509'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q3937378'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q328079'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q549953'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q2344437'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q2653851'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q2667782'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q94802'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q2714617'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'Q2270938'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('templo', 'eu1608SMVK_VKM_objekt_7547'): 'a descrição diz onde a obra fica, fez-se ou foi usada, ou faz comparação',
          ('escada', 'Q15694929'): 'é o lugar da obra',
          ('casa', 'Q2426058'): 'casa do inventário de 1498',
          ('ilha', 'Q3888853'): 'Ilha de França é região',
          ('agua', 'Q1163663'): 'é a técnica: água-forte',
          ('floresta', 'Q19882762'): 'é comparação',
          ('cruz', 'Q3235867'): 'é comparação',
          ('torre', 'Q28563693'): 'é comparação',
          ('concha', 'Q116167893'): 'é comparação'}
# Mitos: o rótulo do Wikidata tem de vir com maiúscula (nome próprio); "hera" minúsculo é a planta.
MIT_MINUSC = {'heroi'}
MIT_SIMB_MANDALA = 'self-mandala'   # liga às mesmas obras do símbolo mandala
# Eros e Psique: obras em que o Wikidata dá Psiquê e também Eros ou Cupido.
CONF = os.path.join(R, 'dados', 'mitos-simbolos', 'conferidos-wikipedia.json')
CONFERIDOS_WIKI = json.load(open(CONF, encoding='utf-8')) if os.path.exists(CONF) else {}

A = json.load(open(os.path.join(R, 'src', 'acervo-ampliado.json'), encoding='utf-8'))
obras = [o for a in A['artistas'].values() for o in a['obras']]
simb, mit = collections.defaultdict(list), collections.defaultdict(list)
ORIG = {}   # (tipo, id, q) -> origem da ligação
orig = collections.Counter()
for o in obras:
    q = o['q']; rot = [x.strip() for x in (o.get('r') or '').split(',') if x.strip()]
    rr = {n(x).strip() for x in rot}; rrcap = {n(x).strip() for x in rot if x[0].isupper()}
    dd = n(o.get('desc')); draw = (o.get('desc') or '').lower()
    for s, sp in SIMB.items():
        if (s, q) in EXCLUI: continue
        via = None
        d2 = re.sub(sp['x'], ' ', dd) if sp.get('x') else dd
        if rr & set(sp['r']) or (sp.get('rraw') and sp['rraw'] in [x.lower() for x in rot]): via = 'Wikidata'
        elif re.search(sp['d'], d2) or (sp.get('draw') and re.search(sp['draw'], draw)): via = 'imagem'
        elif sp.get('g') and n(o.get('g')).strip() == sp['g']: via = 'museu'
        if via: simb[s].append(q); orig[via] += 1; ORIG[('Símbolo', s, q)] = {'Wikidata': 'Wikidata (retrata)', 'imagem': 'Descrição pela imagem', 'museu': 'Ficha do museu'}[via]
    for m, nomes in MIT.items():
        if (m, q) in EXCLUI: continue
        if (rr if m in MIT_MINUSC else rrcap) & set(nomes): mit[m].append(q); ORIG[('Mito', m, q)] = 'Wikidata (retrata)'
    if 'psique' in rrcap and rrcap & {'eros', 'cupido'}: mit['eros-psique'].append(q); ORIG[('Mito', 'eros-psique', q)] = 'Wikidata (retrata)'
for m, qs in CONFERIDOS_WIKI.items():
    if m.startswith('_'): continue
    for q in qs:
        if q not in mit[m]: mit[m].append(q); ORIG[('Mito', m, q)] = 'Wikipédia ou museu, conferido com a imagem'
for s_, qs in CONFERIDOS_WIKI.get('_simbolos', {}).items():   # só o título indicava; a imagem confirmou
    if s_.startswith('_'): continue
    for q in qs:
        if q not in simb[s_]: simb[s_].append(q); orig['imagem conferida'] += 1; ORIG[('Símbolo', s_, q)] = 'Imagem conferida'
mit[MIT_SIMB_MANDALA] = list(simb['mandala'])
for q in simb['mandala']: ORIG[('Mito', MIT_SIMB_MANDALA, q)] = ORIG[('Símbolo', 'mandala', q)]
for s_, m_ in (('fenix', 'fenix'), ('musa', 'musas')):   # a mesma conferência vale para o símbolo
    for q in CONFERIDOS_WIKI.get(m_, []):
        if q not in simb[s_]: simb[s_].append(q); orig['Wikipédia/museu conferidos'] += 1; ORIG[('Símbolo', s_, q)] = 'Wikipédia ou museu, conferido com a imagem'
B = json.load(open(os.path.join(R, 'src', 'banco.json'), encoding='utf-8'))
ids_m = [m['id'] for m in B['mit']]
json.dump({m: mit.get(m, []) for m in ids_m}, open(os.path.join(R, 'src', 'mitos-obras.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump({s: simb.get(s, []) for s in SIMB}, open(os.path.join(R, 'src', 'simbolos-obras.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
rel = {'mitos': {m: len(mit.get(m, [])) for m in ids_m}, 'simbolos': {s: len(simb.get(s, [])) for s in SIMB}, 'origem_simbolos': orig}
json.dump(rel, open(os.path.join(R, 'dados', 'mitos-simbolos', 'relatorio.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(rel, ensure_ascii=False))

# Planilha do Índice Cruzado (todos os livros do app): obra -> mito/símbolo -> trechos ligados a ele, por livro.
import csv
TL = json.load(open(os.path.join(R, 'src', 'trechos-livros.json'), encoding='utf-8')); LIV = TL['livros']
TR = {'Mito': json.load(open(os.path.join(R, 'src', 'mitos-trechos.json'), encoding='utf-8')),
      'Símbolo': json.load(open(os.path.join(R, 'src', 'simbolos-trechos.json'), encoding='utf-8'))}
NOME = {'Mito': {m['id']: m['t'] for m in B['mit']}, 'Símbolo': {}}
txt = open(os.path.join(R, 'src', 'data.js'), encoding='utf-8').read()
for k, nm in re.findall(r"^\s*\['([a-z]+)', '([^']+)',", txt[txt.index('window.SIMBOLOS'):], re.M): NOME['Símbolo'].setdefault(k, nm)
art = {o['q']: (a, o) for a, v in A['artistas'].items() for o in v['obras']}
with open(os.path.join(R, 'dados', 'planilhas', 'indice-cruzado-mitos-simbolos.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(['Q', 'Obra', 'Artista', 'Tipo', 'Mito ou símbolo', 'Origem da ligação', 'Trechos ligados', 'Trechos por livro'])
    for (tipo, k, q), og in sorted(ORIG.items(), key=lambda x: (x[0][0], x[0][1], x[0][2])):
        a, o = art[q]; ids = TR[tipo].get(k, []); c = collections.Counter(i.split(':')[0] for i in ids)
        w.writerow([q, o.get('t', ''), a, tipo, NOME[tipo].get(k, k), og, len(ids), '; '.join(f"{LIV.get(l, l)}: {n}" for l, n in c.most_common())])
