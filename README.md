# Ateliê Psi

Aplicativo para Windows que transforma textos de psicologia analítica (Jung) em posts de Instagram com arte clássica e moderna, sempre com a mesma identidade visual.

**Missão:** trazer a arte e a psicologia para a realidade das pessoas e levar o consultório para mais perto delas.

## Como instalar

1. Abra a aba **Actions** do repositório no GitHub e entre na execução mais recente de **Instalador Windows**, a que tem o símbolo verde.
2. No fim da página, baixe **Atelie-Psi-instalador-Windows** e descompacte o arquivo.
3. Execute o arquivo `Atelie Psi_1.0.0_x64-setup.exe`.
   - Se o Windows mostrar "O Windows protegeu o computador", clique em **Mais informações** e depois em **Executar assim mesmo**. O aviso aparece porque o app não tem assinatura digital paga.

Enviar alterações não gera instalador. Para gerar um novo: aba **Actions** → **Instalador Windows** → **Run workflow** (ramo `main`).

Quando houver uma versão publicada (tag `v1.0.0`), o instalador também fica na aba **Releases**.

## Duas formas de começar

- **Já tenho um texto:** escreva ou cole no Ateliê. O programa encontra temas, emoções e sentidos (com sinônimos), sugere a direção de arte, as obras, o símbolo, o formato (post único, carrossel, story, Reels) e monta os prompts.
- **Estou sem ideia:** o programa sugere ideias (datas e campanhas do mês, temas pouco usados no feed, próximo post de cada série, frases dos seus livros, uma obra do acervo, uma emoção do dia a dia). Escolhida a ideia, o **assistente de legenda** pergunta o que você quer dizer, a intenção, a emoção, o pensamento central e o público, e propõe abertura, desenvolvimento, citação com fonte, pergunta e convite. Você escreve com a sua voz; o programa confere se o texto transmite o que você quis.

## Fluxo de trabalho

| Etapa | Onde | O que acontece |
|---|---|---|
| 1. Texto | Ateliê | Escreva a reflexão, a poesia ou a frase. O **corretor de português** usa o LanguageTool. |
| 2. Análise | Ateliê | O app identifica os temas junguianos (sombra, persona, Self...) e sugere **4 direções artísticas**: base clássica com um toque moderno, ou **Mandala junguiana**. |
| 3. Obras | Ateliê e Acervo | Sugere obras de referência. Cada uma tem **ficha completa** (história, tons, crítica, leitura junguiana) e imagem real. |
| 4. Roteiro | Ateliê | Monta o carrossel: frase de impacto, destaques, **No dia a dia**, leitura simbólica, pergunta e convite. Gera os **prompts em inglês** para o Gemini. |
| 5. Imagem | Gemini | Use **Abrir Gemini** (janela dentro do app) e cole os prompts. Com a chave de API, use **Gerar aqui com Gemini**. |
| 6. Montagem | Montagem | Solte a imagem. O texto é aplicado com a fonte fixa da identidade. Também há **Story** e **Capa de Reels**. |
| 7. Feed | Feed | Simula o perfil com o grid, para ver se o post combina com os outros. |
| 8. Agenda | Agenda | Dois posts por semana (terça e sexta, por padrão). |
| 9. Publicar | Instagram | **Salvar o post inteiro** grava as PNGs e a legenda em `Documentos\Ateliê Psi`. **Abrir Instagram** abre o site dentro do app. |

## Banco de dados

- **Embutido (funciona offline):** 221 obras em domínio público, cada uma com ficha (local, técnica, história, tons, crítica e leitura junguiana); 88 artistas; 31 temas junguianos; 69 símbolos; 6 tipos de mandala; exemplos do cotidiano para cada tema.
- **Ao vivo (com internet):**
  - **Wikidata:** milhares de artistas por movimento, cada um com as obras que têm imagem.
  - **Art Institute of Chicago** e **Cleveland Museum of Art:** centenas de milhares de obras em acesso aberto.
  - **Wikimedia Commons:** imagens das obras do acervo curado.
  - **Google Arts & Culture:** aberto numa janela interna, com a busca da obra já feita.

