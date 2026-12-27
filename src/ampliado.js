/* Ateliê Psi · séries com identidade + acervo ampliado (Wikidata) + fundo da obra */

/* ============ séries: de qualquer coisa, não só mandalas ============ */
window.SERIE_TIPOS = {
  livre: ['Livre', 'Só o nome e a unidade visual.'],
  tema: ['Tema', 'Um assunto psicológico atravessa a série (ex.: sombra, luto, vínculos).'],
  artista: ['Artista', 'Cada post dialoga com a obra de um mesmo pintor.'],
  movimento: ['Movimento', 'A série inteira num mesmo estilo (ex.: só Barroco).'],
  simbolo: ['Símbolo', 'Um símbolo recorrente em todas as imagens (ex.: a serpente, a escada).'],
  mandala: ['Mandala', 'Mandalas junguianas no estilo do Livro Vermelho.'],
  colagem: ['Colagem em cor', 'Recortes de obras sobre uma mesma cor sólida.'],
  fundo: ['Fundo de obra', 'Todas as imagens com o mesmo fundo de uma obra real.'],
  formato: ['Formato fixo', 'Um quadro recorrente (ex.: “Pergunta da semana”, “Obra comentada”).']
};
window.SERIES_CFG0 = {
  'Mandalas da psique': { tipo: 'mandala', valor: 'flor' },
  'Arquétipos': { tipo: 'tema', valor: 'arquetipo' },
  'Emoções no dia a dia': { tipo: 'formato', valor: 'Uma emoção comum, uma obra e um exemplo do cotidiano' },
  'Obras que falam de nós': { tipo: 'formato', valor: 'Obra comentada: o que a pintura revela sobre a vida de hoje' },
  'Sonhos e símbolos': { tipo: 'simbolo', valor: '' },
  'A sombra em Goya': { tipo: 'artista', valor: 'Francisco de Goya' },
  'Luz e trevas (Barroco)': { tipo: 'movimento', valor: 'bar' },
  'Vínculos: casal e família': { tipo: 'tema', valor: 'amor' },
  'Fragmentos em cor': { tipo: 'colagem', valor: '#1f3a5f' },
  'Envelhecer com sentido': { tipo: 'tema', valor: 'tempo' }
};
const cfgSerie = n => (S.perfil.seriesCfg || {})[n] || SERIES_CFG0[n] || { tipo: 'livre', valor: '' };
function valoresTipo(tipo) {
  if (tipo === 'tema') return Object.entries(TEMAS).map(([k, t]) => [k, t.n]);
  if (tipo === 'artista') return Object.keys(ARTISTAS).sort().map(n => [n, n]);
  if (tipo === 'movimento') return Object.entries(MOVS).filter(([k]) => !['man', 'col'].includes(k)).map(([k, m]) => [k, m.n]);
  if (tipo === 'simbolo') return [['', 'Escolher símbolo...'], ...SIMBOLOS.map(s => [s[0], s[1]])];
  if (tipo === 'mandala') return MANDALAS.map(m => [m[0], m[1]]);
  return null;
}
function nomeValor(c) {
  const v = valoresTipo(c.tipo); if (!v) return c.valor || '';
  return (v.find(x => x[0] === c.valor) || [])[1] || c.valor || '';
}
/* aplica a identidade da série ao post */
function aplicarSerie(p) {
  if (!p.serie || !(typeof textoDoPost === 'function' ? textoDoPost(p) : p.texto)) return;
  const c = cfgSerie(p.serie);
  if (c.trava) { Object.assign(p, JSON.parse(JSON.stringify(c.trava))); return; }
  if (c.tipo === 'mandala') { p.base = 'man'; p.mandala = c.valor || p.mandala || 'flor'; }
  else if (c.tipo === 'colagem') { p.base = 'col'; p.corFundo = c.valor || p.corFundo || MOVS.col.pal[0]; p.recorte ||= 'arco'; }
  else if (c.tipo === 'movimento' && MOVS[c.valor]) { p.base = c.valor; }
  else if (c.tipo === 'artista' && ARTISTAS[c.valor]) { p.base = ARTISTAS[c.valor][2]; }
  else if (c.tipo === 'fundo' && c.fundo) { p.corFundo = c.fundo.bg; p.fundoObra = c.fundo; }
  else if (c.tipo === 'tema' && TEMAS[c.valor] && !p.temas.includes(c.valor)) { p.temas.unshift(c.valor); }
  p.dirSel = -1; p.pal = palDe(p.base, p.toque);
  if (p.fundoObra?.pal) p.pal = paletaFundo(p.fundoObra);
}
/* série de artista: a obra sugerida é dele, a que mais combina com os temas do post */
function obrasDaSerie(p) {
  const c = p.serie ? cfgSerie(p.serie) : null; if (!c || c.tipo !== 'artista' || !c.valor) return null;
  const l = OBRAS.map((o, i) => [i, o]).filter(([, o]) => o[1] === c.valor).map(([i, o]) => [i, o[4].split(' ').filter(k => p.temas.includes(k)).length]).sort((a, b) => b[1] - a[1]);
  return l.length ? [l[0][0]] : null;
}
/* linha da série no prompt de cada imagem */
function serieLinha(post) {
  if (!post.serie) return '';
  const c = cfgSerie(post.serie);
  const extra = {
    tema: TEMAS[c.valor] ? ` The series explores one psychological theme: ${c.valor} (${TEMAS[c.valor].n}).` : '',
    artista: c.valor ? ` Every image of this series pays homage to the visual language of ${c.valor}: its typical light, brushwork and colour.` : '',
    movimento: MOVS[c.valor] ? ` The whole series stays in one style: ${MOVS[c.valor].en.split(',')[0]}.` : '',
    simbolo: (() => { const s = SIMBOLOS.find(x => x[0] === c.valor); return s ? ` Recurring symbol across the whole series: ${s[4]}.` : ''; })(),
    mandala: ' Every image of the series is one Jungian mandala in the same hand-painted manner.',
    colagem: ` Every image of the series is a collage on the same flat colour ${c.valor || ''}.`,
    fundo: c.fundo ? ` Every image of the series uses the same background as "${c.fundo.titulo}" by ${c.fundo.artista} (${c.fundo.bg}).` : '',
    formato: c.valor ? ` Recurring format of the series: ${c.valor}.` : ''
  }[c.tipo] || '';
  return `This image belongs to the ongoing series "${post.serie}": keep it recognisably consistent with the other images of this series (same framing, ground, technique and details).${extra}`;
}
function painelSeries() {
  const pf = S.perfil;
  return `<section class="pan"><h2>Séries</h2><p class="peq mut">Séries dão unidade a posts que conversam entre si. Podem ser de qualquer coisa: um tema, um artista, um movimento, um símbolo, um fundo, um formato fixo ou mandalas. Ao escolher a série no Ateliê, a identidade dela é aplicada.</p>
    <div class="serieslist">${pf.series.map((x, i) => { const c = cfgSerie(x); const vs = valoresTipo(c.tipo); const n = S.posts.filter(p => p.serie === x).length;
      return `<div class="serieitem"><b>${esc(x)}</b><span class="peq mut">${n} post${n === 1 ? '' : 's'}${c.trava ? ' · estilo fixado' : ''}</span>
        <select data-serie-tipo="${i}" style="width:auto">${Object.entries(SERIE_TIPOS).map(([k, t]) => `<option value="${k}" ${c.tipo === k ? 'selected' : ''}>${esc(t[0])}</option>`).join('')}</select>
        ${vs ? `<select data-serie-valor="${i}" style="width:auto;max-width:220px">${vs.map(([k, n]) => `<option value="${esc(k)}" ${c.valor === k ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`
          : c.tipo === 'colagem' ? `<input type="color" data-serie-valor="${i}" value="${esc(c.valor || '#1f3a5f')}" style="width:44px;height:34px;padding:2px">`
          : c.tipo === 'fundo' ? `<span class="peq">${c.fundo ? `<span class="bolinha" style="background:${esc(c.fundo.bg)}"></span> ${esc(c.fundo.titulo)}` : 'Escolha uma obra no Acervo e toque em “Fundo para a série”.'}</span>`
          : c.tipo === 'formato' ? `<input data-serie-valor="${i}" value="${esc(c.valor || '')}" placeholder="Descreva o formato fixo" style="flex:1;width:auto">` : ''}
        ${c.trava ? `<button class="mini sec" data-act="destravaSerie" data-i="${i}">Soltar estilo</button>` : ''}
        <button class="mini sec" data-act="rmSerie" data-i="${i}" aria-label="Remover">×</button></div>`; }).join('')}</div>
    <div class="linha" style="margin-top:10px"><input id="novaSerie" placeholder="Nova série (ex.: Os quatro elementos, Mitos gregos, Cartas a quem cuida...)" style="flex:1;width:auto"><select id="novaSerieTipo" style="width:auto">${Object.entries(SERIE_TIPOS).map(([k, t]) => `<option value="${k}">${esc(t[0])}</option>`).join('')}</select><button data-act="addSerie2">Adicionar</button></div></section>`;
}

/* ============ acervo ampliado (gerado por ferramentas/gerar_acervo.py) ============ */
/* posição em OBRAS → posição no acervo ampliado (casadas pelo artista e pelo título, conferidas à mão).
   Revisto em 16/12: da curada 164 em diante os números estavam um a mais (a Última Ceia de Tintoretto
   apontava para a Grande Onda); agora cada curada aponta para a mesma obra no acervo e usa a miniatura dela. */
const OBRAS_AMP = {"0":0,"1":1,"2":2,"3":5,"4":4,"5":78,"6":80,"7":128,"8":124,"9":155,"10":156,"11":160,"12":159,"13":165,"14":221,"15":233,"16":236,"17":301,"18":305,"19":306,"20":374,"21":377,"22":375,"23":376,"24":402,"25":384,"26":486,"27":517,"28":447,"29":444,"30":453,"31":520,"32":524,"33":519,"34":624,"35":598,"36":597,"37":594,"38":618,"39":604,"40":600,"41":596,"42":616,"43":655,"44":623,"45":613,"46":605,"47":614,"48":670,"49":776,"50":742,"51":767,"52":739,"53":817,"54":824,"55":853,"56":855,"57":933,"58":1004,"59":1064,"60":1141,"61":1070,"62":1071,"63":1079,"64":1074,"65":1062,"66":1072,"67":1142,"68":1144,"69":1155,"70":1197,"71":1196,"72":1194,"73":1270,"74":1274,"75":1272,"76":1271,"77":1349,"78":1354,"79":1428,"80":1504,"81":1566,"82":1646,"83":1644,"84":1645,"85":1656,"86":1687,"87":1722,"88":1723,"89":1787,"90":1788,"91":1792,"92":1851,"93":1911,"94":1877,"95":1912,"96":1919,"97":1928,"98":1915,"99":1917,"100":1992,"101":2012,"102":2013,"103":2016,"104":2015,"105":2030,"106":2091,"107":2027,"108":2049,"109":2092,"110":2093,"111":2115,"112":2104,"113":2172,"114":2193,"115":2250,"116":2314,"117":2390,"118":2394,"119":2396,"120":2434,"121":2412,"122":2404,"123":2398,"124":2471,"125":2469,"126":2549,"127":2553,"128":2629,"129":2709,"130":2716,"131":2712,"132":2713,"133":2710,"134":2711,"135":2734,"136":2714,"137":2717,"138":2819,"139":2785,"140":2787,"141":2789,"142":2863,"143":2860,"144":2934,"145":2937,"146":3013,"147":3014,"148":3172,"149":3093,"150":3175,"151":3180,"152":3182,"153":3244,"154":3249,"155":3303,"156":3328,"157":3350,"158":3342,"159":3409,"160":3476,"161":3477,"162":3478,"163":3480,"164":3556,"165":3631,"166":3681,"167":3740,"168":3813,"169":3885,"170":3886,"171":3888,"172":4241,"173":991,"174":3961,"175":4039,"176":4109,"177":4177,"178":4242,"179":4325,"180":4410,"181":4494,"182":4548,"183":4547,"184":4626,"185":4631,"186":4694,"187":4768,"188":4854,"189":4920,"190":5005,"191":5000,"192":5061,"193":5137,"194":5198,"195":5238,"196":5249,"197":5365,"198":5390,"199":5388,"200":5396,"201":5468,"202":5463,"203":5547,"204":5537,"205":5619,"206":5613,"207":5637,"208":5686,"209":5693,"210":5728,"211":5729,"212":5801,"213":5858,"214":5928,"215":5932,"216":2564,"217":2783,"218":2774,"219":2548,"220":6005};
let AMP = [], CUR = {}, ampEstado = 'carregando', ampQ = '', ampArt = '', ampTema = '', ampMov = '', ampPag = 1;
/* movimento artístico de cada obra (Wikidata P135 da obra; se não houver, o do autor): src/movimentos-obras.json */
let MOVO = {};
const ORDEM_MOV = ['Gótico','Renascimento','Maneirismo','Barroco','Rococó','Neoclassicismo','Romantismo','Realismo','Pré-Rafaelismo','Impressionismo','Neoimpressionismo','Pós-impressionismo','Simbolismo','Art Nouveau','Ukiyo-e','Fauvismo','Expressionismo','Cubismo','Futurismo','Dadaísmo','Abstracionismo','Art Déco','Surrealismo','Pop art'];
fetch('movimentos-obras.json').then(r => r.ok ? r.json() : {}).then(m => { MOVO = m; if (view === 'acervo') render(); }).catch(() => {});
const movDe = o => (o.q && MOVO[o.q]?.g) || [];
const anoMorte = n => { const m = String((ARTISTAS[n] || [])[0] || '').match(/(\d{4})\D*$/); return m ? +m[1] : 0; };
/* descricoes-obras.json (ferramentas/descricoes_obras.py, Wikidata e Wikipédia em português):
   o que a obra retrata, assunto, gênero, descrição curta e a introdução da Wikipédia, para a busca e os temas */
const DESCR = {};
const _juntaLista = (a, b) => [...new Set([a, b].filter(Boolean).join(', ').split(/\s*,\s*/).filter(Boolean))].join(', ');
function juntaDescricao(o) {
  const x = DESCR[o.q]; if (!x) return o;
  o.r = _juntaLista(o.r, x.r); if (x.as) o.assunto = x.as;
  if (x.g) o.g = _juntaLista(o.g, x.g);
  if (x.d && !/^(pintura|painting|obra|desenho|gravura|escultura)\s+(de|by)\s/i.test(x.d)) { o.dcurta = x.d; if (!o.d || /^(pintura|painting|obra|desenho|gravura|escultura)\s+(de|by)\s/i.test(o.d)) o.d = x.d; }
  if (x.w && !o.resumo_wiki) { o.resumo_wiki = x.w; o.fonte_wiki = x.wu; }
  return o;
}
Promise.all([fetch('acervo-ampliado.json').then(r => r.json()), fetch('descricoes-obras.json').then(r => r.ok ? r.json() : {}).catch(() => ({}))]).then(([d, ds]) => {
  Object.assign(DESCR, ds);
  for (const [nome, a] of Object.entries(d.artistas || {})) {
    const livre = true; /* Arthur, 15/12: todas as obras liberadas no programa (inclusive as Mandalas, que não têm ano de morte) */
    for (const o of a.obras || []) {
      juntaDescricao(o);
      const temas = temasCalcObra(o);
      AMP.push({ ...o, artista: o.grupo || nome, mov: (ARTISTAS[nome] || [])[2] || 'ren', livre, temas, busca: norm([o.t, o.en, nome, o.d, o.dcurta, o.g, o.r, o.assunto, o.m, o.tec].join(' ')) });
    }
  }
  CUR = d.curadas || {};
  /* uma lista só: cada obra curada aponta para a mesma obra no acervo ampliado; as que não estão lá entram no fim */
  OBRAS.forEach((c, k) => {
    const j = OBRAS_AMP[k];
    if (j != null && AMP[j]) { AMP[j].cur = k; return; }
    const x = CUR[c[0]] || {};
    AMP.push({ ...x, t: c[0], en: c[5], a: c[2], artista: c[1], mov: c[3], livre: true, cur: k, temas: c[4].split(' ').filter(t => TEMAS[t]).slice(0, 3), busca: norm([c[0], c[5], c[1], c[4], x.d].join(' ')) });
  });
  /* a mesma imagem cadastrada duas vezes (mesmo artista, mesmo arquivo: "Virgem das Rochas" e "Virgem dos Rochedos")
     aparece uma vez só: fica a que tem mais informação */
  { const peso = o => (o.cur != null ? 4 : 0) + (o.resumo_wiki ? 2 : 0) + (o.critica ? 2 : 0) + (o.r ? 1 : 0), vistos = new Map();
    AMP.forEach((o, i) => { if (!o.f) return; const k = o.artista + '|' + o.f, j = vistos.get(k);
      if (j == null) return vistos.set(k, i); if (peso(o) > peso(AMP[j])) { AMP[j].dup = true; vistos.set(k, i); } else o.dup = true; }); }
  ampEstado = 'ok';
  if (['acervo', 'artistas', 'inicio'].includes(view)) render();
}).catch(() => { ampEstado = 'erro'; });

function urlCommons(o, w) {
  if (!o?.f && o?.img) return w <= 400 ? (o.imgm || o.img) : o.img;
  if (!o?.f || !o.h) return '';
  const e = encodeURIComponent(o.f);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${o.h[0]}/${o.h}/${e}/${w}px-${e}${/\.tiff?$/i.test(o.f) ? '.jpg' : ''}`;
}
/* cor de fundo (mediana das bordas) e paleta medidas na imagem real, no próprio PC; ficam salvas */
let CORES = {};
/* cores medidas no build (miniaturas/cores.json) + as medidas neste PC (kv "cores") */
Promise.all([fetch('miniaturas/cores.json').then(r => r.ok ? r.json() : {}).catch(() => ({})), kvGet('cores')]).then(([emb, loc]) => {
  for (const [q, v] of Object.entries(emb || {})) CORES[q] = { bg: v[0], pal: v[1] };
  Object.assign(CORES, loc || {});
  const aplica = () => { AMP.forEach(o => Object.assign(o, CORES[o.q] || {})); Object.values(CUR).forEach(c => c.q && Object.assign(c, CORES[c.q] || {})); };
  if (ampEstado === 'ok') aplica(); else { const t = setInterval(() => { if (ampEstado !== 'carregando') { clearInterval(t); aplica(); } }, 300); }
});
let tCores; const salvaCores = () => { clearTimeout(tCores); tCores = setTimeout(() => kvSet('cores', CORES), 1500); };
function medeCores(img) {
  const W = 64, H = Math.max(8, Math.round(64 * img.naturalHeight / img.naturalWidth)), c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, W, H); const px = x.getImageData(0, 0, W, H).data;
  const borda = [[], [], []], b = 4, todos = [];
  for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const k = (y * W + i) * 4, rgb = [px[k], px[k + 1], px[k + 2]]; todos.push(rgb); if (y < b || y >= H - b || i < b || i >= W - b) rgb.forEach((v, j) => borda[j].push(v)); }
  const med = a => a.sort((p, q) => p - q)[a.length >> 1], hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  /* paleta: agrupa por cubos de cor e escolhe as 5 mais presentes e distintas */
  const g = new Map(); todos.forEach(([r, gg, bb]) => { const k = (r >> 5) * 64 + (gg >> 5) * 8 + (bb >> 5); const e = g.get(k) || [0, 0, 0, 0]; e[0] += r; e[1] += gg; e[2] += bb; e[3]++; g.set(k, e); });
  const cand = [...g.values()].sort((p, q) => q[3] - p[3]).map(e => [e[0] / e[3], e[1] / e[3], e[2] / e[3]]), pal = [];
  for (const c of cand) { if (pal.every(p => (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2 > 1600)) pal.push(c); if (pal.length === 5) break; }
  return { bg: hex(borda.map(med)), pal: pal.map(hex) };
}
function coresDe(o, url) {
  if (o.bg) return Promise.resolve(o);
  return new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { try { Object.assign(o, medeCores(im)); if (o.q) { CORES[o.q] = { bg: o.bg, pal: o.pal }; salvaCores(); } res(o); } catch (e) { rej(e); } }; im.onerror = rej; im.src = url; });
}
document.addEventListener('error', e => {
  const im = e.target; if (im.tagName !== 'IMG' || im.dataset.amp == null || im.dataset.falhou) return;
  if (im.dataset.remoto && !im.dataset.tentouRemoto) { im.dataset.tentouRemoto = 1; im.src = im.dataset.remoto; return; }
  im.dataset.falhou = 1;
  const o = AMP[+im.dataset.amp], pal = MOVS[o?.mov]?.pal || MOVS.ren.pal;
  const d = document.createElement('div'); d.className = 'semimg'; d.style.background = `linear-gradient(160deg, ${pal[0]}, ${pal[1]} 55%, ${pal[2]})`;
  d.innerHTML = `<span>${esc(o?.t || '')}</span><small>imagem indisponível no momento · abra a ficha</small>`; im.replaceWith(d);
}, true);
document.addEventListener('load', e => { const im = e.target; if (im.tagName !== 'IMG' || im.dataset.amp == null) return; const o = AMP[+im.dataset.amp]; if (o && !o.bg) { try { Object.assign(o, medeCores(im)); CORES[o.q] = { bg: o.bg, pal: o.pal }; salvaCores(); const sl = im.closest('.obra')?.querySelector('.slotcor'); if (sl) sl.innerHTML = `<span class="bolinha" style="background:${o.bg}" title="Fundo ${o.bg}"></span>${sw(o.pal)}`; } catch (er) {} } }, true);
function paletaFundo(fo) { return [...new Set([fo.bg, ...(fo.pal || [])])].slice(0, 5); }
function usarFundo(p, fo) {
  p.corFundo = fo.bg; p.fundoObra = { titulo: fo.titulo, artista: fo.artista, bg: fo.bg, pal: fo.pal || [] };
  p.pal = paletaFundo(p.fundoObra); save();
}
const fundoDe = o => ({ titulo: o.t, artista: o.artista, bg: o.bg, pal: o.pal });
const blocoFundo = (fo, attrs) => fo?.bg ? `<dt>Fundo da obra</dt><dd><div class="linha"><span class="bolinha g" style="background:${esc(fo.bg)}" title="${esc(fo.bg)}"></span>${sw(fo.pal || [])}<span class="peq mut">${esc(fo.bg)}</span></div>
  ${P()?.texto ? `<div class="linha" style="margin-top:6px"><button class="mini pri" data-act="usarFundo" ${attrs}>Usar o fundo da obra</button><button class="mini sec" data-act="fundoSerie" ${attrs}>Fundo para a série</button></div>` : ''}</dd>` : '';

