# HANDOFF — Ateliê Psi (para continuar em outra conta ou no Gemini)

Atualizado em 30/12/2026. **Comece pela seção 0**; o resto é o histórico detalhado, por assunto.

## 0. COMECE AQUI (passagem de 28/12/2026)

**Estado:** tudo o que foi feito está no `main`; nada ficou em outro branch nem pela metade. O app tem **78 livros e 11.986 trechos**, todos legenda. Último instalador: **1.0.157, de 30/12** (commit `0af5952`), com tudo até a revisão dos vínculos; ainda não testado no Windows do Arthur.

**Como trabalhar:** ler o `CLAUDE.md` (regras do Arthur). Só `main`; antes do push, `git pull --rebase origin main`. Instalador só quando pedirem: `gh api -X POST repos/guilhermesofe/Ateli-Psi/actions/workflows/instalador.yml/dispatches -f ref=main`. Responder em português, curto, primeiro o essencial, em palavras simples.

### Feito em 30/12
- **OC 17** no app (153 legendas) e **OC 11/3**, *O símbolo da transformação na missa* (`oc113`, 121 legendas).
- **Ligações a mitos e símbolos:** 36 gravadas como número e 3 a trechos que não existem foram tiradas; 653 a conferir em `dados/ligacoes-suspeitas.md` (filtro automático; não tirar sem o Arthur mandar). As 216 dos livros da outra sessão foram lidas uma a uma: parecer em `dados/ligacoes-parecer-outra-sessao.md` (14 certas, 26 em dúvida, 176 que não tratam do mito ou símbolo). As 176 foram tiradas a pedido do Arthur; as 26 em dúvida ficaram. Faltam ler as outras 228 ligações desses livros. Restam em `simbolos-trechos.json`/`mitos-trechos.json` 11 chaves sem página no app (Projeção, Anima, Animus, Self, Mana, Alquimia, Ísis e Osíris…): não aparecem em lugar nenhum.
- **Pesquisa, o que vem na frente:** palavras longas com só 5 letras iguais não contam mais como a mesma ("designação" ≠ "desigual"); duas ou três palavras que nenhuma obra tem juntas são buscadas pelo sentido; "sem" e afins não contam como assunto; autor, título de livro e grego funcionam na Biblioteca; símbolo com a palavra no nome vem primeiro. Teste: `node dados/ferramentas/testes-app/2712/ordem.js` (21 casos).

- **A busca entende o que foi escrito** (`src/busca-entende.js`, Biblioteca e Acervo): corrige erro de escrita e diz na tela o que procurou ("inconciente", "Rembrant"); tira o pedido em volta do assunto ("o que é a sombra", "frases sobre amor"); "o que Jung diz sobre casamento" e "kast sobre luto" procuram só nos livros do autor; entre aspas, só o texto exato; assuntos de hoje têm as palavras dos livros (burnout, impostor, redes sociais, ninho vazio, relacionamento tóxico…, lista em `_FRASES.unshift`); palavra rara nos livros usa também as próximas, com menos peso (`src/palavras-perto.json`, feito por `dados/ferramentas/busca-perto/faz.py` com vetores CC0; livro novo não exige refazer). No Acervo, ações na figura ("velho lendo", "mulher dormindo") e todas as palavras da frase. Teste: `2712/entende.js` (62 casos).

- **Busca, segunda rodada (30/12).** Biblioteca: o título e a âncora pesam mais; palavra vaga da frase ("sinto", "mundo", "ninguém", `_VAGAS`) não conta como assunto; a vivência mais próxima dá preferência aos trechos que falam dela (`_pistasDaVivencia`); raiz de 4 letras só casa com formas da palavra (`_FLEX`: brigo não é Brigit). Acervo: palavras em português acham títulos em inglês (`_EN_OBRA`); com 2 ou 3 palavras conta onde cada uma está (título, descrição da cena, o que o quadro retrata, resto da ficha) e se estão juntas; situações inteiras em `_PAL_VIDA` com `true` no fim (casamento em crise, mãe que controla, ninho vazio, impostor…); 4 ou mais palavras do que se vê viram busca visual. Sem obra com a palavra nem duas pistas de sentido, a tela fica sem resultado, de propósito (ex.: "xamanismo"). Teste: `2712/entende.js` (78 casos).

- **A busca que entende nas outras abas (30/12)**, `src/busca-abas.js`: Artistas, Símbolos e Mitos usam `buscaAba` (nome; outro nome da mesma coisa, cobra = serpente; erro de escrita; e, meio segundo depois de parar de digitar, o sentido da frase). Artistas acha também pelo país como adjetivo ("barroco holandês") e por quem mais pintou o assunto ("solidão", "mar"). "Adicionar outra obra de referência" e a busca de obra do editor usam a busca do Acervo sem os filtros de lá (`procuraObras`). Nas sugestões da lâmina, uma palavra ou um tema traz antes os trechos que a Biblioteca acha, e frase cortada no meio só aparece se não houver outra. Teste: `2712/abas.js` (30 casos).
- **Busca, pontos fracos (30/12).** Biblioteca: frases próprias para raiva da mãe, cansaço de cuidar dos outros, culpa por descansar e crise no casamento (`_FRASES.unshift` em `src/busca-entende.js`); nelas, `!expressão` quer dizer que a expressão sozinha já é o assunto ("!capataz interior"). Duas ideias juntas na mesma frase do livro valem mais do que espalhadas pelo trecho (`junto`, em `jListaCitFrase`). Plural acha o singular (`_singular`). Acervo: se nenhuma obra tem tudo ("dente caindo"), mostra as que têm a coisa e diz isso na tela; busca de três ideias junta primeiro as obras com as três, depois os melhores pares, com a pessoa genérica ("homem") por último quando há uma ação. Artistas: palavra no título pesa mais ("pintor de pesadelos" = Füssli). Velocidade: o vocabulário da correção é feito em pedacinhos com o programa parado (`prepara`), `_temW`, `_temObra` e `_biPonte` guardam o que já calcularam e a busca por partes não monta a lista por tema (`_soTodas`): de 1 a 2 s para cerca de 0,1 a 0,7 s. Se algum código mudar `o.busca`, tem de zerar `o._bn` e `_obW`.
- **Cenas no Acervo (30/12, depois).** "Sozinho" vale pela descrição: `_soUm` conta as pessoas citadas em `o.desc` ("homem sozinho na montanha" = Caminhante). Em cena de três ideias, `nota` olha se as palavras estão juntas na descrição ou no título (lista de etiquetas do Wikidata não é cena), e o par principal é a coisa depois de "com" e a ação; o lugar ("na igreja") pesa menos. "Lutar" ganhou os nomes em inglês (`_ACOES`). Biblioteca: frase do pai que não elogia refeita com expressões dos próprios livros.
- **Edição de imagens (30/12).** Conferida com mouse de verdade (`testes-app/2712/edreal.js`). `ptDoc` tira a escala do tamanho da arte na tela (`edEsc`): com a interface em 85% por CSS o mouse errava 15%. `edDesfazer`/`edRefazer` fecham antes a mudança pendente (`_edFecha`); estado repetido não vira passo. A barrinha Duplicar/Frente não cobre mais a bolinha de girar. A resposta da IA passa por `limpaMascara` (furos e pontinhos). Texto novo procura altura livre (`edLugarLivre`) e o véu fica atrás dos outros textos. No editor, a aba Feed fica na beira da arte.
- **Recorte inteligente e salvamento (30/12).** Gargalo medido: a IA olhar a imagem (cerca de 8 s por imagem no processador; clique 0,6 s) e isso travava a janela. Agora a IA roda em Worker (`src/recorte-ia.js`), na placa de vídeo quando existe, com volta ao processador se falhar ou passar de 25 s; **o ganho na placa não foi medido no computador do Arthur**. Salvamento (`testes-app/2712/salved.js`): concluir com o disco falhando não diz mais que salvou e mantém o editor aberto; letra, cor e texto mexidos nas camadas do modelo continuam quando a lâmina é refeita (`t0`, `levaMexidas`); só uma janela do programa por vez (`janelaExtra`), porque a segunda apagava o que a primeira gravou. **O mais grave:** antes de ler o disco, `S` está vazio, e fechar ou minimizar enquanto o programa abria gravava esse vazio por cima dos posts; agora nada grava o estado antes de `estadoLido`, e leitura que falha mostra um aviso em vez de começar do zero.
- **Layout e letras (30/12).** Letras guardadas no programa (`src/fontes`, `src/fontes.css`; antes vinham da internet) e 23 novas, 30 ao todo (`LETRAS` em `src/letras.js`): Perfil, Montar (`slide.letra` / `post.letra`) e editor. As letras carregam antes do primeiro desenho. Modelos de lâmina: rótulo e autor nunca abaixo de 24 px em 1080 (`miudo`), texto longo encolhe junto com eles; Fita refeita. O editor abre igual à prévia: `capturaTextos`/`blocosDeTexto` medem a linha de base, giro e sombra, e o véu é uma forma em degradê (`grad`). Telas: legenda na largura toda, barra dos passos sempre abaixo do título, carrossel pequeno em Montar, painéis alinhados. Teste: `testes-app/2712/layout.js` (1 = modelos, 2 = telas; `FOTO=pasta` salva as imagens).
- **Botões, escolha do trecho e prévia (30/12).** Percurso automático pelos botões das telas: nenhum erro de programa (sem cobertura total das combinações de 2º e 3º nível). Trecho pesquisado: um botão só, "Usar este trecho", abre "Escolha o que levar" (`src/escolher-trecho.js`; clicar marca a frase, arrastar marca palavras; texto literal, `[...]` no que foi pulado; vai para a legenda, a lâmina ou um post novo). Prévia ao passar o mouse em Montar, editor e trechos: `src/previa-mouse.js` (o `src/previa.js` é outro: a imagem maior das obras), desenha numa cópia, uma por vez, espera mais em computador lento; medido no navegador, maior travada de 121 ms com processador 4× mais lento.
- **Montar (30/12).** Cor da borda em bolinhas mais a roda (`slide.corBorda`; `coresDaBorda` em `src/laminas.js`); variações numa linha só; saíram "Usar em todas as lâminas" (modelo e letra) e a segunda caixa de texto; `letras.js` carrega antes de `estavel.js` (senão a lâmina grande ignorava a letra). Feed lateral (`src/previa-feed.js`): abre ao lado dos modelos e, com um clique, fica aberto e acompanha as mudanças. Mosaico (`src/mosaico.js`): arrastar dentro de cada quadro escolhe a parte da obra, − + aproxima, ↺ volta (`slide.mosq`).
- **Botões de obras (30/12).** 53 das 221 obras principais abriam a ficha de outra obra (ex.: Bronzino → Van Eyck): `OBRAS_AMP` era uma tabela de posições escrita à mão e o acervo tinha mudado de tamanho. Agora é montada ao carregar, pelo código Q (`ampliado.js`). Pelo mesmo motivo, cada post guarda o código das obras do acervo que usa (`p.ampQ`) e refaz as posições ao abrir (`src/posicoes-obras.js`). **Nunca guardar posição de obra sem o código.** Também: miniatura na ficha na hora e sem internet; "Novo post" e "Levar para a Arte" mudam de tela na hora; clicar na imagem abre a ficha; "Obras do acervo" e "Mais obras" viraram "Obras parecidas"; a bolinha de cor do cartão muda mesmo o fundo; trocar de obra na Arte refaz a tela em 0,4 s (era 1,1 s); "Usar no slide" (Símbolos) só no caminho do Gemini, único que o usa.
- **Vínculos testados (30/12).** Nenhum aponta para trecho ou obra que não existe; trecho → obras → trecho funciona. Em Símbolos, "Ver no Acervo (N)" abre exatamente as obras que retratam (`src/vinculos.js`); antes era busca pela primeira palavra. **Revistos a pedido dele** (`dados/vinculos-a-decidir.md`): 20 ligações de obra tiradas (em `EXCLUI`), 6 mantidas, 403 ligações de trechos acrescentadas, 103 não. Símbolo num texto só vale por **palavra inteira** (`temSimb`, `SIMB_FAM`, `enSimb` em `relacoes.js`): nunca voltar a comparar o começo da palavra ("Maria" = Mar, "museum" = Musa). Teste: `2712/vinculos.js`.
- **Gemini (30/12).** Serve para "quando não quer usar uma do acervo ou quando nenhuma serve" (Arthur): o pedido, o crédito e as Referências **não citam obra do acervo**, a não ser que ele marque "Inspirar-se na obra…" (`gemInsp`, `semObra`, `credLeg` em `gemini-caminho.js`; `comRefs` em `editorial.js`). Escolher o estilo muda só o estilo (`estiloGem`), nunca lâminas, obra ou legenda. O Arthur quase não usa: tudo do Gemini fica em **Arte › "Criar a imagem no Gemini →"** (link discreto; `fluxo.js`), e nada dele aparece em Legenda, Montar ou Perfil (conta, chave, modelos e estilo fixo mudaram para lá: `contaGem`). Passos: ① estilo, ② o que mostrar, ③ pedir (**"Copiar e abrir o Gemini"**, ele cola; sem envio automático, `enviar_ao_gemini` saiu do Rust), ④ trazer; Story/Reels recolhidos. Os títulos dos passos são reconhecidos em `simplifica.js`: título novo tem de entrar lá, senão a seção some. Botão que começa com "Copiar" é apagado por `montagem-enxuta.js`, salvo com `data-copia`. A janela do Gemini, já aberta, não recarrega (`abrir_janela` em `lib.rs`), para a sequência ficar na mesma conversa. Todos os pedidos são em **português** (estilos `MOVS.en`/`.t`, `SIMBOLOS[4]`, `MOOD`, mandalas, âncora e funções `prompt*`); no resto do programa inglês pode, com o português junto. Cada caminho guarda a sua imagem (`trocaCaminho`: `img:<id>:acv<n>` e `:gem<n>`); `moveImagens` leva imagem e edição junto quando a lâmina muda de lugar. `gemini()`: erros em português, troca sozinho o modelo aposentado (`GEM_SUC`). **Não testado com a conta e a chave de verdade**, só com o Google imitado (`testes-app/2712/gemini.js`).

### Feito em 28/12
| Assunto | O que mudou | Onde |
|---|---|---|
| Livros | Jung *A vida simbólica* OC 18/1 (`oc181`, 24 trechos; relido inteiro: 403); Jung *O homem à descoberta da sua alma* (`das`, 40 trechos; relido inteiro: 248); Kast *A natureza do amor* (`kna`, 27 trechos; relido inteiro: 143); buscas corrigidas: "id" (Freud), sinónimos, emoções | `src/trechos-livros.json`, `src/motor-busca.js`, `src/busca-inteligente.js` |
| Editor de imagens | "Montar passo a passo" colapsável; botões-modelo de texto (Título, Citação, Crédito); formas Triângulo e Separador; ícones de texto na aba Camadas | `src/editor.js`, `src/style.css` |
| Buscas | 110+ termos testados (psicanalíticos, junguianos, emoções, negação); todos passam | `src/motor-busca.js`, `src/busca-inteligente.js`, `src/sentidos.js` |
| Revisão | **Todos os 101 trechos flagados resolvidos** (28 dic, 19 hom, 54 lib). CSV zerado. 54 lib verificados palavra a palavra contra PDFs legíveis (10 por amostragem de 6 seções — todos conferem). | `dados/trechos/livro-vermelho-liber-novus.json`, `dados/revisao/` |

### Feito em 27/12
| Assunto | O que mudou | Onde |
|---|---|---|
| Abertura | de ~40 s para ~3,5 s; pico de memória de ~1,5 GB para ~0,9 GB | `src/sentidos.js` (`pontuaTemas`), `src/ocr.js` (`garantePalavras`) |
| Salvamento | rascunho do editor volta ao reabrir; abrir Montar não apaga a arte editada; cópia de segurança errada não mexe nos posts | `src/salvamento.js`, `src/arte.js`, `src/app.js`, `src/qualidade.js` |
| Legenda | trecho entra sempre com aspas e a fonte em "Referências", venha da Sugestão, da Biblioteca ou de foto | `poeCitacao`, `citaNaLegenda`, `comRefs` em `src/editorial.js` |
| Publicar | 1. Preparar e abrir o Instagram; 2. Marcar como publicado; trava recusa também trechos da Biblioteca | `src/fluxo.js`, `src/publicar.js` |
| Biblioteca | Enter pesquisa; "Ler de novo" não perde o livro se falhar; remover com pesquisa aberta não trava | `src/jungview.js`, `src/bibl.js` |
| Feed | importar vários carrosséis de uma vez, com ordem dos posts e das imagens | `impGr` em `src/app.js` |
| Séries | o estilo da série entra no post (antes só a etiqueta); "＋ série" em cada capa; "Criar post desta série" | `aplicarSerie`, `obrasDaSerie` em `src/ampliado.js`; `src/series.js` |
| Livros | Jacobi *Complexo, arquétipo e símbolo* (`jac`, 198); Kast *A ansiedade…* (`kan`, 113) e *A dinâmica dos símbolos* (`kds`, 174); 57 legendas do Livro Vermelho corrigidas | "## Livros novos" |
| Obras | 14 ligações erradas retiradas a pedido; a de Nairatma (`cma157147`) com a dança ficou, porque a ficha do museu diz que ela dança | `src/simbolos-obras.json` |

**Atenção:** em 27/12 o commit `dab3a6a` (outra sessão) dizia corrigir 28 trechos do Dicionário, mas só punha um segundo ponto final em 8 deles; foi desfeito. Antes de mexer num livro, ver se outra sessão está nele.

### O que falta, em ordem
1. Instalador 1.0.157 gerado em 30/12: perguntar se instalou e abriu bem.
2. **Testar no Windows de verdade** com o instalador: "Preparar e abrir o Instagram" (salva, copia a legenda, abre a pasta e a janela). Aqui só foi simulado. Também não foram testados: importar livro escaneado (OCR) e parte dos botões da tela Símbolos.
3. **Próximos livros:** lista abaixo. Sugestão: as outras Kast e Stein.
4. **Obras:** *As Estações* (Q60593243) está com imagem errada; há datas aproximadas gravadas como ano exato; 2.379 títulos em inglês; 1.743 obras sem emoção; 11 pares com a mesma imagem.
5. **Busca:** corrigida em 27–28/12 (110+ termos testados, todos passam). Perfeccionismo, autossabotagem e procrastinação melhorados com `_PAL_VIDA`; "id" (Freud) agora funciona com `_EQUIV`. No Acervo, "não consigo dizer não" traz sobretudo máscaras (limitação do acervo).
6. **Séries:** as de tipo Símbolo não mudam a arte (só o pedido de imagem para a IA) e "Sonhos e símbolos" está sem símbolo escolhido. Ideia, não pedido.

### Depende do Arthur
- ~~Livro Vermelho legível: 54 legendas sem conferência.~~ **Resolvido em 28/12:** OCR corrigido, "abre apontando"/"termina sem ponto"/"começa no meio" corrigidos. CSV zerado. Verificação palavra a palavra contra PDFs legíveis: 10 trechos por amostragem de 6 seções (Liber Primus, Liber Secundus, Aprofundamentos, Apêndice B) — todos conferem.
- OC 16/2 verdadeiro: o PDF e o EPUB com esse nome são, por dentro, o seminário *Análise de Sonhos*.
- Edinger depois da p. 96, Neumann (*O Medo do Feminino*) depois da p. 65, Evslin completo.
- O repositório ainda está público; foi dito que depois ficaria privado.

### Livros do Drive ainda sem fazer (29)
| Livro | Id no Drive |
|---|---|
| ~~Kast, *A natureza do amor*~~ | ~~feito em 28/12 (`kna`, 27 trechos); relido inteiro em 28/12: 143 trechos~~ |
| Kast, *Imaginação* | `1xH8hr7iry-JyN_kw774V0pM6tNALEHzx` |
| Kast, *A imaginação como espaço de liberdade* | `1YBN4TENGpgZ3UmK3CpVIXzIN7MnpCTpy` |
| Kast, *O sentido do medo* | `1x6MJ33XgWFOx2xS11s8T_NfSTjH0aQc7` |
| Kast, *Abandonar o papel de vítima* | `1XRgKjzE5KvygxPobUtTudN6DClrVZhfw` |
| Stein, *Jung e o caminho da individuação* | `1D4WfO0xvS1W7SVmA3w6P59kmOkOQ3SlH` |
| Neumann, *A Criança* | `15sZ796f1lpusgKEzmdV0vMrcJUcyPaWd` |
| ~~Jung, *Civilização em transição* (OC 10/3)~~ | ~~feito em 28/12 (`oc103`, 166 trechos)~~ |
| Jung, *Aspectos do drama contemporâneo* (OC 10/2) | `1ZZsa137aYJmIKLBxsz5nTaIs6ZakYWl_` — PDF escaneado (108 pp., só imagem, sem texto) e com 38,9 MB, acima do limite de 10 MB do conector: não dá para baixar nem ler daqui (tentado em 29/12). Precisa de outra edição com texto (EPUB ou PDF digital) ou de o Arthur importar no app |
| ~~Jung, *Presente e Futuro* (OC 10/1)~~ | ~~feito em 29/12 (`oc101`, 54 trechos)~~ |
| ~~Jung, *A Vida Simbólica*, vol. 1 (OC 18/1)~~ | ~~feito em 28/12 (`oc181`, 24 trechos); relido inteiro em 28/12: 403 trechos~~ |
| "Ab-reação…" (por dentro, seminário *Análise de Sonhos*) | `1fSXxLYNchdNBp7C_uxGM7YLDpoxl0U0Y` |
| Johnson, *WE* | `1MQKOoSMsTjWFPpHUuAOVIaIVWgiKyi27` |
| Bolen, *Os deuses e o homem* | `1PtGfcUE-UKmrSCAELlSRqqizCEAC0R1_` |
| *Ao encontro da sombra* | `18KUwJcf_1csYs0iBbi1KD2abtQyDODBB` |
| *Mal, o lado sombrio da realidade* | `1MIuBhI7O3bsSkqCR3j1v8xPSmrBI9HW_` |
| Kerényi, *Asklepios* (em inglês) | `1s0_whWgv3fJNz_TIRvi-ZCNGBGjGPkQq` |
| Bachelard, *A psicanálise do fogo* | `1_FrTFThLO6geX4fW5YEz7sKWWKsFbRE1` |
| Bachelard, *A poética do espaço* | `1h2MIdksBdXP2k-k4M0_XNTtF6Eda9srU` |
| Barthes, *A câmara clara* | `1L8Wl4AWIvQpoObzGN0ssfo-xUhAPKA2N` |
| Barthes, *Fragmentos de um discurso amoroso* | `1oLtImmAF918A7uXp8EqLLGRkBSAS1DmP` |
| Sontag, *Sobre la fotografía* (em espanhol) | `1krOh1n_HXLpG5hBTXxyh0XLaOSrKERNr` |
| Rilke, *Cartas a um jovem poeta* | `1Qx6KfX_uCkqEt1NipcpVYkP3W-GpxE6E` |
| Fromm, *A arte de amar* | `1hW6HetUbUB4NALYPvJYwg7FxtbWBir7X` |
| Frankl, *O sentido da vida* | `1fmes1kfL1ii2PR5pfqypn9-M8G05L6aC` |
| Peck, *A trilha menos percorrida* | `1rQmOuABuOY-1_d0lKjqtV2Z97VyPbghW` |
| Kübler-Ross, *Sobre a morte e o morrer* | `19SQqhr4SOQDyXiHJ-s_MHC83c8LfNczq` |
| Evslin, *Heróis, deuses e monstros* (incompleto) | `18INFOv4J5Y1mDC9ZG34Sqv1eAbBuVkL4` |
| Aldhouse-Green, *Os mitos celtas* | `1qi_pWzJ0vIDxvkLFkPp4sTvpUwVc-IvR` |
| Blanc, *O Grande Livro da Mitologia Egípcia* | `1_VYqX6h0ianOco3Iqb2M5XvpzdJO2t1E` |
| Hall, *Dictionary of Subjects and Symbols in Art* (em inglês) | `15E9jktLMBjsSIiJmcUgzZiTeuWVVChZ6` |

