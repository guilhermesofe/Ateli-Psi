/* Ateliê Psi · escolher o que levar de um trecho (Arthur, 30/12: "seria bom eu selecionar, do trecho pesquisado, o que quero levar para a legenda ou para a lâmina").
   Todo "Usar este trecho" abre a mesma janela: um clique marca a frase, arrastar marca só as palavras; sem marcar nada, vai o trecho inteiro.
   O texto sai literal do livro: o que foi pulado vira [...], e a fonte acompanha. Arrastar o mouse direto no cartão da pesquisa abre a barrinha com os mesmos destinos. */
let ET = null;
const ET_CORTE = '[...]';
const _etLimpa = s => (typeof _limpaAsp === 'function' ? _limpaAsp(String(s)) : String(s).replace(/^\s*["“]|["”]\s*$/g, '')).trim();
/* palavras do trecho, cada uma com a frase a que pertence; abreviação e [...] não terminam frase */
function etPalavras(txt) {
  const out = []; let f = 0;
  const ABR = /^[(\["“]*(p|pp|cf|ed|vol|cap|caps|séc|sécs|sr|sra|dr|dra|s|sto|sta|n|v|fig|op|cit|ibid|etc|ex|i|e|g|a|d|c|obs|trad|org|rev|prof|sts?)\.[)\]]?$/i;
  String(txt).split(/\n+/).forEach((par, ip) => { const ws = par.trim().split(/\s+/).filter(Boolean); if (!ws.length) return; if (out.length) { f++; out[out.length - 1].par = true; }
    ws.forEach((w, i) => { out.push({ w, f }); const prox = ws[i + 1];
      if (prox && /[.!?…]["”»’)\]]*\d*$/.test(w) && !/^[\[(](\.\.\.|…)[\])]$/.test(w) && !ABR.test(w) && !/^[(\["“]*\p{Lu}\.$/u.test(w) && /^[\["“«(—–\-¿¡]*[\p{Lu}\d]|^[\[(](\.\.\.|…)/u.test(prox)) f++; }); });
  /* número de item ("2.") fica com a frase seguinte; fonte solta entre parênteses ("(Wieger).") fica com a anterior */
  for (let i = 0; i < out.length; i++) { const x = out[i], ant = out[i - 1], prox = out[i + 1]; if (ant?.f === x.f || prox?.f === x.f) continue;
    if (/^\(?\d+[.)]+$/.test(x.w) && !/\)\.$/.test(x.w) && prox && !x.par) x.f = prox.f; else if (/\)["”.]*$/.test(x.w) && ant && !ant.par) x.f = ant.f; }
  return out;
}
const etCorte = w => /^[\[(](\.\.\.|…)[\])]$/.test(w);
/* texto literal do que foi marcado (nada marcado = tudo) */
function etTexto(P1, M) {
  const n = P1.length; if (!M.some(Boolean)) return P1.map((x, i) => x.w + (i < n - 1 ? (x.par ? '\n' : ' ') : '')).join('');
  const blocos = []; for (let i = 0; i < n; i++) { if (!M[i]) continue; let j = i; while (j + 1 < n && M[j + 1]) j++; blocos.push([i, j]); i = j; }
  const out = [];
  blocos.forEach(([a, b], k) => {
    while (a < b && etCorte(P1[a].w)) a++; while (b > a && etCorte(P1[b].w)) b--; if (a === b && etCorte(P1[a].w)) return;
    const iniF = a === 0 || P1[a - 1].f !== P1[a].f || etCorte(P1[a - 1].w), fimF = b === n - 1 || P1[b + 1].f !== P1[b].f;
    if (out.length ? out[out.length - 1] !== ET_CORTE : !iniF) out.push(ET_CORTE);
    for (let i = a; i <= b; i++) out.push(P1[i].w + (P1[i].par && i < b ? '\n' : ''));
    if (!fimF) out.push(ET_CORTE); });
  return out.join(' ').replace(/\n /g, '\n');
}
/* leva o texto escolhido ao destino; devolve false se não havia o que fazer */
async function etLeva(texto, ref, dest, lam, troca) {
  const p = P();
  if (dest === 'novo') { const n = criaPostFrase(texto, ref); S.atual = n.id; save(); etFecha(); ir('atelie'); return toast('Post novo criado com este trecho, com a fonte na legenda'); }
  if (!p) return toast('Crie um post primeiro'); if (p.trancado) return typeof avisaTrava === 'function' ? avisaTrava() : 0;
  if (dest === 'leg') {
    if (etJaTem(p, texto)) { etFecha(); return toast('Essa parte já está na legenda deste post'); }
    etPoe(p, texto, ref, 'leg'); save(); etFecha(); await render(); return toast('Na legenda, com a fonte nas Referências');
  }
  const k = etPoe(p, texto, ref, 'lam', lam, troca); save(); etFecha(); await render();
  toast((p.editadas || []).includes(String(k)) ? `Texto guardado na Lâmina ${k + 1}, mas ela foi editada à mão: ajuste em Montar › Editar a lâmina` : p.formato === 'unico' ? 'No texto da imagem' : `Na Lâmina ${k + 1}${k === 0 ? ' (capa)' : ''}. Veja em Montar`);
}
const etJaTem = (p, texto) => { const pl = s => normT(s).replace(/\s+/g, ' ').trim(); return pl(p.legenda || '').includes(pl(texto)); };
/* a mudança em si, sem gravar nada: serve para levar de verdade e para a prévia (numa cópia do post) */
function etPoe(p, texto, ref, dest, lam, troca) {
  if (dest === 'leg') return poeCitacao(p, texto, ref);
  p.slides ||= []; let k = lam === 'nova' ? p.slides.length : +lam;
  if (k >= p.slides.length) { const base = p.slides[p.slides.length - 1] || { texto: '', layout: { pos: 'centro', cor: 'claro', tam: 64, veu: true } }; p.slides.push({ ...JSON.parse(JSON.stringify(base)), tipo: 'Lâmina ' + (p.slides.length + 1), texto: '', cena: '', autor: '' }); k = p.slides.length - 1; }
  const s = p.slides[k], t = (s.texto || '').trim(); s.texto = t && !troca ? t + ' ' + texto : texto;
  const autor = String(ref || '').split(/\s+—\s+|,\s*/)[0].trim(); if (autor && (troca || !t || !s.autor)) s.autor = autor;
  if (Array.isArray(p.edLams)) { while (p.edLams.length < p.slides.length) p.edLams.push(''); p.edLams[k] = s.texto; }
  if (ref) { p.fontesEd = [...new Set([...(p.fontesEd || []), ref])]; p.legenda = comRefs(p.legenda || '', p); }
  return k;
}
const etNome = p => { const t = (p?.slides?.[0]?.texto || p?.texto || '').replace(/\s+/g, ' ').trim(); return t ? '“' + t.slice(0, 46) + (t.length > 46 ? '…' : '') + '”' : 'post sem título'; };
const etLams = (p, troca) => { const sl = p.formato === 'unico' ? (p.slides || []).slice(0, 1) : (p.slides || []);
  return `<div class="seg etmodo"><button class="mini ${troca ? '' : 'on'}" data-et="junta">Juntar ao texto</button><button class="mini ${troca ? 'on' : ''}" data-et="troca">Trocar o texto</button></div>`
    + sl.map((s, i) => `<button data-et="lam" data-lam="${i}">${p.formato === 'unico' ? 'Texto da imagem' : 'Lâmina ' + (i + 1) + (i === 0 ? ' · capa' : '')}<small>${esc((s.texto || 'vazia').slice(0, 34))}</small></button>`).join('')
    + (p.formato !== 'unico' || !sl.length ? '<button data-et="lam" data-lam="nova">+ Nova lâmina</button>' : ''); };
function etFecha() { document.querySelector('.etmodal')?.remove(); document.querySelector('.etbarra')?.remove(); document.querySelector('.etmenu')?.remove(); ET = null; }
function etAbre(texto, ref, pref, marca) {
  etFecha(); texto = _etLimpa(texto); const W = etPalavras(texto); ET = { W, M: W.map(() => false), ref: ref || '', pref, troca: false };
  const p = P(), tr = !!p?.trancado, m = document.createElement('div'); m.className = 'etmodal'; const so = tr || !p ? 'disabled title="Este post está trancado: destranque em Publicar › Finalizar"' : '';
  const frase = i => W.slice(i).findIndex(x => x.f !== W[i].f); let h = '';
  for (let i = 0; i < W.length;) { const c = frase(i), j = c < 0 ? W.length : i + c; h += `<span class="etf">${W.slice(i, j).map((x, k) => `<span class="etw" data-w="${i + k}">${esc(x.w)}${i + k < j - 1 ? ' ' : ''}</span>`).join('')}</span>${W[j - 1].par ? '<br>' : ' '}`; i = j; }
  m.innerHTML = `<div class="etcaixa" role="dialog" aria-label="Escolher o que levar do trecho"><div class="lmtopo"><b>Escolha o que levar</b><button class="mini sec" data-et="fecha" title="Fechar (Esc)">✕</button></div>
    <p class="peq mut etdica">Clique numa frase para marcar. Para pegar só algumas palavras, arraste sobre elas.</p>
    <div class="ettexto">${h}</div><p class="peq mut etref">${esc(ET.ref)}</p>
    <div class="linha etconta"><span class="peq" id="etN"></span><button class="mini sec" data-et="limpa">Limpar marcas</button></div>
    <div class="linha etpe"><button data-et="leg" class="${pref === 'lam' ? '' : 'pri'}" ${so}>Pôr na legenda</button><button data-et="lams" class="${pref === 'lam' ? 'pri' : ''}" ${so}>Pôr na lâmina ▾</button><span style="flex:1"></span><button class="sec" data-et="novo">Criar post novo</button></div>
    <p class="peq mut" style="margin:8px 0 0">${p ? (tr ? 'Post aberto (trancado): ' : 'Post aberto: ') + esc(etNome(p)) : ''}</p></div>`;
  if (marca) { /* já vem marcada a frase que estava no cartão */ const nu = t => String(t).replace(/\s+/g, ''), tudo = W.map(x => nu(x.w)).join(''), a = tudo.indexOf(nu(marca)), z = a + nu(marca).length; let c = 0; if (a >= 0) ET.M = W.map(x => { const i = c; c += nu(x.w).length; return c > a && i < z; }); }
  document.body.appendChild(m); etPinta(); m.querySelector('.etw.m')?.scrollIntoView({ block: 'nearest' });
}
function etPinta() {
  if (!ET?.W) return; const cx = document.querySelector('.etcaixa'); if (!cx) return; const alg = ET.M.some(Boolean), t = etTexto(ET.W, ET.M), np = t.split(/\s+/).filter(w => w && !etCorte(w)).length;
  cx.querySelectorAll('.etw').forEach((e, i) => { e.classList.toggle('m', ET.M[i]); });
  cx.querySelector('.ettexto').classList.toggle('alg', alg);
  cx.querySelector('#etN').textContent = `${alg ? 'Marcado' : 'Nada marcado: vai o trecho inteiro'}${alg ? ':' : ','} ${np} palavras · ${t.length.toLocaleString('pt-BR')} caracteres${np > 40 ? ' · longo para lâmina' : ''}`;
  cx.querySelector('[data-et=limpa]').style.visibility = alg ? '' : 'hidden';
}
/* marcar: clique = frase inteira; arrastar = da primeira à última palavra tocada */
let etArr = null;
document.addEventListener('pointerdown', e => { const w = e.target.closest?.('.ettexto .etw'); if (!w || !ET || e.button) return; e.preventDefault(); etArr = { a: +w.dataset.w, b: +w.dataset.w, M: [...ET.M], on: !ET.M[+w.dataset.w] }; });
document.addEventListener('pointermove', e => { if (!etArr || !ET) return; const w = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.ettexto .etw'); if (!w || +w.dataset.w === etArr.b) return; etArr.b = +w.dataset.w; etArr.mov = true;
  const [x, y] = [Math.min(etArr.a, etArr.b), Math.max(etArr.a, etArr.b)]; ET.M = etArr.M.map((v, i) => i >= x && i <= y ? etArr.on : v); etPinta(); });
document.addEventListener('pointerup', () => { const r = etArr; etArr = null; if (!r || !ET || r.mov) return; const f = ET.W[r.a].f, tudo = ET.W.every((x, i) => x.f !== f || r.M[i]); ET.M = r.M.map((v, i) => ET.W[i].f === f ? !tudo : v); etPinta(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && (ET || document.querySelector('.etbarra'))) { e.stopPropagation(); etFecha(); } }, true);

/* de que trecho é este cartão ou botão */
function etFonte(el) {
  const b = el.matches?.('button') ? el : el.querySelector?.('[data-act="jCitar"],[data-act="mitUsar"],[data-edins],[data-act="jUsarTrecho"]'); if (!b) return null; const d = b.dataset;
  if (d.act === 'jCitar') { const c = todasCitacoes()[+d.c]; return c && { t: c[0], ref: refCit(c) }; }
  if (d.act === 'mitUsar') { const t = TL_ID.get(d.id); return t && { t: t.cit, ref: t.f }; }
  if (d.act === 'jUsarTrecho') { const r = jUltimos[+d.k]; if (!r) return null; const t = trecho(r); return { t: t.texto, ref: refLivro(r.l, r).txt }; }
  if (d.act === 'jCriaPost') { let f, x; if (d.m != null) [f, x] = MAPA.lista[+d.m]; else { x = jUltimos[+d.k].d; f = frasesDoTrecho(x, jRes.pesos)[+d.j]; }
    return { t: TXT.get(x.l.id)[x.i].slice(x.a, x.b).trim().replace(/\s+/g, ' '), marca: f, ref: refLivro(x.l, { l: x.l, i: x.i, ini: x.a + 1 }).txt }; }
  if (d.edins) { const [tipo, i] = d.edins.split(':'), o = ED_SUG.dados?.[tipo]?.[+i]; return o && ehCitacao(o) ? { t: o.f, ref: o.ref, o } : null; }
  return null;
}
window.addEventListener('click', e => {
  const x = e.target.closest?.('[data-et]');
  if (x) { e.stopPropagation(); const a = x.dataset.et; if (a === 'fecha') return etFecha(); if (!ET) return;
    if (a === 'limpa') { ET.M = ET.M.map(() => false); return etPinta(); }
    if (a === 'lams' || a === 'junta' || a === 'troca') { if (a !== 'lams') ET.troca = a === 'troca'; const velho = document.querySelector('.etmenu'); if (velho && a === 'lams') return velho.remove(); let m = velho; if (!m) { m = document.createElement('div'); m.className = 'edmenu etmenu'; document.body.appendChild(m); }
      m.innerHTML = etLams(P(), ET.troca); if (a === 'lams') { const r = x.getBoundingClientRect(), z = r.width / (x.offsetWidth || r.width) || 1, H = m.getBoundingClientRect().height; m.style.left = r.left / z + 'px'; m.style.top = (r.bottom + 4 + H < innerHeight ? r.bottom + 4 : Math.max(8, r.top - 4 - H)) / z + 'px'; } return; }
    const t = ET.W ? etTexto(ET.W, ET.M) : ET.texto; if (a === 'lam') return etLeva(t, ET.ref, 'lam', x.dataset.lam, ET.troca); return etLeva(t, ET.ref, a); }
  if (!e.target.closest?.('.etmenu')) document.querySelector('.etmenu')?.remove();
  if (e.target.classList?.contains('etmodal')) return etFecha();
  const b = e.target.closest?.('[data-act="jCitar"],[data-act="mitUsar"],[data-act="jUsarTrecho"],[data-act="jCriaPost"],[data-edins]:not([data-dest="gem"])'); if (!b || b.closest('.edmenu')) return;
  if (b.dataset.edins && P()?.trancado) return; const f = etFonte(b); if (!f) return;
  e.stopImmediatePropagation(); e.preventDefault(); document.querySelector('.edmenu')?.remove(); etAbre(f.t, f.ref, b.dataset.dest || 'leg', f.marca);
  if (f.o && P()) P().sugUsadas = [...(P().sugUsadas || []).filter(y => y.f !== f.o.f), { f: f.o.f, ref: f.o.ref, k: f.o.k }].slice(-30);
}, true);

/* arrastar o mouse direto no cartão: barrinha com os destinos, sem abrir a janela */
document.addEventListener('pointerdown', e => { if (!e.target.closest?.('.etbarra,.etmenu,.etmodal') && document.querySelector('.etbarra')) etFecha(); });
document.addEventListener('pointerup', () => setTimeout(() => {
  if (document.querySelector('.etmodal,.etbarra')) return; const s = getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return; const no = s.getRangeAt(0), el = n => n.nodeType === 1 ? n : n.parentElement;
  const q = el(no.startContainer)?.closest('.trcard blockquote,.mittr blockquote,.edcard p,.trecho blockquote,.dica.ok b'); if (!q || !q.contains(no.endContainer)) return;
  const f = etFonte(q.closest('.trcard,.mittr,.edcard,.trecho,.dica')); if (!f) return;
  /* acerta para palavras inteiras do texto literal */
  const W = etPalavras(_etLimpa(f.t)), pre = document.createRange(); pre.selectNodeContents(q); pre.setEnd(no.startContainer, no.startOffset);
  const nu = t => t.replace(/^\s*["“]/, '').replace(/\s+/g, ''), a0 = nu(pre.toString()).length, a1 = a0 + (pre.toString().trim() ? s.toString().replace(/\s+/g, '') : nu(s.toString())).length; let c = 0;
  const M = W.map(x => { const i = c; c += x.w.length; return i < a1 - .5 && c > a0 + .5; }); if (M.filter(Boolean).length < 2) return;
  ET = { texto: etTexto(W, M), ref: f.ref, troca: false }; const p = P(), livre = p && !p.trancado, r = no.getBoundingClientRect(), m = document.createElement('div'); m.className = 'etbarra';
  m.innerHTML = `${livre ? '<button data-et="leg">Pôr na legenda</button><button data-et="lams">Pôr na lâmina ▾</button>' : ''}<button data-et="novo">Post novo</button>`; document.body.appendChild(m);
  const b = m.getBoundingClientRect(), z = b.width / (m.offsetWidth || b.width) || 1; m.style.left = Math.max(8, Math.min(innerWidth - b.width - 8, r.left + r.width / 2 - b.width / 2)) / z + 'px'; m.style.top = (r.top - b.height - 8 > 0 ? r.top - b.height - 8 : r.bottom + 8) / z + 'px';
}, 0));
