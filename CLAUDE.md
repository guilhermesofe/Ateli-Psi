# Ateliê Psi — regras do Arthur (valem para toda sessão)

- Responder sempre em português do Brasil.
- Trabalhar só no `main`; não criar branches. Gerar instalador só quando o Arthur pedir.
- Cada citação é copiada literalmente do livro e conferida antes de gravar. Nada de marca "não verificado": o que não puder ser confirmado em fonte real fica fora, numa lista à parte.
- **A Psicologia das Cores (Eva Heller) não serve para trechos.** Não entra na lista de trechos, na busca nem no índice (filtro em `src/cruzamento.js`). Pode continuar sendo usada para cores.
- Livro só entra no programa quando o Arthur importa. Nada de importação automática, leitura de pasta ou OCR sozinho.
  Importar = função do próprio programa: o Arthur importa o livro manualmente, dentro do app, para leitura em OCR.
- Alfabeto grego fica como no livro, sem transliteração.
- Toda obra deverá ter miniatura.
- Todas as obras liberadas no programa, qualquer que seja o ano de morte do artista (Arthur, 15/12: "quero todas as obras liberadas no programa"). Acabou a regra de só artista morto há mais de 70 anos.
- Classes só da árvore mestre (`dados/ferramentas/classes-arvore-mestre.txt`); se nada servir, `SEM ENCAIXE (motivo)`.
- Nos Cruzamentos, obras do acervo vêm primeiro; obra fora do acervo leva "[fora do acervo]".
- Privacidade: nada de dados de família, doença mental ou saúde.
- Casos de pacientes, sonhos de pacientes e relatos sobre suicídio que estão **nos livros** podem entrar como trechos (Arthur, 17/12). A regra de privacidade acima vale para os dados do próprio Arthur.
- Nenhum tema fica de fora dos trechos (Arthur, 28/12: "nao precisa mais deixar de fora"): homossexualidade e sexualidade, política, comparação de credos, juízos gerais e raciais, resumos em 3ª pessoa. Fica fora só texto que não é do autor do livro e listas sem raciocínio.
- Conteúdo vindo do Gemini (ou colado pelo Arthur de outra IA) é conferido em fonte real antes de entrar.
- Ao começar uma sessão: ler a seção 0 ("COMECE AQUI") de `dados/HANDOFF.md`, com o estado atual, o que falta e como fazer.
- Docs de trechos no Drive (IDs e links): ver `dados/HANDOFF.md`, seção "Docs de trechos no Google Drive".

## Legenda (regra do usuário, 14/12; atualizada em 22/12)
- **Não existe mais "base": todo trecho é legenda** (Arthur, 22/12). O que só serviria de apoio é completado até virar legenda, juntado a outra, ou fica fora.
- **Legenda** = texto com começo, meio e fim sobre um assunto: raciocínio completo do autor. Pode ser grande. Pode usar [...] no meio para encurtar, mas só para tirar partes acessórias (exemplos repetidos, digressões, referências); nunca uma ideia importante para o contexto ou a conclusão. Na dúvida, manter inteiro. Nunca começar ou terminar no meio de uma frase ou de um raciocínio. Toda referência ("esta oposição", "ele", "isso") precisa ter o seu referente dentro da legenda: quem lê sem o livro tem de entender do que se fala.

## Mitos e Símbolos: o ponto de contato (regra do usuário, 15/12)
- O que for de mito deve ser ligado ao respectivo mito, e o que for de símbolo ao respectivo símbolo (`src/mitos-trechos.json`, `src/simbolos-trechos.json`). Liga-se o trecho que trata do mito ou do símbolo (narra ou interpreta), não o que só cita a palavra de passagem.
- O símbolo ou o mito é o elo entre os trechos dos livros e as obras do acervo: cada mito e cada símbolo fica ligado às obras que de fato o retratam, só pelo que se vê na imagem e por fonte verificável (Wikidata "retrata", página do museu, Wikipédia), nunca pelo título da obra. Assim, de um trecho se chega às obras e de uma obra aos trechos.
- Todo livro novo passa por essa ligação antes de ir para o `main`. Nunca tirar ligações que já existem sem o Arthur pedir.
