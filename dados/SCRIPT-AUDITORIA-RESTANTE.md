# Roteiro para o outro Claude: o restante da auditoria técnica

Cole este arquivo inteiro no começo da conversa. Ele se basta: diz onde está tudo, o que já foi feito, o que falta e como provar que funcionou.

## 1. Regras do usuário (obrigatórias)
- Responda sempre em português.
- Repositório `guilhermesofe/ateli-psi`.
  - **Ramo único: `main`** (desde 14/12/2026). Tem o app (`src/`, `src-tauri/`, `ferramentas/`) e os dados (`dados/`) juntos.
  - Cada sessão nova do Claude recebe um ramo próprio (`claude/...`). Trabalhe nele e, no fim de cada etapa, junte no `main`: `git fetch origin main && git merge origin/main`, depois `git push origin HEAD:main` (e também no seu ramo).
  - **Push não gera mais instalador.** O instalador só é gerado quando o usuário pedir: Actions → "Instalador Windows" → Run workflow no `main` (ou `gh api -X POST repos/guilhermesofe/Ateli-Psi/actions/workflows/instalador.yml/dispatches -f ref=main`), ou ao criar uma tag `v*`.
  - Mudanças no app vão direto em `src/` (não há mais patches; os antigos 0001–0044 foram todos aplicados e a pasta `dados/pendente-app/` foi apagada em 14/12, fica só no histórico do git).
- **Nada genérico e nada sem fonte** nos textos de legenda e de lâmina. Toda frase sugerida tem livro e página ou parágrafo.
- Citações literais (grafia de Portugal da edição Taschen). "Obs." editorial só nos 4 casos de sempre:
  1. político;
  2. grego omitido ou transliterado;
  3. erro do livro corrigido;
  4. homossexualidade, nunca como legenda.
- Mostre capturas de tela das telas mudadas antes de qualquer instalador.
- "Faça muitos testes de interação." Teste clicando de verdade (Playwright), não só lendo código.
- Fim de todo commit:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  ```

## 2. Como o app funciona (o que você precisa saber antes de mexer)
- **Telas:**
  - Cada tela é `V.<nome>()` e devolve HTML em texto.
  - Dezenas de arquivos "embrulham" a tela anterior (`const _x = V.atelie; V.atelie = () => _x().replace(...)`).
  - A **ordem dos `<script>` no `index.html`** decide quem embrulha quem. Arquivo novo entra no fim.
  - Passos depois de desenhar a tela: `Promise.resolve(render()).then(() => setTimeout(fn, 0))`.
- **Estado:**
  - Tudo vive num `S` global, com `S.posts[]` e `P()` para o post aberto.
  - `save()` grava com atraso de 350 ms.
  - `kvLote()` (acabamento.js) grava post e imagens juntos, numa transação só.
- **Desenho:** `desenhar(cv, post, slot, escala)` é embrulhado por:
  - camadas da Montagem;
  - borda (arte.js e laminas.js);
  - arte editada (editor.js);
  - "arte velha" (arte.js, `sigLam`).
- **Editor:**
  - Estado em `ED` (`ED.doc.camadas`, `ED.sel`, `ED.post`, `ED.slot`).
  - Funções: `edMudou(true)` grava no histórico, `salvarArte()`, `fecharEditor()`.
  - A base vem de `_desenharBase`, sem borda.
- **Proteções que NÃO podem quebrar** (há teste para cada uma):
  - Legenda escrita à mão (`p.legendaManual`) nunca é sobrescrita (`gerarLegenda` guardado em qualidade.js).
  - A obra escolhida nunca é trocada por sugestão (`reTemas` e `fxEst` em ficha-enxuta.js).
  - Post trancado não muda por caminho nenhum (publicar.js: bloqueio na tela e uma "foto" que desfaz qualquer mudança).
  - Sem botão de copiar texto em lugar nenhum (montagem-enxuta.js).
  - Uma ficha só para a obra curada e a do acervo, com só dois botões: "Novo post a partir desta obra" e "Levar para a Arte".

## 3. Já feito (não refaça)
| Item da auditoria (`dados/auditoria-tecnica.md`) | Onde |
|---|---|
| Reamostragem `imageSmoothingQuality='high'` | qualidade.js (0033) |
| Gravar na hora ao minimizar ou fechar; `navigator.storage.persist()` | qualidade.js (0033) |
| Cópia diária com 7 dias e restauração no Perfil | qualidade.js (0033) |
| Desfazer do editor sem copiar imagens; desfazer do post inteiro (Ctrl+Z) | qualidade.js (0033) |
| Quebra de linha equilibrada | qualidade.js (0033) |
| Ímã: centro, terços, margens e outras camadas | editor.js (0033) |
| Gravação junta de post e imagens | acabamento.js (0034) |
| Aspas penduradas | acabamento.js (0034) |
| Paleta da obra em OKLab; cor do texto com contraste APCA | 0035 |
| Bordas com prévia; Ctrl+C/Ctrl+V entre lâminas; trava total; marcar publicado; ordem dos rascunhos no Feed | laminas.js e publicar.js (0044) |

## 4. O que falta, em ordem (um commit por item, no `main`)

### 4.1 Uma fonte só para o texto (P0)
- **Problema:** o texto existe em `p.texto`, `p.legenda`, `p.edLams`, `slides[i].texto` e na arte salva do editor. Valores calculados (temas lidos, emoções lidas) ficam gravados como se fossem escolha.
- **Fazer:**
  1. `p.legenda` é o documento e `slides[i].texto` é o texto da lâmina. `p.texto` passa a ser só leitura, calculado de `p.legenda` (mantenha o campo para compatibilidade, mas nunca escreva nele fora de um único lugar).
  2. Separe as escolhas do usuário em `p.escolhas = { temas, emocoes, simbolos, conceitos, obras }` e o que o programa lê em funções calculadas, memorizadas pela versão do post (`p._v++` a cada `save`).
  3. Faça a migração no carregamento, sem perder nada: os posts antigos copiam para `p.escolhas` o que hoje é escolha (`temasFix`, `emocoesSel`, `cur.add`).
- **Prova:**
  - os testes `ref.js`, `aud.js` e `fmt.js` passam;
  - um post antigo (use `bak:state:*`) abre igual;
  - digitar na legenda não altera escolhas fixadas.

### 4.2 Sair do HTML por regex, aos poucos (P1)
- Não reescreva tudo.
  1. Troque o `innerHTML` de `#view` por um *diff* (morphdom, ~5 KB, sem build). Assim foco, cursor e rolagem não se perdem ao redesenhar.
  2. Depois, um embrulho por vez vira opção da tela.
  3. Comece pelos que fazem `.replace` em HTML do Ateliê (mais de 19). Liste-os com `grep -n "V.atelie = " src/*.js`.
