# Como fazer um Bloco de O Livro dos Símbolos (guia para agentes em paralelo)

Você recebe: número do Bloco N, intervalo de páginas do OCR (pi–pf) e a seção do livro. Faça só o seu Bloco.

## Onde está cada coisa
- Imagens das páginas: PDFs em partes de 100 pp. em `/tmp/claude-0/s/727220742928/scratchpad/tas/` (nome termina em `-001-100.pdf`, `-101-200.pdf` … `-801-808.pdf`). **Página do PDF = número do OCR** (`=== p. N ===` em `fontes/livro-dos-simbolos.txt`); página impressa ≈ OCR − 1 (confira o número no rodapé da imagem e use sempre a impressa na Fonte). Ex.: OCR p. 241 → arquivo `-201-300.pdf`, página 41: `pdftoppm -f 41 -l 41 -r 110 -gray -png ARQ saida` e leia a PNG com a ferramenta Read.
- Texto do OCR (não revisado): `fontes/livro-dos-simbolos.txt`.
- Classes válidas: `arvore-taxonomica-mestre.txt` (Eixos I–XI). Use o texto exato do ramo (ex.: `5.5. Catábase (Descida ao Limbo), Noli Me Tangere, Ressurreição e Assunção`). Constantes prontas em `ferramentas/taschen_base.py`. Nunca invente classe; se nada servir: `SEM ENCAIXE (motivo)`.
- Acervo do app: `/tmp/claude-0/s/727220742928/scratchpad/acervo-ampliado.json` (`artistas → nome → obras[] → t`, `en`, `a`). Procure obras com o mesmo símbolo do verbete.
- Exemplos do formato: `ferramentas/taschen_blocos.py` (B8 e B9, no fim do arquivo).

## O que entregar
1. `ferramentas/taschen_bNN.py` (NN com 2 dígitos), assim:
```python
from taschen_base import *
IMG_X = '1. Legenda da imagem do livro [fora do acervo]; 2. Obra = no acervo: Artista, Título (ano)'
L = [
 T('VERBETE', 'p. 240', 'Título curto e evocativo', 'explicação', C55,
   'Âncora editorial: por que o trecho importa para o acervo.',
   'símbolos, mitos; acervo: Artista, Título (ano)',
   'Citação LITERAL copiada da imagem da página, com [...] nos cortes.',
   img=IMG_X),
]
BLOCO = (NN, 'Seção do livro: PRIMEIRO a ÚLTIMO verbete', 'páginas impressas', L)
```
   - `tipo`: `explicação`, `poesia`, `mito` ou `legenda de imagem`. `uso`: `legenda` (frase curta e imagética) ou `base` (teórico); padrão `legenda`.
   - 3 a 5 trechos por verbete (os mais fortes e imagéticos). `img=` só no primeiro trecho de cada verbete, com as legendas das imagens daquele verbete.
   - Cruzamentos: símbolos e mitos relacionados e obras do acervo com o mesmo símbolo (`acervo: Artista, Título (ano)`). Obra citada que não está no acervo leva `[fora do acervo]`.
2. **Citação literal, conferida na imagem** (ortografia do livro, português europeu). Nada de paráfrase. Nada "não verificado".
3. Depois de escrever o arquivo, rode em `ferramentas/`:
   - `python3 corrige_fonte.py NN pi pf` (troca o OCR errado pelo texto conferido; leia o relatório e corrija qualquer `RESTO:` à mão na fonte);
   - `python3 gen_taschen.py NN 1 0 /tmp/bNN.txt` — tem de terminar com `ERROS: []`. (A numeração final dos trechos é feita depois, na junção.)
4. Privacidade e ética: nada de dados de pacientes; trechos políticos, sexualidade explícita ou linguagem datada só com `Obs. editorial` ou ficam de fora.
5. Faça commit só de `ferramentas/taschen_bNN.py` e `fontes/livro-dos-simbolos.txt` (mensagem: `Livro dos Símbolos: Bloco NN (…)`). Não mexa em outros arquivos. Não faça push.
6. No relatório final: nº de trechos, verbetes, obras do acervo usadas e qualquer dúvida.
