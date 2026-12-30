# Testes automáticos do app (Playwright)

São testes de interação: abrem o app num Chromium, clicam e conferem o resultado. A rede externa fica cortada; as imagens vêm de `src/obras-hd/` e de `ph.webp`.

## Como rodar
```bash
cd dados/ferramentas/testes-app
node mont4.js            # usa ../../../src (o app do próprio repositório)
```
- Sem `APP`, testa o `src/` do próprio repositório (ramo `main`). Para testar outra cópia: `APP=/caminho/src node mont4.js`.
- O Playwright e o Chromium já vêm instalados no ambiente; não instale outra versão.
- Rode um teste por vez: em paralelo, este ambiente às vezes não roda o segundo grupo.

## O que cada um confere
| Teste | Confere |
|---|---|
| `uni.js` | Legenda: sugestões numa lista só, filtros, "Ver todos", leitura do texto dentro da Curadoria; sem acordes, anotações nem "Corrigir português" |
| `lm.js` | Janela ✦ Sugestões da lâmina: grupos, Usar/Acrescentar, busca ao digitar, Esc, botão na Montagem |
| `fmt.js`, `fmt2.js` | Formato (Carrossel/Post único) só na Arte; trocar não apaga legenda nem lâminas; "Texto da imagem" no post único |
| `passos.js` | Montagem passo a passo em todos os modelos |
| `ref.js` | Obra levada ao post não apaga a legenda escrita à mão; citação entra com a referência |
| `aud.js` | Qualidade de imagem, gravação ao fechar, desfazer/refazer, temas seguindo a legenda, quebra equilibrada, histórico leve do editor, ímã, cópias de segurança |
| `ficha2.js` | Ficha única com dois botões; "Novo post" vai à Legenda; "Levar para a Arte" |
| `cop.js` | Nenhum botão de copiar em 8 telas |
| `mont.js`, `mont4.js` | Todos os botões da Montagem sem erro; o texto atualiza a lâmina; formatação só no editor |
| `novo.js` | Bordas com prévia (inclusive em lâmina editada); abas de lâmina e Ctrl+C/Ctrl+V no editor; publicar e trava total; publicado no Início; ordem dos rascunhos no Feed |
| `feed.js` | Arrastar rascunhos no Feed |

**Resultado esperado:** o último item impresso de cada teste é `[]`, ou seja, nenhum erro de página.

## Pasta `2712/` (27/12/2026)
Cada teste sobe o próprio servidor (`base.js`); basta `node dados/ferramentas/testes-app/2712/<teste>.js`.

| Teste | O que confere |
|---|---|
| `sA.js` | Editor: texto, camadas, desfazer, rascunho ao fechar, Concluir, Cancelar |
| `sB.js` | Legenda → Publicar → Agenda → Início → Feed; cópia de segurança com arquivo errado |
| `tranca.js escrever\|arte\|montagem\|publicar` | Post trancado não muda |
| `ref.js` | Trecho na legenda com aspas e Referências; o que é copiado é igual à tela |
| `insta.js` | Preparar e abrir o Instagram (ponte do Windows simulada) |
| `bak.js` | Cópias diárias e "antes de restaurar" |
| `b4.js` | Busca da Biblioteca por Enter e por clique |
| `imp.js <livro>`, `rei.js <epub>` | Importar, buscar, reabrir, remover; "Ler de novo" com falha |
| `pub.js` | Importar posts publicados: juntar, ordenar, gravar |
| `series.js 0 5`, `series.js 5 10`, `series-feed.js` | Estilo de cada série; marcar e sugerir série no Feed |
| `mem.js` | Memória na abertura |
| `cr.js <tela>` | Robô que clica nos controles de uma tela |
| `2712/ordem.js`, `2712/pesq.js`, `2712/entende.js`, `2712/abas.js` | Pesquisa: o que vem na frente; Biblioteca e Acervo na tela; erros de escrita, pedidos ("o que é…"), autor + assunto, aspas e assuntos de hoje |
| `2712/edreal.js` | Editor de imagens com o mouse: cantos, giro, desfazer rápido, recorte inteligente, texto novo |
| `2712/salved.js` | Salvamento do editor por aba, lâminas, Story e Reels, disco falhando, duas janelas |
| `2712/layout.js` | Modelos de lâmina, letras, editor igual à prévia, telas em três tamanhos de janela, borda, feed lateral |
| `2712/botoes.js` | Clica em todos os botões de uma tela (`node botoes.js <grupo 1-19> [segundos]`) e lista os que dão erro ou não fazem nada |
| `2712/escolher.js` | Janela "Escolha o que levar": texto literal, destinos, post trancado |
| `2712/previa-mouse.js` | Prévia ao passar o mouse: mostra, volta e não grava nada |
| `2712/gemini.js` | Caminho do Gemini (`node gemini.js <1-4>`): pedidos em português, copiar, trazer, chave, erros, imagens que acompanham a lâmina; programa e Google imitados |
| `2712/obras.js` | Botões de obras (`node obras.js <1-5>`): cada um abre a obra certa e faz o que diz, com internet simulada e sem ela |
| `2712/mosaico.js` | Mosaico: parte da obra em cada quadro |
- `2712/vinculos.js <1-2>`: vínculos trecho ↔ mito/símbolo ↔ obra, nos dados e na tela.
