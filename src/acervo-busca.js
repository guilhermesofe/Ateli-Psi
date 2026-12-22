/* Acervo: busca em primeiro plano, filtros como etiquetas pequenas.
   Antes: uma caixa de texto e três listas do mesmo tamanho e aparência, que pareciam campos a preencher.
   Agora: uma só caixa de busca (com ×), e abaixo "Filtrar:" com Artista, Emoção e Tema em etiquetas
   que se acendem quando escolhidas e trazem × para tirar. A linha de contagem fica curta. */
const _vistaAmpFil = vistaAmp;
vistaAmp = function () {
  let h = _vistaAmpFil();
  const m = h.match(/<div class="filtros">([\s\S]*?<\/select>)<\/div>/);
  if (!m) return h;
  const sel = id => (m[1].match(new RegExp(`<select id="${id}">[\\s\\S]*?</select>`)) || [''])[0];
  const etiqueta = (id, nome, val, mostra) => {
    let s = sel(id); if (!s) return '';
    s = s.replace(/<option value="">[^<]*<\/option>/, `<option value="">${nome}</option>`)
         .replace(`<select id="${id}">`, `<select id="${id}" class="acsel" aria-label="${nome}">`);
    return `<span class="acfil${val ? ' on' : ''}"><span class="acrot">${val ? `${nome}: <b>${esc(mostra)}</b>` : nome}<span class="acseta" aria-hidden="true">▾</span></span>${s}${val ? `<button class="acx" data-aclimpa="${id}" title="Tirar o filtro ${nome.toLowerCase()}: ${esc(mostra)}" aria-label="Tirar o filtro ${nome.toLowerCase()}">×</button>` : ''}</span>`;
  };
  const artNome = ampArt === '__mand' ? 'Mandalas' : ampArt, temaNome = ampTema ? TEMAS[ampTema]?.n || '' : '';
  const algum = ampArt || ampTema || ampEmo || ampMov;
  const novo = `<div class="acbusca">
    <label class="acq"><span class="aclupa" aria-hidden="true">⌕</span><input id="ampq" type="search" autocomplete="off" aria-label="Buscar no acervo" placeholder="Buscar no acervo: uma palavra basta (mãe, mar, espelho, Prado…)" value="${esc(ampQ)}">${ampQ ? '<button class="acx" data-aclimpa="ampq" title="Apagar a busca" aria-label="Apagar a busca">×</button>' : ''}</label>
    <div class="acfiltros"><span class="peq mut">Filtrar, se quiser:</span>${etiqueta('ampart', 'Artista', ampArt, artNome)}${etiqueta('ampemo', 'Emoção', ampEmo, ampEmo)}${etiqueta('amptema', 'Tema', ampTema, temaNome)}${etiqueta('ampmov', 'Movimento', ampMov, ampMov)}${algum ? '<button class="aclimpa" data-aclimpa="tudo">Limpar filtros</button>' : ''}</div></div>`;
  h = h.replace(m[0], novo);
  /* contagem curta; a explicação da ordem fica no título (passar o mouse) */
  h = h.replace(/<p class="mut peq" style="margin-bottom:10px">([^<]*)<\/p>/, (x, t) => {
    const n = (t.match(/^[\d.]+ obras/) || [''])[0];
    const ent = (t.match(/a busca também entende: ([^·]*)/) || [])[1];
    const ordem = /mais cruza/.test(t) ? ' title="Em ordem: do que mais cruza com a busca para o que menos cruza; no fim, o que só casou com a palavra."' : '';
    const I = window._ampInfo, nn = (n.match(/[\d.]+/) || ['0'])[0];
    if (nn === '0') {
      const tira = [ampArt && ['ampart', 'artista'], ampEmo && ['ampemo', 'emoção'], ampTema && ['amptema', 'tema'], ampMov && ['ampmov', 'movimento']].filter(Boolean);
      return `<div class="acvazio"><b>Nenhuma obra${ampQ ? ` para “${esc(ampQ)}”` : ''}${tira.length ? ' com esses filtros' : ''}.</b> ${tira.length ? `Tente sem o filtro: ${tira.map(([id, nm]) => `<button class="mini sec" data-aclimpa="${id}">tirar ${nm}</button>`).join(' ')}` : 'Tente outra palavra, ou uma parecida (no singular costuma achar mais).'}</div>`;
    }
    if (I && I.q === ampQ) {
      const fmt = k => k.toLocaleString('pt-BR');
      return `<p class="mut peq accont"${ordem}><b>${fmt(I.lit)} ${I.lit === 1 ? 'obra' : 'obras'} com “${esc(ampQ)}”</b>${I.emo ? ` · mais ${fmt(I.emo)} com o sentimento ${esc(I.emoN.slice(0, 2).join(' ou '))}` : ''}${I.tema ? ` · depois, mais ${fmt(I.tema)} pelo tema ${I.temas.map(k => esc(TEMAS[k]?.n || k)).join(', ')}` : ''}</p>`;
    }
    return `<p class="mut peq accont"${ordem}><b>${n}</b>${ampQ ? ` para “${esc(ampQ)}”` : ''}${ent ? ` · também: ${ent.trim()}` : ''}${ordem ? ' · as que mais cruzam primeiro' : ''}</p>`;
  });
  return h;
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-aclimpa]'); if (!b) return;
  e.preventDefault();
  const k = b.dataset.aclimpa;
  if (k === 'ampq') ampQ = '';
  if (k === 'ampart' || k === 'tudo') ampArt = '';
  if (k === 'ampemo' || k === 'tudo') ampEmo = '';
  if (k === 'amptema' || k === 'tudo') ampTema = '';
  if (k === 'ampmov' || k === 'tudo') ampMov = '';
  ampPag = 1;
  render().then(() => { if (k === 'ampq') $('#ampq')?.focus(); });
});
/* Esc na caixa de busca apaga o que foi escrito */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.target.id !== 'ampq' || !ampQ) return;
  e.preventDefault(); e.stopPropagation(); ampQ = ''; ampPag = 1; render().then(() => $('#ampq')?.focus());
}, true);
