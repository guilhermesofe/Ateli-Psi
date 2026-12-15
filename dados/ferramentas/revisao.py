"""Revisão final dos trechos: toda citação vira LEGENDA (começo, meio e fim, com o referente dentro) ou sai do app.
Regra: CLAUDE.md, seção "Legenda x base". A categoria "base" deixa de existir.
Esta sessão cuida de: oc71, oc72, bul, liv (a outra sessão cuida dos demais livros).

  python3 revisao.py exporta <sigla> [tam]     -> dados/revisao/<sigla>/loteNN.json
  python3 revisao.py confere <sigla> <arq>     -> confere um arquivo de decisões
  python3 revisao.py aplica <sigla>            -> junta dados/revisao/<sigla>/decisoes*.json e grava no app (só esse livro)

Decisões: lista de {"id":"oc71:5","dec":"ok"|"recorte"|"fora","cit":"\"...\"" (recorte),
  "f":"fonte nova" (opcional),"tit":"título novo" (opcional),"motivo":"..." (fora)}
"""
import json,os,re,sys,unicodedata,glob
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(D,'..','..')
FONTES={'oc3':'oc3.txt','oc5':'oc5.txt','oc71':'oc7-1.txt','oc72':'oc7-2.txt','oc9':'oc9-1.txt','oc12':'oc12.txt',
        'bul':'bulfinch.txt','liv':'livro-dos-simbolos.txt'}
TL=os.path.join(R,'src','trechos-livros.json'); MIT=os.path.join(R,'src','mitos-trechos.json'); FORA=os.path.join(R,'dados','trechos-fora-do-app.json')
CORTE=r'\[(?:\.\.\.|…)\]|\(\.\.\.\)'
def norm(t):
    t=unicodedata.normalize('NFD',t.lower().replace('ﬁ','fi').replace('ﬂ','fl')); t=''.join(c for c in t if not unicodedata.combining(c))
    t=re.sub(r'⟦[^⟧]*⟧','',t); return re.sub(r'[^a-zα-ω]','',t)
_src={}
def src(s):
    if s not in _src: _src[s]=norm(open(os.path.join(R,'dados','fontes',FONTES[s]),encoding='utf-8').read())
    return _src[s]
import difflib
def fuzzy(S,p):
    """Aceita o pedaço se ancorar no livro (início ou fim exatos, 25 letras) e o resto diferir no máximo 3% (erros de OCR corrigidos)."""
    if p in S: return True
    if len(p)<40: return False
    for a in (p[:25],p[-25:]):
        i=S.find(a)
        while i>=0:
            ini=i if a==p[:25] else i+25-len(p)
            w=S[max(0,ini-10):ini+len(p)+10]
            m=sum(b.size for b in difflib.SequenceMatcher(None,p,w,autojunk=False).get_matching_blocks())
            if m>=0.97*len(p) and len(w)-20<=len(p)*1.03: return True
            i=S.find(a,i+1)
    return False
def literal(s,c):
    """None se todos os pedaços estão no livro, em ordem; também acusa [...] onde nada foi omitido."""
    S=src(s); ps=[norm(p) for p in re.split(CORTE,c) if norm(p)]
    if not ps: return ['citação vazia']
    i=S.find(ps[0])
    while i>=0:
        q=i+len(ps[0]); ok=True; gaps=[]
        for p in ps[1:]:
            j=S.find(p,q)
            if j<0 or j-q>6000: ok=False;break
            gaps.append(j-q); q=j+len(p)
        if ok:
            e=[f'[...] nº {k+1} não omite nada (só quebra de página/linha)' for k,g in enumerate(gaps) if g<12]
            return e or None
        i=S.find(ps[0],i+1)
    if all(fuzzy(S,p) for p in ps): return None  # só diferenças mínimas (correção de erro de OCR)
    falta=[str(k+1) for k,p in enumerate(ps) if p not in S]
    return [('pedaço(s) não achado(s) no livro: '+','.join(falta)) if falta else 'pedaços fora de ordem ou distantes']
def forma(c):
    t=c.strip().strip('"').strip(); e=[]
    if not t: return ['vazia']
    p=re.sub(r'^[\s“”"«»\'‘’(\[…\.—–-]+','',t)
    if p and p[0].islower(): e.append('começa no meio da frase (minúscula)')
    if re.match(r'^(\.\.\.|…)',t): e.append('começa com reticências')
    if not re.search(r'[.!?…]["”»\'’)]*$',t): e.append('não termina com ponto')
    if re.search(r'\((?:fig|figs|cf\. fig|ilustr|il)\.?\s*\d',t,re.I): e.append('tem referência a figura')
    return e
