"""Junta as partes conferidas de um livro (gen_livro.py) em src/trechos-livros.json, dados/fontes/doc-trechos-<arq>.txt,
e o Índice (obra → trechos pelo verbete no título do trecho, como no OC 5).
Uso: python3 integra_livro.py <sigla> "<nome do livro>" <arq-base>"""
import sys,os,re,json,glob,importlib.util,unicodedata
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..')
sys.path.insert(0,D); import gen_livro
sig,nome,base=sys.argv[1:4]
partes=sorted(glob.glob(os.path.join(D,sig,'parte*.py'))); k=1; doc=[]; novos=[]
for f in partes:
    n=int(re.search(r'parte(\d+)',f).group(1)); txt,bad,k2=gen_livro.gera(sig,n,k)
    assert not bad,(f,bad); doc.append(txt)
    sp=importlib.util.spec_from_file_location('p',f); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    fontes=re.findall(r'^Fonte: (.*)$',txt,re.M)
    for i,(t,fo) in enumerate(zip(m.T,fontes)):
        tit,cl,anc,uso,cit=t[:5]; nn=k+i
        novos.append({'id':f'{sig}:{nn}','l':sig,'n':nn,'tit':tit,'cit':'"'+cit+'"','f':fo,'cls':cl,'anc':anc,'uso':uso})
        if len(t)==6: novos[-1]['obs']=t[5]
    k=k2
open(os.path.join(R,'dados','fontes',f'doc-trechos-{base}.txt'),'w').write(f'Trechos — {nome}\n\n'+'\n'.join(doc))
json.dump(novos,open(os.path.join(R,'dados','trechos',f'{base}.json'),'w'),ensure_ascii=False,indent=1)
p=os.path.join(R,'src','trechos-livros.json'); TL=json.load(open(p))
TL['trechos']=[t for t in TL['trechos'] if t['l']!=sig]+novos; TL['livros'][sig]=nome
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()); return ''.join(c for c in s if not unicodedata.combining(c))
lig=0
for q,v in TL['indice'].items():
    v['t']=[x for x in v['t'] if not x.startswith(sig+':')]  # pelo prefixo: se o livro encolheu, os ids antigos também saem
    for w in v.get('v',[]):
        c=norm(w)
        if len(c)<4 or c in ('homem','pelo'): continue  # 'pelo' (por + o) não é o verbete PÊLO
        rx=re.compile(r'\b'+re.escape(c)+r's?\b')
        for t in novos:
            if rx.search(norm(t['tit'])) and t['id'] not in v['t']: v['t'].append(t['id']); lig+=1
json.dump(TL,open(p,'w'),ensure_ascii=False,separators=(',',':'))
print(sig,len(novos),'trechos; ligações no Índice:',lig)
