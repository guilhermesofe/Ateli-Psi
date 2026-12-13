# OC 12 (Psicologia e Alquimia): como continuar

Este guia é para a próxima sessão do Claude que for continuar o trabalho. Leia tudo antes de começar.

## Onde estamos (12/12/2026)
- **Repositório e branch:** `guilhermesofe/Ateli-Psi`, branch `claude/funny-ride-kjqthh`. O PR #3 já está aberto; não abra outro.
- **Feito: OC 12 COMPLETA.** Partes 01–10, §§ 1–566, 544 trechos (último: 544, § 565). Omitidos por regra: §§ 494–495 (lembrança familiar), § 539 (boato sobre o Templo de Jerusalém), trechos políticos dos §§ 503, 557, 559, 562–563 e o colapso de Nietzsche (§ 559, dado de saúde).
- **Doc no Google:** `1jJvqmbJ45Fz0fLPjjruzisHjcuQxvBz5sb17mkaTIHM`, título "Ateliê Psi — Trechos do OC 12 (Psicologia e Alquimia)".
- **Faltam:** nada. Próximos passos: rodar o Índice Cruzado com as Partes 09–10, conferir ligações falsas dos trechos 387–544 e atualizar a planilha de teste do cruzamento.

| Parte | §§ | Conteúdo |
|---|---|---|
| 04 | 191–260 | II.3.B, sonhos de mandala (continuação) |
| 05 | 261–331 | Fim de II.3.B, II.3.C (visão do relógio do mundo, § 139+) e II.3.D (símbolos do si-mesmo, §§ 323–331) |
| 06 | 332–400 | III.1 (conceitos básicos) e III.2 (natureza psíquica da obra) |
| 07 | 401–446 | III.3 (a obra) e III.4 (*materia prima*) |
| 08 | 447–515 | III.5 (paralelo lapis-Cristo); pode virar duas Partes |
| 09 | 516–566 | III.6 (unicórnio) e Epílogo |

O mapa completo de capítulo para § sai deste comando:

```bash
grep -n "^[0-9A-F]\. " fontes/oc12.txt | head -40
```

Os parágrafos aparecem no texto como `[123]`.

## Regras (definidas pelo usuário, obrigatórias)
1. **Citação literal do livro**, com `[...]` nos cortes. Nada de paráfrase.
2. **Uso:** `legenda` (frase curta e forte, que serve de legenda de obra) ou `base` (texto de apoio).
3. **Obs. editorial** em quatro casos:
   - trechos políticos;
   - grego omitido ou transliterado;
   - erro de digitação do livro corrigido (vai no FIX/OBS, ver abaixo);
   - homossexualidade (nunca como legenda).
4. **Privacidade:** a Parte II analisa sonhos de um paciente. Entram **só as imagens simbólicas**. Nada de família, irmã, doença mental, psicose ou dados de saúde.
5. **Nada "não verificado".** O que não se confirma vai para uma lista à parte, nunca para o Doc.
6. **Classificação Taxonômica:** só classes que existem na Árvore Mestre (lista em `ferramentas/classes-arvore-mestre.txt`). Se nenhuma serve, escreva `SEM ENCAIXE (motivo curto)`. **Nunca invente classe.** Isso já aconteceu uma vez e teve de ser corrigido.
7. Respostas ao usuário em pt-BR, diretas, com tabela curta. Ao fim de cada Parte, pergunte se segue.

## Formato de cada trecho (no Doc)
```
Trecho NN — título curto
Fonte: C. G. Jung, OC 12 — <capítulo> (§ N)
Classificação Taxonômica: <classe da Árvore Mestre>
Âncora editorial (Ateliê Psi): <uma frase>
Uso: legenda|base
Citação: "…"
Obs. editorial: … (opcional)
```
Cada Parte começa com "Parte NN (§§ a–b — tema)" e "Total da Parte NN: X trechos — L legenda e B base." O gerador faz isso sozinho.

## Como fazer uma Parte (passo a passo)
1. **Ler os §§** em `fontes/oc12.txt`, o texto extraído do MOBI. Escolher uns 30–40 trechos.
2. **Escrever no gerador** `ferramentas/gen_oc12.py`, acrescentando uma entrada em `PARTES`:
   ```python
   4:("§§ 191–260 — Os mandalas nos sonhos (continuação)",[
   ("título", II3, 191, "classe exata", "âncora", L, "citação literal [...] continuação"),
   ...
   ]),
   ```
   - `L` = legenda e `B` = base.
   - As constantes de capítulo ficam no topo do arquivo (I, II1, II2, II3). Para a Parte III, crie constantes novas, por exemplo `III1='III. As ideias de salvação na alquimia — 1. Os conceitos básicos da alquimia'`.
   - **Erro de digitação do livro:** acrescente ao `FIX` o par {texto corrigido: forma do livro} e ao `OBS` a nota. Assim o conferidor aceita a forma do livro e o Doc mostra a correção com Obs.
