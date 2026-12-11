/* Ateliê Psi · Prévia ao passar o mouse (0,5 s) sobre as obras do Acervo e do passo Arte:
   imagem maior, título, artista, ano e 3 símbolos do que a obra retrata. */
(function () {
  let tm = null, alvo = null;
  const caixa = document.createElement('div'); caixa.className = 'pvobra'; caixa.hidden = true; document.body.appendChild(caixa);
  const acha = t => { if (typeof AMP === 'undefined' || !t) return null; const n = norm(t); return AMP.find(o => norm(o.t) === n || norm(o.en || '') === n) || null; };
  const esconde = () => { clearTimeout(tm); tm = null; alvo = null; caixa.hidden = true; };
  function mostra(card, x, y) {
    const tit = card.querySelector('b')?.textContent?.trim(); if (!tit) return;
    const o = acha(tit), sub = card.querySelector('.peq')?.textContent?.trim() || '';
    const simb = o?.r ? String(o.r).split(/,\s*/).filter(Boolean).slice(0, 3) : [];
    const ig = card.querySelector('img'), im = ig?.naturalWidth ? ig.src : '';
    caixa.innerHTML = `${im ? `<img src="${im}" alt="">` : ''}<b>${esc(tit)}</b><span>${esc(o ? `${o.artista}${o.a ? ', ' + o.a : ''}` : sub)}</span>${simb.length ? `<span class="pvs">${simb.map(s => `<i>${esc(s)}</i>`).join('')}</span>` : ''}`;
    caixa.hidden = false;
    const r = caixa.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    caixa.style.left = Math.min(x + 18, W - r.width - 10) + 'px'; caixa.style.top = Math.min(y + 18, H - r.height - 10) + 'px';
  }
  document.addEventListener('mouseover', e => {
    const card = e.target.closest('#view .obra'); if (card === alvo) return; esconde(); if (!card) return;
    if (!['acervo', 'atelie'].includes(view)) return;
    alvo = card; const { clientX: x, clientY: y } = e; tm = setTimeout(() => alvo === card && mostra(card, x, y), 500);
  });
  document.addEventListener('scroll', esconde, true); document.addEventListener('click', esconde, true);
})();
