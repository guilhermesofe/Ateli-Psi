"""Confere que um livro novo só acrescentou: trechos, Índice, mitos e símbolos dos outros livros ficam iguais.
Uso: python3 -I confere_livro.py <sigla> [commit de antes]   (sem commit: compara com o HEAD; rodar antes de gravar o commit)"""
import json,subprocess,sys
import os;R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','');S=sys.argv[1]
def old(p): return json.loads(subprocess.check_output(['git','-C',R,'show',(sys.argv[2] if len(sys.argv)>2 else 'HEAD')+':'+p]))
def new(p): return json.load(open(R+p))
p='src/trechos-livros.json';a,b=old(p),new(p)
assert a['trechos']==[t for t in b['trechos'] if t['l']!=S]; assert a['sinonimos']==b['sinonimos']
assert a['indice'].keys()==b['indice'].keys()
for k,v in a['indice'].items():
    w=dict(b['indice'][k]); w['t']=[x for x in w['t'] if not x.startswith(S+':')]; assert w==v,k
for q in ('mitos','simbolos'):
    x,y=old(f'src/{q}-trechos.json'),new(f'src/{q}-trechos.json')
    assert {k:[i for i in v if not i.startswith(S+':')] for k,v in y.items()}==x
assert len({t['id'] for t in b['trechos']})==len(b['trechos'])
print('ok',len(b['trechos']),len(b['livros']))
