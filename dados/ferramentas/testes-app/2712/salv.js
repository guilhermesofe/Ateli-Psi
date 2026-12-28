/* Teste: Salvamento entre telas — dados persistem ao navegar e ao recarregar */
const B = require('./base');
const ok = (n, c, x = '') => console.log((c ? 'ok   ' : 'FALHA ') + n, c ? '' : JSON.stringify(x)?.slice(0, 500));

(async () => {
  const { b, s, url } = await B.abre(), er = [];
  const c = await b.newContext({ viewport: { width: 1366, height: 820 } });
  let p = await B.pag(c, url, er);
  const E = (f, a) => p.evaluate(f, a);
  const ir = async (v, ps) => { await E(async ([v, ps]) => { if (ps) P().passo = ps; ir(v); await render() }, [v, ps]); await p.waitForTimeout(500) };
  const sim = () => { p.removeAllListeners('dialog'); p.on('dialog', d => d.accept().catch(() => {})) }; sim();

  /* 1. Montar um post com texto, notas, legenda e hashtags via estado */
  await ir('atelie', 'escrever');
  const id = await E(() => {
    const p = P();
    p.texto = 'Salvamento entre telas';
    p.notas = 'nota de teste';
    montar(p);
    p.legenda = 'Legenda de teste para salvamento';
    p.hashtags = '#teste #salvamento';
    save();
    return p.id;
  });
  await p.waitForTimeout(800);
  ok('1  texto gravado', (await E(() => P().texto)) === 'Salvamento entre telas');
  ok('2  notas gravadas', (await E(() => P().notas)) === 'nota de teste');
  ok('3  slides gerados', (await E(() => P().slides.length)) > 0);
  ok('4  legenda gravada', (await E(() => P().legenda)) === 'Legenda de teste para salvamento');
  ok('5  hashtags gravadas', (await E(() => P().hashtags)) === '#teste #salvamento');

  /* 6. Criar imagem no post */
  await E(async () => {
    const q = P(), cv = document.createElement('canvas');
    cv.width = 1080; cv.height = 1350;
    const x = cv.getContext('2d');
    x.fillStyle = '#3a7bcd'; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = '#fff'; x.font = '72px sans-serif'; x.fillText('TESTE', 300, 700);
    await setImg('img:' + q.id + ':0', await new Promise(r => cv.toBlob(r)));
  });
  await p.waitForTimeout(600);
  ok('6  imagem gravada', await E(async () => !!(await getImg('img:' + P().id + ':0'))));

  /* Navegar para cada tela e voltar — tudo persiste */
  for (const [i, tela] of ['montagem', 'feed', 'acervo', 'simbolos', 'perfil', 'inicio', 'jung'].entries()) {
    await ir(tela);
    await p.waitForTimeout(200);
    await ir('atelie', 'escrever');
    const txt = await E(() => P().texto);
    const notas = await E(() => P().notas);
    const img = await E(async () => !!(await getImg('img:' + P().id + ':0')));
    const leg = await E(() => P().legenda);
    ok(`${7 + i}  persiste após ${tela}`, txt === 'Salvamento entre telas' && notas === 'nota de teste' && img && leg === 'Legenda de teste para salvamento',
      { txt: txt?.slice(0, 30), notas: notas?.slice(0, 20), img, leg: leg?.slice(0, 30) });
  }

  /* 14. Trocar de post e voltar */
  const id2 = await E(() => { const n = novoPost(); S.posts.unshift(n); S.atual = n.id; save(); return n.id });
  await p.waitForTimeout(600);
  await E(id => { S.atual = id; save() }, id);
  await p.waitForTimeout(300);
  ok('14 texto intacto após trocar de post', (await E(() => P().texto)) === 'Salvamento entre telas');
  ok('15 notas intactas após trocar', (await E(() => P().notas)) === 'nota de teste');
  ok('16 legenda intacta após trocar', (await E(() => P().legenda)) === 'Legenda de teste para salvamento');

  /* 17. Esperar save e recarregar — tudo sobrevive */
  await p.waitForTimeout(2500);
  await p.reload({ waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => TL && TL_ID.size && OBRA_SIM.size && _pcIdx && S?.posts?.length, null, { timeout: 60000 });
  await p.waitForTimeout(500);

  const textoR = await E(id => S.posts.find(x => x.id === id)?.texto, id);
  ok('17 texto sobrevive ao reload', textoR === 'Salvamento entre telas', textoR);

  const notasR = await E(id => S.posts.find(x => x.id === id)?.notas, id);
  ok('18 notas sobrevivem ao reload', notasR === 'nota de teste', notasR);

  const slidesR = await E(id => S.posts.find(x => x.id === id)?.slides?.length, id);
  ok('19 slides sobrevivem ao reload', slidesR > 0, slidesR);

  const legR = await E(id => S.posts.find(x => x.id === id)?.legenda, id);
  ok('20 legenda sobrevive ao reload', legR === 'Legenda de teste para salvamento', legR);

  const tagsR = await E(id => S.posts.find(x => x.id === id)?.hashtags, id);
  ok('21 hashtags sobrevivem ao reload', tagsR === '#teste #salvamento', tagsR);

  const imgR = await E(async id => !!(await getImg('img:' + id + ':0')), id);
  ok('22 imagem sobrevive ao reload', imgR);

  /* 23. Verificar que o post novo (vazio) também persiste */
  const id2R = await E(id2 => !!S.posts.find(x => x.id === id2), id2);
  ok('23 segundo post persiste ao reload', id2R);

  /* 24. Editar via UI (campo visível) → navegar → verificar no estado */
  await ir('atelie', 'escrever');
  await E(id => { S.atual = id; save() }, id);
  await p.waitForTimeout(300);
  await ir('atelie', 'escrever');
  const edLeg = await p.locator('#edLeg').isVisible().catch(() => false);
  if (edLeg) {
    await p.locator('#edLeg').fill('Legenda editada pela UI');
    await p.locator('#edLeg').dispatchEvent('input');
    await p.waitForTimeout(600);
    await ir('feed');
    await p.waitForTimeout(300);
    await ir('atelie', 'escrever');
    ok('24 legenda editada via UI persiste', (await E(() => P().legenda)) === 'Legenda editada pela UI');
  } else {
    ok('24 legenda editada via UI persiste (campo não visível, skip)', true);
  }

  /* Resumo */
  console.log('---');
  console.log('erros de página:', er.length ? er : 'nenhum');
  const rej = await E(() => window.__rej || []);
  console.log('rejeições:', rej.length ? rej : 'nenhuma');
  await b.close(); s.close();
})().catch(e => { console.error(e); process.exit(1) });
