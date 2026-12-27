/* Ateliê Psi · Feed como no Instagram: clicar num post do perfil abre a tela "Publicações"
   (rolagem com todos os posts, a partir do clicado), cada um com carrossel deslizante, pontinhos, ações e legenda com "mais". */
const IGV = { aberto: false };
function igLegendaHTML(p, u) {
  const t = esc(p.legenda || '').replace(/(^|\s)(#[\wÀ-ÿ]+)/g, '$1<span class="ight">$2</span>');
  return `<div class="igleg" data-igleg><b>${esc(u)}</b> ${t}</div>${(p.legenda || '').length > 125 ? '<button class="igmaisleg" data-igmais>mais</button>' : ''}`;
}
function igPostHTML(p, pf) {
  const n = Math.max(1, p.slides.length), u = pf.usuario || 'seu.usuario';
  const av = pf.foto ? `<img src="${pf.foto}" alt="">` : `<span>${esc((pf.nome || 'Ψ').trim()[0])}</span>`;
  const quando = p.status === 'publicado' ? (p.publicadoEm ? esc(fmtD(p.publicadoEm)) : 'Publicado') : (p.data ? 'Agendado · ' + esc(fmtD(p.data)) : 'Rascunho');
  return `<article class="igp" data-igp="${p.id}">
    <header><span class="igav">${av}</span><b>${esc(u)}</b><span class="igdots">⋯</span></header>
    <div class="igcar" data-igcar="${p.id}"><div class="igtrilho">${Array.from({ length: n }, (_, i) => `<canvas data-igsl="${i}"></canvas>`).join('')}</div>
      ${n > 1 ? `<span class="igcont">1/${n}</span><button class="igseta e some" data-igseta="-1" aria-label="Anterior">‹</button><button class="igseta d" data-igseta="1" aria-label="Próxima">›</button>` : ''}</div>
    <div class="igacoes"><span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.9 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.4 0 5.7 3.3 4.5 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"/></svg></span><span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M20.6 16.6A9 9 0 1 0 17 20l3.9 1-1-3.9-.3-.5z"/></svg></span><span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M22 3 9.2 10.1M22 3l-6.8 18-3.4-8.6L3 9.2z"/></svg></span>${n > 1 ? `<span class="igpts">${Array.from({ length: n }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</span>` : '<span class="igpts"></span>'}<span class="igsalva"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M19 21l-7-5.5L5 21V3h14z"/></svg></span></div>
    <div class="igtexto">${igLegendaHTML(p, u)}<div class="igquando">${quando}${p.status !== 'publicado' ? ` · <a href="#" data-igedita="${p.id}">editar</a>` : ` · <a href="#" data-iglegenda="${p.id}">${(p.legenda || '').trim() ? 'editar legenda' : 'escrever legenda'}</a>`}</div></div>
  </article>`;
}
async function igAbre(id) {
  const pf = S.perfil, lista = [...document.querySelectorAll('#view .grade .cel[data-id]')].map(c => S.posts.find(p => p.id === c.dataset.id)).filter(Boolean);
  document.querySelector('.igov')?.remove();
  const ov = document.createElement('div'); ov.className = 'igov';
  ov.innerHTML = `<div class="igm igfeed"><div class="igbar2"><button data-igfecha aria-label="Voltar">‹</button><b>Publicações</b><span></span></div><div class="igrola">${lista.map(p => igPostHTML(p, pf)).join('')}</div></div>`;
  document.body.appendChild(ov); IGV.aberto = true;
  for (const p of lista) { const cs = ov.querySelectorAll(`[data-igcar="${p.id}"] canvas`); for (const c of cs) desenhar(c, p, +c.dataset.igsl, .4); }
  ov.querySelector(`[data-igp="${id}"]`)?.scrollIntoView({ block: 'start' });
}
function igVai(car, d) {
  const tr = car.querySelector('.igtrilho'), n = tr.children.length, w = tr.clientWidth;
  const i = Math.max(0, Math.min(n - 1, Math.round(tr.scrollLeft / w) + d)); tr.scrollTo({ left: i * w, behavior: 'smooth' });
}
document.addEventListener('click', e => {
  const cel = e.target.closest('#view .grade .cel[data-act="abrePost"]');
  if (cel && !e.target.closest('[data-act="poeSerie"]') && typeof view !== 'undefined' && view === 'feed') { e.preventDefault(); e.stopImmediatePropagation(); return igAbre(cel.dataset.id); }
  const ov = e.target.closest('.igov'); if (!ov) return;
  if (e.target.closest('[data-igfecha]') || e.target === ov) { ov.remove(); IGV.aberto = false; return; }
  const s = e.target.closest('[data-igseta]'); if (s) return igVai(s.closest('.igcar'), +s.dataset.igseta);
  const m = e.target.closest('[data-igmais]'); if (m) { m.previousElementSibling.classList.add('toda'); m.remove(); return; }
  const lg = e.target.closest('[data-iglegenda]');
  if (lg) { e.preventDefault(); const p = S.posts.find(x => x.id === lg.dataset.iglegenda); if (!p) return; const box = lg.closest('.igtexto');
    box.innerHTML = `<textarea class="iglegta" rows="8" style="width:100%" placeholder="Cole aqui a legenda publicada no Instagram">${esc(p.legenda || '')}</textarea><div class="linha" style="margin-top:6px"><button class="mini pri" data-iglegok="${p.id}">Salvar legenda</button><button class="mini sec" data-iglegnao="${p.id}">Cancelar</button></div>`;
    box.querySelector('textarea').focus(); return; }
  const lok = e.target.closest('[data-iglegok],[data-iglegnao]');
  if (lok) { e.preventDefault(); const id = lok.dataset.iglegok || lok.dataset.iglegnao, p = S.posts.find(x => x.id === id); if (!p) return;
    if (lok.dataset.iglegok) { p.legenda = lok.closest('.igtexto').querySelector('textarea').value.trim(); save(); toast('Legenda salva'); }
    const art = lok.closest('.igp'), t = document.createElement('div'); t.innerHTML = igPostHTML(p, S.perfil); const novo = t.firstElementChild; art.replaceWith(novo);
    for (const c of novo.querySelectorAll('canvas')) desenhar(c, p, +c.dataset.igsl, .4); return; }
  const ed = e.target.closest('[data-igedita]'); if (ed) { e.preventDefault(); ov.remove(); IGV.aberto = false; S.atual = ed.dataset.igedita; mSlot = 0; save(); return ir('montagem'); }
}, true);
/* contador "2/6" e pontinhos acompanham o deslize */
document.addEventListener('scroll', e => {
  const tr = e.target; if (!tr.classList?.contains('igtrilho')) return;
  const n = tr.children.length, i = Math.round(tr.scrollLeft / tr.clientWidth), car = tr.parentElement, art = car.closest('.igp');
  const c = car.querySelector('.igcont'); if (c) c.textContent = `${i + 1}/${n}`;
  art.querySelectorAll('.igpts i').forEach((x, k) => x.classList.toggle('on', k === i));
  car.querySelector('.igseta.e')?.classList.toggle('some', i === 0); car.querySelector('.igseta.d')?.classList.toggle('some', i === n - 1);
}, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && IGV.aberto) { document.querySelector('.igov')?.remove(); IGV.aberto = false; } });
/* deslizar com o mouse (arrastar), como o dedo no celular */
let igArr = null;
document.addEventListener('pointerdown', e => { const tr = e.target.closest?.('.igtrilho'); if (!tr || e.button) return; igArr = { tr, x: e.clientX, s: tr.scrollLeft, m: false }; tr.style.scrollSnapType = 'none'; });
document.addEventListener('pointermove', e => { if (!igArr) return; const dx = e.clientX - igArr.x; if (Math.abs(dx) > 4) igArr.m = true; igArr.tr.scrollLeft = igArr.s - dx; });
document.addEventListener('pointerup', e => { if (!igArr) return; const { tr, x, s } = igArr, w = tr.clientWidth, dx = e.clientX - x;
  const i0 = Math.round(s / w), i = Math.max(0, Math.min(tr.children.length - 1, i0 + (dx < -w * .15 ? 1 : dx > w * .15 ? -1 : 0)));
  tr.style.scrollSnapType = ''; tr.scrollTo({ left: i * w, behavior: 'smooth' }); igArr = null; });
