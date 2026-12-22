"""Liga os trechos dos livros novos aos mitos e símbolos (regra do Arthur, 15/12): só o trecho que narra ou interpreta
o mito ou o símbolo, nunca o que só cita a palavra de passagem. Só acrescenta; nunca tira ligação que já existe.
Uso: python3 -I dados/ferramentas/liga_trechos_livros_novos.py"""
import json,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
# sigla: {'mitos': {chave: [n do trecho, ...]}, 'simbolos': {...}}
LIG={
 'oc92':{
  'mitos':{'hermes':[10,41],'afrodite':[10,24],'persefone':[10],'heroi':[24],'androgino':[40,53],
           'self-mandala':[13,14,38,42,43,53]},
  'simbolos':{'sombra':[3,4,11,15,17,27,46,50],'mandala':[13,14,38,42,43,53],'peixe':[22,23,25,26,27,28,37],
              'serpente':[22,46,47],'ouroboros':[38],'pedra':[31,33,36,53],'agua':[35,43],'mar':[37],'escada':[28],'coroa':[39]}},
 'bach':{
  'mitos':{'narciso':[6,7,9,10,11],'eco':[9],'nekyia':[5,25,26,27],'dante':[26],'grande-mae':[22,30,32,34,35,36]},
  'simbolos':{'agua':[4,13,15,16,17,18,19,20,21,22,30,31,34,35,36,39,40,41,42,44,45,46,47,49,50],'espelho':[6,7,8],
              'narciso':[6,7,9,10,11],'olho':[12,13],'barco':[23,25,26,36],'mar':[32,43,44,47,48],'tempestade':[47],'arvore':[22]}},
 'oc161':{
  'mitos':{'quiron':[47],'self-mandala':[21,23,42,43,44]},
  'simbolos':{'chave':[15],'porta':[15],'peixe':[50],'serpente':[50],'sombra':[50]}},
 'nise':{
  'mitos':{'self-mandala':[23,33,45,46,47,72,93],'heroi':[65,68,69],'androgino':[44],'grande-mae':[8,64,83],'puer':[89]},
  'simbolos':{'mar':[20,68],'ilha':[20],'caverna':[24,28],'sombra':[38,39,40],'mascara':[36,38],'espelho':[37],'mandala':[47],
              'roma':[30],'arvore':[55],'pedra':[72,93],'sol':[68,72],'lua':[72],'fio':[64],'cavalo':[84],'heroi':[65,68,69],
              'crianca':[89],'torre':[4]}},
 'oc111':{
  'mitos':{'self-mandala':[16,20,21,24,32,34,35,45,47,48,49,55],'androgino':[23,47],'hermes':[46],'nekyia':[44],'grande-mae':[24]},
  'simbolos':{'mandala':[16,20,24,32,34,45,47,49,55],'sombra':[28,29,31,37],'agua':[46,52,53],'pedra':[46,48],'ilha':[38],'mar':[38],'rosa':[24]}},
 'vfa':{
  'mitos':{'saturno':[42],'androgino':[30],'heroi':[11],'self-mandala':[11,12,15,53,60]},
  'simbolos':{'saturno':[42],'jardim':[42],'velho':[42],'mandala':[12],'crianca':[15],'fogo':[15],'sombra':[21,23,36,44,60],
              'pedra':[43],'passaro':[38],'serpente':[38],'espada':[20,32],'caminho':[31,32],'estrela':[50],'heroi':[11]}},
 'oc182':{
  'mitos':{'self-mandala':[12,16,76,78,95,98,101,104,154,213],'heroi':[62,78],'graal':[142,192],'parsifal':[142],'hermes':[148],'puer':[150],'androgino':[147,154,195]},
  'simbolos':{'estrela':[193],'mandala':[12,16,76,78,95,98,101,104,154,213],'sol':[152,153,193],'lua':[152,153,193],'arvore':[155],'flor':[156],'sombra':[12,14,67,150,163,181,202,203,217],'peixe':[163],'ouroboros':[32],'mae':[62,188],'anjo':[69,87],'agua':[85,86,149,194],'montanha':[149],'serpente':[97,110,193],'pedra':[110,175,192,195],'fogo':[126],'cruz':[130],'crianca':[140]}},
 'kat':{
  'mitos':{'puer':[23],'eros-psique':[27],'sisifo':[28],'self-mandala':[31],'hermes':[69]},
  'simbolos':{'crianca':[23],'lua':[29],'agua':[21],'mascara':[42],'sombra':[51],'asas':[69],'balanca':[69],'espada':[69],'arvore':[67,74],'flor':[74],'passaro':[75]}},
 'kal':{
  'mitos':{'nekyia':[18,52],'self-mandala':[59],'heroi':[63],'grande-mae':[71]},
  'simbolos':{'montanha':[11],'neve':[11],'porta':[12],'boi':[12],'floresta':[13],'tempestade':[13],'arvore':[13,20],'banho':[22],'agua':[22],'olho':[22],
              'vinho':[52],'pao':[53],'danca':[62],'crianca':[70],'templo':[71],'casa':[91]}},
 'vfp':{
  'mitos':{'puer':[1,2,4,5,7,8,10,11,12,14,17,20,22,25,26,27,28,31,33,36,39,42,44,48,50,55,57,58,59,62,64,65,75,78,79,83,84,88,89,90,91,93,94,96,97,101,105,108,111,112,113,117,121,146],'heroi':[14,15,21,49,105,116,119],'grande-mae':[15,16,37,46,47,92,94,112,115,116,118,138,142],'self-mandala':[56,86,123],'quiron':[85],'icaro':[111,112],'nekyia':[106],'senex':[126],'saturno':[134],'apolo-dioniso':[141,142],'eros-psique':[145],'psique':[145]},
  'simbolos':{'asas':[3],'serpente':[13,15,21,63,64,68,70,83,85,98,137],'crianca':[25,26,57,59,64,78,79],'mae':[15,16,42,46,69,92,94,112,115,118,138],'lobo':[36,37,120,121,138,139,140],'arvore':[46,47,48,49,91,94,122,142,143],'rosa':[56,89],'mandala':[56],'fogo':[60],'montanha':[91],'estrela':[98,102],'ouroboros':[98],'casa':[99],'caminho':[105],'sol':[106,134],'esfinge':[115,117],'cavalo':[122],'saturno':[134],'caverna':[134],'cruz':[142],'vinho':[142]}},
 'edi':{
  'mitos':{'self-mandala':[2,3,5,8,15,27,100],'puer':[11,16,22],'babel':[10,14,23,24,29,41,49,51],'icaro':[10,26,43,44,45,90,91],'heroi':[20],'hera':[48],'cain-abel':[68,94],'dante':[71]},
  'simbolos':{'mandala':[2,5,8,15,27,55],'circulo':[2,8,14,15,55],'mae':[61],'floresta':[71],'livro':[72],'montanha':[74],'passaro':[80],'pao':[80],'quadrado':[2,100],'barco':[98],'cruz':[2,14],'ouroboros':[5],'serpente':[5,11,30],'nudez':[32],'fogo':[38,48,91],'asas':[44,90,91],'sol':[46,93],'espiral':[7],
              'jardim':[13,27,37,39,98],'arvore':[27,31,33,34],'crianca':[11,14,15,16,18,19,73],'relogio':[25],'ampulheta':[25]}},
 'kast2':{
  'mitos':{'grande-mae':[29,31]},
  'simbolos':{'arvore':[30,31]}},
 'kast':{
  'mitos':{'nekyia':[30,31,32,33,34,35,36],'cain-abel':[13],'hera':[47],'self-mandala':[27]},
  'simbolos':{'sombra':[1,2,3,7,8,9,10,11,12,22,24,43,45],'mascara':[4,6],'fio':[20],'cavalo':[38],'olho':[35],
              'estrela':[32],'coroa':[31],'ovo':[31],'mandala':[27]}},
}
T={t['id'] for t in json.load(open(os.path.join(R,'src','trechos-livros.json')))['trechos']}
for tipo in ('mitos','simbolos'):
    p=os.path.join(R,'src',f'{tipo}-trechos.json'); D=json.load(open(p)); novos=0
    for sig,L in LIG.items():
        for chave,ns in L[tipo].items():
            assert chave in D,(tipo,chave)
            for n in ns:
                i=f'{sig}:{n}'; assert i in T,i
                if i not in D[chave]: D[chave].append(i); novos+=1
    json.dump(D,open(p,'w'),ensure_ascii=False,separators=(',',':'))
    print(tipo,'+',novos)
