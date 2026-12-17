/* Ateliê Psi · legenda com partes coloridas (Arthur, 17/12)
   Cada parte da legenda (seu texto, trecho citado, convite, arte, assinatura, referências, hashtags) ganha um fundo
   levíssimo de cor, desenhado numa camada atrás da caixa de texto, que continua editável normalmente.
   Embaixo, um botão por parte: "✕" tira só aquela parte; "+" devolve a parte, gerada com os dados atuais, no lugar certo.
   As partes são reconhecidas pelos parágrafos (linhas em branco entre eles). Substitui o antigo "Refazer automática". */
const LEG_TIPOS = [
  ['texto', 'Seu texto', 'transparent'],
  ['trecho', 'Trecho', 'rgba(201,164,92,.20)'],
  ['convite', 'Convite', 'rgba(110,170,110,.18)'],
  ['arte', 'Arte', 'rgba(90,140,200,.16)'],
  ['assin', 'Assinatura', 'rgba(150,115,200,.16)'],
  ['refs', 'Referências', 'rgba(90,140,200,.16)'],
  ['tags', 'Hashtags', 'rgba(200,115,115,.15)']];
const _legOrdem = Object.fromEntries(LEG_TIPOS.map((t, i) => [t[0], i]));
const _legNorm = s => String(s || '').replace(/\s+/g, ' ').trim();
function legTipo(par, p) {
  const t = par.trim(), n = _legNorm(t);
  if (/^#/.test(t)) return 'tags';
  if (/^Referências:/.test(t)) return 'refs';
  if (/^—\s/.test(t)) return 'assin';
  if (/^Arte:/.test(t)) return 'arte';
  const ctas = [S?.perfil?.cta, ...(window.CTAS || [])].filter(Boolean).map(_legNorm);
  if (ctas.includes(n)) return 'convite';
  if (/^[“"«]/.test(t) || (p?.citacao?.texto && n.includes(_legNorm(p.citacao.texto).slice(0, 60)))) return 'trecho';
  return 'texto';
}
/* parágrafos com a posição de cada um no texto */
function legPartes(v, p) {
  const out = [], rx = /\n[ \t]*\n+/g; let a = 0, m;
  const add = (ini, fim) => { const s = v.slice(ini, fim); if (s.trim()) out.push({ ini, fim, s, tipo: legTipo(s, p) }); };
  while ((m = rx.exec(v))) { add(a, m.index); a = m.index + m[0].length; }
  add(a, v.length);
  return out;
}
const _legEsc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function legPinta(ta) {
  const bg = ta.parentElement?.querySelector('.legbg'); if (!bg) return;
  const v = ta.value, p = P(), ps = legPartes(v, p); let h = '', pos = 0;
  for (const x of ps) {
    h += _legEsc(v.slice(pos, x.ini));
    const cor = LEG_TIPOS[_legOrdem[x.tipo]][2];
    h += cor === 'transparent' ? _legEsc(x.s) : `<mark style="background:${cor}">${_legEsc(x.s)}</mark>`;
    pos = x.fim;
  }
  bg.innerHTML = h + _legEsc(v.slice(pos)) + '\n';
  bg.style.width = ta.offsetWidth + 'px'; bg.style.height = ta.offsetHeight + 'px'; bg.scrollTop = ta.scrollTop;
  legBotoes(ta, ps);
}
function legBotoes(ta, ps) {
  const box = ta.parentElement?.parentElement?.querySelector('.legpartes'); if (!box) return;
  const tem = new Set(ps.map(x => x.tipo));
  const ia = P()?.caminho === 'gemini', bt = (k, nome, cor, i) => `<button class="mini sec" data-legparte="tira" data-k="${k}"${i != null ? ` data-i="${i}"` : ''} title="Tirar da legenda"><span class="legpt" style="background:${cor}"></span>${nome} ✕</button>`;
  /* vários trechos: um botão para cada ("Trecho 1", "Trecho 2"), para tirar só aquele */
  const h = LEG_TIPOS.filter(([k]) => k !== 'texto' && (k !== 'arte' || ia || tem.has(k))).map(([k, nome, cor]) => {
    const meus = ps.map((x, i) => [x, i]).filter(([x]) => x.tipo === k);
    if (!meus.length) return `<button class="mini sec legfora" data-legparte="poe" data-k="${k}" title="Pôr ${nome.toLowerCase()} de volta">+ ${nome}</button>`;
    if (k === 'trecho' && meus.length > 1) return meus.map(([x, i], n) => bt(k, `${nome} ${n + 1}`, cor, i).replace('title="Tirar da legenda"', `title="${_legEsc(x.s.trim().slice(0, 90))}…"`)).join('');
    return bt(k, nome, cor);
  }).join('');
  if (box.innerHTML !== h) box.innerHTML = h;
}
function legMonta() {
  const ta = document.getElementById('edLeg'); if (!ta || ta.dataset.legcor) return;
  ta.dataset.legcor = '1';
  if (ta.nextElementSibling?.classList?.contains('legcont')) ta.nextElementSibling.remove();
  const w = document.createElement('div'); w.className = 'legwrap'; ta.before(w);
  const bg = document.createElement('div'); bg.className = 'legbg'; bg.setAttribute('aria-hidden', 'true');
  w.append(bg, ta);
  const cs = getComputedStyle(ta);
  ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
    'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderRadius', 'textIndent', 'wordSpacing', 'tabSize']
    .forEach(k => { bg.style[k] = cs[k]; });
  w.style.background = cs.backgroundColor; ta.style.background = 'transparent';
  const box = document.createElement('div'); box.className = 'linha legpartes'; w.after(box);
  ta.addEventListener('scroll', () => { bg.scrollTop = ta.scrollTop; });
  new ResizeObserver(() => legPinta(ta)).observe(ta);
  legPinta(ta);
}
document.addEventListener('input', e => { if (e.target.id === 'edLeg') legPinta(e.target); });
new MutationObserver(() => legMonta()).observe(document.body, { childList: true, subtree: true });

/* tirar ou pôr uma parte */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-legparte]'); if (!b) return;
  const ta = document.getElementById('edLeg'), p = P(); if (!ta || !p) return;
  const k = b.dataset.k, v = ta.value, ps = legPartes(v, p);
  let novo;
  if (b.dataset.legparte === 'tira') {
    const so = b.dataset.i != null ? +b.dataset.i : null;
    novo = ps.filter((x, i) => so != null ? i !== so : x.tipo !== k).map(x => x.s.trim()).join('\n\n');
  } else {
    let gerada = '';
    try { gerada = legPartes(gerarLegenda(p), p).filter(x => x.tipo === k).map(x => x.s.trim()).join('\n\n'); } catch (err) { }
    if (!gerada && k === 'trecho' && p.citacao?.texto) gerada = `“${p.citacao.texto}”` + (p.citacao.ref ? `\n(${p.citacao.ref})` : '');
    if (!gerada) return toast('Não há o que pôr nesta parte com os dados atuais do post.');
    const l = ps.map(x => ({ tipo: x.tipo, s: x.s.trim() })), o = _legOrdem[k];
    const i = l.findIndex(x => _legOrdem[x.tipo] > o && x.tipo !== 'texto');
    l.splice(i < 0 ? l.length : i, 0, { tipo: k, s: gerada });
    novo = l.map(x => x.s).join('\n\n');
  }
  ta.value = novo; ta.dispatchEvent(new Event('input', { bubbles: true }));
});
