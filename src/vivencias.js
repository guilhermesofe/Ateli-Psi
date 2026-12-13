/* Ateliê Psi · motor de vivências (não aparece na tela)
   ~680 vivências da clínica junguiana e da vida (relações, trabalho, finitude, sentido, sombra, travessias),
   cada uma com as frases que a pessoa escreveria. Quando o texto traz uma vivência, os temas, emoções,
   símbolos e conceitos dela entram na busca de obras e trechos: ajudam o cruzamento a achar o que combina. */
let VIV = [];
const VIV_PRONTO = fetch('vivencias.json').then(r => r.json()).then(d => { VIV = d; }).catch(() => { VIV = []; });
/* a frase casa quando as palavras de conteúdo dela aparecem na mesma frase do texto, em qualquer forma
   ("recomeçar do zero" casa com "estou recomeçando do zero"; "o casamento acabou" com "meu casamento acabou") */
const VIV_VAZIAS = new Set('o a os as de do da dos das e em no na nos nas um uma uns umas que se me te eu tu ele ela meu minha meus minhas seu sua seus suas pra para por pelo pela com ao aos isso esse essa este esta mais muito ja so tao la ai ou mas como quando ate'.split(' '));
const _vivRz = w => w.length > 6 ? w.slice(0, w.length > 8 ? 6 : 5) : w;
const _vivRaizes = x => x.split(' ').filter(w => w && !VIV_VAZIAS.has(w)).map(_vivRz);
let _vivIdx = null;
function _vivPrep() { if (_vivIdx?.n === VIV.length) return _vivIdx.l; _vivIdx = { n: VIV.length, l: VIV.map(v => ({ v, ex: v.ex.map(_vivRaizes).filter(r => r.length)})) }; return _vivIdx.l; }
function vivenciasDoTexto(texto, max = 3) {
  if (!VIV.length || !texto) return [];
  /* as palavras da expressão vêm na mesma ordem, perto umas das outras (no máximo 2 palavras entre elas);
     palavra curta (até 4 letras) só vale inteira: "casa" não casa com "casamento" */
  const frases = String(texto).split(/[.!?;\n,]+/).map(f => normT(f).trim().split(' ')).filter(f => f[0]);
  const bate = (w, t) => w.length <= 4 ? t === w || t === w + 's' : t.startsWith(w);
  const naFrase = (r, ws) => { for (let i = 0; i < ws.length; i++) { if (!bate(r[0], ws[i])) continue; let j = i, ok = true;
      for (const w of r.slice(1)) { let k = j + 1; while (k < ws.length && k - j <= 3 && !bate(w, ws[k])) k++; if (k >= ws.length || k - j > 3) { ok = false; break; } j = k; }
      if (ok) return true; } return false; };
  const casa = r => frases.some(ws => naFrase(r, ws));
  return _vivPrep().map(({ v, ex }) => ({ v, h: Math.min(6, ex.filter(casa).reduce((s, r) => s + Math.min(r.filter(w => w.length >= 4).length, 3), 0)) }))
    .filter(r => r.h >= 2).sort((a, b) => b.h - a.h).slice(0, max);
}
const _ctxCruzViv = ctxCruz;
ctxCruz = function (o = {}) {
  const c = _ctxCruzViv(o); if (!o.texto) return c;
  const vs = vivenciasDoTexto(o.texto); if (!vs.length) return c;
  c.vivencias = vs.map(r => r.v.id);
  const add = (lista, novos) => { for (const x of novos) if (!lista.includes(x)) lista.push(x); };
  /* a vivência mais forte entra inteira; as outras só com o principal (tema, emoção, símbolo, conceito) */
  const de = k => vs.flatMap((r, i) => i ? r.v[k].slice(0, 1) : r.v[k]);
  add(c.temas, de('temas'));
  add(c.emocoes, de('emo'));
  add(c.simbolos, de('simb'));
  add(c.conceitos, de('conc').map(x => canon(x.replace(/\s*\(.*\)/, '')).trim()).filter(w => w.length > 3));
  return c;
};
