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
