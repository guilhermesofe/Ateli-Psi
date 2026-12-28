/* Testes de pesquisa — Biblioteca e Acervo */
const {abre, pag} = require('./base');

(async () => {
  const {b, s, url} = await abre();
  const er = [];
  const ctx = await b.newContext();
  const p = await pag(ctx, url, er);
  let ok = 0, falha = 0;
  const t = async (nome, fn) => {
    try { await fn(); ok++; console.log('ok  ', ok + falha, nome); }
    catch (e) { falha++; console.log('FALHA', ok + falha, nome, e.message.slice(0, 200)); }
  };

  /* ===== BIBLIOTECA (tela jung, busca por tema/frase) ===== */

  /* 1. navegar para a Biblioteca */
  await t('abre a Biblioteca', async () => {
    await p.evaluate(() => { ir('jung'); });
    await p.waitForSelector('#jq', {timeout: 5000});
  });

  /* 2. busca por frase conhecida nos trechos */
  await t('busca por frase retorna resultados', async () => {
    await p.fill('#jq', 'inconsciente coletivo');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForFunction(() => !document.querySelector('#jEst')?.textContent?.includes('Procurando'), null, {timeout: 30000});
    const n = await p.evaluate(() => document.querySelectorAll('.trecho').length + document.querySelectorAll('.trcard').length);
    if (n === 0) throw new Error('nenhum resultado para "inconsciente coletivo"');
  });

  /* 3. busca por uma só palavra */
  await t('busca por palavra única retorna resultados', async () => {
    await p.fill('#jq', 'sombra');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForFunction(() => !document.querySelector('#jEst')?.textContent?.includes('Procurando'), null, {timeout: 30000});
    const n = await p.evaluate(() => document.querySelectorAll('.trecho').length + document.querySelectorAll('.trcard').length);
    if (n === 0) throw new Error('nenhum resultado para "sombra"');
  });

  /* 4. busca por conceito equivalente (_EQUIV: id → instinto/pulsão) */
  await t('busca "id" encontra via _EQUIV', async () => {
    await p.fill('#jq', 'id');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForFunction(() => !document.querySelector('#jEst')?.textContent?.includes('Procurando'), null, {timeout: 30000});
    const n = await p.evaluate(() => document.querySelectorAll('.trecho').length + document.querySelectorAll('.trcard').length);
    if (n === 0) throw new Error('nenhum resultado para "id" (deveria expandir para instinto/pulsão)');
  });

  /* 5. busca vazia não quebra */
  await t('busca vazia não dá erro', async () => {
    await p.fill('#jq', '');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForTimeout(500);
    const erros = await p.evaluate(() => window.__rej?.length || 0);
    if (erros > 0) throw new Error('busca vazia gerou rejeição');
  });

  /* 6. busca sem resultado mostra mensagem */
  await t('busca sem resultado mostra mensagem', async () => {
    await p.fill('#jq', 'xyznonexistent99');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForFunction(() => !document.querySelector('#jEst')?.textContent?.includes('Procurando'), null, {timeout: 15000});
    const n = await p.evaluate(() => document.querySelectorAll('.trecho').length);
    if (n > 0) throw new Error('busca por texto inexistente retornou trechos');
  });

  /* 7. resultado mostra referência (livro, página) */
  await t('resultado mostra referência', async () => {
    await p.fill('#jq', 'anima');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForFunction(() => {
      const est = document.querySelector('#jEst')?.textContent || '';
      return !est.includes('Procurando') && !est.includes('Preparando');
    }, null, {timeout: 60000});
    await p.waitForTimeout(500);
    const n = await p.evaluate(() => document.querySelectorAll('.trecho').length + document.querySelectorAll('.trcard').length);
    if (n === 0) throw new Error('nenhum resultado para "anima"');
    const ref = await p.evaluate(() => {
      const tr = document.querySelector('.trecho') || document.querySelector('.trcard');
      return tr?.textContent || '';
    });
    if (!ref.includes('Jung') && !ref.includes('p.') && !ref.includes('§') && !ref.includes('cap.')) throw new Error('referência não encontrada no resultado');
  });

  /* 8. botão Limpar funciona */
  await t('botão Limpar limpa a busca', async () => {
    await p.click('[data-act="jLimpa"]');
    await p.waitForTimeout(300);
    const q = await p.evaluate(() => document.querySelector('#jq')?.value || '');
    if (q !== '') throw new Error('campo não foi limpo');
  });

  /* 9. busca por tema junguiano (self, persona, animus) */
  await t('busca por "self" retorna trechos', async () => {
    await p.fill('#jq', 'self');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForFunction(() => !document.querySelector('#jEst')?.textContent?.includes('Procurando'), null, {timeout: 30000});
    const n = await p.evaluate(() => document.querySelectorAll('.trecho').length + document.querySelectorAll('.trcard').length);
    if (n === 0) throw new Error('nenhum resultado para "self"');
  });

  /* 10. busca por nome de mito */
  await t('busca por mito "Prometeu" retorna trechos', async () => {
    await p.fill('#jq', 'Prometeu');
    await p.click('[data-act="jBuscaTema"]');
    await p.waitForFunction(() => !document.querySelector('#jEst')?.textContent?.includes('Procurando'), null, {timeout: 30000});
    const n = await p.evaluate(() => document.querySelectorAll('.trecho').length + document.querySelectorAll('.trcard').length);
    if (n === 0) throw new Error('nenhum resultado para "Prometeu"');
  });

  /* ===== ACERVO (tela acervo, busca de obras) ===== */

  /* 11. navegar para o Acervo */
  await t('abre o Acervo', async () => {
    await p.evaluate(() => { ir('acervo'); });
    await p.waitForSelector('#ampq', {timeout: 8000});
  });

  /* 12. acervo mostra obras sem buscar */
  await t('acervo exibe obras', async () => {
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra no acervo');
  });

  /* 13. busca por artista */
  await t('busca por artista no acervo', async () => {
    await p.fill('#ampq', 'Rembrandt');
    await p.dispatchEvent('#ampq', 'input');
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra de Rembrandt');
  });

  /* 14. busca por tema no acervo */
  await t('busca por tema "serpente" no acervo', async () => {
    await p.fill('#ampq', 'serpente');
    await p.dispatchEvent('#ampq', 'input');
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra com "serpente"');
  });

  /* 15. busca por palavra única no acervo */
  await t('busca por "mãe" no acervo', async () => {
    await p.fill('#ampq', 'mãe');
    await p.dispatchEvent('#ampq', 'input');
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra com "mãe"');
  });

  /* 16. limpar busca mostra tudo de novo */
  await t('limpar busca no acervo', async () => {
    await p.fill('#ampq', '');
    await p.dispatchEvent('#ampq', 'input');
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n < 10) throw new Error('menos de 10 obras após limpar');
  });

  /* 17. filtro por movimento */
  await t('filtro por movimento', async () => {
    const mov = await p.evaluate(() => {
      const sel = document.querySelector('#ampmov');
      if (!sel || sel.options.length < 2) return null;
      return sel.options[1].value;
    });
    if (!mov) throw new Error('nenhum movimento disponível');
    await p.selectOption('#ampmov', mov);
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra com esse movimento');
    await p.selectOption('#ampmov', '');
    await p.waitForTimeout(300);
  });

  /* 18. filtro por tema junguiano no acervo */
  await t('filtro por tema junguiano', async () => {
    const tema = await p.evaluate(() => {
      const sel = document.querySelector('#amptema');
      if (!sel || sel.options.length < 2) return null;
      return sel.options[1].value;
    });
    if (!tema) throw new Error('nenhum tema disponível');
    await p.selectOption('#amptema', tema);
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra com esse tema');
    await p.selectOption('#amptema', '');
    await p.waitForTimeout(300);
  });

  /* 19. busca inteligente (expandeBusca) */
  await t('busca inteligente expande temas', async () => {
    await p.fill('#ampq', 'morte');
    await p.dispatchEvent('#ampq', 'input');
    await p.waitForTimeout(600);
    const info = await p.evaluate(() => {
      const p = document.querySelector('.mut.peq');
      return p?.textContent || '';
    });
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra com "morte"');
  });

  /* 20. busca inexistente no acervo */
  await t('busca sem resultado no acervo', async () => {
    await p.fill('#ampq', 'xyznonexistent99');
    await p.dispatchEvent('#ampq', 'input');
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n > 0) throw new Error('texto inexistente retornou obras');
  });

  /* 21. filtro por artista (select) */
  await t('filtro por artista (select)', async () => {
    await p.fill('#ampq', '');
    await p.dispatchEvent('#ampq', 'input');
    await p.waitForTimeout(300);
    const art = await p.evaluate(() => {
      const sel = document.querySelector('#ampart');
      if (!sel || sel.options.length < 3) return null;
      return sel.options[2].value;
    });
    if (!art) throw new Error('nenhum artista no select');
    await p.selectOption('#ampart', art);
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma obra desse artista');
    await p.selectOption('#ampart', '');
    await p.waitForTimeout(300);
  });

  /* 22. mandalas (filtro especial) */
  await t('filtro Mandalas', async () => {
    await p.selectOption('#ampart', '__mand');
    await p.waitForTimeout(600);
    const n = await p.evaluate(() => document.querySelectorAll('.obra').length);
    if (n === 0) throw new Error('nenhuma mandala');
    await p.selectOption('#ampart', '');
    await p.waitForTimeout(300);
  });

  /* ===== CRUZAMENTOS (pesquisa ligada a trecho → obra) ===== */

  /* 23. trechos existem e têm vínculo com mitos/símbolos */
  await t('trechos ligados a mitos/símbolos existem', async () => {
    const ok = await p.evaluate(() => {
      if (!OBRA_SIM || !TL_ID) return false;
      return OBRA_SIM.size > 0 && TL_ID.size > 0;
    });
    if (!ok) throw new Error('OBRA_SIM ou TL_ID vazio');
  });

  /* 24. expandeBusca retorna temas para palavra comum */
  await t('expandeBusca funciona', async () => {
    const r = await p.evaluate(() => {
      if (typeof expandeBusca !== 'function') return null;
      const r = expandeBusca('solidão');
      return { temas: r.temas?.length || 0 };
    });
    if (!r) throw new Error('expandeBusca não existe');
    if (r.temas === 0) throw new Error('expandeBusca não expandiu "solidão"');
  });

  /* resumo */
  console.log('---');
  console.log('erros de página:', er.length ? er.join('; ') : 'nenhum');
  const rej = await p.evaluate(() => window.__rej || []);
  console.log('rejeições:', rej.length ? rej.join('; ') : 'nenhuma');
  if (falha) console.log(`*** ${falha} FALHA(S) ***`);
  await b.close(); s.close();
})();
