/* Ateliê Psi · publicar
   1. Trava de verdade: post trancado não muda por nenhum caminho (Legenda, Arte, Montagem, editor, sugestões, ficha).
      Na tela, só se navega, se vê outras lâminas e se exporta; por baixo, uma rede de segurança desfaz qualquer mudança.
   2. Marcar como publicado: no passo Publicar e no Início. Publicar também tranca o post.
   3. Feed: os rascunhos (ainda não publicados) trocam de ordem arrastando ou pelas setas, para testar a melhor sequência. */

/* ---------- 1. trava ---------- */
const TRAVA_LIVRE = new Set(['trancado', 'status', 'publicadoEm', 'data', 'ordemFeed', 'passo', 'carModo_vis']);
const fotoTrava = p => JSON.stringify(p, (k, v) => (k && (TRAVA_LIVRE.has(k) || k[0] === '_')) ? undefined : v);
const TRAVA = new Map();
const travaAtualiza = () => { for (const p of S.posts || []) { if (p.trancado && !TRAVA.has(p.id)) TRAVA.set(p.id, fotoTrava(p)); if (!p.trancado) TRAVA.delete(p.id); } };
setInterval(() => {
  if (typeof S === 'undefined' || !S?.posts) return; let volta = false;
  for (const p of S.posts) {
    if (!p.trancado) { TRAVA.delete(p.id); continue; }
    const f = TRAVA.get(p.id); if (f == null) { TRAVA.set(p.id, fotoTrava(p)); continue; }
    if (fotoTrava(p) !== f) {
      const orig = JSON.parse(f); for (const k of Object.keys(p)) if (!TRAVA_LIVRE.has(k) && k[0] !== '_' && !(k in orig)) delete p[k];
      Object.assign(p, orig); volta = true;
    }
  }
  if (volta) { save(); toast('Post trancado: a mudança foi desfeita. Destranque em Publicar para editar.'); if (!document.getElementById('editor')) render(); }
}, 600);
const travado = () => { const p = typeof P === 'function' ? P() : null; return !!p?.trancado; };
/* o que se pode fazer num post trancado: navegar, ver, exportar, destrancar, marcar publicado */
const TRAVA_OK = '[data-act=passo],[data-act=postPassa],[data-act=postLista],[data-act=novo],[data-act=novoIr],[data-act=fxDestrancar],[data-act=fxInsta],[data-act=fxExcluir],[data-act=postExclui],[data-act=slot],[data-act=expUm],[data-act=expTodos],[data-pub],[data-sugfil],[data-edrola],[data-act=ficha],[data-act=ampVer],[data-ref-ficha],[data-act=fechaFicha],[data-act=artista],[data-act=faixaAcTog],[data-act=abrePost],[data-act=irPara],[data-ficha-novo],.cpost,.cpost *,[data-act=postEscolhe],[data-mtira],[data-mtira] *';
const naAreaTravavel = el => !el.closest?.('[data-pubdata]') && (el.closest?.('#view') && ['atelie', 'montagem'].includes(view)) || el.closest?.('#editor,.lmodal') || el.closest?.('[data-ficha-arte],[data-act="jCitar"],[data-act="jUsarTrecho"],[data-act="jTemaFrase"],[data-ft="leg"],[data-ft="post"]');
const avisaTrava = () => toast('Post trancado. Destranque em Publicar › Finalizar para editar.');
window.addEventListener('click', e => {
  if (!travado()) return; const t = e.target; if (!naAreaTravavel(t)) return;
  const alvo = t.closest('button,a,[data-act],[data-casa],[data-borda],[data-lamsug],[data-dest],input,select,textarea,label,canvas,.cel,[draggable]'); if (!alvo) return;
  if (alvo.matches(TRAVA_OK) || alvo.closest(TRAVA_OK)) return;
  e.stopImmediatePropagation(); e.preventDefault(); avisaTrava();
}, true);
for (const tipo of ['pointerdown', 'mousedown', 'dragstart', 'drop', 'paste']) window.addEventListener(tipo, e => {
  if (!travado() || !naAreaTravavel(e.target)) return;
  if (e.target.closest?.('canvas,#editor,.lmodal,[data-sl],textarea,input') && !e.target.closest(TRAVA_OK)) { e.stopImmediatePropagation(); if (tipo !== 'pointerdown' && tipo !== 'mousedown') e.preventDefault(); }
}, true);
for (const tipo of ['input', 'change', 'beforeinput']) window.addEventListener(tipo, e => {
  if (!travado() || !naAreaTravavel(e.target)) return; e.stopImmediatePropagation(); if (tipo === 'beforeinput') { e.preventDefault(); avisaTrava(); }
}, true);
window.addEventListener('keydown', e => {
  if (!travado()) return; const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && ['z', 'y', 'v', 'x'].includes(k) && (document.getElementById('editor') || ['atelie', 'montagem'].includes(view))) { e.stopImmediatePropagation(); e.preventDefault(); avisaTrava(); }
  if (document.getElementById('editor') && ['delete', 'backspace'].includes(k)) { e.stopImmediatePropagation(); e.preventDefault(); }
}, true);
/* o editor nem abre num post trancado */
const _abrirEdTrava = abrirEditor;
abrirEditor = async function (post) { if (post?.trancado) { avisaTrava(); return; } return _abrirEdTrava.apply(this, arguments); };
/* tudo só para leitura na tela */
function travaTela() {
  if (!travado() || !['atelie', 'montagem'].includes(view)) return;
  document.querySelectorAll('#view textarea, #view input:not([type=file]), #view select').forEach(x => { if (!x.closest('.cartao-post,.postcard') && !x.matches('[data-pubdata]')) x.disabled = true; });
  if (!document.querySelector('#view .travaaviso')) document.querySelector('#view .passos, #view .topo')?.insertAdjacentHTML('afterend', '<p class="travaaviso">🔒 Post trancado: só leitura. Para editar, destranque em Publicar › Finalizar.</p>');
}
const _renderTrava = render;
render = function (...a) { const r = _renderTrava.apply(this, a); Promise.resolve(r).then(() => setTimeout(() => { travaAtualiza(); travaTela(); poePublicado(); feedOrdem(); }, 0)); return r; };

