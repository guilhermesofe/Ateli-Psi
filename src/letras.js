/* Ateliê Psi · letras das artes (Arthur, 30/12: "coloque mais fontes"). Todas guardadas em src/fontes: funcionam sem internet.
   Aparecem em três lugares: Perfil (padrão das artes), Montar (letra de cada lâmina) e no editor (cada texto). */
const LETRAS = [
  ['Clássicas de livro', ['Cormorant Garamond', 'EB Garamond', 'Lora', 'Libre Baskerville', 'Crimson Pro', 'Spectral', 'IM Fell English']],
  ['Títulos com serifa', ['Playfair Display', 'Bodoni Moda', 'DM Serif Display', 'Abril Fatface']],
  ['Inscrição romana', ['Cinzel', 'Marcellus', 'Forum', 'Italiana', 'Cormorant SC']],
  ['Modernas', ['Figtree', 'Inter', 'Montserrat', 'Jost', 'Josefin Sans', 'Raleway']],
  ['Títulos altos', ['Oswald', 'Bebas Neue']],
  ['Escritas à mão', ['Caveat', 'Dancing Script', 'Great Vibes', 'Homemade Apple']],
  ['Máquina de escrever', ['Courier Prime', 'Special Elite']]];
const opcoesLetra = at => LETRAS.map(([g, l]) => `<optgroup label="${g}">${l.map(f => `<option value="${f}" ${at === f ? 'selected' : ''} style="font-family:'${f}';font-size:17px">${f}</option>`).join('')}</optgroup>`).join('');
const letraDe = (p, slot) => { const s = slotInfo(p, slot) || {}; return s.letra ?? p.letra ?? ''; };

/* editor: as que faltavam entram depois das que já existiam, por grupo */
{ const tem = new Set(ED_FONTES.map(f => f[1])), PESO = { 'Cormorant SC': 600, 'Bodoni Moda': 500, 'Jost': 500, 'Montserrat': 600, 'Oswald': 600, 'Caveat': 700 };
  for (const [g, l] of LETRAS) l.filter(f => !tem.has(f)).forEach((f, i) => ED_FONTES.push([f, f, PESO[f] || 400, false, i ? '' : g])); }

/* as letras dos modelos carregam antes do primeiro desenho: sem isso, a primeira arte saía com uma letra qualquer do sistema */
const _letrasCasa = Promise.all(['300 40px Figtree', '500 40px Figtree', '600 40px Figtree', '700 40px Figtree', ...['500', 'italic 500', 'italic 600'].map(x => x + ' 40px "Cormorant Garamond"'), ...['400', '500', '600', '700', 'italic 400', 'italic 600'].map(x => x + ' 40px "EB Garamond"'), ...['500', '700', 'italic 500'].map(x => x + ' 40px "Playfair Display"'), '500 40px Cinzel', '700 40px Cinzel', '400 40px "Courier Prime"', '500 40px Inter', '600 40px Inter'].map(f => document.fonts.load(f, 'Aãé').catch(() => { })));
/* a letra escolhida troca a do texto da lâmina em qualquer modelo; rótulo e autor pequenos ficam na letra do modelo, que se lê melhor miúda */
const _desenharLetra = desenhar;
desenhar = async function (cv, post, slot, ...r) {
  await _letrasCasa; const L = (post.editadas || []).includes(String(slot)) ? '' : letraDe(post, slot), ctx = cv.getContext('2d');
  if (!L && !ctx._letraN) return _desenharLetra.call(this, cv, post, slot, ...r);
  if (L) try { await Promise.all(['300', '400', '500', '700', 'italic 500'].map(p => document.fonts.load(`${p} 40px "${L}"`, 'Aãé'))); } catch (e) {}
  /* dois desenhos ao mesmo tempo na mesma lâmina: vale a letra do último, e a troca só se desfaz quando os dois acabam (antes a lâmina podia ficar com a letra antiga) */
  ctx._letraF = L; ctx._letraN = (ctx._letraN || 0) + 1;
  if (ctx._letraN === 1) { const base = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font');
    Object.defineProperty(ctx, 'font', { configurable: true, get() { return base.get.call(this); }, set(v) {
      const F = ctx._letraF, m = F && String(v).match(/^(.*?)([\d.]+)px\s+(.+)$/), peq = m && +m[2] < cv.width * .03 && /Figtree/.test(m[3]);
      base.set.call(this, !m || peq ? v : `${m[1]}${m[2]}px "${F}", ${m[3]}`); } }); }
  try { return await _desenharLetra.call(this, cv, post, slot, ...r); } finally { if (!--ctx._letraN) delete ctx.font; }
};

