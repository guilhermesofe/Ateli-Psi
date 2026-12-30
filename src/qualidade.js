/* Ateliê Psi · correções da auditoria técnica (P0 e parte do P1)
   1. Nitidez: toda redução de imagem no canvas em qualidade alta.
   2. Salvamento: grava na hora ao fechar/ocultar a janela; pede armazenamento persistente; cópia diária (7 dias) com restauração no Perfil.
   3. Desfazer do editor sem cópias repetidas das imagens (as imagens entram uma vez só no histórico).
   4. Temas acompanham a legenda enquanto ele escreve (a não ser que ele tenha escolhido os temas à mão).
   5. Desfazer/refazer no post inteiro, fora do editor (Ctrl+Z / Ctrl+Y e botões ↶ ↷).
   6. Quebra de linha equilibrada nas lâminas (mesmo número de linhas, sem palavra sozinha na última).
   7. Acervo: miniaturas carregam sob demanda e cartões fora da tela não são desenhados. */

/* ---------- 1. nitidez ---------- */
(() => {
  const P2 = CanvasRenderingContext2D.prototype, di = P2.drawImage;
  P2.drawImage = function (...a) { if (this.imageSmoothingEnabled !== false && this.imageSmoothingQuality !== 'high') this.imageSmoothingQuality = 'high'; return di.apply(this, a); };
})();

/* ---------- 2. salvamento ---------- */
const salvaJa = () => { try { clearTimeout(tSave); saveDesde = 0; if (typeof S !== 'undefined' && S) carimbaPosicoes(); if (typeof S !== 'undefined' && S) return kvSet('state', JSON.stringify(S)); } catch (e) { } };
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') salvaJa(); });
addEventListener('pagehide', salvaJa);
addEventListener('beforeunload', salvaJa);
try { navigator.storage?.persist?.(); } catch (e) { }
const BAK = 'bak:state:', hojeBak = () => new Date().toISOString().slice(0, 10);
async function copiaDiaria() {
  try {
    if (typeof S === 'undefined' || !S?.posts) return;
    const ks = (await kvKeys()).filter(k => String(k).startsWith(BAK)).sort(), k = BAK + hojeBak();
    if (!ks.includes(k)) { await kvSet(k, JSON.stringify(S)); ks.push(k); }
    /* 7 cópias diárias e as 3 últimas "antes de restaurar", contadas à parte: juntas, estas expulsavam as diárias */
    const antes = ks.filter(x => x.includes('antes-de-restaurar')).sort(), dias = ks.filter(x => !x.includes('antes-de-restaurar')).sort();
    for (const v of [...dias.slice(0, Math.max(0, dias.length - 7)), ...antes.slice(0, Math.max(0, antes.length - 3))]) await kvSet(v, undefined);
  } catch (e) { }
}
setTimeout(copiaDiaria, 15000); setInterval(copiaDiaria, 60 * 60 * 1000);
/* Perfil: restaurar uma cópia */
const _perfilBak = V.perfil;
V.perfil = (...a) => {
  const h = _perfilBak(...a);
  return h + `<section class="pan" id="bakbox"><h2>Cópias de segurança</h2><p class="peq mut">O programa guarda uma cópia por dia dos seus posts (os últimos 7 dias). Restaurar troca os posts atuais pelos da cópia; antes disso, uma cópia de agora é guardada.</p><div class="linha" id="baklista"><span class="peq mut">Carregando…</span></div></section>`;
};
async function pintaBak() {
  const el = document.getElementById('baklista'); if (!el || el.dataset.ok) return; el.dataset.ok = 1;
  const ks = (await kvKeys()).filter(k => String(k).startsWith(BAK)).sort().reverse();
  el.innerHTML = ks.length ? ks.map(k => { const r = k.slice(BAK.length), ts = +(r.match(/^antes-de-restaurar-(\d+)$/) || [])[1], d = ts ? 'antes da restauração de ' + new Date(ts).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : r.split('-').reverse().join('/'); return `<button class="mini sec" data-bakrest="${esc(k)}" data-dia="${esc(d)}">Voltar para ${d}</button>`; }).join('') : '<span class="peq mut">A primeira cópia é feita alguns segundos depois de abrir o programa.</span>';
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-bakrest]'); if (!b) return;
  const raw = await kvGet(b.dataset.bakrest); if (!raw) return toast('Cópia não encontrada');
  let n = 0; try { n = JSON.parse(raw).posts.length; } catch (x) { return toast('Cópia ilegível'); }
  if (!confirm(`Restaurar a cópia de ${b.dataset.dia || ''} (${n} posts)? Os posts atuais serão trocados por ela.`)) return;
  await kvSet(BAK + 'antes-de-restaurar-' + Date.now(), JSON.stringify(S));
  const perfil = S.perfil; S = JSON.parse(raw); S.perfil = { ...PERFIL0, ...perfil, ...S.perfil }; await salvaJa(); toast('Cópia restaurada'); render();
});

