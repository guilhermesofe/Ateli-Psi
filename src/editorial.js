/* Ateliê Psi · Editorial (passo 1 do Criar)
   Topo: formato, nº de lâminas, tom, fechamento da legenda e a ideia (com pílulas de temas e mitos).
   Meio: trilhos horizontais que se atualizam sozinhos enquanto ele escreve: frases para as lâminas,
         trechos dos livros (com fonte) e ideias para a legenda. Clicar em "Inserir no texto" leva o
         trecho para a caixa onde está o cursor, e ele edita à vontade.
   Base: uma caixa por lâmina (adicionar, duplicar, excluir) e a legenda numa caixa própria.
   O texto do post continua sendo a soma das lâminas (um parágrafo por lâmina), então todo o resto
   do programa (temas, obras, montagem) segue funcionando igual. */
const FECHOS = { pergunta: 'Pergunta aberta', silencio: 'Silêncio / aforismo', nota: 'Nota de curadoria', livre: 'Livre' };
const TONS_ED = { auto: 'Automático', reflexivo: 'Contemplativo', acolhedor: 'Acolhedor', clinico: 'Clínico', provocativo: 'Filosófico / afiado', poetico: 'Poético', didatico: 'Didático' };
let ED_SUG = { chave: '', dados: null, carregando: false }, edFoco = null, edTimer = 0;

const SEP_LAM = '\n---\n', lamsDoTexto = t => (/\n\s*-{3,}\s*(\n|$)/.test(t || '') ? (t || '').split(/\n\s*-{3,}\s*(?:\n|$)/) : (t || '').split(/\n\s*\n/)).map(x => x.trim()).filter(Boolean);
const lamsDe = p => { if (!Array.isArray(p.edLams)) p.edLams = lamsDoTexto(p.texto); if (!p.edLams.length) p.edLams = ['']; if (p.formato === 'unico') p.edLams = [p.edLams.join('\n\n')]; return p.edLams; };
function edSync(p, refazSlides) {
  p.texto = lamsDe(p).map(x => x.trim()).filter(Boolean).join(p.formato === 'unico' ? '\n\n' : SEP_LAM);
  const t = document.getElementById('texto'); if (t) t.value = p.texto;
  if (p.slides?.length && p.formato !== 'unico') {
    if (refazSlides) {
      const base = p.slides[p.slides.length - 1] || {};
      p.slides = p.edLams.map((x, i) => p.slides[i] ? { ...p.slides[i], texto: x } : { ...JSON.parse(JSON.stringify(base)), tipo: 'Lâmina ' + (i + 1), texto: x, cena: '' });
      p.slides.forEach((s, i) => s.tipo = /^Lâmina \d+$/.test(s.tipo || '') || !s.tipo ? 'Lâmina ' + (i + 1) : s.tipo);
    } else p.edLams.forEach((x, i) => { if (p.slides[i]) p.slides[i].texto = x; });
  } else if (p.slides?.length && p.formato === 'unico') p.slides[0].texto = p.edLams[0];
  save();
}

