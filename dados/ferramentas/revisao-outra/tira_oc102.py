"""Tira o falso OC 10/2 (era cópia do OC 10/3; pedido do Arthur, 30/12). Ligações passam para o trecho igual do oc103."""
import json,re,sys,glob
civ=re.sub(r' (?=[.,;])','',re.sub(r'\s+',' ',open(sys.argv[1]).read()))
PAR={1:3,2:3,3:4,4:7,5:9,6:11,7:17,8:49,9:50,10:53,11:66,12:90,13:94,14:98,15:87,16:167,17:119,18:120,19:168,20:127,21:130,22:130,23:133,24:136,25:83,26:84,27:87,28:96,29:131,30:15}
J=json.load(open('src/trechos-livros.json'));T={t['id']:t for t in J['trechos']}
def pega(a,b):
    k=civ.index(a); return re.sub(r'\[\d+[a-z]?\] ','',civ[k:civ.index(b,k)+len(b)])
fo='C. G. Jung, OC 10/3 Civilização em transição — '+T['oc103:121']['f'].split(' — ',1)[1].rsplit(' (',1)[0]
C1='7.2. Sibilas, Profetas e a Voz Oracular do Inconsciente Coletivo'
nov=[dict(id='oc103:167',l='oc103',n=167,tit='A voz de Deus: a consciência como fator autônomo',cit='“'+pega('A consciência é em si um fator psíquico autônomo.','têm complexos e reações morais.')+'”',f=fo+' (§ 842)',cls=C1,anc='A consciência moral não obedece ao sujeito: como a “voz de Deus”, atravessa as intenções dele e força uma decisão desagradável, à maneira de um complexo autônomo.',uso='legenda'),
 dict(id='oc103:168',l='oc103',n=168,tit='A consciência como fenômeno mana e o arquétipo amoral',cit='“'+pega('Também a hipótese da vox Dei é uma exclamação subjetiva','prazer infame e cruel de vingança.')+'”',f=fo+' (§ 845)',cls=C1,anc='A reação moral é numinosa e arquetípica; o arquétipo, como a natureza e como Javé, é ambivalente, e só o ato do conhecimento lhe dá sentido moral.',uso='legenda')]
# os dois pedaços que o oc103 não tinha completam a legenda igual
t=T['oc103:3'];x=pega('Além dos fatos esquecidos,','processos internos ou externos.')
if x not in t['cit']: t['cit']='“'+x+' '+t['cit'][1:]
t=T['oc103:9'];x=pega('Por isso, não considero a influência do inconsciente','numa direção unilateral.')
if x not in t['cit'] and x[:60] not in T['oc103:10']['cit']: t['cit']=t['cit'][:-1]+' '+x+'”'
L=[t for t in J['trechos'] if t['l']!='oc102'];k=max(i for i,t in enumerate(L) if t['l']=='oc103')
J['trechos']=L[:k+1]+nov+L[k+1:]; J['livros'].pop('oc102')
json.dump(J,open('src/trechos-livros.json','w'),ensure_ascii=False,separators=(',',':'))
for f in('mitos','simbolos'):
    p=f'src/{f}-trechos.json';raw=open(p).read();M=json.loads(raw)
    for c,v in M.items():
        if isinstance(v,list):
            o=[]
            for i in v:
                if i.startswith('oc102:'): i=f"oc103:{PAR[int(i[6:])]}"; print(f,c,i,'(já tinha)' if i in v else '')
                if i not in o:o.append(i)
            M[c]=o
    s=json.dumps(M,ensure_ascii=False,indent=1 if '\n' in raw[:300] else None,separators=None if '": ' in raw[:300] else (',',':'))
    open(p,'w').write(s+('\n' if raw.endswith('\n') else ''))
for p in glob.glob('dados/trechos/*.json'):
    d=json.load(open(p))
    if isinstance(d,list) and d and d[0].get('l')=='oc103':
        json.dump([t for t in J['trechos'] if t['l']=='oc103'],open(p,'w'),ensure_ascii=False,indent=1);print('cópia',p)
for i in nov+[T['oc103:3'],T['oc103:9']]: print(i['id'],i['f'],i['cit'][:700],'~~',i['cit'][-500:])
