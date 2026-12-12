# Como rodar o descritivo das obras no Google Colab

Arquivo: `descritivo_obras_colab.ipynb` (nesta mesma pasta).

1. Baixe o arquivo `.ipynb`.
2. Abra https://colab.research.google.com, menu **Arquivo > Fazer upload de notebook** e escolha o arquivo.
3. Gere a chave do Gemini em https://aistudio.google.com/apikey (*Create API key*).
4. No Colab, clique na chave 🔑 da barra esquerda (**Secrets**), crie `GEMINI_API_KEY`, cole a chave e ligue **Notebook access**.
5. **Ambiente de execução > Executar tudo**. Autorize o acesso ao Drive quando ele pedir.
6. A primeira rodada faz 50 obras (troque `LIMITE_NESTA_RODADA` para mais depois). Se cair, rode tudo de novo: ele continua de onde parou.
7. Os resultados ficam em `Meu Drive/AteliePsi_descritivo/`. Traga `elementos_verificados.csv` e `nao_confirmados.csv` para o projeto.

## O que o caderno faz
- Lê as ~7 mil obras do acervo (obras já trabalhadas no app vão primeiro).
- Para cada obra, o Gemini pesquisa com a Busca Google e devolve elemento, onde está, significado, verbete provável, link e um trecho literal da página.
- O caderno abre cada link e procura o trecho. Só entra em `elementos_verificados.csv` o que for achado na página. Link inválido, página que não abre ou trecho que não aparece vão para `nao_confirmados.csv`, com o motivo.
- Nenhuma linha leva marca de "não verificado".

## Custos e limites
- Comece com 50 obras e confira o gasto em https://aistudio.google.com/usage antes de aumentar.
- Se aparecer erro 429, aumente `PAUSA`.
