/* Molduras de museu nas miniaturas do acervo: 8 tipos, escolha automática (técnica, época, artista) ou manual */
const MOLDURAS = [['auto', 'Automática'], ['dourada', 'Dourada clássica'], ['ornada', 'Dourada ornada'], ['madeira', 'Madeira escura'], ['passe', 'Preta + passe-partout'], ['prata', 'Prata'], ['moderna', 'Galeria moderna'], ['tondo', 'Tondo dourado'], ['altar', 'Altar / ícone'], ['nenhuma', 'Sem moldura']];
function molduraAuto(o, redondo) {
  if (redondo) return 'tondo';
  if (!o) return 'dourada';
  const ar = o.artista || o[1] || '', ano = parseInt(o.a || o[2]) || 0, tec = norm((o.tec || '') + ' ' + (o.g || '')), t = norm((o.t || o[0] || '') + ' ' + (o.g || ''));
  if (o.col === 'mandala') return 'altar';
  if (/gravura|desenho|aquarela|papel|engrav|drawing|watercolou?r|lapis|etching|litogra|xilogra|giz|carvao|sanguinea|pastel/.test(tec)) return 'passe';
  if (/Eyck|Rembrandt|Vermeer|Bruegel|Bosch|Memling|Weyden|Hals|Holbein|D[üu]rer|Rubens|Zurbar|Vel[áa]zquez|Ribera|Caravaggio/.test(ar)) return 'madeira';
  if (/Rossetti|Burne|Watts|Moreau|Redon|Puvis|Waterhouse|Millais|Klimt|Mucha|B[öo]cklin|Hodler|Khnopff|Hunt/.test(ar)) return 'prata';
  if (ano >= 1860) return 'moderna';
  if (ano && ano < 1600 && /virgem|madona|madonna|cristo|santo|santa|anuncia|altar|retabulo|crucifi|adora|juizo|deposi|lamenta|pieta/.test(t)) return 'ornada';
  return 'dourada';
}
function obraDaImg(im) {
  if (im.dataset.amp != null && typeof AMP !== 'undefined') return AMP[+im.dataset.amp];
  const card = im.closest('.obra'), tit = card?.querySelector('b')?.textContent;
  return tit && typeof OBRAS !== 'undefined' ? OBRAS.find(o => o[0] === tit) : null;
}
function aplicaMoldura(im) {
  if (!im.complete || !im.naturalWidth) return;
  const esc0 = S.perfil?.moldura || 'auto', red = im.style.borderRadius === '50%';
  const m = esc0 === 'auto' ? molduraAuto(obraDaImg(im), red) : esc0 === 'tondo' && !red ? 'dourada' : esc0;
  im.classList.forEach(c => c.startsWith('mold-') && im.classList.remove(c));
  if (m !== 'nenhuma') im.classList.add('mold-' + (red && m !== 'nenhuma' ? 'tondo' : m));
}
const molTodas = () => document.querySelectorAll('#view .obra img.mini-obra, #view .obra img[data-amp], .pvobra img').forEach(aplicaMoldura);
new MutationObserver(() => {
  const f = document.querySelector('#view .filtros'); if (f && !f.querySelector('#molsel') && document.querySelector('#view .obra')) f.insertAdjacentHTML('beforeend', `<select id="molsel" title="Moldura das miniaturas">${MOLDURAS.map(([k, n]) => `<option value="${k}" ${(S.perfil?.moldura || 'auto') === k ? 'selected' : ''}>Moldura: ${n}</option>`).join('')}</select>`);
  document.querySelectorAll('#view .obra img.mini-obra:not([data-mol]), #view .obra img[data-amp]:not([data-mol])').forEach(im => { im.dataset.mol = 1; aplicaMoldura(im); });
}).observe(document.body, { childList: true, subtree: true });
document.addEventListener('load', e => { const im = e.target; if (im.tagName === 'IMG' && im.dataset.mol) setTimeout(() => aplicaMoldura(im), 0); }, true);
document.addEventListener('change', e => { if (e.target.id !== 'molsel') return; S.perfil.moldura = e.target.value; save(); molTodas(); });