function abrirAmp(i) {
  const o = AMP[i], p = P(), ar = ARTISTAS[o.artista] || [];
  modal(`<div class="fimg"><div class="mut peq" id="fload">Carregando imagem…</div></div>
    <div class="ftxt"><h2>${esc(o.t)}</h2><p class="mut">${esc(o.artista)}${o.a ? ', ' + esc(o.a) : ''} · ${esc(MOVS[o.mov]?.n || '')}</p>
      <dl>${o.en && o.en !== o.t ? `<dt>Título original/inglês</dt><dd>${esc(o.en)}</dd>` : ''}${o.d ? `<dt>Descrição</dt><dd>${esc(o.d)}</dd>` : ''}
      ${o.m ? `<dt>Onde está</dt><dd>${esc(o.m)}</dd>` : ''}${o.tec ? `<dt>Técnica e suporte</dt><dd>${esc(o.tec)}</dd>` : ''}${o.dim ? `<dt>Dimensões</dt><dd>${esc(o.dim)}</dd>` : ''}
      ${MOVO[o.q] ? `<dt>Movimento</dt><dd>${esc(MOVO[o.q].l.join(', '))}<span class="peq mut"> · Wikidata, ${MOVO[o.q].o ? 'da própria obra' : 'pelo movimento do artista'}</span></dd>` : ''}${o.g ? `<dt>Gênero</dt><dd>${esc(o.g)}</dd>` : ''}${o.r ? `<dt>O que retrata</dt><dd>${esc(o.r)}</dd>` : ''}${o.assunto ? `<dt>Assunto</dt><dd>${esc(o.assunto)}</dd>` : ''}
      ${blocoFundo({ ...fundoDe(o) }, `data-amp="${i}"`)}
      ${o.temas.length ? `<dt>Temas junguianos</dt><dd>${o.temas.map(k => esc(TEMAS[k].n)).join(' · ')}</dd>` : ''}
      <dt>O artista</dt><dd>${esc(o.artista)}${ar[0] ? ` (${esc(ar[0])})` : ''}. ${esc(ar[3] || '')}</dd>
      <dt>Direitos</dt><dd>${o.livre ? 'Liberada no programa: pode ser usada como imagem do post. Obra de artista morto há menos de 70 anos ainda tem direito autoral no Brasil.' : 'Pode estar protegida por direitos autorais: use só como inspiração.'}</dd><dt>Fonte</dt><dd>Wikidata (${esc(o.q)}) / Wikimedia Commons</dd></dl>
      <div class="linha" style="margin-top:14px"><button class="mini" data-act="arts" data-q="${esc((o.en || o.t) + ' ' + o.artista)}">Arts &amp; Culture</button><button class="mini" data-act="wiki" data-q="${esc(o.t + ' ' + o.artista)}">Wikipédia</button>
      ${p?.texto ? `<button class="mini" data-act="ampInsp" data-i="${i}">Inspirar o post</button>${o.livre ? `<button class="mini pri" data-act="ampUsar" data-i="${i}">Usar a obra real no slide 1</button>` : ''}` : ''}</div></div>`);
  mostraImg(urlCommons(o, 1280), o.t);
  if (!o.bg) coresDe(o, urlCommons(o, 330)).then(() => { const dl = $('#ficha dl'); if (dl && !$('#ficha .bolinha.g')) dl.insertAdjacentHTML('beforeend', blocoFundo(fundoDe(o), `data-amp="${i}"`)); }).catch(() => {});
}

