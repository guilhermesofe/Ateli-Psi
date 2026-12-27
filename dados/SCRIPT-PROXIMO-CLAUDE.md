> **Histórico (13–16/12).** A passagem atual está no topo do `dados/HANDOFF.md`, seção 0. As pendências listadas aqui embaixo não valem mais.

# Roteiro para o próximo Claude — Ateliê Psi

Cole este arquivo inteiro no começo da nova conversa.

## Regras do usuário (obrigatórias)
- Responda SEMPRE em português.
- Projeto: app Tauri (Windows) que transforma textos junguianos em posts de Instagram com obras de arte. Base de dados em `dados/`.
- Repositório `guilhermesofe/ateli-psi`.
  - **Ramo único: `main`** (desde 14/12/2026). Tem o app (`src/`, `src-tauri/`, `ferramentas/`) e os dados (`dados/`) juntos.
  - Trabalhe só no `main`; não crie branches. Antes de cada push: `git pull --rebase origin main`, depois `git push origin main`.
  - **Push não gera mais instalador.** O instalador só é gerado quando o usuário pedir: Actions → "Instalador Windows" → Run workflow no `main` (ou `gh api -X POST repos/guilhermesofe/Ateli-Psi/actions/workflows/instalador.yml/dispatches -f ref=main`), ou ao criar uma tag `v*`.
  - Mudanças no app vão direto em `src/` (não há mais patches; os antigos 0001–0044 foram todos aplicados e a pasta `dados/pendente-app/` foi apagada em 14/12, fica só no histórico do git).
  - Histórico dos patches do app (0001–0044, todos aplicados; antes pendentes: gravação junta e aspas penduradas, cores da obra com contraste APCA, limpezas, Arte obra-ou-cor e partes da lâmina; 0038 emoção só com prova e sem sentidos; 0039 voltar/avançar em toda navegação, conta-gotas com mira e lupa, variações das cores sólidas; 0040 motor oculto de 679 vivências no cruzamento; 0041 vivências casam na ordem e sem falso "casa"≈"casamento"; 0042 imagens do Wikimedia com fila e nova tentativa no erro 429; 0043 instalador usa primeiro o cache da tarefa diária "Dados das obras" (ramo main, roda todo dia, mantém o cache vivo)); 0044 (aplicado no `main` em 14/12): bordas com prévia, editor troca de lâmina e copia/cola entre lâminas, trava total, marcar publicado, ordem dos rascunhos no Feed. Restante da auditoria: `dados/SCRIPT-AUDITORIA-RESTANTE.md`. Testes: `dados/ferramentas/testes-app/`. Mais `correcoes-acervo.md`.
- O Google Drive também deve ser atualizado (pasta `1OeKgeUhRRl33OKor2FxLgrMnrIPVK31R`). Arquivos que você mesmo criou e que foram substituídos vão para a lixeira.
- Citações sempre literais, mantendo a grafia de Portugal (edição Taschen).
- Obs. editorial só em 4 casos:
  1. político;
  2. grego omitido ou transliterado;
  3. erro do livro corrigido;
  4. homossexualidade (nunca como legenda).
- Trabalhe em blocos paralelos (agentes em segundo plano) quando der.
- **Toda obra nova que entrar no acervo, a partir de agora, segue a mesma regra das 7.083 que já estão:**
  1. Entra na lista única do acervo, sem aba nem lista separada. Se já existir, com o mesmo título ou com outro título ou idioma, não se duplica: a obra é casada à mão com a que já está.
  2. Recebe de 0 a 3 emoções pelo sentido da obra, da lista fechada de `dados/AGENTE-EMOCOES.md`, em `dados/emocoes-obras/emocoes-obras.json`. Nada de marcar por regra de tipo de obra: sem texto que sustente, fica vazia.
  3. Entra no Índice cruzado (`dados/indice-cruzado/indice_cruzado.py`), com os sinônimos de grafia de `dados/ferramentas/sinonimos-grafia.json`.
  4. Passa a valer no cruzamento do app (`src/emocoes-obras.json` e `src/trechos-livros.json`, patch 0013): palavras, temas, emoções, símbolos e Índice, do que mais cruza para o que menos cruza.
  O mesmo vale para trechos novos de livros: classe da árvore mestre e entrada no Índice e em `src/trechos-livros.json`. (As emoções dos trechos saíram do app em 15/12; não marcar mais.)
- Mais contexto: `dados/HANDOFF.md` e `dados/PANORAMA.md`.

## Já feito
- Livro dos Símbolos completo: 1134 trechos. Doc no Drive: `1FQxjmfzyNEPMwYgIchxcAT9ESxpFNtBAlrn01qON1QM`.
- Eva Heller, *A Psicologia das Cores*:
  - trechos (154) e acordes cromáticos em `dados/cores/acordes-heller.json` (194 da pesquisa e 60 em prosa);
  - Doc no Drive: `13o7bjkUnRmU1rg30U6AdTQDGAO6BAyR0ZtDOQodH9ps`.
