"""Limpa o PDF de Jung e o caminho da individuação (Murray Stein, Cultrix, 2020).
Entrada: texto bruto do pdftotext -layout. Tira cabeçalhos e rodapés, numera
páginas com ⟦p N⟧, marca capítulos com ⟦s seção⟧. Uso: python3 -I fonte.py entrada.txt saida.txt"""
import re, sys

RAW = sys.argv[1]
OUT = sys.argv[2]

t = open(RAW, encoding='utf-8').read()
pages = t.split('\x0c')

# Chapter starts: page_number -> title
CHAPTERS = {
    8: 'Introdução',
    15: '1. O Duplo Movimento da Individuação',
    42: '2. O Papel da Experiência Numinosa na Individuação',
    74: '3. Um Conto de Iniciação e Individuação Plena',
    98: '4. Quebra do Encantamento',
    108: '5. O Confronto com os Complexos — Pessoais e Culturais',
    140: '6. Um Espaço para a Individuação',
    164: '7. Contribuição para o Processo de Individuação da Tradição',
    186: '8. Individuação e a Política das Nações',
}

START_PAGE = 8
END_PAGE = 201  # refs start here

out = []
for pg in range(START_PAGE, min(END_PAGE, len(pages))):
    page = pages[pg]
    if not page.strip():
        continue

    lines = page.split('\n')
    cleaned = []
    for line in lines:
        s = line.strip()
        if not s:
            continue
        # Skip standalone page numbers
        if re.match(r'^\d{1,3}$', s):
            continue
        # Skip running headers (chapter titles repeated at top)
        if s in ('JUNG E O CAMINHO DA INDIVIDUAÇÃO',
                 'O DUPLO MOVIMENTO DA INDIVIDUAÇÃO',
                 'O PAPEL DA EXPERIÊNCIA NUMINOSA NA INDIVIDUAÇÃO',
                 'UM CONTO DE INICIAÇÃO E INDIVIDUAÇÃO PLENA',
                 'QUEBRA DO ENCANTAMENTO',
                 'O CONFRONTO COM OS COMPLEXOS — PESSOAIS E CULTURAIS',
                 'UM ESPAÇO PARA A INDIVIDUAÇÃO',
                 'CONTRIBUIÇÃO PARA O PROCESSO DE INDIVIDUAÇÃO DA TRADIÇÃO',
                 'INDIVIDUAÇÃO E A POLÍTICA DAS NAÇÕES',
                 'INTRODUÇÃO', 'AGRADECIMENTOS'):
            # Only skip if it's the first non-empty line AND it's a known header
            # But on chapter-start pages, keep it
            if pg not in CHAPTERS:
                continue
            elif s != lines[0].strip() if lines else True:
                # Not first line, skip header
                continue
        # Skip chapter number alone (like "1" or "6" at start of chapter page)
        if re.match(r'^[1-8]$', s) and pg in CHAPTERS:
            continue
        cleaned.append(s)

    if not cleaned:
        continue

    # Page marker
    out.append(f'\n⟦p {pg}⟧')

    # Chapter marker
    if pg in CHAPTERS:
        out.append(f'⟦s {CHAPTERS[pg]}⟧')
        # Remove chapter title lines from cleaned if they match
        title_words = CHAPTERS[pg].lower().split()
        new_cleaned = []
        skip_title = True
        for cl in cleaned:
            if skip_title and any(tw in cl.lower() for tw in title_words[:3]):
                skip_title = False
                continue
            new_cleaned.append(cl)
        cleaned = new_cleaned if new_cleaned else cleaned

    # Join broken lines into paragraphs
    paragraphs = []
    current = []
    for line in cleaned:
        if current:
            prev = current[-1]
            # Hyphenated break
            if prev.endswith('-') and line[0].islower():
                current[-1] = prev[:-1]
                current.append(line)
            # Continuation: prev doesn't end with sentence punct, next starts lowercase
            elif (prev[-1] not in '.!?:;…""\')' and line[0].islower()):
                current.append(line)
            # Continuation: prev ends with comma or conjunction indicators
            elif prev[-1] in ',':
                current.append(line)
            else:
                paragraphs.append(' '.join(current))
                current = [line]
        else:
            current = [line]
    if current:
        paragraphs.append(' '.join(current))

    for p in paragraphs:
        # Clean up extra spaces
        p = re.sub(r'\s+', ' ', p).strip()
        if p:
            out.append(p)

text = '\n'.join(out)
text = re.sub(r'\n{3,}', '\n\n', text).strip() + '\n'

open(OUT, 'w', encoding='utf-8').write(text)
print(f'Escrito: {len(text)} caracteres, {text.count(chr(10))} linhas')
