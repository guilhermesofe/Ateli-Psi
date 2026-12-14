# Ateliê Psi: auditoria técnica, estética e de produto

Base: o código atual do app (44 scripts, cerca de 750 KB de JS, branch do app + patches 0020 a 0031) e as telas de `dados/telas-atuais/`.
Esta auditoria não poupa nada. Boa parte da arquitetura criticada foi acumulada patch a patch, inclusive nesta sessão.

---

## 1. O que eu criticaria sem piedade hoje

### 1.1 A interface é montada por regex sobre HTML: 19 camadas por cima do Ateliê
- `V.atelie` é reatribuída 19 vezes e `render` 12 vezes, em 44 `<script>` cuja ordem no `index.html` é a única "arquitetura".
- Cada camada pega a string de HTML da anterior e faz `h.replace(/<div class="…">[\s\S]*?<\/div>/, …)`.
- Sintoma real desta sessão: o controle "Quantas lâminas" sumiu porque uma regex esperava um `</div>` depois do `<h2>`.
- Sintoma real: a lixeira do Feed não abria porque um listener em *capture* do `document` (igpost.js) chegava antes. Precisou ir para *capture* no `window`.
- Cada `render()` é um `innerHTML` da tela inteira. Perde foco, seleção e scroll, e por isso existem gambiarras de "restaurar cursor depois do render" (`legenda-primeiro.js`).
- Isto não é ferramenta de criação: é um site de formulários que redesenha tudo a cada tecla.

### 1.2 Estado com quatro cópias do mesmo texto e valores derivados guardados como verdade
- O texto do post existe em `p.texto`, `p.legenda`, `p.edLams[]` e `p.slides[i].texto`.
- Elas são reconciliadas por flags (`legendaManual`, `textoDaLeg`, `temasFix`) e funções (`edSync`, `montar`).
- `p.temas` é **derivado** do texto, mas fica gravado como estado e só é recalculado em `montar()` (app.js:239). Editou o texto sem passar por `montar`, os temas ficam velhos.
- `memo.js` congela de propósito os cruzamentos quando já há obra escolhida: a chave deixa de incluir o texto.
- **Causa raiz da "dessincronização de tema após editar o texto"**: dado derivado persistido + cache com chave incompleta.

### 1.3 Persistência sem atomicidade nem garantia
- `save()` grava `JSON.stringify(S)` inteiro, com *debounce* de 350 ms (app.js:68).
- Não há *flush* no `beforeunload`/`visibilitychange`: fechar a janela dentro desse intervalo perde a última edição.
- Não há `navigator.storage.persist()`: o navegador pode despejar o IndexedDB por pressão de disco.
- Estado e imagens (`img:id:n`, `arte:id:n`) são gravados em transações separadas: uma queda no meio deixa post apontando para imagem que não existe, ou o contrário (daí a ferramenta "limpar órfãs").
- O *undo* do editor (`edHist`) guarda 60 `JSON.stringify(ED.doc)` inteiros. As camadas de imagem carregam `src: canvas.toDataURL('image/png')`, de vários MB cada: 60 cópias disso estouram a memória em arte com obra grande. Além disso, não existe *undo* fora do editor (Arte, Escrever, curadoria).

### 1.4 Motor de imagem com perda de qualidade evitável
- Há 38 chamadas a `drawImage` e **nenhuma** define `imageSmoothingQuality = 'high'`.
- Reduzir uma obra de 3840 px para 1080 px com a qualidade padrão ("low" na maioria dos motores) gera serrilhado e moiré em craquelê, hachuras e pinceladas finas.
- Camadas viram `toDataURL('image/png')` no meio do caminho (arte.js:97, 120): uma reamostragem e uma recodificação a mais.
- O panorama corta a obra em N fatias sobre a mesma fonte. Com 3 lâminas cada uma recebe cerca de 690 px de pintura para ocupar 1080 px: a ampliação é inevitável e hoje só gera um aviso.
- Não existe pipeline de exportação separado da prévia: é o mesmo `desenhar()`.

