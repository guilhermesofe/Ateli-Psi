/* Ateliê Psi · Escrever mais enxuto
   - "Frases para as lâminas", "Trechos" e "Para a legenda" viram uma só faixa de sugestões
     (com filtro por tipo); cada cartão continua indo para a lâmina ou para a legenda.
   - A linha "O programa leu…" entra na Curadoria do post (uma curadoria só).
   - Sem "Acordes cromáticos" no Escrever: as cores das emoções ficam na Montagem.
   - Sem "Anotações deste post" no Escrever. */
const SUG_TIPOS = { trechos: 'Trecho', leg: 'Para a legenda' };
/* só trechos: entra como Trecho apenas o que está nas transcrições dos livros (ou num livro importado);
   frases soltas saem; textos do programa (mito, fase, conceito) vão para "Para a legenda". */
const _limpaAsp = f => String(f || '').replace(/^\s*["“]|["”]\s*$/g, '');
const ehTrecho = o => o.k === 'livro' || o.k === 'tl' || !!o.tl || (typeof trechoQueContem === 'function' && !!trechoQueContem(_limpaAsp(o.f)));
function soTrechos(D) {
  if (!D || D._soTr) return D;
  const tr = [], leg = [], vis = new Set();
  for (const o of [...(D.trechos || []), ...(D.frases || [])]) {
    if (ehTrecho(o)) { const t = typeof trechoQueContem === 'function' ? trechoQueContem(_limpaAsp(o.f)) : null;
      const x = t ? { ...o, f: _limpaAsp(t.cit), ref: t.f, tl: t } : o, k = normT(_limpaAsp(x.f)).slice(0, 80);
      if (!vis.has(k)) { vis.add(k); tr.push(x); } }
    else if (D.trechos?.includes(o) && o.k !== 'cit') leg.push(o);
  }
  D.trechos = tr; D.frases = []; D.leg = [...(D.leg || []), ...leg]; D._soTr = true; return D;
}
let sugFiltro = '';
function sugUnificadas(D) {
  const L = Object.keys(SUG_TIPOS).map(t => (D[t] || []).map((o, i) => ({ o, i, t }))), out = [];
  for (let k = 0; L.some(a => a[k]); k++) L.forEach(a => a[k] && out.push(a[k]));
  return out;
}
function pintaSugUnica() {
  const box = document.getElementById('edTrilhos'), D = ED_SUG.dados; if (!box || !D) return;
  const leu = box.querySelector('.edbanco');
  if (leu) { const cb = document.querySelector('#view .curbox h3'); document.querySelector('#view .curleu')?.remove();
    if (cb) cb.insertAdjacentHTML('afterend', `<p class="peq curleu" style="color:var(--ouro);margin:0 0 8px">${esc(leu.textContent.replace(/^O programa leu:\s*/, 'Leitura do texto: '))}</p>`); }
  soTrechos(D); const todas = sugUnificadas(D); if (!todas.length) return;
  const dica = [...box.querySelectorAll(':scope > p.peq')].filter(x => !x.classList.contains('edbanco')).map(x => x.outerHTML).join('');
  const n = t => t ? todas.filter(x => x.t === t).length : todas.length;
  const cards = todas.map(({ o, i, t }) => cartaoEd(o, i, t).replace(/<button[^>]*data-dest="lam"[^>]*>[^<]*<\/button>/, '').replace('<div class="edcard">', `<div class="edcard" data-sugtipo="${t}"${sugFiltro && sugFiltro !== t ? ' hidden' : ''}><span class="edtipo">${SUG_TIPOS[t]}</span>`)).join('');
  box.innerHTML = `<div class="edtrilho edunico"><div class="edtt"><b>Sugestões para o texto</b>
      ${Object.keys(SUG_TIPOS).filter(n).length < 2 ? '' : `<span class="seg sugfil">${['', ...Object.keys(SUG_TIPOS)].map(t => n(t) ? `<button class="mini${sugFiltro === t ? ' on' : ''}" data-sugfil="${t}">${t ? SUG_TIPOS[t] + (t === 'trechos' ? 's' : '') : 'Todas'} (${n(t)})</button>` : '').join('')}</span>`}
      <button class="mini sec" data-edrola="1">Ver todos</button></div>
    <div class="edfaixa">${cards}</div></div>${dica}`;
  sugFiltra(box.querySelector('.edunico'));
}
/* mostra só o tipo escolhido; sem "Ver todos", só os 6 primeiros visíveis */
function sugFiltra(tr) {
  if (!tr) return; const f = tr.querySelector('.edfaixa'), todos = f.classList.contains('todos'); let k = 0;
  tr.querySelectorAll('.edcard').forEach(c => { c.hidden = !!sugFiltro && c.dataset.sugtipo !== sugFiltro; c.classList.toggle('alem', !c.hidden && ++k > 6 && !todos); });
  const rola = tr.querySelector('[data-edrola]'); if (rola) { rola.hidden = k <= 6; rola.textContent = todos ? 'Ver menos' : 'Ver todos (' + k + ')'; }
}
const _edPintaUnico = edPinta;
edPinta = async function () { const r = await _edPintaUnico.apply(this, arguments); try { pintaSugUnica(); } catch (e) { console.warn(e); } return r; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sugfil]'); if (!b) return; sugFiltro = b.dataset.sugfil;
  const tr = b.closest('.edtrilho'); tr.querySelectorAll('[data-sugfil]').forEach(x => x.classList.toggle('on', x === b)); sugFiltra(tr);
});
/* depois do "Ver todos" do editorial, recalcula os visíveis */
document.addEventListener('click', e => { const b = e.target.closest('.edunico [data-edrola]'); if (b) setTimeout(() => sugFiltra(b.closest('.edunico')), 0); });
/* tirar do Escrever: acordes cromáticos e anotações */
const _atelieUnico = V.atelie;
V.atelie = () => {
  let h = _atelieUnico(); const p = P(); if (!p || (p.passo && p.passo !== 'escrever')) return h;
  /* sem "Corrigir português" (e sem a contagem repetida: a da legenda já fica embaixo dela) */
  h = h.replace(/<button data-act="corrigir">Corrigir português<\/button>/, '').replace(/<span class="mut peq" id="cont">[^<]*<\/span>/, '<span id="cont" hidden></span>');
  h = h.replace(/<label for="notas">Anotações deste post<\/label>\s*<textarea id="notas"[^>]*>[\s\S]*?<\/textarea>/, '');
  const i = h.indexOf('<div><span class="rot">Acordes cromáticos');
  if (i >= 0) { /* remove o bloco inteiro (divs aninhadas) */
    let d = 0, j = i; const re = /<\/?div\b[^>]*>/g; re.lastIndex = i; let m;
    while ((m = re.exec(h))) { d += m[0][1] === '/' ? -1 : 1; if (!d) { j = re.lastIndex; break; } }
    if (j > i) h = h.slice(0, i) + h.slice(j);
  }
  return h;
};
/* "Lâmina ▾" no Escrever: as caixas das lâminas ficam na Arte, então o texto vai direto para a lâmina escolhida */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-edins][data-dest="lam"][data-lam]'); if (!b || document.querySelector('[data-edtx]')) return;
  e.stopImmediatePropagation(); document.querySelector('.edmenu')?.remove();
  const p = P(); if (!p) return; const [tipo, i] = b.dataset.edins.split(':'), o = ED_SUG.dados?.[tipo]?.[+i]; if (!o) return;
  p.slides ||= []; let k = b.dataset.lam === 'nova' ? p.slides.length : +b.dataset.lam;
  if (k >= p.slides.length) { const base = p.slides[p.slides.length - 1] || { texto: '' }; p.slides.push({ ...JSON.parse(JSON.stringify(base)), tipo: 'Lâmina ' + (p.slides.length + 1), texto: '', cena: '' }); k = p.slides.length - 1; }
  const s = p.slides[k], t = (s.texto || '').trim(); s.texto = t ? t + ' ' + o.f : o.f;
  if (Array.isArray(p.edLams)) { while (p.edLams.length < p.slides.length) p.edLams.push(''); p.edLams[k] = s.texto; }
  if (o.k === 'livro' || o.k === 'cit' || o.k === 'tl') { p.fontesEd = [...new Set([...(p.fontesEd || []), o.ref])]; p.legenda = comRefs(p.legenda || '', p); }
  save(); await render(); toast(`Inserido na Lâmina ${k + 1}${k === 0 ? ' (capa)' : ''}: veja e ajuste no passo Arte`);
}, true);
/* o menu "qual lâmina?" mostra as lâminas de verdade (as da Arte) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-edins][data-dest="lam"]:not([data-lam])'); if (!b || document.querySelector('[data-edtx]')) return;
  e.stopImmediatePropagation(); document.querySelector('.edmenu')?.remove(); const p = P(); if (!p) return;
  const sl = p.formato === 'unico' ? (p.slides || []).slice(0, 1) : (p.slides || []), m = document.createElement('div'); m.className = 'edmenu';
  m.innerHTML = (sl.length ? sl : [{ texto: '' }]).map((s, i) => `<button data-edins="${b.dataset.edins}" data-dest="lam" data-lam="${i}">${p.formato === 'unico' ? 'Texto da imagem' : 'Lâmina ' + (i + 1) + (i === 0 ? ' · capa' : '')}<small>${esc((s.texto || 'vazia').slice(0, 28))}</small></button>`).join('')
    + (p.formato !== 'unico' ? `<button data-edins="${b.dataset.edins}" data-dest="lam" data-lam="nova">+ Nova lâmina</button>` : '');
  const r = b.getBoundingClientRect(); m.style.left = r.left + 'px'; m.style.top = (r.bottom + 4) + 'px'; document.body.appendChild(m);
}, true);
/* miniaturas sem moldura nenhuma, em todas as telas; sem seletor */
if (typeof aplicaMoldura === 'function') aplicaMoldura = im => [...im.classList].forEach(c => c.startsWith("mold-") && im.classList.remove(c));
new MutationObserver(() => { document.getElementById('molsel')?.remove(); document.querySelectorAll('img[class*="mold-"]').forEach(im => aplicaMoldura(im)); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
/* a aba "Escrever" passa a se chamar "Legenda"; o formato (carrossel ou post único) sai dela e vai para a Arte */
[typeof PASSOS4 !== 'undefined' ? PASSOS4 : [], typeof PASSOS !== 'undefined' ? PASSOS : []].forEach(L => L.forEach(x => { if (x[0] === 'escrever') x[1] = 'Legenda'; }));
const _atelieFmt = V.atelie;
V.atelie = () => {
  let h = _atelieFmt(); const p = P(); if (!p) return h;
  const at = p.passo === 'arte' ? 'arte' : p.passo === 'publicar' ? 'publicar' : 'escrever';
  if (at === 'escrever') h = h.replace(/<div class="seg" style="margin-bottom:10px">(?:<button data-act="formato"[^>]*>[^<]*<\/button>)+<\/div>/, '')
    .replace(/<h2>O texto<\/h2>/, '<h2>Legenda</h2>').replace('<b>Comece pela legenda</b>', '<b>Escreva a legenda</b>');
  if (at === 'arte') { const seg = `<div class="fmtarte"><span class="peq mut">Formato</span><div class="seg">${['carrossel', 'unico'].map(f => `<button data-act="formato" data-v="${f}" class="${(p.formato || 'carrossel') === f ? 'on' : ''}">${f === 'unico' ? 'Post único' : 'Carrossel'}</button>`).join('')}</div></div>`;
    h = h.includes('<div class="fxcam">') ? h.replace('<div class="fxcam">', seg + '<div class="fxcam">') : h.replace(/(<div class="passos">[\s\S]*?<\/div>)/, '$1' + seg);
    /* post único: o texto da imagem fica aqui (no carrossel, cada lâmina tem o seu em "Lâminas e enquadramento") */
    if (p.formato === 'unico' && !/data-sl="0" data-f="texto"/.test(h)) { const s0 = (p.slides || [])[0] || {};
      const box = `<section class="pan fmtunico"><h2>Texto da imagem</h2><p class="peq mut">Opcional: deixe vazio para a imagem só com a obra.</p><label style="margin-top:6px">Texto</label><textarea rows="3" data-sl="0" data-f="texto">${esc(s0.texto || '')}</textarea></section>`;
      const i = h.lastIndexOf('<div class="linha" style="justify-content:flex-end'); h = i >= 0 ? h.slice(0, i) + box + h.slice(i) : h + box; } }
  return h;
};
/* trocar o formato não apaga nada: a legenda fica; no post único vale a 1ª lâmina, e as outras voltam se ele voltar ao carrossel */
window.addEventListener('click', e => {
  const b = e.target.closest('[data-act="formato"]'); if (!b) return; const p = P(); if (!p) return; e.stopImmediatePropagation(); e.preventDefault();
  const v = b.dataset.v; if (p.formato === v) return; p.formato = v;
  if (v === 'carrossel' && (p.slides || []).length < 2 && p.texto && typeof gerarSlides === 'function') { const s0 = p.slides?.[0]; const novos = gerarSlides(p); if (s0 && novos[0]) novos[0] = { ...novos[0], ...s0 }; p.slides = novos; }
  if (Array.isArray(p.edLams)) p.edLams = v === 'unico' ? [p.slides?.[0]?.texto || p.edLams[0] || ''] : (p.slides || []).map(s => s.texto || '');
  save(); render();
}, true);

/* Arte: sem "+ Referência". Para pôr outra obra numa lâmina, a lista "Obra desta lâmina" já traz as obras sugeridas; escolher uma a guarda no post */
function lamObrasSug() {
  const p = P(); if (!p || !window.OA_SUG?.length) return;
  document.querySelectorAll('select[data-lamobra]:not([data-sug])').forEach(sel => { sel.dataset.sug = 1;
    const ops = OA_SUG.filter(k => !temRef(p, k)).map(k => { const f = refInfo(k); return f && f.livre !== false ? `<option value="+${k}">${esc(f.t)} — ${esc(f.ar || '')}</option>` : ''; }).join('');
    if (ops) sel.insertAdjacentHTML('beforeend', `<optgroup label="Outras obras sugeridas">${ops}</optgroup>`);
    sel.closest('.fonte-lam')?.querySelectorAll('p.peq.mut').forEach(x => { if (/adicione-a em/.test(x.textContent)) x.remove(); }); });
}
window.addEventListener('change', e => {
  const t = e.target; if (!t.matches?.('select[data-lamobra]') || !t.value.startsWith('+')) return; e.stopImmediatePropagation();
  const p = P(), k = t.value.slice(1), s = p.slides[+t.dataset.lamobra]; addRef(p, k);
  s.obraI = k[0] === 'a' ? k : +k.slice(1); if (!s.fonte) s.fonte = ''; save(); render(); toast('Obra guardada no post e usada nesta lâmina');
}, true);
const _renderLamSug = render;
render = function (...a) { const r = _renderLamSug.apply(this, a); Promise.resolve(r).then(() => setTimeout(lamObrasSug, 60)); return r; };
