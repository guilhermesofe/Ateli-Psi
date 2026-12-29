"""Limpa o PDF de O sentido do medo (Verena Kast, Vozes, trad. Markus A. Hediger, 2023).
Entrada: texto extraído por pdftotext -layout. Saída: dados/fontes/kast-medo.txt
com ⟦s seção⟧ e ⟦p N⟧. Uso: python3 -I fonte.py entrada.txt saida.txt"""
import re, sys

SKIP = 10  # skip first 10 pages (metadata, TOC)
END_CONTENT = 212  # Agradecimentos page

SECTIONS = {
    10: 'Introdução',
    13: 'Fantasias de medo – Sua influência sobre a nossa vivência',
    14: 'Gatilhos de medo – Ameaça e risco',
    16: 'Expressão do medo – Como os medos se manifestam',
    17: 'Enfrentamento do medo – Como lidamos com o medo',
    21: 'O campo emocional do medo – E o polo oposto da esperança',
    23: 'A força impulsionadora da angústia',
    28: 'Coragem para a angústia – Consequências',
    32: 'Aspectos da angústia',
    33: 'Tensão – Possibilidades de relaxar',
    34: 'Insegurança – Encontrar novas seguranças',
    35: 'Valores ameaçados – Procurar novas certezas',
    36: 'Impotência – Desenvolvimento de competência',
    37: 'Angústia fundamental e vivências de medo reais',
    39: 'A espiral da evitação',
    44: 'Comportamento contrafóbico',
    47: 'Contenção de perigo – Desenvolvimento de angústias secundárias',
    51: 'Práticas mágicas – E seu efeito',
    52: 'Trabalhar a identidade',
    57: 'Medo e raiva – A espiral da violência',
    59: 'Controle da angústia por meio de mecanismos de enfrentamento',
    71: 'As situações de cunhagem para o desenvolvimento de angústia',
    88: 'Distúrbios de ansiedade',
    94: 'Estrutura compulsiva',
    98: 'Distúrbios de pânico',
    101: 'Gênese, expressão e desenvolvimento de um distúrbio de pânico',
    104: 'Cardiofobia – Desejos de segurança e separação',
    112: 'A estrutura do caráter fóbico',
    114: 'Medos traumáticos e o transtorno de estresse pós-traumático',
    115: 'Processamento do trauma',
    123: 'Sobre a terapia de transtornos de pânico',
    135: 'Medos relacionais',
    138: 'Medo de separação – Agressões ocultas',
    141: 'Medo de proximidade – Dinâmica e saídas',
    151: 'Medo da perda do si-mesmo',
    158: 'Agressão de separação como poder brutal',
    161: 'Agressão de separação como indiferença',
    166: 'Fontes diárias de decepção',
    171: 'Sexualidade – Entre segurança e medo',
    174: 'O medo da intensidade dos sentimentos de amor',
    178: 'O medo da perda de intensidade dos sentimentos de amor',
    184: 'Símbolos da angústia',
    192: 'Cenários que intensificam a angústia',
    195: 'Símbolos coletivos de angústia',
    200: 'Como lidar com a angústia em sonhos',
    203: 'Pesadelos',
    204: 'Contos de fadas – Guias para sair da angústia',
    206: 'Bravura diante do medo',
    208: 'O que é preciso: serenidade',
}

# Sub-sections detected mid-page
MID_SECTIONS = {
    (23, 'O chamado para o infinito'): 'O chamado para o infinito – Kierkegaard',
    (25, 'O humor da angústia'): 'O humor da angústia – Heidegger',
    (88, 'Transtornos obsessivo-compulsivos'): 'Transtornos obsessivo-compulsivos',
    (184, 'Sonhos de angústia'): 'Sonhos de angústia',
}

t = open(sys.argv[1], encoding='utf-8').read()
pages = t.split('\x0c')

out = []
for pg in range(SKIP, min(END_CONTENT, len(pages))):
    page = pages[pg]
    lines = page.split('\n')

    cleaned = []
    for line in lines:
        s = line.strip()
        if not s:
            cleaned.append('')
            continue
        if re.match(r'^\d{1,3}$', s):
            continue
        cleaned.append(s)

    # Check for section heading at page start
    if pg in SECTIONS:
        sec_title = SECTIONS[pg]
        # Remove heading lines from content
        heading_lines = sec_title.split(' – ')[0]  # match by first part
        new_cleaned = []
        skip_heading = True
        for cl in cleaned:
            if skip_heading and (not cl or cl.startswith(heading_lines[:20]) or
                                 cl in ('angústia', 'Abordagens da filosofia existencial',
                                        'esperança')):
                continue
            skip_heading = False
            new_cleaned.append(cl)
        cleaned = new_cleaned
        out.append(f'\n⟦p {pg}⟧\n⟦s {sec_title}⟧')
    else:
        out.append(f'\n⟦p {pg}⟧')

    # Check for mid-page sections
    text_lines = []
    for cl in cleaned:
        found_mid = False
        for (mp, prefix), title in MID_SECTIONS.items():
            if mp == pg and cl.startswith(prefix):
                if text_lines:
                    out.append('\n'.join(text_lines))
                    text_lines = []
                out.append(f'\n⟦s {title}⟧')
                found_mid = True
                break
        if not found_mid:
            text_lines.append(cl)

    if text_lines:
        out.append('\n'.join(text_lines))

