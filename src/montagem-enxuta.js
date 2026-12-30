/* ---------- nenhum botão de copiar texto, em lugar nenhum ----------
   (exceção, com data-copia: "Copiar e abrir o Gemini", pedido do Arthur em 30/12; a legenda sai em Publicar) */
const _ehCopiar = b => b.dataset.copia == null && (/^\s*(\d+\.\s*)?Copiar\b/i.test(b.textContent || '') || /^Copiar o trecho/.test(b.textContent || ''));
const tiraCopiar = raiz => (raiz.querySelectorAll ? raiz : document).querySelectorAll('button').forEach(b => { if (_ehCopiar(b)) b.remove(); });
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.tagName === 'BUTTON') { if (_ehCopiar(n)) n.remove(); } else if (n.querySelector?.('button')) tiraCopiar(n); } })
  .observe(document.documentElement, { childList: true, subtree: true });

/* ---------- Montagem: formatação do texto só na edição do texto (editor) ----------
   Posição, alinhamento, cor, tamanho, véu e itálico já existem no editor, por camada de texto.
   Instagram e pasta são de Publicar. */
const _montEnx = V.montagem;
V.montagem = function () {
  const tira = h => typeof h !== 'string' ? h : h
    .replace(/<label>Posição<\/label><div class="seg">[\s\S]*?<\/div>/, '')
    .replace(/<label>Alinhamento<\/label><div class="seg">[\s\S]*?<\/div>/, '')
    .replace(/<label>Cor do texto<\/label><div class="seg">[\s\S]*?<\/div>/, '')
    .replace(/<label for="tam">[\s\S]*?<\/label><input type="range" id="tam"[^>]*>/, '')
    .replace(/<div class="linha" style="margin-top:12px"><label class="linha"[^>]*><input type="checkbox" id="veu"[\s\S]*?Itálico<\/label><\/div>/, '<p class="peq mut" style="margin:6px 0 0">Fonte, tamanho, cor, itálico e véu: em <b>✎ Editar a lâmina</b>, clicando no texto.</p>')
    .replace(/<button data-act="insta">Abrir Instagram<\/button>/, '')
    .replace(/<button class="sec" data-act="pasta">Abrir pasta<\/button>/, '');
  const r = _montEnx.apply(this, arguments);
  return r && typeof r.then === 'function' ? r.then(tira) : tira(r);
};

/* "Remover imagem" só quando há imagem própria da lâmina para remover (no panorama a lâmina é um pedaço da obra) */
const _montSemRemover = V.montagem;
V.montagem = function () {
  const p = P(), pano = p && typeof unica === 'function' && p.formato !== 'unico' && unica(p) && !(typeof seq === 'function' && seq(p)) && (p.carModo || 'panorama') === 'panorama' && typeof mSlot === 'number' && p.slides?.[mSlot]?.casa == null;
  const tira = h => typeof h === 'string' && pano ? h.replace(/<button[^>]*data-act="tiraImg"[^>]*>[\s\S]*?<\/button>/, '') : h;
  const r = _montSemRemover.apply(this, arguments);
  return r && typeof r.then === 'function' ? r.then(tira) : tira(r);
};
/* "Remover imagem" só aparece quando esta lâmina, o Story ou o Reels tem imagem própria (no Story sem imagem ele não fazia nada) */
const _renderRemImg = render;
render = function (...a) { const r = _renderRemImg.apply(this, a); Promise.resolve(r).then(async () => { const b = document.querySelector('#view [data-act="tiraImg"]'), p = P(); if (!b || !p) return; const v = await kvGet(`img:${p.id}:${slotImg(p, mSlot)}`).catch(() => 1); if (!v) b.remove(); }); return r; };
