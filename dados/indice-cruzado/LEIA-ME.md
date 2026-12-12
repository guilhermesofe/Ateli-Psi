# Índice Cruzado — como rodar de novo

Planilha: https://docs.google.com/spreadsheets/d/1azFW6_HawG8AZ63R6mWb8U-9WypeqbtVik5etrtshQY

1. Exportar como texto (Drive download_file_content, text/plain) os Docs de trechos: Dicionário Parte 1 (1n0qOecXPtq6kMaQ5epUYAzy9tmUz8d5XiN_R6GaR8g8), Parte 2 (1ckyNbGtQMIBAwnzV7B3keHBv1ADpCwtL7OZpnaHr7no) e O Homem e seus Símbolos (1rgp-LakUBVj2E7eiwGc_YsoDQP41kNVgn6_EzjH4VQs).
2. Baixar src/acervo-ampliado.json (branch claude/modest-bohr-vdkif5).
3. `python3 -I indice_cruzado.py acervo.json dic1.txt dic2.txt homem.txt saida.xlsx` (precisa de openpyxl).
4. Subir o .xlsx para o Drive (create_file, convertendo para Planilhas) e trocar a planilha antiga, ou colar as abas.

Regras do script: liga só nome exato do verbete, plural/singular ou sinônimo seguro da lista ALIAS; palavras ambíguas (AMBIGUAS) nunca ligam. Verbetes novos entram sozinhos quando os trechos crescem.

Remissões pelo título (12/12): o script também liga palavras do título da obra a verbetes (coluna "Origem" = "Título da obra"), com a lista TITULO_FORA de exclusões (números, palavras genéricas, inglês que coincide com verbete, nomes de lugar).