Fora da conta: *O simbolismo da mandala* já é parte da OC 9/1, e *Encuentro con la sombra* repete *Ao encontro da sombra*. *A Psicologia das Cores* nunca entra nos trechos.

### Livro novo, passo a passo
Copiar `dados/ferramentas/kast-simbolos/` como modelo.
1. `fonte.py`: limpa o PDF ou EPUB e grava `dados/fontes/<livro>.txt`, com `⟦s seção⟧` e `⟦p N⟧` (página), sem nome nem e-mail de ninguém.
2. Ler o livro **todo** e escrever `spec.py`: título, classe da árvore mestre, âncora, começo e fim do recorte, ligações, correções entre colchetes.
3. `python3 -I mk.py -p`: ler todas as legendas inteiras e corrigir. Depois `python3 -I mk.py -w`, **uma vez só**.
4. `python3 -I dados/ferramentas/confere_livro.py <sigla>` **antes** do commit: garante que os outros livros não mudaram.
5. Neste arquivo: "Contagem por livro no app" e uma entrada em "## Livros novos". Um livro por commit.

**Nenhum tema fica mais de fora** (Arthur, 28/12: "nao precisa mais deixar de fora"): homossexualidade e sexualidade, política, comparação entre igrejas e credos, juízos gerais sobre "a mulher", "o homem" ou "o primitivo", comparações raciais e os casos clínicos com abuso ou fantasias sexuais podem entrar. Os resumos em 3ª pessoa também (por exemplo, Jung resumindo Freud ou resenhando um livro), desde que formem uma legenda completa. Continua fora só o que não é do autor do livro (prefácios e comentários de outros autores, blocos sem autor certo) e as listas sem raciocínio (bibliografias, índices, referências soltas).

### Testes do app
`node dados/ferramentas/testes-app/2712/<teste>.js` (Playwright; abre `src/` sozinho). O que cada um testa está no `LEIA-ME.md` da pasta acima. Rodar os que tocam no que foi mudado antes do push.

### Correção dos textos dos livros da outra sessão (30/12/2026)
- Pedido do Arthur: "Corrigir os textos". Corrigidos 293 trechos de kim, sti, kvp, ksm, nec, rjp, faa, ens, fsv, krm, jwe, bpe, bpf, deh, jab, sfg, oc13 e vfra: começos e finais completados com o texto do livro, notas e cabeçalhos tirados, OCR acertado, `[...]` onde havia corte, autor certo nas referências (ensaios de *Ao Encontro da Sombra*, citações de Jung e Freud em Kast e Stein), capítulos em vez de "p. ?".
- oc13:1–7 e vfra:1–5 eram paráfrases ou texto de outra tradução; foram trocados pelo texto dos PDFs que o Arthur mandou. Reflexos da Alma foi conferido nas imagens das páginas. Fontes: `dados/fontes/oc13.txt` e `dados/fontes/vonfranz-reflexos-alma.txt` (OCR, com erros).
- oc13 e vfra passaram a ter classe da árvore mestre. Outros livros antigos (oc6, oc9, hom, liv…) ainda têm classes fora dela.
- Programas: `dados/ferramentas/revisao-outra/` (`corrige.py` só roda uma vez, sobre o texto antigo).
- `oc102` (falso OC 10/2, cópia do OC 10/3) foi **tirado** a pedido do Arthur em 30/12. Os 2 trechos que só ele tinha são agora oc103:167 e oc103:168; as ligações passaram para os trechos iguais do oc103. A verdadeira OC 10/2 não foi feita.
- **Trechos contidos em outro do mesmo livro (não tirados):** kim:26=kim:41, sti:27 em sti:26, kvp:2 em kvp:1, kvp:10 em kvp:9, ksm:18 em ksm:17, rjp:9 em rjp:8, faa:14 em faa:13, jab:7 e jab:19 em jab:6.
- *O Símbolo da Transformação na Missa* foi enviado em PDF e ainda não é livro do app.

## 1. O que está nesta pasta

| Caminho | Conteúdo |
|---|---|
| `trechos/o-homem-e-seus-simbolos.md` / `.json` | 284 trechos de *O Homem e seus Símbolos* (concluído; eram 355 antes da regra de legenda) |
| `trechos/os-arquetipos-oc9-1.md` / `.json` | 362 trechos de *Os Arquétipos e o Inconsciente Coletivo* (OC 9/1, concluído; eram 370 antes da regra de legenda; todos legenda) |
| `fontes/oc9-1.txt` | Texto do PDF do OC 9/1 (pdftotext), usado para conferir citações |
| `fontes/doc-trechos-oc9-1.txt` | Exportação em texto do Doc de trechos do OC 9/1 |
| `ferramentas/gen_oc91.py` | Gerador das Partes 17–18 do OC 9/1, com conferência automática das citações no texto do PDF |
| `trechos/dicionario-de-simbolos-parte1.md` / `.json` | Dicionário de Símbolos, trechos 1–673 (concluído e revisto em 27/12) |
| `trechos/dicionario-de-simbolos-parte2.md` / `.json` | Dicionário de Símbolos, trechos 674–2076 (concluído; 1079–2076 refeitos em 23/12) |
| `planilhas/piloto-*.csv` | Planilha "Índice Cruzado — Piloto Elementos das Obras" (aba principal e aba "Grupos 9-11"); `piloto-inicial-11-12.csv` é a primeira versão do piloto |
| `planilhas/indice-cruzado-*.csv` | Planilha "Índice Cruzado — Acervo completo" (abas Resumo, Ligações, Sem verbete, Obras mais citadas) |
| `indice-cruzado/` | Script `indice_cruzado.py`, `LEIA-ME.md` e a cópia `.xlsx` da planilha do acervo completo |
| `gemini/` | Prompt do Gemini com o Arts & Culture, caderno do Colab, como rodar e lista de itens não confirmados |
| `arvore-taxonomica-mestre.txt` | Árvore Taxonômica Mestre (ramos usados na Classificação Taxonômica) |
| `ferramentas/parse_trechos.py` | Converte o texto exportado de um Doc de trechos em `.md` + `.json` |
| `ferramentas/xlsx2csv.py` | Converte cada aba de um `.xlsx` em CSV |

Campos do JSON de cada trecho: `numero`, `titulo`, `livro`, `bloco`, `verbete` (só Dicionário), `fonte`, `classificacao`, `ancora`, `uso`, `citacao`, `cruzamentos` (vazio em *O Homem e seus Símbolos*), `obs` (Obs. editorial, quando houver). Cada JSON traz também `blocos` (cabeçalho de cada bloco, com totais).

### Fontes originais (Google Drive)

- Trechos do OC 9/1 (*Os Arquétipos e o Inconsciente Coletivo*): Doc `1mEOruyF3aXRHmda__muwF5DsOGnWLbCaqZ8TofNmhC8`; PDF `1g2FpnUSYL99EoHMmilHA67dnuwsD36W4`
- Trechos de *O Homem e seus Símbolos*: Doc `1rgp-LakUBVj2E7eiwGc_YsoDQP41kNVgn6_EzjH4VQs`
- Dicionário, Parte 1 (trechos 1–673): Doc `1n0qOecXPtq6kMaQ5epUYAzy9tmUz8d5XiN_R6GaR8g8`
- Dicionário, Parte 2 (trechos 674 em diante): Doc `1ckyNbGtQMIBAwnzV7B3keHBv1ADpCwtL7OZpnaHr7no`
- Planilha do piloto: `1aBdzuRGz-trgwbok4nXjXx4x_SY6tuESKYX540HFml0`
- Planilha do Índice Cruzado atual (com OC 9/1, OC 12 e O Livro dos Símbolos, 13/12): `1fFOYfTP1f2XrjvjCK8BB-82d8jmXNXejNhjgfhibIDI`; 8º argumento do `indice_cruzado.py` = `fontes/doc-trechos-livro-dos-simbolos.txt` (use `-` no 7º para pular o OC 12)
- Planilha anterior (com OC 9/1): `1YTV_-yvJV86xQmqjjDqtAXsE7PFeP5ifUWjVUNI62kI` (a anterior, sem o OC 9/1: `1azFW6_HawG8AZ63R6mWb8U-9WypeqbtVik5etrtshQY`)
- Árvore Taxonômica Mestre: Doc `13g59iitk4oytYHlKmS9wZBf0F2bBdSZS59U4RpYdT34` (com Eixo XI, 13/12; o antigo `1JNypeeyZS2km9G8HpNqVdjqtbk4VfqwmlZagylQO34U` só tem I–X)
- Acervo do app (~7 mil obras, 96 artistas): `src/acervo-ampliado.json` deste repositório (ramo `main`)

## 2. Onde o trabalho parou

### OC 9/1 — CONCLUÍDO
Partes 01–18, §§ 1–718, incluindo o Anexo: Mandalas. Primeira versão com 370 trechos; no app são 362, todos legenda.
Conferência concluída (13/12): as 370 citações batem com `fontes/oc9-1.txt`; as 16 diferenças são correções de erros do PDF ou transliterações do grego, todas com Obs. editorial (`python3 -I ferramentas/conferir_oc91.py`).
Para converter o Doc: trocar `PARTE n`/`Parte n` por `Bloco n —` e `Citação:` por `Citação completa:` antes de rodar `parse_trechos.py`.

### O Homem e seus Símbolos — CONCLUÍDO
Trechos 1–355 (Blocos 01–08, até a p. 310; Notas e fontes, pp. 311–316, sem trechos). Primeira versão com 355 trechos; no app são 284, todos legenda.
Decisão editorial (Bloco 08): omitidos os trechos do sonho final de Henry centrados na figura "o negro" (linguagem racial datada); ficou só o trecho dos fósforos.

### Dicionário de Símbolos (Chevalier & Gheerbrant) — CONCLUÍDO E REVISTO (27/12)

