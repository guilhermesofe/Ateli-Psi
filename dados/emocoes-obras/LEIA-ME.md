# Emoções das obras

`emocoes-obras.json` é uma lista única com 7083 obras: as 7081 do acervo ampliado mais 2 curadas do app que não estão no ampliado.

- `emocoes`: "Artista|título" → 0 a 3 emoções, da lista fechada em `dados/AGENTE-EMOCOES.md`. Lista vazia quando o texto da obra não sustenta nenhuma emoção.
- `indice_ampliado`: número da obra no acervo ampliado, na ordem artistas→obras, a partir de 1.
- `indice_obras`: posição em `window.OBRAS`, a partir de 0. Cada uma das 221 curadas (`data.js` + `acervo.js`) aparece uma vez só. As 219 que também estão no ampliado têm os dois índices; 114 delas foram encontradas à mão, porque lá estão com outro título.
- Doze pares "Artista|título" se repetem no acervo. Nesses pares, a chave leva o número da obra entre colchetes, por exemplo "X|Y [123]".
- Nas séries sem descrição (thangkas que só trazem o número de inventário, pranchas de alquimia digitalizadas), tirei as marcações feitas por regra de tipo, e essas obras ficaram vazias.

## Regra para obras novas
Toda obra que entrar no acervo daqui em diante segue o mesmo caminho: lista única (sem duplicar; casar à mão quando o título vier noutra língua), 0 a 3 emoções pelo sentido, Índice cruzado com os sinônimos de grafia e cruzamento no app. Detalhes em `dados/SCRIPT-PROXIMO-CLAUDE.md`, em "Regras do usuário".
