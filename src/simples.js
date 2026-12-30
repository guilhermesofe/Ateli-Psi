/* Ateliê Psi · menos botões: cada coisa num lugar só */
const _atelieMenos = V.atelie;
V.atelie = () => {
  let h = _atelieMenos(); const p = P(); if (!p) return h; const at = p.passo === 'publicar' ? 'publicar' : p.passo === 'arte' ? 'arte' : 'escrever';
  if (at === 'escrever') { let k = 0; h = h.replace(/<button class="pri" data-act="passo" data-v="arte">Próximo: Arte →<\/button>/g, m => (k++ === 0 && h.split(m).length > 2 ? '' : m)); }
  if (at === 'arte') h = h.replace(/<button class="pri" data-act="irMont">Ir para a montagem<\/button>/, '');
  if (at === 'publicar') h = h.replace(/<section class="pan"><h3 style="margin-bottom:8px">Eixo arquetípico do texto<\/h3>[\s\S]*?<\/section>/, '');
  return h;
};
const _montMenos = V.montagem;
V.montagem = () => {
  let h = _montMenos(); const p = P(); if (!p) return h; const gem = p.caminho === 'gemini';
  h = h.replace(/<select id="status"[\s\S]*?<\/select>/, '')
    .replace(/<button data-act="copLeg">Copiar legenda<\/button><button data-act="insta">Abrir Instagram<\/button>/, '');
  /* mandar e trazer imagem do Gemini é só em Arte › Gemini (Arthur, 30/12: "tudo o que é gemini seria bom na parte do gemini") */
  h = h.replace(/<button class="mini pri" data-act="(gerarImg|trazerImg)">[^<]*<\/button>/g, '');
  h = h.replace(/<div class="solta" id="solta"[\s\S]*?<\/div>/, '').replace(/<button class="mini" data-act="copAtual">Copiar prompt<\/button><button class="mini" data-act="gemini">Abrir Gemini<\/button>/, '');
  return h;
};
const _renderMenos = render;
render = function (...a) { const r = _renderMenos.apply(this, a); document.body.classList.toggle('cam-gemini', P()?.caminho === 'gemini'); return r; };

/* Montagem: sem "Como fica no feed" e sem "Diretor de arte" (o Feed já mostra a grade) */
painelHarmonia = async () => {};
