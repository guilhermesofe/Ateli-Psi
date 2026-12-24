"""Gera o texto (markdown) dos Docs de trechos do Google Drive a partir do programa (src/trechos-livros.json).
Cada parte fica com até ~600 mil caracteres (um Doc pesa perto de 750 mil). O Doc é criado no Drive importando o .md.
Uso: python3 -I doc_drive_md.py <sigla> "<nome do livro no título>" <pasta_saida> [data]"""
import json,os,sys
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..')
sig,nome,out=sys.argv[1:4]; data=sys.argv[4] if len(sys.argv)>4 else ''
T=sorted([t for t in json.load(open(os.path.join(R,'src','trechos-livros.json'),encoding='utf-8'))['trechos'] if t['l']==sig],key=lambda t:t['n'])
def bloco(t):
    s=f"## Trecho {t['n']} — {t['tit']}\n\n**Fonte:** {t['f']}\n\n**Classificação Taxonômica:** {t.get('cls','')}\n\n**Âncora editorial (Ateliê Psi):** {t.get('anc','')}\n\n**Uso:** {t.get('uso','legenda')}\n\n**Citação:** {t['cit']}\n"
    return s+(f"\n**Obs. editorial:** {t['obs']}\n" if t.get('obs') else '')+"\n"
partes=[];cur=[];sz=0
for t in T:
    b=bloco(t)
    if sz+len(b)>600000 and cur: partes.append(cur);cur=[];sz=0
    cur.append((t,b));sz+=len(b)
if cur: partes.append(cur)
os.makedirs(out,exist_ok=True)
for i,p in enumerate(partes,1):
    a,z=p[0][0]['n'],p[-1][0]['n']; np=f" — parte {i} de {len(partes)}" if len(partes)>1 else ''
    head=f"# Trechos — {nome}{np} (trechos {a}–{z})\n\nTotal: {len(p)} trechos. Gerado a partir do programa Ateliê Psi{' ('+data+')' if data else ''}. Citações literais, conferidas no livro.\n\n"
    f=os.path.join(out,f'{sig}-parte{i}.md'); open(f,'w',encoding='utf-8').write(head+''.join(b for _,b in p)); print(f,len(p),a,z)
