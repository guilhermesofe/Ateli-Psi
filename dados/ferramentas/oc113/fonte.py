"""Limpa o PDF de O Símbolo da Transformação na Missa (C.G. Jung, OC 11/3, Vozes, edição digital) e grava dados/fontes/oc11-3.txt.
Fica só o texto do Jung (§§ 296–448), com ⟦s capítulo — seção⟧ e o § no começo do parágrafo. Fora: créditos, sumário, prefácio dos editores, notas de rodapé e suas chamadas, referências e índices.
Linhas que o próprio PDF traz cortadas na margem (orações latinas, tabela de Zósimo e da missa) ganham ⟦cortado⟧ no fim: não servem para legenda.
Uso: python3 -I fonte.py <livro.pdf>"""
import sys,os,re,subprocess
D=os.path.dirname(os.path.abspath(__file__))
s=subprocess.run(['pdftotext','-layout',sys.argv[1],'-'],capture_output=True,text=True,check=True).stdout
L=[l.replace('\f','').rstrip() for l in s.split('\n')]
i=next(k for k,l in enumerate(L) if l.startswith('[296]')); f=next(k for k,l in enumerate(L) if l.startswith('A. Antigas coletâneas'))
L=L[i:f]
CAP=[('As diversas partes do rito','II. As diversas partes do rito da transformação'),('Paralelos do mistério','III. Paralelos do mistério da transubstanciação'),('Psicologia da Missa','IV. Psicologia da missa')]
SEC=['A oblação do pão','A preparação do cálice','A elevação do cálice no momento do ofertório','A incensação das oferendas e do altar','A epiclese','A consagração','A grande elevação','A pós-consagração','Conclusão do cânon','Embolismo e fração','A consignatio','A commixtio','Recapitulação','O teoqualo asteca','A visão de Zósimo','Considerações gerais sobre o sacrifício da missa','Sobre o significado psicológico do sacrifício','A missa e o processo de individuação','As Oferendas','O Sacrifício','O sacrificante','O Arquétipo do Sacrificador']
o=['⟦s I. Introdução⟧'];p='';cap='I. Introdução';nota=False
def fecha():
    global p
    if p: o.append(p)
    p=''
PRON=r'(se|o|a|os|as|lo|la|los|las|lhe|lhes|nos|me|te|no|na|mesmo|mesma|á|ão|ia|homem|nosso)\b'
for l in L:
    t=l.strip()
    if not t: fecha(); continue
    c=next((n for k,n in CAP if t.startswith(k)),None)
    if c: fecha(); cap=c; nota=False; o.append(f'⟦s {cap}⟧'); continue
    if re.fullmatch('[IV]+',t): fecha(); continue
    if re.match(r'\[(\d{1,2}[ab]?|\*)\]\.',t): fecha(); nota=True
    if nota: continue
    m=re.match(r'(\d+\.|[a-d]\)) (.+)$',t)
    if m and m.group(2) in SEC: fecha(); s_=m.group(0); n2=m.group(2)
    else: m=None
    if m:
        if s_[1]==')' : o.append(f'⟦s {cap}, {sup} {s_}⟧')
        else: sup=s_+','; o.append(f'⟦s {cap}, {s_}⟧')
        continue
    if re.match(r'\[\d{3}\]',t): fecha()
    if len(l)>=103 and not re.search(r'[.!?”)\]:;,]$',l) and re.match(r' ?\S',l) and ('“' in l or re.match(r'\d+\. ',t)) and re.match(r'(“?(Unde et|Supra|Supplices|Deus, qui)|\d+\. )',t): t+=' ⟦cortado⟧'
    if re.search(r'\w-$',p) and t[0].islower(): p=p+t if re.match(PRON,t) or re.search(r'(simbólico|bem|não|pré|sobre|vétero|recém|meio|circum|cita)-$',p) else p[:-1]+t
    else: p=(p+' '+t).strip()
fecha()
T='\n'.join(o)
T=re.sub(r'\[(\d{1,2}[ab]?|\*)\]','',T)
T=re.sub(r' +([,.;:])',r'\1',T.replace('...','\0')).replace('\0','...')
open(os.path.join(D,'..','..','fontes','oc11-3.txt'),'w',encoding='utf-8').write(T+'\n')
