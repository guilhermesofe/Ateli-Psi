import re,json,glob,unicodedata,os
def n(s): return re.sub(r'[^a-z0-9 ]',' ',unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower())
pages={}
for f in sorted(glob.glob('taschen/txt/p*.txt')):
    pages[int(re.findall(r'\d+',os.path.basename(f))[0])]=open(f,encoding='utf-8',errors='ignore').read()
# pp 1-46 from user transcription
t=open('taschen-transc.txt').read()
for m in re.finditer(r'Página \d+ \(p\. (\d+)\)\n(.*?)(?=Página \d+ \(p\. \d+\)|\Z)',t,re.S):
    p=int(m.group(1))
    if p<47: pages[p]=pages.get(p,'')+m.group(2)
verb=None; caps=[]
for p in sorted(pages):
    txt=pages[p]; lines=[l.strip() for l in txt.splitlines() if l.strip()]
    for i,l in enumerate(lines[:8]):
        if i>0 and re.fullmatch(r"[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç\-]+(?:[ /][a-záéíóúâêôãõçA-Z\-]+){0,3}",l) and lines[i-1].isupper() and len(l)<35:
            verb=l.upper(); break
    txt2=re.sub(r'\n(?=\d{1,2}[\.\s]\s*[A-ZÁ-Ú«])','\n\n',txt)
    MED=r'(óleo|pintura|gravura|fotografia|escultura|aguarela|relevo|madeira|bronze|têmpera|tela|papel|pedra|manuscrito|impressão|mármore|cerâmica|marfim|ouro|tapeçaria|mosaico|fresco)'
    for para in re.split(r'\n\s*\n',txt2):
        para=' '.join(para.split())
        if len(para)>50 and (re.match(r'^\d{1,2}[\.\s]\s*[A-ZÁ-Ú«]',para) or (re.search(MED,para,re.I) and re.search(r'\d{3,4}',para) and re.search(r'(França|Itália|Alemanha|Espanha|EUA|Egipto|Índia|Japão|China|Países Baixos|Inglaterra|Bélgica|Holanda|Áustria|Suíça|Noruega|Rússia|México|Grécia|Roma|Irão|Tibete|Nepal|Polinésia|Austrália|Escócia|Suécia|Dinamarca|Peru|Canadá|Brasil)',para) and len(para)<900)):
            caps.append({'p':p,'verbete':verb,'leg':para})
json.dump(caps,open('taschen-legendas.json','w'),ensure_ascii=False,indent=0)
print(len(caps)); from collections import Counter; print(len({c['verbete'] for c in caps}))
