"""Limpa e marca o texto de 'Ao encontro da sombra' (Zweig & Abrams)."""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
raw = (ROOT / "fontes" / "encontro-sombra.txt").read_text(encoding="utf-8")

lines = raw.split("\n")

# Known chapter titles (from TOC)
CHAPTERS = {
    1: "A comprida sacola que arrastamos atrás de nós",
    2: "A evolução da sombra",
    3: "O que a sombra sabe:",
    4: "A sombra na história e na literatura",
    5: "Dr. Jekyll e Mr. Hyde",
    6: "A percepção da sombra nos sonhos",
    7: "O encontro da sombra na vida cotidiana",
    8: "Criando o falso eu",
    9: "Rejeição e traição",
    10: "O lado do avesso do",
    11: "Os pais e a sombra dos filhos",
    12: "Irmãs e irmãos lançando sombras",
    13: "Meu irmão e eu",
    14: "O encontro do oposto no parceiro conjugal",
    15: "A dança da sombra no palco do casamento",
    16: "O corpo como sombra",
    17: "A anatomia do mal",
    18: "A luz da saúde, a sombra da doença",
    19: "A doença como",
    20: "O lado demoníaco da sexualidade",
    21: "O encontro com a sombra no trabalho",
    22: "O lado escuro do sucesso",
    23: "Charlatães, impostores e falsos profetas",
    24: "Como fazer bom uso",
    25: "Quando a tecnologia fere",
    26: "As regiões selvagens",
    27: "A sombra no cristianismo",
    28: "O encontro com o lado escuro na prática espiritual",
    29: "O encontro da sombra na América budista",
    30: "A sombra do guru iluminado",
    31: "Um herege numa comunidade Nova Era",
    32: "A sombra na Astrologia",
    33: "O Diabo no Tarô",
    34: "Fundamentalismo Nova Era",
    35: "O problema do mal no nosso tempo",
    36: "Os perigos da inocência",
    37: "A cura do mal humano",
    38: "A remissão dos nossos diabos e demônios",
    39: "A dinâmica fundamental do mal humano",
    40: "O reconhecimento da nossa cisão interior",
    41: "O criador de inimigos",
    42: "Nós e eles",
    43: "A mente chauvinista",
    44: "Os marginalizados da América",
    45: "O espelho EUA",
    46: "A duplicação e os médicos nazistas",
    47: "Por que os psicopatas não governam o mundo",
    48: "Quem são os criminosos",
    49: "Demônios na rodovia",
    50: "A cura da sombra",
    51: "A narrativa da descida ao inferno",
    52: "A barriga da baleia",
    53: "A utilidade do inútil",
    54: "Trabalhando com os sonhos femininos",
    55: "A emergência da sombra na meia-idade",
    56: "Para o homem na meia-idade",
    57: "Como lidar com o mal",
    58: "Assumindo responsabilidade pela própria sombra",
    59: '"Comer" a sombra',
    60: "Retomando o eu reprimido",
    61: "Diálogo com o eu demoníaco",
    62: "Como domar a vergonhosa voz interior",
    63: "Aprendendo a imaginação ativa",
    64: "Como desenhar a sombra",
    65: "Escrevendo sobre o outro",
}

# Find where content starts (after TOC/agradecimentos)
start = 0
for i, l in enumerate(lines):
    if l.strip() == "Prólogo" and i > 250:
        start = i
        break

out = []
page_line_pat = re.compile(r'^(\d{1,3})$')

i = start
while i < len(lines):
    stripped = lines[i].strip()

    # Page number line
    m = page_line_pat.match(stripped)
    if m:
        pn = int(m.group(1))
        if 13 <= pn <= 360:
            out.append(f"⟦p {pn}⟧")
            i += 1
            continue

    # Chapter heading: "N. Title..."
    ch_match = re.match(r'^(\d{1,2})\. (.+)', stripped)
    if ch_match:
        num = int(ch_match.group(1))
        if num in CHAPTERS and CHAPTERS[num][:15] in stripped:
            out.append(f"⟦s {num}. {CHAPTERS[num]}⟧")
            i += 1
            continue

    # Prólogo, Epílogo, Introdução (section-level)
    if stripped in ("Prólogo", "Epílogo"):
        out.append(f"⟦s {stripped}⟧")
        i += 1
        continue
    if stripped == "Introdução" and i > 250:
        out.append(f"⟦s Introdução⟧")
        i += 1
        continue
    if stripped.startswith("Introdução: ") and i > 250:
        out.append(f"⟦s {stripped}⟧")
        i += 1
        continue

    # PARTE headers
    pm = re.match(r'^PARTE (\d+)', stripped)
    if pm:
        # collect subtitle lines
        parts = [stripped]
        j = i + 1
        while j < len(lines) and lines[j].strip() and not page_line_pat.match(lines[j].strip()) and not lines[j].strip().startswith("Introdução"):
            parts.append(lines[j].strip())
            j += 1
        out.append(f"⟦s {' — '.join(parts)}⟧")
        i = j
        continue

    # Stop at Notas section
    if stripped == "Notas":
        break

    if stripped:
        out.append(stripped)
    i += 1

text = "\n".join(out)

dst = ROOT / "fontes" / "encontro-sombra.txt"
dst.write_text(text, encoding="utf-8")
print(f"Escrito {len(text)} chars, {text.count(chr(10))} linhas")
print(f"Seções: {text.count('⟦s ')}, Páginas: {text.count('⟦p ')}")
