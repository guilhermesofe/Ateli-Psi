import json,os,glob
B='dados/acervo-novos/'
SEL_COMMONS = {
'surrealismo': '''Q97190375 Q19883963 Q19883036 Q19883039 Q19883040 Q19887229 Q19928732 Q20816856 Q21712033 Q21713164 Q21713169 Q27668274 Q27955524 Q27955525 Q27968266 Q58022535 Q77477098 Q131631447 Q136748057 Q137805167
Q5095736 Q24572909 Q18245084 Q29351056 Q29736128 Q18239012
Q2663568 Q17986845 Q211293 Q98399009 Q50225924 Q18175799
Q1154410 Q593202 Q1628251 Q3054192 Q1607260 Q6703651 Q18005025 Q25443512 Q20108417 Q89455980 Q108514773
Q28110225 Q41793342 Q134106656 Q7736407 Q27960842
Q90602935 Q5418545 Q27615760 Q99203631 Q109608170 Q110826366 Q121508788
Q21711833 Q3685142 Q1943810 Q7042852 Q114503601 Q20272660 Q20189678 Q20192125 Q19914322 Q29696717 Q20816264 Q134884751 Q19882479 Q111797408
Q18663548 Q28563693''',
'surrealismo-2': '''Q22941086 Q28532596 Q110684681 Q110683463 Q28540181 Q97357937 Q65683944 Q109747801 Q20087529 Q20054071 Q59507032
Q60144024 Q20087552 Q44848921 Q119362783 Q124683949 Q106713760 Q100528757 Q131882318 Q19925398 Q27667303 Q28552928 Q28553931 Q124684321 Q124684406 Q124684425 Q124685435 Q124685442 Q3363223
Q22976979 Q117213448 Q117214337 Q117215186 Q142246420 Q122913233
Q164918 Q3339457 Q20816340 Q20816341 Q60462546 Q6753412 Q19882531 Q19883612 Q137739164 Q19883709''',
'surrealismo-3': 'Q65165244 Q109655267 Q141711420 Q141734656 Q141734664 Q141734582 Q141734718 Q141711035 Q141711042 Q141711057 Q142579517'}
EXCL = {'Q3054192','Q111797408','Q11913985','Q24965524','Q3138032','Q10301961','Q3539568','Q124651266','Q7305179','Q3858606'}
A=json.load(open('src/acervo-ampliado.json')); ja={o['q'] for a in A['artistas'].values() for o in a['obras']}
out={}; arts={}
for f in ['surrealismo-protegidos','surrealismo-protegidos-2','surrealismo-protegidos-3']:
    if not os.path.exists(B+f+'.json'): continue
    for o in json.load(open(B+f+'.json')):
        q=o.get('q')
        if not q or q in EXCL or q in out or not os.path.exists(B+'miniaturas/%s.webp'%q): continue
        if o.get('criador_wd') and o['criador_wd']!=o['artista'] and o['artista'] not in o['criador_wd']: print('CRIADOR?',o['artista'],o['criador_wd'],q); continue
        o['_fonte']=f; out[q]=o
for f,s in SEL_COMMONS.items():
    d=json.load(open(B+f+'.json'))
    for n,a in d['artistas'].items():
        arts[n]={k:v for k,v in a.items() if k!='obras'}
        for o in a['obras']:
            if o['q'] in s.split() and o['q'] not in out:
                o=dict(o); o['artista']=n; o['_fonte']=f; out[o['q']]=o
faltam=[q for s in SEL_COMMONS.values() for q in s.split() if q not in out]
print('faltam',faltam); print('já no acervo',[q for q in out if q in ja])
json.dump({'obras':out,'artistas':arts},open('/tmp/sel/cand.json','w'),ensure_ascii=False,indent=0)
import collections; print(len(out), collections.Counter(o['artista'] for o in out.values()))
