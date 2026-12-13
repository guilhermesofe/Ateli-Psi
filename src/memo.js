/* Ateliê Psi · desempenho: os cruzamentos pesados (7 mil obras, 5 mil trechos) só são refeitos quando o post muda.
   A chave junta o que influencia o resultado (texto, intenção, temas, emoções, obras) e o que já carregou. */
(() => {
  const pronto = () => [typeof AMP !== 'undefined' ? AMP.length : 0, typeof TL !== 'undefined' && TL ? 1 : 0, typeof CRIT !== 'undefined' && CRIT ? 1 : 0, typeof EMO_OBRAS !== 'undefined' && EMO_OBRAS ? 1 : 0, typeof TAX !== 'undefined' && TAX ? 1 : 0].join(',');
  /* com a obra já escolhida, as sugestões ficam paradas: só mudam quando ele escolhe à mão outra obra, trecho, emoção ou tema */
  const temObra = p => (p.obras || []).length || (p.ampRefs || []).length || p.fundoObra;
  const doPost = p => !p ? '' : temObra(p) ? JSON.stringify([p.id, p.cur, p.obras, p.ampRefs, p.fundoObra?.q, p.emocoesSel, p.ramoSel, (p.slides || []).length])
    : JSON.stringify([p.cur, p.texto, p.legendaManual && p.legenda, p.intencao, p.temas, p.emocoesSel, p.ramoSel, p.base, p.toque]);
  const memo = (nome, chave, max = 40) => {
    const f = window[nome]; if (typeof f !== 'function') return;
    const C = new Map();
    const g = function (...a) {
      let k; try { k = pronto() + '|' + chave(...a); } catch (e) { return f.apply(this, a); }
      if (C.has(k)) return C.get(k);
      const r = f.apply(this, a); C.set(k, r); if (C.size > max) C.delete(C.keys().next().value); return r;
    };
    try { eval(nome + ' = g'); } catch (e) {}
  };
  const json = x => JSON.stringify(x, (k, v) => typeof v === 'function' ? undefined : v);
  memo('obrasAmpDoTexto', (p, n) => doPost(p) + '|' + n);
  memo('trechosDoTexto', (p, n) => doPost(p) + '|' + n);
  memo('obrasDoEixo', (p, e, n, fora) => doPost(p) + '|' + e + '|' + n + '|' + json(fora));
  memo('relacionar', o => doPost(typeof P === 'function' ? P() : null) + '|' + json(o));
  memo('sugerirObras', (...a) => doPost(typeof P === 'function' ? P() : null) + '|' + json(a));
})();
