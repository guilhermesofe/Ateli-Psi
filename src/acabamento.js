/* Ateliê Psi · acabamento tipográfico e conferência da gravação
   1. Pontuação pendurada: as aspas de abertura ficam fora da margem do texto,
      e o texto alinha pela letra (como num livro bem composto).
      Vale para toda lâmina: alinhado à esquerda, à direita ou centralizado (centro óptico, sem contar as aspas).
   2. Ao abrir: um post que diz ter arte editada sem que a arte exista volta a usar a arte automática
      (sobra de alguma queda antiga, antes da gravação junta). */

/* ---------- 1. pontuação pendurada ---------- */
(() => {
  const P2 = CanvasRenderingContext2D.prototype, ft = P2.fillText, st = P2.strokeText;
  const ABRE = /^[“«"‘'„]/, FECHA = /[”»"’']$/;
  const desloca = (ctx, t) => {
    t = String(t); if (t.length < 3 || !/\S\s+\S/.test(t.trim())) return 0;            // só linhas, não palavras soltas
    const a = ABRE.test(t) ? ctx.measureText(t[0]).width : 0, f = FECHA.test(t) ? ctx.measureText(t.at(-1)).width : 0;
    if (!a && !f) return 0;
    const al = ctx.textAlign, rtl = ctx.direction === 'rtl';
    const esq = al === 'left' || (al === 'start' && !rtl) || (al === 'end' && rtl), dir = al === 'right' || (al === 'end' && !rtl) || (al === 'start' && rtl);
    if (esq) return -a; if (dir) return f; return (f - a) / 2;
  };
  P2.fillText = function (t, x, y, ...r) { let d = 0; try { d = desloca(this, t); } catch (e) { } return ft.call(this, t, x + d, y, ...r); };
  P2.strokeText = function (t, x, y, ...r) { let d = 0; try { d = desloca(this, t); } catch (e) { } return st.call(this, t, x + d, y, ...r); };
})();

/* ---------- 2. conferência ao abrir ---------- */
setTimeout(async function confereGravacao() {
  try {
    if (typeof S === 'undefined' || !S?.posts || typeof db === 'undefined') return setTimeout(confereGravacao, 1500);
    const ks = new Set((await kvKeys()).map(String)); let mudou = 0;
    for (const p of S.posts) {
      const ed = (p.editadas || []).filter(sl => ks.has(`arte:${p.id}:${sl}`));
      if (ed.length !== (p.editadas || []).length) { p.editadas = ed; mudou++; }
    }
    if (mudou) save();
  } catch (e) { }
}, 4000);
