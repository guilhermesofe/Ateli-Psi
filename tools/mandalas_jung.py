"""Liga as mandalas a Jung: leitura junguiana por tipo (com referência às Obras Completas) e
classificação na taxonomia (eixo VII · ramo 7.4 Geometria Sagrada, e um ramo secundário por tipo).
Uso: python3 tools/mandalas_jung.py   (depois de tools/mandalas_junta.py)"""
import json, re
P, TX = 'src/acervo-ampliado.json', 'src/taxonomia.json'

# (regex no título/descrição, rótulo, leitura junguiana, referência, ramos [principal, secundário], âncora curta)
TIPOS = [
 (r'wheel of (life|existence|becoming)|bhava', 'Roda da vida',
  'A roda mostra o ciclo em que a psique se repete até tomar consciência dele. Para Jung, o círculo que gira em torno de um centro é imagem do processo de individuação: os mesmos temas voltam, mas cada volta pode aproximar o eu do si-mesmo.',
  'Jung, OC 9/1 (Simbolismo da mandala); OC 12 (Psicologia e Alquimia)', ['7.4', '6.3'], 'o ciclo que só se rompe com consciência'),
 (r'rose window|rosace', 'Rosácea',
  'A rosácea gótica é uma mandala de luz: o centro sagrado irradia para as bordas, ordenando as figuras. Jung via nas rosáceas e nas mandalas cristãs a mesma busca espontânea da psique por um centro que una os opostos.',
  'Jung, OC 9/1 (Simbolismo da mandala); OC 12, Introdução', ['7.4', '7.1'], 'a luz que ordena a partir do centro'),
 (r'zodiac|astrolog|navagraha|planet|celestial|planisphere|sphere|cosm', 'Céu e cosmos',
  'O céu ordenado em círculos é a projeção mais antiga da totalidade. Jung lembrava que a astrologia e os mapas celestes guardam a psicologia de épocas inteiras: o ser humano lê no céu a ordem que procura em si.',
  'Jung, OC 9/2 (Aion); OC 8 (Sincronicidade)', ['7.4', '7.1'], 'o céu como espelho da ordem interior'),
 (r'alchem', 'Alquimia',
  'Para Jung, os alquimistas projetavam na matéria o trabalho da alma: separar, purificar e unir os opostos. As figuras circulares da alquimia são mandalas do opus, o caminho de transformação que ele chamou de individuação.',
  'Jung, OC 12 (Psicologia e Alquimia); OC 14 (Mysterium Coniunctionis)', ['7.4', '7.1'], 'o opus: transformar o chumbo da alma'),
 (r'labyrinth', 'Labirinto',
  'O labirinto é o caminho que dá voltas para chegar ao centro. Jung descreveu a individuação como uma circum-ambulação: não se vai direto ao si-mesmo, gira-se em torno dele, e cada desvio faz parte do percurso.',
  'Jung, OC 12 (Psicologia e Alquimia, o sonho e a circum-ambulação)', ['7.4', '4.4'], 'girar em torno do centro até chegar'),
 (r'tree of life', 'Árvore da vida',
  'A árvore que liga raízes e céu é, para Jung, um símbolo do si-mesmo em crescimento: a vida psíquica que se enraíza no inconsciente e se abre para a consciência.',
  'Jung, OC 13 (A árvore filosófica)', ['7.4', '9.3'], 'raízes no escuro, copa na luz'),
 (r'yantra|sri ', 'Yantra',
  'O yantra é um diagrama de meditação: triângulos e pétalas que conduzem o olhar ao ponto central. Jung estudou essas figuras indianas como mapas da concentração da psique em torno do seu centro.',
  'Jung, OC 9/1 (Simbolismo da mandala); Psicologia da Kundalini-Yoga', ['7.4', '4.2'], 'o olhar conduzido ao ponto'),
 (r'kasuga|kumano|taima|koya|kōya|shrine|womb world|diamond world|garbhadhatu|vajradhatu|japan', 'Mandala japonesa',
  'As mandalas japonesas organizam o sagrado como um território: santuários, divindades e paisagem em volta de um centro. Mostram, como dizia Jung, que a mandala é também um lugar protegido, um temenos onde a psique se recolhe.',
  'Jung, OC 9/1 (Simbolismo da mandala); OC 12 (o temenos)', ['7.4', '4.2'], 'o recinto sagrado da psique'),
 (r'tarocchi|genius|virtue|temperance|prudence|justice|faith|hope|charity|forteza|firmament', 'Ordem do mundo',
  'As figuras cósmicas da Renascença colocam virtudes e esferas numa ordem que vai da terra ao céu. Para Jung, essas hierarquias são imagens arquetípicas da totalidade: a psique tentando dar forma ao que a ultrapassa.',
  'Jung, OC 9/1 (Arquétipos e o inconsciente coletivo)', ['7.4', '6.1'], 'a escada que liga a terra ao céu'),
 (r'mandala|thangka|chakrasamvara|hevajra|vajra|deity|bodhisattva|buddha|tibet|nepal', 'Mandala',
  'Jung chamou a mandala de imagem do si-mesmo: um círculo com um centro, que aparece espontaneamente quando a psique precisa se reorganizar. Ele mesmo desenhou mandalas durante anos e as encontrou em pacientes, nos sonhos e nas tradições do Oriente.',
  'Jung, OC 9/1 (Simbolismo da mandala); OC 13 (Comentário a O Segredo da Flor de Ouro); Memórias, Sonhos, Reflexões', ['7.4', '9.3'], 'o centro que reorganiza a psique'),
]
OUTRO = ('Forma circular', 'Toda forma que gira em torno de um centro toca o que Jung chamou de mandala: uma imagem de ordem e totalidade que a psique produz quando busca equilíbrio.',
         'Jung, OC 9/1 (Simbolismo da mandala)', ['7.4', '7.1'], 'a busca de um centro')

amp = json.load(open(P, encoding='utf-8')); tx = json.load(open(TX, encoding='utf-8'))
n = 0; cont = {}
for nome, g in amp['artistas'].items():
    if not nome.startswith('Mandalas · '): continue
    for o in g['obras']:
        txt = (o.get('t', '') + ' ' + o.get('desc', '') + ' ' + o.get('d', ''))
        for rx, rot, jung, ref, ramos, anc in TIPOS:
            if re.search(rx, txt, re.I): break
        else: rot, jung, ref, ramos, anc = OUTRO
        o['tipo_mandala'] = rot; o['jung'] = jung; o['ref_jung'] = ref
        o['refs'] = [x for x in [o.get('fonte')] if x]
        tx['obras'][o['q']] = [[ramos[0], anc], [ramos[1], rot.lower()]]
        cont[rot] = cont.get(rot, 0) + 1; n += 1
json.dump(amp, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump(tx, open(TX, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(n, 'mandalas ligadas a Jung:', cont)