/* obra que aparece nas listas: nem repetida nem sem imagem em nenhuma fonte */
const ampVisivel = o => !o.dup && !(typeof semImagem === 'function' && semImagem(o.q));
const ampTotal = () => AMP.filter(ampVisivel).length;
function filtraAmp() {
  const q = norm(ampQ), xq = q ? expandeBusca(ampQ) : null;
  const casa = o => o.busca.includes(q) || o.temas.some(k => xq.temas.includes(k)) || xq.termos.some(w => w.length > 3 && (' ' + o.busca).includes(' ' + w));
  return AMP.map((o, i) => [o, i]).filter(([o]) => ampVisivel(o) && (!ampArt || o.artista === ampArt || (ampArt === '__mand' && o.col === 'mandala')) && (!ampTema || o.temas.includes(ampTema)) && (!ampMov || movDe(o).includes(ampMov)) && (!q || casa(o)));
}
function vistaAmp() {
  const p = P(), cardAmp = ([o, i]) => `<div class="obra"><img src="miniaturas/${esc(o.q)}.webp" data-remoto="${esc(urlCommons(o, 330))}" crossorigin="anonymous" data-amp="${i}" alt="${esc(o.t)}" loading="lazy" style="width:100%;height:auto;max-height:210px;object-fit:contain;border-radius:6px">
    <b>${esc(o.t)}</b><span class="peq mut">${esc(o.artista)}${o.a ? ', ' + esc(o.a) : ''}${o.m ? ' · ' + esc(o.m) : ''}</span>${o.temas.length ? `<span class="peq temasl">${o.temas.map(k => esc(TEMAS[k].n)).join(' · ')}</span>` : ''}
    <div class="linha slotcor">${o.bg ? `<span class="bolinha" style="background:${esc(o.bg)}" title="Fundo ${esc(o.bg)}"></span>${sw(o.pal || [])}` : ''}</div>
    <div class="linha">${o.cur != null ? `<button class="mini pri" data-act="ficha" data-i="${o.cur}">Ver detalhes</button>` : `<button class="mini pri" data-act="ampVer" data-i="${i}">Ver detalhes</button>`}${p?.texto ? `<button class="mini sec" data-act="usarFundo" data-amp="${i}">Usar o fundo</button>` : ''}</div></div>`;
  if (ampEstado !== 'ok') return `<p class="mut">${ampEstado === 'erro' ? 'Não consegui ler o acervo.' : 'Carregando o acervo…'}</p>`;
  const l = filtraAmp(), n = 60 * ampPag;
  const arts = [...new Set(AMP.map(o => o.artista))].sort();
  return `<div class="topo"><div><h1>Acervo</h1><p style="max-width:none">${ampTotal().toLocaleString('pt-BR')} obras de ${arts.length} artistas, com museu, técnica, gênero, tema e dimensões; cor de fundo e paleta medidas na imagem real.</p></div></div>
  <div class="filtros"><input id="ampq" placeholder="Buscar obra, tema, museu, o que retrata (ex.: mãe, mar, caveira, Prado)..." value="${esc(ampQ)}"><select id="ampart"><option value="">Todos os artistas</option><option value="__mand" ${ampArt === '__mand' ? 'selected' : ''}>◎ Todas as mandalas</option>${arts.map(a => `<option ${ampArt === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select><select id="amptema"><option value="">Todos os temas</option>${Object.entries(TEMAS).map(([k, t]) => `<option value="${k}" ${ampTema === k ? 'selected' : ''}>${esc(t.n)}</option>`).join('')}</select><select id="ampmov"><option value="">Todos os movimentos</option>${ORDEM_MOV.map(m => [m, AMP.filter(o => ampVisivel(o) && movDe(o).includes(m)).length]).filter(x => x[1]).map(([m, k]) => `<option value="${esc(m)}" ${ampMov === m ? 'selected' : ''}>${esc(m)} (${k.toLocaleString('pt-BR')})</option>`).join('')}</select></div>
  <p class="mut peq" style="margin-bottom:10px">${l.length.toLocaleString('pt-BR')} obras${ampQ && expandeBusca(ampQ).temas.length ? ` · a busca também entende: ${expandeBusca(ampQ).temas.map(k => esc(TEMAS[k].n)).join(', ')}` : ''}</p>
  ${!ampQ && !ampArt && !ampTema && !ampMov && !(typeof ampEmo !== 'undefined' && ampEmo) ? (() => { const G = new Map(); l.forEach(x => { const k = x[0].artista; if (!G.has(k)) G.set(k, []); G.get(k).push(x); }); const gs = [...G], ng = 12 * ampPag;
    return gs.slice(0, ng).map(([k, xs]) => `<div class="nfrow"><div class="nftit"><b>${esc(k)}</b><span class="peq mut">${xs.length}</span><button class="mini sec" data-act="ampArtista" data-n="${esc(k)}">Ver todas</button></div><div class="obras nf">${xs.slice(0, 24).map(cardAmp).join('')}</div></div>`).join('') + (gs.length > ng ? `<div class="linha" style="justify-content:center;margin-top:16px"><button data-act="ampMais">Mostrar mais artistas</button></div>` : ''); })() : `<div class="obras">${l.slice(0, n).map(cardAmp).join('')}</div>
  ${l.length > n ? `<div class="linha" style="justify-content:center;margin-top:16px"><button data-act="ampMais">Mostrar mais</button></div>` : ''}`}`;
}

/* abas do acervo: curado · ampliado · mundial */
const _acervoAntigo = V.acervo;
V.acervo = () => {
  if (abaAc !== 'ampliado') return _acervoAntigo().replace('<div class="abas" style="margin-bottom:16px">', `<div class="abas" style="margin-bottom:16px"><button data-act="abaAcervo" data-v="ampliado">Todas as obras (${AMP.length ? ampTotal().toLocaleString("pt-BR") : "…"})</button>`);
  return `<div class="abas" style="margin-bottom:16px"><button class="on" data-act="abaAcervo" data-v="ampliado">Todas as obras (${ampTotal().toLocaleString("pt-BR")})</button><button data-act="fxMand" class="${ampArt === '__mand' ? 'on' : ''}">◎ Mandalas (${AMP.filter(o => o.col === 'mandala' && ampVisivel(o)).length})</button></div>` + vistaAmp();
};
/* artistas: atalho para as obras de cada um no acervo ampliado */
const _artistasAntigo = V.artistas;
V.artistas = () => _artistasAntigo().replace(/<button class="mini" data-act="arts" data-q="([^"]*)">Arts &amp; Culture<\/button><button class="mini sec" data-act="wiki"/g, (m, n) => {
  const k = AMP.filter(o => esc(o.artista) === n).length;
  return (k ? `<button class="mini pri" data-act="ampArtista" data-n="${n}">${k === 1 ? '1 obra' : k + ' obras'} no acervo</button>` : '') + m;
});
/* ficha curada: fundo medido na obra real */
const _abrirFichaAntigo = abrirFicha;
abrirFicha = function (i) {
  _abrirFichaAntigo(i);
  const o = OBRAS[i], c = CUR[o[0]]; if (!c?.f) return;
  if (!c.bg && CORES[c.q]) Object.assign(c, CORES[c.q]);
  coresDe(c, urlCommons(c, 330)).then(() => { const dl = $('#ficha dl'); if (dl) dl.insertAdjacentHTML('beforeend', blocoFundo({ titulo: o[0], artista: o[1], bg: c.bg, pal: c.pal }, `data-cur="${i}"`)); }).catch(() => {});
};
/* o fundo da obra vai para o prompt */
const _promptSlideAntigo = promptSlide;
promptSlide = function (post, i) {
  let s = _promptSlideAntigo(post, i);
  s = s.replace(/This image belongs to the ongoing series "[^"]*": keep it recognisably consistent with the other images of this series \(same framing, ground, technique and gold details\)\./, serieLinha(post));
  if (post.fundoObra?.bg && post.base !== 'col') s = s.replace(/Palette: /, `Background: the same background as in "${post.fundoObra.titulo}" by ${post.fundoObra.artista}, dominant background colour ${post.fundoObra.bg}.\nPalette: `);
  return s;
};

function fundoDoBotao(b) {
  if (b.dataset.amp != null) return fundoDe(AMP[+b.dataset.amp]);
  const o = OBRAS[+b.dataset.cur], c = CUR[o[0]]; return { titulo: o[0], artista: o[1], bg: c.bg, pal: c.pal };
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, p = P();
  if (a === 'abaAcervo' && b.dataset.v === 'ampliado') { abaAc = 'ampliado'; return render(); }
  if (a === 'ampVer') return abrirAmp(+b.dataset.i);
  if (a === 'ampMais') { ampPag++; return render(); }
  if (a === 'fxMand') { ampArt = ampArt === '__mand' ? '' : '__mand'; ampQ = ''; ampPag = 1; return render(); }
  if (a === 'ampArtista') { ampArt = b.dataset.n.replace(/&amp;/g, '&'); ampQ = ''; ampPag = 1; abaAc = 'ampliado'; return ir('acervo'); }
  if (a === 'ampInsp') { inspirarExt(p, { titulo: AMP[+b.dataset.i].t, artista: AMP[+b.dataset.i].artista, ano: AMP[+b.dataset.i].a }); return toast('Obra adicionada como inspiração do post'); }
  if (a === 'ampUsar') { const o = AMP[+b.dataset.i]; try { await setImg(`img:${p.id}:0`, await baixarBlob(urlCommons(o, 1280))); inspirarExt(p, { titulo: o.t, artista: o.artista, ano: o.a }); fecharFicha(); mSlot = 0; ir('montagem'); toast('Obra aplicada ao slide 1'); } catch (er) { toast('Não consegui baixar a imagem'); } return; }
  if (a === 'usarFundo' && b.dataset.amp != null && !AMP[+b.dataset.amp].bg) { try { await coresDe(AMP[+b.dataset.amp], urlCommons(AMP[+b.dataset.amp], 330)); } catch (er) { return toast('Não consegui ler a imagem desta obra'); } }
  if (a === 'usarFundo') { const fo = fundoDoBotao(b); usarFundo(p, fo); toast(`Fundo de "${fo.titulo}" aplicado ao post (${fo.bg})`); if (!$('#ficha')) render(); return; }
  if (a === 'fundoSerie') {
    if (!p.serie) return toast('Escolha primeiro uma série para o post no Ateliê');
    const fo = fundoDoBotao(b); S.perfil.seriesCfg ||= {}; S.perfil.seriesCfg[p.serie] = { tipo: 'fundo', valor: '', fundo: fo }; usarFundo(p, fo);
    return toast(`A série "${p.serie}" agora usa o fundo de "${fo.titulo}"`);
  }
  if (a === 'addSerie2') { const v = $('#novaSerie').value.trim(); if (v && !S.perfil.series.includes(v)) { S.perfil.series.push(v); S.perfil.seriesCfg ||= {}; const t = $('#novaSerieTipo').value; S.perfil.seriesCfg[v] = { tipo: t, valor: (valoresTipo(t) || [['']])[0][0] }; } save(); return render(); }
  if (a === 'fixaSerie') {
    if (!p.serie) return; S.perfil.seriesCfg ||= {}; const c = { ...cfgSerie(p.serie) };
    c.trava = { base: p.base, toque: p.toque, pal: [...p.pal], corFundo: p.corFundo || '', mandala: p.mandala || '', recorte: p.recorte || '', fundoObra: p.fundoObra || null };
    S.perfil.seriesCfg[p.serie] = c; save(); render(); return toast(`Estilo fixado: os próximos posts de "${p.serie}" nascem com esta identidade`);
  }
  if (a === 'destravaSerie') { const n = S.perfil.series[+b.dataset.i]; const c = { ...cfgSerie(n) }; delete c.trava; S.perfil.seriesCfg[n] = c; save(); return render(); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'ampq') { ampQ = t.value; ampPag = 1; const pos = t.selectionStart; render().then(() => { const n = $('#ampq'); n.focus(); n.setSelectionRange(pos, pos); }); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'ampart') { ampArt = t.value; ampPag = 1; return render(); }
  if (t.id === 'amptema') { ampTema = t.value; ampPag = 1; return render(); }
  if (t.id === 'ampmov') { ampMov = t.value; ampPag = 1; return render(); }
  if (t.dataset.serieTipo != null) { const n = S.perfil.series[+t.dataset.serieTipo]; S.perfil.seriesCfg ||= {}; S.perfil.seriesCfg[n] = { tipo: t.value, valor: (valoresTipo(t.value) || [['']])[0][0] }; save(); return render(); }
  if (t.dataset.serieValor != null) { const n = S.perfil.series[+t.dataset.serieValor]; S.perfil.seriesCfg ||= {}; S.perfil.seriesCfg[n] = { ...cfgSerie(n), valor: t.value }; save(); return render(); }
});
