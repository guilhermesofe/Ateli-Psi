/* Ateliê Psi · a lâmina é uma só, no Ateliê, na Montagem e no editor.
   - Cada lâmina escolhe a SUA obra (entre as referências) e COMO mostrá-la; sem "Automática" x "Outra obra" confundindo.
   - O editor abre exatamente a lâmina que está na tela; se a lâmina mudou, a base é refeita e os objetos que ele
     acrescentou continuam por cima.
   - Concluir no editor volta para a Montagem, na mesma lâmina.
   - Bordas/molduras em qualquer modelo (ótimo nos fundos sólidos). */

/* ---------- 1. obra e forma de cada lâmina ---------- */
FONTES.splice(0, FONTES.length, ['', 'Como o modelo pede'], ['obra', 'A obra inteira'], ['detalhe', 'Um detalhe da obra'], ['cor', 'Só cor sólida'], ['versao', 'Nova versão da obra (Gemini)'], ['propria', 'Imagem própria']);
const obraDaLam = s => (s?.obraI ?? '') === '' ? null : s.obraI;
const _imgLamArte = imagemDaLamina;
imagemDaLamina = async function (post, slot) {
  const s = typeof slot === 'number' ? post.slides[slot] : null;
  if (s?.fonte === 'outra') s.fonte = 'obra';
  const oi = obraDaLam(s);
  if (s && oi != null && ['', 'obra', 'detalhe', undefined].includes(s.fonte)) {
    const m = await obraN(post, oi); if (!m) return _imgLamArte(post, slot);
    return s.fonte === 'detalhe' ? recortaQ(m, s.quadro || {}) : m;
  }
  return _imgLamArte(post, slot);
};
controleFonte = function (p, i) {
  const s = p.slides[i], f = s.fonte === 'outra' ? 'obra' : (s.fonte || ''), q = s.quadro || {}, oi = obraDaLam(s);
  const refs = [...(p.obras || []).map(j => [j, OBRAS[j][0], OBRAS[j][1]]), ...(p.ampRefs || []).map(j => ['a' + j, AMP[j].t, AMP[j].artista])];
  const prin = p.obraFixa ? refInfo(p.obraFixa) : (p.obras?.length ? refInfo('c' + p.obras[0]) : null);
  const usaObra = !['cor', 'propria', 'versao'].includes(f) || f === 'versao';
  return `<div class="fonte-lam"><div class="linha" style="gap:8px;flex-wrap:nowrap">
    <label style="flex:1;margin:0">Obra desta lâmina<select data-lamobra="${i}" ${usaObra ? '' : 'disabled'}><option value="">${prin ? 'A principal: ' + esc(prin.t) : 'A principal do post'}</option>${refs.map(([v, t, a]) => `<option value="${v}" ${String(oi) === String(v) ? 'selected' : ''}>${esc(t)} — ${esc(a)}</option>`).join('')}</select></label>
    <label style="flex:1;margin:0">Como mostrar<select data-fonte="${i}">${FONTES.map(([v, n]) => `<option value="${v}" ${f === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
    ${f === 'detalhe' ? `<div class="sl4"><label>Aproximação<input type="range" min="1.1" max="5" step=".1" value="${q.z || 2}" data-fq="${i}" data-f="z"></label><label>Horizontal<input type="range" min="0" max="1" step=".01" value="${q.x ?? .5}" data-fq="${i}" data-f="x"></label><label>Vertical<input type="range" min="0" max="1" step=".01" value="${q.y ?? .5}" data-fq="${i}" data-f="y"></label></div>` : ''}
    ${f === 'versao' ? `<div class="linha" style="margin-top:6px">${S.perfil.geminiKey ? `<button class="mini pri" data-versao="${i}">Gerar a versão</button>` : ''}<button class="mini" data-versao-cp="${i}">Copiar prompt</button></div>` : ''}
    ${f === 'propria' ? `<p class="peq mut">Na Montagem, abra a lâmina ${i + 1} e solte a imagem.</p>` : ''}
    ${refs.length < 2 ? '<p class="peq mut" style="margin-top:4px">Para usar outra obra aqui, adicione-a em “Obras de referência”.</p>' : ''}</div>`;
};
document.addEventListener('change', e => { const t = e.target; if (!t.matches?.('[data-lamobra]')) return; const s = P().slides[+t.dataset.lamobra];
  s.obraI = t.value === '' ? undefined : (t.value[0] === 'a' ? t.value : +t.value); if (s.obraI != null && !s.fonte) s.fonte = ''; save(); render(); });

/* ---------- 2. bordas e molduras (qualquer modelo) ---------- */
const BORDAS = [['', 'Sem borda'], ['fina', 'Fina'], ['dupla', 'Dupla'], ['grossa', 'Grossa'], ['passe', 'Passe-partout']];
const _desenharBorda = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  await _desenharBorda(cv, post, slot, escala, guia);
  if ((post.editadas || []).includes(String(slot))) return; const si = slotInfo(post, slot) || {}, b = si.borda ?? post.borda; if (!b) return;
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height, cor = si.corBorda || post.corBorda || '#f4ecdd', u = W / 1080;
  ctx.save(); ctx.strokeStyle = cor; ctx.fillStyle = cor;
  if (b === 'passe') { const m = 46 * u; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.fill('evenodd'); ctx.globalAlpha = .35; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5 * u; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); }
  else { const m = 34 * u, lw = { fina: 2, dupla: 1.6, grossa: 10 }[b] * u; ctx.lineWidth = lw; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); if (b === 'dupla') ctx.strokeRect(m + 12 * u, m + 12 * u, W - 2 * m - 24 * u, H - 2 * m - 24 * u); }
  ctx.restore();
};
const _painelBorda = painelCasa;
painelCasa = function (p) {
  const h = _painelBorda(p), si = slotInfo(p, mSlot) || {}, b = si.borda ?? '';
  const ctl = `<div style="margin-top:8px"><span class="rot">Borda</span><div class="linha" style="gap:6px">${BORDAS.map(([v, n]) => `<button class="mini ${b === v ? 'pri' : 'sec'}" data-borda="${v}">${n}</button>`).join('')}${b ? `<input type="color" data-corborda value="${esc(si.corBorda || '#f4ecdd')}" title="Cor da borda" style="width:44px;padding:2px">` : ''}</div></div>`;
  return h.replace('<div class="linha" style="margin-top:4px"><button', ctl + '<div class="linha" style="margin-top:4px"><button');
};
document.addEventListener('click', e => { const b = e.target.closest('[data-borda]'); if (!b) return; const si = slotInfo(P(), mSlot); si.borda = b.dataset.borda || undefined; save(); render(); });
document.addEventListener('input', e => { if (!e.target.matches?.('[data-corborda]')) return; slotInfo(P(), mSlot).corBorda = e.target.value; save(); redesenhar(); });

/* ---------- 3. a mesma lâmina em toda parte ---------- */
const sigLam = (p, slot) => { const s = slotInfo(p, slot) || {}; return JSON.stringify([s.texto, s.rotulo, s.autor, s.casa, s.corCasa, s.fonte, s.obraI, s.quadro, s.layout, s.borda, s.corBorda, s.pb, p.casa, p.corCasa, p.obraFixa, p.base, p.corFundo]); };
/* Ateliê → Montagem: a lâmina que ele está editando é a que a Montagem mostra */
document.addEventListener('focusin', e => { const t = e.target.closest?.('.slide')?.querySelector('[data-sl]'); if (t && view === 'atelie') mSlot = +t.dataset.sl; });
/* a prévia nunca mostra uma arte velha: se a lâmina mudou depois da edição, mostra a lâmina atual */
const _desenharSig = desenhar;
desenhar = async function (cv, post, slot, escala = 1, guia = false) {
  const ed = (post.editadas || []).includes(String(slot)), velha = ed && post.sigArte?.[slot] && post.sigArte[slot] !== sigLam(post, slot);
  if (ed && !velha) { const im = await getImg(`img:${post.id}:${slot}:arte`); if (im) { const [W0, H0] = FMT[typeof slot === 'number' ? 'slide' : slot]; cv.width = Math.round(W0 * escala); cv.height = Math.round(H0 * escala); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); return; } }
  if (!velha) return _desenharSig(cv, post, slot, escala, guia);
  const p2 = { ...post, editadas: post.editadas.filter(x => x !== String(slot)) }; return _desenharSig(cv, p2, slot, escala, guia);
};
/* base do editor = a lâmina como está; objetos acrescentados por ele são preservados */
const NOMES_BASE = ['Fundo', 'Fundo (faixa)', 'Obra', 'Cartão', 'Faixa', 'Rótulo', 'Texto', 'Autor', 'Arte da lâmina'];
const ehBase = c => c.base || (!c.extra && NOMES_BASE.includes(c.nome));
async function baseDaLamina(post, slot) {
  const m = casaModelo(post, slot);
  let d = ['faixa', 'cartao', 'citacao'].includes(m) ? await docCasa(post, slot) : null;
  if (!d) { const [W, H] = FMT[typeof slot === 'number' ? 'slide' : slot], cv = document.createElement('canvas'); const p2 = { ...post, editadas: [] };
    await desenhar(cv, p2, slot, 1); d = { W, H, camadas: [{ id: edId(), t: 'img', nome: 'Arte da lâmina', src: cv.toDataURL('image/jpeg', .95), x: W / 2, y: H / 2, s: 1, rot: 0, aj: {}, vis: true }] }; }
  d.camadas.forEach(c => (c.base = true)); return d;
}
abrirEditor = (prev => async function (post, slot) {
  const k = `arte:${post.id}:${slot}`, velho = await kvGet(k), ed = (post.editadas || []).includes(String(slot));
  if (!velho || !ed || post.sigArte?.[slot] !== sigLam(post, slot)) {
    const d = await baseDaLamina(post, slot);
    if (velho && ed) d.camadas.push(...velho.camadas.filter(c => !ehBase(c)).map(c => ({ ...c, extra: true })));
    await kvSet(k, d);
  }
  return prev(post, slot);
})(abrirEditor);
/* tudo o que ele acrescenta no editor fica marcado como "dele" */
const _addSrcArte = typeof addImagemSrc === 'function' ? addImagemSrc : null;
if (_addSrcArte) addImagemSrc = async function (...a) { const r = await _addSrcArte.apply(this, a); const c = ED?.doc.camadas[ED.sel]; if (c && !c.base) c.extra = true; return r; };
/* concluir: salva, lembra o estado da lâmina e volta à Montagem na mesma lâmina */
salvarArte = (prev => async function () {
  const p = ED.post, s = ED.slot; ED.doc.camadas.forEach(c => { if (!c.base) c.extra = true; });
  p.sigArte = { ...(p.sigArte || {}), [s]: sigLam(p, s) };
  await prev(); mSlot = s; if (view !== 'montagem') ir('montagem'); else render();
})(salvarArte);

/* ---------- 4. editor: botões claros ---------- */
const _painelEdArte = painelEd;
painelEd = function () {
  _painelEdArte(); const el = $('#edPainel'); if (!el || !ED || ED.aba === 'mover' || el.querySelector('.edpronto')) return;
  el.insertAdjacentHTML('afterbegin', '<button class="edpronto mini pri" data-ed="aba" data-k="mover" style="width:100%;margin-bottom:10px">✓ Pronto, voltar à arte</button>');
};
const _montaEdArte = montaEditor;
montaEditor = function () { _montaEdArte(); const b = $('#editor [data-ed="concluir"]'); if (b) b.textContent = '✓ Concluir e voltar'; const t = $('#editor .edtit'); if (t && typeof ED.slot === 'number') t.textContent = 'Lâmina ' + (ED.slot + 1); };