/* ---------- 3. desfazer do editor sem duplicar imagens ---------- */
const ED_SRC = new Map(), ED_SRC_INV = new Map();
const _guardaSrc = v => { let id = ED_SRC_INV.get(v); if (!id) { id = '@src' + ED_SRC.size; ED_SRC.set(id, v); ED_SRC_INV.set(v, id); } return id; };
const edSerial = doc => JSON.stringify(doc, (k, v) => typeof v === 'string' && v.length > 2000 && v.startsWith('data:') ? _guardaSrc(v) : v);
const edLe = s => JSON.parse(s, (k, v) => typeof v === 'string' && v.startsWith('@src') && ED_SRC.has(v) ? ED_SRC.get(v) : v);
/* estado igual ao último não vira um passo (o Ctrl+Z parecia não fazer nada) */
edHist = function () { if (!ED) return; const s = edSerial(ED.doc); if (ED.hist.at(-1) === s) return; ED.hist.push(s); if (ED.hist.length > 120) ED.hist.shift(); ED.fut = []; };
/* mudança feita há menos de meio segundo ainda não tinha entrado no histórico: entra agora, senão o Ctrl+Z desfazia duas coisas e o refazer se perdia */
const _edFecha = () => { clearTimeout(edT); edHist(); };
edDesfazer = function () { _edFecha(); if (ED.hist.length < 2) return; ED.fut.push(ED.hist.pop()); ED.doc = edLe(ED.hist.at(-1)); ED.sel = Math.min(ED.sel, ED.doc.camadas.length - 1); ED.cache.clear(); painelEd(); desenhaEd(); };
edRefazer = function () { _edFecha(); if (!ED.fut.length) return; const s = ED.fut.pop(); ED.hist.push(s); ED.doc = edLe(s); ED.sel = Math.min(ED.sel, ED.doc.camadas.length - 1); ED.cache.clear(); painelEd(); desenhaEd(); };
/* ao fechar o editor, as imagens guardadas para o histórico saem da memória */
if (typeof fecharEditor === 'function') { const _fe = fecharEditor; fecharEditor = function (...a) { const r = _fe.apply(this, a); if (!ED) { ED_SRC.clear(); ED_SRC_INV.clear(); } return r; }; }

/* ---------- 4. temas acompanham a legenda ---------- */
let _temT = 0;
document.addEventListener('input', e => {
  if (e.target.id !== 'edLeg') return; clearTimeout(_temT);
  _temT = setTimeout(() => { const p = P(); if (!p || p.temasFix || typeof analisar !== 'function') return;
    const t = analisar(typeof textoDoPost === 'function' ? textoDoPost(p) : p.legenda || '').temas.map(x => x.k), c = p.serie && typeof cfgSerie === 'function' ? cfgSerie(p.serie) : null;
    if (c?.tipo === 'tema' && TEMAS[c.valor] && t.length && !t.includes(c.valor)) t.unshift(c.valor); /* o tema da série não sai quando ele escreve */
    if (t.length && t.join() !== (p.temas || []).join()) { p.temas = t; save(); } }, 1000);
});