### 1.5 Visual de "ferramenta de template", não de ateliê editorial
- **Paleta e controles:** tema escuro genérico de dashboard, botões vermelhos saturados como ação primária, pílulas e *chips* por toda parte, segmentados azuis estilo SaaS.
- **Redundâncias:** a mesma informação em três lugares, por exemplo "243 / 2.200 caracteres" duas vezes, e emoções na faixa e na curadoria. Foram reduzidas hoje, mas o padrão continua.
- **Composição das lâminas:** texto centralizado em serifa com véu escuro como solução padrão. Não há grade editorial nem linha de base. As margens são em px fixos, não proporcionais (cânone de página, seção áurea).
- **Tipografia:**
  - Quebra de linha gulosa (`measureText` palavra a palavra, app.js:292), sem hifenização nem controle de viúva/órfã.
  - Não há pontuação pendurada nas aspas.
  - A autoria não usa versalete nem *tracking*.
  - Citação e autor têm o mesmo peso visual.
- **Editor sem ferramentas básicas:** sem guias, sem *snapping*, sem medidas, sem alinhamento à obra (horizonte, ponto de fuga, rosto).

---

## 2. Plano de refatoração priorizado

### P0: confiabilidade (antes de qualquer recurso novo)
1. **Uma fonte de verdade para o texto.**
   - `post.legenda` é o documento e `post.laminas[i].texto` é o texto da lâmina. As outras cópias saem.
   - `temas`, `emoções lidas`, `situações` e `mitos` viram **seletores derivados** (memoizados pela *versão* do post, não por uma chave montada à mão). Nada derivado é gravado.
   - Escolhas do usuário ficam em `post.escolhas = { temas, emocoes, simbolos, conceitos, obras }`, separadas do que o programa leu.
2. **Persistência atômica:**
   - Um *store* com `version` incremental.
   - Uma transação IndexedDB que grava, juntas, a linha do post (não o estado inteiro) e os blobs novos.
   - `flush()` síncrono em `visibilitychange`/`pagehide`; `navigator.storage.persist()` na abertura.
   - Instantâneo diário rotativo (7 dias) para recuperação.
3. **Undo/Redo global por Command Pattern**, com patches (`immer`-like ou JSON-Patch), nunca o documento inteiro.
   - Imagens viram referências a blobs imutáveis (`blob:sha1`) e não dataURLs dentro do estado.
   - Agrupa comandos contínuos (arrastar, digitar) por transação de 400 ms.
4. **Qualidade de imagem:** `imageSmoothingQuality='high'` em todo `drawImage` e redução em etapas (÷2 até chegar perto do alvo) ou `createImageBitmap(img, {resizeWidth, resizeQuality:'high'})`. Exportação num pipeline próprio, desenhando direto da fonte original.

### P1: arquitetura de UI e motor de composição
5. **Sair do HTML por regex.**
   - Componentes com *diff* (Preact + signals já basta, sem build pesado) ou, no mínimo, `morphdom` no lugar do `innerHTML`.
   - Cada antigo "wrapper" vira uma opção do componente (prop/slot), e não uma substituição de string.
   - Eventos por componente, sem corrida de *capture*.
6. **Documento de lâmina como cena:**
   - Nós com `id`, `z` explícito, grupos, travas e máscaras.
   - Restrições em vez de coordenadas soltas (ancorar ao terço, à margem, ao centro óptico).
   - Guias de grade (12 colunas, terços, seção áurea, cânone Van de Graaf) com *snapping* de 6 px e *smart guides* entre camadas.
7. **Motor de texto editorial:**
   - Quebra de linha por custo (Knuth-Plass simplificado: penaliza linha curta, viúva e rio) e hifenização pt-BR (padrões de Liang).
   - Pontuação pendurada; autor em versalete com *tracking* +60.
   - Escala modular (razão 1,333) para rótulo / corpo / autor.
   - Ajuste automático de tamanho por caixa (*fit*) com limites.
8. **Busca do acervo em Web Worker:**
   - Índice invertido pré-construído no build (símbolo, arquétipo, autor, década, proporção, luminância por zona). A thread principal só renderiza.
   - Grade virtualizada (só ~40 nós no DOM) com `content-visibility:auto` e miniaturas `loading=lazy` + `decoding=async`.

