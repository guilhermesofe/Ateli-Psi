/* Ateliê Psi · Taxonomia arquetípica (Cartilha: 10 eixos, 45 micro-ramificações, 5 sizígias)
   1) cada obra classificada nos Lotes recebe eixo, ramo e "âncora" (o que se vê nela);
   2) o texto do post é lido contra os 45 ramos: os mais próximos puxam as obras daquele ramo;
   3) Coniunctio Oppositorum: o eixo polar do eixo principal oferece a obra de contraponto
      (tensão e síntese entre lâminas do carrossel). */
let TAX = null, RAMO = {}, EIXO = {}, TAXQ = {}, TAXO = {};
const ROMANO = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const TAX_PARE = new Set('entre sobre como contra diante mesmo outra outro pelo pela pelos pelas desde ainda quando onde entao sendo sem seus suas'.split(' '));
const raizT = w => w.slice(0, Math.min(6, w.length - 1));
fetch('taxonomia.json').then(r => r.json()).then(d => {
  TAX = d;
  for (const e of d.eixos) { EIXO[e.n] = e; for (const r of e.ramos) { r.e = e.n; r.w = [...new Set(normT(r.nome + ' ' + r.d).split(/\s+/).filter(w => w.length >= 5 && !TAX_PARE.has(w)).map(raizT))]; RAMO[r.id] = r; } }
  TAXQ = d.obras || {};
  const liga = () => { if (typeof AMP === 'undefined' || !AMP.length) return setTimeout(liga, 400);
    AMP.forEach((o, i) => { const t = TAXQ[o.q] || TAXQ['amp:' + o.artista + ':' + o.t]; if (t) { o.ramos = t.map(x => x[0]); o.ancora = t.map(x => x[1]).join(' '); } });
    /* obras curadas herdam pela correspondência com o acervo (mesmo artista e título) */
    OBRAS.forEach((o, i) => { const a = AMP.find(x => x.ramos && x.artista === o[1] && (normT(x.t) === normT(o[0]) || normT(x.en || '') === normT(o[5] || '').replace(/ [a-z]+$/, ''))); if (a) TAXO[i] = a; });
    if (['atelie', 'acervo'].includes(view)) render(); };
  liga();
}).catch(() => {});
const taxDe = chave => !TAX ? null : chave[0] === 'a' ? AMP[+chave.slice(1)] : chave[0] === 'o' ? TAXO[+chave.slice(1)] : null;
const nomeRamo = id => { const r = RAMO[id]; return r ? `${ROMANO[r.e]}.${id.split('.')[1]} ${r.nome.split(/[:(]/)[0].trim()}` : id; };
const parDe = e => { const s = TAX?.siz.find(x => x[0] === e || x[1] === e); return s ? [s[0] === e ? s[1] : s[0], s[2]] : null; };

/* o texto e os temas do post contra os 45 ramos */
function ramosDoTexto(p, n = 3) {
  if (!TAX) return [];
  if (p.ramoSel) return [{ r: RAMO[p.ramoSel], s: 99 }].filter(x => x.r);
  const pals = palavrasDoTexto(textoDoPost(p)).filter(w => w.length >= 5).map(raizT);
  const tm = (p.temas || []).slice(0, 3).flatMap((k, j) => palavrasDoTexto(TEMAS[k]?.n || '').filter(w => w.length >= 5).map(w => [raizT(w), 1 - j * .25]));
  return Object.values(RAMO).map(r => { let s = 0;
    for (const w of pals) if (r.w.includes(w)) s += 1;
    for (const [w, k] of tm) if (r.w.includes(w)) s += .8 * k;
    return { r, s }; }).filter(x => x.s >= 1).sort((a, b) => b.s - a.s).slice(0, n);
}
const _leituraTax = leituraTexto;
leituraTexto = function (p) { const L = _leituraTax(p); L.ramos = ramosDoTexto(p); return L; };

/* a obra sobe quando é do ramo do texto; a âncora (o que se vê) entra na leitura dos símbolos */
const _ligaTax = ligaObra;
ligaObra = function (chave, nome, retrata, pal, L, crit = '') {
  const t = taxDe(chave), l = _ligaTax(chave, nome, t?.ancora ? retrata + ' ' + t.ancora : retrata, pal, L, crit);
  if (t?.ramos && L.ramos?.length) {
    const m = L.ramos.find(x => t.ramos.includes(x.r.id));
    if (m) { l.s += 3 + Math.min(3, m.s * .5); l.ramo = m.r.id; }
    else { const e = L.ramos[0].r.e; if (t.ramos.some(id => RAMO[id]?.e === e)) { l.s += 1.5; l.ramo = t.ramos.find(id => RAMO[id]?.e === e); } }
  }
  return l;
};
const _porQueTax = porQueObra;
porQueObra = function (l) { const q = _porQueTax(l); return l.ramo ? `eixo ${nomeRamo(l.ramo)}` + (q ? ' · ' + q : '') : q; };

