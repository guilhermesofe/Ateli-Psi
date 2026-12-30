/* Ateliê Psi · imagens do Wikimedia sem falhar
   O Wikimedia recusa pedidos demais de uma vez (erro 429). Aqui:
   - os downloads em alta (baixarBlob) vão numa fila de 2 por vez e, se recusados, esperam e tentam de novo;
   - a miniatura que falhou tenta de novo depois de alguns segundos (até 5 vezes) antes de ser dada como perdida;
   - a obra em alta tenta também o arquivo original quando os tamanhos maiores não existem. */
const _wm = u => /^https:\/\/upload\.wikimedia\.org\//.test(u || '');
let _filaAtivos = 0; const _fila = [];
const _filaVez = () => new Promise(ok => { if (_filaAtivos < 2) { _filaAtivos++; ok(); } else _fila.push(ok); });
const _filaSai = () => { const n = _fila.shift(); if (n) n(); else _filaAtivos--; };
const _dorme = ms => new Promise(ok => setTimeout(ok, ms));
const _baixarBlobFila = baixarBlob;
baixarBlob = async function (url) {
  if (!_wm(url)) return _baixarBlobFila(url);
  await _filaVez();
  try {
    for (let t = 0; ; t++) {
      try {
        if (typeof T !== 'undefined' && T) return await _baixarBlobFila(url); /* no app, o Rust já espera e tenta de novo */
        const r = await fetch(url);
        if ((r.status === 429 || r.status === 503) && t < 5) { await _dorme(Math.min(20000, (+r.headers.get('Retry-After') || 2 ** t) * 1000)); continue; }
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return await r.blob();
      } catch (e) { if (t >= 2 || navigator.onLine === false) throw e; await _dorme(1500 * (t + 1)); }
    }
  } finally { _filaSai(); }
};
/* obra em alta: depois dos tamanhos grandes, o arquivo original */
const _urlsObraFila = urlsObra;
urlsObra = async function (ref) {
  const l = await _urlsObraFila(ref);
  if (ref[0] === 'a') { const o = AMP.find(x => x.q === ref.slice(1)); if (o?.f && o.h) l.push(`https://upload.wikimedia.org/wikipedia/commons/${o.h[0]}/${o.h}/${encodeURIComponent(o.f)}`); }
  return l;
};
/* miniaturas: antes de desistir (e trocar ou sumir), tenta de novo com calma */
let _miniEspera = 0;
window.addEventListener('error', e => {
  const im = e.target; if (im?.tagName !== 'IMG' || !_wm(im.src)) return;
  const n = +(im.dataset.tentou || 0); if (n >= 5) return;
  e.stopImmediatePropagation(); im.dataset.tentou = n + 1;
  const src = im.src, atraso = Math.min(30000, 2000 * 2 ** n) + Math.random() * 1500 + (_miniEspera++ % 20) * 250;
  setTimeout(() => { _miniEspera = Math.max(0, _miniEspera - 1); if (im.isConnected) { im.removeAttribute('src'); im.src = src; } }, atraso);
}, true);
