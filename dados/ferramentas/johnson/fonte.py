"""Prepara dados/fontes/johnson-{she,he}.txt a partir do texto embutido do PDF (pdftotext): tira avisos do site e notas de rodapé, põe -la/-lo no lugar de -Ia/-Io, separa palavras coladas e marca capítulos com ⟦s ...⟧.
Uso: python3 -I fonte.py she|he r.txt saida.txt"""
import re,sys
q=sys.argv[1]; L=[l.strip().replace('\x0c','') for l in open(sys.argv[2],encoding='utf-8')]
INI={'she':'O PAPEL DESEMPENHADO PELO MITO','he':'INTRODUÇÃO'}[q]
i=[k for k,l in enumerate(L) if l==INI][-1]; L=L[i+1:]
if q=='he':
    L=L[:next(k for k,l in enumerate(L) if l.startswith('Este é um trabalho de divulgação'))]
    R=[];k=0
    while k<len(L):                                                      # notas de rodapé: número sozinho na linha, até a última linha com (N. T.)/(N. A.)
        if re.fullmatch(r'\d{1,2}',L[k]):
            z=[j for j in range(k+1,min(k+9,len(L))) if re.search(r'\(N\. ?[TA]\.\)$',L[j])]
            fim=(z[0] if z else k)
            while fim+1<len(L) and re.search(r'\(N\. ?[TA]\.\)$',L[fim+1]): fim+=1
            print('nota:',' / '.join(L[k:fim+1])[:150]); k=fim+1; continue
        R.append(re.sub(r'(?<=[a-zà-ú])\d{1,2}(?=\W|$)','',L[k])); k+=1
    L=R
s='\n'.join(L).replace('PSIQ UÊ','PSIQUÊ').replace('Q UARTA','QUARTA').replace('Mercury o','Mercuryo')
s=re.sub(r'-I(?=[aoh])','-l',s)
s=re.sub(r'(?<=[áêíéôi])I(?=[ao]s?\b)','-l',s)                       # admiráIa
s=re.sub(r'\b(serve|contrapõe|dize|diz|causou|explicou|levou|pergunta|perguntei|decifrar|faz)(m?)(lhe)\b',r'\1\2-\3',s)
s=re.sub(r'\b(apaga|pode|Pode|mante[r]|protege[r]|abste[r]|agarra[r]|apodera[r]|da[r]|have[r]|contrapõem|have[r])se\b',r'\1-se',s)
s=re.sub(r'(?<=[a-zà-ú”"!?])([.,:;!?]["”]?)\d{1,2}(?=\s|$)',r'\1',s)  # chamadas de nota
for a,b in {'elementossombra':'elementos-sombra','característicaAfrodite':'característica-Afrodite','doamor':'do amor','estarapaixonado':'estar-apaixonado','ReiPescador':'Rei Pescador','ladoPsiquê':'lado-Psiquê','partePsiquê':'parte-Psiquê','naturezacarneiro':'natureza-carneiro','naturezaáguia':'natureza-águia','místicoreligioso':'místico-religioso','exempIo':'exemplo','seulado':'seu lado','ouviIo':'ouvi-lo','vêIo':'vê-lo','Iutas':'lutas','donzeIa':'donzela','felicídade':'felicidade','entrefeeling':'entre feeling','meiaidade':'meia-idade','fechos c todas':'fechos e todas','Cavaleiro- Vermelho':'Cavaleiro-Vermelho','contrareforma':'contra-reforma','ferida-Rei Pescador':'ferida-Rei-Pescador','entre cruzam':'entrecruzam','Ocupamo ':'Ocupamo-'}.items(): s=s.replace(a,b)
out=[]; cap='introdução'; out.append('⟦s introdução⟧'); nota=False
T={'she':{'I':'O nascimento de Psiquê','II':'A mocidade de Psiquê','III':'Eros','IV':'A confrontação','V':'Amor ou estar apaixonado','VI':'A despedida de Eros','VII':'O sofrimento de Psiquê','VIII':'As tarefas'},
 'he':{'I':'O Rei Pescador','II':'Parsifal','III':'Castidade','IV':'O Castelo do Graal','V':'Os anos estéreis','VI':'A Donzela Tenebrosa','VII':'A longa busca'}}[q]
for l in s.split('\n'):
    m=re.match(r'^([IV]+) - [A-ZÀ-Ú ]+$',l)
    if m: out.append(f'⟦s cap. {m[1]}, “{T[m[1]]}”⟧'); nota=False; continue
    if l=='EPÍLOGO': out.append('⟦s epílogo⟧'); nota=False; continue
    if len(l)>3 and l==l.upper() and re.search('[A-Z]{3}',l): nota=False; continue
    if re.match(r'^\d{1,2}\. ',l): nota=True; print('nota:',l); continue
    if not l: nota=False; continue
    if nota: print('     ',l); continue
    out.append(l+'¬' if l.endswith('-') and not l.endswith(' -') else l)
open(sys.argv[3],'w',encoding='utf-8').write('\n'.join(out)+'\n')
