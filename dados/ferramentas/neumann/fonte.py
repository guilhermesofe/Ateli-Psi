"""Limpa o PDF de "O Medo do Feminino" (Erich Neumann, Paulus; o arquivo do Drive só vai até a p. 65).
Cada folha tem duas páginas do livro: corta ao meio para a página impressa sair certa. Tira cabeçalho e rodapé do site, notas de rodapé e quebras de linha; ⟦p N⟧ abre cada página.
Uso: python3 -I fonte.py livro.pdf saida.txt [-n]"""
import re,sys,subprocess
NOTA=re.compile(r'^(\d{1,2}|[l1I]{1,2}|l:J|1B|:l)\s?(?=[A-ZÀ-Ú"“l])|^(Ver Neumann, Depth|15 ?0rigens|19 ?Nesta a|2°Origens|GEst a desc|BJung e Ker|Jyer|Ibid|Z?ur Psychologie|"?Die psychologischen)')
FIX={'reIno':'reino','r enascer':'renascer','r ealmente':'realmente','coruj a':'coruja','à qualjá':'à qual já','casament o':'casamento','pr oblema':'problema','num e ':'nume ','EmAs origens':'Em As origens','consciência, l traçamos':'consciência, traçamos','apossa. l l':'apossa.','ínortal':'mortal','Selffeminino':'Self feminino','Selfnaindividuação':'Self na individuação','tornamse':'tornam-se','intuiçã0 33':'intuição','intuiçã 33':'intuição','sol- assim':'sol - assim','constelação: Q homem':'constelação: o homem','psique ·no':'psique no','inflada;l7':'inflada;','sem sombra"l8':'sem sombra"','noturna Cisto é':'noturna (isto é','pelapersona':'pela persona','naparticipation':'na participation','Selfpode':'Self pode','patriarcal. 4o':'patriarcal.','singnifica':'significa','anónim':'anônim','qu ando':'quando','qu e ':'que ','patriarc\'ado':'patriarcado','J asão':'Jasão','em-comportado':'em-comportado','transpessoaI':'transpessoal','importância. de':'importância de'}
o=[]
for f in range(9,40):
    if f==25: continue                                                     # folha repetida (pp. 36–37)
    for lado,x in ((0,0),(1,353)):
        n=8+2*(f-10)+lado-(2 if f>25 else 0)
        t=subprocess.run(['pdftotext','-f',str(f),'-l',str(f),'-x',str(x),'-y','0','-W','354','-H','531',sys.argv[1],'-'],capture_output=True,text=True).stdout
        L=[l.strip() for l in t.replace('\f','').split('\n')]
        L=[l for l in L if l and not re.search(r'lOMoARc|76438448|Downloaded|Scan to|Scan$|gmail|open on|^on Studocu|^Studocu$|^to open|^Dow$|^ownload|^Guilherme$|^Ferreira$',l)]
        num=[l for l in L if re.fullmatch(r'\d{1,2}',l)]
        if str(n) not in num: print('sem número',f,n,num)
        L=[l for l in L if not re.fullmatch(r'\d{1,2}',l)]
        if n==64: L=[l for l in L if l not in ('II','ALUA','A LUA','E A CONSCIÊNCIA MATRIARCAL*')]
        k=next((j for j in range(len(L)) if j>4 and NOTA.match(L[j])),len(L))
        if k<len(L) and '-n' in sys.argv: print(n,'|',' / '.join(L[k:])[:260])
        L=L[:k]; s=''
        o.append(f'⟦p {n}⟧')
        for l in L: s+= l[:-1] if re.search(r'[a-zà-ú]-$',l) else l+' '
        s=re.sub(r'\bN ([ao]s?)\b',r'N\1',s).replace('primaI','primal').replace('primai ','primal ').replace('experiência a mãe','experiencia a mãe')
        for a,b in FIX.items(): s=s.replace(a,b)
        s=re.sub(r' +([.,;:])',r'\1',s); s=re.sub(r'(?<=[a-zà-ú,.")])\s?\d{1,2}(?=[ ,;.])','',s); s=re.sub(r' {2,}',' ',s)
        if n==15: s=re.sub(r'quando relacionada .*$','quando relacionada ao desenvolvimento da consciência, que é dificultado pelo poder ',s)   # fim coberto pelo QR code do site; palavras tiradas da camada de texto do PDF
        o.append(s.rstrip()+('¬' if L and re.search(r'[a-zà-ú]-$',L[-1]) else ''))
open(sys.argv[2],'w',encoding='utf-8').write('\n'.join(o)+'\n')
