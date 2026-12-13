/* Ateliê Psi · tudo começa pela legenda
   Escrever: a legenda é a primeira coisa e a referência principal. Enquanto ele escreve, os trechos, as emoções
   e as obras sugeridas vão mudando. Escolhida a obra, as sugestões param (só mudam ao escolher outra obra, trecho…).
   Lâminas (quantas e o texto de cada uma) e a escolha da obra ficam no passo Arte. Sem botões de tema. */
const _atelieLeg1 = V.atelie;
V.atelie = () => {
  let h = _atelieLeg1(); const p = P(); if (!p) return h;
  const at = p.passo === 'publicar' ? 'publicar' : p.passo === 'arte' ? 'arte' : 'escrever';
  if (at === 'escrever') {
    const leg = (h.match(/<div class="edlam" style="margin-top:10px"><div class="edlh"><b>Legenda do Instagram<\/b>[\s\S]*?<\/textarea><\/div>/) || [''])[0];
    h = h.replace(leg, '')
      .replace(/<span class="peq mut">Lâminas<\/span><button class="mini sec" data-edlam="menos"[^>]*>−<\/button><b>\d+<\/b><button class="mini sec" data-edlam="mais">\+<\/button>/, '')
      .replace(/<input id="edIdeia"[^>]*>/, '')
      .replace(/<div class="linha edpil">[\s\S]*?<\/div>\s*<\/div>\s*<div id="edTrilhos"/, '</div><div id="edTrilhos"')
      .replace(/<div class="edlams[\s\S]*?<span>Adicionar lâmina<\/span><\/button>/, '')
      .replace(/<div class="edlams[^"]*">[\s\S]*?<\/div>\s*(?=<div class="edlam" style)/, '');
    if (leg) h = h.replace('<div class="edtopo">', '<div class="edtopo">' + leg.replace('style="margin-top:10px"', 'style="margin:0 0 10px"').replace('<b>Legenda do Instagram</b>', '<b>Comece pela legenda</b>').replace(/rows="5"/, 'rows="8"').replace(/placeholder="[^"]*"/, 'placeholder="Escreva aqui a legenda do post. Enquanto você escreve, os trechos, as emoções e as obras sugeridas vão aparecendo e mudando."'));
    /* obras ficam no passo Arte */
    h = h.replace(/<section class="pan">(?:(?!<\/section>)[\s\S])*?(Do acervo:|<h2>Obras de referência|Eixo arquetípico do texto)[\s\S]*?<\/section>/g, '')
      .replace(/data-act="analisar">Escolher obra →<\/button>/, 'data-act="passo" data-v="arte">Próximo: Arte →</button>');
  }
  if (at === 'arte' && p.formato !== 'unico') {
    const n = p.slides.length;
    h = h.replace(/(<h2>Lâminas e enquadramento<\/h2><\/div>)/, `$1<div class="linha" style="gap:8px;margin-bottom:8px"><span class="peq mut">Quantas lâminas</span><button class="mini sec" data-act="carTira" data-i="${n - 1}" ${n < 2 ? 'disabled' : ''}>−</button><b>${n}</b><button class="mini sec" data-act="carAdd" data-i="${n - 1}">+</button></div>`);
  }
  return h;
};
/* a legenda manda: vira o texto do post enquanto ele não escreve um texto à parte */
const _txPostLeg = textoDoPost;
textoDoPost = p => { const t = _txPostLeg(p); return p.legendaManual && p.legenda ? [p.legenda, t].filter(Boolean).join('. ') : t; };
let _legT;
document.addEventListener('input', e => {
  if (e.target.id !== 'edLeg' || view !== 'atelie') return; const p = P(); if (!p) return;
  if (!p.texto || p.textoDaLeg) { p.texto = e.target.value; p.textoDaLeg = true; }
  clearTimeout(_legT); _legT = setTimeout(() => { const el = document.getElementById('edLeg'); if (!el || document.activeElement !== el) return;
    const a = el.selectionStart, b = el.selectionEnd, sc = document.getElementById('view')?.scrollTop; save(); render();
    const n = document.getElementById('edLeg'); if (n) { n.focus(); n.setSelectionRange(a, b); } const v = document.getElementById('view'); if (v && sc != null) v.scrollTop = sc; }, 1200);
});
