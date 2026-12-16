"""Gera vfa/parteNN.py a partir de spec.py: cada citação é copiada da fonte (dados/fontes/vonfranz-alquimia-imaginacao-ativa.txt)
entre a frase inicial e a final de cada pedaço; pedaços separados por [...]. Nada é digitado à mão.
Uso: python3 -I monta.py"""
import os,re,sys
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D)
FON=open(os.path.join(D,'..','..','fontes','vonfranz-alquimia-imaginacao-ativa.txt'),encoding='utf-8').read()
FLAT=re.sub(r'\s+',' ',FON)
CL={}
for l in open(os.path.join(D,'..','classes-arvore-mestre.txt'),encoding='utf-8'):
    if l.strip(): CL.setdefault(l.split('. ')[0],l.strip())   # 1.1 e 7.1 aparecem duas vezes: vale a primeira forma
import spec
def pega(ini,fim):
    assert FLAT.count(ini)==1,('início não é único ou não existe',ini,FLAT.count(ini))
    s=FLAT.index(ini); e=FLAT.find(fim,s+len(ini)-len(fim) if len(fim)<len(ini) else s)
    assert e>=0,('fim não achado',ini,fim)
    q=FLAT[s:e+len(fim)]; assert '⟦' not in q,('passa de capítulo',ini); assert len(q)<9000,('longo demais',ini)
    return q.strip()
PARTES={}; ERR=[]
for p,tit,cl,anc,uso,peds in spec.S:
    try: cit=' [...] '.join(pega(a,b) for a,b in peds)
    except AssertionError as x: ERR.append((tit,x)); continue
    PARTES.setdefault(p,[]).append((tit,CL[cl],anc,uso,cit))
if ERR:
    for e in ERR: print('ERRO',e)
    sys.exit(1)
for p,T in PARTES.items():
    with open(os.path.join(D,f'parte{p:02d}.py'),'w',encoding='utf-8') as f:
        f.write(f'TITULO = {spec.TITULOS[p]!r}\nT = [\n'+''.join(f' {t!r},\n' for t in T)+']\n')
    print('parte',p,len(T),'trechos')
