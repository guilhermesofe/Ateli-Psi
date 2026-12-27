"""Limpa o PDF (convertido de epub) dos Seminários sobre Psicologia Analítica (1925), de C.G. Jung (Vozes, 2014). Só as Preleções 1 a 16; tira notas, chamadas de nota e quebras de linha.
⟦s Preleção N⟧ abre cada uma. O PDF não traz a página da edição em papel. Uso: python3 -I fonte.py r.txt saida.txt"""
import re,sys
t=open(sys.argv[1],encoding='utf-8').read().split('\f')
INI=[50,58,66,81,93,105,114,124,134,143,156,180,192,205,214,219]
o=[]
for k,a in enumerate(INI):
    b=INI[k+1] if k<15 else 268
    x='\n'.join(t[a-1:b-1])
    if k==15: x=x[:re.search(r'Ap[êe]ndice|APÊNDICE',x).start()] if re.search(r'Ap[êe]ndice|APÊNDICE',x) else x
    m=[i.start() for i in re.finditer(r'(?m)^1\. ',x)]
    if m: x=x[:m[-1]]
    print(k+1,len(x),'notas' if m else 'SEM NOTAS',repr(x[-60:]))
    o.append(f'⟦s Preleção {k+1}⟧'); s=''
    L=x.split('\n')[1:]
    for i,l in enumerate(L):
        l=l.strip()
        if not l: continue
        s+=l+' '
        if len(l)<60 and re.search(r'[.!?:”)]\d*$',l): o.append(s.strip()); s=''
    if s: o.append(s.strip())
z='\n'.join(o)+'\n'
R=re.compile(r'(?<=[a-zà-ú”")\]’])([.,;:?!]?)\d{1,2}(?=[\s.,;:?!)”—–]|$)')
print(len(R.findall(z)),'chamadas'); z=re.sub(R,r'\1',z)
z=re.sub(r'(?<=[.,;:?!])\d{1,2}(?= [A-Z“]|\n)','',z)
# legendas das ilustrações encartadas na Preleção 11 e rótulos soltos dos diagramas
z,n=re.subn(r'(?m)^1 Isto mostra a primeira página(?:.*\n)+?8 O Livro Vermelho.*\n','',z); assert n==1
z=re.sub(r'(?m)(^| )Diagrama \d+ (?=[A-ZÉ])',r'\1',z)
FIX=[('--','-'),('190921','1909'),('19141','1914'),('PRELEÇÃO2','PRELEÇÃO'),('PRELEÇÃO3','PRELEÇÃO'),('transfor-m','transform'),('norteame-r','norteamer'),('Schope-n','Schopen'),
 ('vivêla','vivê-la'),('preveniume','preveniu-me'),('situarme','situar-me'),('sentirse','sentir-se'),('apresentarlhe','apresentar-lhe'),('Disseramlhes','Disseram-lhes'),('libertarse','libertar-se'),
 ('transformarme','transformar-me'),('afastarme','afastar-me'),('seguindoa','seguindo-a'),('comparese','compare-se'),('Deime','Dei-me'),('sairse','sair-se'),('inundandonos','inundando-nos'),('Coloqueio','Coloquei-o'),
 ('viceversa','vice-versa'),('anglosaxões','anglo-saxões'),('DalaiLama','Dalai-Lama')]
for x,y in FIX:
    if x not in z: print('FIX ausente',x)
    z=z.replace(x,y)
open(sys.argv[2],'w',encoding='utf-8').write(z)
