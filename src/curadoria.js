/* Ateliê Psi · Curadoria do acervo em lotes (tools/acervo_lotes.py)
   Cada obra pode trazer: desc (descrição própria), critica, jung (leitura junguiana, interpretativa),
   resumo_wiki / resumo_wiki_en (resumo da Wikipédia), refs (fontes) e conf (crítica conferida).
   1. Esses textos entram na leitura simbólica da obra (a escolha de obras fica mais precisa).
   2. A ficha da obra mostra a curadoria, com as fontes. */
const AMPX = {};
(function espera() {
  if (typeof ampEstado === 'undefined' || ampEstado === 'carregando') return setTimeout(espera, 300);
  if (typeof _obW !== 'undefined') _obW.clear();
  AMP.forEach(o => { if (o.desc || o.critica || o.jung) o._bn = null, o.busca += ' ' + norm([o.desc, o.critica, o.jung].filter(Boolean).join(' ')); if (o.q && (o.critica || o.jung || o.desc || o.resumo_wiki || o.resumo_wiki_en)) AMPX[o.q] = o; });
  criticas().then(C => {
    for (const [q, o] of Object.entries(AMPX)) {
      const extra = normT([o.desc, o.critica, o.jung, o.resumo_wiki, o.resumo_wiki_en].filter(Boolean).join(' '));
      if (!C[q]) C[q] = { _amp: 1 };
      CRIT_N[q] = ' ' + normT([C[q].c, C[q].i, C[q].r].filter(Boolean).join(' ')) + ' ' + extra + ' ';
    }
  });
})();

/* a ficha da Wikipédia não deve aparecer vazia para as obras que só têm curadoria */
const _enrCur = enriquecerFicha;
enriquecerFicha = async function (q, ...a) {
  const C = CRIT?.[q]; if (C?._amp) delete CRIT[q];
  try { return await _enrCur(q, ...a); } finally { if (C?._amp) CRIT[q] = C; }
};

const dominio = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'link'; } };
const _ampCur = abrirAmp;
abrirAmp = function (i) {
  _ampCur(i); const o = AMP[i]; if (!o || !(o.desc || o.critica || o.jung || o.resumo_wiki || o.resumo_wiki_en)) return;
  const box = $('#ficha .ftxt'); if (!box || box.querySelector('.curad')) return;
  const refs = (o.refs || []).map(u => `<a href="#" data-act="abreLink" data-u="${esc(u)}">${esc(dominio(u))}</a>`).join(' · ');
  const wiki = !o.critica && (!CRIT?.[o.q] || CRIT[o.q]._amp) && (o.resumo_wiki || o.resumo_wiki_en);
  box.insertAdjacentHTML('beforeend', `<div class="critica curad">
    ${o.desc ? `<h3>A cena</h3><p>${esc(o.desc)}</p>` : ''}
    ${o.critica ? `<h3>O que a crítica diz</h3><p>${esc(o.critica)}</p>` : ''}
    ${o.jung ? `<h3>Leitura junguiana</h3><p>${esc(o.jung)}</p>` : ''}
    ${wiki ? `<h3>Sobre a obra${o.resumo_wiki ? '' : ' (Wikipédia em inglês)'}</h3><p>${esc(wiki)}</p>` : ''}
    ${refs ? `<p class="peq mut">Fontes: ${refs}${o.conf === false ? ' · <i>ainda não conferido</i>' : ''}</p>` : ''}
    ${wiki && o.fonte_wiki ? `<p class="peq mut">Fonte: <a href="#" data-act="abreLink" data-u="${esc(o.fonte_wiki)}">Wikipédia</a>, texto sob licença CC BY-SA 4.0.</p>` : ''}</div>`);
};