raw = '\n'.join(out)

# Join paragraphs: line not ending with sentence ender + next line starting lowercase
lines = raw.split('\n')
joined = []
buf = ''
for line in lines:
    s = line.strip()
    if not s:
        if buf:
            joined.append(buf)
            buf = ''
        continue
    if s.startswith('⟦'):
        if buf:
            joined.append(buf)
            buf = ''
        joined.append(s)
        continue
    if buf:
        # Check if continuation
        last_char = buf.rstrip()[-1] if buf.rstrip() else ''
        if s[0].islower() or (last_char == '-' and s[0].islower()):
            if last_char == '-':
                buf = buf.rstrip()[:-1] + s  # join hyphenated
            else:
                buf = buf + ' ' + s
        elif last_char not in '.!?:;""\u2019\u201d)' and not s[0].isupper():
            buf = buf + ' ' + s
        else:
            joined.append(buf)
            buf = s
    else:
        buf = s

if buf:
    joined.append(buf)

# Fix ligature issues
text = '\n'.join(joined)
text = text.replace('ﬁ', 'fi').replace('ﬂ', 'fl')

# Fix broken fi/fl ligatures from PDF extraction
# Pattern: word fragment + space + lowercase continuation where fi/fl was lost
import unicodedata
def fix_ligatures(t):
    # Common broken-ligature patterns (space where fi or fl should be)
    # Build list of known fixes
    fixes = {}
    # Read a word list to validate? No - use known patterns from Portuguese
    # Pattern: consonant/vowel + space + lowercase = likely broken fi/fl
    # We fix known patterns explicitly
    known = [
        (' ca$', 'fica'), (' co$', 'fico'), (' cos$', 'ficos'), (' cas$', 'ficas'),
        (' car$', 'ficar'), (' cou$', 'ficou'), (' cam$', 'ficam'), (' cava$', 'ficava'),
        (' cará$', 'ficará'), (' cação$', 'ficação'), (' cações$', 'ficações'),
        (' cado$', 'ficado'), (' cados$', 'ficados'), (' cada$', 'ficada'), (' cadas$', 'ficadas'),
        (' cativa$', 'ficativa'), (' cativo$', 'ficativo'), (' cativos$', 'ficativos'),
        (' cativas$', 'ficativas'), (' ciente$', 'ficiente'), (' cientes$', 'ficientes'),
        (' ciência$', 'ficiência'),
        (' lho$', 'filho'), (' lha$', 'filha'), (' lhos$', 'filhos'), (' lhas$', 'filhas'),
        (' nal$', 'final'), (' nais$', 'finais'), (' nalmente$', 'finalmente'),
        (' nito$', 'finito'), (' nita$', 'finita'), (' nitos$', 'finitos'),
        (' ança$', 'fiança'),  # con+fiança
        (' ito$', 'flito'),  # con+flito
        (' itos$', 'flitos'),
        (' uxo$', 'fluxo'),
        (' exão$', 'flexão'), (' exões$', 'flexões'),
    ]
    # Apply broad regex-based fixes for common Portuguese broken ligatures
    # fi breaks: the 'fi' becomes a space
    t = re.sub(r'(?<=signi) (?=ca)', 'fi', t)  # significa, significado, etc.
    t = re.sub(r'(?<=identi) (?=ca)', 'fi', t)
    t = re.sub(r'(?<=especi) (?=ca)', 'fi', t)
    t = re.sub(r'(?<=justi) (?=ca)', 'fi', t)
    t = re.sub(r'(?<=modi) (?=ca)', 'fi', t)
    t = re.sub(r'(?<=clari) (?=ca)', 'fi', t)
    t = re.sub(r'(?<=coidi) (?=ca)', 'fi', t)  # codifica
    t = re.sub(r'(?<=catastró) (?=co)', 'fi', t)
    t = re.sub(r'(?<=especí) (?=co)', 'fi', t)
    t = re.sub(r'(?<=cientí) (?=co)', 'fi', t)
    t = re.sub(r'(?<=magní) (?=co)', 'fi', t)
    t = re.sub(r'(?<=pací) (?=co)', 'fi', t)
    t = re.sub(r'(?<=terri) (?=co)', 'fi', t)  # terrífico? No - terrí+fico doesn't exist
    t = re.sub(r'(?<=con) (?=ança)', 'fi', t)  # confiança
    t = re.sub(r'(?<=autocon) (?=ança)', 'fi', t)
    t = re.sub(r'(?<=con) (?=ar\b)', 'fi', t)  # confiar
    t = re.sub(r'(?<=con) (?=ável)', 'fi', t)
    t = re.sub(r'(?<=con) (?=rmação)', 'fi', t)
    t = re.sub(r'(?<=con) (?=rma)', 'fi', t)
    t = re.sub(r'(?<=con) (?=guração)', 'fi', t)
    t = re.sub(r'(?<=con) (?=gura)', 'fi', t)
    t = re.sub(r'(?<=con) (?=ito)', 'fl', t)  # conflito
    t = re.sub(r'(?<=in) (?=uência)', 'fl', t)  # influência
    t = re.sub(r'(?<=in) (?=uenciam)', 'fl', t)
    t = re.sub(r'(?<=in) (?=uenciar)', 'fl', t)
    t = re.sub(r'(?<=in) (?=uencia)', 'fl', t)
    t = re.sub(r'(?<=in) (?=uxo)', 'fl', t)  # influxo
    t = re.sub(r'(?<=re) (?=exão)', 'fl', t)  # reflexão
    t = re.sub(r'(?<=re) (?=exões)', 'fl', t)
    t = re.sub(r'(?<=re) (?=etir)', 'fl', t)  # refletir
    t = re.sub(r'(?<=re) (?=etem)', 'fl', t)
    t = re.sub(r'(?<=re) (?=ete\b)', 'fl', t)
    t = re.sub(r'(?<=re) (?=exo\b)', 'fl', t)  # reflexo
    t = re.sub(r'(?<=in) (?=nito)', 'fi', t)  # infinito
    t = re.sub(r'(?<=in) (?=nita)', 'fi', t)
    t = re.sub(r'(?<=de) (?=nição)', 'fi', t)  # definição
    t = re.sub(r'(?<=de) (?=nir)', 'fi', t)
    t = re.sub(r'(?<=de) (?=nitivo)', 'fi', t)
    t = re.sub(r'(?<=de) (?=nitiva)', 'fi', t)
    t = re.sub(r'(?<=di) (?=culdade)', 'fi', t)  # dificuldade
    t = re.sub(r'(?<=di) (?=culdades)', 'fi', t)
    t = re.sub(r'(?<=di) (?=cult)', 'fi', t)
    t = re.sub(r'(?<=di) (?=cílimo)', 'fi', t)
    t = re.sub(r'(?<=di) (?=cil\b)', 'fí', t)  # difícil
    t = re.sub(r'(?<=su) (?=cient)', 'fi', t)  # suficiente
    t = re.sub(r'(?<=insu) (?=cient)', 'fi', t)
    t = re.sub(r'(?<=arti) (?=cial)', 'fi', t)  # artificial
    t = re.sub(r'(?<=super) (?=cial)', 'fi', t)  # superficial
    t = re.sub(r'(?<=bene) (?=ciar)', 'fi', t)
    t = re.sub(r'(?<=loso) (?=a\b)', 'fi', t)  # filosofia
    t = re.sub(r' loso a', 'filosofia', t)  # filosofia with leading space
    t = re.sub(r' losó co', 'filosófico', t)
    t = re.sub(r' losó ca', 'filosófica', t)
    t = re.sub(r'(?<=mani) (?=está)', 'fe', t)  # manifesta (not a ligature, but check)
    t = re.sub(r'(?<=mani) (?=est)', 'fe', t)
    # 'camos' from 'ficamos'
    t = re.sub(r'\b camos\b', 'ficamos', t)
    t = re.sub(r'\b cam\b', 'ficam', t)
    t = re.sub(r'\b cava\b', 'ficava', t)
    t = re.sub(r'\b cou\b', 'ficou', t)
    t = re.sub(r'\b car\b', 'ficar', t)
    # 'm' at end before space
    t = re.sub(r'(?<=pro) (?=ssional)', 'fi', t)
    t = re.sub(r'(?<=pro) (?=ssionais)', 'fi', t)
    return t

text = fix_ligatures(text)
text = re.sub(r' +', ' ', text)
text = re.sub(r'\n{3,}', '\n\n', text)
text = text.strip() + '\n'

open(sys.argv[2], 'w', encoding='utf-8').write(text)
print(f'Escrito: {len(text)} caracteres, {text.count(chr(10))} linhas')
print(f'Seções: {text.count("⟦s ")}')
print(f'Páginas: {text.count("⟦p ")}')