/* ===== o motor: lê o todo (ideia + todas as lâminas) e propõe frases, trechos e legenda ===== */
async function edMotor(p) {
  const I = intDe(p), base = [I.desc, I.pens, p.texto].filter(Boolean).join('. ').trim();
  const chave = [base, I.tom, p.fecho, p.formato, (typeof LIVROS !== 'undefined' && LIVROS) ? LIVROS.length : 0].join('|');
  if (ED_SUG.chave === chave && ED_SUG.dados) return ED_SUG.dados;
  if (base.length < 8) return (ED_SUG = { chave, dados: null }).dados;
  const x = typeof expandeBusca === 'function' ? expandeBusca(base) : { temas: [] };
  const temas = [...new Set([...(x.temas || []), ...analisar(base).temas.map(t => t.k)])].slice(0, 4), t0 = temas[0];
  const frases = [], trechos = [], leg = [];
  /* livros do Arthur (com página) */
  try { await carregaLivros(); if (LIVROS.length) { const R = await buscarTema(base.slice(0, 900));
    for (const r of R.trechos.slice(0, 14)) {
      const ref = refLivro(r.d.l, { l: r.d.l, i: r.d.i, ini: r.d.a + 1 }).txt;
      const f1 = frasesDoTrecho(r.d, R.pesos, 1)[0]; if (f1 && f1.split(/\s+/).length <= 30) frases.push({ f: f1, ref, k: 'livro' });
      const f3 = frasesDoTrecho(r.d, R.pesos, 3).join(' '); if (f3 && trechos.length < 10) trechos.push({ f: f3, ref, k: 'livro' });
    } } } catch (e) { }
  /* citações conferidas */
  const cits = todasCitacoes().filter(c => c[6].split(' ').some(k => temas.includes(k)));
  cits.forEach(c => (c[0].split(/\s+/).length <= 30 ? frases : trechos).push({ f: c[0], ref: refCit(c), k: 'cit' }));
  /* o cotidiano e os conceitos (equivalências clínicas) */
  temas.forEach(k => (COTIDIANO[k] || []).slice(0, 2).forEach(f => frases.push({ f, ref: 'Do cotidiano · ' + (TEMAS[k]?.n || k), k: 'cot' })));
  const conc = JUNG_CONCEITOS.filter(c => c[1].split(' ').some(k => temas.includes(k))).slice(0, 4);
  conc.forEach(c => trechos.push({ f: `${c[0]}: ${c[2]}`, ref: 'Jung · ' + c[3], k: 'conc' }));
  /* legenda: desenvolvimento + o fechamento escolhido */
  conc.slice(0, 2).forEach(c => leg.push({ f: `Na psicologia de Jung, isso se aproxima do que ele chamou de ${c[0].toLowerCase().replace(/\s*\(.*\)/, '')}: ${c[2].charAt(0).toLowerCase() + c[2].slice(1)}`, ref: 'Desenvolvimento', k: 'dev' }));
  temas.slice(0, 2).forEach(k => (COTIDIANO[k] || []).slice(2, 3).forEach(f => leg.push({ f, ref: 'Desenvolvimento', k: 'dev' })));
  const fecho = ''; /* sem fechamento automático: o Arthur escreve o dele (17/12) */
  if (fecho === 'pergunta') [...new Set([...temas.flatMap(k => TEMAS[k]?.perg || []), ...conc.map(c => c[4])])].slice(0, 4).forEach(f => leg.push({ f, ref: 'Fechamento · pergunta', k: 'fim' }));
  if (fecho === 'silencio') frases.filter(o => o.f.split(/\s+/).length <= 18).slice(0, 4).forEach(o => leg.push({ f: o.f, ref: 'Fechamento · aforismo · ' + o.ref, k: 'fim' }));
  if (fecho === 'nota') { const ob = (p.obras || []).map(i => OBRAS[i]).filter(Boolean)[0]; if (ob) leg.push({ f: `Nota de curadoria: “${ob[0]}”, de ${ob[1]} (${ob[2]}).`, ref: 'Fechamento · nota', k: 'fim' }); const rs = typeof ramosDoTexto === 'function' ? ramosDoTexto(p) : []; if (rs[0]) leg.push({ f: `Nota de curadoria: ${rs[0].r.nome.split(':')[0]}. ${rs[0].r.d}`, ref: 'Fechamento · nota', k: 'fim' }); }
  if (typeof CTA_INT !== 'undefined') leg.push({ f: CTA_INT[I.int] || CTAS[0], ref: 'Convite', k: 'cta' });
  const un = a => { const v = new Set(); return a.filter(o => { const n = normT(o.f).slice(0, 60); if (v.has(n) || normT(p.texto || '').includes(n.slice(0, 40))) return false; v.add(n); return true; }); };
  return (ED_SUG = { chave, dados: { frases: un(frases).slice(0, 14), trechos: un(trechos).slice(0, 12), leg: un(leg).slice(0, 10), temas } }).dados;
}