### P2: direção de arte automática
9. **Paleta da obra:**
   - k-means em espaço OKLab sobre a miniatura.
   - Sugere fundo, passe-partout e cor de texto com contraste APCA ≥ Lc 75 para corpo.
   - Guarda a paleta no acervo no build, sem calcular no clique.
10. **Mapa de saliência e de "espaço calmo":**
    - Variância local + bordas sobre a miniatura, calculadas no build.
    - O texto procura a zona calma; o recorte evita cortar rosto e figura.
    - O panorama escolhe o deslocamento que não parte uma figura entre duas lâminas.
11. **Filtro geométrico do acervo:** proporção da obra × formato da lâmina × quantidade de lâminas (panorama de 5 lâminas pede obra ≥ 3:1 ou resolução ≥ 5400 px).

---

## 3. Exemplos práticos

### 3.1 Store com versão, seletores derivados e autosave atômico

```js
// store.js
const listeners = new Set();
export const store = { state: null, version: 0 };

export function commit(cmd) {                 // cmd = { do(state), undo(state), label, merge? }
  cmd.do(store.state);
  store.version++;
  history.push(cmd);
  scheduleSave();
  listeners.forEach(f => f(store.version));
}

// derivado: nunca gravado, recalculado só quando a versão do post muda
const memo = new WeakMap();
export const derivado = (post, nome, fn) => {
  let m = memo.get(post); if (!m) memo.set(post, m = {});
  const k = nome + ':' + post._v;
  return m[k] ??= fn(post);
};
export const temasDe = post => derivado(post, 'temas', p => analisar(p.legenda).temas.map(t => t.k));

// autosave: só o post que mudou + blobs novos, na MESMA transação
let sujos = new Set(), blobsNovos = new Map(), t = 0;
function scheduleSave() { clearTimeout(t); t = setTimeout(flush, 300); }
export async function flush() {
  clearTimeout(t); if (!sujos.size && !blobsNovos.size) return;
  const db = await idb(), tx = db.transaction(['posts', 'blobs', 'meta'], 'readwrite');
  for (const p of sujos) tx.objectStore('posts').put(toPlain(p), p.id);
  for (const [k, b] of blobsNovos) tx.objectStore('blobs').put(b, k);
  tx.objectStore('meta').put({ version: store.version, at: Date.now() }, 'head');
  await new Promise((ok, err) => { tx.oncomplete = ok; tx.onerror = () => err(tx.error); });
  sujos.clear(); blobsNovos.clear();
}
addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush());
addEventListener('pagehide', flush);
navigator.storage?.persist?.();
```

### 3.2 Undo/Redo por comando (sem copiar o documento)

```js
// history.js
const pilha = [], refeitos = [];
export const history = {
  push(cmd) {
    const ult = pilha.at(-1);
    if (ult && cmd.merge && ult.label === cmd.label && Date.now() - ult.t < 400) { ult.mergeWith(cmd); }
    else { cmd.t = Date.now(); pilha.push(cmd); if (pilha.length > 200) pilha.shift(); }
    refeitos.length = 0;
  },
  undo() { const c = pilha.pop(); if (!c) return; c.undo(store.state); refeitos.push(c); bump(); },
  redo() { const c = refeitos.pop(); if (!c) return; c.do(store.state); pilha.push(c); bump(); },
};

// exemplo: mover uma camada (arrastar gera 1 entrada, não 60)
export const mover = (lam, id, dx, dy) => ({
  label: 'mover:' + id, merge: true, dx, dy,
  do: s => { const c = acha(s, lam, id); c.x += dx; c.y += dy; },
  undo: s => { const c = acha(s, lam, id); c.x -= dx; c.y -= dy; },
  mergeWith(o) { this.dx += o.dx; this.dy += o.dy; },
});
// camada de imagem guarda { blob: 'sha1:…' }; o pixel nunca entra no histórico
```

### 3.3 Reamostragem de alta qualidade (o defeito mais barato de corrigir)

