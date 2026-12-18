# Puer Aeternus (von Franz, Edições Paulinas, trad. Jane Maria Corrêa): texto do EPUB enviado pelo Arthur (17/12),
# uma marca ⟦p n⟧ por página do EPUB. Corrige erros de OCR e tira as notas de rodapé que caem no meio das frases.
import re,os
D=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(D,'puer-epub.txt'),encoding='utf-8').read()
FIX=[('deus- criança laco','deus-criança Iaco'),('cultuando- o','cultuando-o'),('Metarmophoses de Ovídio1','Metamorphoses de Ovídio'),
 ('E o deus da vida','É o deus da vida'),('Adónis','Adônis'),('puer aeternus ,','puer aeternus,'),
 (' 1 Ovídio, Metamorphoses, IV, 18-20.\n',' \n'),('de acordo com Jung2,','de acordo com Jung,'),
 (' 2 Cari Gustave Jung, Symbols of Transformation, vol. 5, Collected Works. Princeton University Press, 1956, 2a ed., 1967, § 527.\n',' \n'),
 ('para opuer','para o puer'),('no poeira de John Magee','no poema de John Magee'),('face de Deus.3','face de Deus.'),
 (' 3 John Gillespie Magee, Jr., "High Flight", in P. Edward Ernest org., The Family Álbum of Favorlte Poems, Grosset & Dunlap, New York, 1959.\n',' \n'),
 ('Em uma carta4 Jung','Em uma carta Jung'),('treinar- se','treinar-se'),('S ymbols','Symbols'),
 (' 4 Gerhard Adler e Aniela Jaffé, orgs., C. G. Jung: Cartas, 2 vols. Princeton: Princeton University Press, 1973, vol. 1, pág. 82. Carta de 23 de fevereiro, 1931.\n',' \n'),
 ('malestar','mal-estar'),('associai','associal'),('Foi solicitado à mim','Foi solicitado a mim')]
FIX+=[('Lembrome','Lembro-me'),('E a introjeção do aspecto','É a introjeção do aspecto'),('halb zog s/e ihn','halb zog sie ihn'),
 ('na 18^ Sura','na 18ª Sura'),('interpretou detalhadamente,7 e','interpretou detalhadamente, e'),
 (' 7 Cari Gustav Jung, Os arquétipos e o inconsciente coletivo, vol. 9, parte I, Collected Works. Princeton: Princeton University Press, 1959, § 200.\n',' \n'),
 ('impa- cientemente','impacientemente'),('gesto dê impaciência','gesto de impaciência'),('perguntando- lhe','perguntando-lhe')]
FIX+=[('pôrdo-sol','pôr-do-sol'),('estarem casa','estar em casa'),('pôr-dosol','pôr-do-sol'),('mãemortal','mãe-mortal'),('fragmentarse','fragmentar-se'),('comparálos','compará-los')]
for a,b in FIX:
    assert a in s, a
    s=s.replace(a,b)
s=re.sub(r'(?:^| )Capítulo (\d{1,2}) ',lambda m:'\n⟦c Capítulo '+m.group(1)+'⟧\n',s,flags=re.M)
s='⟦c Apresentação⟧\n'+s
s=re.sub(r'[ \t]+\n','\n',s)
open(os.path.join(D,'..','..','fontes','von-franz-puer-aeternus.txt'),'w',encoding='utf-8').write(s)
print('ok',len(FIX))