/* sugestão que é citação de livro: na legenda vai entre aspas e a fonte vai para as Referências ('tl' = trecho da Biblioteca; ficava sem fonte) */
const ehCitacao = o => ['livro', 'cit', 'tl'].includes(o.k);
const entreAspas = f => '“' + String(f).trim().replace(/^["“](.*)["”]$/s, '$1') + '”';
const cartaoEd = (o, i, tipo) => `<div class="edcard"><p title="${esc(o.f)}">${esc(o.f)}</p><span class="peq mut" title="${esc(o.ref)}">${esc(o.ref)}</span><div class="eddest"><button class="mini" data-edins="${tipo}:${i}" data-dest="lam" title="Inserir numa lâmina (escolha qual)">Lâmina ▾</button><button class="mini sec" data-edins="${tipo}:${i}" data-dest="leg" title="Inserir no fim da legenda">Usar na legenda</button>${P()?.caminho === 'gemini' ? `<button class="mini sec" data-edins="${tipo}:${i}" data-dest="gem" title="Inserir no roteiro da imagem para o Gemini">Gemini</button>` : ''}</div>${edUsos(o)}</div>`;
const edUsos = o => { const p = P(), u = []; if (!p || !o?.f) return ''; const f = o.f.slice(0, 40); lamsDe(p).forEach((t, i) => t.includes(f) && u.push('Lâmina ' + (i + 1))); if ((p.legenda || '').includes(f)) u.push('Legenda'); if ((p.conceitoGem || '').includes(f)) u.push('Gemini'); return u.length ? `<span class="edusos">✓ ${u.join(' · ')}</span>` : ''; };
const trilhoEd = (tit, arr, tipo) => arr?.length ? `<div class="edtrilho"><div class="edtt"><b>${tit}</b>${arr.length > 6 ? `<button class="mini sec" data-edrola="1">Ver todos (${arr.length})</button>` : ''}</div><div class="edfaixa">${arr.map((o, i) => cartaoEd(o, i, tipo)).join('')}</div></div>` : '';
async function edPinta() {
  const box = document.getElementById('edTrilhos'), p = P(); if (!box || !p) return;
  const temLivros = typeof LIVROS !== 'undefined' && LIVROS?.length;
  if ((!ED_SUG.dados || ED_SUG.chave.split('|')[0] !== [intDe(p).desc, intDe(p).pens, p.texto].filter(Boolean).join('. ').trim()) && !(box.querySelector('.edtrilho, .edcard') && (intDe(p).desc || p.texto))) box.innerHTML = `<p class="peq mut">${(intDe(p).desc || p.texto) ? 'Lendo seus livros…' : 'Escreva a ideia acima ou clique num tema: as sugestões aparecem aqui sozinhas.'}</p>`;
  const D = await edMotor(p); if (document.getElementById('edTrilhos') !== box) return;
  if (!D) return;
  box.innerHTML = trilhoEd('Frases para as lâminas', D.frases, 'frases') + trilhoEd('Trechos', D.trechos, 'trechos') + trilhoEd('Para a legenda', D.leg, 'leg')
;
}
const edAgenda = () => { clearTimeout(edTimer); edTimer = setTimeout(edPinta, 900); };

