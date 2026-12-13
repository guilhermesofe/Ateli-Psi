# Emoções das obras

- `emocoes-obras.json`, um arquivo só. Em `acervo_ampliado`: as 7081 obras de `src/acervo-ampliado.json`, na ordem artistas→obras, numeradas a partir de 1. Cada arquivo traz `emocoes` ("Artista|título" → lista) e `indice` (chave → número global). Doze pares "Artista|título" se repetem no acervo e levam o número entre colchetes, por exemplo "X|Y [123]".
- Em `obras_curadas`: as 163 obras de `window.OBRAS`.
- 0 a 3 emoções por obra, da lista fechada em `dados/AGENTE-EMOCOES.md`. Lista vazia quando o texto não sustenta nenhuma emoção.
- Nas séries sem descrição (thangkas só com número de inventário, pranchas de alquimia digitalizadas), as marcações por regra de tipo foram retiradas e as obras ficaram vazias. Em 6301–6900 só ficaram as marcações feitas obra a obra.
