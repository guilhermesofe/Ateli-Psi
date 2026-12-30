"""Limpeza mecânica dos trechos dos livros da outra sessão: hífen de quebra de linha,
espaços repetidos, espaço antes de pontuação e chamadas de nota coladas.
Só mexe em sujeira de extração; nenhuma palavra do livro muda."""
import re,json,collections
LIV='kim sti kvp ksm nec rjp faa ens fsv krm jwe bpe bpf deh jab sfg'.split()
CLI=set('se lo la los las me te lhe lhes nos vos no na nas o a os as ei á ão emos'.split())
W=r"[A-Za-zÀ-ÿ]"
def vocab(D):
    c=collections.Counter()
    for t in D:
        if t['l'] not in LIV and t['l']!='sfg': c.update(w.lower() for w in re.findall(W+r"+(?:-"+W+r"+)*",t['cit']))
    return c
def limpa(s,l,V):
    s=re.sub(r'\s+',' ',s)
    def h(m):
        a,b=m[1],m[2]; j=(a+b).lower(); k=(a+'-'+b).lower()
        if V[k]>V[j]: return a+'-'+b
        if V[j]: return a+b
        if b.lower() in CLI: return a+'-'+b
        return a+b
    if l!='sfg':
        s=re.sub(r'('+W+r'+)- ('+W+r'+)',h,s)
        s=re.sub(r' +([,;:.!?](?!\.))',r'\1',s)
    # chamadas de nota
    if l=='sti': s=re.sub(r' ?\[ ?\d+/? ?\]','',s)
    if l in('kvp','kim','ens','jwe','jab','ksm'):
        s=re.sub(r'(?<=[a-zà-ÿ”"»)])(\d{1,3})(?=[\s,.;:!?)”—]|$)','',s)
        s=re.sub(r'(?<=[a-zà-ÿ”"»)][.,;:!?])(\d{1,3})(?=[\s”]|$)','',s)
    return s.strip()
