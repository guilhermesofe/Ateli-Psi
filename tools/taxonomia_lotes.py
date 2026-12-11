import re, json, sys, unicodedata
d = sys.argv[1]; src = sys.argv[2]
import glob
def lines(f):
    out=[]
    for l in open(f,encoding='utf8').read().split('\n'):
        if l.startswith('      ') and out: out[-1]+=' '+l.strip()
        else: out.append(l.strip())
    return out
def nt(s): return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')
ROM={'I':1,'II':2,'III':3,'IV':4,'V':5,'VI':6,'VII':7,'VIII':8,'IX':9,'X':10}
eixos=[]; siz=[]
for l in lines(glob.glob(d+'/130281c5*')[0]):
    m=re.match(r'EIXO ([IVX]+) — (.+)',l)
    if m: eixos.append({'n':ROM[m[1]],'nome':m[2].title().replace(' E ',' e ').replace(' Do ',' do ').replace(' Da ',' da ').replace(' De ',' de '),'ramos':[]}); continue
    m=re.match(r'-\s+(\d+\.\d+)\. (.+?): (.+?)(?: \[Presente em: (.+)\])?$',l)
    if m and eixos: eixos[-1]['ramos'].append({'id':m[1],'nome':m[2],'d':m[3]}); continue
    m=re.match(r'-\s+Eixo ([IVX]+) \((.+?)\) × Eixo ([IVX]+) \((.+?)\): (.+)',l)
    if m: siz.append([ROM[m[1]],ROM[m[3]],m[5]])
# Ramo names in master may have ':' inside; fix via lote headings
ramnome={}
obras=[]
for f in sorted(glob.glob(d+'/*Lote_*')):
    ram=None
    for l in lines(f):
        m=re.match(r'(\d+\.\d+)\. (.+)$',l)
        if m and not l.startswith('-'): ram=m[1]; ramnome.setdefault(ram,m[2]); continue
        m=re.match(r'-\s+(.+?) \| (.+?)(?: \((\d{3,4})[^)]*\))? — Âncora: (.+)$',l)
        if m and ram: obras.append({'ar':m[1].strip(),'t':m[2].strip(),'a':m[3] or '','r':ram,'an':m[4].strip()})
for e in eixos:
    for r in e['ramos']:
        if r['id'] in ramnome and ramnome[r['id']]!=r['nome']:
            full=ramnome[r['id']]
            if full.startswith(r['nome']):
                rest=full[len(r['nome']):].lstrip(': ').strip()
                if r['d'].startswith(rest): r['d']=r['d'][len(rest):].lstrip(': ').strip()
                r['nome']=full
# match to AMP
amp=json.load(open(src+'/acervo-ampliado.json',encoding='utf8'))
AMP=[]
for ar,v in amp['artistas'].items():
    for o in v['obras']: AMP.append((ar,o))
def toks(s): return set(w for w in re.findall(r'[a-z0-9]+',nt(s)) if (len(w)>2 or w.isdigit()) and w not in ('the','and','with','dos','das','com','del','della','une','les','von'))
idx={}
for i,(ar,o) in enumerate(AMP): idx.setdefault(nt(ar).split()[-1],[]).append(i)
hit=0
for ob in obras:
    sob=nt(ob['ar']).split()[-1]; cands=idx.get(sob,[])
    if not cands:
        for k in idx:
            if k in nt(ob['ar']): cands=idx[k]; break
    tt=toks(ob['t']); best=(0,None)
    for i in cands:
        o=AMP[i][1]; ct=toks(o.get('t',''))|toks(o.get('en',''))|toks(o.get('orig',''))
        if not tt: continue
        sc=len(tt&ct)/len(tt)
        if nt(ob['t']).strip() in (nt(o.get('t','')).strip(),nt(o.get('en','')).strip()): sc+=1
        if ob['a'] and o.get('a','')[:4]==ob['a']: sc+=.25
        if sc>best[0]: best=(sc,i)
    if best[0]>=.6: ob['i']=best[1]; hit+=1
print(len(eixos),sum(len(e['ramos']) for e in eixos),len(siz),len(obras),'matched',hit,'AMP',len(AMP),file=sys.stderr)
json.dump({'eixos':eixos,'siz':siz,'obras':obras},open(sys.argv[3],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