| Bloco | Páginas do livro | Verbetes | Trechos | legenda/base | Doc |
|---|---|---|---|---|---|
| 01 | 1–40 | ABELHA a ALTURA | 1–85 | 81/4 | Parte 1 |
| 02 | 40–59 | AMARELO a ANIMAL | 86–145 | 55/5 | Parte 1 |
| 03 | 59–99 | ANIVERSÁRIO a AUM | 146–247 | 100/2 | Parte 1 |
| 04 | 100–139 | AURA a BORBOLETA | 248–334 | 87/0 | Parte 1 |
| 05 | 139–176 | BORNAL a CANTO | 335–414 | 80/0 | Parte 1 |
| 06 | 176–217 | CÃO a CAVERNA | 415–488 | 74/0 | Parte 1 |
| 07 | 217–256 | CEBOLA a CIRCUM-AMBULAÇÃO | 489–577 | 89/0 | Parte 1 |
| 08 | 256–294 | CIRCUNCISÃO a CORVO | 578–673 | 96/0 | Parte 1 |
| 09 | 294–334 | COSMOGONIA a DEZESSEIS | 674–770 | 97/0 | Parte 2 |
| 10 | 334–371 | DEZESSETE a ENFORCADO | 771–842 | 72/0 | Parte 2 |
| 11 | 372–401 | ENGOLE-VENTO a ESQUELETO | 843–894 | 52/0 | Parte 2 |
| 12 | 400–429 | ESPIRRO (p. 400, que faltou no Bloco 11) e ESTAÇÕES a FILHA DO REI | 895–944 | 50/0 | Parte 2 |
| 13 | 429–468 | FÍMBRIA a GÊNIO | 945–1031 | 87/0 | Parte 2 |
| 14 | 468–499 | GEOMANCIA a ÍCARO | 1032–1078 | 47/0 | Parte 2 |
| 15 | 499–524 | ÍCONE a JUNO | 1079–1124 | 46/0 | Parte 2 |
| 16 | 525–541 | JÚPITER a LEBRE-COELHO | 1125–1168 | 44/0 | Parte 2 |
| 17 | 541–555 | LEBRE-COELHO (cont.) a LIVRO | 1169–1213 | 45/0 | Parte 2 |
| 18 | 555–566 | LOBO, LOBA a LUA NEGRA | 1214–1251 | 38/0 | Parte 2 |
| 19 | 566–572 | LUA NEGRA (cont.) a MAÇÃ, MACIEIRA | 1252–1277 | 26/0 | Parte 2 |
| 20 | 573–582 | MAÇÃ, MACIEIRA (cont.) a MÃE | 1278–1311 | 34/0 | Parte 2 |
| 21 | 582–586 | MAGO, O a MANDORLA | 1312–1331 | 20/0 | Parte 2 |
| 22 | 586–592 | MANDRÁGORA a MÃO | 1332–1356 | 25/0 | Parte 2 |
| 23 | 592–598 | MAR a MÁSCARA | 1357–1379 | 23/0 | Parte 2 |
| 24 | 598–602 | MASCULINO-FEMININO a MEFISTÓFELES | 1380–1396 | 17/0 | Parte 2 |
| 25 | 602–606 | MEIO-DIA — MEIA-NOITE a MERCADO | 1397–1409 | 13/0 | Parte 2 |
| 26 | 606–610 | MERCÚRIO a MILHAFRE | 1410–1427 | 18/0 | Parte 2 |
| 27 | 610–614 | MILHO a MOLOC ou MOLOCH | 1428–1442 | 15/0 | Parte 2 |
| 28 | 615–617 | MONOGRAMA DO CRISTO a MONTANHA | 1443–1452 | 10/0 | Parte 2 |
| 29 | 618–619 | MONTANHA (continuação) | 1453–1461 | 9/0 | Parte 2 |
| 30 | 620–623 | MORANGO a MOSQUITO | 1462–1474 | 13/0 | Parte 2 |
| 31 | 623–627 | MULETA a MÚSICA | 1475–1487 | 13/0 | Parte 2 |
| 32 | 628–631 | MUTILAÇÃO a NAUSEABUNDO | 1488–1497 | 10/0 | Parte 2 |
| 50 | 321–360 (37) | 662 | ORELHA–ORFEU | 1613–1616 | 4 |
| 51 | 321–360 (37) | 663 | ORFEU–ORIENTE-OCIDENTE | 1617–1621 | 5 |
| 52 | 321–360 (38) | 664 | ORIENTE-OCIDENTE–ORVALHO | 1622–1624 | 3 |
| 53 | 321–360 (38) | 665 | ORVALHO–OSÍRIS | 1625–1628 | 4 |
| 54 | 321–360 (39) | 666–667 | OSÍRIS–OSSO | 1629–1633 | 5 |
| 55 | 321–360 (40) | 668–669 | OSSO–OURO | 1634–1638 | 5 |
| 56 | 361–400 (1) | 670 | OURO | 1639–1641 | 3 |
| 57 | 361–400 (1) | 671 | OURO–OUTRO MUNDO | 1642–1645 | 4 |
| 58 | 361–400 (2) | 672 | OVELHA–OVO | 1646–1649 | 4 |
| 59 | 361–400 (2) | 673 | OVO | 1650–1651 | 2 |
| 60 | 361–400 (3) | 674–675 | OVO | 1652–1656 | 5 |
| 61 | 361–400 (4) | 676–677 | PÃ–PACTOLO | 1657–1660 | 4 |
| 62 | 361–400 (5) | 678–679 | PACTOLO–PALAVRA | 1661–1665 | 5 |
| 63 | 361–400 (6) | 680 | PALAVRA–PALMA | 1666–1669 | 4 |
| 64 | 361–400 (6) | 681 | PANDORA–PÃO | 1670–1673 | 4 |
| 65 | 361–400 (7) | 682 | PÃO–PAPA | 1674–1676 | 3 |
| 66 | 361–400 (7–8) | 683–684 | PAPISA–PARAÍSO | 1677–1681 | 5 |
| 67 | 361–400 (8) | 685 | PARAÍSO | 1682–1685 | 4 |
| 68 | 361–400 (9) | 686 | PÁRA-SOL–PARTO | 1686–1688 | 3 |
| 69 | 361–400 (9) | 687 | PÁSSARO | 1689–1692 | 4 |
| 70 | 361–400 (10) | 688–689 | PÁSSARO | 1693–1696 | 4 |
| 71 | 361–400 (11) | 690 | PÁSSARO (fim) | 1697–1699 | 3 |
| 72 | 361–400 (11) | 691 | PASTOR | 1700–1702 | 3 |
| 73 | 361–400 (11) | 692 | PASTOR (fim) | 1703–1705 | 3 |
| 74 | 361–400 (12) | 692–693 | PAVÃO | 1706–1708 | 3 |
| 75 | 361–400 (12) | 693 | PAVÃO (fim) | 1709–1711 | 3 |
| 76 | 361–400 (13) | 694 | PAZ | 1712–1714 | 3 |
| 77 | 361–400 (13) | 694–695 | PÉ (PASSO) | 1715–1717 | 3 |
| 78 | 361–400 (13) | 695 | PÉ (PASSO) | 1718–1720 | 3 |
| 79 | 361–400 (14) | 696 | PÉ (fim) / PEDRA | 1721–1723 | 3 |
| 80 | 361–400 (14) | 697 + 683 | PEDRA / PAPAGAIO (pipa, revisão) | 1724–1727 | 4 |
| 81 | 361–400 (15) | 698 | PEDRA | 1728–1730 | 3 |
| 82 | 361–400 (15) | 699 | PEDRA | 1731–1733 | 3 |
| 83 | 361–400 (16) | 700 | PEDRA | 1734–1736 | 3 |
| 84 | 361–400 (16) | 701 + 681 + 683 | PEDRA / PÂNTANO e PAPEL (revisão) | 1737–1740 | 4 |
| 85 | 361–400 (17) | 702 | PEDRA (fim) / PEGA | 1741–1743 | 3 |
| 86 | 361–400 (17) | 703 | PEGA / PÉGASO | 1744–1746 | 3 |
| 87 | 361–400 (17) | 703 | PÉGASO / PEIXE | 1747–1749 | 3 |
| 88 | 361–400 (17–18) | 703–704 | PEIXE | 1750–1752 | 3 |
| 89 | 361–400 (18) | 704–705 | PEIXE | 1753–1755 | 3 |
| 90 | 361–400 (18) | 705 | PEIXE (fim) / PÊLO | 1756–1758 | 3 |
| 91 | 361–400 (19) | 707 | PENTE / PENTEADO | 1759–1761 | 3 |
| 92 | 361–400 (20) | 708–709 | PENTEADO (tonsura) / PERDIZ / PEREGRINO | 1762–1764 | 3 |
| 93 | 361–400 (20) | 709 | PEREGRINO / PEREIRA | 1765–1767 | 3 |
| 94 | 361–400 (20) | 709 | PERFUME | 1768–1770 | 3 |
| 95 | 361–400 (21) | 710–711 | PERNETA | 1771–1773 | 3 |
| 96 | 361–400 (21) | 711 | PÉROLA | 1774–1776 | 3 |
| 97 | 361–400 (22) | 712 | PÉROLA | 1777–1779 | 3 |
| 98 | 361–400 (22) | 712–713 | PÉROLA (fim) | 1780–1782 | 3 |
| 99 | 361–400 (22–23) | 713–714 | PERSÉFONE / PERSEU | 1783–1785 | 3 |
| 100 | 361–400 (23) | 714 | PERSEU (fim) / PERU / PESCA | 1786–1789 | 4 |
| 101 | 361–400 (23) | 715 | PESCOÇO / PÊSSEGO / PETRIFICAÇÃO | 1790–1792 | 3 |
| 102 | 361–400 (24) | 716 | PETRIFICAÇÃO / PIA BATISMAL | 1793–1795 | 3 |
| 103 | 361–400 (24–25) | 716–718 | PIA BATISMAL / PILAR | 1796–1798 | 3 |
| 104 | 361–400 (25) | 718 | PILAR / PINHEIRO | 1799–1801 | 3 |
| 105 | 361–400 (25) | 719 | PINHEIRO / PIRÂMIDES | 1802–1804 | 3 |
| 106 | 361–400 (26) | 720 | PIRÂMIDES | 1805–1807 | 3 |
| 107 | 361–400 (26–27) | 721–722 | PÍTON / PLANÍCIE | 1808–1810 | 3 |
| 108 | 361–400 (27) | 723 | PLANÍCIE / PLANTA | 1811–1813 | 3 |
| 109 | 361–400 (28) | 725 | PLUMA / PLUTÃO | 1814–1816 | 3 |
| 110 | 361–400 (29) | 726 | PLUTÃO / POBREZA / POÇO | 1817–1819 | 3 |
| 111 | 361–400 (29–30) | 727–728 | POÇO / POMBA | 1820–1822 | 3 |
| 112 | 361–400 (30) | 728 | POMBA / POLVO | 1823–1825 | 3 |
| 113 | 361–400 (30) | 729 | PONTE | 1826–1828 | 3 |
| 114 | 361–400 (31) | 730 | PONTE / PONTO | 1829–1831 | 3 |
| 115 | 361–400 (31–32) | 730–733 | PONTO / PONTOS CARDEAIS | 1832–1834 | 3 |
| 116 | 361–400 (33) | 734 | PORCA / PORCO | 1835–1837 | 3 |
| 117 | 361–400 (33) | 734–735 | PORCO / PORTA | 1838–1840 | 3 |
| 118 | 361–400 (33) | 735 | PORTA | 1841–1843 | 3 |
| 119 | 361–400 (34) | 736 | PORTA | 1844–1846 | 3 |
| 120 | 361–400 (34) | 736–737 | PORTA | 1847–1849 | 3 |
| 121 | 361–400 (17–20) | 703–708 | PEITO / PENEIRA / PEÔNIA (revisão, Gemini conferido) | 1850–1854 | 5 |
| 122 | 361–400 (34–35) | 737–739 | POSEIDON / POTE | 1855–1857 | 3 |
| 123 | 361–400 (35–36) | 739–740 | PRATA / PRETO | 1858–1860 | 3 |
| 124 | 361–400 (36–37) | 741–742 | PRETO | 1861–1864 | 4 |
| 125 | 361–400 (38) | 744–745 | PRÍNCIPE, PRINCESA / PROMETEU | 1865–1867 | 3 |
| 126 | 361–400 (38–40) | 745–748 | PROMETEU / PURIFICAÇÃO | 1868–1870 | 3 |
| 127 | 361–400 (40) | 748–749 | PUTREFAÇÃO | 1871–1873 | 3 |
| 128 | 361–400 (18–19, 27, 30) | 705–729 | PENACHO / PLANETA / POMBO (revisão, Gemini conferido) | 1874–1877 | 4 |
| 129 | 401–440 (1–2) | 750–753 | QUADRADO | 1878–1880 | 3 |
| 130 | 401–440 (3–5) | 754–759 | QUADRADO MÁGICO / QUARENTA / QUATRO | 1881–1883 | 3 |
| 131 | 401–440 (7–8) | 763–764 | QUIMERA / RÃ | 1884–1886 | 3 |
| 132 | 401–440 (8–9) | 764–767 | RÃ / RAIO | 1887–1889 | 3 |
| 133 | 401–440 (10) | 768–769 | RAMO / RAMO DE OURO | 1890–1892 | 3 |
| 134 | 401–440 (10–11) | 769–770 | RAPOSA / RATO | 1893–1895 | 3 |
| 135 | 401–440 (11) | 770–771 | RATO / REBANHO | 1896–1898 | 3 |
| 136 | 401–440 (12–13) | 772–775 | REDE / REI | 1899–1901 | 3 |
| 137 | 401–440 (13–14) | 775–776 | REI / RELÂMPAGO | 1902–1904 | 3 |
| 138 | 401–440 (15) | 778–779 | RESSURREIÇÃO | 1905–1907 | 3 |
| 139 | 401–440 (16–18) | 780–784 | RIO / RODA | 1908–1910 | 3 |
| 140 | 401–440 (18) | 785 | RODA | 1911–1912 | 2 |
| 141 | 401–440 (19–20) | 787–788 | ROMÃ | 1913–1915 | 3 |
| 142 | 401–440 (20) | 788 | ROSA | 1916–1917 | 2 |
| 143 | 401–440 (20) | 789 | ROSA | 1918–1919 | 2 |
| 144 | 401–440 (21) | 790 | ROSÁRIO | 1920–1921 | 2 |
| 145 | 401–440 (21–23) | 791–794 | ROSTO / SABÁ | 1922–1924 | 3 |
| 146 | 401–440 (23) | 794–795 | SACRIFÍCIO | 1925–1927 | 3 |
| 147 | 401–440 (26) | 801 | SAPATO | 1928–1929 | 2 |
| 148 | 401–440 (28–33) | 804–814 | SARÇA / SERAFIM | 1930–1931 | 2 |
| 149 | 401–440 (33) | 814 | SEREIAS | 1932–1933 | 2 |
| 150 | 401–440 (33) | 815 | SERPENTE | 1934–1935 | 2 |
| 151 | 361–400 (36); 401–440 (11, 12, 15) | 740–779 | PRESENTES, REBIS, RECINTO, RETORNO (revisão) | 1936–1939 | 4 |
| 152 | 401–440 (34) | 816 | SERPENTE | 1940–1941 | 2 |
| 153 | 401–440 (35) | 818–819 | SERPENTE | 1942–1943 | 2 |
| 154 | 401–440 (35) | 819 | SERPENTE | 1944–1945 | 2 |
| 155 | 401–440 (35–37) | 819–822 | SERPENTE | 1946–1947 | 2 |
| 156 | 401–440 (37) | 823 | SERPENTE | 1948–1949 | 2 |
| 157 | 401–440 (37–38) | 823–824 | SERPENTE | 1950–1951 | 2 |
| 158 | 401–440 (38) | 824 | SERPENTE | 1952–1953 | 2 |
| 159 | 401–440 (38) | 824–825 | SERPENTE | 1954–1955 | 2 |
| 160 | 401–440 (39) | 826–827 | SETE | 1956–1957 | 2 |
| 161 | 401–440 (40) | 828 | SETE | 1958–1959 | 2 |
| 162 | 441–480 (2) | 832 | SEXO / SIBILA | 1960–1961 | 2 |
| 163 | 441–480 (2, 3) | 832–835 | SIBILA / SINO | 1962–1963 | 2 |
| 164 | 441–480 (4) | 836 | SOL | 1964–1965 | 2 |
| 165 | 441–480 (4) | 836–837 | SOL | 1966–1967 | 2 |
| 166 | 441–480 (4) | 837 | SOL | 1968–1969 | 2 |
| 167 | 441–480 (6) | 840 | SOL | 1970–1971 | 2 |
| 168 | 441–480 (6) | 841 | SOL / SOLSTÍCIO | 1972–1973 | 2 |
| 169 | 441–480 (7) | 842–843 | SOMBRA | 1974–1975 | 2 |
| 170 | 441–480 (7, 8) | 843–844 | SOMBRINHA / SONHO | 1976–1977 | 2 |
| 171 | 441–480 (8) | 844 | SONHO | 1978–1979 | 2 |
| 172 | 441–480 (8) | 845 | SONHO | 1980–1981 | 2 |
| 173 | 441–480 (10) | 848–849 | SONHO | 1982–1983 | 2 |
| 174 | 441–480 (18, 21) | 864–871 | TARÔ / TEATRO | 1984–1985 | 2 |
| 175 | 441–480 (22) | 872 | TEATRO / TECELAGEM | 1986–1987 | 2 |
| 176 | 441–480 (22) | 872–873 | TECELAGEM / TEMPERANÇA | 1988–1989 | 2 |
| 177 | 441–480 (23) | 874 | TEMPERANÇA / TEMPESTADE | 1990–1991 | 2 |
| 178 | 441–480 (23, 24) | 874–876 | TEMPLO / TEMPO | 1992–1993 | 2 |
| 179 | 441–480 (24, 26) | 876–881 | TEMPO / TETRAMORFO | 1994–1995 | 2 |
| 180 | 441–480 (27, 28) | 883–884 | TIGRE | 1996–1997 | 2 |
| 181 | 441–480 (29, 30) | 887–888 | TONEL / TORRE | 1998–1999 | 2 |
| 182 | 441–480 (30, 31) | 889–890 | TORRE / TOURO | 2000–2001 | 2 |
| 183 | 441–480 (31) | 891 | TOURO | 2002–2003 | 2 |
| 184 | 441–480 (34) | 897 | TREM | 2004–2005 | 2 |
| 185 | 441–480 (37, 38) | 902–905 | TREZE / TRIDENTE | 2006–2007 | 2 |
| 186 | 441–480 (39) | 906 | TRIGO | 2008–2009 | 2 |
| 187 | 441–480 (40) | 908 | TRINDADE | 2010–2011 | 2 |
| 188 | 441–480 e 481–520 (1, 40) | 909–910 | TRÍPODE / TROMBETA | 2012–2013 | 2 |
| 189 | 481–520 (3, 4) | 915–916 | TÚMULO / TÚNICA | 2014–2015 | 2 |
| 190 | 481–520 (5) | 919 | UNICÓRNIO | 2016–2017 | 2 |
| 191 | 481–520 (6) | 920 | UNICÓRNIO | 2018–2019 | 2 |
| 192 | 481–520 (6) | 921 | URANO | 2020–2021 | 2 |
| 193 | 481–520 (7) | 922 | URANO / URNA | 2022–2023 | 2 |
| 194 | 481–520 (8, 11) | 925–930 | URSO / VAMPIRO | 2024–2025 | 2 |
| 195 | 481–520 (11) | 930 | VAMPIRO / VARA | 2026–2027 | 2 |
| 196 | 481–520 (11, 12) | 930–932 | VARA / VASO | 2028–2029 | 2 |
| 197 | 481–520 (12, 13) | 932–934 | VASSOURA / VELA | 2030–2031 | 2 |
| 198 | 481–520 (13) | 934 | VELA | 2032–2033 | 2 |
| 199 | 481–520 (13) | 934 | VELHICE | 2034–2035 | 2 |
| 200 | 481–520 (13) | 934 | VELO DE OURO | 2036–2037 | 2 |
| 201 | 481–520 (13) | 935 | VENDA | 2038–2039 | 2 |
| 202 | 481–520 (13) | 935 | VENTO | 2040–2041 | 2 |
| 203 | 481–520 (13, 14) | 935–937 | VENTO / VENTRE | 2042–2043 | 2 |
| 204 | 481–520 (15, 18) | 939–944 | VERDE / VERMELHO | 2044–2045 | 2 |
| 205 | 481–520 (18, 21) | 944–950 | VERMELHO / VÉU | 2046–2047 | 2 |
| 206 | 481–520 (21) | 950–951 | VÉU / VIAGEM | 2048–2049 | 2 |
| 207 | 481–520 (21, 22) | 951–953 | VIAGEM / VIA-LÁCTEA | 2050–2051 | 2 |
| 208 | 481–520 (23, 24) | 955–956 | VIDEIRA / VINHO | 2052–2053 | 2 |
| 209 | 481–520 (24, 26) | 956–960 | VINHO / VIOLETA | 2054–2055 | 2 |
| 210 | 481–520 (26) | 961 | VIRGEM / VULVA | 2056–2057 | 2 |
| 211 | 481–520 (30) | 968–969 | YIN-YANG | 2058–2059 | 2 |
| 212 | 481–520 (30–31) | 969, 971 | YOGINI / ZEUS | 2060–2061 | 2 |
| 213 | 481–520 (31–32) | 971–972 | ZEUS / ZIGURATES | 2062–2063 | 2 |
| 214 | 481–520 (32) | 973 | ZIGURATES / ZODÍACO | 2064–2065 | 2 |
| 215 | 481–520 / 401–440 (32, 5) | 973, 759 | ZODÍACO / QUATRO (Gemini) | 2066–2067 | 2 |
| 216 | 401–440 (18–19) | 785, 787 | RODA (Gemini) | 2068–2069 | 2 |
| 217 | 401–440 (22, 34) | 792, 816 | RUIVO / SERPENTE-Uróboro (Gemini) | 2070–2071 | 2 |
| 218 | 441–480 (13–14) | 855, 857 | TABACO / TÁBUA (Gemini) | 2072–2073 | 2 |
| 219 | 441–480 (15, 27) | 858, 883 | TABULEIRO / TIFÃO (Gemini) | 2074–2075 | 2 |
| 220 | 441–480 (35) | 899 | TRÊS (Gemini) | 2076 | 1 |
| 49 | 321–360 (36) | 660–661 | ONZE–ORELHA | 1608–1612 | 5 |
| 48 | 321–360 (35–36) | 659–660 | ÔNFALO | 1604–1607 | 4 |
| 47 | 321–360 (35) | 658–659 | ONDAS–ÔNFALO | 1598–1603 | 6 |
| 46 | 321–360 (34–35) | 657–658 | OLIVEIRA–ONAGRO | 1593–1597 | 5 |
| 45 | 321–360 (33–34) | 654–656 | OLHO–OLIVEIRA | 1585–1592 | 8 |
| 44 | 321–360 (32–33) | 653–654 | OLHAR–OLHO | 1578–1584 | 7 |
| 43 | 321–360 (31–32) | 651–653 | OITO | 1572–1577 | 6 |
| 42 | 321–360 (31) | 650–651 | OCO–OGRE | 1566–1571 | 6 |
| 41 | 321–360 (30–31) | 649–650 | O–OCEANO | 1560–1565 | 6 |
| 40 | 321–360 (30) | 648 | NUVEM | 1555–1559 | 5 |
| 39 | 321–360 (29) | 646–647 | NUDEZ–NÚMERO | 1549–1554 | 6 |
| 38 | 321–360 (28) | 645 | NUDEZ | 1541–1548 | 8 |
| 37 | 321–360 (28) | 644 | NOVE (cont.) | 1536–1540 | 5 |
| 36 | 321–360 (26–27) | 640–643 | NOME–NOVE | 1526–1535 | 10 |
| 35 | 321–360 (25–26) | 639–640 | NÓ–NOITE | 1518–1525 | 8 |
| 34 | 321–360 (23–25) | 635–638 | NINFAS–NÓ | 1509–1517 | 9 |
| 33 | 321–360 (22–23) | 632–635 | NAVE–NIMBO | 1498–1508 | 11 |

**Acumulado do Dicionário:** 1989 trechos (eram 2076; ver a revisão de 23/12 abaixo). As 11 bases que restavam foram refeitas como legenda em 16/12, conferidas nas páginas do livro que o Arthur enviou (PDFs das páginas 1–524 do arquivo).

**Revisão de 23/12 (regra da legenda):** os Trechos 1079–2076 eram 998 frases soltas; viraram 916 passagens, cada uma o parágrafo (ou os parágrafos) inteiro do livro (pp. 499–973), lido por OCR nas páginas que o Arthur mandou, com as palavras duvidosas conferidas na imagem. Na primeira parte, 77 trechos de páginas a partir da 190 ganharam o começo ou o fim que faltava, ou tiveram ruído de leitura corrigido. Ao todo, 87 trechos foram juntados no de número menor (`dados/revisao/dic-juntados-2312.json`), com as ligações. Script: `dados/ferramentas/dic_legendas_inteiras.py` (o arquivo de decisões tem o texto do livro e não fica no repositório). Onde o livro está danificado: no 1434 (fita sobre a página) as letras cobertas foram completadas e "[Para]" vai entre colchetes; no 1402 há uma linha repetida na impressão, trocada por [...]. Os 57 trechos das páginas 1–189 foram completados em 27/12 com o PDF inteiro que o Arthur mandou (29 numa sessão, os últimos 28, dic:301–422, noutra; mais o fim do 146 e do 442), conferidos na imagem da página. Os que ainda abriam com "Esse", "Mas" etc. a partir da p. 190 foram resolvidos em 27/12.

