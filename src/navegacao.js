/* Ateliê Psi · voltar e avançar como num navegador
   - Toda navegação interna entra no histórico: troca de tela, de passo (Legenda, Arte, Montar, Publicar)
     e de aba da Biblioteca. O botão voltar do mouse, Alt+← e o gesto de voltar levam ao lugar anterior de verdade.
   - Se houver uma janela aberta (ficha da obra, editor, publicações, trecho de foto), voltar fecha a janela primeiro. */
let _navVolta = false, _navAtual = null;
const navEstado = () => ({
  v: typeof view === 'string' ? view : 'inicio',
  ps: view === 'atelie' && typeof P === 'function' && P() ? (P().passo || 'escrever') : '',
  ja: view === 'jung' && typeof jAba !== 'undefined' ? jAba : ''
});
const navIgual = (a, b) => !!a && !!b && a.v === b.v && a.ps === b.ps && a.ja === b.ja;
/* depois de cada desenho da tela: se o lugar mudou, é um passo novo do histórico */
function navMarca() {
  if (_navVolta) return;
  const st = navEstado(); if (navIgual(st, _navAtual)) return;
  try { if (_navAtual) history.pushState(st, '', '#' + st.v); else history.replaceState(st, '', '#' + st.v); } catch (e) { }
  _navAtual = st;
}
/* a troca de tela antiga reescrevia o endereço da entrada ATUAL (replaceState sem estado) e apagava o lugar anterior: agora quem cuida do histórico é só este arquivo */
const _histRepl = history.replaceState.bind(history);
history.replaceState = function (st, ...r) { if (st === null && _navAtual) return; return _histRepl(st, ...r); };
const _irNav = ir;
ir = function (...a) { const r = _irNav.apply(this, a); navMarca(); return r; };
const _renderNav = render;
render = function (...a) { const r = _renderNav.apply(this, a); navMarca(); return r; };
function navFechaJanela() {
  if (typeof ED !== 'undefined' && ED && document.getElementById('editor')) { document.querySelector('#editor [data-ed="cancelar"]')?.click(); return true; }
  const fic = document.getElementById('ficha'); if (fic) { fecharFicha(); return true; }
  if (document.querySelector('.igfeed')) { document.querySelector('[data-igfecha]')?.click(); return true; }
  const ft = document.querySelector('.ftmodal'); if (ft) { ft.remove(); return true; }
  return false;
}
/* links internos (o menu, #tela): trocam de tela sem criar uma entrada solta no histórico */
document.addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const v = a.getAttribute('href').slice(1); if (!V[v]) return;
  e.preventDefault(); if (v !== view) ir(v);
}, true);
addEventListener('popstate', e => {
  /* janela aberta: voltar só fecha a janela e a tela fica onde estava */
  if (navFechaJanela()) { try { if (_navAtual) history.pushState(_navAtual, '', '#' + _navAtual.v); } catch (x) { } return; }
  const st = e.state || { v: location.hash.slice(1) || 'inicio', ps: '', ja: '' };
  _navVolta = true;
  try {
    if (st.v === 'atelie' && st.ps && typeof P === 'function' && P()) P().passo = st.ps;
    if (st.v === 'jung' && st.ja && typeof jAba !== 'undefined') jAba = st.ja;
    const alvo = V[st.v] ? st.v : 'inicio';
    if (alvo !== view) ir(alvo); else render();
  } finally { _navVolta = false; _navAtual = navEstado(); if (!e.state) try { history.replaceState(_navAtual, '', '#' + _navAtual.v); } catch (x) { } }
});
setTimeout(() => { if (!_navAtual) { _navAtual = navEstado(); try { history.replaceState(_navAtual, '', '#' + _navAtual.v); } catch (e) { } } }, 0);