/* ===== a tela ===== */
function painelEditorial(p) {
  const I = intDe(p), lams = lamsDe(p), car = p.formato !== 'unico';
  const pil = [...new Set([...(p.temas || []), ...Object.keys(TEMAS)])].slice(0, 10);
  const rs = typeof ramosDoTexto === 'function' && TAX ? ramosDoTexto(p, 3) : [];
  return `<div class="edtopo">
      <div class="linha" style="gap:6px">
        ${car ? `<span class="peq mut">Lâminas</span><button class="mini sec" data-edlam="menos" ${lams.length < 2 ? 'disabled' : ''}>−</button><b>${lams.length}</b><button class="mini sec" data-edlam="mais">+</button>` : ''}
      </div>
      <input id="edIdeia" value="${esc(I.desc || '')}" placeholder="A ideia ou a situação (ex.: o cansaço de quem cuida de todo mundo)" style="margin-top:8px">
      <div class="linha edpil">${pil.map(k => TEMAS[k] ? `<button class="chip x" data-edpil="${esc(TEMAS[k].n)}">${esc(TEMAS[k].n)}</button>` : '').join('')}${rs.map(x => `<button class="chip x" data-edpil="${esc(x.r.nome.split(/[:(]/)[0].trim())}" title="${esc(x.r.d)}">✦ ${esc(x.r.nome.split(/[:(]/)[0].trim())}</button>`).join('')}</div>
    </div>
    <div id="edTrilhos" class="edtrilhos"></div>
    <div class="edlams${car ? ' car' : ''}">${lams.map((t, i) => `<div class="edlam"><div class="edlh"><b>${car ? 'Lâmina ' + (i + 1) + (i === 0 ? ' · capa' : '') : 'Texto da imagem'}</b>${car ? `<span class="linha">${i > 0 ? `<button class="mini sec" data-edlam="sobe" data-i="${i}" title="Mover para antes">←</button>` : ''}${i < lams.length - 1 ? `<button class="mini sec" data-edlam="desce" data-i="${i}" title="Mover para depois">→</button>` : ''}<button class="mini sec" data-edlam="dup" data-i="${i}" title="Duplicar">⧉</button>${lams.length > 1 ? `<button class="mini sec" data-edlam="del" data-i="${i}" title="Excluir">✕</button>` : ''}</span>` : ''}</div><canvas class="edprev" data-prev="${i}" width="216" height="270" title="Prévia da lâmina"></canvas><textarea rows="${car ? 4 : 4}" data-edtx="${i}" spellcheck="true" lang="pt-BR" placeholder="${i === 0 ? 'A frase da capa…' : 'Continue…'}">${esc(t)}</textarea><div class="edcont peq mut" data-cont="${i}">${t.length} caracteres</div></div>`).join('')}
      ${car ? '<button class="edmais" data-edlam="mais" title="Adicionar lâmina">＋<span>Adicionar lâmina</span></button>' : ''}</div>
    
    <div class="edlam" style="margin-top:10px"><div class="edlh"><b>Legenda do Instagram</b><span class="linha"></span></div><textarea id="edLeg" rows="5" spellcheck="true" lang="pt-BR" placeholder="A legenda aparece aqui; escreva ou insira trechos.">${esc(p.legenda || '')}</textarea></div>`;
}
const _atelieEd = V.atelie;
V.atelie = () => {
  let h = _atelieEd(); const p = P(); if (!p) return h;
  /* a antiga "Ajuda com a legenda" vira o topo do Editorial */
  h = h.replace(/<details class="intencao"[\s\S]*?<\/details>/, '');
  h = h.replace(/<textarea id="texto"([^>]*)>([\s\S]*?)<\/textarea>/, (m, a, t) => `<textarea id="texto"${a} hidden>${t}</textarea>${painelEditorial(p)}`);
  return h.replace('data-act="analisar">Extrair temas e obras</button>', 'data-act="analisar">Escolher obra →</button>');
};
const _renderEd = render;
render = async function () { const r = await _renderEd.apply(this, arguments); if (view === 'atelie' && document.getElementById('edTrilhos')) edPinta(); return r; };

/* montar não apaga a legenda que ele escreveu; o fechamento escolhido entra na legenda automática */
const _montarEd = montar;
montar = function (p, ...r) { const leg = p.legendaManual ? p.legenda : null; const x = _montarEd.call(this, p, ...r); if (leg != null) p.legenda = leg; if (p.edLams && p.slides?.length && p.formato !== 'unico') p.edLams = p.slides.map(s => s.texto); return x; };
const _legEd = gerarLegenda;
gerarLegenda = function (post) {
  let s = _legEd(post); const perg = TEMAS[post.temas?.[0]]?.perg?.[0];
  if (perg) s = s.replace(perg + '\n\n', ''); /* sem fechamento automático (17/12) */
  /* o trecho escolhido entra uma vez só, entre aspas; a fonte fica nas Referências (saía repetido: uma vez com a fonte ao lado e outra com ela embaixo) */
  const c = post.citacao; if (c?.texto) {
    const cru = '“' + c.texto + '”', bl = [c.ref ? cru + ' (' + c.ref + ')' : '', c.ref ? cru + '\n(' + c.ref + ')' : '', c.ref ? cru + '\n— ' + c.ref : '', cru].filter(Boolean);
    let ps = s.split('\n\n'), ja = false;
    ps = ps.filter(x => { if (!bl.includes(x.trim())) return true; if (ja) return false; return (ja = true); }).map(x => bl.includes(x.trim()) ? entreAspas(c.texto) : x);
    s = ps.join('\n\n');
  }
  return comRefs(s, post);
};
/* referências no fim da legenda, simples (Autor, Obra), antes das hashtags */
function comRefs(s, post) {
  const velhas = ((s.match(/Referências:[ \t]*\n((?:(?!#)[^\n]+\n?)*)/) || [])[1] || '').split('\n').map(r => r.replace(/^[•\-]\s*/, '').replace(/\.$/, '').trim()).filter(Boolean);
  s = s.replace(/\n*Referências:[ \t]*\n(?:(?!#)[^\n]+\n?)*/, '\n\n');
  /* obras usadas no post também vão para as Referências (Arthur, 17/12): saem da linha "Arte:" */
  const ano = a => a ? ` (${a})` : '', obras = [
    ...(post.obras || []).map(i => OBRAS[i]).filter(Boolean).map(o => `"${o[0]}", de ${o[1]}${ano(o[2])}`),
    ...(post.ampRefs || []).map(r => typeof AMP !== 'undefined' && AMP[r?.i ?? r]).filter(Boolean).map(o => `"${o.t}", de ${o.artista || o.a || ''}${ano(o.ano)}`),
    ...(post.obrasExt || []).map(e => `"${e.titulo}", de ${e.artista}${ano(e.ano)}`)].map(r => r.replace(/, de \(/, ' (').replace(/, de $/, ''));
  /* imagem do Gemini que não se inspira na obra: a obra não é creditada */
  if (typeof semObra === 'function' && semObra(post) !== post) { const tira = new Set(obras.map(o => o.replace(/[“”"]/g, '').trim().toLowerCase())); velhas.splice(0, velhas.length, ...velhas.filter(r => !tira.has(r.replace(/[“”"]/g, '').trim().toLowerCase()))); obras.length = 0; }
  if (post.caminho !== 'gemini') s = s.replace(/\n*Arte: [^\n]*\n?/, '\n\n');
  const cit = post.citacao?.ref ? [post.citacao.ref] : [];
  const norm = r => r.replace(/[“”"]/g, '').replace(/\.$/, '').trim().toLowerCase();
  const rs = [...new Set([...velhas, ...cit, ...(post.fontesEd || []).flatMap(r => String(r).split(/;\s*/)).map(r => r.trim())].filter(r => r && !/^(Do cotidiano|Desenvolvimento)/.test(r)))];
  for (const o of obras) if (!rs.some(r => norm(r) === norm(o))) rs.push(o);
  { const vistos = new Set(); for (let i = 0; i < rs.length; i++) { const k = norm(rs[i]); if (vistos.has(k)) rs.splice(i--, 1); else vistos.add(k); } }
  if (!rs.length) return s.replace(/\n{3,}/g, '\n\n').trim();
  const bloco = 'Referências:\n' + rs.map(r => /[.!?]$/.test(r) ? r : r + '.').join('\n'), m = s.search(/\n\s*#/);
  return (m >= 0 ? s.slice(0, m).trim() + '\n\n' + bloco + '\n\n' + s.slice(m).trim() : s.trim() + '\n\n' + bloco).replace(/\n{3,}/g, '\n\n');
}

/* trecho da Biblioteca, de foto ou do tema: entra igual ao da Sugestão (aspas no texto, fonte nas Referências, antes da assinatura).
   Um segundo trecho se soma ao primeiro; antes ele tomava o lugar do outro, ou caía depois das Referências. */
function citaNaLegenda(s, texto) {
  const q = normT(texto); if (q.trim() && normT(s).includes(q.slice(0, -1).trim())) return s;
  const ms = [/\n\s*—\s/, /\n\s*Arte:/, /\n\s*Referências:/, /\n\s*#/].map(r => s.search(r)).filter(x => x >= 0), i = ms.length ? Math.min(...ms) : s.length;
  return (s.slice(0, i).trimEnd() + '\n\n' + entreAspas(texto) + (i < s.length ? '\n\n' + s.slice(i).trimStart() : '')).trim();
}
poeCitacao = function (post, texto, ref) {
  post.citacao = { texto, ref }; if (ref) post.fontesEd = [...new Set([...(post.fontesEd || []), ref])];
  if (!(post.legenda || '').trim()) { post.legenda = gerarLegenda(post); return; }
  post.legenda = comRefs(citaNaLegenda(post.legenda, texto), post); post.legendaManual = true;
};

/* ===== eventos ===== */
let edFocoT = 0;
document.addEventListener('focusin', e => { if (e.target.matches?.('[data-edtx], #edLeg')) { edFoco = e.target; edFocoT = Date.now(); } });
document.addEventListener('click', e => { if (!e.target.closest('.edmenu, [data-dest="lam"]')) document.querySelector('.edmenu')?.remove(); });
document.addEventListener('input', e => {
  const t = e.target, p = P(); if (!p) return;
  if (t.dataset?.edtx !== undefined) { lamsDe(p)[+t.dataset.edtx] = t.value; edSync(p); return edAgenda(); }
  if (t.id === 'edLeg') { p.legenda = t.value; p.legendaManual = true; return save(); }
  if (t.id === 'edGem') { p.conceitoGem = t.value; return save(); }
  if (t.id === 'edIdeia') { intDe(p).desc = t.value; save(); return edAgenda(); }
});
document.addEventListener('change', e => {
  const t = e.target, p = P(); if (!p) return;
  if (t.id === 'edTom') { intDe(p).tom = t.value; S.perfil.ultTom = t.value; save(); return edPinta(); }
  if (t.id === 'edFecho') { p.fecho = t.value; if (!p.legendaManual && p.temas?.length) p.legenda = gerarLegenda(p); save(); return render(); }
});
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-edlam],[data-edins],[data-edrola],[data-edpil],[data-edleg]'); if (!b) return; const p = P(); if (!p) return;
  if (b.dataset.edrola) { const f = b.closest('.edtrilho').querySelector('.edfaixa'), t = f.classList.toggle('todos'); b.textContent = t ? 'Ver menos' : 'Ver todos (' + f.children.length + ')'; return; }
  if (b.dataset.edpil) { const I = intDe(p); I.desc = (I.desc ? I.desc.replace(/[.\s]+$/, '') + ', ' : '') + b.dataset.edpil.toLowerCase(); save(); const i = $('#edIdeia'); if (i) i.value = I.desc; return edPinta(); }
  if (b.dataset.edleg === 'refaz') { delete p.legendaManual; if (p.temas?.length) p.legenda = gerarLegenda(p); save(); return render(); }
  if (b.dataset.edins) {
    const [tipo, i] = b.dataset.edins.split(':'), o = ED_SUG.dados?.[tipo]?.[+i]; if (!o) return;
    const dest = b.dataset.dest || (tipo === 'leg' ? 'leg' : 'lam');
    if (dest === 'gem') { if (p.caminho !== 'gemini') return toast('O roteiro do Gemini é usado só no caminho "Produzir no Gemini" (passo Arte)');
      const ref = o.ref && ehCitacao(o) ? ` (${o.ref})` : ''; p.conceitoGem = ((p.conceitoGem || '').trim() + '\n' + o.f + ref).trim(); save(); render(); return toast('Inserido nos conceitos da imagem (passo Arte → ② Roteiro)'); }
    if (dest === 'lam' && !b.dataset.lam) { /* menu: qual lâmina? (atalho: lâmina com o cursor) */
      if (edFoco && document.body.contains(edFoco) && edFoco.dataset.edtx !== undefined && Date.now() - (edFocoT || 0) < 15000) b.dataset.lam = edFoco.dataset.edtx;
      else { document.querySelector('.edmenu')?.remove(); const m = document.createElement('div'); m.className = 'edmenu';
        m.innerHTML = lamsDe(p).map((t, i) => `<button data-edins="${b.dataset.edins}" data-dest="lam" data-lam="${i}">Lâmina ${i + 1}${i === 0 ? ' · capa' : ''}<small>${esc((t || 'vazia').slice(0, 28))}</small></button>`).join('') + (p.formato !== 'unico' ? `<button data-edins="${b.dataset.edins}" data-dest="lam" data-lam="nova">+ Nova lâmina</button>` : '');
        const r = b.getBoundingClientRect(); m.style.left = r.left + 'px'; m.style.top = (r.bottom + 4) + 'px'; document.body.appendChild(m); return; }
    }
    document.querySelector('.edmenu')?.remove();
    if (b.dataset.lam === 'nova') { lamsDe(p).push(''); edSync(p, true); await render(); b.dataset.lam = lamsDe(p).length - 1; }
    let alvo = dest === 'leg' ? $('#edLeg') : $$('[data-edtx]')[+(b.dataset.lam ?? 0)];
    const lamIdx = b.dataset.lam; delete b.dataset.lam; if (lamIdx != null) alvo = $$('[data-edtx]')[+lamIdx];
    if (!alvo) return;
    if (alvo.id === 'edLeg') { const v = alvo.value, ms = [v.search(/\n\s*—\s/), v.search(/\n\s*Arte:/), v.search(/\n\s*#/)].filter(x => x >= 0), pos = ms.length ? Math.min(...ms) : v.length; alvo.focus(); alvo.setSelectionRange(pos, pos); }
    const ini = alvo.selectionStart ?? alvo.value.length, fim = alvo.selectionEnd ?? ini, antes = alvo.value.slice(0, ini), sep = antes && !/\s$/.test(antes) ? (alvo.id === 'edLeg' ? '\n\n' : ' ') : '';
    alvo.setRangeText(sep + (alvo.id === 'edLeg' && ehCitacao(o) ? entreAspas(o.f) : o.f) + (alvo.id === 'edLeg' && ini < alvo.value.length ? '\n' : ''), ini, fim, 'end'); alvo.dispatchEvent(new Event('input', { bubbles: true })); alvo.focus();
    if (ehCitacao(o)) { p.fontesEd = [...new Set([...(p.fontesEd || []), o.ref])]; const lg = $('#edLeg'); if (lg) { lg.value = comRefs(lg.value, p); lg.dispatchEvent(new Event('input', { bubbles: true })); } else p.legenda = comRefs(p.legenda || '', p); save(); }
    alvo.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); const cx = alvo.closest('.edlam') || alvo; cx.classList.remove('edflash'); void cx.offsetWidth; cx.classList.add('edflash');
    return toast(alvo.id === 'edLeg' ? 'Inserido na legenda' : `Inserido na Lâmina ${+alvo.dataset.edtx + 1}. Edite à vontade.`);
  }
  const L = lamsDe(p), a = b.dataset.edlam, i = +b.dataset.i;
  if (a === 'mais') L.push(''); if (a === 'menos' && L.length > 1) L.pop();
  if (a === 'dup') { L.splice(i + 1, 0, L[i]); if (p.slides?.[i]) { const n = p.slides.length; p.slides.splice(i + 1, 0, JSON.parse(JSON.stringify(p.slides[i]))); await moveImagens(p, Array.from({ length: n + 1 }, (_, k) => k <= i ? k : k === i + 1 ? null : k - 1)); } }
  if (a === 'sobe' || a === 'desce') { /* troca a ordem: leva junto o texto, o modelo e a imagem própria da lâmina */
    const j = a === 'sobe' ? i - 1 : i + 1; if (j < 0 || j >= L.length) return;
    [L[i], L[j]] = [L[j], L[i]];
    if (p.slides?.[i] && p.slides?.[j]) [p.slides[i], p.slides[j]] = [p.slides[j], p.slides[i]];
    await moveImagens(p, (p.slides || []).map((_, k) => k === i ? j : k === j ? i : k));
    edSync(p, true); return render().then(() => $$('[data-edtx]')[j]?.focus());
  }
  if (a === 'del' && L.length > 1) { if ((L[i] || '').trim() && !confirm(`Excluir a lâmina ${i + 1}?`)) return; L.splice(i, 1);
    if (p.slides?.length > i) { const n = p.slides.length; p.slides.splice(i, 1); await moveImagens(p, Array.from({ length: n - 1 }, (_, k) => k < i ? k : k + 1)); } }
  edSync(p, true); render().then(() => { if (a === 'mais') [...$$('[data-edtx]')].pop()?.focus(); });
});
/* ao trocar de formato, as lâminas se juntam (post único) ou se separam (carrossel) */
document.addEventListener('click', e => { const b = e.target.closest('[data-act="formato"]'); if (!b) return; const p = P(); if (!p) return; const v = b.dataset.v;
  if (v === 'unico') p.edLams = [lamsDe(p).join('\n\n')]; else p.edLams = lamsDoTexto(p.texto); }, true);