/* ---------- 2. marcar como publicado ---------- */
function marcaPublicado(p, sim) {
  if (sim) { p.status = 'publicado'; p.publicadoEm = p.publicadoEm || new Date().toISOString().slice(0, 10); p.trancado = true; TRAVA.set(p.id, fotoTrava(p)); }
  else { p.status = 'rascunho'; delete p.publicadoEm; }
  save(); toast(sim ? 'Post marcado como publicado (e trancado)' : 'Post voltou para rascunho'); render();
}
const botaoPub = p => p.status === 'publicado'
  ? `<span class="linha" style="gap:6px;display:inline-flex;align-items:center"><label class="peq" style="margin:0" title="Data em que o post saiu no Instagram">✓ Publicado em <input type="date" data-pubdata="${p.id}" value="${esc(p.publicadoEm || '')}" max="${new Date().toISOString().slice(0, 10)}" style="width:auto;padding:2px 6px"></label><button class="mini sec" data-pub="nao" data-id="${p.id}" title="Desmarcar">desmarcar</button></span>`
  : `<button class="mini pri" data-pub="sim" data-id="${p.id}">Marcar como publicado</button>`;
function poePublicado() {
  if (view === 'atelie') { const p = P(), fim = document.querySelector('.fxfim .linha'); if (p && fim && !fim.querySelector('[data-pub]')) (fim.querySelector('[data-act="fxInsta"]') || fim.firstElementChild).insertAdjacentHTML('afterend', botaoPub(p).replace('mini pri', '').replace('>Marcar', '>2. Marcar')); }
  if (view === 'montagem') { const p = P(), st = document.getElementById('status'); if (p && st && p.status === 'publicado' && !st.parentElement.querySelector('[data-pubdata]')) st.insertAdjacentHTML('afterend', botaoPub(p)); }
  if (view === 'inicio') {
    document.querySelectorAll('.destaque [data-act=abrePost]').forEach(b => { const p = S.posts.find(x => String(x.id) === b.dataset.id); if (p && !b.parentElement.querySelector('[data-pub]')) b.parentElement.insertAdjacentHTML('beforeend', botaoPub(p)); });
    document.querySelectorAll('.inicio .slot canvas[data-capa]').forEach(c => { const sl = c.closest('.slot'), p = S.posts.find(x => String(x.id) === c.dataset.capa); if (p && sl && !sl.querySelector('[data-pub]')) sl.insertAdjacentHTML('beforeend', botaoPub(p)); });
  }
}
window.addEventListener('click', e => {
  const b = e.target.closest?.('[data-pub]'); if (!b) return; e.stopImmediatePropagation(); e.preventDefault();
  const p = S.posts.find(x => String(x.id) === b.dataset.id); if (p) marcaPublicado(p, b.dataset.pub === 'sim');
}, true);

