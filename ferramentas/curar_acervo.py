#!/usr/bin/env python3
"""Curadoria do acervo ampliado (src/acervo-ampliado.json):
- remove obras sem título, títulos que são só códigos e duplicatas do mesmo artista;
- marca estudos e esboços;
- traduz para o português os títulos que só existem em inglês, por um glossário
  de fórmulas comuns da história da arte (o título original fica guardado em "en").
Uso: python3 ferramentas/curar_acervo.py
"""
import json, re

P = 'src/acervo-ampliado.json'

# fórmulas inteiras (aplicadas primeiro, sem diferenciar maiúsculas)
FRASES = [
    (r'^self[- ]portrait\b', 'Autorretrato'), (r'^portrait of (an? )?', 'Retrato de '), (r'^portrait\b', 'Retrato'),
    (r'^still life\b', 'Natureza-morta'), (r'^landscape\b', 'Paisagem'), (r'^seascape\b', 'Marinha'), (r'^view of\b', 'Vista de'),
    (r'^study for\b', 'Estudo para'), (r'^study of\b', 'Estudo de'), (r'^sketch for\b', 'Esboço para'), (r'^head of\b', 'Cabeça de'),
    (r'^bust of\b', 'Busto de'), (r'^allegory of\b', 'Alegoria de'), (r'^the triumph of\b', 'O triunfo de'), (r'^triumph of\b', 'Triunfo de'),
    (r'virgin and child', 'Virgem e o Menino'), (r'madonna and child', 'Madona e o Menino'), (r'holy family', 'Sagrada Família'),
    (r'the annunciation', 'A Anunciação'), (r'annunciation', 'Anunciação'), (r'the crucifixion', 'A Crucificação'), (r'crucifixion', 'Crucificação'),
    (r'the deposition', 'A Deposição'), (r'deposition', 'Deposição'), (r'the entombment', 'O Sepultamento'), (r'entombment', 'Sepultamento'),
    (r'the lamentation', 'A Lamentação'), (r'lamentation', 'Lamentação'), (r'the resurrection', 'A Ressurreição'), (r'resurrection', 'Ressurreição'),
    (r'the adoration of the magi', 'A Adoração dos Magos'), (r'adoration of the magi', 'Adoração dos Magos'), (r'adoration of the shepherds', 'Adoração dos Pastores'),
    (r'the nativity', 'A Natividade'), (r'nativity', 'Natividade'), (r'the last supper', 'A Última Ceia'), (r'last judgment', 'Juízo Final'),
    (r'the assumption of the virgin', 'A Assunção da Virgem'), (r'assumption of the virgin', 'Assunção da Virgem'), (r'coronation of the virgin', 'Coroação da Virgem'),
    (r'the flight into egypt', 'A Fuga para o Egito'), (r'flight into egypt', 'Fuga para o Egito'), (r'rest on the flight into egypt', 'Descanso na fuga para o Egito'),
    (r'the baptism of christ', 'O Batismo de Cristo'), (r'baptism of christ', 'Batismo de Cristo'), (r'christ on the cross', 'Cristo na cruz'),
    (r'ecce homo', 'Ecce Homo'), (r'pietà|pieta', 'Pietà'), (r'the temptation of saint anthony', 'A Tentação de Santo Antão'),
    (r'saint john the baptist', 'São João Batista'), (r'john the baptist', 'João Batista'), (r'saint jerome', 'São Jerônimo'), (r'saint francis', 'São Francisco'),
    (r'saint george', 'São Jorge'), (r'saint sebastian', 'São Sebastião'), (r'saint peter', 'São Pedro'), (r'saint paul', 'São Paulo'),
    (r'saint matthew', 'São Mateus'), (r'saint mark', 'São Marcos'), (r'saint luke', 'São Lucas'), (r'saint john the evangelist', 'São João Evangelista'),
    (r'saint catherine', 'Santa Catarina'), (r'saint mary magdalene|mary magdalene', 'Maria Madalena'), (r'saint anne', 'Santa Ana'), (r'saint elizabeth', 'Santa Isabel'),
    (r'saint michael', 'São Miguel'), (r'saint augustine', 'Santo Agostinho'), (r'saint anthony', 'Santo Antônio'), (r'saint thomas', 'São Tomé'),
    (r'the dragon', 'o dragão'), (r'the garden of eden', 'O Jardim do Éden'), (r'adam and eve', 'Adão e Eva'), (r'the fall of man', 'A Queda do Homem'),
    (r'judith and holofernes', 'Judite e Holofernes'), (r'judith', 'Judite'), (r'david and goliath', 'Davi e Golias'), (r'david', 'Davi'),
    (r'the tower of babel', 'A Torre de Babel'), (r'venus and mars', 'Vênus e Marte'), (r'venus and adonis', 'Vênus e Adônis'), (r'venus', 'Vênus'),
    (r'cupid and psyche', 'Cupido e Psiquê'), (r'cupid', 'Cupido'), (r'diana and actaeon', 'Diana e Actéon'), (r'bacchus', 'Baco'), (r'narcissus', 'Narciso'),
    (r'orpheus and eurydice', 'Orfeu e Eurídice'), (r'orpheus', 'Orfeu'), (r'prometheus', 'Prometeu'), (r'medusa', 'Medusa'), (r'hercules', 'Hércules'),
    (r'jupiter', 'Júpiter'), (r'apollo', 'Apolo'), (r'minerva', 'Minerva'), (r'mercury', 'Mercúrio'), (r'saturn', 'Saturno'), (r'perseus', 'Perseu'),
    (r'andromeda', 'Andrômeda'), (r'ophelia', 'Ofélia'), (r'the lady of shalott', 'A Dama de Shalott'), (r'water lilies', 'Ninfeias'), (r'haystacks?', 'Medas de feno'),
    (r'sunflowers', 'Girassóis'), (r'the starry night', 'A Noite Estrelada'), (r'wheat ?field', 'Campo de trigo'), (r'olive trees', 'Oliveiras'), (r'cypresses', 'Ciprestes'),
]
# palavras soltas, depois das fórmulas
PALAVRAS = {
    'and': 'e', 'with': 'com', 'of': 'de', 'the': 'o', 'in': 'em', 'at': 'em', 'on': 'sobre', 'by': 'junto a', 'a': 'um', 'an': 'um', 'from': 'de', 'to': 'para',
    'woman': 'mulher', 'women': 'mulheres', 'man': 'homem', 'men': 'homens', 'young': 'jovem', 'old': 'velho', 'girl': 'menina', 'boy': 'menino', 'child': 'criança',
    'children': 'crianças', 'mother': 'mãe', 'father': 'pai', 'family': 'família', 'lady': 'dama', 'gentleman': 'cavalheiro', 'king': 'rei', 'queen': 'rainha',
    'prince': 'príncipe', 'princess': 'princesa', 'saint': 'São', 'saints': 'santos', 'angel': 'anjo', 'angels': 'anjos', 'christ': 'Cristo', 'virgin': 'Virgem',
    'madonna': 'Madona', 'god': 'Deus', 'apostle': 'apóstolo', 'apostles': 'apóstolos', 'martyrdom': 'martírio', 'conversion': 'conversão', 'calling': 'vocação',
    'landscape': 'paisagem', 'river': 'rio', 'sea': 'mar', 'lake': 'lago', 'mountain': 'montanha', 'mountains': 'montanhas', 'forest': 'floresta', 'wood': 'bosque',
    'tree': 'árvore', 'trees': 'árvores', 'garden': 'jardim', 'field': 'campo', 'fields': 'campos', 'bridge': 'ponte', 'church': 'igreja', 'house': 'casa',
    'houses': 'casas', 'street': 'rua', 'city': 'cidade', 'village': 'aldeia', 'harbour': 'porto', 'harbor': 'porto', 'port': 'porto', 'castle': 'castelo',
    'ruins': 'ruínas', 'storm': 'tempestade', 'moonlight': 'luar', 'moon': 'lua', 'sun': 'sol', 'sunset': 'pôr do sol', 'sunrise': 'nascer do sol', 'night': 'noite',
    'morning': 'manhã', 'evening': 'entardecer', 'winter': 'inverno', 'summer': 'verão', 'spring': 'primavera', 'autumn': 'outono', 'snow': 'neve', 'rain': 'chuva',
    'flowers': 'flores', 'flower': 'flor', 'roses': 'rosas', 'fruit': 'frutas', 'vase': 'vaso', 'skull': 'caveira', 'mirror': 'espelho', 'window': 'janela',
    'boat': 'barco', 'boats': 'barcos', 'ship': 'navio', 'horse': 'cavalo', 'horses': 'cavalos', 'dog': 'cão', 'cat': 'gato', 'bird': 'pássaro', 'birds': 'pássaros',
    'dancer': 'bailarina', 'dancers': 'bailarinas', 'bathers': 'banhistas', 'nude': 'nu', 'reading': 'lendo', 'sleeping': 'dormindo', 'seated': 'sentada',
    'standing': 'em pé', 'head': 'cabeça', 'hand': 'mão', 'hands': 'mãos', 'figure': 'figura', 'figures': 'figuras', 'interior': 'interior', 'kitchen': 'cozinha',
    'red': 'vermelho', 'blue': 'azul', 'green': 'verde', 'yellow': 'amarelo', 'white': 'branco', 'black': 'preto', 'golden': 'dourado', 'composition': 'composição',
    'study': 'estudo', 'sketch': 'esboço', 'portrait': 'retrato', 'self-portrait': 'autorretrato', 'view': 'vista', 'scene': 'cena', 'battle': 'batalha', 'death': 'morte',
    'life': 'vida', 'love': 'amor', 'dream': 'sonho', 'the': 'o', 'his': 'seu', 'her': 'sua', 'their': 'seu', 'wife': 'esposa', 'husband': 'marido', 'daughter': 'filha',
    'son': 'filho', 'sister': 'irmã', 'brother': 'irmão', 'friend': 'amigo', 'artist': 'artista', 'painter': 'pintor', 'shepherd': 'pastor', 'shepherds': 'pastores',
    'peasant': 'camponês', 'peasants': 'camponeses', 'cross': 'cruz', 'temple': 'templo', 'last': 'último', 'triptych': 'tríptico', 'altarpiece': 'retábulo',
    'panel': 'painel', 'left': 'esquerdo', 'right': 'direito', 'wing': 'volante', 'detail': 'detalhe', 'fragment': 'fragmento', 'lunette': 'luneta', 'wall': 'parede',
    'fall': 'queda', 'letter': 'carta', 'watch': 'ronda', 'pearl': 'pérola', 'earring': 'brinco', 'delights': 'delícias', 'earthly': 'terrenas',
    'north': 'norte', 'south': 'sul', 'east': 'leste', 'west': 'oeste', 'under': 'sob', 'before': 'diante de', 'after': 'depois de', 'near': 'perto de', 'between': 'entre',
}
FUNCAO = {k: PALAVRAS[k] for k in ('and', 'with', 'of', 'the', 'in')}
MINUSC = {'e', 'com', 'de', 'o', 'em', 'sobre', 'um', 'para', 'junto a', 'diante de', 'perto de', 'entre', 'sob', 'depois de', 'seu', 'sua'}