```js
async function fatiaNitida(img, sx, sy, sw, sh, dw, dh) {
  // createImageBitmap faz a redução com filtro de qualidade (Lanczos/bicúbico, conforme o motor)
  const bmp = await createImageBitmap(img, sx, sy, sw, sh, { resizeWidth: dw, resizeHeight: dh, resizeQuality: 'high' });
  return bmp;
}
function desenhaObra(ctx, bmp, x, y) {
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bmp, x, y);                    // 1:1, sem segunda reamostragem
}
// exportação: render a 1080×1350 direto da fonte original (não da prévia nem de dataURL intermediário),
// sRGB explícito, JPEG q=0.95 com 4:4:4 quando o motor permitir; PNG só para lâmina de texto/cor sólida.
```

### 3.4 Quebra de linha editorial (custo, não gula)

```js
// minimiza Σ(sobra²) + penalidades; evita viúva (última linha com 1 palavra) e linha curtíssima
function quebra(ctx, palavras, largura) {
  const w = palavras.map(p => ctx.measureText(p).width), esp = ctx.measureText(' ').width, n = palavras.length;
  const custo = Array(n + 1).fill(Infinity), de = Array(n + 1); custo[0] = 0;
  for (let j = 1; j <= n; j++) for (let i = j - 1, larg = -esp; i >= 0; i--) {
    larg += w[i] + esp; if (larg > largura) break;
    const sobra = largura - larg, ultima = j === n;
    const c = custo[i] + (ultima ? 0 : sobra ** 2) + (ultima && j - i === 1 ? 4e5 : 0);
    if (c < custo[j]) { custo[j] = c; de[j] = i; }
  }
  const linhas = []; for (let j = n; j > 0; j = de[j]) linhas.unshift(palavras.slice(de[j], j).join(' '));
  return linhas;
}
// + aspas penduradas: desenhar “ com x = margem - largura('“')
```

### 3.5 Tela sem regex: o "wrapper" vira opção

```js
// antes: V.atelie = () => _atelie().replace(/<div class="relbox">[\s\S]*?<\/div>/, '')
// depois (Preact + signals): cada parte é um componente; o que era "tirar por regex" é uma prop
const Escrever = ({ post }) => html`
  <${Legenda} post=${post} />
  <${Sugestoes} post=${post} filtro=${filtro} />
  <${Curadoria} post=${post} mostrarAcordes=${false} />`;
// e o render passa a ser diff: foco, seleção e scroll ficam onde estavam
```

---

## 4. O salto de nível: três funcionalidades autorais

1. **Panorama com costura inteligente.**
   - Ao escolher "Panorama contínuo", o programa analisa a obra (saliência, rostos, horizonte) e propõe onde cortar as lâminas.
   - Os cortes caem em zonas calmas, nunca no meio de uma figura.
   - Mostra a "costura" no deslize do Instagram: prévia animada do *swipe* com a lâmina seguinte aparecendo pela borda.
   - Se a resolução não basta para N lâminas, sugere automaticamente obras do mesmo eixo com proporção adequada.
2. **Diagramação por cânone clássico com a obra.**
   - Cada modelo é definido por relações, não por px: margens pelo cânone (2:3:4:6), texto ancorado ao centro óptico ou ao terço oposto ao foco da pintura.
   - A cor do texto e do passe-partout vem da paleta OKLab da própria obra, com contraste APCA garantido.
   - O usuário ajusta "tensão" e "respiro" em vez de mover caixas, e o motor recompõe as 19 composições.
3. **Leitura simbólica viva (texto ↔ obra ↔ símbolo).**
   - Um painel lateral que explica, em uma linha, por que aquela obra dialoga com aquele texto ("Atlas sustenta o céu: o cuidador que carrega o mundo").
   - Destaca na pintura o símbolo (bounding box do Índice cruzado) e oferece a frase-ponte para a lâmina.
   - É o que nenhum editor genérico faz: a obra não é fundo, é argumento.

---

## 5. Situação em 13/12/2026: o que já foi corrigido

