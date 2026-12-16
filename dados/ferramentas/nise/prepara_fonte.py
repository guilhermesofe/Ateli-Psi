"""Monta dados/fontes/nise-jung.txt a partir do texto do livro que o Arthur importou
(Nise da Silveira, Jung: Vida e Obra, Paz e Terra, 7ª ed., 1981).
Tira a folha de rosto e o aviso de divulgação do arquivo, põe as marcas ⟦c Capítulo⟧
e corrige erros de OCR (lista abaixo; cada um conferido no contexto).
O livro não tem § nem números de página no texto: a Fonte de cada trecho dá só o capítulo.
Uso: python3 -I prepara_fonte.py <livro.txt>"""
import sys,os,re
D=os.path.dirname(os.path.abspath(__file__))
L=open(sys.argv[1],encoding='utf-8').read().split('\n')
CAP={66:'Prefácio',86:'C. G. Jung: Vida e Obra',445:'Das Experiências de Associações à Descoberta dos Complexos',
     696:'A Energia Psíquica e Suas Metamorfoses',881:'Tipos Psicológicos',1261:'Estrutura da Psique — Inconsciente Coletivo',1262:None,
     1389:'Estrutura da Psique — Arquétipos',1459:'Estrutura da Psique — Símbolo',1604:'Processo de Individuação',1947:'O Sonho',
     2272:'Contos de Fada',2434:'Mitos',2570:'Alquimia',2700:'Religião Como Função Psíquica',2977:'A Obra de Arte e o Artista',
     3289:'Educação de Jovens e de Adultos',3290:None,3516:'C. G. Jung: Obra e Tempo',3517:None,3730:'Obras de C. G. Jung'}
out=[]
for i,l in enumerate(L[65:3801],66):           # linhas 66..3801: do Prefácio ao fim da bibliografia
    if i in CAP:
        if CAP[i]: out.append(f'⟦c {CAP[i]}⟧')
    else: out.append(l)
T='\n'.join(out)+'\n'
# Bollingen: o OCR repetiu o parágrafo (segunda cópia com hifens soltos); fica a primeira.
a=T.index('O pátio era a abertura para a¿at'); b=T.index('O pátio era a abertura para a ',a+10)
T=T[:a]+T[b:]
T=re.sub(r'(?<![0-9A-Za-z])1h(?=es?\b)','lh',T)          # "1he", "1hes", "-1he" = lhe, lhes
T=T.replace('me-lhores','melhores')
# o OCR pôs um caractere de controle (\x02) no lugar do hífen: volta a ser hífen, menos onde partia a palavra
T=T.replace('in\x02consciente','inconsciente').replace('un\x02conscion','unconscion').replace('\x02','-')
FIX=[('Bellingen','Bollingen'),('enorme-mente','enormemente'),('me-1hores','melhores'),('pre-sa com','presa com'),('numerossíssimas','numerosíssimas'),('13’ fada','13ª fada'),('objetivos-que','objetivos que'),('8 o deus pagão','É o deus pagão'),('8 nossa sombra','É nossa sombra'),('he¿ rói','herói'),
 ('A.\npedra é homóloga','A\npedra é homóloga'),('Todo ser. tende','Todo ser tende'),('ae vocabulário','ao vocabulário'),
 ('Com põem-se','Compõem-se'),('todas as\nas forças','todas as\nforças'),('desagradam en nós','desagradam em nós'),
 ('Ariana pata Teseu','Ariana para Teseu'),('Ir pregar em Nivive','Ir pregar em Ninive'),('nascer: do sol','nascer do sol'),
 ('amus mundus','unus mundus'),('desprezai qualquer','desprezar qualquer'),('"exorcizai as imagens','"exorcizar as imagens'),
 ('Ninguém: mais','Ninguém mais'),('flatus voice','flatus vocis'),('compensação aa mundo','compensação ao mundo'),
 ('posição singular\n\no mundo','posição singular\n\nno mundo'),('que lhe for peculiar\n','que lhe for peculiar.\n'),
 ('profundas significações,\n','profundas significações.\n'),('in-consciente','inconsciente'),('in-tensa','intensa')]