- **Prova:**
  - digitar na legenda, clicar num cartão de sugestão e voltar ao campo mantém o cursor;
  - nenhum teste quebra;
  - as telas ficam iguais nas capturas.

### 4.3 Motor de texto editorial (P1)
- Quebra por custo (Knuth-Plass simplificado): penaliza linha curta, viúva e rio. O ponto de partida é `quebrar` (app.js) e o embrulho em qualidade.js.
- Hifenização pt-BR pelos padrões de Liang (arquivo de padrões do TeX `hyph-pt`, embutido). Só em texto justificado ou caixa estreita; nunca em nome próprio.
- Escala modular 1,333 para rótulo, corpo e autor. Autor em versalete com espaçamento +60.
- "Caber na caixa": o texto encolhe até um mínimo legível e, abaixo disso, avisa.
- **Prova:**
  - capturas de 5 modelos com textos de 1, 2 e 4 linhas;
  - nenhuma linha com uma palavra só;
  - nenhum texto saindo da caixa.

### 4.4 Grade e guias no editor (P1)
- Guias opcionais (botão "Grade" no editor): 12 colunas, terços, seção áurea e cânone Van de Graaf (margens 2:3:4:6).
- O ímã continua com 6 px.
- Trava por camada (cadeado na lista de camadas) e agrupar/desagrupar.
- **Prova:** mover uma camada encaixa nas guias visíveis; uma camada travada não se move, nem com as setas.

### 4.5 Busca do acervo num Web Worker e grade virtualizada (P1)
- **Busca:**
  - O acervo tem 7.083 obras. A busca (`filtraAmp`, ampliado.js, e `sugerirObras`) vai para um Worker com índice invertido.
  - O índice é montado no build (`tools/`), por símbolo, arquétipo, autor, década, proporção e luminância.
- **Grade:** só cerca de 40 cartões no DOM, com `content-visibility:auto`.
- **Prova:** digitar na busca do Acervo não trava a tela; mostrar o tempo antes e depois.

### 4.6 Mapa de saliência e "espaço calmo" (P2)
- No build: variância local e bordas sobre a miniatura de cada obra. Guarde uma grade de 16 × 20 no acervo.
- O texto procura a zona calma.
- O recorte e o "Detalhe" evitam cortar rosto e figura.
- O panorama escolhe o deslocamento que não parte uma figura entre duas lâminas.
- **Prova:** capturas de 6 obras com o texto posto pelo programa, comparando antes e depois.

### 4.7 Filtro geométrico do acervo (P2)
- Proporção da obra × formato × número de lâminas.
- Exemplo: panorama de 5 lâminas pede obra com proporção ≥ 3:1 ou largura ≥ 5.400 px.
- Mostre na Arte só as obras que cabem e diga por que as outras não aparecem.

### 4.8 As três funcionalidades autorais (seção 4 da auditoria)
1. **Panorama com costura inteligente.** Usa o 4.6, com prévia animada do deslize do Instagram.
2. **Diagramação por cânone.**
   - Modelos definidos por relações, não por pixels.
   - Controles de "tensão" e "respiro" em vez de mover caixas.
3. **Leitura simbólica viva.**
   - Painel com uma linha que liga a obra ao texto.
   - Destaque do símbolo na pintura, pelo Índice cruzado.
   - **Só com fonte.**

## 5. Decisão pendente com o usuário
- O modelo **"Recorte"** muda o post inteiro para colagem (fundo e todas as lâminas), não só a lâmina escolhida. Pergunte ao usuário o que ele quer: que valha só para a lâmina escolhida, ou um aviso antes de mudar tudo.

## 6. Testes automáticos (use sempre)
- Ficam em `dados/ferramentas/testes-app/`; veja o `LEIA-ME.md` de lá.
- Rode todos antes de cada commit. Teste novo de cada item entra na mesma pasta.
