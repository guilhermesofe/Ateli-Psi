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
  return;   /* desligado: o programa não lê a pasta Biblioteca sozinho; o livro entra só pelo Importar */
  if (!T?.core || sincronizando) return; sincronizando = true;
  try {
    await carregaLivros();
    const arqs = await T.core.invoke('listar_biblioteca');
    const novos = arqs.filter(a => !LIVROS.some(l => l.arquivo === a.nome && l.tamanho === a.tamanho));
    if (novos.length) {
      toast(`Biblioteca: indexando ${novos.length} livro(s)…`);
      await importarLivros(novos.map(a => ({ name: a.nome, size: a.tamanho, daPasta: true, raiz: a.raiz, arrayBuffer: async () => { const b = atob(await T.core.invoke('ler_biblioteca', { nome: a.nome, raiz: a.raiz })); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; } })));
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
  const doc = await pdfjs.getDocument({ data: buf.slice(0) }).promise; const out = [];
  try { const m = await doc.getMetadata(); out.meta = { titulo: m.info?.Title || '', autor: m.info?.Author || '' }; } catch (e) {}
  for (let i = 1; i <= doc.numPages; i++) {
    const c = await (await doc.getPage(i)).getTextContent();
    out.push(c.items.map(it => it.str + (it.hasEOL ? '\n' : ' ')).join('').replace(/[ \t]+/g, ' ').replace(/-\n(?=[a-zà-ú])/g, ''));
    if (i % 20 === 0) prog(`Lendo página ${i} de ${doc.numPages}…`);
  }
  return out;
}
/* MOBI / AZW3 (Kindle, sem DRM): contêiner PalmDB com compressão PalmDOC */
function textoMOBI(buf) {
  const b = new Uint8Array(buf), dv = new DataView(buf);
  const n = dv.getUint16(76), off = i => dv.getUint32(78 + i * 8);
  const r0 = off(0), comp = dv.getUint16(r0), nrec = dv.getUint16(r0 + 8), cripto = dv.getUint16(r0 + 12);
  if (cripto) throw new Error('Este arquivo tem DRM (proteção da Amazon) e não pode ser lido.');
  if (comp !== 1 && comp !== 2) throw new Error('Compressão HUFF/CDIC: converta para EPUB no Calibre.');
  const hlen = dv.getUint32(r0 + 20), cod = dv.getUint32(r0 + 28), extra = hlen >= 0xE4 ? dv.getUint16(r0 + 0xF2) : 0;
  const partes = [];
  for (let i = 1; i <= nrec && i < n; i++) {
    let a = off(i), z = i + 1 < n ? off(i + 1) : b.length, rec = b.subarray(a, z);
    /* tira os bytes extras do fim de cada registro */
    for (let bit = 15; bit > 0; bit--) if (extra & (1 << bit)) { let t = 0, k = rec.length - 1, sh = 0; for (let j = 0; j < 4 && k >= 0; j++, k--) { const c = rec[k]; t |= (c & 0x7f) << sh; sh += 7; if (c & 0x80) break; } rec = rec.subarray(0, rec.length - t); }
    if (extra & 1) rec = rec.subarray(0, rec.length - ((rec[rec.length - 1] & 3) + 1));
    if (comp === 1) { partes.push(rec); continue; }
    const out = []; let k = 0;
    while (k < rec.length) {
      const c = rec[k++];
      if (c === 0 || (c >= 9 && c <= 0x7f)) out.push(c);
      else if (c <= 8) { for (let j = 0; j < c; j++) out.push(rec[k++]); }
      else if (c >= 0xc0) { out.push(32, c ^ 0x80); }
      else { const w = ((c << 8) | rec[k++]) & 0x3fff, dist = w >> 3, len = (w & 7) + 3; for (let j = 0; j < len; j++) out.push(out[out.length - dist]); }
    }
    partes.push(Uint8Array.from(out));
  }
  const tot = new Uint8Array(partes.reduce((s, x) => s + x.length, 0)); let p = 0; partes.forEach(x => { tot.set(x, p); p += x.length; });
  return new TextDecoder(cod === 65001 ? 'utf-8' : 'windows-1252').decode(tot);
}
function lerMOBI(buf) {
  const html = textoMOBI(buf);
  return html.split(/<mbp:pagebreak[^>]*>/i).map(h => { const d = new DOMParser().parseFromString(h, 'text/html'); d.querySelectorAll('p,div,h1,h2,h3,h4,li,br,blockquote').forEach(e => e.append('\n')); return (d.body?.textContent || '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim(); })
    .filter(Boolean).flatMap(t => t.length > 6000 ? t.match(/[\s\S]{1,4000}(?:\n|$)/g) : [t]);
}
async function lerEPUB(buf) {
  const z = await JSZip.loadAsync(buf);
  const cont = await z.file('META-INF/container.xml').async('text');
  const opfPath = cont.match(/full-path="([^"]+)"/)[1]; const base = opfPath.replace(/[^/]*$/, '');
  const opf = new DOMParser().parseFromString(await z.file(opfPath).async('text'), 'application/xml');
  const dc = n => (opf.getElementsByTagName('dc:' + n)[0] || opf.getElementsByTagNameNS('*', n)[0])?.textContent?.trim() || '';
  const meta = { titulo: dc('title'), autor: [...opf.getElementsByTagName('dc:creator')].map(e => e.textContent.trim()).join(', ') || dc('creator'), editora: dc('publisher'), ano: (dc('date').match(/\d{4}/) || [''])[0] };
  const man = {}; opf.querySelectorAll('manifest item').forEach(it => man[it.getAttribute('id')] = it.getAttribute('href'));
  const out = [];
  for (const r of opf.querySelectorAll('spine itemref')) {
    const f = z.file(decodeURIComponent(base + man[r.getAttribute('idref')])); if (!f) continue;
    const d = new DOMParser().parseFromString(await f.async('text'), 'text/html');
    d.querySelectorAll('p,div,h1,h2,h3,h4,li,br').forEach(e => e.append('\n'));
    const t = d.body?.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim(); if (t) out.push(...(t.length > 9000 ? t.match(/[\s\S]{1,6000}(?:\n|$)/g) : [t]));
  }
  out.meta = meta; return out;
}
/* ---------- dados do livro: ficha catalográfica (CIP), catálogo de obras e nome do arquivo ---------- */
function dadosCIP(t) {
  const i = t.search(/Cataloga[çc][ãa]o\s*na\s*Publica|Dados\s+Internacionais\s+de\s+Cataloga|\(CIP\)/i); if (i < 0) return {};
  const z = t.slice(i, i + 1200).replace(/\s+/g, ' ');
  /* a barra "/" que separa título e autor às vezes vem do OCR como "I", "l" ou "|" */
  let b = z.indexOf(' / '); if (b < 0) b = z.search(/ [Il|] (?=[A-ZÀ-Ú][a-zà-ú.]+ (?:[A-ZÀ-Ú]\. )?[A-ZÀ-Ú][a-zà-ú]+\s*[;,.\[(])/); if (b < 0) return {};
  const antes = z.slice(0, b), autor = (z.slice(b + 3).match(/^([A-ZÀ-Ú][^;(\[—]{2,60}?)\s*(?:[;(\[—]|\.\s+(?=[a-zà-ú(])|$)/) || [])[1];
  /* o título vem depois do código de Cutter (S213m) ou das datas do autor (1875-1961.) */
  const cortes = [...antes.matchAll(/\b[A-Z]\d{2,3}[a-z]{0,3}\b|\b1[89]\d\d\s*-\s*(?:(?:19|20)\d\d)?\.?/g)];
  if (autor) { /* "Sharp, Daryl Tipos de…": o título começa depois de "Sobrenome, Nome" do autor */
    const ps = autor.trim().split(/\s+/), sob = ps.at(-1).replace(/[.,]$/, ''), dados = ps.slice(0, -1).join('\\s+').replace(/\./g, '\\.');
    const m = dados && antes.match(new RegExp(sob.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ',\\s+' + dados + '\\.?\\s*'));
    if (m) cortes.push({ index: m.index, 0: m[0] });
    cortes.sort((a, b) => a.index - b.index);
  }
  const titulo = cortes.length ? antes.slice(cortes.at(-1).index + cortes.at(-1)[0].length).trim().replace(/[\s:;,.]+$/, '') : '';
  const ed = z.slice(b).match(/[—–-]+\s*[A-ZÀ-Ú][A-Za-zÀ-ú .,]{1,30}:\s*(?:Ed(?:itora)?\.?\s*)?([A-ZÀ-Ú][^,:]{1,40}),\s*(?:c\s*)?((?:19|20)\d\d)/);
  return { autor: autor?.trim().replace(/\.$/, ''), titulo: titulo.length > 3 && titulo.length < 150 && /^[A-ZÀ-Úa-zà-ú0-9"“'][\wÀ-ú\s:;,.'’“”"!?()-]+$/.test(titulo) && !/\d[a-z]|[a-z]\d/i.test(titulo.replace(/\b\d{4}\b/g, '')) ? titulo : '', editora: ed?.[1].trim(), ano: ed?.[2] };
}
const PARADAS_T = new Set('a o e as os de da do das dos em no na nos nas um uma para com sobre ao aos ou'.split(' '));
const tokT = s => norm(s).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length > 1 && !PARADAS_T.has(w));
const quase = (a, b) => { /* iguais ou com uma letra de diferença (palavras longas) */
  if (a === b) return true; if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) return false;
  let i = 0, j = 0, e = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
  return e + (a.length - i) + (b.length - j) <= 1;
};
let CATALOGO = null;
function noCatalogo(...nomes) {
  CATALOGO ||= [...JUNG_OBRAS.map(o => ({ titulo: o[1], vol: /^OC/.test(o[0]) ? o[0] : '', autor: 'C. G. Jung' })), ...AUTORES_OBRAS.map(o => ({ titulo: o[1], vol: '', autor: o[0] })),
    { titulo: 'O segredo da flor de ouro', vol: '', autor: 'C. G. Jung' }].map(o => ({ ...o, tk: tokT(o.titulo) })).filter(o => o.tk.length);
  let melhor = null;
  for (const n of nomes.filter(Boolean)) { const tn = tokT(n); if (!tn.length) continue;
    for (const o of CATALOGO) if ((o.tk.length >= 2 || tn.length === 1 || tn[0] === o.tk[0]) && tn.length - o.tk.length <= 4 && o.tk.every(w => tn.some(x => quase(x, w))) && (!melhor || o.tk.length > melhor.tk.length)) melhor = o; }
  return melhor;
}
/* nomes de arquivo trocam letras acentuadas por "_": "Pr_tica" → "Prática", "Civiliza__o" → "Civilização" */
let ACENTUADAS = null;
function reparaAcentos(s) {
  if (typeof PALAVRAS === 'undefined' || !PALAVRAS || !/[A-Za-z]_+[a-z]/.test(s)) return s;
  ACENTUADAS ||= [...PALAVRAS].filter(w => /[^a-z]/.test(w));
  const troca = (m, a, u, b) => {
    const al = a.toLowerCase(), n = al.length + u.length + b.length;
    const w = ACENTUADAS.find(w => w.length === n && w.startsWith(al) && w.endsWith(b) && /^[^a-z]+$/.test(w.slice(al.length, al.length + u.length)));
    return w ? a + w.slice(al.length, al.length + u.length) : m;
  };
  /* 1ª passada: acento no meio/fim ("Pr_tica", "transforma__o"); 2ª: logo após a 1ª letra ("S_mbolos") */
  return s.replace(/(?<![A-Za-z])([A-Za-z]{2,})(_{1,2})(?=([a-z]+))/g, troca).replace(/(?<![A-Za-z])([A-Za-z])(_{1,2})(?=([a-z]{3,}))/g, troca);
}
const limpaTitulo0 = s => s.replace(/^\s*\d{1,2}(?:[.\/-]\d)?(?:\s*-\s*|\s+)(?=\D)/, '').replace(/[\s_]+Marie-Louise[\s_]+von[\s_]+Franz(?=[\s_]*(?:z-?lib|$))/i, '').replace(/\s*\(?Portuguese Edition\)?/i, '').replace(/\.(?:docx?|odt|rtf)\b.*$/i, '').replace(/[\s_,]+etc\.?(?=[\s_-]*(?:z-?lib|$))/i, '').replace(/^\s*(?:[A-ZÀ-Ú][a-zà-ú]+\.?\s+){1,3}[A-ZÀ-Ú][a-zà-ú]+\s+-\s+(?=\S)/, m => autorConhecido(m) ? '' : m).replace(/[\s_-]+compress(ed)?\s*$/i, '').replace(/(?:\s*[-_,]?\s*\(?\b(?:z-?library|z-?lib|1lib|libgen|pdfdrive|lelivros|le livros)(?:\.[a-z]{2,4})?\)?)+\s*$/i, '').replace(/(?:(?<!\b(?:Emma|de|of|em|com|por|para|sobre|Carl|Gustav|C\.|G\.|C|G))\s+-?\s*(C(arl)?\.?\s*)?(G(ustav)?\.?\s*)?Jung)+\s*$/i, '').replace(/[\s-]+vol(?:ume)?\.?\s*\d{1,2}(?:[\/-]\d)?\s*$/i, '').replace(/\s+(?:[A-ZÀ-Ú][a-zà-ú]+\.?\s+){1,2}[A-ZÀ-Ú][a-zà-ú]+\s*$/, m => { const w = m.trim().split(/\s+/); for (let k = Math.min(3, w.length); k >= 2; k--) if (ehNomeAutor(w.slice(-k).join(' ')) && !/^(de|of|em|com|por|para|sobre)$/i.test(w[w.length - k - 1] || '')) return ' ' + w.slice(0, -k).join(' '); return m; }).replace(/\s*\[incompleto\]/i, '').replace(/^\s*\d{1,3}\s+(?=\D)/, '')
  .replace(/^\s*(Carl\s+)?(G(ustav)?\.?\s*)?Jung\s*-\s*/i, '').replace(/\s*\(?Obras? complet[ao]s?(?:\s+de)?(?:\s+(?:C(?:arl)?\.?\s*)?(?:G(?:ustav)?\.?\s*)?Jung)*\)?\s*$/i, '')
  .replace(/^[A-Za-zÀ-ú]+(?:-[A-Za-zÀ-ú]+){2,}$/, x => x.replace(/-/g, ' ')).replace(/\s+/g, ' ').trim().replace(/^./, c => c.toUpperCase());
const ehNomeAutor = m => { const n = norm(m).replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim(); return /^(?:(?:carl gustav|carl g|c g|carl)(?: jung)?|jung)$/.test(n) || AUTORES.some(a => norm(a).replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim() === n); };
/* "Nise da Silveira - Jung - Vida e Obra" → autor + título (a 1ª palavra não pode ser palavra comum, para não confundir com título) */
function separaAutor(t) {
  const m = (t || '').match(/^((?:[A-ZÀ-Ú][a-zà-ú]+\.?)(?:\s+(?:(?:d[aeo]s?|von|van|de)\s+)?[A-ZÀ-Ú][a-zà-ú.]+){1,3})\s+-\s+(.{3,})$/);
  if (!m) return {}; const titulo = m[2].replace(/\s+-\s+/g, ': ').trim();
  if (ehNomeAutor(m[1])) return { titulo };
  const w1 = norm(m[1].split(/\s+/)[0]); if (typeof FORTES !== 'undefined' && FORTES && FORTES.has(w1) && !/^(carl|erich|james|murray|verena|marie|sylvia|john|nise)$/.test(w1)) return {};
  return { autor: m[1].trim(), titulo };
}
/* 2ª passada: "Kast, Verena" invertido no fim e nome de coleção ("Coleção Reflexões Junguianas") */
const limpaTitulo = s => limpaTitulo0(limpaTitulo0(s).replace(/\s+([A-ZÀ-Ú][a-zà-ú]+),?\s+([A-ZÀ-Ú][a-zà-ú]+)\s*$/, (m, a, b) => ehNomeAutor(b + ' ' + a) ? '' : m).replace(/\s+Cole[çc][ãa]o\s+[A-ZÀ-Ú].*$/, '')).replace(/[\s.,;:-]+$/, '');
const autorConhecido = q => /emma[\s_]+jung|jung,\s*emma/i.test(q) ? 'Emma Jung' : /neumann/i.test(q) ? 'Erich Neumann' : /hillman/i.test(q) ? 'James Hillman' : /kast\b/i.test(q) ? 'Verena Kast' : /von[\s_]+franz|franz, marie|marie-louise/i.test(q) ? 'Marie-Louise von Franz'
  : /perera/i.test(q) ? 'Sylvia Brinton Perera' : /murray stein|stein, murray/i.test(q) ? 'Murray Stein' : /\bjung\b/i.test(q) ? 'C. G. Jung' : '';
async function importarLivros(files, dados) {
  await carregaLivros(); files = agrupaImagens(files);
  for (const f of files) {
    const prog = m => { jEstado = `${window.LOTE || ''}${(typeof nomeLegivel === 'function' && nomeLegivel(f.name)) || f.name}: ${m}`; const el = $('#jEst'); if (el) el.textContent = jEstado; };
    try {
      if (typeof garantePalavras === 'function') await garantePalavras();
      prog('lendo…'); const buf = await f.arrayBuffer(); let pags, tipo;
      let meta = {};
      if (f.imagens) { pags = await lerImagens(f.imagens, f); tipo = 'img'; }
      else if (/\.pdf$/i.test(f.name)) { pags = await lerPDF(buf, prog, f); meta = pags.meta || {}; tipo = 'pdf'; }
      else if (/\.epub$/i.test(f.name)) { pags = await lerEPUB(buf); meta = pags.meta || {}; tipo = 'epub'; }
      else if (/\.(mobi|azw3?|prc)$/i.test(f.name)) { pags = lerMOBI(buf); tipo = 'epub'; }
      else { const t = new TextDecoder().decode(buf); pags = t.includes('\f') ? t.split('\f') : t.match(/[\s\S]{1,3500}(\n|$)/g) || [t]; tipo = 'txt'; }
      const letras = pags.join('').replace(/\s/g, '').length;
      if (letras < 200) { toast(`${f.name}: não encontrei texto legível, nem com OCR. Confira se as páginas estão nítidas.`); continue; }
      const id = 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await kvSet('jung:txt:' + id, pags); TXT.set(id, pags); TXTN.set(id, pags.map(normUm));
      if (!f.daPasta) await kvSet('jung:arq:' + id, pags.bufs || buf);
      const bruto = f.name.replace(/\.[^.]+$/, '').replace(/^[0-9a-f]{8}-(?=\S)/, ''), partes = bruto.split(/\s*--\s*/);
      const extra = partes.slice(2).map(x => x.replace(/_/g, ' ').trim()).filter(x => x && !/^[0-9a-f]{20,}$|isbn|anna.?s archive|^[\d\s]+$|bookwire/i.test(x));
      const editora = meta.editora || (bruto.match(/Editora[ _]+([^-_][^-]*?)(?:\s*--|$)/i) || [])[1]?.replace(/_/g, ' ').trim() || (partes.length > 3 ? (extra[0] || '').replace(/^Editora\s+/i, '') : '');
      const ano = meta.ano || (partes.find(x => /^\s*(1[89]|20)\d\d\s*$/.test(x)) || (bruto.match(/\b(19[5-9]\d|20[0-4]\d)\b/) || [])[1] || '').trim();
      const tm0 = (meta.titulo || '').replace(/^Microsoft (?:Word|PowerPoint)\s*-\s*/i, '').replace(/\.(?:docx?|odt|rtf|pdf)\s*$/i, '').trim();
      const sepMeta = separaAutor(tm0), sepArq = separaAutor(partes[0].replace(/_+/g, ' ').trim());
      const titMeta = tm0 && !/^untitled|^sem t[ií]tulo|^documento\d*$|^(?:scanned |digitalizad)|^document\d*$|^camscanner|^scan\d*$|^img[_ ]?\d|^livro\d*$|^\d+$/i.test(tm0) ? (sepMeta.titulo || tm0).replace(/\s*\(Obras completas[^)]*\)/i, '') : '';
      const cip = dadosCIP(pags.slice(0, 8).join('\n'));
      const nomeArq = limpaTitulo(reparaAcentos(sepArq.titulo ? partes[0].replace(/^.*?_*-_*/, '') : partes[0]).replace(/[_]+/g, ' ').replace(/^\s*Livro\s*-\s*/i, '').replace(/\s*-\s*C\.?\s*G\.?\s*Jung\s*$/i, '').replace(/\s*-\s*Carl Gustav Jung\s*$/i, ''));
      let cat = noCatalogo(titMeta, cip.titulo, nomeArq); const base = titMeta || cip.titulo || nomeArq;
      /* "A vida simbólica Vol. 1": o número do volume escolhe entre obras de mesmo título */
      const volN = ((titMeta + ' ' + partes[0].replace(/_+/g, ' ')).match(/\bvol(?:ume)?\.?\s*(\d{1,2})\b/i) || [])[1];
      if (cat && volN) { const raiz = norm(cat.titulo).replace(/\s*\(vol.*$/, ''), irmas = CATALOGO.filter(o => norm(o.titulo).replace(/\s*\(vol.*$/, '') === raiz);
        if (irmas.length > 1) cat = irmas.find(o => (norm(o.titulo).match(/vol\.?\s*(\d+)/) || [, '1'])[1] === volN) || cat; }
      /* título do catálogo quando o do arquivo vem truncado ou com erro; mantém o subtítulo quando o título certo está contido nele */
      let nome = cat && !norm(base).includes(norm(cat.titulo)) ? cat.titulo.replace(/^./, c => c.toUpperCase()) : limpaTitulo(base);
      const volArq = (partes[0].match(/^\s*(\d{1,2})(?:[.\/-](\d))?[\s_]*[-_]/) || []).slice(1).filter(Boolean).join('/');
      const vol = volArq || (cat?.vol ? '' : ((base + ' ' + nomeArq).match(/\b(?:OC|vol(?:ume)?\.?)\s*(\d{1,2}(?:[\/-]\d)?)/i) || [])[1]?.replace('-', '/'));
      const metaAutor = /^[A-ZÀ-Ú][\w.]*\.?\s+[A-ZÀ-Ú]/.test(meta.autor || '') ? meta.autor : '';
      /* autor: catálogo › metadados › ficha catalográfica › nome do arquivo (o arquivo pode citar Jung num livro sobre Jung) */
      const autor = cat?.autor || autorConhecido(meta.autor || '') || autorConhecido(cip.autor || '') || cip.autor || metaAutor || sepMeta.autor || sepArq.autor || autorConhecido(bruto) || 'C. G. Jung';
      /* nome do autor que sobrou no fim do título ("… homossexualidade Robert Hopcke") */
      if (autor) { const pa = new Set(norm(autor).split(/[\s.]+/).filter(w => w.length > 1)); let ws = nome.split(/\s+/), k = ws.length;
        while (k > 1 && pa.has(norm(ws[k - 1]).replace(/[^a-z]/g, ''))) k--; if (k < ws.length && k >= 2) nome = ws.slice(0, k).join(' ').replace(/[\s.,;:-]+$/, ''); }
      const editoraF = editora || cip.editora || '', anoF = ano || cip.ano || '';
      const vozes = /obras completas/i.test(meta.titulo || '') || /\bOC\b/.test(bruto) || (!!cat?.vol && /vozes/i.test(editoraF + bruto));
      const semDados = !cat && !cip.autor && !metaAutor && !sepMeta.autor && !sepArq.autor && !autorConhecido((meta.autor || '') + ' ' + bruto);
      IDX = null;
      LIVROS.push({ id, arquivo: f.name, tamanho: f.size, daPasta: !!f.daPasta, autor, titulo: nome, vol: vol ? 'OC ' + vol : (cat?.vol || VOL_OC[norm(nome)] || ''), edicao: vozes && (!editoraF || /vozes/i.test(editoraF)) ? 'Ed. Vozes (Obras Completas)' : editoraF ? 'Ed. ' + editoraF.replace(/^Ed(itora)?\.?\s+/i, '') : vozes ? 'Ed. Vozes (Obras Completas)' : '', ano: anoF, offset: pags.offset || 0, tipo, paginas: pags.length, ...(pags.ocr ? { ocr: pags.ocr } : {}) });
      if (dados) { const l = LIVROS[LIVROS.length - 1]; for (const [k, v] of Object.entries(dados)) if (v !== '' && v != null) { l[k] = k === 'offset' ? +v || 0 : v; if (k === 'titulo') nome = v; } }
      await kvSet('jung:livros', LIVROS);
      /* livro com texto limpo ensina vocabulário ao OCR (nomes, termos técnicos, latim) */
      if (!pags.ocr && typeof aprendeVocab === 'function') aprendeVocab(pags).catch(() => {});
      toast(`${nome}: ${pags.length} ${tipo === 'epub' ? 'partes' : 'páginas'} indexadas${pags.ocr ? ` com OCR (confiança média ${pags.ocr.media}%${pags.ocr.baixas.length ? `; ${pags.ocr.baixas.length} para revisar` : ''})` : ''} e ligadas aos temas, emoções e obras${semDados ? '. Não achei o autor no livro: confira na Minha biblioteca' : ` · ${autor}${cat?.vol ? ' · ' + cat.vol : ''}`}`);
    } catch (er) { toast(er?.ocrPausa ? er.message : `Não consegui ler ${f.name}${er?.message && /DRM|Calibre|OCR/.test(er.message) ? ': ' + er.message : ''}`); }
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
  /* com o banco SQLite: o índice FTS5 diz em que páginas procurar (frase inteira, ou páginas com todas as palavras importantes);
     só essas páginas são lidas e conferidas. Sem o banco (navegador), varre tudo como antes. */
  let cand = null;
  if (typeof bibSql === 'function' && bibSql()) try {
    cand = new Map(); const add = r => r.forEach(h => { if (!cand.has(h.livro)) cand.set(h.livro, new Set()); cand.get(h.livro).add(h.pagina); });
    add(await bibInv('bib_buscar', { consulta: '"' + q.replace(/"/g, ' ') + '"', limite: 2000 }));
    if (sig.length >= 2) add(await bibInv('bib_buscar', { consulta: sig.map(w => w.slice(0, 5) + '*').join(' '), limite: 2000 }));
  } catch (e) { cand = null; }
  for (const l of LIVROS) {
    if (cand && !cand.has(l.id)) continue;
    const pg = await textoLivro(l.id), pn = TXTN.get(l.id), so = cand?.get(l.id);
    const rx = new RegExp(pal.map(w => w.replace(/[^a-z0-9]/g, '')).filter(Boolean).join('\\s+'), 'g');
    pn.forEach((t, i) => {
      if (so && !so.has(i)) return;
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
      docs.push({ l, i, a, b, tf, n: tk.length, ind: pareceIndice(t.slice(a, b)) });
    } });
  }
  const med = docs.reduce((s, d) => s + d.n, 0) / (docs.length || 1);
  return (IDX = { docs, df, med });
}
/* índice remissivo, sumário, bibliografia: listas de linhas curtas, sem frases; contam pouco na busca */
function pareceIndice(t) {
  const ls = t.split('\n').map(x => x.trim()).filter(Boolean); if (ls.length < 6) return false;
  const curtas = ls.filter(x => x.length < 50 || /^[-–—•]/.test(x) || /\d+\s*$/.test(x)).length / ls.length;
  const frases = (t.match(/[a-zà-ú]{3,}[.!?](\s|$)/g) || []).length, pal = t.split(/\s+/).length;
  return curtas > .6 && frases * 40 < pal;
}
function pontuaDocs(I, pesos, filtro) {
  const N = I.docs.length, k1 = 1.4, bb = .75, res = [];
  for (const d of I.docs) {
    if (filtro && !filtro(d)) continue;
    let sc = 0, cob = 0;
    for (const [w, pw] of pesos) { const f = d.tf.get(w); if (!f) continue; const idf = Math.log(1 + (N - I.df.get(w) + .5) / (I.df.get(w) + .5)); sc += pw * idf * f * (k1 + 1) / (f + k1 * (1 - bb + bb * d.n / I.med)); if (pw === 1) cob++; }
    if (sc > 0) res.push({ d, sc: sc * (1 + .25 * cob) * (d.ind ? .12 : 1) });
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
    <div class="linha"><button class="mini" data-act="jSerieTema">Criar uma série com os melhores trechos</button></div></div>
    <h3 style="margin:14px 0 8px">Trechos (${R.trechos.length})</h3>` +
    R.trechos.map((r, k) => { const d = r.d, t = TXT.get(d.l.id)[d.i], fr = frasesDoTrecho(d, R.pesos), ref = refLivro(d.l, { l: d.l, i: d.i, ini: d.a + 1 });
      let html = esc(t.slice(d.a, d.b).trim()); fr.forEach(f => { const e = esc(f); html = html.replace(e, '<mark>' + e + '</mark>'); });
      return `<div class="trecho"><div class="linha"><b style="flex:1">${esc(d.l.autor || 'C. G. Jung')} · ${esc(d.l.titulo)}${d.l.vol ? ' · ' + esc(d.l.vol) : ''}</b><span class="chip">${esc(ref.pag)}</span>${ref.par ? `<span class="chip">${esc(ref.par)}</span>` : ''}<span class="chip">relevância ${r.rel}%</span></div>
        <p class="peq mut">${esc(d.l.edicao || 'Edição não informada: preencha na biblioteca')}</p>
        ${fr.map((f, j) => `<div class="dica"><b>“${esc(f)}”</b>${blocoParaPost(f, `data-k="${k}" data-j="${j}"`)}<div class="linha"><button class="mini" data-act="jTemaFrase" data-k="${k}" data-j="${j}">Usar na legenda do post atual</button><button class="mini sec" data-act="jTemaCopia" data-k="${k}" data-j="${j}">Copiar com referência</button></div></div>`).join('')}
        <div class="linha"><button class="mini pri" data-act="jAbreNoLivro" data-k="${k}">Abrir no livro, nesta página</button></div>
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
    <h3 style="margin:16px 0 6px">Trechos-chave por tema</h3>${M.temas.map(t => t.fr.map(([f, d]) => { MAPA.lista.push([f, d]); const ref = refLivro(d.l, { l: d.l, i: d.i, ini: d.a + 1 }); return `<div class="dica"><span class="chip">${esc(TEMAS[t.k].n)}</span> <b>“${esc(f)}”</b><br><span class="peq mut">${esc(ref.pag)}${ref.par ? ', ' + esc(ref.par) : ''}</span> <button class="mini sec" data-act="jAbreMapa" data-m="${n}">Abrir no livro</button>${blocoParaPost(f, `data-m="${n++}"`)}</div>`; }).join('')).join('')}
    <div class="linha" style="margin-top:14px"><button class="pri" data-act="jSerieLivro">Criar a série "${esc(l.titulo.slice(0, 40))}" com estes trechos</button></div></div>`);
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
  const pg = TXT.get(r.l.id), semNotas = t => t.split('\n[Notas de rodapé]\n')[0]; let txt = semNotas(pg[r.i].slice(0, r.ini));
  for (let k = r.i; k >= Math.max(0, r.i - 2); k--) {
    let ms = [...txt.matchAll(/(?:^|\n)\s*\[(\d{1,4})\]\s/g)].map(m => +m[1]);
    if (!ms.length && !r.l.ocr) ms = [...txt.matchAll(/(?:^|\n)\s*(\d{1,4})\s+(?=[A-ZÀ-Úa-zà-ú«"“])/g)].map(m => +m[1]).filter(n => n > 0 && n < 3000);
    if (ms.length) return ms[ms.length - 1];
    if (k > 0) txt = semNotas(pg[k - 1]);
  }
  return null;
}
/* paginação: o índice guardado é SEMPRE a página do arquivo (1 = primeira página do PDF);
   a impressa é calculada (arquivo + deslocamento). Navegação usa a do arquivo; referências usam a impressa. */
const pagImpressa = (l, i) => i + 1 + (+l.offset || 0);
const pagRef = (l, i) => l.tipo === 'epub' ? `cap. ${i + 1}` : l.tipo === 'txt' ? `parte ${i + 1}` : pagImpressa(l, i) > 0 ? `p. ${pagImpressa(l, i)}` : `p. pré-textual (PDF p. ${i + 1})`;
const refLivro = (l, r) => {
  const pag = pagRef(l, r.i); const ps = paragrafo(r);
  return { pag, par: ps ? '§ ' + ps : '', txt: `${l.autor || 'C. G. Jung'}, ${l.titulo}${l.vol ? ' (' + l.vol + ')' : ''}${l.edicao ? ', ' + l.edicao : ''}${l.ano ? ', ' + l.ano : ''}, ${pag}${ps ? ', § ' + ps : ''}` };
};
/* volume das Obras Completas a partir do título */
const VOL_OC = Object.fromEntries(JUNG_OBRAS.filter(o => o[0].startsWith('OC')).map(o => [norm(o[1]), o[0]]));
/* conceito → trechos transcritos que o nomeiam (atualiza sozinho com cada livro novo) */
const _tcCache = new Map();
function trechosDoConceito(c, n = 2) {
  if (typeof TL === 'undefined' || !TL?.trechos) return [];
  const k = c[0]; if (_tcCache.has(k)) return _tcCache.get(k);
  const nomes = k.replace(/\(([^)]*)\)/g, ',$1').split(/[,/]| ou /).map(x => normT(x).trim()).filter(x => x.length > 3);
  const rx = nomes.map(x => new RegExp('(^|[^a-z])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es)?([^a-z]|$)'));
  const r = TL.trechos.map(t => { const tt = normT(t.tit + ' ' + t.anc), tc = normT(t.cit); return { t, v: rx.reduce((a, x) => a + (x.test(tt) ? 3 : 0) + (x.test(tc) ? 1 : 0), 0) + (t.l.startsWith('oc') ? .5 : 0) }; })
    .filter(x => x.v >= 1.5).sort((a, b) => b.v - a.v).slice(0, n).map(x => x.t);
  if (r.length) _tcCache.set(k, r); return r;
}
/* cartão de um trecho: citação, título, fonte numa linha só, emoções e ações */
function cartaoTrecho(c, i, p) {
  const t = c.tl, livro = t ? ((typeof TL !== 'undefined' && TL?.livros?.[t.l]) || c[2]) : [c[1], c[2]].filter(Boolean).join(' · '), fonte = t ? t.f : [c[3], c[4]].filter(Boolean).join(' · ');
  const tit = t ? t.tit : '', longo = c[0].length > 420;
  return `<article class="trcard"><blockquote class="${longo ? 'trlongo' : ''}">“${esc(c[0])}”</blockquote>${longo ? '<button class="mini sec trmais" data-trmais>Ler o trecho inteiro</button>' : ''}
    <p class="trfonte">${tit ? `<b>${esc(tit)}</b> · ` : ''}<span class="mut">${esc(fonte || livro)}</span></p>
    <div class="linha trpe"><span style="flex:1"></span>${(LIVROS || []).length ? `<button class="mini sec" data-act="jProcura" data-q="${esc(c[0])}">Achar nos meus livros</button>` : ''}${p?.texto ? `<button class="mini pri" data-act="jCitar" data-c="${i}">Usar na legenda</button>` : ''}${i >= CITACOES0.length ? `<button class="mini sec" data-act="jRmCit" data-i="${i - CITACOES0.length}">Remover</button>` : ''}</div></article>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-trmais]'); if (!b) return; const q = b.previousElementSibling; q.classList.toggle('trlongo'); b.textContent = q.classList.contains('trlongo') ? 'Ler o trecho inteiro' : 'Mostrar menos'; });
const todasCitacoes = () => [...CITACOES0, ...(S.perfil.citacoes || [])];
const refCit = c => c.ref || `C. G. Jung, ${c[1]}${c[2] ? ' (' + c[2] + ')' : ''}, ${c[3]}${c[4] ? '. ' + c[4] : ''}`;

/* ============ tela ============ */
V.jung = () => {
  if (jAba === 'citacoes') jAba = 'buscar';
  if (jAba === 'naodisse') jAba = 'buscar';
  jAba = 'buscar'; /* a biblioteca tem só os trechos; a aba de conceitos saiu */
  const q = norm(jFiltro), xq = q ? expandeBusca(jFiltro) : null;
  const ok = (txt, temas) => !q || norm(txt).includes(q) || (temas || '').split(' ').some(k => xq.temas.includes(k));
  const p = P();
  let corpo = '';
  if (jAba === 'buscar') {
    const L = LIVROS || [];
    corpo = `<section class="pan"><h2>Digite uma frase, ideia ou palavra</h2>
      <textarea id="jq" rows="2" placeholder="Uma frase (ex.: tornando consciente a escuridão) ou um tema descrito (ex.: quero falar da culpa de quem cuida dos pais idosos)" style="margin-top:10px">${esc(jQ)}</textarea>
      <div class="linha" style="margin-top:8px"><button class="pri" data-act="jBuscaTema">Pesquisar</button>${jQ ? '<button class="sec" data-act="jLimpa">Limpar</button>' : ''}</div>
      <p class="peq mut" id="jEst" style="margin-top:8px">${esc(jEstado)}</p>${jRes ? (jRes.trechos ? resultadosTema(jRes) : resultadosJung(jRes)) : ''}</section></section>`;
    const bibl = `<section class="pan" style="margin-top:16px"><div class="linha"><h2 style="flex:1">Minha biblioteca</h2></div>
      <p class="peq mut" style="margin:6px 0 10px">PDF, EPUB, MOBI, TXT ou fotos. Os livros ficam só neste computador.</p>
      ${L.length ? `<div class="serieslist">${L.map((l, i) => `<div class="serieitem"><b>${esc(l.titulo)}</b><span class="peq mut">${l.paginas} ${l.tipo === 'epub' ? 'partes' : 'páginas'}</span>${l.ocr ? `<span class="chip ${l.ocr.baixas.length ? 'ocrbaixa' : ''}" title="Lido com OCR; ${l.ocr.baixas.length} páginas com confiança abaixo de 75% — use Ler › Próxima a revisar">OCR ${l.ocr.media}%</span>` : ''}
        <select data-liv="${i}" data-campo="autor" style="width:auto">${[...new Set([...AUTORES, l.autor || 'C. G. Jung'])].map(a => `<option ${(l.autor || 'C. G. Jung') === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}<option value="__outro">Outro autor…</option></select>
        <input data-liv="${i}" data-campo="titulo" value="${esc(l.titulo)}" placeholder="Título" style="width:auto;flex:1">
        <input data-liv="${i}" data-campo="vol" value="${esc(l.vol)}" placeholder="Volume (ex.: OC 9/1)" style="width:130px">
        <input data-liv="${i}" data-campo="edicao" value="${esc(l.edicao)}" placeholder="Edição (ex.: Vozes, 11ª ed.)" style="width:190px">
        <input data-liv="${i}" data-campo="ano" value="${esc(l.ano)}" placeholder="Ano" style="width:70px">
        ${l.tipo === 'pdf' || l.tipo === 'img' ? `<label class="peq" style="margin:0">pág. impressa = pág. do arquivo + <input type="number" data-liv="${i}" data-campo="offset" value="${+l.offset || 0}" style="width:70px"></label>` : ''}
 <button class="mini pri" data-act="jLer" data-i="${i}">Ler</button><button class="mini" data-act="jMapa" data-i="${i}">Mapa do livro</button>
        <button class="mini sec" data-act="jRmLivro" data-i="${i}" aria-label="Remover livro">×</button></div>`).join('')}</div>` : '<p class="peq">Nenhum livro importado.</p>'}</section>`;;
    corpo += (() => { let corpo = '';
    corpo = `
    <div class="trlista">${(typeof jListaCit === 'function' ? jListaCit() : todasCitacoes().slice(0, 60).map((c, i) => [c, i])).map(([c, i]) => ok(c.join(' '), c[6]) ? cartaoTrecho(c, i, p) : '').join('')}</div>`;
    return `<h2 style="margin:20px 0 10px">${jQ ? ((typeof jListaCit === 'function' && jListaCit.n) ? (jListaCit.perto ? jListaCit.perto.dir === 0 ? `Nenhum trecho dos livros fala de “${esc(jQ.trim())}” · ${jListaCit.perto.n} de tema próximo (${esc(jListaCit.perto.nome)})` : `${jListaCit.perto.dir} ${jListaCit.perto.dir === 1 ? 'trecho fala' : 'trechos falam'} de “${esc(jQ.trim())}” · depois, ${jListaCit.perto.n} de tema próximo (${esc(jListaCit.perto.nome)})` : jListaCit.semPalavra ? `Nenhum trecho dos livros fala de “${esc(jQ.trim())}”. ${jListaCit.n === 1 ? 'Este só se aproxima' : `Estes ${jListaCit.n.toLocaleString('pt-BR')} só se aproximam`} pelo tema` : `Trechos: ${jListaCit.n.toLocaleString('pt-BR')} cruzam com a sua busca, do que mais cruza para o que menos`) : `Nenhum trecho cruza com “${esc(jQ)}”. Tente outra palavra.`) : 'Trechos'}</h2>` + corpo+((typeof jListaCit === 'function' && jListaCit.mais ? `<div class="linha" style="justify-content:center;margin-top:12px"><button data-act="jMaisCit">Mostrar mais</button></div>` : '')); })() + bibl;
  } else if (jAba === 'conceitos') {
    corpo = `<div class="simbs">${JUNG_CONCEITOS.filter(c => ok(c.join(' '), c[1])).map(c => `<div class="obra"><b>${esc(c[0])}</b><p class="peq">${esc(c[2])}</p><p class="peq"><span class="mut">Onde ler:</span> ${esc(c[3])}</p><p class="peq"><span class="mut">Pergunta para post:</span> ${esc(c[4])}</p>${trechosDoConceito(c).map(t => `<blockquote class="peq" style="margin:8px 0 0;border-left:2px solid var(--ouro);padding-left:8px">“${esc(t.cit.replace(/^\s*["“]|["”]\s*$/g, '').slice(0, 260))}${t.cit.length > 262 ? '…' : ''}”<br><span class="mut">${esc(t.f)}</span></blockquote>`).join('')}<div class="linha">${c[1].split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div>
      <div class="linha"><button class="mini sec" data-act="jProcura" data-q="${esc(c[0].replace(/\s*\(.*\)/, ''))}">Onde aparece nos livros</button>${p?.texto ? `<button class="mini" data-act="jPergunta" data-q="${esc(c[4])}">Usar a pergunta</button>` : ''}</div></div>`).join('')}</div>`;
  } else if (jAba === 'obras') {
    const chips = t => `<div class="linha">${t.split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div>`;
    corpo = `<h2 style="margin:4px 0 10px">C. G. Jung</h2><div class="simbs">${JUNG_OBRAS.filter(o => ok(o.join(' '), o[3])).map(o => `<div class="obra"><b>${esc(o[1])}</b><span class="peq mut">${esc(o[0])} · ${esc(o[2])}</span><p class="peq">${esc(o[4])}</p><p class="peq"><span class="mut">Conceitos:</span> ${esc(o[5])}</p>${chips(o[3])}</div>`).join('')}</div>` +
      AUTORES.slice(1).map(a => { const l = AUTORES_OBRAS.filter(o => o[0] === a && ok(o.join(' '), o[3])); return l.length ? `<h2 style="margin:22px 0 10px">${esc(a)}</h2><div class="simbs">${l.map(o => `<div class="obra"><b>${esc(o[1])}</b><span class="peq mut">${esc(o[2])}</span><p class="peq">${esc(o[4])}</p>${chips(o[3])}<div class="linha"><button class="mini sec" data-act="jProcura" data-q="${esc(o[1])}">Procurar nos meus livros</button></div></div>`).join('')}</div>` : ''; }).join('');
  } else if (jAba === 'emocoes') {
    corpo = `<div class="simbs">${EMOCOES.filter(e => ok(e[0] + ' ' + e[1] + ' ' + e[3].join(' '), e[2])).map(e => `<div class="obra">${sw(e[5])}<b>${esc(e[0])}</b><span class="peq mut">família: ${esc(e[1])}</span><p class="peq"><span class="mut">No corpo:</span> ${esc(e[4])}</p><p class="peq"><span class="mut">Palavras que a revelam:</span> ${esc(e[3].slice(0, 10).join(', '))}…</p><p class="peq mut"><i>${esc(e[6])}</i></p><div class="linha">${e[2].split(' ').map(k => TEMAS[k] ? `<span class="chip">${esc(TEMAS[k].n)}</span>` : '').join('')}</div></div>`).join('')}</div>`;

  } else {
    corpo = `<p class="peq mut" style="margin-bottom:10px">Frases que circulam como de Jung, mas não aparecem assim na obra. Evite usar sem fonte: um psicólogo citando errado perde credibilidade.</p><div class="simbs">${NAO_DISSE.map(x => `<div class="obra"><b>${esc(x[0])}</b><p class="peq">${esc(x[1])}</p></div>`).join('')}</div>`;
  }
  return `<div class="topo"><div><h1>Biblioteca</h1></div><button class="sec" data-act="jImport" title="Trazer um livro (PDF, EPUB, TXT) para a biblioteca">＋ Importar livro</button></div>
  ${corpo}`;
};
function resultadosJung(R) {
  const p = P(); let h = '';
  if (R.cit.length) h += `<h3 style="margin:14px 0 8px">Trechos</h3>` + R.cit.map(({ c, sc }) => `<div class="dica ok"><b>“${esc(c[0])}”</b><br><span class="peq">${esc(refCit(c))} · confiança ${esc(c[5])}${sc < 100 ? ' · parecida' : ''}</span>${p?.texto ? `<br><button class="mini pri" data-act="jCitar" data-c="${todasCitacoes().indexOf(c)}">Usar na legenda</button>` : ''}</div>`).join('');
  if (R.nd.length) h += `<h3 style="margin:14px 0 8px">Atenção</h3>` + R.nd.map(x => `<div class="dica al"><b>${esc(x[0])}</b><br><span class="peq">${esc(x[1])}</span></div>`).join('');
  if (R.livros.length) h += `<h3 style="margin:14px 0 8px">Nos seus livros (${R.livros.length})</h3>` + R.livros.map((r, k) => { const t = trecho(r), ref = refLivro(r.l, r);
    return `<div class="trecho"><div class="linha"><b style="flex:1">${esc(r.l.autor || 'C. G. Jung')} · ${esc(r.l.titulo)}${r.l.vol ? ' · ' + esc(r.l.vol) : ''}</b><span class="chip">${esc(ref.pag)}</span>${ref.par ? `<span class="chip" title="Parágrafo provável, confira no livro">${esc(ref.par)}</span>` : ''}<span class="chip">${r.aprox ? 'parecida ' + r.sc + '%' : 'frase exata'}</span></div>
      <p class="peq mut">${esc(r.l.edicao || 'Edição não informada: preencha na biblioteca')}</p><blockquote>${t.html}</blockquote>
      <div class="linha"><button class="mini pri" data-act="jAbreNoLivro" data-k="${k}">Abrir no livro</button><button class="mini sec" data-act="jPagina" data-k="${k}">Ver a página inteira</button>${p?.texto ? `<button class="mini pri" data-act="jUsarTrecho" data-k="${k}">Usar na legenda</button>` : ''}<button class="mini sec" data-act="jCopiar" data-k="${k}">Copiar com referência</button></div></div>`; }).join('');
  if (!h) h = `<p class="peq" style="margin-top:12px">${(LIVROS || []).length ? 'Não encontrei essa frase nos seus livros nem nos trechos. Tente menos palavras ou outra tradução.' : 'Nada nos trechos do programa. Importe seus livros de Jung para buscar no texto completo.'}</p>`;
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
    <label>Conceitos ligados</label>${J.conceitos.slice(0, 4).map(c => `<p class="peq"><b>${esc(c[0])}</b>: ${esc(c[2])} <span class="mut">(${esc(c[3])})</span></p>`).join('')}
    <label>Para aprofundar</label><p class="peq">${J.obras.slice(0, 3).map(o => `${esc(o[1])} <span class="mut">(Jung, ${esc(o[0])})</span>`).join(' · ')}${(() => { const l = AUTORES_OBRAS.filter(o => o[3].split(' ').some(k => p.temas.slice(0, 3).includes(k))).slice(0, 3); return l.length ? ' · ' + l.map(o => `${esc(o[1])} <span class="mut">(${esc(o[0])})</span>`).join(' · ') : ''; })()}</p>
    ${cits.length ? `<label>Trechos</label>${cits.map(c => `<div class="dica"><b>“${esc(c[0])}”</b><br><span class="peq">${esc(refCit(c))}</span><br><button class="mini ${p.citacao?.texto === c[0] ? 'pri' : ''}" data-act="jCitar" data-c="${todasCitacoes().indexOf(c)}">${p.citacao?.texto === c[0] ? 'Na legenda' : 'Usar na legenda'}</button></div>`).join('')}` : ''}
    ${p.citacao ? `<p class="peq" style="margin-top:8px">Na legenda: “${esc(p.citacao.texto.slice(0, 90))}${p.citacao.texto.length > 90 ? '…' : ''}” <button class="mini sec" data-act="jTiraCit">Tirar</button></p>` : ''}
    <div class="linha" style="margin-top:8px"><button class="mini pri" data-act="jTextoTema">Trechos sobre este texto</button><button class="mini sec" data-act="jMeuTexto">Esta frase aparece nos livros?</button></div></details>`;
  return h.replace('<div class="corr" id="corr"></div>', '<div class="corr" id="corr"></div>' + painel);
};
/* legenda com a citação e a referência completa */
const _soEsp = x => String(x || '').replace(/\s+/g, ' ').trim();
/* as lâminas (até 10) não cabem o trecho inteiro do post: o resto fica só na legenda */
const lamCurtas = p => !!p?.citacao && _soEsp(p.texto) === _soEsp(p.citacao.texto) && p.formato !== 'unico' && _soEsp((p.slides || []).map(s => s.texto || '').join(' ')).length < _soEsp(p.citacao.texto).length * .9;
const _legendaAntiga = gerarLegenda;
gerarLegenda = function (post) {
  const s = _legendaAntiga(post); if (!post.citacao) return s;
  const bloco = `“${post.citacao.texto}”\n(${post.citacao.ref})`;
  /* o texto do post já é o próprio trecho: a citação entra no lugar dele, uma vez só (antes saía duas vezes) */
  const tx = (post.texto || '').trim().replace(/\n\s*-{3,}\s*(\n|$)/g, '\n\n'), j = tx ? s.indexOf(tx) : -1;
  if (j >= 0 && _soEsp(tx) === _soEsp(post.citacao.texto)) return s.slice(0, j) + bloco + s.slice(j + tx.length);
  const k = s.lastIndexOf('\n\n— ');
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
  if (a === 'jLimpa') { jQ = ''; jRes = null; jEstado = ''; return render(); }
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
    poeCitacao(p, txt, ref); save(); return toast('Adicionado à legenda com a referência');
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
  

  if (a === 'jProcura' || a === 'jMeuTexto') { jQ = a === 'jMeuTexto' ? (p.texto.split(/(?<=[.!?])\s/)[0] || p.texto).slice(0, 160) : b.dataset.q; jAba = 'buscar'; ir('jung'); return fazBusca(); }
  if (a === 'jImport') return modalImport();
  if (a === 'jImpEsc') return $('#jArq').click();
  if (a === 'jImpOk') { const f = window._impArq || []; if (!f.length) return toast('Selecione ou arraste o livro.'); const d = {}; document.querySelectorAll('#ficha [data-imp]').forEach(x => d[x.dataset.imp] = x.value.trim()); fecharFicha(); window._impArq = null; const m = {}; for (const k in d) if (d[k]) m[k] = k === 'offset' ? +d[k] || 0 : d[k]; return importarLivros(f, { manter: m }); }
  if (a === 'jRmLivro') { const l = LIVROS[+b.dataset.i]; if (!confirm(`Remover "${l.titulo}" da biblioteca?`)) return; LIVROS.splice(+b.dataset.i, 1); await kvSet('jung:livros', LIVROS); await kvSet('jung:txt:' + l.id, undefined); await kvSet('jung:arq:' + l.id, undefined); TXT.delete(l.id); TXTN.delete(l.id); /* a pesquisa aberta ainda apontava para o livro removido e travava a tela */ jRes = null; jUltimos = []; return jQ && LIVROS.length ? fazBusca() : render(); }
  if (a === 'jCitar') { const c = todasCitacoes()[+b.dataset.c]; poeCitacao(p, c[0], refCit(c)); save(); toast('Trecho e referência adicionados à legenda'); return render(); }
  if (a === 'jTiraCit') { delete p.citacao; p.legenda = gerarLegenda(p); save(); return render(); }
  if (a === 'jUsarTrecho' || a === 'jCopiar') {
    const r = jUltimos[+b.dataset.k], t = trecho(r), ref = refLivro(r.l, r).txt;
    if (a === 'jCopiar') { navigator.clipboard?.writeText(`“${t.texto}”\n(${ref})`); return toast('Trecho copiado com a referência'); }
    poeCitacao(p, r.aprox ? t.texto : t.meio, ref); save(); return toast('Trecho e referência adicionados à legenda');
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
  if (t.id === 'jArq' && t.files.length) return impEscolhe([...t.files]);
  if (t.dataset.liv != null && t.value === '__outro') { const nv = (prompt('Nome do autor:') || '').trim(); if (!nv) return render(); t.value = nv; const o = document.createElement('option'); o.textContent = nv; t.appendChild(o); t.value = nv; }
  if (t.dataset.liv != null) { const l = LIVROS[+t.dataset.liv]; l[t.dataset.campo] = t.dataset.campo === 'offset' ? +t.value || 0 : t.value; await kvSet('jung:livros', LIVROS); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.target.id === 'jq') { e.preventDefault(); $('#view [data-act="jBuscaTema"], #view [data-act="jBusca"]')?.click(); } });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'jf') { jFiltro = t.value; const pos = t.selectionStart; render().then(() => { const n = $('#jf'); n.focus(); n.setSelectionRange(pos, pos); }); }
});
document.addEventListener('toggle', e => { if (e.target.classList?.contains('jungbox')) { S.jungAberto = e.target.open; save(); } }, true);
carregaLivros();   /* sem leitura automática da pasta: só entra o livro importado à mão */

/* ============ leitor: o livro inteiro dentro do programa ============ */
const PDFDOC = new Map();
async function bytesLivro(l) {
  let buf = await kvGet('jung:arq:' + l.id);
  if (!buf && l.daPasta && T?.core) { const b = atob(await T.core.invoke('ler_biblioteca', { nome: l.arquivo })); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); buf = u.buffer; }
  return buf;
}
let LEITOR = null;
async function abrirLeitor(l, pag = 0, marca = '') {
  LEITOR = { l, pag, marca, zoom: 1 };
  modal(`<div class="leitor"><div class="ltopo"><b>${esc(l.autor || 'C. G. Jung')} · ${esc(l.titulo)}</b><span class="mut peq">${esc(l.edicao || '')}</span>
    <div class="linha"><button class="mini" data-act="lAnt" aria-label="Página anterior">‹</button><input id="lPag" type="number" min="1" max="${l.paginas}" style="width:80px"><span class="peq mut">de ${l.paginas}</span><button class="mini" data-act="lProx" aria-label="Próxima página">›</button>
    ${l.tipo === 'pdf' || l.tipo === 'img' ? '<button class="mini sec" data-act="lZoom" data-v="-1">A−</button><button class="mini sec" data-act="lZoom" data-v="1">A+</button><button class="mini sec" data-act="lModo">Ver como texto</button>' : ''}
    ${l.ocr ? '<button class="mini sec" data-act="lCorrige" title="Corrigir à mão o texto lido pelo OCR nesta página">Corrigir texto</button><button class="mini sec" data-act="lRele" title="Ler esta página de novo com mais cuidado (três tentativas)">Reler com OCR</button><button class="mini sec" data-act="lRevisar" title="Ir para a próxima página com confiança baixa">Próxima a revisar</button>' : ''}</div></div>
    ${l.ocr ? `<div class="peq mut" id="lOcr"></div>` : ''}
    ${marca ? `<div class="dica ok peq">Trecho procurado: “${esc(marca.slice(0, 220))}${marca.length > 220 ? '…' : ''}”</div>` : ''}
    <div class="lcorpo" id="lCorpo"><p class="mut peq">Abrindo…</p></div></div>`);
  $('#ficha .fcaixa').classList.add('larga');
  desenhaPagina();
}
async function desenhaPagina() {
  const L = LEITOR, el = $('#lCorpo'); if (!L || !el) return;
  L.pag = Math.max(0, Math.min(L.l.paginas - 1, L.pag)); const inp = $('#lPag'); if (inp) inp.value = L.pag + 1;
  const oc = $('#lOcr'); if (oc && L.l.ocr) { const c = L.l.ocr.conf?.[L.pag]; oc.innerHTML = `Lido com OCR · confiança desta página: <b class="${c != null && c < 75 ? 'ocrbaixa' : ''}">${c == null ? 'página em branco' : c + '%'}</b> · média do livro ${L.l.ocr.media}% · ${L.l.ocr.baixas.length} páginas para revisar`; }
  const comoTexto = (L.l.tipo !== 'pdf' && L.l.tipo !== 'img') || L.texto;
  if (!comoTexto && L.l.tipo === 'img') {
    const arq = await kvGet('jung:arq:' + L.l.id);
    if (arq?.[L.pag]) { const u = URL.createObjectURL(new Blob([arq[L.pag]])); el.innerHTML = `<img src="${u}" style="width:${Math.round(100 * L.zoom)}%;max-width:none;display:block;margin:0 auto">`; el.scrollTop = 0; return; }
    L.texto = true;
  }
  if (!comoTexto && L.l.tipo === 'pdf') {
    try {
      let doc = PDFDOC.get(L.l.id);
      if (!doc) { const buf = await bytesLivro(L.l); if (!buf) throw new Error('sem arquivo'); const pdfjs = await import('./vendor/pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = new URL('vendor/pdf.worker.min.mjs', location.href).href; doc = await pdfjs.getDocument({ data: buf.slice(0) }).promise; PDFDOC.set(L.l.id, doc); }
      const pg = await doc.getPage(L.pag + 1), v0 = pg.getViewport({ scale: 1 });
      const w = Math.min(el.clientWidth || 860, 980) * L.zoom, vp = pg.getViewport({ scale: (w / v0.width) * (window.devicePixelRatio || 1) });
      const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; c.style.width = w + 'px';
      await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      el.innerHTML = ''; el.appendChild(c); el.scrollTop = 0; return;
    } catch (er) { L.texto = true; }
  }
  await textoLivro(L.l.id); const t = TXT.get(L.l.id)[L.pag] || '';
  let h = esc(t);
  if (L.marca) { const m = esc(L.marca.slice(0, 120)); h = h.includes(m) ? h.replace(m, '<mark>' + m + '</mark>') : h; }
  el.innerHTML = `<div class="paginaj">${h}</div>`; $('#lCorpo mark')?.scrollIntoView({ block: 'center' });
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'lAnt') { LEITOR.pag--; return desenhaPagina(); }
  if (a === 'lProx') { LEITOR.pag++; return desenhaPagina(); }
  if (a === 'lZoom') { LEITOR.zoom = Math.max(.6, Math.min(2.2, LEITOR.zoom + .2 * +b.dataset.v)); return desenhaPagina(); }
  if (a === 'lModo') { LEITOR.texto = !LEITOR.texto; b.textContent = LEITOR.texto ? 'Ver a página original' : 'Ver como texto'; return desenhaPagina(); }
  if (a === 'lCorrige') {
    const el = $('#lCorpo'), t = (await textoLivro(LEITOR.l.id))[LEITOR.pag] || '';
    el.innerHTML = `<div class="dica peq">Corrija o texto desta página. Ao salvar, a busca e as ligações passam a usar a versão corrigida.</div><textarea id="lTxt" class="corrige" spellcheck="true" lang="pt-BR">${esc(t)}</textarea><div class="linha"><button data-act="lSalvaTxt">Salvar correção</button><button class="sec" data-act="lCancela">Cancelar</button></div>`; return;
  }
  if (a === 'lCancela') return desenhaPagina();
  if (a === 'lSalvaTxt') { await salvaPaginaTexto(LEITOR.l, LEITOR.pag, $('#lTxt').value, null); toast('Correção salva'); LEITOR.texto = true; return desenhaPagina(); }
  if (a === 'lRele') {
    b.disabled = true; b.textContent = 'Relendo…';
    try { const r = await relerPagina(LEITOR.l, LEITOR.pag); const ant = LEITOR.l.ocr?.conf?.[LEITOR.pag];
      if (ant == null || r.conf >= ant) { await salvaPaginaTexto(LEITOR.l, LEITOR.pag, r.texto, r.branco ? null : r.conf); toast(`Página relida: confiança ${r.conf}%`); } else toast(`A nova leitura (${r.conf}%) não superou a anterior (${ant}%); mantive a anterior`);
    } catch (er) { toast('Não consegui reler: ' + (er?.message || 'erro')); }
    b.disabled = false; b.textContent = 'Reler com OCR'; LEITOR.texto = true; return desenhaPagina();
  }
  if (a === 'lRevisar') { const bx = LEITOR.l.ocr?.baixas || []; const prox = bx.find(i => i > LEITOR.pag) ?? bx[0]; if (prox == null) return toast('Nenhuma página com confiança baixa'); LEITOR.pag = prox; LEITOR.texto = false; return desenhaPagina(); }
  if (a === 'jLer') { const l = LIVROS[+b.dataset.i]; return abrirLeitor(l, 0); }
  if (a === 'jAbreNoLivro') {
    const r = jUltimos[+b.dataset.k], l = r.l || r.d.l, i = r.l ? r.i : r.d.i;
    const marca = r.l ? TXT.get(l.id)[i].slice(r.ini, r.fim) : (frasesDoTrecho(r.d, jRes.pesos, 1)[0] || '');
    return abrirLeitor(l, i, marca);
  }
  if (a === 'jAbreMapa') { const [f, d] = MAPA.lista[+b.dataset.m]; return abrirLeitor(d.l, d.i, f); }
});
document.addEventListener('change', e => { if (e.target.id === 'lPag' && LEITOR) { LEITOR.pag = (+e.target.value || 1) - 1; desenhaPagina(); } });
document.addEventListener('keydown', e => { if (!LEITOR || !$('#lCorpo') || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') { LEITOR.pag++; desenhaPagina(); } if (e.key === 'ArrowLeft') { LEITOR.pag--; desenhaPagina(); } });

/* janela de importação: dados do livro + caixa para selecionar ou arrastar o arquivo */
function impEscolhe(f) { window._impArq = f; const z = $('#impZona'); if (z) z.innerHTML = '<b>' + f.map(x => esc(x.name)).join('<br>') + '</b><br><span class="peq mut">Clique para trocar</span>'; }
function modalImport() {
  window._impArq = null;
  const m = modal(`<div class="ftxt"><h2>Importar livro</h2>
    <div id="impZona" data-act="jImpEsc" style="border:2px dashed var(--ouro);border-radius:10px;padding:28px;text-align:center;cursor:pointer;margin:12px 0">Arraste o livro aqui ou clique para selecionar<br><span class="peq mut">PDF, EPUB, MOBI, TXT ou fotos das páginas</span></div>
    <input type="file" id="jArq" accept=".pdf,.epub,.mobi,.azw3,.azw,.prc,.txt,.png,.jpg,.jpeg,.webp,.bmp" multiple hidden>
    <p class="peq mut">Deixe em branco o que não souber: o programa tenta descobrir pelo arquivo.</p>
    <div class="nums2" style="margin-top:8px">
      <input data-imp="titulo" placeholder="Título" style="grid-column:1/-1">
      <input data-imp="autor" placeholder="Autor (ex.: C. G. Jung)" list="impAutores"><datalist id="impAutores">${AUTORES.map(a => `<option value="${esc(a)}">`).join('')}</datalist>
      <input data-imp="vol" placeholder="Volume (ex.: OC 9/1)">
      <input data-imp="edicao" placeholder="Edição (ex.: Vozes, 11ª ed.)">
      <input data-imp="ano" placeholder="Ano">
    </div>
    <div class="linha" style="margin-top:14px;justify-content:flex-end"><button class="sec" data-act="fechaFicha">Cancelar</button><button class="pri" data-act="jImpOk">Importar</button></div></div>`);
  const cx = m.querySelector('.fcaixa'); cx.style.maxWidth = '620px'; cx.style.display = 'block';
  const z = m.querySelector('#impZona');
  z.addEventListener('dragover', e => { e.preventDefault(); z.style.background = 'rgba(200,164,93,.12)'; });
  z.addEventListener('dragleave', () => z.style.background = '');
  z.addEventListener('drop', e => { e.preventDefault(); z.style.background = ''; if (e.dataTransfer.files.length) impEscolhe([...e.dataTransfer.files]); });
}
