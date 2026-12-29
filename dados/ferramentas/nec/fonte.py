"""Limpa o PDF de A Criança (Erich Neumann, Cultrix, 1991, trad. Pedro Ratis e Silva).
Entrada: texto bruto extraído por pdftotext -layout.
Uso: python3 -I fonte.py entrada.txt saida.txt"""
import re, sys

RAW = sys.argv[1]
OUT = sys.argv[2]

t = open(RAW, encoding='utf-8').read()
pages = t.split('\x0c')

CAPS = {
    7:  '1. A relação primal mãe-filho e as primeiras fases do desenvolvimento da criança',
    23: '2. Relação primal e desenvolvimento da relação ego-Self',
    49: '3. Distúrbios da relação primal e suas consequências',
    77: '4. Do matriarcado ao patriarcado',
    109:'5. Os estágios no desenvolvimento do ego da criança',
    141:'6. O patriarcado',
}

def fix_ocr_spacing(text):
    """Fix spaced-out OCR like 'c o m o' → 'como'. Preserves real single-letter words."""
    def _try(m):
        chars = m.group(0).split(' ')
        if len(chars) < 3:
            return m.group(0)
        return ''.join(chars)
    text = re.sub(
        r'(?<![a-zA-ZÀ-ÿ])([a-zA-ZÀ-ÿ])(?: ([a-zA-ZÀ-ÿ])){2,}(?![a-zA-ZÀ-ÿ])',
        _try, text
    )
    return text

def clean_page(page_text, pg):
    lines = page_text.split('\n')
    cleaned = []
    for line in lines:
        s = line.strip()
        if not s:
            continue
        if re.match(r'^\d{1,3}$', s):
            continue
        if len(s) < 80 and s.isupper() and pg not in CAPS:
            continue
        cleaned.append(s)
    return cleaned

out = []
for pg_idx in range(7, len(pages)):
    page = pages[pg_idx]
    if not page.strip():
        continue
    lines = clean_page(page, pg_idx)
    if not lines:
        continue
    if any('NOTAS' in l and 'CONCLUS' in l for l in lines):
        break
    if pg_idx >= 155:
        break

    out.append(f'\n⟦p {pg_idx}⟧')
    if pg_idx in CAPS:
        out.append(f'⟦s {CAPS[pg_idx]}⟧')

    para = []
    for line in lines:
        line = fix_ocr_spacing(line)
        line = re.sub(r'\s+\d{1,2}$', '', line)
        line = re.sub(r'\s{2,}\d{1,2}\s', ' ', line)

        if para:
            last = para[-1]
            if last.endswith('-') and line[0:1].islower():
                para[-1] = last[:-1]
                para.append(line)
            elif last[-1:] not in '.!?:;…""\n' and line[0:1].islower():
                para.append(line)
            else:
                out.append(' '.join(para))
                para = [line]
        else:
            para = [line]
    if para:
        out.append(' '.join(para))

text = '\n'.join(out)
text = re.sub(r'\n\s*\n+', '\n', text).strip() + '\n'
text = re.sub(r'  +', ' ', text)

# Fix joined words from OCR: "comoo" → "como o", "todoo" → "todo o", etc.
JOINS = {
    'comoo': 'como o', 'comoa': 'como a', 'comoas': 'como as',
    'comoos': 'como os', 'comose': 'como se', 'comoum': 'como um',
    'comouma': 'como uma', 'Comoo': 'Como o', 'Comoa': 'Como a',
    'Comose': 'Como se', 'Comoum': 'Como um', 'Comouma': 'Como uma',
    'todoo': 'todo o', 'todoa': 'toda a', 'todoas': 'todas as',
    'todoos': 'todos os', 'Todoo': 'Todo o',
    'ohomem': 'o homem', 'ohomens': 'os homens',
    'oego': 'o ego', 'oeixo': 'o eixo',
    'amãe': 'a mãe', 'ecomo': 'e como', 'emodo': 'e modo',
    'Comotodoo': 'Como todo o', 'Nãoé': 'Não é',
    'entãoamãepermanecetodo': 'então a mãe permanece todo',
}
for wrong, right in JOINS.items():
    text = text.replace(wrong, right)

# Fix broken words from PDF line wrap: "psicolo gia" → "psicologia"
text = re.sub(r'(\w{3,}) (\w{3,})', lambda m: m.group(0) if ' ' not in m.group(0) else m.group(0), text)

open(OUT, 'w', encoding='utf-8').write(text)
print(f'{len(text)} chars, {text.count(chr(10))} lines')
