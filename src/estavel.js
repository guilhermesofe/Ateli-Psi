/* Ateliê Psi · tela estável enquanto se digita e se montam as lâminas. Carregado por último.
   1. Campo em uso: quando a tela é redesenhada (as sugestões da legenda mudam enquanto ele escreve), o campo
      que está com o cursor não é trocado por um novo. O mesmo elemento volta para o lugar, com o cursor, a
      seleção e a rolagem como estavam; assim nada se perde no meio da digitação. As sugestões antigas ficam
      à vista até as novas ficarem prontas, para a página não encolher e pular.
   2. Lâminas (Montar): cada desenho vai para uma tela de rascunho e só aparece pronto, de uma vez. Ao redesenhar
      a tela, as lâminas e a miniaturas já desenhadas aparecem na hora, sem o quadro em branco nem o palco
      encolhendo e crescendo de novo. */

/* ---------- 1. o campo em uso não é trocado ---------- */
const CAMPO_TEXTO = /^(text|search|url|email|tel|)$/;
const campoDeTexto = el => !!el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && CAMPO_TEXTO.test(el.type || '')));
/* como achar "o mesmo campo" na tela nova: pelo id ou pelos atributos data-* */
function seletorCampo(el, raiz) {
  let sel = '';
  if (el.id) sel = '#' + CSS.escape(el.id);
  else {
    const ds = [...el.attributes].filter(a => a.name.startsWith('data-'));
    if (!ds.length) return '';
    sel = el.tagName.toLowerCase() + ds.map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join('');
  }
  return raiz.querySelectorAll(sel).length === 1 ? sel : '';
}
function fotoCampo() {
  const v = document.getElementById('view'), el = document.activeElement;
  if (!v || !campoDeTexto(el) || !v.contains(el)) return null;
  const sel = seletorCampo(el, v); if (!sel) return null;
  let s = null, e = null, d = 'none';
  try { s = el.selectionStart; e = el.selectionEnd; d = el.selectionDirection || 'none'; } catch (_) { }
  const tr = document.getElementById('edTrilhos');
  return { el, sel, val: el.value, s, e, d, st: el.scrollTop, sl: el.scrollLeft, vs: v.scrollTop, tril: tr && tr.querySelector('.edtrilho, .edcard') ? tr.innerHTML : '' };
}
function devolveCampo(f) {
  const v = document.getElementById('view'); if (!v) return;
  const novo = v.querySelector(f.sel); if (!novo) return;
  let alvo = novo;
  if (novo !== f.el && novo.tagName === f.el.tagName && novo.value === f.val) {
    /* o campo antigo volta, com os atributos que a tela nova deu a ele (desabilitado, linhas, dica...) */
    for (const a of [...f.el.attributes]) if (!novo.hasAttribute(a.name)) f.el.removeAttribute(a.name);
    for (const a of [...novo.attributes]) if (f.el.getAttribute(a.name) !== a.value) f.el.setAttribute(a.name, a.value);
    f.el.disabled = novo.disabled; f.el.readOnly = novo.readOnly;
    novo.replaceWith(f.el); alvo = f.el;
  }
  /* sugestões: as antigas ficam até as novas chegarem */
  const tr = document.getElementById('edTrilhos');
  if (tr && f.tril && !tr.querySelector('.edtrilho, .edcard')) tr.innerHTML = f.tril;
  if (alvo.disabled) { v.scrollTop = f.vs; return; }
  try { alvo.focus({ preventScroll: true }); } catch (_) { alvo.focus(); }
  if (f.s != null) { const n = alvo.value.length; try { alvo.setSelectionRange(Math.min(f.s, n), Math.min(f.e, n), f.d); } catch (_) { } }
  alvo.scrollTop = f.st; alvo.scrollLeft = f.sl; v.scrollTop = f.vs;
}

/* ---------- 2. lâminas sem quadro em branco ---------- */
/* cada desenho numa tela que está à vista vai primeiro para um rascunho e aparece pronto, de uma vez;
   um desenho mais antigo que chega atrasado nunca cobre um mais novo */
const DES_GER = new WeakMap(), DES_FEITO = new WeakMap();
const _desenharEstavel = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  if (!cv?.isConnected || typeof cv.getContext !== 'function') return _desenharEstavel.apply(this, arguments);
  const g = (DES_GER.get(cv) || 0) + 1; DES_GER.set(cv, g);
  const off = document.createElement('canvas');
  const r = await _desenharEstavel.call(this, off, post, slot, escala, guia);
  if (g <= (DES_FEITO.get(cv) || 0) || !off.width || !off.height) return r;
  DES_FEITO.set(cv, g);
  if (cv.width !== off.width || cv.height !== off.height) { cv.width = off.width; cv.height = off.height; }
  const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(off, 0, 0);
  return r;
};
/* ao redesenhar a tela, as lâminas já desenhadas aparecem na hora nas telas novas (a versão atual vem logo depois) */
function chaveTela(c) {
  const p = typeof P === 'function' ? P() : null;
  if (c.id === 'cv') return p ? `cv|${p.id}|${mSlot}` : '';
  if (c.dataset.tira != null) return p ? `tira|${p.id}|${c.dataset.tira}` : '';
  if (c.dataset.capa) return `capa|${c.dataset.capa}`;
  return '';
}
function fotoTelas() {
  const v = document.getElementById('view'); if (!v) return null;
  const m = new Map(); let cv = null;
  v.querySelectorAll('#cv, canvas[data-tira], canvas[data-capa]').forEach(c => { if (!c.width || !c.height) return; const k = chaveTela(c); if (k && !m.has(k)) m.set(k, c); if (c.id === 'cv') cv = c; });
  return { m, cv };
}
function copiaTela(de, para, w = de.width, h = de.height) {
  para.width = w; para.height = h; try { para.getContext('2d').drawImage(de, 0, 0, w, h); } catch (_) { }
}
function semeiaTelas(f) {
  const v = document.getElementById('view'); if (!v || !f) return;
  v.querySelectorAll('#cv, canvas[data-tira], canvas[data-capa]').forEach(c => {
    const k = chaveTela(c), velha = k && f.m.get(k);
    if (velha && velha !== c) return copiaTela(velha, c);
    /* trocou de lâmina: mostra a miniatura dela no tamanho do palco até a lâmina chegar */
    if (c.id === 'cv' && f.cv && f.cv !== c) {
      const p = P(), mini = p && f.m.get(`tira|${p.id}|${mSlot}`);
      if (mini) copiaTela(mini, c, f.cv.width, Math.round(f.cv.width * mini.height / mini.width));
      else { c.width = f.cv.width; c.height = f.cv.height; }
    }
  });
}

const _renderEstavel = render;
render = function (...a) {
  const f = fotoCampo(), t = fotoTelas();
  const r = _renderEstavel.apply(this, a);
  semeiaTelas(t);
  /* o painel de bordas entra junto com a tela, não depois (evitava o pulo do layout) */
  if (view === 'montagem' && typeof poeBordas === 'function') { try { poeBordas(); } catch (e) { console.warn(e); } }
  if (f) devolveCampo(f);
  return r;
};
