"""Prepara a fonte: EPUB descompactado (OC 11/5, Vozes Nobilis, 2011) -> dados/fontes/oc11-5.txt (⟦c capítulo⟧, ⟦s seção⟧, ⟦§ nº⟧ e um parágrafo por linha).
As chamadas de nota e as próprias notas saem. Uso: python3 -I fonte.py <pasta text do epub> <fonte.txt>"""
import re,sys,glob,html,os
N=[f for f in sorted(glob.glob(os.path.join(sys.argv[1],'part00*.html'))) if re.search(r'part00(05_split|0[6-9]|1[01])',f)]
out=[];cap='';chamadas=0
for f in N:
    s=open(f,encoding='utf-8').read(); s=s[s.index('<body'):]
    for m in re.finditer(r'<(h[1-6]|p|div|blockquote|li)\b([^>]*)>((?:(?!<(?:h[1-6]|p|div|blockquote|li)\b).)*?)</\1>',s,re.S):
        tag,at,x=m[1],m[2],m[3]
        if re.match(r'\s*\[(\d{1,2}[a-z]?|\*)\]\.?\s',re.sub(r'<[^>]*>','',x)) and tag!='h1': continue  # nota
        x,k=re.subn(r'<span class="callnota[^"]*">.*?</span>|<sup[^>]*>.*?</sup>','',x,flags=re.S); chamadas+=k
        t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]*>','',re.sub(r'<br[^>]*>',' ',x)))).strip()
        if not t: continue
        if tag=='h1': 
            if t!=cap: cap=t; out.append(f'⟦c {t}⟧')
            continue
        if tag[0]=='h': out.append(f'⟦s {t}⟧'); continue
        q=re.match(r'\[(\d{3}|1\.0\d\d)\]\s*(.*)',t)
        if q: out.append('⟦§ '+q[1].replace('.','')+'⟧'); t=q[2]
        out.append(t)
open(sys.argv[2],'w',encoding='utf-8').write('\n'.join(out)+'\n'); print(len(out),chamadas)
