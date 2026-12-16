"""Monta dados/fontes/vonfranz-alquimia-imaginacao-ativa.txt a partir do texto do livro que o Arthur importou
(Marie-Louise von Franz, Alquimia e a Imaginação Ativa, Cultrix, 2022, trad. Pedro da Silva Dantas Jr.).
Fica só o texto das seis palestras (tira folha de rosto, agradecimentos, notas do fim e anúncios do ebook),
põe as marcas ⟦c Nª palestra. Título⟧ no lugar dos títulos e corrige o que o arquivo estragou (lista abaixo).
O livro não tem § nem números de página no texto: a Fonte de cada trecho dá só a palestra.
Uso: python3 -I prepara_fonte.py <livro.txt>"""
import sys,os,re
D=os.path.dirname(os.path.abspath(__file__))
L=open(sys.argv[1],encoding='utf-8').read().replace('\r','').split('\n')
TIT={1:'Origens da Alquimia: Tradições Extrovertidas e Introvertidas',2:'O Poder Divino na Matéria',
     3:'O Corpo como Problema: Redimindo a Sombra Cristã',4:'A Mens e o Corpo no Castelo do Amor Filosófico',
     5:'Magia Medieval, Sincronicidade Moderna',6:'Vir Unus/Unus Mundus'}
fim=L.index('[ 01 ] C. G. Jung, Psychology and Alchemy, Bollingen Series XX, 2ª ed. (Princeton: Princeton')
ini=L.index('1ª Palestra')
out=[]; i=ini
while i<fim:
    m=re.fullmatch(r'([1-6])ª Palestra',L[i])
    if m:
        out.append(f'⟦c {m.group(1)}ª palestra. {TIT[int(m.group(1))]}⟧')
        while L[i]!='V': i+=1          # pula o título em maiúsculas e o ornamento "V"
        i+=1; continue
    out.append(L[i]); i+=1
T='\n'.join(out).rstrip()+'\n'
# o arquivo pôs um caractere de controle (\x02) no lugar do hífen de fim de linha; aqui todos são hífens de verdade
T=T.replace('\x02','-')
# chamadas de nota do fim do livro saem do texto
T=re.sub(r'\s*\[\s*0[1-7]\s*\](?=(.?))',lambda m:' ' if m.group(1).isalnum() else '',T)
FIX=[('que· ainda','que ainda'),('Si Mesmo*','Si Mesmo')]
for a,b in FIX:
    assert T.count(a)==1,a; T=T.replace(a,b)
open(os.path.join(D,'..','..','fontes','vonfranz-alquimia-imaginacao-ativa.txt'),'w',encoding='utf-8').write(T)
print('ok',len(T))
