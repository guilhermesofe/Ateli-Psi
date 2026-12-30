/* Ateliê Psi · letras das artes (Arthur, 30/12: "coloque mais fontes"). Todas guardadas em src/fontes: funcionam sem internet.
   Aparecem em três lugares: Perfil (padrão das artes), Montar (letra desta lâmina ou de todas) e no editor (cada texto). */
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
  await _letrasCasa; const L = letraDe(post, slot); if (!L || (post.editadas || []).includes(String(slot))) return _desenharLetra.call(this, cv, post, slot, ...r);
  try { await Promise.all(['300', '400', '500', '700', 'italic 500'].map(p => document.fonts.load(`${p} 40px "${L}"`, 'Aãé'))); } catch (e) {}
  const ctx = cv.getContext('2d'), base = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font');
  Object.defineProperty(ctx, 'font', { configurable: true, get() { return base.get.call(this); }, set(v) {
    const m = String(v).match(/^(.*?)([\d.]+)px\s+(.+)$/), peq = m && +m[2] < cv.width * .03 && /Figtree/.test(m[3]);
    base.set.call(this, !m || peq ? v : `${m[1]}${m[2]}px "${L}", ${m[3]}`); } });
  try { return await _desenharLetra.call(this, cv, post, slot, ...r); } finally { delete ctx.font; }
};

/* Montar: escolha da letra, para esta lâmina ou para todas */
const _painelCasaLetra = painelCasa;
painelCasa = p => _painelCasaLetra(p).replace(/<\/div>\s*$/, `<div class="linha letrasel"><label class="peq mut" for="letraSel">Letra do texto</label><select id="letraSel"><option value="">A do modelo</option>${opcoesLetra(letraDe(p, mSlot))}</select>${p.slides.length > 1 ? '<button class="mini sec" data-letratodas>Usar em todas as lâminas</button>' : ''}</div></div>`);
document.addEventListener('change', e => { if (e.target.id !== 'letraSel') return; const p = P(), s = slotInfo(p, mSlot); if (!s || p.trancado) return; s.letra = e.target.value; save(); render(); });
document.addEventListener('click', e => { if (!e.target.closest?.('[data-letratodas]')) return; const p = P(); if (p.trancado) return; p.letra = letraDe(p, mSlot); p.slides.forEach(s => delete s.letra); save(); render(); toast(p.letra ? p.letra + ' em todas as lâminas' : 'Letra do modelo em todas as lâminas'); });
