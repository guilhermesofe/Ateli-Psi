/* Ateliê Psi · nada se perde ao sair (Arthur, 27/12)
   1. Trocar de tela ou de post grava na hora o que ainda esperava para ser gravado.
   2. Editor da lâmina: enquanto ele edita, um rascunho fica guardado no disco. Se o programa fechar no meio, ao abrir o editor
      dessa lâmina a edição volta de onde parou. "Concluir" e "Cancelar" apagam o rascunho. */
const _irSalva = ir;
ir = function (...a) { if (saveDesde) salvaJa(); return _irSalva.apply(this, a); };

const RASC = 'rasc:', _rascK = () => ED && `${RASC}${ED.post.id}:${ED.slot}`;
let _rascT = 0, _rascPend = false;
function rascGrava() { clearTimeout(_rascT); if (!ED || !_rascPend) return; _rascPend = false; return kvSet(_rascK(), ED.doc); }
const _edHistRasc = edHist;
edHist = function (...a) {
  const r = _edHistRasc.apply(this, a);
  if (ED && ED._base && ED.hist.at(-1) !== ED._base) { _rascPend = true; clearTimeout(_rascT); _rascT = setTimeout(rascGrava, 1200); }
  return r;
};
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') rascGrava(); });
addEventListener('pagehide', rascGrava);
addEventListener('beforeunload', rascGrava);
/* o mouse sai da página a caminho do X da janela, ou a janela perde a vez: grava o que ainda esperava */
const _aCaminho = () => { if (saveDesde) salvaJa(); rascGrava(); };
addEventListener('blur', e => { if (e.target === window) _aCaminho(); }); document.documentElement.addEventListener('mouseleave', _aCaminho);
const _fecharRasc = fecharEditor;
fecharEditor = function (...a) {
  const k = _rascK(); clearTimeout(_rascT); clearTimeout(edT); _rascPend = false;
  const r = _fecharRasc.apply(this, a); if (k && !ED) kvSet(k, undefined); return r;
};
const _abrirRasc = abrirEditor;
abrirEditor = async function (post, slot, ...a) {
  const d = await kvGet(`${RASC}${post.id}:${slot}`), r = await _abrirRasc.call(this, post, slot, ...a);
  if (ED) ED._base = ED.hist.at(-1); /* a arte como abriu: só o que mudar depois disso é rascunho */
  if (d?.camadas && ED) {
    ED.doc = d; ED.sel = -1; ED.cache.clear(); edHist(); painelEd(); await desenhaEd();
    toast('A edição que não tinha sido concluída voltou. "Cancelar" deixa a lâmina como estava antes.');
  }
  return r;
};
/* rascunhos de posts que já foram excluídos não ficam ocupando o disco */
setTimeout(async () => { try { const ids = new Set(S.posts.map(p => p.id)); for (const k of await kvKeys()) if (String(k).startsWith(RASC) && !ids.has(String(k).split(':')[1])) await kvSet(k, undefined); } catch (e) { } }, 20000);
