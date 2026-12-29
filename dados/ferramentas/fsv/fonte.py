"""Limpa a fonte de 'Em busca de sentido' (Viktor Frankl) — remove boilerplate Le Livros e adiciona marcadores de seção."""
import re

import os
SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'dados', 'fontes', 'frankl-sentido-vida.txt')

with open(SRC, encoding='utf-8') as f:
    lines = f.readlines()

# Remove Le Livros boilerplate (primeiras linhas até "Dados Internacionais" ou título real)
# Encontrar onde começa o conteúdo real
start = 0
for i, l in enumerate(lines):
    if 'Gordon W. Allport' in l and 'Prefácio' in l:
        start = i
        break
    if 'PREFÁCIO' in l.upper() and i > 5:
        start = i
        break

# Se não achou, procurar padrão Le Livros
if start == 0:
    for i, l in enumerate(lines):
        if l.strip().startswith('EM BUSCA DE SENTIDO') or l.strip().startswith('Em busca de sentido'):
            start = i
            break

out = []
# Mapeamento de seções
secs = {
    'Prefácio de Gordon W. Allport': ['Prefácio à edição de 1984', 'prefácio por Gordon W. Allport'],
    'Prefácio de 1984': ['Prefácio à edição de 1984'],
    'Um Psicólogo no Campo de Concentração': ['UM PSICÓLOGO NO CAMPO DE CONCENTRAÇÃO', 'Um Psicólogo no Campo de Concentração', 'I\n'],
    'Seleção ativa e passiva': ['Seleção ativa e passiva'],
    'Apatia': ['Apatia\n'],
    'Fome': ['Fome\n'],
    'A fuga para dentro de si': ['A fuga para dentro de si'],
    'A liberdade interior': ['A liberdade interior'],
    'Análise da existência provisória': ['Análise da existência provisória'],
    'Perguntar pelo sentido da vida': ['Perguntar pelo sentido da vida'],
    'Uma palavra na hora certa': ['Uma palavra na hora certa'],
    'Terapia médica da alma': ['Terapia médica da alma'],
    'Psicologia da guarda': ['Psicologia da guarda'],
    'A terceira fase: após a libertação': ['A terceira fase: após a libertação'],
    'A despedida': ['A despedida\n'],
    'Conceitos Fundamentais da Logoterapia': ['CONCEITOS FUNDAMENTAIS DA LOGOTERAPIA'],
    'A vontade de sentido': ['A vontade de sentido'],
    'Frustração existencial': ['Frustração existencial'],
    'Neuroses noogênicas': ['Neuroses noogênicas'],
    'Noodinâmica': ['Noodinâmica\n'],
    'O vazio existencial': ['O vazio existencial', 'O vácuo existencial'],
    'Sentido da vida': ['Sentido da vida\n'],
    'A essência da existência': ['A essência da existência'],
    'O sentido do amor': ['O sentido do amor'],
    'O sentido do sofrimento': ['O sentido do sofrimento'],
    'O super sentido': ['O super sentido'],
    'A transitoriedade da vida': ['A transitoriedade da vida'],
    'Logoterapia como técnica': ['Logoterapia como técnica'],
    'A neurose coletiva': ['A neurose coletiva'],
    'Crítica do Pandeterminismo': ['Crítica do Pandeterminismo'],
    'O credo psiquiátrico': ['O credo psiquiátrico'],
    'Reumanizando a psiquiatria': ['Reumanizando a psiquiatria'],
    'A Tese do Otimismo Trágico': ['A TESE DO OTIMISMO TRÁGICO'],
}

# Flatten: pattern -> section name
pats = {}
for sec, patterns in secs.items():
    for p in patterns:
        pats[p.strip()] = sec

added = set()
for i, l in enumerate(lines):
    if i < start:
        continue
    ls = l.strip()
    for p, sec in pats.items():
        if ls == p and sec not in added:
            out.append(f'⟦s {sec}⟧\n')
            added.add(sec)
            break
    out.append(l)

# Cortar bibliografia e dados editoriais do final (após "SOBRE O AUTOR" ou "BIBLIOGRAFIA")
cut = len(out)
for i, l in enumerate(out):
    if l.strip() in ('SOBRE O AUTOR', 'BIBLIOGRAFIA DE LOGOTERAPIA'):
        cut = i
        break

out = out[:cut]

with open(SRC, 'w', encoding='utf-8') as f:
    f.writelines(out)

print(f'{len(out)} linhas, {len(added)} seções marcadas: {sorted(added)}')