for a,b in FIX:
    assert a in T,a; T=T.replace(a,b)
# Erros de leitura do OCR achados na conferência dos trechos (pontuação trocada, letra errada, espaço no meio da palavra).
# O espaço do padrão vale qualquer quebra de linha; cada um tem de existir uma vez só.
FIX2=[('decifra-lhes o sentido','decifrar-lhes o sentido'),('Pos-se então','Pôs-se então'),('alquímica, A “arte"','alquímica. A “arte"'),
 ('exteriores, Sobre estes','exteriores. Sobre estes'),('reapresentava “o espiritual','representava “o espiritual'),('A noite acendo','À noite acendo'),
 ('O complexo. Sua autonomia A palavra','O complexo. Sua autonomia\n\nA palavra'),
 ('nos sos complexos','nossos complexos'),('seus .julgamentos','seus julgamentos'),('outro. instinto','outro instinto'),('artistas. através','artistas, através'),
 ("então'?",'então?'),('exercessem se','exercessem-se'),('Isso; porém','Isso, porém'),('com e inconsciente','com o inconsciente'),
 ('intuições - dispersam-se','intuições dispersam-se'),('simplesmente.” A luz','simplesmente. “A luz'),('psique, O consciente','psique. O consciente'),
 ("descia' mais","descia, mais"),('perfeita, Exemplo','perfeita. Exemplo'),('grava das','gravadas'),('sonhos. nos casos','sonhos, nos casos'),
 ('histórico, Sob este','histórico. Sob este'),('perfeição, Aquele','perfeição. Aquele'),('completar-se. o que','completar-se, o que'),('isso e enormemente','isso é enormemente'),
 ('foi obrigada a ficar','foi obrigado a ficar'),("á pele' do ator","à pele do ator"),('lua, E,. se','lua. E, se'),('existência, Donde','existência. Donde'),
 ('criatura -viva','criatura viva'),('quando pos na boca','quando pôs na boca'),('ordena dos segundo','ordenados segundo'),
 ('{disfarçada)','(disfarçada)'),('peles códigos','pelos códigos'),('conceito. os sonhos','conceito, os sonhos'),('modo .que','modo que'),
 ('perturbadoras, O sonho','perturbadoras. O sonho'),('opinião. faz','opinião, faz'),('estrutura, Assim','estrutura. Assim'),
 ('pequenos sonhos Os grandes','pequenos sonhos. Os grandes'),('absurdo. imprevisto. Sem relação nem conexão com O caráter','absurdo, imprevisto, sem relação nem conexão com o caráter'),
 ('contos de, fada','contos de fada'),('conseLhos','conselhos'),("Terrível a' mantinha","Terrível a mantinha"),('raciocina. renasce','raciocina, renasce'),
 ('monstros. Viagens','monstros, viagens'),('Undeihill','Underhill'),('Herméticos eu Alquimistas','Herméticos ou Alquimistas'),
 ('individuação, A pedra','individuação. A pedra'),("? 'A hipótese","? A hipótese"),('encontros. com','encontros com'),
 ('intensidade, Assim é','intensidade. Assim é'),("anjos'?","anjos?"),('vibração, E também','vibração. E também'),('espiritual. a mãe','espiritual, a mãe'),
 ('diz Jung. pois','diz Jung, pois'),('eclosâo','eclosão'),('apresenta. com tanta','apresenta, com tanta'),('expressões", E esta','expressões". E esta'),
 ('importância, Pareceu-lhe','importância. Pareceu-lhe'),('psíquicos. e fatos','psíquicos e fatos'),('(M-.L.','(M.L.'),
 ('inconsciente, Sempre','inconsciente. Sempre'),('senti mentos','sentimentos')]
for a,b in FIX2:
    rx=r'\s+'.join(map(re.escape,a.split(' ')))
    n=len(re.findall(rx,T)); assert n==1,(a,n)
    T=re.sub(rx,lambda m:b,T)
open(os.path.join(D,'..','..','fontes','nise-jung.txt'),'w',encoding='utf-8').write(T)
print('ok',len(T))