PT_OK = set(w.lower() for v in ['e', 'com', 'de', 'o', 'a', 'em', 'do', 'da', 'no', 'na'] + [x[1] for x in FRASES] for w in re.findall(r"[\wÀ-ú-]+", v))


def traduz(t):
    r = _traduz(t)
    orig = set(w.lower() for w in re.findall(r"[A-Za-zÀ-ú'-]+", t))
    sobra = [w for w in re.findall(r"[A-Za-zÀ-ú'-]+", r) if w.lower() in orig and w.lower() not in PT_OK]
    if not sobra:
        return r
    if re.match(r'^(Retrato|Busto|Cabeça)\b', r) and all(w[:1].isupper() and w.lower() not in PALAVRAS for w in sobra):
        return r
    return t


def _traduz(t):
    s = t
    for pad, pt in FRASES:
        s = re.sub(pad, pt, s, flags=re.I)
    out = []
    for i, w in enumerate(re.split(r'(\s+|[,;:()"])', s)):
        k = w.lower()
        if k in FUNCAO:
            v = PALAVRAS[k]
            out.append(v if (i > 0 or v in MINUSC) else v[:1].upper() + v[1:])
        else:
            out.append(w)
    s = ''.join(out)
    s = re.sub(r'\bde o\b', 'do', s); s = re.sub(r'\bem o\b', 'no', s); s = re.sub(r'\bpara o\b', 'para o', s)
    s = re.sub(r'\bo (mulher|menina|dama|rainha|princesa|Virgem|Madona|família|árvore|floresta|ponte|igreja|casa|rua|cidade|aldeia|tempestade|lua|noite|manhã|neve|chuva|flor|caveira|janela|cabeça|mão|figura|cozinha|batalha|morte|vida|cruz|paisagem|vista|cena|esposa|filha|irmã|parede|praia|montanha)\b', r'a \1', s)
    s = re.sub(r'\bdo (mulher|menina|dama|rainha|princesa|Virgem|Madona|família|árvore|floresta|ponte|igreja|casa|rua|cidade|aldeia|tempestade|lua|noite|manhã|neve|chuva|flor|cruz|paisagem|batalha|morte|vida)\b', r'da \1', s)
    s = re.sub(r'\bno (mulher|floresta|ponte|igreja|casa|rua|cidade|aldeia|tempestade|lua|noite|manhã|neve|chuva|cozinha|paisagem|montanha)\b', r'na \1', s)
    s = re.sub(r'^o ', 'O ', s); s = re.sub(r'^a ', 'A ', s)
    return s[:1].upper() + s[1:]


def main():
    d = json.load(open(P, encoding='utf-8'))
    tot = rem = trad = 0
    for nome, a in d['artistas'].items():
        vistos, nova = set(), []
        for o in a['obras']:
            tot += 1
            t = (o.get('t') or o.get('en') or '').strip()
            if not t or re.match(r'^Q\d+$', t) or re.match(r'^(untitled|sem título)$', t, re.I) and not o.get('r'):
                rem += 1; continue
            chave = re.sub(r'\W+', '', t.lower())
            if chave in vistos:
                rem += 1; continue
            vistos.add(chave)
            o['t'] = t
            if o.get('en') and t == o['en'] and re.search(r'[a-z]', t):
                pt = traduz(t)
                if pt != t:
                    o['t'] = pt; trad += 1
            if re.search(r'\b(estudo|esboço|study|sketch|cartoon)\b', o['t'] + ' ' + o.get('en', ''), re.I):
                o['est'] = 1
            nova.append(o)
        a['obras'] = nova
    json.dump(d, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{tot} obras lidas, {rem} removidas, {trad} títulos traduzidos, {tot - rem} no acervo')


if __name__ == '__main__':
    main()