/* ---------- 5. desfazer/refazer no post ---------- */
const HP = new Map(); /* id do post -> { pilha, futuro, ultimo, t } */
const _snapPost = p => JSON.stringify(p, (k, v) => typeof k === 'string' && k.startsWith('_') ? undefined : v);
function hpDe(p) { let h = HP.get(p.id); if (!h) HP.set(p.id, h = { pilha: [], futuro: [], ultimo: _snapPost(p) }); return h; }
setInterval(() => {
  if (typeof ED !== 'undefined' && ED) return; const p = typeof P === 'function' ? P() : null; if (!p) return;
  const h = hpDe(p), cur = _snapPost(p); if (cur === h.ultimo) return;
  h.pilha.push(h.ultimo); if (h.pilha.length > 120) h.pilha.shift(); h.futuro = []; h.ultimo = cur; poeBotoesHist();
}, 700);
function hpAplica(p, s) { for (const k of Object.keys(p)) delete p[k]; Object.assign(p, JSON.parse(s)); }
function hpDesfaz(volta) {
  const p = P(); if (!p) return; const h = hpDe(p), de = volta ? h.pilha : h.futuro, para = volta ? h.futuro : h.pilha; if (!de.length) return toast(volta ? 'Nada para desfazer' : 'Nada para refazer');
  const cur = _snapPost(p); if (cur !== h.ultimo) { h.pilha.push(h.ultimo); h.ultimo = cur; } /* mudança ainda não registrada */
  para.push(h.ultimo); const s = de.pop(); hpAplica(p, s); h.ultimo = s; save(); render(); toast(volta ? 'Desfeito' : 'Refeito');
}
document.addEventListener('keydown', e => {
  if (!(e.ctrlKey || e.metaKey) || (typeof ED !== 'undefined' && ED) || document.querySelector('.lmodal')) return;
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return; /* dentro de um campo vale o desfazer do próprio campo */
  const k = e.key.toLowerCase(); if (k === 'z') { e.preventDefault(); hpDesfaz(!e.shiftKey); } else if (k === 'y') { e.preventDefault(); hpDesfaz(false); }
});
function poeBotoesHist() {
  const nv = document.querySelector('#view [data-act="novo"]'); const p = typeof P === 'function' ? P() : null; if (!nv || !p) return;
  const h = hpDe(p); let box = document.querySelector('#view .hpbox');
  if (!box) { nv.insertAdjacentHTML('beforebegin', '<span class="hpbox"><button class="mini sec" data-hp="z" title="Desfazer (Ctrl+Z)">↶</button><button class="mini sec" data-hp="y" title="Refazer (Ctrl+Y)">↷</button></span>'); box = document.querySelector('#view .hpbox'); }
  box.querySelector('[data-hp="z"]').disabled = !h.pilha.length; box.querySelector('[data-hp="y"]').disabled = !h.futuro.length;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-hp]'); if (b) hpDesfaz(b.dataset.hp === 'z'); });

/* ---------- 6. quebra de linha equilibrada ---------- */
if (typeof quebrar === 'function') {
  const _q = quebrar;
  quebrar = function (ctx, txt, max) {
    const base = _q(ctx, txt, max); if (base.length < 2 || String(txt).includes('\n')) return base;
    /* a menor largura que ainda dá o mesmo número de linhas: as linhas ficam parecidas e a última não fica com uma palavra só */
    let lo = max * .5, hi = max, best = base;
    for (let i = 0; i < 12; i++) { const mid = (lo + hi) / 2, t = _q(ctx, txt, mid); if (t.length <= base.length) { hi = mid; best = t; } else lo = mid; }
    return best.length === base.length ? best : base;
  };
}

/* ---------- 7. acervo leve ---------- */
new MutationObserver(() => document.querySelectorAll('#view img.mini-obra:not([loading]), #view img[data-amp]:not([loading])').forEach(im => { im.loading = 'lazy'; im.decoding = 'async'; }))
  .observe(document.documentElement, { childList: true, subtree: true });

/* render: botões ↶ ↷ e lista de cópias */
const _renderQual = render;
render = function (...a) { const r = _renderQual.apply(this, a); Promise.resolve(r).then(() => setTimeout(() => { poeBotoesHist(); pintaBak(); }, 0)); return r; };

/* ---------- 8. a legenda escrita por ele nunca é sobrescrita por uma ação automática ----------
   (trocar obra, série, temas, formato ou caminho regerava a legenda do zero). Só "Refazer" refaz.
   Uma citação escolhida na Biblioteca entra no fim da legenda dele, com a referência. */
const _gerarLegManual = gerarLegenda;
gerarLegenda = function (post, ...r) {
  if (!post?.legendaManual || !(post.legenda || '').trim()) return _gerarLegManual.call(this, post, ...r);
  let s = post.legenda; const c = post.citacao;
  if (c?.texto && !normT(s).includes(normT(c.texto).slice(0, 40))) {
    s = comRefs(citaNaLegenda(s, c.texto), post);
  }
  return s;
};
window.addEventListener('click', e => { const b = e.target.closest('[data-act="refLeg"]'); if (b) { const p = P(); if (p) delete p.legendaManual; } }, true);
