/* Ateliê Psi · Ateliê simplificado: 3 passos em abas (Escrever → Arte → Publicar), um botão principal por vez,
   ajustes finos recolhidos e avisos só quando pedem ação. Carregado por último: reorganiza a tela montada pelos outros módulos. */

const PASSOS = [['escrever', 'Escrever'], ['arte', 'Arte'], ['publicar', 'Publicar']];
const DO_PASSO = h => /<h2>(Direção artística|Obras de referência|Lâminas|Roteiro|Prompt pronto|Pedir a imagem|Trazer a imagem|Enquadrar)|<summary>(Também quero Story|Conta, chave)/.test(h) || /Do acervo:|Eixo arquetípico do texto/.test(h) ? 'arte' : /<h2>(Legenda|Dicas e ética)/.test(h) ? 'publicar' : 'escrever';

function enxuga(s) {
  return s
    /* "Tudo o que se liga" e "Jung para este texto" viram uma caixa só: Sugestões */
    .replace('<summary>Tudo o que se liga a este texto</summary>', '<summary>Curadoria e símbolos do texto <span class="peq mut">emoções, símbolos, obras e referências</span></summary>')
    .replace(/<div><span class="rot">Temas<\/span><div class="linha">[\s\S]*?<\/div><\/div>/, '')
    .replace(/<\/details>(\s*)<details class="jungbox"[^>]*><summary>[\s\S]*?<\/summary>/, '<h3 style="margin-top:12px">Leitura simbólica e referências</h3>')
    /* toda obra indicada mostra a miniatura inteira */
    .replace(/(<div class="obra ?(?: on|on)?">)<b>([^<]*)<\/b>/g, (m, d, t) => { const tt = t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"); let mi = miniObra(tt); if (!mi && typeof AMP !== 'undefined') { const nt = norm(tt), o = AMP.find(x => x.t === tt) || AMP.find(x => norm(x.t) === nt || norm(x.en || '') === nt); if (o) mi = miniObra(o.t, o); } return d + mi + `<b>${t}</b>`; })
    /* números antigos saem: a aba já diz o passo */
    .replace(/<div class="passo"><i>\d\.<\/i>(<h2>[^<]*<\/h2>)<\/div>/g, '$1')
    /* textos de explicação repetidos */
    .replace(/<p class="peq mut" style="margin-bottom:10px">Marque as que inspiram este post[^<]*(<[^>]*>[^<]*)*?<\/p>/, '')
    .replace(/<p class="peq mut" style="margin-bottom:8px">Você dita cada lâmina[^<]*<\/p>/, '')
    /* obras: só Usar e Ficha (o Arts & Culture está na ficha) */
    .replace(/<button class="mini sec" data-act="arts"[^>]*>Arts &amp; Culture<\/button>/g, '')
    /* direção: ajuste fino recolhido */
    .replace(/<div class="linha" style="margin-top:12px"><label style="margin:0">Ajuste livre:<\/label>([\s\S]*?)<\/div>/, '<details style="margin-top:12px"><summary class="peq">Ajustar estilo à mão</summary><div class="linha" style="margin-top:6px">$1</div></details>')
    /* Story e Reels: em "mais formatos" */
    .replace(/<div class="linha" style="margin-top:8px"><button data-act="copStory">([\s\S]*?)<\/div>/, '<details style="margin-top:10px"><summary class="peq">Mais formatos (Story, capa de Reels)</summary><div class="linha" style="margin-top:6px"><button data-act="copStory">$1</div></details>')
    /* legenda: "Refazer" vira link discreto */
    .replace('<button class="sec" data-act="refLeg">Refazer com os dados atuais</button>', '<button class="mini sec" data-act="refLeg" title="Refazer com os dados atuais">↻ Refazer</button>')
    /* dicas: só o que pede ação */
    .replace(/(<h2>Dicas e ética<\/h2>)([\s\S]*?)(<\/section>)/, (m, a, b, c) => { const al = (b.match(/<div class="dica al[^"]*">[\s\S]*?<\/div>/g) || []); return `<h2>Antes de publicar</h2>${al.length ? al.join('') : '<div class="dica ok">Tudo certo com o Código de Ética.</div>'}${c}`; });
}

const _atelieSimp = V.atelie;
V.atelie = () => {
  const h = _atelieSimp(), p = P();
  if (!p?.texto) return h; // sem texto: a tela já é simples (só o passo de escrever)
  const g = h.indexOf('<div class="grid2">'); if (g < 0) return h;
  const topo = h.slice(0, g), secs = {}; PASSOS.forEach(([k]) => secs[k] = []);
  const re = /<section class="pan">[\s\S]*?<\/section>/g; let m;
  while ((m = re.exec(h.slice(g)))) secs[DO_PASSO(m[0])].push(enxuga(m[0]));
  const at = PASSOS.some(([k]) => k === p.passo) ? p.passo : 'escrever', i = PASSOS.findIndex(([k]) => k === at);
  const abas = `<div class="passos">${PASSOS.map(([k, n], j) => `<button data-act="passo" data-v="${k}" class="${k === at ? 'on' : ''}"><i>${j + 1}</i>${n}</button>`).join('<span class="seta">→</span>')}</div>`;
  const s = secs[at], meio = Math.ceil(s.length / 2);
  const corpo = at === 'escrever' ? `<div class="umacol">${s.join('')}</div>`
    : at === 'arte' ? `<div class="grid2"><div>${s.filter(x => !/<h2>(Lâminas|Roteiro|Prompt pronto|Pedir a imagem|Trazer a imagem|Enquadrar)|<summary>(Também quero Story|Conta, chave)/.test(x)).join('')}</div><div>${s.filter(x => /<h2>(Lâminas|Roteiro|Prompt pronto|Pedir a imagem|Trazer a imagem|Enquadrar)|<summary>(Também quero Story|Conta, chave)/.test(x)).join('')}</div></div>`
    : `<div class="grid2"><div>${s.slice(0, meio).join('')}</div><div>${s.slice(meio).join('')}</div></div>`;
  const prox = i < 2 ? `<div class="linha" style="justify-content:flex-end;margin-top:14px"><button class="pri" data-act="passo" data-v="${PASSOS[i + 1][0]}">Próximo: ${PASSOS[i + 1][1]} →</button></div>` : '';
  return topo + abas + corpo + prox;
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="passo"]'); if (!b) return; const p = P(); if (!p) return;
  const t = document.getElementById('texto'); if (t) p.texto = t.value;
  p.passo = b.dataset.v; save(); render(); document.getElementById('view')?.scrollTo?.(0, 0);
});

/* ============ menu enxuto: 5 entradas; as telas irmãs viram abas no topo ============ */
const GRUPOS = [
  ['inicio', 'Início', 'semana e agenda', [['inicio', 'Semana'], ['agenda', 'Agenda']]],
  ['criar', 'Criar', 'texto, arte e montagem', [['atelie', 'Ateliê'], ['montagem', 'Montagem']]],
  ['feed', 'Feed', 'como fica o perfil', [['feed', 'Feed']]],
  ['biblioteca', 'Biblioteca', 'livros, Jung e trechos', [['jung', 'Biblioteca']]],
  ['acervo', 'Acervo', 'obras, artistas e símbolos', [['acervo', 'Obras'], ['artistas', 'Artistas'], ['simbolos', 'Símbolos']]]
];
const grupoDe = v => GRUPOS.find(g => g[3].some(([x]) => x === v)) || (v === 'perfil' ? ['perfil'] : GRUPOS[0]);
(function () {
  const nav = document.getElementById('menu'); if (!nav) return;
  nav.innerHTML = GRUPOS.map(([k, n, d, vs]) => `<a href="#${vs[0][0]}" data-g="${k}" data-v="${vs[0][0]}">${n}<small>${d}</small></a>`).join('') + `<a href="#perfil" data-v="perfil" data-g="perfil" class="engr" title="Perfil e ajustes">⚙ Perfil e ajustes</a>`;
  const j = document.querySelector('.janelas'); if (j) { j.querySelector('span').textContent = 'Abrir'; j.classList.add('janelas-peq'); }
})();
const _renderSimp = render;
render = function (...a) {
  const r = _renderSimp.apply(this, a);
  const g = grupoDe(view);
  document.querySelectorAll('#menu a').forEach(x => x.classList.toggle('on', x.dataset.g === g[0]));
  const el = document.getElementById('view');
  if (el && g[3]?.length > 1 && !el.querySelector('.subabas')) el.insertAdjacentHTML('afterbegin', `<div class="subabas">${g[3].map(([v, n]) => `<a href="#${v}" class="${v === view ? 'on' : ''}">${n}</a>`).join('')}</div>`);
  return r;
};
