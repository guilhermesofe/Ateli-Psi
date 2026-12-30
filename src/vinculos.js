/* "Ver no Acervo" de um símbolo abre exatamente as obras que o retratam (as mesmas de "Obras que retratam").
   Antes procurava só a primeira palavra do nome: Templo mostrava 46 de 158, Pedra 12 de 201, Instrumento musical 15 de 140,
   e o número do botão não era o da lista. Vale enquanto o campo de busca tiver o nome do símbolo; mudou o texto, volta a busca comum. */
let ampSimb = '';
const simbDaBusca = () => { const s = ampSimb && SIMBOLOS.find(x => x[0] === ampSimb); return s && ampQ === s[1] ? s : null; };
const _filtraAmpVinc = filtraAmp;
filtraAmp = function () {
  const s = simbDaBusca(); if (!s) return _filtraAmpVinc.apply(this, arguments);
  const q = ampQ; let base; ampQ = ''; try { base = _filtraAmpVinc.apply(this, arguments); } finally { ampQ = q; }
  const qs = new Set(SIM_OB[s[0]] || []), l = base.filter(([o]) => qs.delete(o.q)); /* a mesma obra sob dois artistas aparece uma vez */
  CRUZ_AMP = new Map(l.map(([, i]) => [i, { n: 1, s: 1, crit: ['símbolo: ' + s[1]] }])); return l;
};
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-act="relSimb"]'); if (!b) return;
  const s = SIMBOLOS.find(x => x[0] === b.dataset.k); if (!s || !(SIM_OB[s[0]] || []).length) return; /* sem obra ligada: a busca comum, como antes */
  e.stopImmediatePropagation(); e.preventDefault(); fecharFicha(); ampSimb = s[0]; ampQ = s[1]; ampArt = ''; ampTema = ''; ampEmo = ''; if (typeof ampMov !== 'undefined') ampMov = ''; ampPag = 1; ir('acervo');
}, true);
const _vistaAmpVinc = vistaAmp;
vistaAmp = function () {
  const h = _vistaAmpVinc.apply(this, arguments), s = simbDaBusca(); if (!s) return h;
  return h.split('cruza em 1: símbolo: ' + esc(s[1])).join('retrata: ' + esc(s[1])).replace('as que mais cruzam primeiro', 'as que retratam este símbolo');
};
