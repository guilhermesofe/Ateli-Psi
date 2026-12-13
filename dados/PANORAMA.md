# PANORAMA — Ateliê Psi (estado em 13/12/2026)

Visão de todo o programa, juntando os branches que andaram em paralelo. Leia antes do `HANDOFF.md` de cada branch.

## 1. O que é o programa

App para Windows (Tauri: HTML/CSS/JS em `src/`, Rust em `src-tauri/`) que transforma textos de psicologia analítica em posts de Instagram com arte, sempre com a mesma identidade visual. Telas principais: Ateliê (texto → temas → direção de arte → obras → roteiro → prompts do Gemini), Acervo, Jung (biblioteca local com OCR e busca de frases), Montagem, Feed e Agenda.

Dados que o app já embute: `src/acervo-ampliado.json` (7.081 obras, ~96 artistas, Wikidata), `src/acervo.js` e `src/data.js` (obras curadas, temas, símbolos), `src/taxonomia.json` (Árvore Taxonômica: 10 eixos, ainda **sem o Eixo XI**), `src/banco.json` (situações, mitos, fases, citações curtas; gerado por `tools/banco/build.py`).

**O banco de dados de conteúdo (pasta `dados/`) ainda não entra no app.** Os trechos, os Cruzamentos e o Índice Cruzado serão integrados só no final, quando o usuário pedir o instalador. Todo push no branch do app dispara o GitHub Actions que compila o instalador, por isso nada foi enviado para lá.

## 2. Branches

| Branch | O que tem | Última atualização |
|---|---|---|
| `main` | Snapshot de 12/12: Dicionário só até o Trecho 944 | 12/12 |
| `claude/modest-bohr-vdkif5` | **O app** (código, acervo, instalador) | 12/12 21:41 |
| `claude/inspiring-ramanujan-8dd14v` | Dicionário completo (2.076), *O Livro dos Símbolos* (Taschen, Blocos 01–07, Trechos 1–291), Eixo XI na Árvore Mestre, patches pendentes para o app (`dados/pendente-app/`: prefixos e sufixos) | 13/12 01:05 |
| `claude/funny-ride-kjqthh` | OC 9/1 (370 trechos) e OC 12 (544 trechos) concluídos, Índice Cruzado final (Dicionário 2.076 + O Homem 355 + OC 9/1 + OC 12), mandalas × OC 12, sinônimos de grafia, teste de cruzamento. PR #3 aberto | 13/12 01:10 |
| `claude/hopeful-mccarthy-to3kx3` | Este: trechos sincronizados com os Docs em 13/12 e este panorama | 13/12 |

Antes de gerar o instalador, juntar tudo num só lugar (merge de `inspiring-ramanujan` e `funny-ride` no `main`, resolvendo `HANDOFF.md`, `parse_trechos.py` e os JSON dos trechos, que mudaram nos dois).

## 3. Livros de trechos

| Livro | Trechos | Situação | Onde está o JSON mais novo |
|---|---|---|---|
| *O Homem e seus Símbolos* | 355 (260 legenda / 95 base) | concluído | este branch |
| *Dicionário de Símbolos* (Chevalier & Gheerbrant) | 2.076 (2.065 legenda / 11 base), Blocos 01–220, ABELHA a ZODÍACO + Blocos 215–220 de recuperação | concluído | este branch (Docs de 13/12) |
| OC 9/1 — *Os Arquétipos e o Inconsciente Coletivo* | 370 (225 / 145) | concluído; 34 trechos antigos a conferir à mão | `funny-ride` |
| OC 12 — *Psicologia e Alquimia* | 544 | concluído | `funny-ride` |
| *O Livro dos Símbolos* (Taschen/ARAS) | 291 | em andamento; próximo: Bloco 08 (Criaturas Primordiais), Trecho 292 | `inspiring-ramanujan` |

Conferência de 13/12 (`parse_trechos.py` nos Docs exportados): numeração contínua, sem duplicatas nem campos vazios nos três Docs do Dicionário e de *O Homem*.

Observações:
- O Doc Parte 2 do Dicionário tem ~1,47 milhão de caracteres, o dobro do limite prático de 750 mil (regra 7 do HANDOFF). Não acrescentar mais nada nele.
- No Doc Parte 2 entrou a grafia "taóístas" (o certo é "taoístas") 7 vezes, nos verbetes MONTANHA e MORCEGO (âncoras, cruzamentos e uma citação). Corrigir no Doc.

## 4. Pendências

1. *O Livro dos Símbolos*: Blocos 08 em diante.
2. OC 9/1: conferir 34 trechos antigos no PDF.
3. Piloto Gemini + Arts & Culture: Grupos 12–14.
4. Índice Cruzado: rodar de novo quando *O Livro dos Símbolos* avançar; conferir ligações falsas dos trechos 387–544 do OC 12.
5. App (só no final): Eixo XI em `src/taxonomia.json`; patches de prefixos e sufixos; integrar trechos, Cruzamentos e Índice Cruzado; Juízo Final com ano 1600 (certo: 1536–1541); Dürer, "Melancolia I" provavelmente em 6.1.
6. Decisão do usuário: plano de cruzamentos do Dicionário como eixo entre os livros.
