"""Dicionário de Símbolos, revisão 23/12 (regra da legenda): os trechos 1079–2076 eram frases soltas; cada um
passa a ser o(s) parágrafo(s) inteiro(s) do livro, lidos nas páginas mandadas pelo Arthur. Dois trechos do mesmo
parágrafo viram um só (o de número menor) e as ligações (Índice, Mitos, Símbolos) passam para ele.
Uso: python3 dic_legendas_inteiras.py decisoes.json   (decisoes = [{"ids":[..],"cit":"..","p":[ini,fim]}])
O arquivo de decisões tem o texto do livro e por isso não fica no repositório."""
import json,os,re,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
ler=lambda a:json.load(open(os.path.join(R,a),encoding='utf-8'))
def grava(a,o,**k): open(os.path.join(R,a),'w',encoding='utf-8').write(json.dumps(o,ensure_ascii=False,**k))
D=json.load(open(sys.argv[1],encoding='utf-8'))
TL=ler('src/trechos-livros.json'); T={t['id']:t for t in TL['trechos']}
partes={i:ler(f'dados/trechos/dicionario-de-simbolos-parte{i}.json') for i in (1,2)}
N={x['numero']:x for p in partes.values() for x in p['trechos']}
mapa={}; novo=0
def pag(f,p):
    a,b=p; return re.sub(r'\(pp?\. ?[^)]*\)$',f'(p. {a})' if a==b else f'(pp. {a}–{b})',f)
for d in D:
    ids=d['ids']; n0=ids[0]; t=T[f'dic:{n0}']; x=N[n0]
    t['cit']=x['citacao']='"'+d['cit']+'"'; novo+=1
    if d.get('p'): t['f']=x['fonte']=pag(t['f'],d['p'])
    if len(ids)>1:
        o=[N[i] for i in ids]
        tit=' · '.join(dict.fromkeys(y['titulo'] for y in o[:2])); anc=' '.join(dict.fromkeys(y['ancora'] for y in o))
        cz=[]
        for y in o:
            for c in re.split(r'\s*;\s*',y.get('cruzamentos') or ''):
                if c and c not in cz: cz.append(c)
        t['tit']=x['titulo']=tit; t['anc']=x['ancora']=anc; x['cruzamentos']='; '.join(cz)
        for i in ids[1:]: mapa[f'dic:{i}']=f'dic:{n0}'
TL['trechos']=[t for t in TL['trechos'] if t['id'] not in mapa]
def troca(l): return list(dict.fromkeys(mapa.get(i,i) for i in l))
for v in TL['indice'].values(): v['t']=troca(v['t'])
grava('src/trechos-livros.json',TL,separators=(',',':'))
for a in ('src/mitos-trechos.json','src/simbolos-trechos.json'):
    M=ler(a); M={k:troca(v) for k,v in M.items()}; grava(a,M,separators=(',',':'))
fora={int(k[4:]) for k in mapa}
for i,p in partes.items():
    p['trechos']=[x for x in p['trechos'] if x['numero'] not in fora]
    a=f'dados/trechos/dicionario-de-simbolos-parte{i}'
    grava(a+'.json',p,indent=1)
    L=[f"# Trechos — {p['livro']}",'','\n'.join(p['cabecalho']),'']
    for b in p['blocos']:
        c=b['cabecalho']; L+=['','## '+c[0],'']+['- '+z for z in c[1:]]+['']
        for x in p['trechos']:
            if x['bloco']!=b['bloco']: continue
            L+=[f"### Trecho {x['numero']:02d} — {x['titulo']}",'',f"- **Fonte:** {x['fonte']}",f"- **Classificação Taxonômica:** {x['classificacao']}",f"- **Âncora editorial (Ateliê Psi):** {x['ancora']}",f"- **Uso:** {x['uso']}",f"- **Cruzamentos:** {x['cruzamentos']}",'- **Citação completa:**','',f"> {x['citacao']}",'']
    open(os.path.join(R,a+'.md'),'w',encoding='utf-8').write('\n'.join(L)+'\n')
json.dump(mapa,open(os.path.join(R,'dados/revisao/dic-juntados-2312.json'),'w'),indent=1)
print('refeitos',novo,'juntados',len(mapa),'total dic',sum(t['l']=='dic' for t in TL['trechos']))