/* obras de um eixo que melhor conversam com o texto */
function obrasDoEixo(p, e, n = 3, fora = []) {
  if (typeof AMP === 'undefined') return [];
  const L = leituraTexto({ ...p, ramoSel: undefined });
  return AMP.map((o, i) => (o.livre && o.ramos?.some(id => RAMO[id]?.e === e) && !fora.includes(i)) ? { i, l: ligaObra('a' + i, o.t + ' ' + (o.en || ''), [o.r, o.g].join(' '), o.pal, L, typeof critTxt === 'function' ? critTxt(o.q) : '') } : null)
    .filter(Boolean).sort((a, b) => b.l.s - a.l.s).slice(0, n);
}
const cartaoAmp = ({ i, l }, extra = '') => { const o = AMP[i]; return `<div class="obra">${typeof miniObra === "function" ? miniObra(o.t, o) : ""}<b>${esc(o.t)}</b><span class="peq mut">${esc(o.artista)}${o.a ? ', ' + esc(o.a) : ''}</span>${o.ancora ? `<span class="peq mut" style="font-style:italic">${esc(o.ancora.slice(0, 150))}${o.ancora.length > 150 ? '…' : ''}</span>` : ''}<span class="peq" style="color:var(--ouro)">${esc(extra || porQueObra(l))}</span><div class="linha"><button class="mini" data-act="ampInsp" data-i="${i}">Usar esta obra</button><button class="mini sec" data-act="refAddAmp" data-i="${i}">+ Referência</button><button class="mini sec" data-act="ampVer" data-i="${i}">Ver detalhes</button></div></div>`; };

/* Ateliê: eixo arquetípico do texto + contraponto (Coniunctio Oppositorum) */
const _atelieTax = V.atelie;
V.atelie = () => {
  let h = _atelieTax(); const p = P(); if (!p?.texto || !TAX) return h;
  const rs = ramosDoTexto(p); const todos = Object.values(RAMO);
  const sel = `<select id="taxRamo" style="width:auto;max-width:100%"><option value="">${p.ramoSel ? 'Voltar ao automático' : 'Escolher outro ramo…'}</option>${TAX.eixos.map(e => `<optgroup label="${ROMANO[e.n]} · ${esc(e.nome)}">${e.ramos.map(r => `<option value="${r.id}" ${p.ramoSel === r.id ? 'selected' : ''}>${esc(r.id + ' ' + r.nome)}</option>`).join('')}</optgroup>`).join('')}</select>`;
  let corpo;
  if (!rs.length) corpo = `<p class="peq mut">O texto ainda não aponta um ramo claro. Escolha um, se quiser: ${sel}</p>`;
  else {
    const r = rs[0].r, e = EIXO[r.e], par = parDe(r.e);
    const doRamo = obrasDoEixo(p, r.e, 3), contra = par ? obrasDoEixo(p, par[0], 2, doRamo.map(x => x.i)) : [];
    corpo = `<p style="margin:0 0 4px"><b>Eixo ${ROMANO[e.n]} · ${esc(e.nome)}</b></p>
      <p class="peq" style="margin:0 0 6px;color:var(--ouro)">Ramo ${esc(r.id)} · ${esc(r.nome)}</p>
      <p class="peq mut" style="margin:0 0 8px">${esc(r.d)}</p>
      ${rs.length > 1 ? `<p class="peq mut" style="margin:0 0 8px">Também ecoa: ${rs.slice(1).map(x => esc(x.r.id + ' ' + x.r.nome.split(/[:(]/)[0].trim())).join(' · ')}</p>` : ''}
      <div class="linha" style="margin-bottom:10px">${sel}</div>
      ${doRamo.length ? `<div class="obras">${doRamo.map(x => cartaoAmp(x)).join('')}</div>` : ''}
      ${par && contra.length ? `<h3 style="margin:16px 0 4px">Coniunctio Oppositorum: o polo oposto</h3><p class="peq mut" style="margin:0 0 8px">Eixo ${ROMANO[par[0]]} · ${esc(EIXO[par[0]].nome)}. ${esc(par[1])} Use numa lâmina de virada para criar tensão e síntese.</p><div class="obras">${contra.map(x => cartaoAmp(x, 'contraponto: eixo ' + ROMANO[par[0]])).join('')}</div>` : ''}`;
  }
  const sec = `<section class="pan"><h3 style="margin-bottom:8px">Eixo arquetípico do texto</h3>${corpo}</section>`;
  const ancora = '<section class="pan"><div class="passo"><i>4.</i>';
  return h.includes(ancora) ? h.replace(ancora, sec + ancora) : h + sec;
};
document.addEventListener('change', e => { if (e.target.id !== 'taxRamo') return; const p = P(); if (!p) return; if (e.target.value) p.ramoSel = e.target.value; else delete p.ramoSel; save(); render(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-act="refAddAmp"]'); if (!b) return; const p = P(); if (!p || typeof addRef !== 'function') return; addRef(p, 'a' + b.dataset.i); save(); render(); });

/* Ficha da obra: eixo, ramo e âncora */
const _abrirAmpTax = abrirAmp;
abrirAmp = function (i) {
  const r = _abrirAmpTax.apply(this, arguments), o = AMP[i];
  if (o?.ramos && TAX) { const dl = document.querySelector('.ftxt dl'); if (dl) {
    const t = TAXQ[o.q] || [];
    dl.insertAdjacentHTML('afterbegin', `<dt>Eixo arquetípico</dt><dd>${t.map(([id, an]) => `<b>${ROMANO[RAMO[id]?.e] || ''}.${esc(id.split('.')[1] || '')} ${esc(RAMO[id]?.nome || id)}</b><br><i class="peq">${esc(an)}</i>`).join('<br><br>')}${(() => { const pr = parDe(RAMO[t[0]?.[0]]?.e); return pr ? `<br><span class="peq mut">Polo oposto: eixo ${ROMANO[pr[0]]} · ${esc(EIXO[pr[0]].nome)}</span>` : ''; })()}</dd>`); } }
  return r;
};
