# Guia: emoções por trecho (pelo contexto)

> **Desativado em 15/12:** as emoções dos trechos saíram do app. Não marcar emoções em trechos novos. Este guia fica só como histórico.

Objetivo: para cada trecho de `dados/trechos/<livro>.json`, dizer quais emoções do app ele evoca **pelo sentido** (citação + título + âncora), não pela palavra.

## Lista fechada (use só estes nomes, exatamente assim)
Alegria, Gratidão, Esperança, Encantamento, Paz, Orgulho saudável, Amor, Saudade, Tristeza, Luto, Solidão, Vazio, Desamparo, Medo, Ansiedade, Pânico, Insegurança, Vergonha, Culpa, Raiva, Ressentimento, Indignação, Inveja, Ciúme, Nojo, Surpresa, Curiosidade, Confusão, Desejo, Tédio, Cansaço, Coragem, Aceitação, Compaixão, Admiração, Melancolia, Angústia, Pertencimento, Rejeição, Confiança, Desconfiança, Impotência, Alívio, Ternura, Plenitude, Ambivalência, Arrependimento, Frustração, Nostalgia

## Regras
1. De 0 a 3 emoções por trecho, da mais forte para a mais fraca. Trecho só técnico ou descritivo, sem carga afetiva: lista vazia `[]`.
2. Pelo contexto: "não sente medo" não é Medo; "a serpente que renova a vida" pode ser Esperança sem a palavra aparecer. Pense: que emoção um leitor que se reconhece neste trecho está vivendo, ou que emoção o trecho fala/elabora?
3. Não invente: se a ligação for forçada, deixe de fora.
4. Leia os trechos em fatias (python, ~40 por vez, imprimindo número, título, âncora e citação) e vá gravando o resultado no arquivo a cada fatia, para não perder trabalho.

## Saída
`dados/emocoes/<nome-do-json-sem-.json>-<ini>-<fim>.json`:
```json
{"livro": "<campo livro do json>", "faixa": [ini, fim], "emocoes": {"1": ["Medo", "Coragem"], "2": [], ...}}
```
Todos os números da faixa devem estar presentes. No fim, confira com python: só nomes da lista, no máximo 3, nenhum número faltando. Commit só desse arquivo, sem push.
