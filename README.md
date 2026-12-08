# Ateliê Psi

Aplicativo para Windows que transforma textos de psicologia analítica (Jung) em posts de Instagram com arte clássica e moderna, sempre com a mesma identidade visual.

**Missão:** trazer a arte e a psicologia para a realidade das pessoas e levar o consultório para mais perto delas.

## Como instalar

1. Abra a aba **Actions** do repositório no GitHub e entre na execução mais recente de **Instalador Windows**, a que tem o símbolo verde.
2. No fim da página, baixe **Atelie-Psi-instalador-Windows** e descompacte o arquivo.
3. Execute o arquivo `Atelie Psi_1.0.0_x64-setup.exe`.
   - Se o Windows mostrar "O Windows protegeu o computador", clique em **Mais informações** e depois em **Executar assim mesmo**. O aviso aparece porque o app não tem assinatura digital paga.

Quando houver uma versão publicada (tag `v1.0.0`), o instalador também fica na aba **Releases**.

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
