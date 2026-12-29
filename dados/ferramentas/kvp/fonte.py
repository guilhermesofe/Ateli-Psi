"""Limpa o PDF de Abandonar o papel de vítima (Verena Kast, Vozes 2022).
Entrada: PDF digital (boa qualidade). Saída: dados/fontes/kast-vitima.txt com ⟦p N⟧ e ⟦s seção⟧.
Já rodado; fonte pronta em dados/fontes/kast-vitima.txt.
Uso: python3 -I fonte.py <pdf> <saida.txt>"""
import re,sys,subprocess,os
if len(sys.argv)<3: print(__doc__); sys.exit(1)
raw=subprocess.check_output(['pdftotext','-layout',sys.argv[1],'-'],text=True)
lines=raw.split('\n')
out=[];pg=0
CAPS={'Qual é o meu tema?','Barba Azul: a superação da dinâmica entre vítima e agressor',
      'Agressão e raiva','Raiva e angústia','A agressão projetada e a identificação com o agressor',
      'A fuga para a grandiosidade','Vítima e sombra de vítima',
      'O agressor, a vítima e os complexos','O conceito dos complexos',
      'Ser ignorado como tema de complexo','O episódio de complexo',
      'O complexo como constelação de vítima e agressor',
      'A transformação dos complexos','Rumpelstiltskin – ou: como lidar com a grandiosidade',
      'Nem vítima nem agressor Viver a própria vida','Agradecimentos'}
SUBS={'Barba Azul – o conto','O tema de vítima e agressor','Como sair da posição de vítima',
      'A identificação com a morte como o destruidor indestrutível','A consequência',
      'Fantasias de raiva','Agressão como redefinição de limites','Reações típicas à raiva',
      'Raiva e impotência','Complexos como focos de desenvolvimento',
      'Imaginar situações-chave','Intervenção de crise por meio da imaginação de um episódio de complexo',
      'Desistir da identificação com agressores','Aceitar sentimentos de culpa',
      'Representar com criatividade','Desenvolver-se onde o complexo não está','A restrição',
      'Rumpelstiltskin – o conto','A demanda excessiva da grandiosidade','O sacrifício da grandiosidade'}
for l in lines:
    l=l.strip()
    if not l: continue
    m=re.match(r'^(\d+)$',l)
    if m:
        n=int(m.group(1))
        if 7<=n<=180:
            pg=n; out.append(f'⟦p {n}⟧'); continue
    if l in CAPS or l in SUBS:
        out.append(f'⟦s {l}⟧')
    out.append(l)
with open(sys.argv[2],'w',encoding='utf-8') as f:
    f.write('\n'.join(out)+'\n')
print(f'{len(out)} linhas, última página {pg}')