def carrega(): return json.load(open(TL,encoding='utf-8'))
def grava(d): open(TL,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
def exporta(s,tam=60):
    d=carrega(); T=[t for t in d['trechos'] if t['l']==s]; o=os.path.join(R,'dados','revisao',s); os.makedirs(o,exist_ok=True)
    for k in range(0,len(T),tam):
        L=[{'id':t['id'],'tit':t['tit'],'f':t['f'],'uso':t.get('uso'),'cit':t['cit'],'alertas':forma(t['cit'])+(literal(s,t['cit']) or [])} for t in T[k:k+tam]]
        json.dump(L,open(os.path.join(o,f'lote{k//tam+1:02d}.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(s,len(T),'trechos em',(len(T)+tam-1)//tam,'lotes')
def confere(s,arq):
    L=json.load(open(arq,encoding='utf-8')); er=[]; cont={'ok':0,'recorte':0,'fora':0}; cur={t['id']:t for t in carrega()['trechos']}; vistos=set()
    for x in L:
        i=x.get('id'); dec=x.get('dec')
        if i not in cur or cur[i]['l']!=s: er.append(f'{i}: id não existe neste livro'); continue
        if i in vistos: er.append(f'{i}: repetido'); continue
        vistos.add(i)
        if dec not in cont: er.append(f'{i}: dec inválida {dec!r}'); continue
        cont[dec]+=1
        if dec=='fora':
            if not x.get('motivo'): er.append(f'{i}: fora sem motivo')
            continue
        if dec=='recorte' and not x.get('cit'): er.append(f'{i}: recorte sem cit'); continue
        c=x['cit'] if dec=='recorte' else cur[i]['cit']
        for m in (literal(s,c) or [])+forma(c): er.append(f'{i}: {m}')
    print(os.path.basename(arq),cont,'| ERROS:',len(er)); [print('  ',e) for e in er]
    return er
def aplica(s,arqs=None):
    parcial=bool(arqs); arqs=arqs or sorted(glob.glob(os.path.join(R,'dados','revisao',s,'decisoes*.json'))); dec={}
    for a in arqs:
        if confere(s,a): sys.exit('corrija os erros antes de aplicar')
        for x in json.load(open(a,encoding='utf-8')): dec[x['id']]=x
    d=carrega(); T=[t for t in d['trechos'] if t['l']==s]; falta=[t['id'] for t in T if t['id'] not in dec]
    if parcial: T=[t for t in T if t['id'] in dec]; falta=[]
    if falta: sys.exit(f'faltam decisões para {len(falta)} trechos: {falta[:10]}')
    fora=json.load(open(FORA,encoding='utf-8')) if os.path.exists(FORA) else []; ja={x['id'] for x in fora}; sai=set()
    for t in T:
        x=dec[t['id']]
        if x['dec']=='fora':
            sai.add(t['id'])
            if t['id'] not in ja: fora.append({'id':t['id'],'tit':t['tit'],'f':t['f'],'cit':t['cit'],'motivo':x['motivo']})
            continue
        if x['dec']=='recorte': t['cit']=x['cit']
        for k in ('f','tit'):
            if x.get(k): t[k]=x[k]
        t['uso']='legenda'
    d['trechos']=[t for t in d['trechos'] if t['id'] not in sai]
    for q in d['indice'].values(): q['t']=[i for i in q['t'] if i not in sai]
    grava(d); json.dump(fora,open(FORA,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    m=json.load(open(MIT,encoding='utf-8')); open(MIT,'w',encoding='utf-8').write(json.dumps({k:[i for i in v if i not in sai] for k,v in m.items()},ensure_ascii=False,separators=(',',':')))
    c={'ok':0,'recorte':0,'fora':0}
    for x in dec.values(): c[x['dec']]+=1
    print(s,'aplicado:',c,'| ficam',len(T)-len(sai))
if __name__=='__main__':
    a=sys.argv[1:]
    if a[0]=='exporta': exporta(a[1],int(a[2]) if len(a)>2 else 60)
    elif a[0]=='confere': sys.exit(1 if confere(a[1],a[2]) else 0)
    elif a[0]=='aplica': aplica(a[1],a[2:])
