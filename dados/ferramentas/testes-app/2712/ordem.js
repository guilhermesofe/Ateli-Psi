/* O que vem na frente nas pesquisas (30/12): cada caso diz o que o começo da lista tem de ter ou não pode ter */
const B = require('./base'); (async () => { const {b, s, url} = await B.abre(), er = [], p = await B.pag(await b.newContext({viewport: {width: 1366, height: 820}}), url, er); await p.waitForTimeout(6000);
await p.evaluate(async () => { ir('jung'); await render(); });
const f = q => p.evaluate(q => { jQ = q; jMaxCit = 8; const l = jListaCit(); const n = jListaCit.n; ampQ = q; const a = filtraAmp(); return {n, l: l.slice(0, 5).map(x => (x[0].tl?.id || '') + ' ' + x[0][1]), na: a.length, a: a.slice(0, 5).map(x => x[0].t), viv: (window._ampSmart?.x.viv || []).map(v => v.v.n)}; }, q);
let ok = 0, ruim = 0; const t = async (q, nome, c) => { const r = await f(q), v = c(r); v ? ok++ : ruim++; console.log(v ? 'ok   ' : 'FALHA', q, '·', nome, v ? '' : JSON.stringify(r)); };
await t('designação', 'não puxa "sobrecarga desigual no casal"', r => !r.viv.some(v => /desigual/.test(v)));
await t('o preço da liberdade', 'não puxa "prece"', r => !r.viv.some(v => /Rezar/.test(v)));
await t('voz interior', 'sem quadros chamados "Interior"', r => !r.a.some(x => /interior|intérieur/i.test(x)));
await t('mãe devoradora', 'sem Madonas na frente', r => !r.a.some(x => /mado|virg/i.test(x)));
await t('vazio existencial', 'menos de 200 obras', r => r.na > 0 && r.na < 200);
await t('acrofobia', 'acha vertigem/abismo e obras', r => r.n > 0 && r.na > 0);
await t('medo de altura', 'mesmos livros da acrofobia', r => r.n > 0);
await t('tristeza sem motivo', 'trecho de tristeza, não de "sem"', r => r.n < 500);
await t('von Franz', 'livros dela', r => r.l.every(x => /^vf/.test(x)));
await t('Hillman', 'livro dele', r => r.l.every(x => /^hil/.test(x)));
await t('ψυχή', 'grego', r => r.n > 0); await t('ψυχη', 'grego sem acento', r => r.n > 0);
await t('amor não correspondido', 'livros', r => r.n > 0 && r.n < 500);
await t('sonhei que voava', 'asas', r => r.na > 0);
await t('mãe com filho', 'continua', r => r.na > 50); await t('mar', 'continua', r => r.na > 100 && r.n > 100);
await t('sombra', 'conceito, não só o livro', r => r.n > 100); await t('complexo materno', 'continua', r => r.l[0].startsWith('oc9:61'));
const S = q => p.evaluate(async q => { fS = q; ir('simbolos'); await new Promise(r => setTimeout(r, 400)); return document.querySelector('#view .simbs')?.innerText.slice(0, 60) || ''; }, q);
for (const [q, e] of [['véu', /^Véu/i], ['lua', /^Lua/i], ['xyzq', /Nenhum símbolo/]]) { const r = await S(q), v = e.test(r); v ? ok++ : ruim++; console.log(v ? 'ok   ' : 'FALHA', 'Símbolos', q, v ? '' : r); }
console.log(`${ok} ok, ${ruim} falha`, er); await b.close(); s.close(); })();
