/* Arte: uma lista só de obras.
   "No post": a imagem principal e as referências. "Sugestões": curadas, do acervo e do eixo do texto,
   numa ordem única (o eixo arquetípico só ajuda o motor: não aparece na tela). */
const OA_MAX = 8;
let oaTodos = false;
const _ampParaCur = i => AMP[i]?.cur;
function oaChave(card) {
  const b = card.querySelector('[data-act="obra"],[data-act="ficha"],[data-act="ampInsp"],[data-act="ampVer"],[data-act="refAddAmp"]'); if (!b) return null;
  const i = +b.dataset.i; if (b.dataset.act === 'obra' || b.dataset.act === 'ficha') return 'c' + i;
  const c = _ampParaCur(i); return c != null && OBRAS[c] ? 'c' + c : 'a' + i;
}
const oaMotivo = card => (card.querySelector('span[style*="ouro"]')?.textContent || '').split(' · ').map(s => s.trim())
  .filter(s => s && !/^(eixo |retrata:|contraponto)/i.test(s)).slice(0, 3).join(' · ');
function oaImg(k) {
  const i = +k.slice(1);
  if (k[0] === 'c') return miniObra(OBRAS[i][0]);
  const o = AMP[i]; return o ? miniObra(o.t, o) : '';
}
function oaCard(k, motivo, p) {
  const f = refInfo(k); if (!f) return '';
  const prin = p.obraFixa === k || (k[0] === 'c' && !p.obraFixa && p.obras?.[0] === +k.slice(1)), uso = temRef(p, k);
  const quem = `<b>${esc(f.t)}</b><span class="peq mut">${esc(f.ar || '')}${f.ano ? ', ' + esc(String(f.ano)) : ''}</span>`;
  if (uso) return `<div class="obra on" data-oa="${k}">${oaImg(k)}${quem}${prin ? '<span class="peq" style="color:var(--ouro)">★ Imagem principal do post</span>' : '<span class="peq mut">Referência (para outras lâminas)</span>'}
    <div class="linha">${!prin && f.livre ? `<button class="mini" data-ref-prin="${k}">★ Tornar principal</button>` : ''}<button class="mini sec" data-ref-ficha="${k}">Detalhes</button><button class="mini sec so-lixo" data-ref-tira="${k}" title="Tirar do post">${typeof LIXO_SVG !== 'undefined' ? LIXO_SVG : '✕'}</button></div></div>`;
  return `<div class="obra" data-oa="${k}">${oaImg(k)}${quem}${motivo ? `<span class="peq" style="color:var(--ouro)">${esc(motivo)}</span>` : ''}
    <div class="linha">${f.livre ? `<button class="mini pri" data-ref-prin="${k}" title="Vira a imagem do post">Usar</button>` : ''}<button class="mini sec" data-ref-ficha="${k}">Detalhes</button></div>
    ${f.livre ? '' : '<span class="peq mut">Protegida por direito autoral: só como inspiração.</span>'}</div>`;
}
function juntaObras() {
  const p = P(), main = $('#view'); if (!p || !main) return;
  const h2 = [...main.querySelectorAll('.pan h2')].find(x => x.textContent.trim() === 'Obras de referência'); if (!h2) return;
  const sec = h2.closest('.pan'); if (sec.dataset.junto) return; sec.dataset.junto = 1;
  const secDe = re => [...main.querySelectorAll('.pan h3')].find(x => re.test(x.textContent.trim()))?.closest('.pan');
  const sAcervo = secDe(/^Do acervo/), sEixo = secDe(/^Eixo arquetípico/);
  /* as fontes, cada uma na sua ordem; a posição em cada lista soma pontos (quem aparece em várias sobe) */
  const fontes = [[...sec.querySelectorAll(':scope > .obras .obra')], [...(sAcervo?.querySelectorAll('.obra') || [])], [...(sEixo?.querySelector('.obras')?.querySelectorAll('.obra') || [])]];
  const pts = new Map(), mot = new Map();
  fontes.forEach((l, f) => l.forEach((card, r) => { const k = oaChave(card); if (!k) return;
    pts.set(k, (pts.get(k) || 0) + 1 / (r + 2) + (f === 2 ? .15 : 0)); const m = oaMotivo(card); if (m && !mot.has(k)) mot.set(k, m); }));
  const uso = refsDo(p), sug = [...pts.entries()].filter(([k]) => !uso.includes(k) && refInfo(k)).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  window.OA_SUG = sug.slice(0, 12);
  const prin = p.obraFixa || (p.obras?.length ? 'c' + p.obras[0] : null);
  uso.sort((a, b) => (b === prin) - (a === prin));
  const refadd = sec.querySelector('.refadd');
  [...sec.children].forEach(c => { if (c !== h2 && c !== refadd) c.remove(); });
  sAcervo?.remove(); sEixo?.remove();
  h2.insertAdjacentHTML('afterend', `<p class="peq mut" style="margin:-4px 0 10px">A principal vira a imagem do post. As referências ficam guardadas para usar em outras lâminas.</p>
    <span class="rot">No post</span>${uso.length ? `<div class="obras oa-uso oa-sug">${uso.map(k => oaCard(k, '', p)).join('')}</div>` : '<p class="peq mut" style="margin:4px 0 12px">Nenhuma obra ainda: escolha uma das sugestões abaixo.</p>'}
    <span class="rot">Sugestões para o seu texto</span>
    ${sug.length ? `<div class="oa-fila"><button class="oa-seta e" data-oaseta="-1" title="Obras anteriores" aria-label="Anteriores">‹</button><div class="obras oa-sug">${sug.map(k => oaCard(k, mot.get(k), p)).join('')}</div><button class="oa-seta d" data-oaseta="1" title="Mais obras" aria-label="Próximas">›</button></div>`
      : '<p class="peq mut">Escreva a legenda para receber sugestões.</p>'}`);
  if (refadd) { refadd.querySelectorAll(':scope > p, :scope > .obras').forEach(x => x.remove()); [...refadd.querySelectorAll(':scope > .rot')].filter(x => !/Adicionar outra/.test(x.textContent)).forEach(x => x.remove()); }
}
document.addEventListener('click', e => { if (!e.target.closest('[data-oamais]')) return; oaTodos = !oaTodos; render(); });
{ const _r = render; render = function (...a) { const r = _r.apply(this, a); Promise.resolve(r).then(() => { if (view === 'atelie') juntaObras(); }); return r; }; }

