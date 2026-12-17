# fonte de "A alma precisa de tempo" (Verena Kast, PDF enviado pelo Arthur): ⟦p n⟧ = página do PDF (a edição digital não traz a paginação impressa)
import re,os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(D,'raw.txt'),encoding='utf-8').read().split('\f')
CAP=['Introdução','1 Ressonância','2 A alma se manifesta em imaginações','3 Símbolos','4 A imaginação obstruída','5 Nosso problema com o tempo e a identidade']
FIX=[('desenvolverse','desenvolver-se'),('respeitálas','respeitá-las'),('reintroduzilos','reintroduzi-los'),('seguilos','segui-los'),('malestar','mal-estar'),('ser-simesmo','ser-si-mesmo'),('Tratase','Trata-se'),('exercitese','exercite-se'),('pósmodernidade','pós-modernidade'),('bemsucedido','bem-sucedido')]
out=[]
for i,pg in enumerate(s):
    pg=re.sub(r'-\n(?=[a-zà-ú])','',pg)
    for a,b in FIX: pg=pg.replace(a,b)
    pg=pg.replace('ﬁ','fi').replace('ﬂ','fl')
    if i>=8 and i<137:
        pg=re.sub(r'(?<=[a-zà-úA-Z\.,;:”!?\)])\d{1,3}(?=[\s\.,;:”!?\)]|$)','',pg)  # chamadas de nota
        m=re.match(r'\s*(\d)\n\n([^\n]+)\n',pg)
        if m: pg='⟦c '+m.group(1)+' '+m.group(2)+'⟧\n'+pg[m.end():]
        elif i==8: pass
    if i==8: pg=pg.replace('Introdução','⟦c Introdução⟧',1)
    out.append(f'⟦p {i+1}⟧ '+pg)
t='\n'.join(out)
open(os.path.join(D,'..','..','fontes','kast-alma-precisa-de-tempo.txt'),'w',encoding='utf-8').write(t)
print(t.count('⟦c '))
