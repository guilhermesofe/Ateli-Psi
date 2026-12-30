"""Último acerto depois de corrige.py --gravar: aspas de abertura/fechamento que ficaram sem par."""
import json,glob
J=json.load(open('src/trechos-livros.json'));T={t['id']:t for t in J['trechos']}
for i in('sti:8','kim:41','kim:37','ksm:2','ksm:6','ksm:19'):
    if not T[i]['cit'].startswith('““'): T[i]['cit']='“'+T[i]['cit']
if not T['bpe:7']['cit'].endswith('””'): T['bpe:7']['cit']+='”'
json.dump(J,open('src/trechos-livros.json','w'),ensure_ascii=False,separators=(',',':'))
for f in glob.glob('dados/trechos/*.json'):
    d=json.load(open(f))
    if isinstance(d,list) and d and d[0].get('id') and any(x.get('id') in T and x['l'] in('sti','kim','ksm','bpe') for x in d):
        d=[{a:T[x['id']].get(a,b) for a,b in x.items()} if x.get('id') in T else x for x in d]
        json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)