- **Acervo ampliado:** 6.631 obras de 87 artistas (Wikidata), com museu, técnica, gênero, o que retratam e dimensões. A **cor de fundo e a paleta** são medidas na imagem real; o botão **Usar o fundo da obra** leva o mesmo fundo para o post (ou para uma série inteira).
- **Jung e junguianos:** Obras Completas e outros livros de Jung, Marie-Louise von Franz, Verena Kast, Sylvia Brinton Perera, Murray Stein e James Hillman; 77 conceitos; 37 emoções e 6 sentidos; citações com fonte (obra, volume, § ou página, edição) e uma lista de frases que **Jung não disse**.
- **Séries de qualquer tipo:** tema, artista, movimento, símbolo, mandala, colagem em cor, fundo de obra ou formato fixo. **Fixar estilo na série** faz os próximos posts nascerem com a mesma identidade.

## Biblioteca (seus livros)

Coloque os seus livros (PDF, EPUB, MOBI/AZW3 sem DRM, TXT) em `Documentos\Ateliê Psi\Biblioteca`: o programa lê e indexa tudo ao abrir (ou use **Importar livros** na tela Jung). Os livros ficam só no seu computador e nunca vão para a internet nem para o instalador.

- **Onde está esta frase:** digite uma frase (exata ou parecida) e veja autor, livro, edição, página, parágrafo (§) e o trecho completo.
- **Trechos sobre este tema:** descreva o que quer dizer; o programa devolve os trechos e as frases mais fortes, com a referência, o tipo de post e de arte adequados a cada frase (visão micro) e em que livros o tema mais aparece (visão macro).
- **Mapa do livro:** temas principais, frases-chave por tema e uma série pronta com elas.
- **Ler:** o livro abre dentro do programa, na página do trecho encontrado.
- **OCR (livros escaneados e fotos de páginas):** se o PDF não tem texto, o programa lê as páginas sozinho com OCR (Tesseract, modelo português, sem internet). Cada página passa por até três leituras (contraste ajustado, binarização adaptativa, modo bloco) e fica a melhor. O programa junta palavras hifenizadas, tira o cabeçalho repetido e acha a numeração impressa das páginas. Fotos de páginas (JPG/PNG) selecionadas juntas viram um livro. Um livro de 400 páginas leva de 15 a 40 minutos; dá para pausar e continuar depois. No leitor: **Próxima a revisar**, **Reler com OCR** e **Corrigir texto**.
- **Ligações automáticas:** todo livro novo entra na busca por tema, no mapa, no assistente de legenda, nas ideias e no painel "Jung para este texto", ligado aos temas, emoções, conceitos e obras do acervo.

Nas Obras Completas, prefira citar pelo **parágrafo (§)**: ele é o mesmo em qualquer edição; a página muda.

## Gemini

- **Sem chave de API:** o app abre o Gemini numa janela interna. Envie primeiro o **prompt de abertura da série** e depois um prompt por imagem, sempre na mesma conversa. Isso mantém a coerência visual.
- **Com chave de API** (grátis no Google AI Studio): preencha a chave em **Perfil**. Aparecem os botões **Gerar aqui com Gemini** (imagens) e **Ideias do Gemini** (frases, cenas e exemplos do cotidiano). A chave fica só no computador.

## Ética profissional

O app confere o texto e a legenda e avisa sobre promessas de resultado, preço, depoimentos e exposição de pacientes (Código de Ética Profissional do Psicólogo, art. 20). Também lembra de incluir nome e CRP.

## Desenvolvimento

```bash
npm install
npx tauri dev
```

- **Interface:** HTML, CSS e JavaScript puros, na pasta `src/`. O banco de dados está em `src/data.js` e `src/acervo.js`.
- **Parte nativa:** Rust, na pasta `src-tauri/`. Cuida de salvar arquivos, abrir janelas internas e baixar imagens.
- **Instalador:** gerado pelo GitHub Actions (`.github/workflows/instalador.yml`).