- Índice Cruzado inclui o Livro dos Símbolos. Planilha no Drive: `1fFOYfTP1f2XrjvjCK8BB-82d8jmXNXejNhjgfhibIDI`.
- Emoções por contexto (0 a 3 por trecho) em `dados/emocoes/*.json`, para todos os livros. O guia está em `dados/AGENTE-EMOCOES.md`. Saíram do app em 15/12; ficam só como histórico.
- Patches do app (todos aplicados no `main`; a pasta foi apagada em 14/12):
  - 0001–0002: prefixos e sufixos;
  - 0003: Acordes cromáticos no Ateliê e no topo da Montagem e do editor;
  - 0004: quadro "Editar a lâmina" compacto;
  - 0005: negação na detecção de emoções ("já não sinto raiva");
  - 0006: botões centralizados;
  - 0007: o número "obras no acervo" do Início passa a contar o acervo ampliado, que antes mostrava 221.

## Pendente, em ordem
1. ~~**Revisar as emoções de O Homem e seus Símbolos e da OC 9/1:**~~ Cancelado: as emoções dos trechos saíram do app em 15/12.
   - Arquivos: `dados/emocoes/o-homem-e-seus-simbolos-1-355.json` e `dados/emocoes/os-arquetipos-oc9-1-1-370.json`.
   - A primeira passada leu só o começo das citações. Reler cada trecho com a citação INTEIRA e a âncora, em fatias de 15 a 25, e corrigir seguindo `AGENTE-EMOCOES.md`.
2. **Emoções das obras do acervo:** veja a seção "Script das obras" abaixo.
3. **Seletor de post como "Cartão do post"** (patch 0008). O usuário já escolheu esse modelo.
   - O seletor fica no topo do Ateliê (lista suspensa e "Novo post") e da Montagem (lista suspensa e status).
   - Trocar por um cartão com:
     - miniatura da 1ª lâmina;
     - primeira frase do post;
     - data e status como etiqueta colorida;
     - setas ‹ › para passar de post;
     - um clique que abre a lista com miniaturas.
   - Mostrar capturas de tela ao usuário (Playwright).
4. ~~**Sugestão de trechos no app pela emoção escolhida**, usando `dados/emocoes/`.~~ Cancelado: as emoções dos trechos saíram do app em 15/12.
5. **No final, quando o usuário pedir:** gerar o instalador (Run workflow de "Instalador Windows" no `main`). Mostrar capturas das telas antes.

Como fazer patches:
- Não há mais patches: mude `src/` direto no `main` (ramo único) e teste com `dados/ferramentas/testes-app/`.

Fim de todo commit:
```
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

---

## Script das obras (emoções pelo contexto)

**Objetivo:** marcar cada obra do acervo com 0 a 3 emoções, pelo que ela significa (cena, história, mito, crítica, atmosfera). Não vale escolher pela palavra solta no título.

**Fonte:**
- `src/acervo-ampliado.json` do `main`, com cerca de 7081 obras em `artistas[nome].obras[]`.
- Campos úteis: `t` (título), `en`, `a` (ano), `d` (descrição), `r` (o que retrata), `critica`, `resumo_wiki`, `pal` (paleta), `desc`.
- Inclua também as obras curadas (`OBRAS` em `src/` do app, 221).

**Lista fechada:** as mesmas 49 emoções de `dados/AGENTE-EMOCOES.md`. Use só esses nomes, escritos exatamente assim.

**Como ler cada obra:**
1. Leia o título, o que retrata, a descrição, a crítica e o resumo, por inteiro.
2. Pergunte: que emoção a cena encena ou desperta em quem olha? Use o mito ou a história (por exemplo, Pietà → Luto; Anunciação → Encantamento, Esperança) e a atmosfera descrita pela crítica.
3. A paleta só serve para desempatar, nunca como critério principal.
4. Paisagens, naturezas-mortas e retratos sem carga clara podem ficar com `[]` ou com uma emoção de atmosfera (Paz, Melancolia, Encantamento).
5. Se o texto da obra for pobre (só título e ano), use o que você sabe com segurança da obra. Na dúvida, deixe `[]`.

**Divisão:** blocos de cerca de 300 obras por agente, em paralelo. Cada agente:
- primeiro faz `git fetch origin main && git reset --hard FETCH_HEAD`;
- usa uma subpasta própria no scratchpad;
- lê as obras em fatias de 20 a 30.

**Saída:** `dados/emocoes-obras/<ini>-<fim>.json`, no formato:
```json
{"fonte": "acervo-ampliado", "faixa": [ini, fim],
 "emocoes": {"<Artista>|<título>": ["Luto", "Amor"], "...": []}}
```
A ordem das obras é a de `artistas` → `obras` no JSON, com índice global começando em 1.

**Conferência em Python antes do commit:**
- só nomes da lista;
- no máximo 3 por obra;
- nenhuma obra da faixa faltando;
- nenhuma emoção repetida na mesma obra.

**Commit:** só o arquivo do bloco, direto no `main` (sem branch): `git pull --rebase origin main` e `git push origin main`.
