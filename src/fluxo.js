/* Ateliê Psi · Fluxo unificado (análise das telas): 4 passos Escrever → Arte → Montar → Publicar,
   trancar/excluir post, feed sem atalho externo, confirmações na agenda. Carregado por último. */
const PASSOS4 = [['escrever', 'Escrever'], ['arte', 'Arte'], ['montar', 'Montar'], ['publicar', 'Publicar']];
const barra4 = (at) => `<div class="passos">${PASSOS4.map(([k, n], j) => `<button data-act="passo" data-v="${k}" class="${k === at ? 'on' : ''}"><i>${j + 1}</i>${n}</button>`).join('<span class="seta">→</span>')}</div>`;

/* Ateliê: barra de 4 passos e "Próximo" coerente */
const _atelieFx = V.atelie;
V.atelie = () => {
  let h = _atelieFx(); const p = P(); if (!p?.texto) return h;
  const at = p.passo === 'publicar' ? 'publicar' : p.passo === 'arte' ? 'arte' : 'escrever';
  h = h.replace(/<div class="passos">[\s\S]*?<\/div>/, barra4(at))
    .replace(/<button class="pri" data-act="passo" data-v="publicar">Próximo: Publicar →<\/button>/, '<button class="pri" data-act="passo" data-v="montar">Próximo: Montar →</button>')
    .replace(/<button class="mini sec" data-act="refLeg" title="Refazer com os dados atuais">↻ Refazer<\/button>/, '<button class="mini sec" data-act="refLeg" title="Refazer com os dados atuais">Refazer</button>');
  if (at === 'publicar') h += `<section class="pan fxfim"><h2>Finalizar</h2><div class="linha">
    ${p.trancado ? '<button data-act="fxDestrancar">Destrancar edição</button>' : '<button class="pri" data-act="fxTrancar">Finalizar e trancar edição</button>'}
    <button data-act="fxInsta">Abrir Instagram</button><button class="sec" data-act="fxExcluir" style="margin-left:auto">Excluir post</button></div>
    ${p.trancado ? '<p class="peq mut" style="margin-top:8px">Post trancado: texto, arte e montagem ficam só para leitura.</p>' : ''}</section>`;
  return h;
};
/* Montagem: mesma barra, passo 3 */
const _montFx = V.montagem;
V.montagem = () => barra4('montar') + _montFx();

/* cliques (fase de captura: decide antes dos tratadores antigos) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, p = P();
  const para = () => { e.stopImmediatePropagation(); e.preventDefault(); };
  if (a === 'passo') {
    para(); const t = document.getElementById('texto'); if (t && !p.trancado) p.texto = t.value;
    if (b.dataset.v === 'montar') { save(); return ir('montagem'); }
    p.passo = b.dataset.v; save(); return view === 'atelie' ? (render(), document.getElementById('view')?.scrollTo?.(0, 0)) : ir('atelie');
  }
  if (a === 'fxTrancar') { para(); p.trancado = true; save(); return render(); }
  if (a === 'fxDestrancar') { para(); p.trancado = false; save(); return render(); }
  if (a === 'fxInsta') { para(); return abrir('instagram', 'https://www.instagram.com/', 'Instagram'); }
  if (a === 'fxExcluir') {
    para(); if (!confirm('Excluir este post? Isso não pode ser desfeito.')) return;
    S.posts = S.posts.filter(x => x.id !== p.id); S.atual = S.posts[0]?.id; save(); return ir('inicio');
  }
  if (a === 'desagendar' && !confirm('Tirar este post da agenda?')) return para();
  if (p?.trancado && (view === 'atelie' || view === 'montagem') && !/^(passo|fx|cop|abrir|ficha|fechar)/.test(a)) { para(); toast('Post trancado. Destranque em Publicar para editar.'); }
}, true);

/* render: sem subabas em Criar/Início, feed enxuto, trava de leitura */
const _renderFx = render;
render = function (...r) {
  const out = _renderFx.apply(this, r), el = document.getElementById('view'); if (!el) return out;
  if (['atelie', 'montagem', 'inicio', 'agenda'].includes(view)) el.querySelector('.subabas')?.remove();
  if (view === 'feed') {
    el.querySelector('[data-act="perfilReal"]')?.remove();
    el.querySelectorAll('canvas[data-capa]').forEach(c => {
      const q = S.posts.find(x => x.id === c.dataset.capa); if (q?.status === 'publicado' && !c.parentElement.querySelector('.fxpub')) c.insertAdjacentHTML('afterend', '<span class="fxpub">Publicado</span>');
    });
    if (!el.querySelector('.fxbus')) {
      const ult = [...S.posts].filter(x => x.texto).sort((a, b) => (b.data || '').localeCompare(a.data || '') || b.criado - a.criado).slice(0, 9);
      const conta = f => Object.entries(ult.reduce((m, x) => { const k = f(x); if (k) m[k] = (m[k] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const fases = typeof faseDoPost === 'function' ? conta(x => { try { return faseDoPost(x)?.f?.n; } catch { return ''; } }) : [];
      const ser = conta(x => x.serie), falta = S.perfil.series.filter(s => !ult.some(x => x.serie === s));
      el.querySelector('.topo')?.insertAdjacentHTML('afterend', `<section class="pan fxbus"><h3>Bússola do feed <span class="peq mut">últimos ${ult.length} posts</span></h3>
        <p class="peq"><b>Clima visual:</b> ${fases.map(([k, n]) => `${esc(k)} (${n})`).join(' · ') || '—'}</p>
        <p class="peq"><b>Temas recentes:</b> ${ser.map(([k, n]) => `${esc(k)} (${n})`).join(' · ') || '—'}</p>
        <p class="peq"><b>Sugestão:</b> ${falta.length ? `a série “${esc(falta[0])}” não aparece há ${ult.length} posts.` : 'o feed está equilibrado entre as séries.'}</p></section>`);
    }
  }
  const p = S.posts.find(x => x.id === S.atual);
  if (p?.trancado && (view === 'atelie' || view === 'montagem')) el.querySelectorAll('textarea,input,select').forEach(x => x.disabled = true);
  return out;
};
/* atalhos globais saem da barra lateral: Gemini fica no passo Arte, Instagram no Publicar */
document.querySelector('.janelas')?.remove();
