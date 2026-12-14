# Índice Cruzado — como rodar de novo

Planilha (com OC 9/1, 12/12): https://docs.google.com/spreadsheets/d/1YTV_-yvJV86xQmqjjDqtAXsE7PFeP5ifUWjVUNI62kI
(A anterior, sem o OC 9/1, é 1azFW6_HawG8AZ63R6mWb8U-9WypeqbtVik5etrtshQY.)

1. Exportar como texto (Drive download_file_content, text/plain) os Docs de trechos: Dicionário Parte 1 (1n0qOecXPtq6kMaQ5epUYAzy9tmUz8d5XiN_R6GaR8g8), Parte 2 (1ckyNbGtQMIBAwnzV7B3keHBv1ADpCwtL7OZpnaHr7no) e O Homem e seus Símbolos (1rgp-LakUBVj2E7eiwGc_YsoDQP41kNVgn6_EzjH4VQs).
2. Usar src/acervo-ampliado.json (está no próprio repositório, ramo main).
3. `python3 -I indice_cruzado.py acervo.json dic1.txt dic2.txt homem.txt saida.xlsx oc91.txt` (precisa de openpyxl). O último argumento é opcional: a exportação do Doc do OC 9/1 (`1mEOruyF3aXRHmda__muwF5DsOGnWLbCaqZ8TofNmhC8`; cópia em `fontes/doc-trechos-oc9-1.txt`).
4. Subir o .xlsx para o Drive (create_file, convertendo para Planilhas) e trocar a planilha antiga, ou colar as abas.

Regras do script: liga só nome exato do verbete, plural/singular ou sinônimo seguro da lista ALIAS; palavras ambíguas (AMBIGUAS) nunca ligam. Verbetes novos entram sozinhos quando os trechos crescem.

Remissões pelo título (12/12): o script também liga palavras do título da obra a verbetes (coluna "Origem" = "Título da obra"), com a lista TITULO_FORA de exclusões (números, palavras genéricas, inglês que coincide com verbete, nomes de lugar).

Sentido de "homem" (12/12): nas obras, "homem" (Wikidata) é a figura masculina; liga só aos trechos em que "homem" = masculino (lista HOMEM_MASCULINO no script: O Homem 31, 337; OC 9/1 164, 212). Trechos sobre a humanidade ou o Homem Cósmico não entram nessa ligação.
Exclusões (12/12): títulos em que a palavra é metáfora, nome próprio ou falso cognato não ligam a obras (lista EXCLUIR no script; ex.: FACA ← "Faça-se a luz", AZUL ← "Barba Azul", DEUS ← "deus ex machina").

OC 12 (Psicologia e Alquimia): Doc de trechos `1jJvqmbJ45Fz0fLPjjruzisHjcuQxvBz5sb17mkaTIHM` (cópia em `fontes/doc-trechos-oc12.txt`); é o 7º argumento opcional do `indice_cruzado.py`. Gerador e conferência das citações: `ferramentas/gen_oc12.py <parte> <primeiro_trecho> <saida>`.

## Mandalas × OC 12
`cruzar_mandalas.py` liga as 994 mandalas do acervo (campo `tipo_mandala`) aos trechos do OC 12 pelos símbolos em comum (mandala, lótus, rosa, quadrado, centro, serpente, Buda, estupa…), com peso maior para símbolos raros. Saída: `planilhas/mandalas-oc12.csv` (até 4 trechos por obra).

Sinônimos de grafia (13/12/2026): `ferramentas/sinonimos-grafia.json` junta grafias do mesmo nome (Ganeça/Ganesha/Gaṇeśa, Xiva/Shiva, Héracles/Hércules, Minotauro/Minotaur…). O `norm()` do `indice_cruzado.py` troca cada variante pela forma canônica antes de cruzar; o texto dos trechos não muda. Pares ambíguos ficaram fora (in/yin, set/Seth, ra/re, psique/Psyche). Revisão ampla (124 grupos, candidatos por regra conferidos um a um): de 7.982 para 8.058 ligações (+76); títulos de obras ligados por palavra: 1.080 → 1.153. Gerado de novo em 14/12/2026 com os 124 grupos, o Livro dos Símbolos e o acervo atual: 8.539 ligações (nenhum par obra × trecho das versões anteriores se perdeu; conferido com as de 13/12). Regra nova: plural de verbete do Dicionário (cinzas, lágrimas) liga ao verbete do Dicionário, e expressão que só existe no Livro dos Símbolos (nascer do sol) não tira a ligação da palavra do Dicionário (SOL); teste de cruzamento: 662/1.167 com a 1ª obra ligada por símbolo (antes 634), 0 erros.