3. **Gerar e conferir.** O segundo número é o primeiro trecho da Parte:
   ```bash
   python3 ferramentas/gen_oc12.py 4 102 /tmp/p04.txt
   ```
   - A saída precisa ser `ERROS: []`. O conferidor normaliza o texto e compara cada pedaço entre `[...]` com `fontes/oc12.txt`.
   - Confira também se todas as classes estão em `classes-arvore-mestre.txt`.
4. **Montar o Doc completo:** as 8 primeiras linhas de `fontes/doc-trechos-oc12.txt` (o cabeçalho) e depois as Partes 1..N, cada uma gerada com o gerador. Os primeiros números são 1, 29, 67, 102, 152, 201, 253, 323, 387, 475. O resultado substitui `fontes/doc-trechos-oc12.txt`.
5. **Google Doc:**
   - Crie um Doc novo com o Drive `create_file` (`contentMimeType: text/plain`, `base64Content: sha256:<hash>:<caminho>`) e o mesmo título.
   - Mande o Doc antigo para a lixeira com `trash_file`.
   - Atualize o id neste arquivo e em `indice-cruzado/LEIA-ME.md`.
6. **JSON e MD dos trechos:**
   ```bash
   sed -e 's/^Parte \([0-9]*\) (/Bloco \1 — (/' -e 's/Citação:/Citação completa:/' fontes/doc-trechos-oc12.txt > /tmp/parse.txt
   ```
   ```bash
   python3 ferramentas/parse_trechos.py /tmp/parse.txt "Psicologia e Alquimia (OC 12)" trechos/psicologia-e-alquimia-oc12.json trechos/psicologia-e-alquimia-oc12.md
   ```
7. **Índice Cruzado (cerca de 10 minutos).** Precisa do acervo, que está no branch `claude/modest-bohr-vdkif5`, arquivo `src/acervo-ampliado.json`, e das exportações do dicionário (`dic1.txt`, `dic2.txt`) e de O Homem e seus Símbolos (`homem.txt`).
   - Elas estão em `ferramentas/entradas-indice/`.
   - Comando:
     ```bash
     python3 indice-cruzado/indice_cruzado.py <acervo.json> dic1.txt dic2.txt homem.txt saida.xlsx fontes/doc-trechos-oc9-1.txt fontes/doc-trechos-oc12.txt
     ```
   - **Confira as falsas ligações** dos trechos novos: para cada trecho, quais elementos o ligaram. Metáforas como "pelo" (preposição), "casa", "árvore", "igreja" (a instituição) devem ser excluídas no dicionário `EXCLUIR["oc12"]` de `indice_cruzado.py` (formato `{nº do trecho: {"palavra"}}`). Depois rode de novo.
   - Copie a saída para `indice-cruzado/indice-cruzado-acervo.xlsx` e gere os CSVs:
     ```bash
     python3 ferramentas/xlsx2csv.py indice-cruzado/indice-cruzado-acervo.xlsx planilhas indice-cruzado
     ```
   - **Atenção:** o xlsx2csv cria `indice-cruzado-ligações.csv`, com acento e quebras CRLF. Renomeie para `indice-cruzado-ligacoes.csv` e converta para LF (`sed -i 's/\r$//'`).
8. **Mandalas × OC 12:**
   ```bash
   python3 -I indice-cruzado/cruzar_mandalas.py <acervo.json> fontes/doc-trechos-oc12.txt planilhas/mandalas-oc12.csv
   ```
   Ponto fraco conhecido: o trecho 31 (chapéu) aparece em demasia.
9. **Commit e push** em `claude/funny-ride-kjqthh`.

## Pendências abertas
- A planilha do Índice no Drive (`1YTV_-yvJV86xQmqjjDqtAXsE7PFeP5ifUWjVUNI62kI`) está desatualizada. Foi oferecida a atualização; o usuário não respondeu.
- Avaliar se o trecho 31 deve sair do cruzamento de mandalas.
- O dicionário não tem verbetes VALQUÍRIA, VAU nem NORNAS.
