/* Ateliê Psi · tela Jung: biblioteca local com busca de frases, conceitos, obras, emoções e citações */

/* ============ biblioteca local (livros do próprio Arthur, nunca saem do PC) ============ */
let LIVROS = null;               // [{id, titulo, vol, edicao, ano, offset, tipo, paginas}]
const TXT = new Map();           // id -> [texto da página]
const TXTN = new Map();          // id -> [texto normalizado 1:1]
let jAba = 'buscar', jQ = '', jRes = null, jEstado = '', jFiltro = '';
const normUm = s => { let o = ''; for (const c of s) { const d = c.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')[0] || ' '; o += /[a-z0-9]/.test(d) ? d : ' '; } return o; };
async function carregaLivros() { if (!LIVROS) LIVROS = (await kvGet('jung:livros')) || []; return LIVROS; }
/* pasta Documentos › Ateliê Psi › Biblioteca: tudo o que estiver lá é indexado sozinho */
let sincronizando = false;
async function sincronizarPasta(avisar) {
  if (!T?.core || sincronizando) return; sincronizando = true;
  try {
    await carregaLivros();
    const arqs = await T.core.invoke('listar_biblioteca');
    const novos = arqs.filter(a => !LIVROS.some(l => l.arquivo === a.nome && l.tamanho === a.tamanho));
    if (novos.length) {
      toast(`Biblioteca: indexando ${novos.length} livro(s)…`);
      await importarLivros(novos.map(a => ({ name: a.nome, size: a.tamanho, arrayBuffer: async () => { const b = atob(await T.core.invoke('ler_biblioteca', { nome: a.nome })); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; } })));
    } else if (avisar) toast('Biblioteca em dia: nenhum livro novo na pasta');
  } catch (er) { if (avisar) toast('Não consegui ler a pasta Biblioteca'); }
  sincronizando = false;
}
async function textoLivro(id) {
  if (!TXT.has(id)) { const t = (await kvGet('jung:txt:' + id)) || []; TXT.set(id, t); TXTN.set(id, t.map(normUm)); }
  return TXT.get(id);
}
async function lerPDF(buf, prog) {
  const pdfjs = await import('./vendor/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('vendor/pdf.worker.min.mjs', location.href).href;
  const doc = await pdfjs.getDocument({ data: buf }).promise; const out = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const c = await (await doc.getPage(i)).getTextContent();
    out.push(c.items.map(it => it.str + (it.hasEOL ? '\n' : ' ')).join('').replace(/[ \t]+/g, ' ').replace(/-\n(?=[a-zà-ú])/g, ''));
    if (i % 20 === 0) prog(`Lendo página ${i} de ${doc.numPages}…`);
  }
  return out;
}
async function lerEPUB(buf) {
  const z = await JSZip.loadAsync(buf);
  const cont = await z.file('META-INF/container.xml').async('text');
  const opfPath = cont.match(/full-path="([^"]+)"/)[1]; const base = opfPath.replace(/[^/]*$/, '');
  const opf = new DOMParser().parseFromString(await z.file(opfPath).async('text'), 'application/xml');
  const man = {}; opf.querySelectorAll('manifest item').forEach(it => man[it.getAttribute('id')] = it.getAttribute('href'));
  const out = [];
  for (const r of opf.querySelectorAll('spine itemref')) {
    const f = z.file(decodeURIComponent(base + man[r.getAttribute('idref')])); if (!f) continue;
    const d = new DOMParser().parseFromString(await f.async('text'), 'text/html');
    d.querySelectorAll('p,div,h1,h2,h3,h4,li,br').forEach(e => e.append('\n'));
    const t = d.body?.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim(); if (t) out.push(t);
  }
  return out;
}
async function importarLivros(files) {
  await carregaLivros();
  for (const f of files) {
    const prog = m => { jEstado = `${f.name}: ${m}`; const el = $('#jEst'); if (el) el.textContent = jEstado; };
    try {
      prog('lendo…'); const buf = await f.arrayBuffer(); let pags, tipo;
      if (/\.pdf$/i.test(f.name)) { pags = await lerPDF(buf, prog); tipo = 'pdf'; }
      else if (/\.epub$/i.test(f.name)) { pags = await lerEPUB(buf); tipo = 'epub'; }
      else { const t = new TextDecoder().decode(buf); pags = t.includes('\f') ? t.split('\f') : t.match(/[\s\S]{1,3500}(\n|$)/g) || [t]; tipo = 'txt'; }
      const letras = pags.join('').replace(/\s/g, '').length;
      if (letras < 200) { toast(`${f.name}: sem texto (PDF escaneado como imagem). Use um PDF com texto ou passe OCR antes.`); continue; }
      const id = 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await kvSet('jung:txt:' + id, pags); TXT.set(id, pags); TXTN.set(id, pags.map(normUm));
      const nome = f.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ');
      const vol = (nome.match(/\b(?:OC|vol(?:ume)?\.?)\s*(\d{1,2}(?:\/\d)?)/i) || [])[1];
      const autor = /hillman/i.test(nome) ? 'James Hillman' : /kast/i.test(nome) ? 'Verena Kast' : /franz/i.test(nome) ? 'Marie-Louise von Franz' : /perera/i.test(nome) ? 'Sylvia Brinton Perera' : /stein/i.test(nome) ? 'Murray Stein' : 'C. G. Jung';
      IDX = null;
      LIVROS.push({ id, arquivo: f.name, tamanho: f.size, autor, titulo: nome, vol: vol ? 'OC ' + vol : '', edicao: '', ano: '', offset: 0, tipo, paginas: pags.length });
      await kvSet('jung:livros', LIVROS);
      toast(`${nome}: ${pags.length} ${tipo === 'epub' ? 'capítulos' : 'páginas'} indexados`);
    } catch (er) { toast(`Não consegui ler ${f.name}`); }
  }
  jEstado = ''; render();
}
/* busca: frase exata (ignorando acento e pontuação) e, se não houver, aproximada */
const PARE = new Set('que nao uma uns umas para por com sem dos das nos nas aos como mais mas ele ela eles elas isso esse essa este esta seu sua seus suas pelo pela entre sobre quando onde quem ser ter foi sao era tem the and of to in that is it not'.split(' '));
async function buscarFrase(q) {
  await carregaLivros();
  const qn = normUm(q).trim().replace(/\s+/g, ' '); const pal = qn.split(' ');
  const sig = [...new Set(pal.filter(w => w.length > 2 && !PARE.has(w)))];
  const res = [];
  for (const l of LIVROS) {
    const pg = await textoLivro(l.id), pn = TXTN.get(l.id);
    const rx = new RegExp(pal.map(w => w.replace(/[^a-z0-9]/g, '')).filter(Boolean).join('\\s+'), 'g');
    pn.forEach((t, i) => {
      let m, achou = false;
      while ((m = rx.exec(t))) { achou = true; res.push({ l, i, ini: m.index, fim: m.index + m[0].length, sc: 100 }); }
      if (achou || sig.length < 2) return;
      /* aproximada: janela de ~500 letras com a maior parte das palavras (radical de 5 letras) */
      const rad = sig.map(w => ' ' + w.slice(0, 5)); const tt = ' ' + t;
      const pres = rad.filter(r => tt.includes(r)); if (pres.length / rad.length < .6) return;
      let melhor = null;
      for (const r of pres) { let k = tt.indexOf(r); while (k >= 0) { const a = Math.max(0, k - 250), b = k + 250, jan = tt.slice(a, b); const n = rad.filter(x => jan.includes(x)).length; if (!melhor || n > melhor.n) melhor = { n, a, b }; k = tt.indexOf(r, k + 1); } }
      if (melhor && melhor.n / rad.length >= .6) res.push({ l, i, ini: melhor.a, fim: Math.min(t.length, melhor.b), sc: Math.round(100 * melhor.n / rad.length) - 5, aprox: true });
    });
  }
  /* citações embutidas e do Arthur */
  const cit = todasCitacoes().map(c => ({ c, sc: (() => { const cn = normUm(c[0]); if (cn.includes(qn)) return 100; const r = sig.filter(w => cn.includes(w.slice(0, 5))).length; return sig.length ? Math.round(100 * r / sig.length) : 0; })() })).filter(x => x.sc >= 60).sort((a, b) => b.sc - a.sc);
  const nd = NAO_DISSE.filter(x => { const xn = normUm(x[0]); return sig.length && sig.filter(w => xn.includes(w.slice(0, 5))).length / sig.length >= .6; });
  return { livros: res.sort((a, b) => b.sc - a.sc).slice(0, 40), cit, nd };
}
/* ============ busca por tema: o Arthur descreve, o programa acha trechos e frases ============ */
let IDX = null;
const raiz = w => w.slice(0, 6);
const toks = t => t.split(' ').filter(w => w.length > 2 && !PARE.has(w)).map(raiz);
function blocosPagina(t) {
  let partes = t.split(/\n(?=\s*\[\d{1,4}\]\s)/);
  if (partes.length < 2) partes = t.split(/\n\s*\n/);
  const out = []; let pos = 0;
  for (const p of partes) {
    const ini = t.indexOf(p, pos); pos = ini + p.length;
    if (p.length <= 1600) { if (p.trim().length > 80) out.push([ini, ini + p.length]); continue; }
    for (let a = 0; a < p.length; a += 900) { const b = Math.min(p.length, a + 1100); out.push([ini + a, ini + b]); }
  }
  return out;
}
async function montaIndice() {
  if (IDX) return IDX;
  await carregaLivros(); const docs = [], df = new Map();
  for (const l of LIVROS) {
    await textoLivro(l.id); const pn = TXTN.get(l.id);
    TXT.get(l.id).forEach((t, i) => { for (const [a, b] of blocosPagina(t)) {
      const tk = toks(pn[i].slice(a, b)); if (tk.length < 12) continue;
      const tf = new Map(); tk.forEach(w => tf.set(w, (tf.get(w) || 0) + 1)); tf.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1));
      docs.push({ l, i, a, b, tf, n: tk.length });
    } });
  }
  const med = docs.reduce((s, d) => s + d.n, 0) / (docs.length || 1);
  return (IDX = { docs, df, med });
}
function pontuaDocs(I, pesos, filtro) {
  const N = I.docs.length, k1 = 1.4, bb = .75, res = [];
  for (const d of I.docs) {
    if (filtro && !filtro(d)) continue;
    let sc = 0, cob = 0;
    for (const [w, pw] of pesos) { const f = d.tf.get(w); if (!f) continue; const idf = Math.log(1 + (N - I.df.get(w) + .5) / (I.df.get(w) + .5)); sc += pw * idf * f * (k1 + 1) / (f + k1 * (1 - bb + bb * d.n / I.med)); if (pw === 1) cob++; }
    if (sc > 0) res.push({ d, sc: sc * (1 + .25 * cob) });
  }
  return res.sort((a, b) => b.sc - a.sc);
}
function pesosDe(desc) {
  const x = expandeBusca(desc), pesos = new Map();
  toks(normUm(desc)).forEach(w => pesos.set(w, 1));
  x.termos.forEach(t => toks(normUm(t)).forEach(w => { if (!pesos.has(w)) pesos.set(w, .35); }));
  JUNG_CONCEITOS.filter(c => c[1].split(' ').some(k => x.temas.includes(k))).forEach(c => toks(normUm(c[0])).forEach(w => { if (!pesos.has(w)) pesos.set(w, .5); }));
  return { pesos, temas: x.temas };
}
const pesosTema = k => { const m = new Map(); termosDoTema(k).forEach(t => toks(normUm(t)).forEach(w => m.set(w, 1))); return m; };
async function buscarTema(desc) {
  const I = await montaIndice(); if (!I.docs.length) return { trechos: [], temas: [], pesos: new Map() };
  const { pesos, temas } = pesosDe(desc);
  const res = pontuaDocs(I, pesos);
  const max = res[0]?.sc || 1, vistos = new Set(), out = [];
  for (const r of res) { const k = r.d.l.id + ':' + r.d.i; if (vistos.has(k)) continue; vistos.add(k); out.push({ ...r, rel: Math.round(100 * r.sc / max) }); if (out.length >= 25) break; }
  /* macro: em que livros o tema mais aparece */
  const porLivro = new Map(); res.slice(0, 300).forEach(r => porLivro.set(r.d.l, (porLivro.get(r.d.l) || 0) + r.sc));
  return { trechos: out, temas, pesos, porLivro: [...porLivro].sort((a, b) => b[1] - a[1]).slice(0, 6) };
}
/* a frase mais forte de um trecho */
function frasesDoTrecho(d, pesos, n = 2) {
  const t = TXT.get(d.l.id)[d.i].slice(d.a, d.b);
  const fr = t.replace(/\[\d{1,4}\]/g, '').replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+["”»)]?/g) || [t];
  return fr.map(f => { const tk = toks(normUm(f)); let s = 0; tk.forEach(w => s += pesos.get(w) || 0); return [f.trim(), tk.length > 5 && tk.length < 70 ? s / Math.sqrt(tk.length) : 0]; })
    .filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
}
/* micro: para cada frase, o tipo de post e o tipo de obra adequados */
function paraPost(frase) {
  const np = frase.split(/\s+/).length, a = analisar(frase), temas = a.temas.map(t => t.k);
  const formato = /\?\s*$/.test(frase) ? ['story', 'Story com caixa de pergunta'] : np <= 18 ? ['unico', 'Post único (frase de impacto) ou capa de Reels'] : np <= 45 ? ['carrossel', 'Carrossel curto: a frase no 1º slide e o desdobramento nos seguintes'] : ['carrossel', 'Carrossel completo: destaques nos slides e o trecho inteiro na legenda'];
  const d = a.dirs[0], obras = sugerirObras(temas, d.base, d.toque, 3), simb = SIMBOLOS.find(s => s[2].split(' ').some(k => temas.includes(k)));
  return { formato, dir: d, temas, obras, simb };
}
function blocoParaPost(frase, attrs) {
  const r = paraPost(frase);
  return `<div class="pp"><span class="peq"><span class="mut">Post:</span> ${esc(r.formato[1])}</span><span class="peq"><span class="mut">Arte:</span> ${esc(MOVS[r.dir.base].n)}${r.dir.toque !== r.dir.base ? ' com toques de ' + esc(MOVS[r.dir.toque].n.toLowerCase()) : ''}</span>
    ${r.obras.length ? `<span class="peq"><span class="mut">Obras:</span> ${r.obras.map(i => `<button class="mini sec" data-act="ficha" data-i="${i}">${esc(OBRAS[i][0])}</button>`).join(' ')}</span>` : ''}${r.simb ? `<span class="peq"><span class="mut">Símbolo:</span> ${esc(r.simb[1])}</span>` : ''}
    <button class="mini pri" data-act="jCriaPost" ${attrs}>Criar post com esta frase</button></div>`;
}
function resultadosTema(R) {
  if (!R.trechos.length) return `<p class="peq" style="margin-top:12px">${(LIVROS || []).length ? 'Nada encontrado para essa descrição. Tente outras palavras.' : 'Importe seus livros (ou coloque-os na pasta Biblioteca) para buscar por tema.'}</p>`;
  const obras = OBRAS.map((o, i) => [o, i]).filter(([o]) => o[4].split(' ').some(k => R.temas.includes(k))).slice(0, 6);
  const conc = JUNG_CONCEITOS.filter(c => c[1].split(' ').some(k => R.temas.includes(k))).slice(0, 5);
  const tot = R.porLivro.reduce((s, x) => s + x[1], 0) || 1;
  return `<div class="macro"><h3>Visão geral</h3>
    ${R.temas.length ? `<div class="linha"><span class="peq mut">Temas entendidos:</span>${R.temas.map(k => `<span class="chip">${esc(TEMAS[k].n)}</span>`).join('')}</div>` : ''}
    <p class="peq"><span class="mut">Onde o tema mais aparece:</span></p>${R.porLivro.map(([l, v]) => `<div class="barra"><span>${esc(l.autor || 'C. G. Jung')} · ${esc(l.titulo)}</span><i style="width:${Math.round(100 * v / tot)}%"></i></div>`).join('')}
    ${conc.length ? `<p class="peq"><span class="mut">Conceitos ligados:</span> ${conc.map(c => `<button class="mini sec" data-act="jProcuraTema" data-q="${esc(c[0].replace(/\s*\(.*\)/, ''))}">${esc(c[0])}</button>`).join(' ')}</p>` : ''}
    ${obras.length ? `<p class="peq"><span class="mut">Obras de arte com o mesmo tema:</span> ${obras.map(([o, i]) => `<button class="mini sec" data-act="ficha" data-i="${i}">${esc(o[0])}</button>`).join(' ')}</p>` : ''}
    <div class="linha"><button class="mini" data-act="jSerieTema">Criar uma série com as melhores frases</button></div></div>
    <h3 style="margin:14px 0 8px">Trechos e frases (${R.trechos.length})</h3>` +
    R.trechos.map((r, k) => { const d = r.d, t = TXT.get(d.l.id)[d.i], fr = frasesDoTrecho(d, R.pesos), ref = refLivro(d.l, { l: d.l, i: d.i, ini: d.a + 1 });
      let html = esc(t.slice(d.a, d.b).trim()); fr.forEach(f => { const e = esc(f); html = html.replace(e, '<mark>' + e + '</mark>'); });
      return `<div class="trecho"><div class="linha"><b style="flex:1">${esc(d.l.autor || 'C. G. Jung')} · ${esc(d.l.titulo)}${d.l.vol ? ' · ' + esc(d.l.vol) : ''}</b><span class="chip">${esc(ref.pag)}</span>${ref.par ? `<span class="chip">${esc(ref.par)}</span>` : ''}<span class="chip">relevância ${r.rel}%</span></div>
        <p class="peq mut">${esc(d.l.edicao || 'Edição não informada: preencha na biblioteca')}</p>
        ${fr.map((f, j) => `<div class="dica"><b>“${esc(f)}”</b>${blocoParaPost(f, `data-k="${k}" data-j="${j}"`)}<div class="linha"><button class="mini" data-act="jTemaFrase" data-k="${k}" data-j="${j}">Usar na legenda do post atual</button><button class="mini sec" data-act="jTemaCopia" data-k="${k}" data-j="${j}">Copiar com referência</button></div></div>`).join('')}
        <details><summary class="peq">Trecho completo</summary><blockquote>${html}</blockquote><button class="mini sec" data-act="jTemaTrecho" data-k="${k}">${P()?.texto ? 'Usar o trecho inteiro na legenda' : 'Copiar o trecho com referência'}</button></details></div>`; }).join('');
}
/* macro: mapa de um livro inteiro (temas, frases-chave por tema, série sugerida) */
async function mapaLivro(l) {
  const I = await montaIndice(); const docs = I.docs.filter(d => d.l === l);
  const tot = Object.keys(TEMAS).map(k => { const res = pontuaDocs(I, pesosTema(k), d => d.l === l); return [k, res.slice(0, 40).reduce((s, r) => s + r.sc, 0), res.slice(0, 3)]; }).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = tot[0]?.[1] || 1, usados = new Set();
  const temas = tot.map(([k, v, rs]) => { const fr = []; for (const r of rs) for (const f of frasesDoTrecho(r.d, pesosTema(k), 1)) if (!usados.has(f)) { usados.add(f); fr.push([f, r.d]); } return { k, pct: Math.round(100 * v / max), fr: fr.slice(0, 2) }; });
  return { l, blocos: docs.length, temas };
}
let MAPA = null;
function verMapa(M) {
  const l = M.l; let n = 0; MAPA = M; MAPA.lista = [];
  modal(`<div class="ftxt" style="grid-column:1/-1"><h2>${esc(l.titulo)}</h2><p class="mut">${esc(l.autor || 'C. G. Jung')}${l.vol ? ' · ' + esc(l.vol) : ''}${l.edicao ? ' · ' + esc(l.edicao) : ''} · ${M.blocos} trechos analisados</p>
    <h3 style="margin:12px 0 6px">Temas do livro</h3>${M.temas.map(t => `<div class="barra"><span>${esc(TEMAS[t.k].n)}</span><i style="width:${t.pct}%"></i></div>`).join('')}
    <h3 style="margin:16px 0 6px">Frases-chave por tema</h3>${M.temas.map(t => t.fr.map(([f, d]) => { MAPA.lista.push([f, d]); const ref = refLivro(d.l, { l: d.l, i: d.i, ini: d.a + 1 }); return `<div class="dica"><span class="chip">${esc(TEMAS[t.k].n)}</span> <b>“${esc(f)}”</b><br><span class="peq mut">${esc(ref.pag)}${ref.par ? ', ' + esc(ref.par) : ''}</span>${blocoParaPost(f, `data-m="${n++}"`)}</div>`; }).join('')).join('')}
    <div class="linha" style="margin-top:14px"><button class="pri" data-act="jSerieLivro">Criar a série "${esc(l.titulo.slice(0, 40))}" com estas frases</button></div></div>`);
}
function criaPostFrase(frase, ref, serie) {
  const n = novoPost(frase); const r = paraPost(frase);
  n.formato = r.formato[0] === 'unico' ? 'unico' : 'carrossel'; if (n.formato === 'unico') n.slides = n.slides.slice(0, 1);
  n.citacao = { texto: frase, ref }; if (serie) n.serie = serie; n.legenda = gerarLegenda(n);
  S.posts.unshift(n); return n;
}
function criaSerie(nome, frases) {
  if (!S.perfil.series.includes(nome)) S.perfil.series.push(nome);
  S.perfil.seriesCfg ||= {}; S.perfil.seriesCfg[nome] ||= { tipo: 'formato', valor: 'Trechos com fonte, um tema por post' };
  frases.forEach(([f, ref]) => criaPostFrase(f, ref, nome)); S.atual = S.posts[0].id; save();
  toast(`Série "${nome}" criada com ${frases.length} rascunhos (veja no Feed)`); fecharFicha(); ir('feed');
}

/* trecho completo: do começo do parágrafo ao fim, com a frase destacada */
function trecho(r) {
  const t = TXT.get(r.l.id)[r.i];
  let a = r.ini, b = r.fim;
  const pa = t.lastIndexOf('\n\n', a), pb = t.indexOf('\n\n', b);
  a = pa >= 0 && a - pa < 1400 ? pa + 2 : Math.max(0, t.lastIndexOf('. ', Math.max(0, a - 500)) + 2);
  b = pb >= 0 && pb - b < 1400 ? pb : Math.min(t.length, (t.indexOf('. ', b + 400) + 1) || t.length);
  if (r.l.tipo === 'pdf' && pa < 0) { a = Math.max(0, t.lastIndexOf('.', Math.max(0, r.ini - 600)) + 1); b = Math.min(t.length, (t.indexOf('.', r.fim + 600) + 1) || t.length); }
  const antes = t.slice(a, r.ini), meio = t.slice(r.ini, r.fim), depois = t.slice(r.fim, b);
  return { html: esc(antes) + '<mark>' + esc(meio) + '</mark>' + esc(depois), texto: (antes + meio + depois).trim().replace(/\s+/g, ' '), meio: meio.trim().replace(/\s+/g, ' ') };
}
/* parágrafo (§) provável: número isolado no início de linha antes da frase (padrão das Obras Completas) */
function paragrafo(r) {
  const pg = TXT.get(r.l.id); let txt = pg[r.i].slice(0, r.ini);
  for (let k = r.i; k >= Math.max(0, r.i - 2); k--) {
    let ms = [...txt.matchAll(/(?:^|\n)\s*\[(\d{1,4})\]\s/g)].map(m => +m[1]);
    if (!ms.length) ms = [...txt.matchAll(/(?:^|\n)\s*(\d{1,4})\s+(?=[A-ZÀ-Úa-zà-ú«"“])/g)].map(m => +m[1]).filter(n => n > 0 && n < 3000);
    if (ms.length) return ms[ms.length - 1];
    if (k > 0) txt = pg[k - 1];
  }
  return null;
}
const refLivro = (l, r) => {
  const pag = l.tipo === 'epub' ? `cap. ${r.i + 1}` : `p. ${r.i + 1 + (+l.offset || 0)}`; const ps = paragrafo(r);
  return { pag, par: ps ? '§ ' + ps : '', txt: `${l.autor || 'C. G. Jung'}, ${l.titulo}${l.vol ? ' (' + l.vol + ')' : ''}${l.edicao ? ', ' + l.edicao : ''}${l.ano ? ', ' + l.ano : ''}, ${pag}${ps ? ', § ' + ps : ''}` };
};
const todasCitacoes = () => [...CITACOES0, ...(S.perfil.citacoes || [])];
const refCit = c => `C. G. Jung, ${c[1]}${c[2] ? ' (' + c[2] + ')' : ''}, ${c[3]}${c[4] ? '. ' + c[4] : ''}`;

/* ============ tela ============ */
V.jung = () => {
  const abas = [['buscar', 'Onde Jung disse isso?'], ['conceitos', `Conceitos (${JUNG_CONCEITOS.length})`], ['obras', `Obras (${JUNG_OBRAS.length + AUTORES_OBRAS.length})`], ['emocoes', `Emoções e sentidos (${EMOCOES.length})`], ['citacoes', `Citações com fonte (${todasCitacoes().length})`], ['naodisse', 'Jung não disse']];
  const q = norm(jFiltro), xq = q ? expandeBusca(jFiltro) : null;
  const ok = (txt, temas) => !q || norm(txt).includes(q) || (temas || '').split(' ').some(k => xq.temas.includes(k));
  const p = P();
  let corpo = '';
  if (jAba === 'buscar') {
    const L = LIVROS || [];
    corpo = `<section class="pan"><h2>Digite uma frase, ideia ou palavra</h2><p class="peq mut">O programa procura nos livros de Jung que você importou (texto completo, página, edição e parágrafo) e nas citações com fonte. Funciona com a frase exata ou parecida.</p>
      <textarea id="jq" rows="2" placeholder="Uma frase (ex.: tornando consciente a escuridão) ou um tema descrito (ex.: quero falar da culpa de quem cuida dos pais idosos)" style="margin-top:10px">${esc(jQ)}</textarea>
      <div class="linha" style="margin-top:8px"><button class="pri" data-act="jBuscaTema">Trechos sobre este tema</button><button data-act="jBusca">Onde está esta frase</button></div>
      <p class="peq mut" id="jEst" style="margin-top:8px">${esc(jEstado)}</p>${jRes ? (jRes.trechos ? resultadosTema(jRes) : resultadosJung(jRes)) : ''}</section>
      <section class="pan" style="margin-top:16px"><div class="linha"><h2 style="flex:1">Minha biblioteca</h2>${T?.core ? '<button data-act="jPasta">Abrir a pasta Biblioteca</button><button data-act="jSync">Atualizar</button>' : ''}<button data-act="jImport">Importar livros (PDF, EPUB, TXT)</button><input type="file" id="jArq" accept=".pdf,.epub,.txt" multiple hidden></div>
      <p class="peq mut" style="margin:6px 0 10px">${T?.core ? 'Coloque todos os PDFs em Documentos › Ateliê Psi › Biblioteca: o programa indexa sozinho ao abrir. ' : ''}Os livros ficam só neste computador. Use os seus exemplares digitais (Obras Completas, Memórias, O Livro Vermelho…). Preencha a edição e o deslocamento de página para a referência sair igual à do livro impresso.</p>
      ${L.length ? `<div class="serieslist">${L.map((l, i) => `<div class="serieitem"><b>${esc(l.titulo)}</b><span class="peq mut">${l.paginas} ${l.tipo === 'epub' ? 'capítulos' : 'páginas'}</span>
        <select data-liv="${i}" data-campo="autor" style="width:auto">${[...new Set([...AUTORES, l.autor || 'C. G. Jung'])].map(a => `<option ${(l.autor || 'C. G. Jung') === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select>
        <input data-liv="${i}" data-campo="titulo" value="${esc(l.titulo)}" placeholder="Título" style="width:auto;flex:1">
        <input data-liv="${i}" data-campo="vol" value="${esc(l.vol)}" placeholder="Volume (ex.: OC 9/1)" style="width:130px">
        <input data-liv="${i}" data-campo="edicao" value="${esc(l.edicao)}" placeholder="Edição (ex.: Vozes, 11ª ed.)" style="width:190px">
        <input data-liv="${i}" data-campo="ano" value="${esc(l.ano)}" placeholder="Ano" style="width:70px">
        ${l.tipo === 'pdf' ? `<label class="peq" style="margin:0">pág. impressa = pág. do PDF + <input type="number" data-liv="${i}" data-campo="offset" value="${+l.offset || 0}" style="width:70px"></label>` : ''}
 <button class="mini" data-act="jMapa" data-i="${i}">Mapa do livro</button>
        <button class="mini sec" data-act="jRmLivro" data-i="${i}" aria-label="Remover livro">×</button></div>`).join('')}</div>` : '<p class="peq">Nenhum livro ainda. Sem livros, a busca usa só as citações com fonte que já vêm no programa.</p>'}</section>`;
  } else if (jAba === 'conceitos') {
    corpo = `<div class="simbs">${JUNG_CONCEITOS.filter(c => ok(c.join(' '), c[1])).map(c => `<div class="obra"><b>${esc(c[0])}</b><p class="peq">${esc(c[2])}</p><p class="peq"><span class="mut">Onde ler:</span> ${esc(c[3])}</p><p class="peq"><span class="mut">Pergunta para post:</span> ${esc(c[4])}</p><div class="linha">${c[1].split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div>
      <div class="linha"><button class="mini sec" data-act="jProcura" data-q="${esc(c[0].replace(/\s*\(.*\)/, ''))}">Onde aparece nos livros</button>${p?.texto ? `<button class="mini" data-act="jPergunta" data-q="${esc(c[4])}">Usar a pergunta</button>` : ''}</div></div>`).join('')}</div>`;
  } else if (jAba === 'obras') {
    const chips = t => `<div class="linha">${t.split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div>`;
    corpo = `<h2 style="margin:4px 0 10px">C. G. Jung</h2><div class="simbs">${JUNG_OBRAS.filter(o => ok(o.join(' '), o[3])).map(o => `<div class="obra"><b>${esc(o[1])}</b><span class="peq mut">${esc(o[0])} · ${esc(o[2])}</span><p class="peq">${esc(o[4])}</p><p class="peq"><span class="mut">Conceitos:</span> ${esc(o[5])}</p>${chips(o[3])}</div>`).join('')}</div>` +
      AUTORES.slice(1).map(a => { const l = AUTORES_OBRAS.filter(o => o[0] === a && ok(o.join(' '), o[3])); return l.length ? `<h2 style="margin:22px 0 10px">${esc(a)}</h2><div class="simbs">${l.map(o => `<div class="obra"><b>${esc(o[1])}</b><span class="peq mut">${esc(o[2])}</span><p class="peq">${esc(o[4])}</p>${chips(o[3])}<div class="linha"><button class="mini sec" data-act="jProcura" data-q="${esc(o[1])}">Procurar nos meus livros</button></div></div>`).join('')}</div>` : ''; }).join('');
  } else if (jAba === 'emocoes') {
    corpo = `<div class="simbs">${EMOCOES.filter(e => ok(e[0] + ' ' + e[1] + ' ' + e[3].join(' '), e[2])).map(e => `<div class="obra">${sw(e[5])}<b>${esc(e[0])}</b><span class="peq mut">família: ${esc(e[1])}</span><p class="peq"><span class="mut">No corpo:</span> ${esc(e[4])}</p><p class="peq"><span class="mut">Palavras que a revelam:</span> ${esc(e[3].slice(0, 10).join(', '))}…</p><p class="peq mut"><i>${esc(e[6])}</i></p><div class="linha">${e[2].split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div></div>`).join('')}</div>
    <h2 style="margin:20px 0 10px">Sentidos</h2><div class="simbs">${SENTIDOS.map(s => `<div class="obra"><b>${esc(s[0])}</b><p class="peq">${esc(s[1].join(', '))}</p><p class="peq mut"><i>${esc(s[2])}</i></p></div>`).join('')}</div>`;
  } else if (jAba === 'citacoes') {
    corpo = `<p class="peq mut" style="margin-bottom:10px">Tradução livre, com a fonte. Nas Obras Completas, o parágrafo (§) é o mesmo em qualquer edição; a página muda. "Confiança média": confira a página na sua edição antes de publicar.</p>
    <div class="simbs">${todasCitacoes().map((c, i) => ok(c.join(' '), c[6]) ? `<div class="obra"><b style="font-size:20px">“${esc(c[0])}”</b><p class="peq"><span class="mut">Obra:</span> ${esc(c[1])}${c[2] ? ' · ' + esc(c[2]) : ''}</p><p class="peq"><span class="mut">Onde:</span> ${esc(c[3])} · <span class="mut">Edição:</span> ${esc(c[4] || '—')}</p><p class="peq"><span class="mut">Confiança:</span> ${esc(c[5])}</p>
      <div class="linha"><button class="mini sec" data-act="jProcura" data-q="${esc(c[0])}">Achar na minha edição</button>${p?.texto ? `<button class="mini pri" data-act="jCitar" data-c="${i}">Usar na legenda</button>` : ''}${i >= CITACOES0.length ? `<button class="mini sec" data-act="jRmCit" data-i="${i - CITACOES0.length}">Remover</button>` : ''}</div></div>` : '').join('')}</div>
    <section class="pan" style="margin-top:16px"><h2>Registrar uma citação conferida</h2><div class="nums2" style="margin-top:8px">
      <textarea id="nc0" rows="3" placeholder="Trecho exato, como está no livro" style="grid-column:1/-1"></textarea><input id="nc1" placeholder="Obra (ex.: Aion)"><input id="nc2" placeholder="Volume (ex.: OC 9/2)"><input id="nc3" placeholder="Página ou § (ex.: p. 45, § 126)"><input id="nc4" placeholder="Edição (ex.: Vozes, 10ª ed., 2015)"></div>
      <div class="linha" style="margin-top:8px"><button class="pri" data-act="jAddCit">Salvar citação</button></div></section>`;
  } else {
    corpo = `<p class="peq mut" style="margin-bottom:10px">Frases que circulam como de Jung, mas não aparecem assim na obra. Evite usar sem fonte: um psicólogo citando errado perde credibilidade.</p><div class="simbs">${NAO_DISSE.map(x => `<div class="obra"><b>${esc(x[0])}</b><p class="peq">${esc(x[1])}</p></div>`).join('')}</div>`;
  }
  return `<div class="topo"><div><h1>Jung e junguianos</h1><p>Jung, von Franz, Verena Kast, Sylvia B. Perera e Murray Stein: obras, conceitos, emoções e citações com fonte. Digite uma frase e veja em que livro, página e edição ela aparece, com o trecho completo.</p></div></div>
  <div class="abas" style="margin-bottom:16px">${abas.map(([k, n]) => `<button class="${jAba === k ? 'on' : ''}" data-act="jAba" data-v="${k}">${esc(n)}</button>`).join('')}</div>
  ${jAba !== 'buscar' && jAba !== 'naodisse' ? `<div class="filtros" style="grid-template-columns:minmax(0,1fr)"><input id="jf" placeholder="Filtrar (entende sinônimos: medo, saudade, casamento, envelhecer...)" value="${esc(jFiltro)}"></div>` : ''}${corpo}`;
};
function resultadosJung(R) {
  const p = P(); let h = '';
  if (R.cit.length) h += `<h3 style="margin:14px 0 8px">Citações com fonte</h3>` + R.cit.map(({ c, sc }) => `<div class="dica ok"><b>“${esc(c[0])}”</b><br><span class="peq">${esc(refCit(c))} · confiança ${esc(c[5])}${sc < 100 ? ' · parecida' : ''}</span>${p?.texto ? `<br><button class="mini pri" data-act="jCitar" data-c="${todasCitacoes().indexOf(c)}">Usar na legenda</button>` : ''}</div>`).join('');
  if (R.nd.length) h += `<h3 style="margin:14px 0 8px">Atenção</h3>` + R.nd.map(x => `<div class="dica al"><b>${esc(x[0])}</b><br><span class="peq">${esc(x[1])}</span></div>`).join('');
  if (R.livros.length) h += `<h3 style="margin:14px 0 8px">Nos seus livros (${R.livros.length})</h3>` + R.livros.map((r, k) => { const t = trecho(r), ref = refLivro(r.l, r);
    return `<div class="trecho"><div class="linha"><b style="flex:1">${esc(r.l.autor || 'C. G. Jung')} · ${esc(r.l.titulo)}${r.l.vol ? ' · ' + esc(r.l.vol) : ''}</b><span class="chip">${esc(ref.pag)}</span>${ref.par ? `<span class="chip" title="Parágrafo provável, confira no livro">${esc(ref.par)}</span>` : ''}<span class="chip">${r.aprox ? 'parecida ' + r.sc + '%' : 'frase exata'}</span></div>
      <p class="peq mut">${esc(r.l.edicao || 'Edição não informada: preencha na biblioteca')}</p><blockquote>${t.html}</blockquote>
      <div class="linha"><button class="mini sec" data-act="jPagina" data-k="${k}">Ver a página inteira</button>${p?.texto ? `<button class="mini pri" data-act="jUsarTrecho" data-k="${k}">Usar na legenda</button>` : ''}<button class="mini sec" data-act="jCopiar" data-k="${k}">Copiar com referência</button></div></div>`; }).join('');
  if (!h) h = `<p class="peq" style="margin-top:12px">${(LIVROS || []).length ? 'Não encontrei essa frase nos seus livros nem nas citações. Tente menos palavras ou outra tradução.' : 'Nada nas citações embutidas. Importe seus livros de Jung para buscar no texto completo.'}</p>`;
  return h;
}

/* ============ Ateliê: Jung para este texto ============ */
const _atelieAntigo = V.atelie;
V.atelie = () => {
  const h = _atelieAntigo(); const p = P();
  if (!p?.texto || !p.temas?.length) return h;
  const em = emocoesDoTexto(p.texto).slice(0, 4), se = sentidosDoTexto(p.texto), J = jungDosTemas(p.temas.slice(0, 3));
  const cits = todasCitacoes().filter(c => c[6].split(' ').some(k => p.temas.slice(0, 3).includes(k))).slice(0, 3);
  const painel = `<details class="jungbox" ${S.jungAberto ? 'open' : ''}><summary>Jung para este texto${em.length ? ' · ' + em.map(e => esc(e[0])).join(', ') : ''}</summary>
    ${em.length ? `<label>Emoções percebidas</label><div class="linha">${em.map(e => `<span class="chip">${esc(e[0])}</span>${sw(e[5])}`).join('')}</div>` : ''}
    ${se.length ? `<label>Sentidos no texto</label><div class="linha">${se.map(s => `<span class="chip">${esc(s[0])}</span>`).join('')}</div>` : ''}
    <label>Conceitos ligados</label>${J.conceitos.slice(0, 4).map(c => `<p class="peq"><b>${esc(c[0])}</b>: ${esc(c[2])} <span class="mut">(${esc(c[3])})</span></p>`).join('')}
    <label>Para aprofundar</label><p class="peq">${J.obras.slice(0, 3).map(o => `${esc(o[1])} <span class="mut">(Jung, ${esc(o[0])})</span>`).join(' · ')}${(() => { const l = AUTORES_OBRAS.filter(o => o[3].split(' ').some(k => p.temas.slice(0, 3).includes(k))).slice(0, 3); return l.length ? ' · ' + l.map(o => `${esc(o[1])} <span class="mut">(${esc(o[0])})</span>`).join(' · ') : ''; })()}</p>
    ${cits.length ? `<label>Citações com fonte</label>${cits.map(c => `<div class="dica"><b>“${esc(c[0])}”</b><br><span class="peq">${esc(refCit(c))}</span><br><button class="mini ${p.citacao?.texto === c[0] ? 'pri' : ''}" data-act="jCitar" data-c="${todasCitacoes().indexOf(c)}">${p.citacao?.texto === c[0] ? 'Na legenda' : 'Usar na legenda'}</button></div>`).join('')}` : ''}
    ${p.citacao ? `<p class="peq" style="margin-top:8px">Na legenda: “${esc(p.citacao.texto.slice(0, 90))}${p.citacao.texto.length > 90 ? '…' : ''}” <button class="mini sec" data-act="jTiraCit">Tirar</button></p>` : ''}
    <div class="linha" style="margin-top:8px"><button class="mini pri" data-act="jTextoTema">Trechos dos livros sobre este texto</button><button class="mini sec" data-act="jMeuTexto">Esta frase aparece nos livros?</button></div></details>`;
  return h.replace('<div class="corr" id="corr"></div>', '<div class="corr" id="corr"></div>' + painel);
};
/* legenda com a citação e a referência completa */
const _legendaAntiga = gerarLegenda;
gerarLegenda = function (post) {
  const s = _legendaAntiga(post); if (!post.citacao) return s;
  const bloco = `“${post.citacao.texto}”\n(${post.citacao.ref})`; const k = s.lastIndexOf('\n\n— ');
  return k >= 0 ? s.slice(0, k) + '\n\n' + bloco + s.slice(k) : s + '\n\n' + bloco;
};
/* emoção e sentidos entram no prompt */
const _promptJ = promptSlide;
promptSlide = function (post, i) {
  const s = _promptJ(post, i); const em = emocoesDoTexto(post.texto || '').slice(0, 2), se = sentidosDoTexto(post.texto || '').slice(0, 2);
  const extra = [em.length ? `Emotional tone: ${em.map(e => e[6]).join('; ')} (as a feeling, not literally).` : '', se.length ? `Sensory emphasis: ${se.map(x => x[2]).join('; ')}.` : ''].filter(Boolean).join('\n');
  return extra ? s.replace(/\nPalette: /, '\n' + extra + '\nPalette: ') : s;
};

let jUltimos = [];
async function fazBusca() { if (view !== 'jung') { jAba = 'buscar'; ir('jung'); } jEstado = 'Procurando…'; render(); jRes = await buscarFrase(jQ); jUltimos = jRes.livros; jEstado = ''; render(); }
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, p = P();
  if (a === 'jAba') { jAba = b.dataset.v; if (jAba === 'buscar') await carregaLivros(); return render(); }
  if (a === 'jBusca') { jQ = $('#jq').value.trim(); if (jQ) await fazBusca(); return; }
  if (a === 'jBuscaTema' || a === 'jProcuraTema' || a === 'jTextoTema') {
    jQ = a === 'jBuscaTema' ? $('#jq').value.trim() : a === 'jTextoTema' ? p.texto.slice(0, 600) : b.dataset.q; if (!jQ) return;
    jAba = 'buscar'; if (view !== 'jung') ir('jung'); jEstado = IDX ? 'Procurando…' : 'Preparando o índice dos livros (só na primeira busca)…'; render();
    jRes = await buscarTema(jQ); jUltimos = jRes.trechos; jEstado = ''; return render();
  }
  if (a === 'jTemaFrase' || a === 'jTemaCopia' || a === 'jTemaTrecho') {
    const r = jUltimos[+b.dataset.k], d = r.d, ref = refLivro(d.l, { l: d.l, i: d.i, ini: d.a + 1 }).txt;
    const txt = a === 'jTemaTrecho' ? TXT.get(d.l.id)[d.i].slice(d.a, d.b).trim().replace(/\s+/g, ' ') : frasesDoTrecho(d, jRes.pesos)[+b.dataset.j];
    if (a === 'jTemaCopia' || !p?.texto) { navigator.clipboard?.writeText(`“${txt}”\n(${ref})`); return toast('Copiado com a referência'); }
    p.citacao = { texto: txt, ref }; p.legenda = gerarLegenda(p); save(); return toast('Adicionado à legenda com a referência');
  }
  if (a === 'jCriaPost') {
    let f, d;
    if (b.dataset.m != null) [f, d] = MAPA.lista[+b.dataset.m]; else { d = jUltimos[+b.dataset.k].d; f = frasesDoTrecho(d, jRes.pesos)[+b.dataset.j]; }
    const n = criaPostFrase(f, refLivro(d.l, { l: d.l, i: d.i, ini: d.a + 1 }).txt); S.atual = n.id; save(); fecharFicha(); toast('Post criado com a frase e a referência'); return ir('atelie');
  }
  if (a === 'jSerieTema') { const fr = jUltimos.slice(0, 6).map(r => [frasesDoTrecho(r.d, jRes.pesos, 1)[0], refLivro(r.d.l, { l: r.d.l, i: r.d.i, ini: r.d.a + 1 }).txt]).filter(x => x[0]); const nome = prompt('Nome da série:', jQ.slice(0, 40)); if (nome) criaSerie(nome, fr); return; }
  if (a === 'jMapa') { toast('Lendo o livro inteiro…'); return verMapa(await mapaLivro(LIVROS[+b.dataset.i])); }
  if (a === 'jSerieLivro') { criaSerie(MAPA.l.titulo.slice(0, 50), MAPA.lista.map(([f, d]) => [f, refLivro(d.l, { l: d.l, i: d.i, ini: d.a + 1 }).txt])); return; }
  if (a === 'jPasta') { try { await T.core.invoke('abrir_biblioteca'); } catch (er) { toast('Não consegui abrir a pasta'); } return; }
  if (a === 'jSync') return sincronizarPasta(true);

  if (a === 'jProcura' || a === 'jMeuTexto') { jQ = a === 'jMeuTexto' ? (p.texto.split(/(?<=[.!?])\s/)[0] || p.texto).slice(0, 160) : b.dataset.q; jAba = 'buscar'; ir('jung'); return fazBusca(); }
  if (a === 'jImport') return $('#jArq').click();
  if (a === 'jRmLivro') { const l = LIVROS[+b.dataset.i]; if (!confirm(`Remover "${l.titulo}" da biblioteca?`)) return; LIVROS.splice(+b.dataset.i, 1); await kvSet('jung:livros', LIVROS); await kvSet('jung:txt:' + l.id, undefined); TXT.delete(l.id); TXTN.delete(l.id); return render(); }
  if (a === 'jCitar') { const c = todasCitacoes()[+b.dataset.c]; p.citacao = { texto: c[0], ref: refCit(c) }; p.legenda = gerarLegenda(p); save(); toast('Citação e referência adicionadas à legenda'); return render(); }
  if (a === 'jTiraCit') { delete p.citacao; p.legenda = gerarLegenda(p); save(); return render(); }
  if (a === 'jUsarTrecho' || a === 'jCopiar') {
    const r = jUltimos[+b.dataset.k], t = trecho(r), ref = refLivro(r.l, r).txt;
    if (a === 'jCopiar') { navigator.clipboard?.writeText(`“${t.texto}”\n(${ref})`); return toast('Trecho copiado com a referência'); }
    p.citacao = { texto: r.aprox ? t.texto : t.meio, ref }; p.legenda = gerarLegenda(p); save(); return toast('Trecho e referência adicionados à legenda');
  }
  if (a === 'jPagina') { const r = jUltimos[+b.dataset.k], ref = refLivro(r.l, r), t = TXT.get(r.l.id)[r.i];
    modal(`<div class="ftxt" style="grid-column:1/-1"><h2>${esc(r.l.titulo)}</h2><p class="mut">${esc(ref.txt)}</p><div class="paginaj">${esc(t.slice(0, r.ini))}<mark>${esc(t.slice(r.ini, r.fim))}</mark>${esc(t.slice(r.fim))}</div></div>`);
    $('#ficha mark')?.scrollIntoView({ block: 'center' }); return; }
  if (a === 'jPergunta') { const s = p.slides.find(x => x.tipo === 'Pergunta'); if (s) { s.texto = b.dataset.q; save(); toast('Pergunta aplicada ao slide de pergunta'); } else toast('Este post não tem slide de pergunta'); return; }
  if (a === 'jAddCit') { const v = [0, 1, 2, 3, 4].map(i => $('#nc' + i).value.trim()); if (!v[0] || !v[1]) return toast('Preencha ao menos o trecho e a obra'); S.perfil.citacoes ||= []; S.perfil.citacoes.push([v[0], v[1], v[2], v[3], v[4], 'conferida por você', (p?.temas || []).slice(0, 2).join(' ')]); save(); return render(); }
  if (a === 'jRmCit') { S.perfil.citacoes.splice(+b.dataset.i, 1); save(); return render(); }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'jArq' && t.files.length) return importarLivros([...t.files]);
  if (t.dataset.liv != null) { const l = LIVROS[+t.dataset.liv]; l[t.dataset.campo] = t.dataset.campo === 'offset' ? +t.value || 0 : t.value; await kvSet('jung:livros', LIVROS); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'jq') { e.preventDefault(); $('[data-act="jBusca"]')?.click(); } });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'jf') { jFiltro = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#jf'); n.focus(); n.setSelectionRange(pos, pos); }); }
});
document.addEventListener('toggle', e => { if (e.target.classList?.contains('jungbox')) { S.jungAberto = e.target.open; save(); } }, true);
carregaLivros().then(() => sincronizarPasta(false));