/* data de publicação editável (vale também com o post trancado) */
window.addEventListener('change', e => {
  const t = e.target.closest?.('[data-pubdata]'); if (!t) return; e.stopImmediatePropagation();
  const p = S.posts.find(x => String(x.id) === t.dataset.pubdata); if (!p || !/^\d{4}-\d{2}-\d{2}$/.test(t.value)) return;
  p.publicadoEm = t.value; save(); toast('Data de publicação: ' + t.value.split('-').reverse().join('/')); render();
}, true);
window.addEventListener('click', e => { if (e.target.closest?.('[data-pubdata]')) e.stopImmediatePropagation(); }, true);

/* ---------- 3. feed: ordem dos rascunhos ---------- */
let feedArr = null;
function feedOrdem() {
  if (view !== 'feed') return; const g = document.querySelector('#view .grade'); if (!g) return;
  const cels = [...g.querySelectorAll(':scope > .cel[data-id]')], post = c => S.posts.find(x => String(x.id) === c.dataset.id);
  const rasc = cels.filter(c => post(c) && post(c).status !== 'publicado'); if (rasc.length < 2) return;
  const vagas = rasc.map(c => cels.indexOf(c)), orig = new Map(rasc.map((c, i) => [c, i]));
  const ord = [...rasc].sort((a, b) => (post(a).ordemFeed ?? orig.get(a)) - (post(b).ordemFeed ?? orig.get(b)) || orig.get(a) - orig.get(b));
  const marca = document.createComment('feed'); g.prepend(marca); const todas = [...cels]; vagas.forEach((v, i) => { todas[v] = ord[i]; }); todas.forEach(c => g.append(c));
  ord.forEach((c, i) => {
    c.draggable = true; c.dataset.ordem = i; c.classList.add('rasc');
    if (!c.querySelector('.ordbt')) c.insertAdjacentHTML('beforeend', `<span class="ordbt" title="Mudar a ordem deste post no feed (não troca as lâminas)"><button data-feedmove="-1" title="Este post sai antes no feed">↑ antes</button><button data-feedmove="1" title="Este post sai depois no feed">depois ↓</button></span>`);
  });
  if (!document.querySelector('.feedordem')) g.insertAdjacentHTML('beforebegin', '<p class="peq mut feedordem">Rascunhos: arraste ou ↑ antes · depois ↓ (as datas trocam junto)</p>');
}
/* a data agendada fica com a posição: quem sobe pega a data de quem estava ali, e o outro fica com a dele */
const feedSalva = ids => { const ps = id => S.posts.find(x => String(x.id) === id), datas = feedIds().map(id => ps(id)?.data || '');
  ids.forEach((id, i) => { const p = ps(id); if (!p) return; p.ordemFeed = i; if (datas.some(Boolean)) p.data = datas[i]; }); save(); render(); };
const feedIds = () => [...document.querySelectorAll('#view .grade > .cel.rasc')].map(c => c.dataset.id);
window.addEventListener('click', e => {
  const b = e.target.closest?.('[data-feedmove]'); if (!b) return; e.stopImmediatePropagation(); e.preventDefault();
  const ids = feedIds(), id = b.closest('.cel').dataset.id, i = ids.indexOf(id), j = i + +b.dataset.feedmove; if (j < 0 || j >= ids.length) return;
  [ids[i], ids[j]] = [ids[j], ids[i]]; feedSalva(ids);
}, true);
document.addEventListener('dragstart', e => { const c = e.target.closest?.('#view .grade > .cel.rasc'); if (c) { feedArr = c.dataset.id; e.dataTransfer.effectAllowed = 'move'; } });
document.addEventListener('dragover', e => { if (feedArr && e.target.closest?.('#view .grade > .cel.rasc')) e.preventDefault(); });
document.addEventListener('drop', e => {
  const c = e.target.closest?.('#view .grade > .cel.rasc'); if (!feedArr || !c) return; e.preventDefault();
  const ids = feedIds().filter(x => x !== feedArr), k = ids.indexOf(c.dataset.id); ids.splice(feedIds().indexOf(c.dataset.id) > feedIds().indexOf(feedArr) ? k + 1 : k, 0, feedArr); feedArr = null; feedSalva(ids);
});
document.addEventListener('dragend', () => { feedArr = null; });
