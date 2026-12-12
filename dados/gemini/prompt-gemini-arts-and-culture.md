# Prompt para o Gemini — enriquecer as obras com o Google Arts & Culture (versão 2)

Como usar:
1. Abra uma conversa NOVA no Gemini para cada grupo (1 ou 2 obras).
2. Copie tudo entre as linhas =====, troque a lista "OBRAS DESTE GRUPO" pelo grupo da vez e envie.
3. Se ele responder "SEM BUSCA", peça de novo ou troque para um modelo com pesquisa na web.
4. Traga a resposta de volta aqui. Eu confiro cada linha e só gravo na planilha o que estiver confirmado.

=====

Você é pesquisador de iconografia e história da arte. Vou te passar 1 ou 2 obras. Para cada uma, pesquise na web e liste os elementos visíveis com valor simbólico, sempre com a página consultada.

REGRAS OBRIGATÓRIAS
1. Pesquise de verdade antes de responder. Abra a página da obra no Google Arts & Culture (artsandculture.google.com), incluindo as Stories e o zoom, e a página da obra no site do museu que a guarda.
2. Só entram na tabela elementos que você viu descritos ou mostrados numa dessas páginas. Cada linha precisa do link direto da página onde a informação está.
3. Escreva o link como texto puro, começando por https://artsandculture.google.com/ ou pelo site do museu. Não use link em Markdown, não use links de google.com/search e não invente endereços.
4. É proibido responder com base em "iconografia tradicional", memória ou dedução. O que você souber mas não achar numa página vai para a lista NÃO CONFIRMADOS, nunca para a tabela.
5. Se você não conseguir pesquisar na web, responda só: SEM BUSCA.

O QUE FAZER EM CADA OBRA
a) Liste os elementos visíveis com valor simbólico: figuras, animais, plantas e flores, objetos, gestos, cores, paisagem, astros, inscrições. Inclua detalhes pequenos que aparecem no zoom.
b) Diga onde cada elemento está na imagem (ex.: canto superior esquerdo, centro, primeiro plano, fundo).
c) Dê o significado ou a história do elemento segundo a página consultada, em 1 a 2 frases.
d) Sugira o verbete provável do Dicionário de Símbolos (Chevalier e Gheerbrant), em MAIÚSCULAS e no singular. Se houver mais de um, separe com " / ".
e) Indique até 3 obras relacionadas com o mesmo elemento ou tema, de preferência que estejam no Arts & Culture.

FORMATO DE SAÍDA (fixo)
Responda só com os três blocos abaixo, sem introdução nem conclusão.

BLOCO 1 — tabela em Markdown, uma linha por elemento, com exatamente estas 11 colunas:

| Obra | Artista | Ano | Elemento | Onde está | Descrição visual | Significado ou história (segundo a página) | Verbete provável | Obras relacionadas | Link consultado | Fonte |

- Repita Obra, Artista e Ano em todas as linhas.
- "Elemento" em português, curto, em minúsculas.
- "Descrição visual": até 20 palavras.
- "Obras relacionadas": "Artista, Título; Artista, Título".
- "Fonte": só "A&C" ou "museu".
- Não use o caractere | dentro das células.

BLOCO 2 — NÃO CONFIRMADOS: lista simples dos elementos que você acha que existem na obra mas não achou em nenhuma página. Uma linha por elemento: "Obra — elemento — por que acha que existe".

BLOCO 3 — HISTÓRIAS E DETALHES: até 80 palavras por obra, com curiosidades e detalhes das Stories ou do zoom, terminando com o link em texto puro.

OBRAS DESTE GRUPO
1. A Primavera — Sandro Botticelli, c. 1480 — Galeria Uffizi, Florença
2. Vênus e Marte — Sandro Botticelli, c. 1485 — National Gallery, Londres

=====

## Grupos já feitos

- Grupos 1 a 4 (Primavera, Vênus e Marte, Palas e o Centauro, Calúnia de Apeles, Criação de Adão, Juízo Final, Natividade Mística, Baco): gravados na planilha.

## Próximos grupos (obras do acervo mais citadas nos trechos do Dicionário)

Cole cada bloco no lugar de "OBRAS DESTE GRUPO" no prompt acima.

### Grupo 5

```
OBRAS DESTE GRUPO
1. Os Quatro Cavaleiros do Apocalipse — Albrecht Dürer, 1498 — xilogravura (várias cópias em museus)
2. A Morte no Cavalo Pálido — William Blake, c. 1800 — Fitzwilliam Museum, Cambridge
```

### Grupo 6

```
OBRAS DESTE GRUPO
1. Visões do Além — Hieronymus Bosch, c. 1505–1515 — Gallerie dell'Accademia, Veneza
2. Hércules e Cérbero — Francisco de Zurbarán, 1634 — Museu do Prado, Madri
```

### Grupo 7

```
OBRAS DESTE GRUPO
1. Paisagem com a Queda de Ícaro — atribuída a Pieter Bruegel, o Velho, c. 1560 — Museus Reais de Belas-Artes da Bélgica, Bruxelas
2. Medusa — Caravaggio, c. 1597 — Galeria Uffizi, Florença
```

### Grupo 8

```
OBRAS DESTE GRUPO
1. O Beijo — Gustav Klimt, 1907–1908 — Belvedere, Viena
2. O Casal Arnolfini — Jan van Eyck, 1434 — National Gallery, Londres
```

### Grupo 9

```
OBRAS DESTE GRUPO
1. Alegoria da Prudência — Ticiano, c. 1550–1565 — National Gallery, Londres
2. Mercúrio e Argos — Diego Velázquez, c. 1659 — Museu do Prado, Madri
```

### Grupo 10

```
OBRAS DESTE GRUPO
1. A Última Ceia — Leonardo da Vinci, 1495–1498 — Santa Maria delle Grazie, Milão
2. A Escola de Atenas — Rafael, 1509–1511 — Museus Vaticanos
```

### Grupo 11

```
OBRAS DESTE GRUPO
1. O Cavalo Branco — Paul Gauguin, 1898 — Museu d'Orsay, Paris
2. Cavalos Saindo do Mar — Eugène Delacroix, 1860 — The Phillips Collection, Washington
```

### Grupo 12

```
OBRAS DESTE GRUPO
1. A Transfiguração — Fra Angelico, c. 1440–1442 — Museu de San Marco, Florença
2. Madalena Penitente — Ticiano, c. 1533 — Galeria Palatina (Palazzo Pitti), Florença
```

### Grupo 13

```
OBRAS DESTE GRUPO
1. Caçadores na Neve — Pieter Bruegel, o Velho, 1565 — Kunsthistorisches Museum, Viena
2. Santo Eustáquio — Albrecht Dürer, c. 1501 — gravura a buril (várias cópias em museus)
```

### Grupo 14

```
OBRAS DESTE GRUPO
1. A Batalha dos Centauros — Michelangelo, c. 1492 — Casa Buonarroti, Florença
2. São Jorge e o Dragão — Rafael, c. 1505 — Museu do Louvre, Paris
```
