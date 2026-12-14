import re, json, sys
src, livro, out_json, out_md = sys.argv[1:5]
lines = open(src, encoding='utf-8-sig').read().splitlines()
H = re.compile(r'^\s*Trecho\s+(\d+)\s*[—–-]\s*(.*)$')
B = re.compile(r'^\s*Bloco\s+(\d+)\b')
F = re.compile(r'^\s*(?:[*•\-]\s*)?(Fonte|Classificação Taxonômica|Âncora editorial(?: \(Ateliê Psi\))?|Uso|Tipo|Imagens do livro|Cruzamentos|Citação completa)\s*:\s*(.*)$')
KEY = {'Fonte':'fonte','Classificação Taxonômica':'classificacao','Uso':'uso','Cruzamentos':'cruzamentos','Tipo':'tipo','Imagens do livro':'imagens','Citação completa':'citacao'}
trechos=[]; cur=None; bloco=None; field=None; blocos=[]; header=[]
def close():
    if cur:
        for k,v in list(cur.items()):
            if isinstance(v,str): cur[k]=v.strip()
        mv=re.search(r'verbete\s+(.+?)\s*\(p', cur['fonte'])
        if mv: cur['verbete']=mv.group(1).strip()
        trechos.append(cur)
for ln in lines:
    m=B.match(ln)
    if m and not H.match(ln):
        close(); cur=None; field=None
        bloco=int(m.group(1)); blocos.append({'bloco':bloco,'cabecalho':[ln.strip()]}); continue
    m=H.match(ln)
    if m:
        close(); field=None
        cur={'numero':int(m.group(1)),'titulo':m.group(2).strip(),'livro':livro,'bloco':bloco,
             'fonte':'','classificacao':'','ancora':'','uso':'','citacao':'','cruzamentos':''}
        continue
    if cur is None:
        if blocos and ln.strip(): blocos[-1]['cabecalho'].append(ln.strip())
        elif ln.strip(): header.append(ln.strip())
        continue
    m=F.match(ln)
    if m and m.group(1) in ('Tipo','Imagens do livro') and KEY[m.group(1)] not in cur: cur[KEY[m.group(1)]]=''
    if m and not (field=='citacao' and m.group(1)!='Cruzamentos' and False):
        lab=m.group(1); k='ancora' if lab.startswith('Âncora') else KEY[lab]
        if field=='citacao' and k!='cruzamentos' and cur['citacao']:
            pass
        field=k; cur[k]=(cur[k]+'\n'+m.group(2)).strip() if cur[k] else m.group(2); continue
    if cur is not None and ln.strip().startswith('Obs. editorial'):
        cur['obs']=(cur.get('obs','')+'\n'+ln.strip()).strip(); field=None; continue
    if field and ln.strip():
        cur[field]=(cur[field]+'\n'+ln.strip()) if cur[field] else ln.strip()
close()
json.dump({'livro':livro,'cabecalho':header,'blocos':blocos,'trechos':trechos},open(out_json,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
with open(out_md,'w',encoding='utf-8') as f:
    f.write(f'# Trechos — {livro}\n\n'+'\n'.join(header)+'\n\n')
    bset=None
    for t in trechos:
        if t['bloco']!=bset:
            bset=t['bloco']; bh=next((b for b in blocos if b['bloco']==bset),None)
            if bh: f.write(f"\n## {bh['cabecalho'][0]}\n\n"+''.join(f"- {x.lstrip('* ')}\n" for x in bh['cabecalho'][1:])+'\n')
        f.write(f"### Trecho {t['numero']:02d} — {t['titulo']}\n\n- **Fonte:** {t['fonte']}\n- **Classificação Taxonômica:** {t['classificacao']}\n- **Âncora editorial (Ateliê Psi):** {t['ancora']}\n- **Uso:** {t['uso']}\n")
        if t.get('tipo'): f.write(f"- **Tipo:** {t['tipo']}\n")
        if t['cruzamentos']: f.write(f"- **Cruzamentos:** {t['cruzamentos']}\n")
        if t.get('imagens'): f.write(f"- **Imagens do livro:** {t['imagens']}\n")
        f.write('- **Citação completa:**\n\n'+'\n'.join('> '+l for l in t['citacao'].split('\n'))+'\n\n')
        if t.get('obs'): f.write(t['obs']+'\n\n')
from collections import Counter
print(len(trechos), Counter(t['uso'].split()[0].lower() if t['uso'] else '' for t in trechos))
print('vazios:', {k:sum(1 for t in trechos if not t[k]) for k in ['fonte','classificacao','ancora','uso','citacao']})
ns=[t['numero'] for t in trechos]; print('min/max',min(ns),max(ns),'dup',[n for n,c in Counter(ns).items() if c>1][:10],'faltam',sorted(set(range(min(ns),max(ns)+1))-set(ns))[:10])