Dicionário de Símbolos concluído (XÁCTI, XEOL, ZARABATANA, ZÊNITE, ZERO, ZUNIDOR sem obra no acervo).
**Próximo:** Dicionário concluído (Trechos 674–2076). Pendências: RAIO/Poussin rejeitado (o verbete é o raio-fulgor, a obra é o raio de sol); RUPTURA/Moisés a conferir. Verbetes sem obra no acervo (revistos): ORQUÍDEA (tag "Orquídea" em van Gogh, Vista de Arles, Pomar em Flor é erro de rotulagem), OURIÇO-DO-MAR, ÓXALIS, PAINÇO, PAPELOTE, PAPIRO, PASTA, PATO, PAULÓVNIA, PELICANO, PENTÁCULO, PENTAGRAMA, PERCA, PERDA (Gemini sugeriu lamentações, Saudade, Separation — rejeitado, segunda vez: o verbete trata de objetos perdidos em sonho), PICA-PAU VERDE, PILÃO, PIRANHAS, PIRILAMPO, PLACENTA, PLÊIADES, POEIRA, POLEGAR, POLICROMIA, PÓLO, PORCO-ESPINHO, PORTA (fim: Porta do Templo), POUPA, PREPÚCIO, PROCUSTO, PROIBIÇÕES, PROSTITUIÇÃO SAGRADA, PROTEU, PSICOSTASIA, PUNHO, QUADRO (de loja), QUARENTA E NOVE, QUARTZO, QUATERNÁRIO, QUATRO (cont.), QUATROCENTOS, QUERUBIM, RABO/CAUDA, RAIO (luminoso), RECIFES, REDEMOINHO, RÉGUA/REGRA, RENA, REPOUSO, RESINA, RESPIRAÇÃO, RETÂNGULO (Gemini: Malevich rejeitado, o verbete é o quadrado longo maçônico), RINS, ROCA, RODA (fim, c-19), ROLA, ROSÁCEA, ROUXINOL, RUBI, RUIVO, RUPTURA, SABÁ (descanso), SAKAKI, SAL, SALAMANDRA, SALIVA, SALMÃO, SALTO, SAMSARA, SAPO, SARCÓFAGO, SÁTIRA, SCHEKINÁ, SECO, SEFIROT, SEGREDO, SEIO, SEIS, SELO DE SALOMÃO, SEMANA, SÊMEN, SERPENTE (Uróboro, Quetzalcoatl, Dioniso, caduceu, Temperança: sem obra), SÉSAMO, SESSENTA E QUATRO, SET, SETENTA, SETENTA E DOIS, SHALA, SICÔMORO, SID, SIEGFRIED, SIMETRIA, SIMORGH, SOBRANCELHAS, SOMA, SOPRO, STUPA, SUÁSTICA, SUBSTITUIÇÃO, SUDAÇÃO, TABACO, TABERNÁCULO, TABU, TÁBUA, TÁBULA, TABULEIRO, TACHO, TAMANDUÁ, TAMAREIRA, TAMBOR, TAMBORIL, TANCHAGEM, TÂNTALO, TAO, TAPETE, TAPIR, TARTARUGA, TEIXO, TELHA, TENDA, TEOGONIA, TESOURO, TETRAKTYS, TETRAZ, TEXUGO, TIARA, TIFÃO, TIJOLO, TÍLIA, TIRSO, TITÃS, TOMATE, TONSURA, TORI, TORNOZELO, TOTEM, TOUPEIRA, TRANÇA, TRAPÉZIO, TRÊS, TREVO, TRIÂNGULO, TRICÉFALO, TRIFORME, TRIGRAMA, TRIQUETRAQUE, TROLHA, VALQUÍRIAS, VAU, VERME, VERTICALIDADE, VESTES, VÍBORA, VIÚVA. Gemini 3ª tabela (títulos conferidos no acervo): aceitas e gravadas nos Blocos 215–220 QUATRO (Dürer, Quatro Apóstolos), RAIO (Poussin, Órion cego procurando pelo raio de sol), RODA (Burne-Jones, The Wheel of Fortune; Blake, Ezekiel's Wheels), RUIVO (Modigliani, Red-Haired Girl), SERPENTE/Uróboro (Füssli, Thor Battering the Midgard Serpent), TABACO (Almeida Júnior, Caipira picando fumo), TÁBULA (Mandalas · Europa, Representação teosófica da alquimia), TABULEIRO (Mondrian, Composition Checkerboard, Dark Colors), TIFÃO (Klimt, Os Poderes Hostis), TRÊS (Rafael e Rubens, As três Graças); rejeitadas SABÁ (o verbete é o sabá-descanso, não o das bruxas), QUATRO/As quatro feiticeiras, SERPENTE/Eve Tempted (não é Uróboro), RUPTURA/Moisés (a conferir no texto do verbete). Gemini 2ª tabela: aceitas PRESENTES (Botticelli, Graças), REBIS (Leonardo, Allegory of Joy and Sorrow), RECINTO (Böcklin, Sanctuary of Hercules), RETORNO (Rembrandt, Filho Pródigo); rejeitadas ORQUÍDEA, PERDA, QUERUBIM (putti/Cupido, não o querubim guardião), REPOUSO (o verbete é o repouso criador de Deus), RETÂNGULO, demais RETORNO; QUATRO já tinha obra. Gemini: Millais, The Return of the Dove to the Ark rejeitado para POMBO (é a pomba de Noé, verbete POMBA).

### Mapeamento de páginas dos recortes em PDF do Dicionário

Os recortes são imagens sem texto (fazer OCR, ex.: `tesseract` com `OMP_THREAD_LIMIT=1`). Cada página do PDF tem 2 páginas do livro. "n" é a página do arquivo recortado; o resultado é a primeira das duas páginas do livro (a segunda é +1).

| Arquivo recortado | Página do livro |
|---|---|
| PDF inteiro no Drive (`1kanNgmsp3CWKavJxpgx3jmoiXbFr1DAK`) | 2(n − 22) e +1 (o conector só lê até a p. 51 do PDF = livro p. 59) |
| `…-041-080.pdf` | 2n + 32 |
| `…-081-120.pdf` | 2n + 112 |
| `…-121-160.pdf` | 2n + 188 (até a p. 269) |
| `…-161-200.pdf` | 2n + 268 (começa na p. 270) |
| `…-201-240.pdf` | 2n + 348 (até a p. 429) |
| `…-241-280.pdf` | 2n + 428 (pp. 430–509) |
| `…-281-320.pdf` | 2n + 508 (pp. 510–589) |

Dicas de OCR: as páginas têm 2 colunas; o OCR da página inteira embaralha as colunas. Recorte cada meia página (coluna) e corrija a inclinação (deskew) antes do OCR. Os arquivos de recorte ideais têm 40 páginas do livro e menos de 10 MB.

## 3. Formato exato de cada trecho

Cabeçalho de cada bloco (antes do primeiro trecho):

```
Bloco NN (Arquivo XXX–YYY, págs. a–b | Livro pp. P1–P2)
Páginas cobertas: verbetes PRIMEIRO a ÚLTIMO
Total do Bloco NN: N trechos (L legenda / B base)
Total acumulado (Dicionário de Símbolos): N trechos (L legenda / B base)
```

Cada trecho (Dicionário):

```
Trecho N — Título curto e evocativo
Fonte: Jean Chevalier e Alain Gheerbrant — Dicionário de Símbolos: verbete NOME (p. X)
Classificação Taxonômica: ramo exato da Árvore Taxonômica Mestre (ex.: 5.5. Catábase (Descida ao Limbo), Noli Me Tangere, Ressurreição e Assunção) ou SEM ENCAIXE (motivo)
Âncora editorial (Ateliê Psi): uma frase que diz por que o trecho importa para o acervo
Cruzamentos: símbolos; mitos; obras (de preferência do acervo); trechos ou capítulos de O Homem e seus Símbolos
Uso: legenda
Citação completa: "texto literal do livro, com [...] onde houver corte"
```

Em *O Homem e seus Símbolos* o formato é o mesmo, sem a linha Cruzamentos, e a Fonte é "Autor — capítulo: seção (p. X)". Nesse livro, página do livro = página do PDF + 5.

Exemplo real (trecho 2 do Dicionário):

```
Trecho 2 — A abelha que desaparece no inverno e ressurge
Fonte: Jean Chevalier e Alain Gheerbrant — Dicionário de Símbolos: verbete ABELHA (pp. 3–4)
Classificação Taxonômica: 5.5. Catábase (Descida ao Limbo), Noli Me Tangere, Ressurreição e Assunção
Âncora editorial (Ateliê Psi): A alma que desce aos infernos e volta: a abelha nos túmulos como sinal de ressurreição.
Cruzamentos: crisálida, ressurreição, Perséfone; ciclo morte-renascimento em O Homem e seus Símbolos (Henderson, iniciação)
Uso: legenda
Citação completa: "Símbolo da alma, a abelha é por vezes identificada com Deméter [...]"
```

`legenda` = texto com começo, meio e fim sobre um assunto: o raciocínio completo do autor. Pode ser grande e pode usar [...] para tirar só partes acessórias; nunca começa ou termina no meio de uma frase, e todo referente fica dentro da legenda (regra do `CLAUDE.md`, 14/12). Não existe mais `base` (Arthur, 22/12): todo trecho é legenda.

## 4. Regras (obrigatórias)

1. **Conferir cada citação no PDF antes de gravar.** A citação é literal (verbatim), só com `[...]` nos cortes. Depois de gravar, conferir no Doc que o bloco entrou inteiro, sem lacunas na numeração.
2. **Nada de "não verificado".** O programa só aceita conteúdo conferido em fonte real (PDF do livro, página do museu, Google Arts & Culture, Wikidata, imagem da obra). O que não puder ser confirmado fica fora, numa lista à parte (ex.: `gemini/nao-confirmados-piloto.md`).
3. **Priorizar o acervo do app nos Cruzamentos.** Citar de preferência obras de `src/acervo-ampliado.json`. Obra de arte citada que não esteja no acervo leva a marca `[fora do acervo]`. Quando houver obra do acervo com o mesmo símbolo, acrescentar `; acervo: Artista, Título`.
4. **Linha Cruzamentos em todo trecho do Dicionário**: símbolos relacionados, mitos, obras e trechos/capítulos de *O Homem e seus Símbolos*, para associar ideias e cruzar símbolos, mitos e obras entre os livros.
5. Classificação Taxonômica só com ramo que exista na Árvore Taxonômica Mestre; se não couber, `SEM ENCAIXE (motivo)`.
6. Cada bloco cobre cerca de 40 páginas do livro e abre com o cabeçalho de totais e acumulado.
7. Um Google Doc fica pesado perto de 750 mil caracteres: abrir um Doc novo (Parte 3) quando a Parte 2 chegar perto disso.
8. Objetivo final: tudo entra no instalador do app (trechos, Cruzamentos, índice cruzado de símbolos e descritivo das obras).
9. **Mitos e Símbolos, ponto de contato (Arthur, 15/12):** o que for de mito é ligado ao respectivo mito, e o que for de símbolo ao respectivo símbolo (`src/mitos-trechos.json`, `src/simbolos-trechos.json`). Cada mito e cada símbolo se liga às obras que de fato o retratam, só pela imagem e por fonte verificável (Wikidata "retrata", museu, Wikipédia), nunca pelo título. Todo livro novo passa por essa ligação no fluxo (depois do `integra_livro.py`, antes do commit). Ligações existentes não se tiram sem o Arthur pedir.

## 5. Gemini + Google Arts & Culture (elementos das obras)

Prompt e instruções: `gemini/prompt-gemini-arts-and-culture.md`. Uma conversa nova por grupo de 2 obras. Cada resposta é conferida linha a linha (página do museu, Arts & Culture, Wikipédia ou a imagem) e só o que for confirmado entra na planilha do piloto; o resto vai para `gemini/nao-confirmados-piloto.md`.

| Grupo | Obras | Situação |
|---|---|---|
| 1 | A Primavera; Vênus e Marte (Botticelli) | gravado (aba principal) |
| 2 | Palas e o Centauro; Calúnia de Apeles (Botticelli) | gravado (aba principal) |
| 3 | Criação de Adão; Juízo Final (Michelangelo) | gravado (aba principal) |
| 4 | Natividade Mística (Botticelli); Baco (Michelangelo) | gravado (aba principal) |
| 5 | Os Quatro Cavaleiros do Apocalipse (Dürer); A Morte no Cavalo Pálido (Blake) | gravado (aba principal) |
| 6 | Visões do Além (Bosch); Hércules e Cérbero (Zurbarán) | gravado (aba principal) |
| 7 | Paisagem com a Queda de Ícaro (Bruegel); Medusa (Caravaggio) | gravado (aba principal) |
| 8 | O Beijo (Klimt); O Casal Arnolfini (van Eyck) | gravado (aba principal) |
| 9 | Alegoria da Prudência (Ticiano); Mercúrio e Argos (Velázquez) | gravado (aba "Grupos 9-11") |
| 10 | A Última Ceia (Leonardo); A Escola de Atenas (Rafael) | gravado (aba "Grupos 9-11") |
| 11 | O Cavalo Branco (Gauguin); Cavalos Saindo do Mar (Delacroix) | gravado (aba "Grupos 9-11") |
| 12 | A Transfiguração (Fra Angelico); Madalena Penitente (Ticiano) | **falta** |
| 13 | Caçadores na Neve (Bruegel); Santo Eustáquio (Dürer) | **falta** |
| 14 | A Batalha dos Centauros (Michelangelo); São Jorge e o Dragão (Rafael) | **falta** |

Cuidados já aprendidos: o Gemini erra lados (conferir posições na imagem); inventa significados que a página não diz (ficam de fora); o site do Prado bloqueia acesso automático (usar a es.wikipedia). Colunas da planilha: Obra, Artista, Ano, Ramo no acervo, Elemento, Onde está, Verbete do Dicionário, Trechos do Dicionário (nº — título), Trechos de O Homem e seus Símbolos (nº), Situação, Conferência, Nota da conferência.

Caderno do Colab (`gemini/descritivo_obras_colab.ipynb` + `como-rodar-no-colab.md`): gera os elementos das ~7 mil obras com a própria chave do Gemini (guardada no Secret `GEMINI_API_KEY` do Colab, nunca no código). Ficou de lado por ora e **nunca foi rodado com a API de verdade**.

## 6. Índice Cruzado do acervo completo

Estado atual: usa os trechos do Dicionário até o 894 (verbetes A–E) e os 355 de *O Homem e seus Símbolos*. São 1.974 obras e 2.636 ligações (2.065 pelo Wikidata "retrata" e 571 pelas palavras do título da obra).

Como rodar de novo (detalhes em `indice-cruzado/LEIA-ME.md`):

1. Exportar como texto puro os 3 Docs de trechos (Drive → Arquivo → Fazer download → Texto simples, ou a API do Drive com `text/plain`): `dic1.txt`, `dic2.txt`, `homem.txt`.
2. Usar `src/acervo-ampliado.json` (ramo `main`).
3. `pip install openpyxl` e rodar: `python3 -I indice_cruzado.py acervo-ampliado.json dic1.txt dic2.txt homem.txt saida.xlsx`
4. Subir o `.xlsx` ao Drive (abrir como Planilhas) no lugar da planilha antiga, e rodar `ferramentas/xlsx2csv.py saida.xlsx planilhas indice-cruzado` para atualizar os CSVs aqui.

Regras do script: liga só o nome exato do verbete, plural/singular ou sinônimo seguro da lista `ALIAS`; palavras ambíguas (`AMBIGUAS`) nunca ligam; as palavras do título passam pela lista de exclusões `TITULO_FORA`.

Próximos passos do índice: rodar de novo a cada bloco novo do Dicionário; parte 2 = enriquecer as 200 obras mais citadas (aba "Obras mais citadas").

## 7. Atualizar os trechos deste repositório

```
python3 -I ferramentas/parse_trechos.py dic2.txt "Dicionário de Símbolos (Chevalier & Gheerbrant)" trechos/dicionario-de-simbolos-parte2.json trechos/dicionario-de-simbolos-parte2.md
```

O script confere numeração (sem duplicatas nem lacunas), campos vazios e a contagem legenda/base.

## 8. Decisões em aberto

- Plano de cruzamentos do Dicionário como eixo entre os livros (fichas de verbete, linha "Símbolos-chave", séries de posts): aguardando aprovação do usuário.
- Dürer, "Melancolia I": está no ramo 8.2 do Lote 02 com âncora genérica; o provável é 6.1 (não alterado).
- O acervo traz o Juízo Final de Michelangelo com ano 1600 (o certo é 1536–1541).

## Pendente para o app (enviar junto com a próxima leva, quando o usuário pedir o instalador)
- `dados/pendente-app/*.patch`: prefixos e sufixos na busca e na análise (novo `src/afixos.js`; ganchos em `app.js`, `sentidos.js`, `index.html`). Ex.: sincericídio = sinceridade desmedida. Já aplicado no `main` em 14/12 (ver "Pendências do app" abaixo).

## O Livro dos Símbolos (Taschen/ARAS) — trechos

- Fonte: `fontes/livro-dos-simbolos.txt` (pp. 1–46 transcritas pelo usuário; pp. 47–808 OCR, não revisado: conferir na imagem da página antes de gravar).
- Gerador: `python3 ferramentas/gen_taschen.py N primeiroTrecho acumuladoAntes saida.txt` (dados em `ferramentas/taschen_blocos.py`; ERROS deve ser []). Depois juntar em `fontes/doc-trechos-livro-dos-simbolos.txt` e rodar `parse_trechos.py` → `trechos/livro-dos-simbolos.{json,md}`.
- Google Doc atual (1134 trechos, com Joelho, 13/12): 1FQxjmfzyNEPMwYgIchxcAT9ESxpFNtBAlrn01qON1QM
- Feito: Bloco 01 (Criação e Cosmo, OVO a COMETA, pp. 14–35), Trechos 1–29; Bloco 02 (Água, OCEANO a BOLHA, pp. 36–55), Trechos 30–50; Bloco 03 (Ar, Vento e Tempo Meteorológico, CÉU a NEVE, pp. 56–79), Trechos 51–104; Bloco 04 (Fogo, Luz e Escuridão, FOGO a ESCURIDÃO, pp. 82–103), Trechos 105–155; Bloco 05 (Terra, PEDRA a ILHA, pp. 104–125), Trechos 156–200; Bloco 06 (Árvores, ÁRVORE a YAKSHI, pp. 128–145), Trechos 201–235; Bloco 07 (Plantas e Flores Mágicas, JARDIM a MANDRÁGORA, pp. 146–182), Trechos 236–291; Bloco 08 (Criaturas Primordiais, CARACOL a COBRA, pp. 184–201), Trechos 292–321, conferido nas imagens do PDF em partes (13/12). Citações dos Blocos 03 a 07 conferidas nas imagens das páginas; ~80 erros de OCR corrigidos em fontes/livro-dos-simbolos.txt (inclui a legenda 2 da p. 64, que faltava); no Bloco 04, blocos ilegíveis do OCR reescritos a partir da imagem (Fogo, Centelha, Solstício, Crepúsculo, Pôr-do-sol, Noite, Escuridão).
- Bloco 09 (Criaturas Aquáticas, PEIXE a AMÊIJOA/OSTRA, pp. 202–216), Trechos 322–346. Blocos 10 em diante: feitos em paralelo por agentes (guia `AGENTE-TASCHEN.md`; cada Bloco em `ferramentas/taschen_bNN.py`). PDF em partes de 100 pp. (enviadas pelo usuário em 13/12): página do PDF = número do OCR; nesta zona a página impressa = OCR − 1.
- Atenção: nos ficheiros do OCR (`=== p. N ===`) o número N está 2 acima da página impressa nesta zona do livro (o Remoinho impresso p. 46 está em `=== p. 48 ===`). Use sempre a página impressa na Fonte. Conferir cada citação do OCR na imagem da página; os erros achados (acento, travessão) são corrigidos na fonte.
- Edição inglesa (The Book of Symbols, PDF com texto, numeração impressa igual): usar para conferir legendas e leitura, nunca para citar.

## Árvore mestre — Eixo XI (13/12/2026)
- Acrescentado o EIXO XI — NATUREZA VIVA (11.1 Jardim/Temenos, 11.2 Plantas de Poder, 11.3 Flor e Fruto, 11.4 Animais-Guia), a pedido do usuário; pode ser revisto.
- Livro dos Símbolos, Bloco 07: 11 trechos reclassificados (Jardim → 11.1; Cogumelo e Mandrágora → 11.2; cálice do lírio, lótus da lama e pêssego → 11.3). Não há mais SEM ENCAIXE nesse livro.
- Dicionário parte 1 (Doc e json/md): Trechos 1 abelha, 145 animais → 11.4; 66 alho, 207 artemísia → 11.2; 18 acanto, 116 amor-perfeito → 11.3.
- O app (`src/taxonomia.json`, no `main`) ainda não tem o Eixo XI. Não foi alterado: precisa de pedido do usuário.

## A Psicologia das Cores (Eva Heller) — fonte não junguiana (13/12)
- 154 trechos, um Bloco por cor (13 cores). Âncora sempre começa com "Fonte não junguiana (psicologia das cores)"; Classificação = ramo da Árvore só em 12 casos, senão `SEM ENCAIXE (psicologia das cores)`.
- Referência: capítulo da cor + seção (o ePub não tem paginação).
- Arquivos: `fontes/doc-trechos-psicologia-das-cores.txt`, `trechos/psicologia-das-cores.json/.md`, `cores/acordes-heller.json` (194 acordes com porcentagens; os acordes só em prosa ficaram fora).
- Google Doc: 13o7bjkUnRmU1rg30U6AdTQDGAO6BAyR0ZtDOQodH9ps

## Pendências do app (todas aplicadas no `main` em 14/12; a pasta dados/pendente-app/ foi apagada)
- 0001–0002: prefixos e sufixos na busca.
- 0003: acordes cromáticos de Eva Heller no Ateliê, embaixo de "Emoções e sentimentos" (src/acordes-heller.js; mapa emoção → conceitos da Heller em HELLER_EMO).
- correcoes-acervo.md: Ensor, The Intrigue = 1890.
Tudo aplicado no `main` em 14/12/2026 (0001–0044). Desde então o app e os dados ficam no mesmo ramo, e push não gera instalador.

## Docs de trechos no Google Drive (atualizado em 14/12/2026)

Pasta do projeto no Drive: `1OeKgeUhRRl33OKor2FxLgrMnrIPVK31R`. Cada Doc é gerado de `src/trechos-livros.json`.
Os Docs marcados com ✎ foram criados pelo conector do Drive, então o Claude consegue editar, mover e apagar.
Os outros foram feitos por sessões antigas e só o Arthur mexe neles.

| Livro | Trechos | Doc |
|---|---|---|
| O Homem e seus Símbolos ✎ | 355 | `1yI7v8XZ6OXfackzZtKzinLY25S1MVX7sKf3UhsoHess` |
| OC 9/1 Arquétipos e Inconsciente Coletivo ✎ | 370 | `1Xq9OirY68U38zps0gtWj3wU-99nvyi1djBZAVLlStLE` |
| OC 12 Psicologia e Alquimia ✎ | 544 | `1Za4YNe9AoyPlb93H7S2ztkoxHfU1f6bKmbeMg1ywZVc` |
| Dicionário de Símbolos, parte 1 de 4 ✎ (24/12, trechos 1–604) | 603 | `1eleDTwUpiuVblBDgPKltNGOA6w8zGiTr7OgxieA1tnw` |
| Dicionário de Símbolos, parte 2 de 4 ✎ (24/12, trechos 605–1102) | 494 | `1_tUQVwKJxUDK4HaPg8edc3J1116_zub56Ud2w7PhP14` |
| Dicionário de Símbolos, parte 3 de 4 ✎ (24/12, trechos 1103–1589) | 462 | `105kEgMy11y3JZBTerfWDZaQqVYArOIh8ipZoV2i1kug` |
| Dicionário de Símbolos, parte 4 de 4 ✎ (24/12, trechos 1590–2076) | 430 | `1Dr2HZO2hgoYunMr--csrEhJY_zOeefrRHFqhcjJKhj8` |
| OC 5 Símbolos da Transformação ✎ | 297 | `1GUznUBycxgcycNATIQ_ZQrtD4cVIP3DbDZZw3EFjSBc` |
| OC 8/3 Sincronicidade ✎ | 151 | `1-AEFnb9ZPP01zYIpTO9BCSxJAslpOxHGae1QaurgCbA` |
| Tipos de Personalidade (Sharp) ✎ | 131 | `1l-Uf1LSTQKiw1YFk1zr0hAZrmspUqBCOT0ehqFZPa9o` |
| OC 6 Tipos Psicológicos ✎ | 918 | `1lNBw5-LzKxd9clPK8jhcldu-ml2y3MHoBUr-s1mbjPU` |
| Livro de Ouro da Mitologia (Bulfinch) ✎ | 557 | `1gciyUJiqsfx3s7SeehFCOgie24cKT377XqfssxEHMVA` |
| O Livro dos Símbolos (Taschen) ✎ | 1134 | `1FQxjmfzyNEPMwYgIchxcAT9ESxpFNtBAlrn01qON1QM` |
| O Eu e o Inconsciente (OC 7/2) ✎ (24/12, completo) | 126 | `110TGn4sK90EEVXPFY6Kq_Igycla85ItZH_b6538Oapo` |
| Psicologia das Cores (Heller), só cores ✎ — trechos tirados do app em 15/12 | 154 | `13o7bjkUnRmU1rg30U6AdTQDGAO6BAyR0ZtDOQodH9ps` |

Link de cada Doc: `https://docs.google.com/document/d/<ID>/edit`.

Dicionário (24/12): refeito do programa depois da revisão de 23/12 (1.989 trechos, passagens inteiras; a numeração tem saltos porque 87 foram juntados). Agora são 4 Docs, porque as passagens inteiras somam 2,37 milhões de caracteres. Os 2 Docs antigos (parte 1 e 2 de 2) foram para a pasta "PARA APAGAR" com o título "[ANTIGO, antes de 23/12]". O conector do Drive não troca o conteúdo de um Doc: para atualizar, gerar o texto com `python3 -I dados/ferramentas/doc_drive_md.py <sigla> "<nome>" <pasta>` e criar um Doc novo importando o .md.

As versões antigas, feitas por outras sessões, devem ser apagadas pelo Arthur:
- Homem: `1rgp-LakUBVj2E7eiwGc_YsoDQP41kNVgn6_EzjH4VQs`, `1ScVmP4iNFPW_yTvU8-nsz4dMD04krJtUlmzInEgzLz4`, `1EyjVQ__fxY427_FkTow4TazpFVEZ37IYDjZ6OGKHqDE`
- OC 9/1: `1mEOruyF3aXRHmda__muwF5DsOGnWLbCaqZ8TofNmhC8`, `127se3U0HvX5CN4aqqEu65sMjXuuo5qIsBAED0fjErMU`

A pasta "🗑️ PARA APAGAR" (`1Q4rO6yBJ40zNsk1EKeNUdwJsnUmyzvdb`) guarda material antigo para o Arthur apagar.

## Estado do `main` em 15/12/2026 (commit 778b8e8)

### Concluído e já no `main`
- **Em 27/12 o app tem 9.100 trechos em 40 livros**, todos legenda: dic 1989, liv 1036, hom 284, oc9 362, oc12 321, oc5 282, bul 533, sha 113, oc6 742, oc83 131, oc3 124, oc71 136, cam 345, deu 317, mem 78, lib 215, hop 36, ste 53, hil 259, vfi 32, vff 90, oc81 60, oc82 100, oc15 5, kast 52, oc92 53, bach 51, oc161 50, oc111 57, nise 97, vfa 62, oc10 107, kast2 51, edi 104, oc182 217, kat 75, vfp 146, kal 84, oc72 126, vfr 125. (Os números da tabela abaixo são de 15/12.)
- Livros novos desde 14/12, todos conferidos no PDF:

| Livro | Legendas |
|---|---|
| OC 6 | 742 |
| Sharp | 113 |
| Sincronicidade | 133 (256 correções de OCR conferidas na imagem) |
| Bolen | 317 |
| Memórias | 78 |
| Liber Novus | 215 |
| Hopcke | 36 |
| Stein | 53 |
| Hillman | 259 |
| von Franz, Interpretação dos Contos de Fada | 32 |
| von Franz, O Feminino nos Contos de Fada | 90 |
| OC 8/1 A Energia Psíquica (15/12, do .txt do epub que o Arthur enviou; revisado na regra de legenda) | 60 |
| OC 8/2 A Natureza da Psique (15/12, do .txt do epub que o Arthur enviou) | 100 |
| von Franz, O Significado Psicológico dos Motivos de Redenção nos Contos de Fadas (27/12, do ebook enviado pelo Arthur; sigla vfr) | 125 |

  As diferenças com o OCR bruto são correções conferidas na página, cada uma com Obs. editorial.
- **Acervo, fichas e descrições:**
  - Mandalas do Met com descrições traduzidas do texto do museu, com link da fonte (commits 771c13b a f2073be).
  - O filtro Mandalas mostra só mandalas (82). As demais foram para grupos próprios.
  - O subtítulo do Acervo fica numa linha só.
- **Biblioteca:**
  - A aba Conceitos saiu.
  - "Importar livro" foi para o topo.
  - A etiqueta Legenda/Base saiu.
  - Os trechos da Psicologia das Cores saíram (agora estão em `dados/trechos-fora-do-app.json`).
- **Emoções:** saíram as emoções dos trechos. A emoção do post e as emoções das obras continuam.
- **Mitos e Símbolos:** os textos sem fonte foram trocados por trechos dos livros (`src/mitos-trechos.json`, `src/simbolos-trechos.json`). Cada um tem um trecho em destaque, "Mais trechos" e o botão "Usar no Ateliê".

- Contagem por livro no app (30/12, 78 livros, 11986 trechos): dic 1989, liv 1025, oc6 740, bul 533, oc181 403, oc9 356, cam 326, deu 309, oc12 287, hom 284, oc5 275, hil 259, das 248, oc182 217, lib 215, jac 198, kds 174, oc103 168, oc17 153, vfp 146, oc113 121, kna 143, oc71 132, oc83 131, oc72 126, vfr 125, oc3 118, kan 113, sha 109, s25 108, oc10 107, emj 107, eli 106, edi 102, oc82 100, nise 97, oc112 97, vff 90, vfs 85, oc114 85, kal 84, oc115 82, mem 78, kat 75, jhe 68, vfa 62, oc81 60, she 59, oc111 57, oc101 54, ste 53, oc92 53, kast 52, bach 51, kast2 51, oc161 49, kim 42, sti 38, hop 36, neu 35, vfi 32, ens 28, vfra 25, kvp 24, nec 24, fsv 22, oc13 21, ksm 20, rjp 20, jab 20, krm 19, jwe 17, sfg 16, faa 14, bpe 13, deh 12, bpf 8, oc15 5.
- Os números da tabela "Docs de trechos no Google Drive" são da versão dos Docs, não do app.

### Pendências em aberto, por prioridade
1. ~~Testar os botões "Usar no Ateliê" e "Usar na legenda"~~ **Feito em 15/12** (teste com trechos de 47, 387, 2.228 e 2.799 caracteres):
   - "Usar no Ateliê" (Mitos e Símbolos) criava o post sem legenda, sem a fonte e com o trecho inteiro numa lâmina só. Agora usa o mesmo caminho da Biblioteca (`criaPostFrase`): o trecho entra na legenda uma vez, entre aspas e com a fonte, e as lâminas são montadas.
   - A legenda repetia o trecho duas vezes quando o texto do post era o próprio trecho. Agora sai uma vez só (`gerarLegenda` em `jungview.js`).
   - Trecho longo: as lâminas vão até 10 e levam só o começo. O passo Arte avisa isso, e o trecho inteiro fica na legenda. Passando de 2.200 caracteres, o contador da legenda fica vermelho; o corte com [...] é decisão do Arthur, o app não corta sozinho.
   - "Usar na legenda" (Biblioteca) já punha o trecho e a fonte antes da assinatura, nos dois modos (legenda automática e escrita à mão).
   - Corrigido também um erro que travava os "Trechos dos livros" do Ateliê desde a retirada das emoções dos trechos (`e` sem definição em `cruzamento.js`).
2. ~~**Kast**~~ **Feito:** `kast`, `kast2`, `kat` e `kal` estão no app.
3. **Biblioteca, persistência:** o livro importado fica gravado só no armazenamento do app (`kvSet`: `jung:livros`, `jung:txt:*`, `jung:arq:*`). Ainda não foi confirmado que isso sobrevive ao fechar o app instalado no Windows, nem que existe salvamento em disco. A versão instalada no PC do usuário é antiga (ainda mostra Conceitos e a etiqueta Legenda). Instalador só quando o usuário pedir.
4. ~~**Obras sem descrição própria**~~ **Feito:** as 7.345 obras de `src/acervo-ampliado.json` têm descrição (campo `desc`) e miniatura.
5. **Emoções das obras** (`src/emocoes-obras.json`, inferidas pelo título e pela descrição; desde 17/12 ligadas pelo Q-id da obra, não mais pela posição: 6 obras de Giotto estavam com as emoções da obra vizinha; 5.562 obras têm emoção, as entradas depois de 13/12 não têm). **Decisão do Arthur (17/12): as emoções ficam**, com o filtro de emoção.: perguntar ao usuário se saem, junto com o filtro de emoção do Acervo.
6. **Mitos e Símbolos:**
   - Todos os 40 mitos e 100 símbolos têm trecho (27/12). "prisma" ganhou 11 (OC 9/1, OC 12 e os dois dicionários, pelo arco-íris e a cauda de pavão).
   - Com poucos trechos (menos de 5): gaiola 1, ampulheta 2, ruína 2, xadrez 3, cadeira 4, ouroboros 4, relógio 4; mitos atlas 2, sísifo 2, quíron 3, eco 4.
   - Ligação mito/símbolo → obras do acervo: feita em 15/12 só por imagem e fonte verificável (ver "Mitos e Símbolos → obras" abaixo). Sem nenhuma obra que os retrate (27/12): mitos sisifo, puer, senex, grande-mae, hestia, graal, androgino; símbolos ouroboros, fio.
7. **von Franz:** Interpretação conferida na imagem do PDF (16/12): trechos 15 a 21 corrigidos ("curopéias", "diabo, Em", aspas, trema; o 15 ganhou a frase do "Grande Juiz" e a do fogo como emoção, de que a conclusão depende), e o 21 ligado a Grande Mãe e mar. *O Feminino nos Contos de Fada* (vff): os 90 trechos conferidos na imagem do PDF (16/12), 217 erros de leitura corrigidos (acentos, vírgula no lugar de ponto, trema, letras trocadas); erros do próprio livro corrigidos também, a pedido do Arthur (16/12), sem Obs. editorial ("egípcios", "maldição de Apolo", "agressividade", "deixamos de ser bons"); "viscejam" fica como está.
8. **Dicionário de Símbolos:** feito (16/12). As 11 bases viraram legenda, conferidas na imagem do livro. Nenhuma delas trata de mito ou símbolo da lista de Mitos e Símbolos, então não houve ligação nova.
9. ~~**Divisão do trabalho**~~ (OC 7/1, OC 7/2, Bulfinch, Livro dos Símbolos e OC 3 concluídos): desde 15/12 o Arthur pediu que tudo seja feito nesta sessão (antes, OC 7/1, OC 7/2, Bulfinch, Livro dos Símbolos e OC 3 eram da outra sessão).

- **Texto da OC 10/4 (16/12):** `dados/fontes/oc10.txt` feito das duas versões .txt que o Arthur enviou. Texto da versão "cgjung" (menos erros de conversão: "eletr6nica", "H6rus", "totalidadade" etc. estão na outra), notas de rodapé e legendas dos quadros tiradas, §§ 589–824 postos pela versão "zlib" (a única que tem os números), capítulos em `⟦c …⟧`. As 47 palavras em que as versões discordam estão em `dados/revisao/oc10-diferencas-1612.txt`; erros claros de conversão comuns às duas (rn→m, "a santo"→"O santo", números de nota grudados etc.) foram corrigidos na fonte e listados em `/mnt/project-files/oc10-palavras-divergentes.md`. 96 trechos novos (16/12, pedido do Arthur): `dados/ferramentas/oc10/specNN.py` dizem os §§ e `monta.py` copia a citação da fonte (nunca digitada) para `parteNN.py`; `parte00` são os 4 antigos (ids oc10:1–4 mantidos). Epílogo (§§ 797–824, `spec08`) feito no mesmo dia, a pedido do Arthur: +13. Total oc10: 107, todos legenda (16/12: oito bases viraram legenda; as 6 que eram só relato de sonho ou enredo — sonhos 1–2 §627, aranha §666, dois sóis §683, sonho 7 §712, Angelucci §§797–798, Midwich §§821–822 — foram juntadas à legenda do comentário logo depois delas; por isso os ids oc10 a partir dessas posições foram renumerados e as ligações de mitos, símbolos e Índice remapeadas, nenhuma perdida), com 63 ligações novas a mitos e símbolos. Ficaram fora de propósito: sonho 6 (paciente em tratamento), trechos sobre doença de terceiros e a esposa de Angelucci. Títulos evitam palavras genéricas ("crianças", "nuvem") que o Índice ligaria a centenas de obras.

### Como entrou o OC 8/1 (15/12)
- Fonte: `dados/fontes/oc8-1.txt`, feita do .txt (convertido de epub) que o Arthur enviou: notas de rodapé tiradas, `[n]` virou `⟦§ n⟧`, títulos dos capítulos viraram `⟦c …⟧`.
- Partes: `dados/ferramentas/oc81/parte01.py` a `parte03.py`. Cada citação é copiada do livro (parágrafos inteiros ou cortes com [...] só em partes acessórias) e foi conferida por `gen_livro.py` e de novo contra o arquivo original.
- `integra_livro.py` não usa mais emoções: grava `dados/trechos/<base>.json`, o Doc de texto em `dados/fontes/doc-trechos-<base>.txt` e o Índice.
- Ficaram de fora: §92 depois de "formação do símbolo individual" (o texto do arquivo está corrompido em "sinal eloqa Christian Science") e o exemplo do fim do §94.
- O Doc do OC 8/1 no Google Drive ainda não foi criado.
- **Revisão de 15/12 (regra de legenda: começo, meio e fim, referente dentro da legenda):** de 63 passaram a 60. Juntos: o dragão-baleia (§68–70), a dança dos Watchandis e o leito nupcial (§83–85), a dança do búfalo e o batismo do navio (§86–87). O início do "Onde foi parar a libido" agora traz a frase inteira do §34 e o fim do §35 ("nessa área"). "O lodo e os germes" terminava em "reflexão abaixo": a frase saiu. "Só a experiência direta" começava em "desses medos": começa na frase seguinte. "Wakanda" começava em "ilustrá-lo": agora traz o §114 antes.

### Como entrou o OC 8/2 (15/12)
- Fonte: `dados/fontes/oc8-2.txt`, do .txt (convertido de epub) que o Arthur enviou, §§131–815, caps. II a XVII. Partes: `dados/ferramentas/oc82/parte01.py` a `parte06.py`, conferidas por `gen_livro.py` e de novo contra o arquivo original (106 pedaços, 0 faltando).
- Já entrou com a revisão da regra de legenda: legendas juntadas quando uma dependia da anterior (função transcendente e transferência; herói solar e imagens míticas; o violeta do arquétipo com o §415; os grandes sonhos com a pintura do sonho de Nabucodonosor) e inícios completados com o parágrafo anterior quando havia "isto", "esta", "nossa analogia" sem referente (§166, §171, §228 parcial, §338 fim, §408, §691–692, §745). Um corte com [...] no §739 tirava a ideia central e foi desfeito.
- Ficaram de fora: os casos clínicos (§164, §183, §303–313, §317–320, §809), passagens com termos raciais datados (§228 fim, §780–783), §338 (comparação entre confissões religiosas), §358, a tabela do §149, §476 (sem referente) e o trecho corrompido do §356 ("100 uniaginara").
- O Doc do OC 8/2 no Google Drive ainda não foi criado.

### Mitos e Símbolos: revisão das ligações dos trechos (15/12)
- Todos os 24 livros do app foram revistos: 1.470 ligações novas de trechos a mitos e símbolos (nenhuma tirada). Por livro: dic 243, deu 168, oc9 127, oc5 115, cam 115, oc12 100, bul 89, hom 84, lib 59, liv 151, hil 42, oc6 33, vff 29, oc82 22, oc71 21, oc83 20, hop 17, vfi 14, ste 9, oc81 3, oc3 3, sha 3, mem 3. O OC 7/2 será ligado depois de refeito (os ids mudam).
- Critério: o trecho narra ou interpreta o mito ou o símbolo; menção de passagem e metáfora solta não ligam. Nos dicionários (dic, liv), liga pelo verbete. "sombra" = arquétipo junguiano; "nekyia" inclui viagem noturna e descida ao mundo dos mortos; "roma" = romã.

### Descrições das obras pela imagem (15/12, concluído)
- As obras sem `desc` em `src/acervo-ampliado.json` recebem uma descrição feita olhando a miniatura (`src/miniaturas/<q>.webp`): só o que se vê (figuras, poses, roupas, cores, cenário, técnica quando é visível, inscrições legíveis). Nada de cena tirada do título e nada de interpretação simbólica.
- Quando o campo `r` (Wikidata "retrata") traz nomes ou temas (itens com inicial maiúscula), a descrição termina com "Segundo o Wikidata, retrata: ...".
- Obras cuja miniatura não mostra a obra (verso de painel, fragmento ilegível, foto da sala do museu) ficam sem descrição, listadas em `dados/obras-sem-descricao.json`.
- Feito em lotes, na ordem do acervo. Lote 1: 626 descrições (de Botticelli até parte de Georges de La Tour); 2 obras na lista à parte. Lote 2: 596 descrições (de La Tour até parte de John Everett Millais, passando por Caspar David Friedrich, Turner, Delacroix e Géricault); 4 obras na lista à parte. Lote 3: 793 descrições (de Millais até parte de Paul Cézanne, passando por Waterhouse, Böcklin, Moreau, Redon, Klimt, Hilma af Klint, Monet, Renoir, Degas, Morisot, Mary Cassatt e Van Gogh); 7 obras na lista à parte (fotos de sala ou de interior em vez da obra).  Lote 4: 798 descrições (de Paul Cézanne até Albert Gleizes, passando por Gauguin, Seurat, Munch, Schiele, Kirchner, Franz Marc, Kandinsky, Ensor, Juan Gris e Robert Delaunay); 2 obras na lista à parte (imagem de raio X e foto do artista no ateliê em vez da obra). Lote 5: 786 descrições (de Albert Gleizes até Nicolas Poussin, passando por Léger, Malevich, Giotto, Fra Angelico, Piero della Francesca, Jan van Eyck, Bronzino, Parmigianino, El Greco, Zurbarán e Ribera); 14 obras na lista à parte (fotos de sala, capela, igreja ou museu, montagens com várias obras, em vez da obra). Lote 6: 550 descrições (de Nicolas Poussin até Alfred Sisley, passando por Fragonard, Hokusai, Hiroshige, Ingres, Courbet, Manet, Caillebotte e Toulouse-Lautrec); nenhuma obra nova na lista à parte. Lote 7: 544 descrições (de Alfred Sisley até Amedeo Modigliani, passando por Pissarro, Rossetti, Burne-Jones, Watts, Puvis de Chavannes, Hodler e Vallotton); 4 obras na lista à parte (fotos de sala ou de moldura, imagem pequena demais ou escura demais para ver a obra). Lote 8: 649 descrições (de Amedeo Modigliani até Élisabeth Vigée Le Brun, passando por Klee, Mondrian, Boccioni, Almeida Júnior, Pedro Américo, Victor Meirelles, Eliseu Visconti e Mucha); 1 obra na lista à parte (imagem que não mostra a obra com clareza). Lote 9 (último): 288 descrições (Vigée Le Brun, Matisse, uma obra de Vallotton que tinha ficado de fora e todo o conjunto Mandalas: Tibete, Nepal, Japão, China, Índia, Europa e outras); 2 obras na lista à parte. Com isso, 7.044 das 7.080 obras têm descrição e as 36 restantes estão em dados/obras-sem-descricao.json.

### Mitos e Símbolos → obras do acervo (15/12)
- `dados/ferramentas/liga_obras_mitos_simbolos.py` liga cada mito e cada símbolo às obras que o retratam. Fontes: o campo `r` (Wikidata "retrata"; para mitos, só rótulos com maiúscula, para "hera" planta não virar Hera), a `desc` feita pela imagem ou do museu, o grupo de mandalas do museu e, só depois de conferidos um a um com a imagem, textos da Wikipédia ou do museu (`dados/mitos-simbolos/conferidos-wikipedia.json`). O título nunca entra. Exclusões conferidas ficam em `EXCLUI` no script.
- Saída: `src/mitos-obras.json`, `src/simbolos-obras.json`, `dados/mitos-simbolos/relatorio.json` e a planilha `dados/planilhas/indice-cruzado-mitos-simbolos.csv` (obra, mito ou símbolo, origem da ligação, trechos de todos os livros ligados a ele).
- Resultado: 326 ligações mito→obra e 4.845 símbolo→obra. Sem nenhuma obra (rodada final): mitos sisifo, puer, senex, grande-mae, hestia, graal, androgino; símbolos ouroboros, fio, narciso.
- Rodada de 16/12 (pedido do Arthur: ligar o restante do acervo): com as descrições novas e o surrealismo, mais palavras da descrição pela imagem passaram a contar (aves como pombo, pato, ganso, galinha, abutre; baía, enseada, golfo; canal, chafariz; jangada, galera; pinheiro, cipreste, palmeira, oliveira, salgueiro, choupo, bétula; campanário, minarete; sabre; esqueleto), com exclusões conferidas (madeira de choupo do suporte, flor de laranjeira, folha de palmeira, coroa de oliveira, Oliveira sobrenome, "lago ou baía", "como esqueletos"). Obras com pelo menos um mito ou símbolo: 3.307 de 7.345. As outras 4.038 (retratos, figuras, interiores, naturezas-mortas, abstratas) não mostram nenhum dos mitos ou símbolos da lista, nem o Wikidata diz que retratam, e ficaram sem ligação.
- Símbolos novos (16/12, pedido do Arthur: "aumenta a lista de simbolos"): 31 (céu, nuvem, noite, casa, cidade, flor, maçã, pão, vinho e uva, livro, cruz, anjo, cão, gato, leão, instrumento musical, dança, nudez, coluna, mãe e filho, banho, beijo, neve, templo, coração, círculo, quadrado, espiral, lírio, trigo, boi e vaca), em `window.SIMBOLOS` (`src/data.js`). Cada um só entrou porque os dicionários do app (dic, liv) têm verbete dele: os trechos são ligados pelo verbete (`simbolos-trechos.json`). As obras, pelo script (padrões na descrição pela imagem e rótulos do Wikidata; nunca o título). No "retrata" do Wikidata, `simbolosDaObra` aceita os novos só como palavra inteira (`SIMB_NOVOS` em `ponto-contato.js`). Com eles, 4.748 das 7.345 obras ligadas a algum mito ou símbolo; 2.597 sem (retratos e figuras sem nada além da pessoa).
- Cartão do trecho na Biblioteca (pedido do Arthur, 16/12): mostra "Obras do mesmo mito/símbolo" com até 4 miniaturas (abrem a ficha) e botões "Ver mais" que levam à tela do mito ou do símbolo já filtrada (`ponto-contato.js`, embrulha `cartaoTrecho`).
- No programa (`src/ponto-contato.js`): Mitos mostra "Obras que retratam o mito" antes das "Outras obras ligadas pelo Índice"; Símbolos mostra "Obras que retratam"; `simbolosDaObra` junta os símbolos conferidos aos que já vinham; e o Índice Cruzado de cada obra passa a ter os trechos de todos os livros ligados aos mitos e símbolos que ela retrata (calculado ao abrir, sem aumentar `trechos-livros.json`).
- Ligações só pelo título: contadas em 15/12 (`dados/ferramentas/conta_ligacoes_titulo.py` → `dados/mitos-simbolos/ligacoes-so-pelo-titulo.json`, retrato de antes) e, com o ok do Arthur, tiradas no mesmo dia:
  - Símbolos da obra: `simbolosDaObra` não usa mais o título (nem o português nem o inglês); fica o conferido mais o que o Wikidata diz que a obra retrata. Das 280 ligações que dependiam só do título, ficaram 51 (7 que a descrição já mostrava e 44 conferidas na imagem, em `conferidos-wikipedia.json` → `_simbolos`); saíram 229. "Símbolos nesta obra" na ficha também deixou de usar o título.
  - Índice Cruzado: `dados/ferramentas/tira_ligacoes_titulo.py` tirou 1.143 verbetes de obra que só o título dava e 11.236 ligações obra→trecho que dependiam deles; 4.629 ficaram porque o trecho também passa por um mito ou símbolo que a obra retrata. Em `trechos-livros.json` são 120.846 ligações; no programa, com os trechos dos mitos e símbolos conferidos de todos os livros, 245.716 ligações em 4.715 obras. A planilha de ligações e o xlsx perderam as 1.207 linhas "Título da obra", e `indice_cruzado.py` não liga mais pelo título.

### OC 7/2 refeito com a regra de legenda (16/12)
- 94 legendas novas (§202–406, raciocínio completo) em `dados/ferramentas/oc72/parte01–07.py`, conferidas no texto do livro (`dados/fontes/oc7-2.txt`); ids oc72:242–335.
- `parte08.py`: 18 trechos antigos mantidos com o mesmo número (Prefácio, nota da culpa prometeica, Apêndice). Partes antigas em `oc72/antigo/`.
- Os 172 trechos antigos de §202–406 saíram; suas ligações (Índice, Mitos, Símbolos) passaram para a legenda nova que contém o mesmo texto (`dados/revisao/oc72/mapa-ids-1612.json`). Mitos/Símbolos: +10 ligações.
- Integração: `dados/ferramentas/integra_oc72.py`. Não usar integra_livro.py no oc72 (renumeraria).
- **Apêndice refeito (24/12):** "A estrutura do inconsciente" (a conferência de 1916) tinha 16 trechos antigos e curtos, de antes da regra de legenda. Viraram 30 legendas (`oc72/parte09.py`, ids oc72:336–365), cada uma um raciocínio inteiro, recortadas do `fontes/oc7-2.txt` pelo começo e pelo fim (nada digitado) e conferidas por `gen_livro.py`. Os colchetes com que a edição marca a segunda redação foram omitidos, com Obs. editorial nos 6 trechos onde havia colchete. Ficaram de fora: a astrologia e as crenças da época (Christian Science, Teosofia), os casos dos "iluminados" depois da análise, o respeito aos tipos e a frase truncada no livro sobre o significado hermenêutico ("Seria atribuirmos, porém…").
- Os 16 antigos (222–241) saíram; as ligações deles passaram para a legenda nova que contém o texto (`dados/revisao/oc72/mapa-ids-2412.json`). Mitos +2 (herói, andrógino) e símbolos +3 (herói, máscara, espelho); nenhuma ligação tirada. `parte08.py` agora guarda só o Prefácio (oc72:1) e a nota da culpa prometeica (oc72:53).
- O OC 7/2 está completo no app: 126 trechos, todos legenda (Prefácio, §§ 202–406 e Apêndice).

### Próximo passo imediato (27/12)
A ordem de 15/12 (descrições das obras, ligação de mitos e símbolos às obras, OC 7/2, Aion e os livros de Kast) está toda feita. Em aberto, dependendo do Arthur:
1. **Trechos a rever:** 54 (lib, Livro Vermelho) em `dados/revisao/legendas-a-rever-2212.csv` (ver "Legendas a rever" no fim). Faltam as páginas ou o texto legível dos livros.
2. **Edinger:** o arquivo do Arthur termina na p. 96 (fim do cap. 2; a p. 97 está em branco). Só continua se ele conseguir o livro completo. Bunyan (pp. 85–87) já entrou como trechos 104 e 105 (conferido em 27/12).
3. **Repositório privado:** o Arthur vai mudar; até lá, os textos-fonte dos livros não entram aqui.
4. **Instalador:** só quando ele pedir. O último é o 1.0.157, de 30/12.

## Instruções do Arthur em 15/12 (noite)
- Preferência de agora, não regra interna: trabalhar só pelo Claude Duet. Nas palavras dele: "trabalhar só para duet é só para agora, pode ser que mude, então não é regra interna. mas por agora eu quero assim".
- "vc deve salvar tudo no main" e "não deve criar outro repositorio".
- Instalador e release só quando ele pedir.
- Importar um livro = função do próprio programa: o Arthur importa o livro manualmente, dentro do app, para leitura em OCR (também no `CLAUDE.md`).
- "Toda obra deverá ter miniatura" (também no `CLAUDE.md`). Obra sem miniatura certa não entra no acervo.
- Trechos de Jung sobre Picasso (OC 15, "Picasso") e sobre o quadro de Tanguy (OC 10, "Um mito moderno sobre coisas vistas no céu", cap. 3 "O OVNI na pintura"): o Arthur enviou os livros e pediu "Cadastre os trechos". A sessão cadastra esses trechos. Os PDFs e .txt dos livros servem só de fonte e não vão para o repositório, que é público.
- Pedido do surrealismo: "colocar o surrealismo, Yves Tanguy e picasso, com as descrições das imagens, colocando as miniaturas no projeto e os comentários do jung sobre as obras e fazendo os motores conforme as demais obras do projeto. E acrescente obras dos principais expoentes do movimento surrealista no acervo, com os comentarios, simbolos, etc, como nas outras." Em andamento nesta sessão.
- Regra do domínio público mudou (Arthur, 15/12): "vc abre exceção, altera essa regra, quero todas as obras liberadas no programa". Toda obra conta como livre no app, qualquer que seja o ano de morte do artista (`ANO_PD` em `src/app.js`, `livre` em `src/ampliado.js`). A ficha só avisa que obra de artista morto há menos de 70 anos ainda tem direito autoral no Brasil. Entram Picasso, Dalí, Magritte, Ernst, Miró e os outros surrealistas.
- Correções da interface já no `main`: commits f1d8c3b (legenda estável, prévia do Feed, setas com post trancado, Montar sem piscar, editor no tema claro) e 4044ffd (tema claro legível em 4 pontos, editor sem erro ao fechar durante o download de uma obra).

## Surrealismo, Tanguy e Picasso no acervo (16/12/2026)
- Lote `surrealismo` em `src/acervo-ampliado.json`: 263 obras. 40 vieram de outra sessão (lista do que ficou fora em `dados/acervo-novos/surrealismo-fora.md`) e 223 do script `dados/ferramentas/integra_surrealismo.py` (fichas em `dados/acervo-novos/lote16/`; rodar com `python3 -I`; refazer é seguro, porque ele lê `ids-gravados.json` e troca só as obras que ele mesmo gravou).
- Toda obra do lote tem miniatura (`src/miniaturas/`), cores, classe da árvore mestre (`src/taxonomia.json`) e descrição da imagem. Perfis dos 28 artistas em `ARTISTAS` (`src/acervo.js`). Mitos e símbolos religados pelo `liga_obras_mitos_simbolos.py` e somados aos que já existiam (nenhuma ligação tirada).
- Comentário de Jung (`jung`) só onde há fonte: Jaffé em *O Homem e seus Símbolos* (Chagall, Dalí, Magritte, De Chirico, Ernst); OC 15 "Picasso" (fase azul, arlequins, Demoiselles: Jung não nomeia quadros, então a ligação é pelo grupo que ele descreve); *O Livro dos Símbolos*; OC 10/4 §§748–751 sobre o quadro de Tanguy de 1927 (o quadro exato não foi identificado; a ligação vale para as três telas de Tanguy de 1927 e diz isso). Para as demais obras não há comentário de Jung, e nada foi inventado.
- Dimensões: só as conferidas em museu ou catálogo. As do Wikidata ficaram fora porque vêm sem unidade conferida.
- Corrigido: Frida Kahlo, *As Duas Fridas* (Q3232010, lote 8) mostrava a imagem de um Delaunay; agora tem a imagem e a miniatura certas.
- Imagens de obras recebidas do Arthur: `src/obras-hd/Q3622793.jpg` (Arlequim Sentado, página do Met).
- Achado sem dono: `src/taxonomia.json` tem uma chave solta `Q137183404` no nível de cima, fora de `obras`. Não mexi.

## Livros novos (outra sessão)

- **O símbolo da transformação na missa (OC 11/3)**, sigla `oc113`, 121 legendas (30/12), lido inteiro (§§ 296–448). Fonte: `dados/fontes/oc11-3.txt`, do PDF digital enviado pelo Arthur (Vozes 2013, trad. Mateus Ramalho Rocha), com `⟦s seção⟧` e o § no começo do parágrafo; as linhas que o PDF traz cortadas na margem têm `⟦cortado⟧`. Fora: prefácio dos editores, notas, referências, orações latinas e tabela cortadas (§§ 327, 403), textos de outros autores sem o raciocínio do Jung (visão de Zósimo, poema asteca, relato de van der Post, Atos de João e de Pedro) e listas de citações latinas (§§ 361–363, 421). Na legenda 30 foi cortada uma frase com erro de digitação sem outra edição para conferir ("o verme dividido em hiereus"). Ligações: 7 a mitos, 61 a símbolos. Ferramentas em `dados/ferramentas/oc113/`; não rodar `mk.py -w` de novo.
- **O desenvolvimento da personalidade (OC 17)**, sigla `oc17`, 153 legendas (30/12), lido inteiro (os 8 capítulos, com prefácios, o caso Aninha e o Acréscimo, a introdução de Wickes por Jung, até o fim do capítulo sobre o casamento; a Bibliografia fica fora). Fonte: `dados/fontes/oc17.txt`, do EPUB enviado pelo Arthur (Círculo do Livro, trad. Frei Valdemar do Amaral), notas de rodapé e de publicação marcadas com `⟦n⟧`/`⟦b⟧`. Erros do OCR corrigidos por troca no `spec.py`. Ligações revistas com regra estrita (só trecho que narra ou interpreta o símbolo/mito; metáforas de passagem tiradas): 20 a mitos, 32 a símbolos. Ferramentas em `dados/ferramentas/oc17/`.
Sessão que só põe os livros novos (Aion, Edinger, Bachelard, OC 16/1, OC 11/1, Nise, von Franz Alquimia, Kast), um commit por livro. Escreve só nesta seção.
- **Presente e futuro (OC 10/1)**, sigla `oc101`, 54 legendas (29/12), lido inteiro (§§ 488–588, os 7 capítulos; o Prefácio dos Editores fica fora, não é de Jung). Fonte: `dados/fontes/oc10-1.txt`, do PDF do Drive (transcrição em Word, 91 pp., com camada de texto), convertido com `pdftotext -layout`: um § por linha `[n]`, parágrafos internos em linhas próprias, a única nota de rodapé tirada. Erros da transcrição corrigidos por troca no `spec.py` ("na medida um que", "vacua et libera monte", "de lima medida", "tacada", "psico1ógico", espaços em "renas cimento", "in teiramente" etc.). Ferramentas em `dados/ferramentas/oc101/` (`mk.py` copiado do `oc181`). Nada ficou fora por tema (política, credos, comunismo, o homem branco e os povos de cor, § 571). Ligações: 7 a `sombra`; nenhuma a mito.
- **O homem à descoberta da sua alma (Jung), refeito** (28/12, pedido do Arthur: os livros que tinham entrado incompletos): relido inteiro (caps. I–VIII e Epílogo; o Prefácio de Roland Cahen fica fora), de 40 para 248 legendas, novas no fim de `dados/ferramentas/das/spec.py` (ids `das:41` em diante). O OCR de `dados/fontes/das.txt` é ruim: os erros são corrigidos nas trocas de cada legenda (o `mk.py` aceita troca por padrão, `re:...`, usada também para tirar notas de rodapé que cortam a frase) e o `mk.py` agora tira as marcas de nota (*), junta "comunica- -nos" e os espaços repetidos. Por isso **29 dos 40 trechos antigos mudaram de texto** (só correção de OCR e pontuação; mesmos ids e ligações): das:1–5, 7–11, 13–15, 17–20, 23, 25, 26, 29, 32, 34–40. Correções de leitura incerta: "Saiwala/saiwalô" (gótico), "rih/ruh" (árabe), "século XIII" (das:47). Conferido com o script que compara com o HEAD: outros livros iguais, ligações só acrescentadas. Ligações: mitos +11, símbolos +115.
- **A natureza do amor (Kast), refeito** (28/12, pedido do Arthur: os livros que tinham entrado incompletos): relido inteiro, de 27 para 142 legendas. As 27 antigas ficaram com os mesmos ids, textos e ligações; as novas foram acrescentadas no fim de `dados/ferramentas/kast-amor/spec.py` (ids `kna:28` em diante). O casal Eva e Nella (cap. 4), que ficara fora, entrou depois pela nova regra do Arthur (kna:143, ligado a grande-mae). Aspas desemparelhadas em 4 legendas vêm da própria edição. Conferido com um script que compara com o HEAD: outros livros iguais, ligações só acrescentadas.
- **A vida simbólica (Jung, OC 18/1), refeito** (28/12, pedido do Arthur: os livros que tinham entrado incompletos): relido inteiro (seções I–VI, sem as notas), de 24 para 308 legendas, novas no fim de `dados/ferramentas/oc181/spec.py` (ids `oc181:25` em diante). O `mk.py` agora aceita troca `re:`, tira o hífen invisível (U+00AD) e tira os números de § e as chamadas de nota; por isso **14 dos 24 trechos antigos mudaram de texto** (só isso; mesmos ids e ligações): oc181:2, 4, 5, 6, 8, 9, 11, 12, 16, 18, 21, 22, 23, 24. Ficaram fora: política (§§ 369, 371–373, Mussolini, 561–563, 581, 639, 689–690); comparação de credos (§§ 370, 565 em parte, 603 em parte, 609–613, 622–626, 640–648, 656–671); a cirurgia do travesti (§§ 822–825); o comentário de Fanny Moser (não é de Jung); resumos em 3ª pessoa (o relato do texto de Freud sobre os sonhos, §§ 841–869; § 922; as resenhas de obras de outros, §§ 871–921, 934–1.026, salvo o que é juízo próprio de Jung). Conferido com o script que compara com o HEAD: outros livros iguais, ligações só acrescentadas (mitos +37, símbolos +308).
  Depois, pela nova regra do Arthur ("nao precisa mais deixar de fora"), entrou o que tinha ficado fora: mais 95 legendas (política: a besta loura e o arquétipo, a cortina de ferro, as portas do submundo; credos: o Código de Napoleão, as Igrejas anglicana e ortodoxa, "extra ecclesiam nulla salus", "Deus é terrível"; a castração do travesti; o relato de Jung da exposição de Freud sobre os sonhos, em 5 legendas; o § 922; o caso da paciente que prendeu o grito; e as resenhas de Jung, uma legenda por resenha). Seis legendas antigas que tinham cortes ficaram inteiras e outras seis foram estendidas até o fim do raciocínio: oc181:17, 19, 20, 22, 152, 153, 154, 224, 242, 247, 288, 300 (mesmos ids e ligações; resumos completados). Continua fora só o que não é de Jung (comentário de Fanny Moser, notas da redação) e referências de uma linha. Total: 403.
- **Civilização em transição (OC 10/3)**, sigla `oc103`, 166 legendas (28/12), lido inteiro (os 14 ensaios: I–VIII, XVI–XVIII, XXII–XXIV). Fonte: `dados/fontes/oc103.txt`, do EPUB do Drive (Vozes, ed. digital 2013, trad. Lúcia Mathilde Endlich Orth); a fonte não tem marcas ⟦⟧, e `dados/ferramentas/oc103/mk.py` acha o ensaio (linha com o número romano) e o § (`[n]`, `[1.002]`, `[187a]`) pela posição e para em "Referências". Ligações: mitos 11, símbolos 94. A outra sessão tinha deixado só o `spec.py` com 25 trechos, recortes quebrados e a tradutora errada; foi tudo refeito e conferido.
  Por ordem do Arthur (28/12: "Pode fazer esses juízos"; "Coloque a comparação racial e os juízos") entraram os juízos gerais sobre a mulher, o homem e o primitivo e as comparações raciais (inclusive o ensaio XXII sobre a América e os §§ 18–19 e 353–354 sobre judeus e germanos; os de 1918 e 1934 levam o ano no resumo). Ficou fora: homossexualidade e prostituição (V), política partidária (IV, §§ 180 e 195 em parte; VI), comparação entre credos (§ 193), a bibliografia e os índices.
- **Psicologia e religião oriental (OC 11/5)**, sigla `oc115`, 82 legendas (27/12), 29 ligações a símbolos, nenhuma a mito. Fonte: `dados/fontes/oc11-5.txt`, do EPUB do Drive (Vozes, 2011); ferramentas em `dados/ferramentas/oc115/`. Erros do EPUB corrigidos entre colchetes: §§ 841, 935, 1.003; sem colchetes, o grego do § 828 e um acento no § 783 (falta conferir com o impresso). Fora: juízos gerais sobre orientais e ocidentais, comparações entre confissões, política, resumos históricos.
- Ferramentas: `gen_livro.py` ganhou a sigla do livro em `LIVROS`; `liga_trechos_livros_novos.py` liga os trechos aos mitos e símbolos (só acrescenta, nunca tira). As citações das partes foram copiadas do texto-fonte por § (nada digitado à mão) e conferidas pelo `gen_livro.py`.
- **Aion (OC 9/2)**, sigla `oc92`, 53 trechos, todos legenda (as 14 bases viraram legenda em 16/12, mesmos ids e ligações), partes `oc92/parte01–03`. Fonte: `dados/fontes/oc9-2.txt`, do txt que o Arthur enviou em 15/12 (mais limpo que o PDF do Drive; notas de rodapé tiradas, `[n]`→`⟦§ n⟧`; §88 não existe no livro porque vem junto como "87/88"). Ligações: mitos +14 (Hermes, Afrodite, Perséfone, herói, andrógino, si-mesmo/mandala), símbolos +34 (sombra, mandala, peixe, serpente, uróboro, pedra, água, mar, escada, coroa).
  Ficou fora: cap. VII (Nostradamus) e o X quase todo; §29 e §32 (generalizações sobre a mulher); §126, §142 e §271 (alusões políticas e comparação entre confissões); casos e sonhos de pacientes; §125 e §211 (começam presos ao parágrafo anterior).
- `gen_livro.py`: o terceiro campo (opcional) de `LIVROS` é o autor da Fonte; sem ele continua "C. G. Jung" (os livros que já estavam não mudam).
- **A Água e os Sonhos (Bachelard)**, sigla `bach`, 51 trechos, todos legenda (as 8 bases viraram legenda em 16/12, mesmos ids e ligações), partes `bach/parte01–03`. Fonte: `dados/fontes/agua-e-sonhos.txt`, do PDF do Drive (Martins Fontes, 1998, trad. Antônio de Pádua Danesi), com marcas `⟦c⟧` e `⟦p n⟧` (página impressa = página do PDF − 4). O PDF é OCR já impresso como texto, com erros; só os trechos escolhidos foram corrigidos (erros de letra evidentes, como "jndisgensáveis" → "indispensáveis"); o resto do arquivo continua com os erros do OCR. Ligações: mitos +17 (Narciso, Eco, nekyia/Caronte, Dante, Grande Mãe), símbolos +46 (água, espelho, Narciso, olho, barco, mar, tempestade, árvore). Títulos sem "água" na maioria, para o Índice não ligar tudo a toda obra com o verbete ÁGUA (394 ligações).
  Ficou fora: cap. IV (águas compostas); trechos com palavras faltando ou ilegíveis no PDF (p. 1 "Domi-…", p. 31 "É preciso que a íris…"); a autobiografia na Champagne (pp. 8–9); "Ofélia, símbolo do suicídio feminino" e "a mulher que só sabe chorar" (p. 85, generalização sobre a mulher); as crianças maléficas jogadas ao mar (p. 76); Leda/Louÿs (cap. I); Édipo e masoquismo (cap. VIII); zulus, cafres e persas (cap. VI).
- **A Prática da Psicoterapia (OC 16/1)**, sigla `oc161`, 50 trechos, todos legenda (as 11 bases viraram legenda em 16/12, mesmos ids e ligações), partes `oc161/parte01–03`. Fonte: `dados/fontes/oc16-1.txt`, do PDF do Drive (Vozes, ed. digital 2013, trad. Maria Luiza Appy), extraído com `pdftotext -raw`; notas de rodapé tiradas; §§ 1–254; o Prefácio do autor não tem § e o "Prólogo dos editores" está marcado (gen_livro recusa trechos de lá). Este volume só tem os caps. I–IX (a "Psicologia da transferência" é a OC 16/2). `oc161` entrou na lista de livros com faixa "§§ a–b" na Fonte. Ligações: mitos +6 (Quíron = médico ferido; si-mesmo), símbolos +5 (chave e porta, peixe, serpente, sombra).
  Ficou fora: casos e sonhos de pacientes (§§14–17, §§92–94; no §102 a cliente retratista saiu com [...]); alusões políticas (§20, §§212, 222–228); comparações entre confissões (§§21–22, 186, 215, 218); termos raciais datados (§188, §214); §4 ("cabeça de bagre"); psicoses (§249, e cortes com [...] nos §§18 e 218); §§96, 97, 108, 157, 159, 170, 189 (começam presos ao parágrafo anterior).
- **Psicologia e Religião (OC 11/1)**, sigla `oc111`, 57 trechos, todos legenda (as 7 bases viraram legenda em 16/12, mesmos ids e ligações), partes `oc111/parte01–03`. Fonte: `dados/fontes/oc11-1.txt`, do PDF do Drive (Vozes, ed. digital 2013, trad. Dom Mateus Ramalho Rocha), extraído com `pdftotext -raw`; §§ 1–168; prefácio da edição alemã marcado "editores". Corrigidos na fonte só erros de conversão: grego (µ→μ, ”→ς), "diabolica fraus", "Gn 1,6s.", o francês "l’espace/d’une/ciel". Ligações: mitos +17 (si-mesmo/mandala, andrógino, Hermes/Mercúrio, nekyia, Grande Mãe), símbolos +21 (mandala, sombra, água, pedra, ilha, mar, rosa).
  Ficou fora: o caso do "carcinoma imaginário" (§§ 12–15, 19–22, 26–27, 35–36) e toda a série de sonhos do paciente e de outros pacientes (§§ 38–125 em grande parte, 128, 147, 162–164; menções cortadas com [...] nos §§ 136, 138, 158, 166); comparações entre confissões e juízos sobre a Igreja (§§ 10, 32–34, 75–79, 82–86, 100, 103, 105); alusões políticas (§§ 24, 44, 83, 85, 134, 141, 145); § 31 e Monte Elgon no § 30 (termo racial, alusão colonial); §§ 47–48 (generalização sobre a mulher); a doença de Nietzsche e a esquizofrenia (§ 142, cortadas com [...]); § 25; § 93 (grego corrompido no livro).
- **She (Robert A. Johnson, Mercuryo, 1996)**, sigla `she`, 59 trechos, todos legenda (27/12; total do app: 9.639 trechos em 46 livros). Fonte: `dados/fontes/johnson-she.txt`, do PDF do Drive, limpo por `dados/ferramentas/johnson/fonte.py`. Sem paginação da edição em papel: a Fonte dá só o capítulo. `johnson/spec_she.py` + `mk.py she` recortam (não rodar `-w` de novo após revisões à mão). Ficou fora: notas, juízos gerais sobre a mulher e o homem, papéis domésticos, vida de pessoas reais.
- **He (Robert A. Johnson, Mercuryo)**, sigla `jhe`, 68 trechos, todos legenda (27/12; total do app: 9.707 trechos em 47 livros). Fonte: `dados/fontes/johnson-he.txt`; mesmo método e mesmas ressalvas do *She* (`spec_he.py`, `mk.py he`). É o primeiro livro do app inteiro sobre Parsifal e o Graal.
- **Revisão das legendas antigas (27/12, a pedido do Arthur): 9.850 → 9.746 trechos.** (1) `dados/ferramentas/junta_repetidos.py`: 104 trechos contidos inteiros em outro do mesmo livro foram juntados ao mais completo, que recebeu as ligações com mitos, símbolos e Índice (nenhuma perdida; mapa em `dados/revisao/repetidos-juntados-2712.json`). (2) `dados/ferramentas/revisao2712/corrige.py`: 267 legendas corrigidas (começos com conector solto, referentes entre colchetes ou com a frase anterior do livro, finais completados, ponto final, restos de leitura). As cópias em `dados/trechos/` e os Docs do Drive **não** foram mudados: vale `src/trechos-livros.json`; não regravar as cópias antigas por cima.
  - Livro Vermelho (27/12): `dados/ferramentas/revisao2712/livro_vermelho_ocr.py` desfez as palavras coladas ou partidas, tirou números de nota do meio do texto, pôs ΦΙΛΗΜΩΝ e ΒΑΥΚΙΣ em grego (o OCR lia "OIAHMQN") e deixou lib:7, 27, 33, 36, 39 e 40 só com frases inteiras. Os 54 da lista a rever continuam sem conferência palavra a palavra: falta o livro em partes legíveis. A conferir no impresso: a pontuação depois de "os vossos" (lib:29). hom:349, oc6:344, oc6:801 e hil:171 terminam em [...] dentro de citação feita pelo próprio autor: ficam.
  - Pares quase iguais mantidos (versões diferentes do ensaio): oc72:263/349, 262/347, 247/338.
- **Teste de botões, salvamento e editor (27/12):** temas calculados com `pontuaTemas` (uma leitura por texto; não voltar a usar `pontuaTema` tema a tema: travava a abertura ~40 s). `src/salvamento.js`: rascunho do editor em `rasc:<post>:<lâmina>`, apagado em Concluir/Cancelar. `refazArte` só para o post de verdade (as miniaturas dos modelos gravavam por cima da arte editada). Lista de palavras do OCR só carrega com `garantePalavras()`. Trecho na legenda (Sugestão, Biblioteca, foto): sempre aspas no texto e fonte nas Referências, por `poeCitacao`/`citaNaLegenda` (`src/editorial.js`). Cópia de segurança leva `img:` e `arte:`.
- **Importar posts já publicados (27/12):** `impGr` em `src/app.js`, cada grupo é um post; ordena posts e imagens (número, setas ou clicando), junta, separa e passa imagem de um post a outro. **Reler livro** (`reindexar`, `src/bibl.js`): lê primeiro e só então tira o antigo.
- **Séries (27/12):** a identidade da série entra em `montar` (`aplicarSerie`, `obrasDaSerie`); antes só ia a etiqueta. `src/series.js`: botão “＋ série” em cada capa do Feed (muda só a etiqueta) e “Criar post desta série”. Sugestão da Bússola: série já usada que está há 3+ posts sem aparecer; depois, com 6+ posts, uma nunca usada.
- **Pesquisa testada no app (27/12):** 29 buscas na Biblioteca e no Acervo, sem erro de página. Fracas no Acervo: "persona" (obras sem relação), "trabalhar demais e não viver" e "pensamentos que não são meus" (nenhuma obra). "Psiquê" é lida como "psique" nos trechos.
- **Complexo, arquétipo e símbolo (Jolande Jacobi, Vozes)**, sigla `jac`, 198 trechos, todos legenda (27/12; total do app: 10.313 trechos em 53 livros). Fonte: `dados/fontes/jacobi-complexo-arquetipo-simbolo.txt`, do PDF do Drive, por `dados/ferramentas/jacobi/fonte.py`; `spec.py` + `mk.py` recortam (não rodar `-w` de novo). O arquivo não traz a página do papel: a Fonte dá a seção. Citação em bloco de outro autor sai como "C.G. Jung, citado em Jolande Jacobi…" (também Bachofen, Goethe, Kerényi, Frobenius); o Prefácio é de Jung. 30 ligações de mitos e 97 de símbolos. Erros da edição corrigidos entre colchetes. Fora: homossexualidade, incesto infantil, política, juízos sobre "primitivos", blocos sem autor certo e um trecho igual ao `oc9:177`.
- **A dinâmica dos símbolos (Verena Kast, Vozes)**, sigla `kds`, 174 trechos, todos legenda (27/12; total do app: 10.115 trechos em 52 livros). Fonte: `dados/fontes/kast-dinamica-simbolos.txt`, do EPUB do Drive (com página), por `dados/ferramentas/kast-simbolos/fonte.py`; `spec.py` + `mk.py` recortam (não rodar `-w` de novo). 26 ligações de mitos e 64 de símbolos. Corrigidos à vista, entre colchetes, erros da edição: si[-]mesmo, O [pinheiro] cresce, [in]consciente, [é].
- **A ansiedade e formas de lidar com ela nos contos de fadas (Verena Kast, Paulus)**, sigla `kan`, 113 trechos, todos legenda (27/12; total do app: 9.941 trechos em 51 livros). Fonte: `dados/fontes/kast-ansiedade.txt`, do PDF do Drive, limpo por `dados/ferramentas/kast-ansiedade/fonte.py`; `spec.py` + `mk.py` recortam (não rodar `-w` de novo). O PDF não traz a página da edição em papel: a Fonte dá só o capítulo. Corrigidos à vista, entre colchetes: es[f]era, in[t]eriorizada, [Atena]. Ficou fora: o caso da mulher com a namorada, a citação sobre "primitivos", juízos gerais sobre a mulher e o homem, a leitura sexual de "Paletó Cinza", as passagens que ligam a criada de pele escura ao mal, contos recontados e resumos.
- **Seminários sobre Psicologia Analítica – 1925 (C. G. Jung, Vozes, 2014)**, sigla `s25`, 108 trechos, todos legenda (27/12; total do app: 9.850 trechos em 49 livros). Fonte: `dados/fontes/jung-seminarios-1925.txt` (Preleções 1 a 16, sem notas), do PDF do Drive, limpo por `dados/ferramentas/sem25/fonte.py`. O PDF não traz a paginação da edição em papel: a Fonte dá a preleção, sem página. Só falas de Jung. Ligações novas: mitos +14, símbolos +77. Ficou fora: introduções, o apêndice à Preleção 16 (relatos do grupo sobre She e outros romances), o sonho dos dois magos (já em OC 9/1 e OC 7/2), juízos gerais sobre mulheres, homens e povos, comparação entre confissões. Não rodar `mk.py -w` de novo após revisões à mão.
- **O Medo do Feminino (Erich Neumann, Paulus, 2000)**, sigla `neu`, 35 trechos, todos legenda, com página (27/12; total do app: 9.742 trechos em 48 livros). O PDF do Drive só vai até a p. 65: ensaio I completo e a primeira página do ensaio II; faltam os outros ensaios, inclusive o que dá título ao livro. Fonte: `dados/fontes/neumann-medo-do-feminino.txt`; scripts em `dados/ferramentas/neumann/`. "Uróboro patriarcal" ganhou explicação entre colchetes onde aparece solto. Ficou fora: juízos gerais sobre a mulher e o homem, política, comparação entre religiões.
- **O Sagrado e o Profano (Mircea Eliade, Martins Fontes, 1992, trad. Rogério Fernandes)**, sigla `eli`, 106 trechos, todos legenda (27/12; total do app: 9.580 trechos em 45 livros). Fonte: `dados/fontes/eliade-sagrado-profano.txt`, do PDF do Drive, limpo por `dados/ferramentas/eli/fonte.py` (hífens perdidos, palavras partidas e letras trocadas). O PDF não traz a paginação da edição em papel: a Fonte dá capítulo e seção, sem página. `eli/spec.py`/`mk.py` recortam (não rodar `mk.py -w` de novo após revisões à mão). Ligações novas: mitos +12, símbolos +123. Ficou fora: prefácio, histórico, bibliografia, política, comparações entre confissões.
- **Animus e Anima (Emma Jung, Cultrix)**, sigla `emj`, 107 trechos, todos legenda (27/12; total do app: 9.474 trechos em 44 livros). Fonte: `dados/fontes/animus-anima.txt` (pp. 12–99), do PDF escaneado do Drive (página n do PDF = pp. 2n e 2n+1 do livro). `ani/junta.py` compara o texto embutido com o OCR, `corrige.py` resolve as divergências (vistas na imagem) e `spec.py`/`mk.py` recortam (não rodar `mk.py -w` de novo após revisões à mão). Ligações novas: mitos +14, símbolos +83. Grafia antiga mantida; versos separados por " / ". Ficou fora: prefácio de Denise Ramos, notas, juízos sobre a capacidade intelectual da mulher, política e saúde de pessoas reais.
- **Interpretação psicológica do Dogma da Trindade (OC 11/2)**, sigla `oc112`, 97 trechos, todos legenda (27/12; total do app: 9.367 trechos em 43 livros). Fonte: `dados/fontes/oc11-2.txt`, do PDF do Drive (Vozes, ed. digital 2013, trad. Dom Mateus Ramalho Rocha), §§ 169–295; `oc112/prepara_fonte.py`, `spec.py` e `mk.py` como no oc114 (não rodar `mk.py -w` de novo após revisões à mão). Ligações novas: mitos +5, símbolos +28. Corrigidos só "índia" e "lúcifer"; o que falta ou destoa no PDF está entre colchetes (ex.: "de ferro [fogo] e de terra", trecho 14). Grego como no PDF.
  Ficou fora: textos dos credos, comparações entre confissões (§ 285, em parte), alusões políticas (§§ 222, 224, 275), generalizações sobre a mulher (§§ 194 e 262, em parte) e sobre o judaísmo (§ 271, em parte), fórmulas matemáticas (§§ 182–183, em parte) e discussão do texto grego do Timeu (§§ 188–191, em parte).
- **Resposta a Jó (OC 11/4)**, sigla `oc114`, 85 trechos, todos legenda (27/12; total do app: 9.270 trechos em 42 livros). Fonte: `dados/fontes/oc11-4.txt`, do PDF do Drive (Vozes, ed. digital 2013, trad. Dom Mateus Ramalho Rocha), §§ 553–758; `oc114/prepara_fonte.py` tira as notas; `oc114/spec.py` diz onde começa e termina cada trecho e `oc114/mk.py` recorta (nada digitado). Ligações novas: mitos +25, símbolos +66. Corrigidos só erros evidentes de impressão ("satisfacão", "harmética", "è", "num prefiguração"). O grego fica como no PDF (ex.: Δίχη, χάτω, com χ no lugar de κ); no trecho 30 o parêntese grego quebrado e no 42 o sinal astrológico ilegível viraram [...].
  Ficou fora: comparações entre confissões e juízos sobre o protestantismo (§§ 749, 752–754 em parte); alusões políticas (§§ 660, 688); generalização sobre a mulher (§ 620, em parte) e sobre o povo judeu (§§ 577, 621–622, em parte).
- **PDF com nome errado no Drive:** "Ab-reação, análise dos sonhos e transferência" é, por dentro, o seminário Análise de Sonhos (1928–1930). O EPUB de mesmo nome, enviado em 27/12, também é o seminário. O OC 16/2 verdadeiro ainda falta.
- **A Sombra em Nós (Verena Kast)**, sigla `kast`, 52 trechos, todos legenda (o Guilherme pediu, 16/12, nada de base nos livros novos), partes `kast/parte01–03`. Fonte: `dados/fontes/kast-sombra.txt`, do epub do Drive (Vozes, 2022, trad. Markus A. Hediger); o epub não traz a paginação impressa, então a Fonte sai só com o capítulo. Corrigido na fonte o erro de conversão "pel"/"péis" → "papel"/"papéis". Trecho 22 com Obs.: o livro diz "imortalidade" onde o sentido pede "mortalidade". Ligações: mitos +10 (nekyia = descida de Inana, Caim e Abel, Hera, si-mesmo), símbolos +22 (sombra, máscara, fio, cavalo, olho, estrela, coroa, ovo, mandala).
  Ficou fora: casos e sonhos de clientes (inclusive o casal das "qualidades de Hermes"), depressão e suicídio, filhos de vítimas do Holocausto, Jung e o nazismo e as revoltas de Zurique, "povos de cor", Sölle e Paulo/Lutero, o capítulo "As mulheres sombreadas" e outras generalizações sobre mulheres e homens, a tradução do conto dos Grimm e os versos de Gilgamesh (texto que não é da autora).
- **A Vida Simbólica (OC 18/2)**, sigla `oc182`, concluído (17/12). Fonte: PDF do Drive do Arthur ("18.2- A Vida Simbólica"), texto em `ferramentas/oc182/vida-simbolica-pdf.txt`; `oc182/prepara_fonte.py` tira as notas, marca os 100 ensaios (`oc182/titulos.txt`) e os § ([1.084] → ⟦§ 1084⟧); grava `fontes/oc18-2.txt`. Trechos: `oc182/specNN.py` → `python3 -I oc182/mk.py NN`. Parte 01: Adaptação, individuação e coletividade + Sobre alucinação (9 trechos). Fora: "Sobre a ambivalência" e "Contribuições ao simbolismo" (são resumos de discussão em 3ª pessoa, não texto de Jung). Parte 02: Schleich (§ 1117) e A psicologia profunda (§§ 1156–1162), 7 trechos (10–16); mitos self-mandala, símbolos mandala e sombra. Parte 03: prefácios (Instituto, F. e M. Fordham) e Um experimento astrológico, 6 trechos (17–22). Parte 04: fim do experimento astrológico, Cartas sobre sincronicidade, O futuro da parapsicologia, A hipótese do inconsciente coletivo, 6 trechos (23–28). Fora: § 1225 (resumo em 3ª pessoa). Parte 05: prefácios do grupo X (Harding, Neumann, Gestaltungen, Wickes, Van Helsdingen, Jacobi), 9 trechos (29–37); símbolo ouroboros. Parte 06: prefácios a Bertine, De Laszlo e Brunner, 7 trechos (38–44). Fora: Relatório sobre a América e Sobre a psicologia do negro (resumos em 3ª pessoa). Parte 07: grupo XI (entrevista em Munique, Seelenprobleme, Retorno à vida simples, Tecnologia, Normas de vida, Se Cristo viesse), 11 trechos (45–55). Fora por serem políticos: Psicologia e problemas nacionais, Notas sobre a História contemporânea, Mishmar/Hitler, Revolução Húngara, Discos voadores etc. (podem ser revistos). Parte 08: grupo XII (verdade católica, Demonismo, Quispel, Abegg, Allenby, Resposta a Jó), 9 trechos (56–64); mito heroi e símbolo mae no 62. Marcas [1.NNNa] viram ⟦§ NNNNa⟧. Parte 09: Buber, Códice Jung, Elias (Père Bruno), Lachat, 8 trechos (65–72); símbolos sombra e anjo. Parte 10: fim de Lachat, Sobre a ressurreição, sermões de Buda (Neumann), Froboese-Thiele, 10 trechos (73–82); mitos self-mandala e heroi, símbolo mandala. Fora: § 1568–1569 (política). Parte 11: Jung e a fé religiosa (1ª série de respostas, §§ 1584–1595), 10 trechos (83–92); símbolos agua e anjo. Parte 12: Perguntas e respostas finais (§§ 1602–1617, quaternidade), 9 trechos (93–101); mandala e serpente. Parte 13: §§ 1622–1631 (Jó, Tao, respostas ao Revdo. David Cox), 9 trechos (102–110); mandala, serpente, pedra. Parte 14: §§ 1635–1643 (respostas a Cox III–V), 9 trechos (111–119), sem ligação nova. Parte 15: §§ 1643–1656 (gnose, Cristo e si-mesmo, Böhme, Osíris-Hórus), 9 trechos (120–128); símbolo fogo. Parte 16: §§ 1660–1672 (fim da resposta a Cox), 8 trechos (129–136); símbolo cruz. Parte 17: §§ 1676–1686 (Carta posterior a Cox: Jó, Graal), 7 trechos (137–143); mitos graal e parsifal, símbolo crianca. Parte 18: fim da fé religiosa, catálogo de alquimia, Fausto e a alquimia (§§ 1687–1699), 7 trechos (144–150); mitos hermes, puer, androgino; símbolos agua, montanha, sombra. Parte 19: Alquimia e psicologia, Jerome Schloss (§§ 1700–1708), 7 trechos (151–157); mandala, androgino, sol, lua, arvore, flor. Parte 20: Schmid-Guisan, Schmitz (lontra), poesia freudiana (§§ 1712–1724), 9 trechos (158–166); sombra, peixe. Parte 21: Gilbert, Wirklichkeit der Seele, Mehlich (§§ 1725–1734), 6 trechos (167–172). Parte 22: Koenig-Fachsenfeld, Gilli, Nerval (§§ 1737–1748), 10 trechos (173–182); pedra, sombra. Parte 23: Polifilo, Crottet, Paracelso, Kankeleit, Serrano (§§ 1749–1769), 6 trechos (183–188). Parte 24: Heyer, Rosarium, Índia, desenhos, Evans, Harding (§§ 1774–1801), 13 trechos (189–201). Parte 25: Uma conversa com C.G. Jung, Spier, edição hebraica, Palestra do Códice Jung (§§ 1803–1830), 16 trechos (202–217); sombra, mandala. **Livro concluído (17/12): 217 trechos.** Fora: políticos, resumos em 3ª pessoa, notas biográficas, § 1831 (repete o § 1517).
- Tarefa "Conferir imagens" (GitHub Actions, manual): `ferramentas/conferir_imagens.py` grava `dados/conferencia-imagens.json` (link abre? resolução < 1000 px?).
- **Puer Aeternus (Marie-Louise von Franz)**, sigla `vfp`, concluído (18/12): 146 trechos em 17 partes. Fonte: EPUB enviado pelo Arthur (Edições Paulinas, trad. Jane Maria Corrêa), texto em `ferramentas/vfp/puer-epub.txt` (⟦p n⟧ = página do EPUB; as imagens do EPUB só repetem o texto, não são a página escaneada). `vfp/prepara_fonte.py` corrige o OCR (lista `FIX`), tira as notas de rodapé que caem no meio da frase e marca os 12 capítulos; grava `fontes/von-franz-puer-aeternus.txt`. Trechos: `vfp/specNN.py` (frase inicial e final) → `python3 -I vfp/mk.py NN` → `vfp/parteNN.py`. Parte 01 (Capítulo 1, pp. 3–18): 10 trechos, mitos +7 (puer), símbolos +1. Fora: os trechos sobre homossexualidade (pp. 4, 9, 16–17). Parte 02 (fim do Capítulo 1, pp. 22–40: serpente boa, elefante, mãe-morte, Khidr, carneiro na caixa): 10 trechos (11–20); mitos puer, heroi, grande-mae; símbolos serpente, mae. Parte 03 (Capítulo 2, pp. 40–50: herói engolido, ovelha, pane no deserto, deus-criança, Self defeituoso): 8 trechos (21–28); mitos puer, heroi; símbolos serpente, crianca. Fora: pp. 43 (voto comunista, político) e a citação de Jung pp. 45–46. Parte 04 (pp. 50–73): 13 trechos (29–41); mitos puer, grande-mae; símbolos lobo. Parte 05 (pp. 75–99: Aion, tipo forte/astênico, árvore mãe-mortal, Kalevala, 43 pores do sol): 12 trechos (42–53); mitos puer, heroi, grande-mae; símbolos arvore, mae. Parte 06 (pp. 99–125: tédio, rosa, Frixos e Hele, ferida infantil, vulcão extinto, descida da alma, serpente): 10 trechos (54–63). Parte 07 (pp. 124–148: cobra e deus-criança, viver condicionalmente, Nerval, estatística, raposa): 14 trechos (64–77). Parte 08 (pp. 149–174: a criança fonte de vida, função inferior, temenos, morte do pequeno príncipe, curador ferido): 9 trechos (78–86). Parte 09 (pp. 174–199: sentido do sofrimento, ovelha e rosa, sonho da montanha, mãe devoradora, Átis): 8 trechos (87–94); fora: p. 194 (homossexualidade). Parte 10 (pp. 199–224: paisagem da alma, príncipe e diamante, estrelas acima e abaixo, instinto e arquétipo): 7 trechos (95–101). Parte 11 (pp. 224–249: estrelas abaixo, conto russo dos três caminhos, sol da meia-noite, arar a terra, Freud, Ícaro na lama, linóleo): 12 trechos (102–113). Parte 12 (pp. 249–273: pontos negros, Esfinge, Baba Yaga e livre-arbítrio, fuga para o intelecto, coragem, inocência): 8 trechos (114–121); fora: estado policial/nazismo (pp. 254–256, político) e p. 266 (homossexualidade). Parte 13 (Capítulo 9, pp. 273–312, romance de Bruno Goetz): 4 trechos (122–125); fora: o resumo do enredo do romance (3ª pessoa), o contexto político e pp. 302–304 (homossexualidade). Parte 14 (Capítulo 10, pp. 325–351: veneno da tradição, Eros e poder, frasco alquímico, maldição do pai, Sofia, lado demoníaco da consciência, sete planetas): 9 trechos (126–134). Parte 15 (pp. 351–377: caráter absoluto da religião, espinho na carne, amor e truque, lobo): 4 trechos (135–138). Parte 16 (pp. 377–404: fome do lobo, totalidade da emoção, Dionísio/Átis/Cristo, Wotan e as runas): 5 trechos (139–143); fora: resumo do enredo de Goetz, drogas na esquizofrenia (datado), generalizações nacionais/étnicas. Parte 17 (pp. 404–434: o positivo na fragmentação, separar os grãos, o puer como símbolo de renovação): 3 trechos (144–146); fora: resumo do enredo e comentário político sobre o nazismo. Livro concluído. Livro: 12 capítulos, 434 pp.
- **Ego e Arquétipo (Edward F. Edinger)**, sigla `edi`, concluído (17/12; Bunyan e conferência 27/12). O OCR (`fontes/edinger-ego-e-arquetipo.txt`) erra muito nas linhas sublinhadas à caneta, então a fonte usada é `fontes/edinger-ego-e-arquetipo-conferido.txt`: só os parágrafos citados, copiados da imagem da página (PDFs enviados em 5 partes pelo usuário, 1-01-13 … 1-36-41; cada página do PDF tem 2 do livro). Parte 01 (pp. 21–39, cap. 1 §§ 1–3 início): 27 trechos, todos legenda, integrados; Índice +95, mitos +16, símbolos +27. Fora: casos de pacientes, psicoses, o sonho do paciente (pp. 46–47) e o "homem primitivo". Parte 02 (pp. 39–61, §§ 3 Adão e Prometeu e 4 Hybris e nêmesis): 26 trechos (28–53), integrados; mitos +8, símbolos +11. Fora: sonhos e casos de pacientes (pp. 45–48, 54–56). Parte 03 (pp. 63–79: avidya e a roda da vida; cap. 2 §§ 1 O eixo ego–Si-mesmo e 2 Desespero e violência): 22 trechos (54–75); mitos +2, símbolos +7. Fora: o caso do paciente "Caim" (pp. 73–74), assassinato e suicídio (p. 74), o método redutivo (p. 63). Mapa: g24=62–63, g25=64–65, g26=66–67, g27=68–69, g29=70–71, g30=72–73, g32=74–75, g33=76–77, g28=78–79. Parte 04 (pp. 79–90, § 3 "A alienação e a experiência religiosa", mais o parágrafo sobre assassinato e suicídio da p. 74, incluído a pedido do usuário): 12 trechos (76–87); símbolos +2. Fora: o relato de Tolstói com métodos de suicídio (p. 83), Bunyan (pp. 85–87, "melancolia psicótica"). Mapa: g31=80–81, g34=82–83, g35=84–85, g36=86–87, g37=88–89, g38=90–91. Parte 05 (17/12, depois da nova regra que libera casos de pacientes dos livros): 9 trechos (88–96) com os casos e sonhos antes excluídos — o sonho do bolo de chocolate (pp. 45–49), os sonhos de Ícaro (pp. 53–54), o complexo de Faetonte e o sonho de Faetonte (pp. 55–56), o paciente que viveu o mito de Caim (pp. 73–74), a crise de Tolstói (pp. 82–84). Bunyan (pp. 85–87) entrou depois como trechos 104 e 105 (ver conferência de 27/12 abaixo). Parte 06 (pp. 90–96, § 4 "A reconstrução do eixo ego–Si-mesmo", com o caso de Rollo May, o sonho da Sibéria e o sonho da superordem): 7 trechos (97–103). Total do livro: 105 IDs (1–105); no app são 102 trechos (36, 47 e 81 foram juntados na revisão de 27/12). Bunyan (pp. 85–87) já entrou como trechos 104 e 105 (conferido em 27/12). O material escaneado acaba na p. 96 (fim da citação de Carlyle), e o arquivo do Arthur também.
- **O Significado dos Conflitos (Verena Kast)**, sigla `kast2`, 51 trechos, todos legenda (as 13 bases passaram a legenda sem mudar o texto: já eram parágrafos inteiros ou cortes só de caso pessoal ou frase política), partes `kast2/parte01–03`. Fonte: `dados/fontes/kast-conflitos.txt` (epub, sem paginação impressa). Saiu o antigo trecho 52 (texto do conto dos Grimm, não da autora). Integrado em 17/12; Índice +21; mitos grande-mae [29,31], símbolos arvore [30,31].
- **Nise da Silveira, Jung: Vida e Obra**, sigla `nise`, 97 trechos, todos legenda (as 14 bases viraram legenda em 16/12, mesmos ids e ligações; na educação pelo exemplo ficou fora o caso do cliente), partes `nise/parte01–04`. Fonte: `dados/fontes/nise-jung.txt`, do txt que o Arthur enviou em 16/12 (Paz e Terra, 7ª ed., 1981), feita por `nise/prepara_fonte.py` (marcas `⟦c⟧` por capítulo; o livro não tem § nem página no txt, então a Fonte é "Nise da Silveira, Jung: Vida e Obra — capítulo"). As citações vêm de `nise/spec.py` (frase inicial e final de cada pedaço) e `nise/monta.py` copia o texto entre elas da fonte; nada digitado à mão. Erros de OCR corrigidos na fonte e listados no `prepara_fonte.py` (`FIX`, `FIX2`): caractere de controle no lugar do hífen ("caracteriza-se"), parágrafo de Bollingen repetido, "1he"→"lhe", pontuação trocada ("perfeição, Aquele"→"perfeição. Aquele"), letras erradas ("Undeihill"→"Underhill", "amus mundus"→"unus mundus", "flatus voice"→"flatus vocis"). Títulos sem as palavras genéricas que ligariam centenas de obras no Índice (criança, árvore, Cristo, casa, noite, ponte, planta): 217 ligações. Ligações: mitos +15 (si-mesmo/mandala, herói, andrógino, Grande Mãe, puer), símbolos +26 (mar, ilha, caverna, sombra, máscara, espelho, mandala, Roma, árvore, pedra, sol, lua, fio, cavalo, herói, criança, torre).
  Ficou fora: casos e sonhos de pacientes (o doente do "pênis do sol", Júlio, o estudante executado, a cliente da águia, o filho do cliente na educação, o caso do escaravelho) e os parágrafos sobre psicóticos; Wotan, nazismo e anti-semitismo (política); Cristo e Buda, Virgens negras e Iemanjá, ídolos e Krouchtchev, Trindade (comparação entre religiões); o animus e as passagens sobre "a mulher" (generalização); a leitura de Freud sobre a infância de Leonardo (abutre, Caterina); os versos dos poemas de Jorge de Lima; a doença e o sonho de doença; o ácido e a base de Bachelard.

- **Marie-Louise von Franz, Alquimia e a Imaginação Ativa**, sigla `vfa`, 62 trechos, todos legenda (as 9 bases viraram legenda em 16/12, mesmos ids e ligações), partes `vfa/parte01–06` (uma por palestra). Fonte: `dados/fontes/vonfranz-alquimia-imaginacao-ativa.txt`, do txt que o Arthur enviou em 16/12 (Cultrix, 2022, trad. Pedro da Silva Dantas Jr.), feita por `vfa/prepara_fonte.py` (marcas `⟦c⟧` por palestra; o txt não tem § nem página, então a Fonte é "Marie-Louise von Franz, Alquimia e a Imaginação Ativa — Nª palestra. título"). Citações de `vfa/spec.py` (frase inicial e final de cada pedaço), copiadas da fonte por `vfa/monta.py`; nada digitado à mão. Correções na fonte: caractere de controle no lugar do hífen, marcas de nota de rodapé tiradas do meio do texto, "que· ainda"→"que ainda", "Si Mesmo*"→"Si Mesmo". "Dorn" é Gerhard Dorn. Títulos sem palavras genéricas (criança, árvore, flor, nuvem, montanha, planta, morte): 221 ligações no Índice. Ligações: mitos +8 (Saturno, andrógino, herói, si-mesmo/mandala), símbolos +20 (Saturno, jardim, velho, mandala, criança, fogo, sombra, pedra, pássaro, serpente, espada, caminho, estrela, herói).
  Ficou fora: o caso do homem psicótico e da lâmpada, a quiromante, os casos de doença e as passagens de medicina (saúde de pessoas reais), o trecho do chumbo e do envenenamento, as comparações entre religiões (Cristo e Buda, Oriente, Transubstanciação, sunitas e xiitas, São João da Cruz), a magia "primitiva" e africana (termos datados), o marxismo e a sociologia (política), as lembranças pessoais de von Franz (imposto de renda, infância), o sacrifício no Congo e o CERN.

- **Feed, importar post já publicado (16/12, pedido do Arthur):** por arquivo (não há como baixar do Instagram pelo link sem a conta). Uma imagem vira um post. Várias imagens abrem uma tela com as miniaturas numeradas: setas para pôr na ordem do Instagram (a 1ª é a capa), × para tirar uma, e a escolha "um post só (carrossel)" ou "posts separados". Código: `impTela`/`importaPub` em `src/app.js`, estilo `.imppub` em `src/style.css`.

## Instaladores consolidados (17/12/2026)
- Havia dois geradores: "Instalador Windows" (só quando pedido) e "Release Windows" (criado em 16/12, um build a cada push, todos com versão 1.0.0). Isso deixou 6 releases (build-4, 11, 23, 46, 47, 48) com telas diferentes.
- O "Release Windows" foi apagado. Fica só o **Instalador Windows** (Actions → Run workflow), que agora numera a versão (1.0.<nº do build>) e publica a Release "Ateliê Psi 1.0.N" (tag `instalador-1.0.N`). Os builds antigos foram apagados.
- No PC: desinstalar a versão 1.0.0 antes de instalar a primeira numerada; depois disso, cada versão nova substitui a anterior.

- 17/12: "Usar na legenda" (Biblioteca, citações, frases do tema) não punha o trecho na legenda e apagava a edição; corrigido com poeCitacao (app.js): entra antes da assinatura, troca o trecho anterior. Emoções: 37 obras sem emoção ganharam emoção à mão (emocoes_regra.py), só termos do vocabulário.

- **A alma precisa de tempo (Verena Kast)**, sigla `kat`, **concluído (17/12)**. Fonte: PDF do Drive do Arthur (edição digital Vozes, trad. Markus A. Hediger, 157 pp., sem paginação impressa: ⟦p n⟧ = página do PDF). `kat/prepara_fonte.py` (pdftotext → `kat/raw.txt`) tira as chamadas de nota, corrige hífens perdidos (lista FIX) e marca os 7 capítulos; grava `fontes/kast-alma-precisa-de-tempo.txt`. 75 trechos em 5 partes: P01 Introdução e Cap. 1 (1–18); P02 Caps. 2–3 (19–34); P03 Cap. 4 (35–47); P04 Cap. 5 (48–61); P05 Caps. 5–7 (62–75). Mitos: puer, eros-psique, sisifo, self-mandala, hermes; símbolos: crianca, lua, agua, mascara, sombra, asas, balanca, espada, arvore, flor, passaro. Fora: Occupy Wall Street (político) e as notas.

- 17/12, conferência de imagens (Actions): Commons 5.329 ok + 872 abaixo de 1000 px; museus 8 ok + 1.022 abaixo de 1000 px. As 49 "quebradas" locais (`src/obras-hd/`) abrem normalmente: o script não lia caminho local (ValueError); só 8 delas têm ≥ 1000 px. As 63 do Art Institute of Chicago deram 403 para o robô do GitHub; falta conferir no app do Arthur se abrem.
- 17/12: as 63 obras do Art Institute pediam a imagem com 1686 px de largura; o IIIF do AIC só libera até 843 px. Corrigido para /full/843,/ (a miniatura de 400 px já abria).
- 17/12: o Art Institute pede verificação de robô na imagem grande. 8 obras AIC trocadas pela mesma obra no Commons (Wikidata P4610 → P18, `dados/aic-commons.json`, workflow "AIC no Commons"); as outras 55 com link quebrado usam a imagem de 400 px que abre (a miniatura). Pendente: achar versão grande dessas 55.
- 18/12: Importar post já publicado: campo de legenda (uma por carrossel, ou uma por post separado), posição de cada imagem escolhida pelo número (além das setas), aviso de ordem; no post publicado aberto no Feed, "escrever/editar legenda". Testado com 4 imagens numeradas: a ordem gravada é a escolhida.
- 19/12: workflow "AIC imagens grandes" (`ferramentas/aic_grandes.py` → `dados/aic-grandes.json`) procurou no Commons as 55 obras AIC em 400 px. Só 4 confirmadas pelo nº de inventário: Redon, The Celestial Art (1920.1727–1730), trocadas para o Commons. Gauguin "L'univers est créé": o arquivo do Commons não diz de qual tiragem vem, ficou fora. As outras 51 continuam em 400 px (sem cópia grande no Commons).

## Buscas e Gemini (21/12)
- **Busca inteligente do Acervo (27/12, `src/busca-inteligente.js`):** entende uma palavra ou uma frase. A frase vira vivência (as ~680 de `vivencias.json`), emoções, símbolos e mitos (também os dos trechos que a Biblioteca acha para a mesma frase), e as obras são ordenadas pelo que têm disso. Dicionários: `_CONC_OBRA` (conceitos: persona, individuação…) e `_PAL_VIDA` (palavras do dia a dia). Palavra concreta (mar, Prado, título) segue como antes; com menos de 12 obras diretas, completa pelo sentido. A tela diz o que foi entendido.
- **Mitos e símbolos nas obras (27/12):** amostra conferida na imagem: 98 ligações de símbolo (1 errada) e 64 de mito (nenhuma errada). Acrescentadas 52 ligações de mito e 9 de símbolo; nenhuma retirada. Com o OK do Arthur, 14 ligações de símbolo falsas foram retiradas (lista e motivo no `EXCLUI` do script `liga_obras_mitos_simbolos.py`). A 15ª, danca cma157147, ficou: a ficha do museu diz que Nairatma dança no centro da mandala.
- **Obras a corrigir (falta o Wikidata liberar; respondeu 429 em 27/12):** *As Estações*, de Mucha (Q60593243), está com a imagem da *Maternidade* de Visconti (trocar arquivo, miniatura e `desc`); datas de século ou década gravadas como ano exato (usar a precisão do P571; cuidar do `parseInt(o.a)` em `molduras.js`).
- **Assunto da frase (27/12):** em `busca-inteligente.js`, o que a frase nomeia (símbolo escrito ou palavra de `_PAL_VIDA`) é o assunto; obra só com o sentimento vale metade ("medo de envelhecer", "sonhei com uma cobra"). `_PAL_VIDA` e `_CONC_OBRA` aceitam expressões para título e descrição (dinheiro, recomeçar, pai, velhice). "sem culpa" na descrição não conta como culpa. "renascimento": primeiro o renascer, depois as obras do período. Na Biblioteca: `_FRASES` (dizer não, pôr limites) e `_PERTO` (perfeccionismo, autossabotagem, procrastinação), com aviso na tela. Teste: `node dados/ferramentas/testes-app/2712/buscas.js "busca 1" "busca 2"`.
- Buscas corrigidas (commit 9b1e379): Biblioteca mostra só os trechos que cruzam com a busca e avisa "Nenhum trecho cruza…"; Acervo não lê "sombrinha" como sombra e, com nome de museu em maiúscula ("Prado"), põe as obras do museu primeiro; Mitos com a palavra no nome vêm primeiro. Obras de Monet que ainda saem em "sombra" têm "sombra" no "retrata" do Wikidata (correto).
- Busca por frase na Biblioteca refeita (`jListaCitFrase` em motor-busca.js): a frase vira ideias (`_IDEIAS`: acabou → separação, divórcio, ruptura…), palavras de ligação não contam, pesam título/âncora, ideias próximas no texto e a frase coberta; entra só o trecho com metade das ideias. "meu casamento acabou": de 5.877 para 396 trechos. Para uma ideia nova, acrescentar uma linha em `_IDEIAS`.
- oc182:217 "Atrás da sombra" tinha 305 mil letras (a frase inicial se repete no livro e o corte pegou a primeira); corrigido para o parágrafo certo no app, no JSON, no doc de fontes e em parte25.py. O Doc do Drive desse livro pode ainda ter o texto errado.
- Palavras compostas (`nB` e `expressaoB` em motor-busca.js): hífen e espaço são iguais, com plural ("água-viva" = "águas vivas"); a expressão inteira vem primeiro; com hífen, só ela vale. "água-viva" acha também a medusa animal (liv:194), não a Górgona. Vale na Biblioteca, Acervo, Mitos e Símbolos.
- Termos junguianos conferidos na Biblioteca (cerca de 110 termos): `_EQUIV` em motor-busca.js liga nomes equivalentes (si-mesmo = Self; lapis = pedra filosofal; participation mystique = participação mística; catábase = nekyia…; medusa traz também água-viva/água viva). Palavra única traz depois a família (`_familia`: arquétipo → arquetípico). A lista só tem trechos que falam do termo; o cruzamento só por tema (albedo → tudo de alquimia, 3.959) vale apenas quando nenhum trecho tem a palavra. Termo novo com dois nomes: uma linha em `_EQUIV`.
- 22/12: termos de 2 palavras pesam a distância entre elas (`_janela`); termo raro nos livros (menos de 12 trechos) mostra depois os de tema próximo, com aviso no título (`_PERTO`: metanoia → segunda metade da vida); na frase, o sentimento pesa mais (`_CENTRO`). Na primeira abertura, app.js criava os posts de exemplo antes de ampliado.js carregar ("CUR is not defined"): agora espera o DOMContentLoaded.
- 22/12, palavra única: `_EQUIV` ganhou palavras comuns (cobra = serpente, raiva = ira, solidão = sozinho…); "poder" só substantivo e "rosa" só a flor (forma `amb`); sentimento no Acervo traz as obras marcadas com ele (`_EMO_BUSCA` + emocoes-obras.json); palavra que não está nos livros avisa na tela (`semPalavra`).
- 24/12: o Arthur vai deixar o repositório privado e liberou o envio de livros. Confirmado em 27/12: "pode colocar nele, depois vou deixar privado".
- **Atenção (22/12): o repositório está PÚBLICO** (API do GitHub: visibility public), ao contrário do que se supunha desde 16/12. Não enviar texto de livro novo até o Arthur decidir.
- **Luto: fases e chances do processo psíquico (Verena Kast)**, sigla `kal`, **concluído (22/12)**: 84 trechos em 6 partes, todos legenda, do EPUB do Drive (Vozes, 2026, trad. Markus A. Hediger; sem paginação, a Fonte traz capítulo e seção). Revisto no mesmo dia pela regra de legenda (eram 93): juntados os que dependiam de outro, completados os começos sem referente, e cada sonho de Elena abre com o parágrafo que apresenta Elena e Georg (`LONGE` em `gen_livro.py`). `kal/spec.py` diz onde cada citação começa e termina; `kal/mk.py` recorta do texto do EPUB. `fontes/kast-luto-conferido.txt` tem só os parágrafos citados. Mitos: nekyia, self-mandala, heroi, grande-mae; 16 símbolos. `integra_livro.py` não confunde mais "pelo" com PÊLO.
- **Legendas a rever (22/12; revisão de 27/12, com o ok do Arthur):** `dados/revisao/legendas-a-rever-2212.csv` tinha 534 trechos e ficou com 54.
  - Refeitos com o texto do livro: 344. Os que abriam no meio do raciocínio ganharam as frases anteriores (com § e página corrigidos na Fonte); os que paravam sem ponto foram até o fim da frase; onde só faltava o nome de quem se fala, ele entra entre colchetes ("Esse animal [o basilisco]", "[Henry]"); letra maiúscula nova depois de corte também vai entre colchetes ("[O] ouro é…").
  - Repetidos juntados, com as ligações: oc3:93→92, oc3:104→103, oc3:67→68, oc3:118→117, cam:176→177, oc83:114 e 115→116, edi:47→93. Já se entendiam sozinhos e só saíram da lista: 11.
  - **Faltam 54, por falta de fonte legível:** lib 54 (Livro Vermelho). Resolvidos em 27/12: dic 57, vff 6, hom 19 (O Homem e seus Símbolos; também corrigida a página de hom:74–111, que estava com o número do PDF e não o impresso). vfi 3 corrigidos em 27/12. Para resolver: páginas em partes de até 10 MB.
  - Índice: 84 ligações apontavam para ids que não existem mais (oc81:61 e 63, oc82:102 e 103); saíram. Em 66 a obra já tinha o trecho certo (oc81:58 e 60, oc82:98 e 99); nas outras 18 a ligação vinha só do título da obra e já tinha sido retirada de propósito em 15/12. Causa corrigida em `integra_livro.py`.
  - Os Docs do Drive, os `doc-trechos-*.txt` e as `parteNN.py` guardam o texto anterior desses trechos. Vale o que está em `src/trechos-livros.json` e `dados/trechos/`. Não rodar `integra_livro.py` de novo num livro já revisto sem antes levar a revisão para as partes.
- Resolvidos em 27/12 com os livros enviados pelo Arthur no chat, conferidos na imagem da página: hil 24, hop 6, liv 520 e 760 (e liv 518, completado até Saturno, e 761, com as palavras que estavam ilegíveis). O arquivo `dados/trechos/livro-dos-simbolos.json` ainda tem, em cerca de 690 trechos, o texto antigo (antes das junções); para esse livro vale só `src/trechos-livros.json`.
- Edinger (`edi`): conferido em 27/12, o arquivo do Arthur (41 folhas) termina na p. 96. O trecho 103 ganhou a citação inteira de Carlyle (pp. 95–96); entraram os dois do Bunyan (104 e 105, pp. 85 e 87), das fotos enviadas no chat.
- Gemini: dois caminhos. (1) Sem chave: botões "Enviar ao Gemini" abrem gemini.google.com numa janela interna e colam o prompt (lib.rs `enviar_ao_gemini`, depende dos seletores do site); "Trazer imagem" pega a última imagem da pasta Downloads (até 2 h). (2) Com chave de API em Perfil: `gemini()` em app.js chama a API (modelos gemini-2.5-flash-image e gemini-2.5-flash) para gerar imagem e "ideias". A chave não entra no backup. Não testado com chave real.