### Feito (patch 0033)
- **Qualidade da imagem:** toda redução de imagem usa reamostragem de alta qualidade (`imageSmoothingQuality = 'high'`).
- **Salvamento:** grava na hora ao minimizar ou fechar o programa; pede ao sistema armazenamento persistente.
- **Cópias de segurança:** uma por dia, com as 7 últimas guardadas e restauração em Perfil e ajustes › Cópias de segurança.
- **Desfazer/refazer do editor:** não copia mais as imagens a cada passo (cerca de 1,4 KB por passo em vez de cerca de 50 KB).
- **Desfazer/refazer do post inteiro:** Ctrl+Z e Ctrl+Y fora dos campos, com os botões ↶ ↷ ao lado de "Novo post".
- **Temas:** acompanham a legenda enquanto ela é escrita, a não ser que tenham sido fixados à mão.
- **Quebra de linha equilibrada:** linhas de comprimento parecido, sem palavra sozinha na última linha.
- **Encaixe no editor:** ímã no centro, nos terços, nas margens e nas bordas e centros das outras camadas, com guias.
- **Miniaturas:** carregam só quando aparecem na tela.
- **Cor principal:** mais sóbria (#b8452f).
- **Legenda escrita à mão nunca é sobrescrita:** nem ao acrescentar obra, trocar formato, mexer em temas ou trocar estilo.
- **Obra escolhida nunca é trocada por sugestão:** nem ao mexer em temas, nem ao trocar estilo; os textos das lâminas também se mantêm ao trocar estilo.

### Não feito (exige reescrever a base; arriscado antes do instalador)
- Tela por componentes em vez de regex sobre HTML (item 1.1).
- Uma fonte única do texto, com valores derivados calculados e não guardados (item 1.2).
- Gravação atômica de estado e imagens juntos (item 1.3, parte).
- Índice de busca num Web Worker.
- Paleta em OKLab e contraste APCA.
- Mapa de saliência para posicionar o texto.
- Pontuação pendurada.

## Auditoria do motor de busca (14/12/2026) — src/busca-ajustes.js

Como funciona: o texto vira um contexto (`ctxCruz`): palavras, temas, emoções, símbolos, conceitos, vivências e obras escolhidas. Cada obra (7.083) e cada trecho (4.633) é pontuado pelo número de critérios em que cruza (desempate pela força) e ordenado.

Problemas achados e corrigidos (0044, `busca-ajustes.js`):
1. Afixos geravam palavras falsas: casamento→"casa", inimiga→"imiga…", interior→"terior…", reprime→"prime…". Puxavam casas para um texto sobre o fim do casamento. Agora só afixos raros (‑cídio, ‑fobia, ‑filia, auto‑, psico‑…) e sem o "sentido" do afixo (cídio = morte puxava quadros de morte).
2. Emoção negada entrava na busca ("não sinto medo" procurava medo). Corrigido.
3. "Obra escolhida" contava as obras que o próprio motor sugeriu: quase tudo ganhava um critério a mais. Agora só a obra principal fixada e as referências escolhidas.
4. Obras com 0 critérios apareciam como sugestão. Saíram.
5. Sugestões recalculadas a cada desenho da tela (~300–600 ms). Agora ficam em memória para o mesmo texto e as mesmas escolhas.

Pendentes (não corrigidos): palavra literal ainda pesa (fim do casamento → "Casamento da Virgem"); primeira busca de obras leva ~0,3–0,6 s.

### Segunda rodada (14/12/2026) — `src/motor-busca.js`
- Busca curta (até 3 palavras, sem frase; é como o Arthur busca): a palavra sozinha vale. Acervo: primeiro a palavra no título, depois um sinônimo no título, depois a palavra na descrição. Biblioteca: primeiro os trechos com a palavra (mais vezes, mais acima), depois com sinônimo.
- Texto do post: palavras da perda ("X acabou", "perdi X", "fim do X", "sem X") não puxam obras pelo nome; obra de emoção contrária à do post perde um critério (tabela de opostas); palavra sozinha não basta.
- Velocidade: só as 120 obras que mais cruzam passam pela leitura detalhada; as obras são preparadas aos poucos com o programa parado. Sugestões da Arte: de ~300–600 ms para ~80–240 ms.
- Exemplo: "Depois que meu casamento acabou…" não traz mais "Casamento da Virgem"; a busca curta "casamento" continua trazendo os casamentos primeiro.
