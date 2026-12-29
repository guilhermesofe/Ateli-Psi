"""Limpa a fonte de Jung, Ab-reação, análise dos sonhos e transferência."""
import re, os

RAW = os.path.join(os.path.dirname(__file__), '..', '..', 'fontes', 'jung-abreacao.txt')
OUT = RAW  # sobrescreve

t = open(RAW, encoding='utf-8').read()

# Split by form feed for page markers
pages = t.split('\x0c')
out = []
for i, pg in enumerate(pages, 1):
    lines = pg.split('\n')
    # Remove page number lines (standalone numbers)
    cleaned = []
    for line in lines:
        s = line.strip()
        # Skip standalone page numbers
        if re.match(r'^\d{1,3}$', s):
            continue
        # Skip repeated headers
        if s in ('C. G. JUNG', 'Troca de Livros', 'trocadelivros@pop.com.br',
                 'http://www.trocadelivros.kit.net'):
            continue
        if s.startswith('Análise de Sonhos (1928'):
            continue
        cleaned.append(line)
    text = '\n'.join(cleaned).strip()
    if not text:
        continue
    out.append(f'⟦p {i}⟧')
    out.append(text)

result = '\n'.join(out)

# Add section markers for conferences
result = re.sub(r'(CONFERÊNCIA\s+[IVXLC]+\s*:\s*\d+\s+DE\s+\w+\s+DE\s+\d{4})',
                lambda m: f'\n⟦s {m.group(1).strip()}⟧\n{m.group(1)}', result)

# Join broken lines (line ending without period followed by lowercase)
result = re.sub(r'(?<=[a-záàâãéêíóôõúü,])\n(?=[a-záàâãéêíóôõúü])', ' ', result)

# Collapse multiple blank lines
result = re.sub(r'\n{3,}', '\n\n', result)

open(OUT, 'w', encoding='utf-8').write(result)
print(f'Escrito: {len(result)} chars, {result.count(chr(10))} linhas')
print(f'Páginas: {len(re.findall("⟦p", result))}')
print(f'Seções: {len(re.findall("⟦s", result))}')