/* Montar: escolha da letra de cada lâmina; cada nome na própria letra (a prévia ao passar o mouse está em previa-mouse.js) */
const _painelCasaLetra = painelCasa;
painelCasa = p => { const L = letraDe(p, mSlot); return _painelCasaLetra(p).replace(/<\/div>\s*$/, `<div class="linha letrasel"><span class="peq mut">Letra do texto</span><button class="mini" id="letraSel" aria-haspopup="true"${L ? ` style="font-family:'${L}'"` : ''}>${L || 'A do modelo'} ▾</button></div></div>`); };
document.addEventListener('click', e => {
  const alvo = e.target, m = document.querySelector('.letmenu'), b = alvo.closest?.('#letraSel'), l = alvo.closest?.('[data-letra]');
  if (l) { const p = P(), s = slotInfo(p, mSlot); m?.remove(); if (!s || p.trancado) return; s.letra = l.dataset.letra; save(); return render(); }
  if (m) { m.remove(); if (b) return; } if (!b) return; const at = letraDe(P(), mSlot), n = document.createElement('div'); n.className = 'edmenu letmenu';
  n.innerHTML = `<button data-letra="" class="${at ? '' : 'on'}">A do modelo</button>` + LETRAS.map(([g, fs]) => `<b class="edfg">${g}</b>` + fs.map(f => `<button data-letra="${f}" class="${at === f ? 'on' : ''}" style="font-family:'${f}'">${f}</button>`).join('')).join('');
  document.body.appendChild(n); const r = b.getBoundingClientRect(), c = n.getBoundingClientRect(), z = c.width / (n.offsetWidth || c.width) || 1; n.style.left = Math.max(8, Math.min(r.left, innerWidth - c.width - 8)) / z + 'px'; n.style.top = Math.max(8, Math.min(r.bottom + 4, innerHeight - c.height - 8)) / z + 'px';
  n.querySelector('.on')?.scrollIntoView({ block: 'nearest' });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelector('.letmenu')?.remove(); });

/* editor: ↶ e ↷ só acendem quando há o que desfazer ou refazer; ⤢ quando a arte está ampliada */
const _edBotHist = () => { if (typeof ED === 'undefined' || !ED) return; const b = (k, d) => { const x = document.querySelector(k); if (x) x.disabled = d; };
  b('.edmeio [data-ed="desfazer"]', ED.hist.length < 2 && ED.hist.at(-1) === edSerial(ED.doc)); b('.edmeio [data-ed="refazer"]', !ED.fut.length); b('[data-ed="vz"][data-v="fit"]', (!ED.vz || ED.vz === 1) && !ED.vx && !ED.vy);
  const n = ED.doc.camadas.length - 1, sem = ED.sel == null || ED.sel < 0; /* já está na frente ou atrás de tudo */
  for (const x of document.querySelectorAll('#editor [data-ed^="frente"],#editor [data-ed^="tras"]')) if (/^(frente|tras)(Tudo)?$/.test(x.dataset.ed)) x.disabled = sem || (/^frente/.test(x.dataset.ed) ? ED.sel >= n : ED.sel <= 0); };
{ const h0 = edHist; edHist = function (...a) { const r = h0.apply(this, a); _edBotHist(); return r; }; const d0 = desenhaEd; desenhaEd = async function (...a) { _edBotHist(); return d0.apply(this, a); }; const p0 = painelEd; painelEd = function (...a) { const r = p0.apply(this, a); _edBotHist(); return r; }; }
