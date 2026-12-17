"""Emoções das obras que estavam sem nenhuma (17/12): só onde o assunto é claro pelo que a obra retrata
(Wikidata P180) e pelo título. Lista conferida obra a obra; retratos, naturezas-mortas, abstratos,
paisagens e casos ambíguos ficam sem emoção. Não mexe nas que já têm."""
import json
M = {
 'Guernica': ['Medo', 'Luto', 'Indignação'], 'Massacre na Coreia': ['Medo', 'Indignação', 'Compaixão'],
 'A Estrada de Menin': ['Vazio', 'Luto'], 'O Ossário': ['Luto', 'Medo'],
 'Crucificação (Corpus Hypercubus)': ['Compaixão', 'Luto'], 'Crucificação Branca': ['Compaixão', 'Luto', 'Angústia'],
 'Gólgota': ['Compaixão', 'Luto'], 'Sexta-Feira das Dores': ['Luto', 'Compaixão'],
 'Cristo de São João da Cruz': ['Compaixão', 'Admiração'], 'O Sacramento da Última Ceia': ['Paz', 'Admiração'],
 'A Madona de Port Lligat': ['Ternura', 'Paz'], 'O Judeu Rezando': ['Melancolia', 'Esperança'],
 'A Tentação de Santo Antão': ['Desejo', 'Angústia'], 'O Assassino Ameaçado': ['Medo', 'Angústia'],
 'Duas Crianças São Ameaçadas por um Rouxinol': ['Medo', 'Angústia'], 'A Viagem Angustiante': ['Angústia', 'Medo'],
 'Mistério e Melancolia de uma Rua': ['Melancolia', 'Solidão'], 'A Nostalgia do Infinito': ['Melancolia', 'Saudade'],
 'A Estação de Montparnasse (A Melancolia da Partida)': ['Melancolia', 'Saudade'], 'As Musas Inquietantes': ['Ansiedade', 'Melancolia'],
 'A Persistência da Memória': ['Melancolia', 'Ansiedade'], 'Girafa em Chamas': ['Angústia', 'Medo'],
 'Construção Mole com Feijões Cozidos (Premonição da Guerra Civil)': ['Medo', 'Angústia'],
 'Canibalismo de Outono': ['Medo', 'Angústia'], 'Metamorfose de Narciso': ['Melancolia'],
 'O Violinista': ['Alegria', 'Encantamento'], 'As Três Bailarinas': ['Alegria', 'Angústia'],
 'Vênus Adormecida': ['Desejo', 'Ansiedade'], 'Leda Atômica': ['Desejo', 'Encantamento'],
 'O Filho do Homem': ['Curiosidade'], 'O Castelo dos Pirineus': ['Encantamento', 'Curiosidade'],
 'A Vida': ['Melancolia', 'Tristeza'], 'O Quarto Azul': ['Solidão', 'Paz'],
 'Orfeu e Eurídice': ['Saudade', 'Amor'], 'Praça com Ariadne': ['Solidão', 'Melancolia'],
 'Sonho Causado pelo Voo de uma Abelha ao Redor de uma Romã um Segundo Antes de Acordar': ['Desejo', 'Medo'],
}
EMO_OK = None
E = json.load(open('src/emocoes-obras.json', encoding='utf-8'))
a = json.load(open('src/acervo-ampliado.json', encoding='utf-8'))
n = 0; achou = set()
for v in a['artistas'].values():
    for x in v['obras']:
        q, t = x.get('q'), x.get('t')
        if q and t in M and q not in E['q']: E['q'][q] = M[t]; n += 1; achou.add(t)
json.dump(E, open('src/emocoes-obras.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(n, 'obras ganharam emoção; não achadas:', sorted(set(M) - achou))
