// Confere a integridade dos JSONs do app (obras, símbolos, mitos e afins) antes do build.
// Só falha se um arquivo obrigatório faltar ou não for JSON válido; campos opcionais vazios só geram aviso.
import { readFileSync, existsSync } from 'node:fs';

const obrigatorios = ['acervo-ampliado.json', 'banco.json', 'trechos-livros.json', 'mitos-trechos.json', 'simbolos-trechos.json', 'taxonomia.json'];
const opcionais = ['mitos-obras.json', 'simbolos-obras.json', 'descricoes-obras.json', 'criticas.json', 'emocoes-obras.json', 'vivencias.json'];
let erros = 0;

for (const nome of [...obrigatorios, ...opcionais]) {
  const f = `src/${nome}`;
  if (!existsSync(f)) { if (obrigatorios.includes(nome)) { console.error(`ERRO: falta ${f}`); erros++; } else console.warn(`aviso: falta ${f}`); continue; }
  let d;
  try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { console.error(`ERRO: ${f} não é JSON válido: ${e.message}`); erros++; continue; }
  const n = Array.isArray(d) ? d.length : Object.keys(d || {}).length;
  if (!n) console.warn(`aviso: ${f} está vazio`); else console.log(`ok: ${f} (${n} itens)`);
  if (nome === 'acervo-ampliado.json' && Array.isArray(d)) {
    const semDesc = d.filter(o => !o?.desc).length;
    if (semDesc) console.warn(`aviso: ${semDesc} obras sem descrição (campo opcional)`);
  }
}
if (erros) { console.error(`${erros} erro(s) nos dados.`); process.exit(1); }
console.log('Dados conferidos.');