/* fileira de obras: arrastar com o mouse (como nos catálogos de filmes) e setas nas pontas */
{ let arr = null;
  document.addEventListener('pointerdown', e => { const f = e.target.closest('.oa-sug'); if (!f || e.button !== 0 || e.target.closest('button,a,input,select')) return;
    arr = { f, x: e.clientX, s: f.scrollLeft, mov: false }; });
  document.addEventListener('pointermove', e => { if (!arr) return; const dx = e.clientX - arr.x; if (Math.abs(dx) > 5) { arr.mov = true; arr.f.classList.add('arrastando'); } if (arr.mov) arr.f.scrollLeft = arr.s - dx; });
  document.addEventListener('pointerup', () => { if (!arr) return; const a = arr; arr = null; a.f.classList.remove('arrastando'); if (a.mov) { const bloq = ev => { ev.stopPropagation(); ev.preventDefault(); }; window.addEventListener('click', bloq, { capture: true, once: true }); setTimeout(() => window.removeEventListener('click', bloq, true), 50); } });
  document.addEventListener('click', e => { const b = e.target.closest('[data-oaseta]'); if (!b) return; const f = b.parentElement.querySelector('.oa-sug'); f?.scrollBy({ left: +b.dataset.oaseta * f.clientWidth * .8, behavior: 'smooth' }); });
  document.addEventListener('dragstart', e => { if (e.target.closest?.('.oa-sug')) e.preventDefault(); }); }
/* setas só aparecem (e só pegam o clique) quando há o que rolar para aquele lado */
function oaSetas() { document.querySelectorAll('.oa-fila').forEach(fl => { const f = fl.querySelector('.oa-sug'); if (!f) return;
  fl.querySelector('.oa-seta.e')?.classList.toggle('ativa', f.scrollLeft > 4); fl.querySelector('.oa-seta.d')?.classList.toggle('ativa', f.scrollLeft + f.clientWidth < f.scrollWidth - 4); }); }
document.addEventListener('scroll', e => { if (e.target.classList?.contains('oa-sug')) oaSetas(); }, true);
{ const _r = render; render = function (...a) { const r = _r.apply(this, a); Promise.resolve(r).then(() => setTimeout(oaSetas, 50)); return r; }; }

/* panorama com muitas lâminas: avisa quando cada lâmina fica com pouca resolução da obra */
async function avisoPanorama() {
  const p = P(), box = document.querySelector('.panq'); if (!p || !box || view !== 'atelie') return;
  document.querySelector('.aviso-pan')?.remove();
  const m = (await getImg(`img:${p.id}:0`)) || (await getImg(`img:${p.id}:obra`)); if (!m) return;
  const n = p.slides.filter(x => !x.fonte && (x.obraI ?? '') === '').length; if (n < 2) return;
  const z = p.panQ?.z || 1, w = Math.round(Math.min(m.width, m.height * .8 * n) / z / n);
  if (w >= 900) return;
  box.insertAdjacentHTML('afterend', `<p class="peq aviso-pan" style="color:var(--ouro);margin:-4px 0 10px">Atenção: com ${n} lâminas no panorama, cada uma recebe só ${w} px da obra (o Instagram usa 1080). Pode ficar borrado: use menos lâminas, menos aproximação ou uma obra mais larga.</p>`);
}
{ const _r = render; render = function (...a) { const r = _r.apply(this, a); Promise.resolve(r).then(() => setTimeout(avisoPanorama, 60)); return r; }; }

/* clicar na imagem de uma obra abre a ficha dela, como o botão de detalhes */
document.addEventListener('click', e => { const im = e.target.closest?.('#view .obra img'); if (!im || e.target.closest('button,a')) return;
  im.closest('.obra').querySelector('[data-act="ficha"],[data-act="ampVer"],[data-ref-ficha]')?.click(); });
