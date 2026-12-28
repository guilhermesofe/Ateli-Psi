/* Teste: Edição de imagens — filtros, ajustes, formas, camadas, girar, espelhar */
const B = require('./base'), fs = require('fs');
const ok = (n, c, x = '') => console.log((c ? 'ok   ' : 'FALHA ') + n, c ? '' : JSON.stringify(x)?.slice(0, 500));

(async () => {
  const { b, s, url } = await B.abre(), er = [];
  const c = await b.newContext({ viewport: { width: 1366, height: 820 } });
  let p = await B.pag(c, url, er);
  const E = (f, a) => p.evaluate(f, a);
  const ir = async (v, ps) => { await E(async ([v, ps]) => { if (ps) P().passo = ps; ir(v); await render() }, [v, ps]); await p.waitForTimeout(500) };
  const sim = () => { p.removeAllListeners('dialog'); p.on('dialog', d => { d.accept().catch(() => { }) }) }; sim();

  /* 1. Montar um post com imagem */
  await ir('atelie', 'escrever');
  await p.locator('#edLeg').click();
  await p.keyboard.type('Teste de edição de imagens');
  await p.waitForTimeout(1500);
  const id = await E(() => P().id);

  await E(async () => {
    const q = P(), cv = document.createElement('canvas');
    cv.width = 1080; cv.height = 1350;
    const x = cv.getContext('2d');
    // gradiente para ter cores distintas nos filtros
    const gr = x.createLinearGradient(0, 0, 1080, 1350);
    gr.addColorStop(0, '#2a4f8c'); gr.addColorStop(0.5, '#c98a3b'); gr.addColorStop(1, '#6b2a4f');
    x.fillStyle = gr; x.fillRect(0, 0, 1080, 1350);
    // círculo branco para testar seleção
    x.fillStyle = '#fff'; x.beginPath(); x.arc(540, 675, 200, 0, 7); x.fill();
    await setImg('img:' + q.id + ':0', await new Promise(r => cv.toBlob(r)));
    montar(q); save();
  });

  await ir('montagem');
  await p.locator('[data-act=abrirEditor]').first().click();
  await p.waitForSelector('#editor');
  await p.waitForTimeout(1500);

  /* 2. Testar filtros */
  // A camada 0 é "Fundo" tipo img — verificar
  let r = await E(() => ED.doc.camadas.map(c => [c.t, c.nome]));
  console.log('   camadas:', JSON.stringify(r));
  // Selecionar a camada de imagem (tipo img)
  const imgIdx = await E(() => ED.doc.camadas.findIndex(c => c.t === 'img'));
  if (imgIdx < 0) {
    console.log('AVISO: nenhuma camada img, todas:', JSON.stringify(r));
    // Forçar — adicionar imagem manualmente
    await E(async () => {
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
      const x = cv.getContext('2d');
      const gr = x.createLinearGradient(0, 0, 1080, 1350);
      gr.addColorStop(0, '#2a4f8c'); gr.addColorStop(0.5, '#c98a3b'); gr.addColorStop(1, '#6b2a4f');
      x.fillStyle = gr; x.fillRect(0, 0, 1080, 1350);
      x.fillStyle = '#fff'; x.beginPath(); x.arc(540, 675, 200, 0, 7); x.fill();
      await addImagemSrc(cv.toDataURL('image/jpeg', .9), 'Teste');
    });
    await p.waitForTimeout(800);
  } else {
    await E(i => { ED.sel = i }, imgIdx);
  }
  await E(() => { ED.aba = 'ajustar'; painelEd() });
  await p.waitForTimeout(800);
  r = await E(() => !!document.querySelector('canvas[data-edfil]'));
  ok('Aba Ajustar mostra filtros', r);

  // Aplicar filtro Barroco (index 2)
  await p.waitForTimeout(300);
  await E(() => { const b = document.querySelector('[data-ed=filtro][data-i="2"]'); if (b) b.click(); });
  await p.waitForTimeout(600);
  r = await E(() => {
    const c = ED.doc.camadas[ED.sel];
    return { cont: c.aj.cont, sat: c.aj.sat, calor: c.aj.calor, vinh: c.aj.vinh };
  });
  ok('Filtro Barroco aplicado', r.cont === 28 && r.sat === 6 && r.vinh === 45, r);

  // Aplicar filtro Original (index 0) para zerar
  await E(() => document.querySelector('[data-ed=filtro][data-i="0"]').click());
  await p.waitForTimeout(400);
  r = await E(() => {
    const c = ED.doc.camadas[ED.sel];
    return Object.keys(c.aj).filter(k => k !== 'op' && c.aj[k]);
  });
  ok('Filtro Original zera ajustes', r.length === 0, r);

  /* 3. Testar ajustes finos (slider) */
  // Mudar brilho via evaluate
  await E(() => {
    const c = ED.doc.camadas[ED.sel];
    c.aj.bril = 25; c.aj.cont = -10;
    edMudou(true);
  });
  await p.waitForTimeout(600);
  r = await E(() => {
    const c = ED.doc.camadas[ED.sel];
    return [c.aj.bril, c.aj.cont];
  });
  ok('Ajustes finos aplicados (brilho 25, contraste -10)', r[0] === 25 && r[1] === -10, r);

  // Zerar ajustes
  await E(() => document.querySelector('[data-ed=zerarAj]')?.click());
  await p.waitForTimeout(400);
  r = await E(() => {
    const c = ED.doc.camadas[ED.sel];
    return [c.aj.bril, c.aj.cont];
  });
  ok('Zerar ajustes volta ao original', !r[0] && !r[1], r);

  /* 4. Girar e espelhar */
  await E(() => document.querySelector('[data-ed=girar][data-v="-90"]').click());
  await p.waitForTimeout(400);
  r = await E(() => ED.doc.camadas[ED.sel].rot);
  ok('Girar -90°', r === -90 || r === 270, r);

  await E(() => document.querySelector('[data-ed=girar][data-v="90"]').click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].rot);
  ok('Girar +90° (volta a 0)', r === 0, r);

  await E(() => document.querySelector('[data-ed=espelhar]').click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].flip);
  ok('Espelhar ativa flip', r === true, r);

  await E(() => document.querySelector('[data-ed=espelhar]').click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].flip);
  ok('Espelhar de novo desativa flip', !r, r);

  /* 5. Sombra */
  await E(() => document.querySelector('[data-ed=sombraImg]')?.click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].sombra);
  ok('Sombra ativada', r === true, r);
  await E(() => document.querySelector('[data-ed=sombraImg]')?.click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].sombra);
  ok('Sombra desativada', !r, r);

  /* 6. Preencher a arte */
  await E(() => document.querySelector('[data-ed=preencher]').click());
  await p.waitForTimeout(500);
  r = await E(() => {
    const c = ED.doc.camadas[ED.sel];
    return [c.x, c.y, c.rot, c.s > 0.5];
  });
  ok('Preencher centraliza e ajusta escala', r[0] === 540 && r[1] === 675 && r[2] === 0 && r[3], r);

  /* 7. Mistura de camadas */
  await E(() => {
    const sel = document.querySelector('[data-edv="c:blend"]');
    sel.value = 'multiply'; sel.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await p.waitForTimeout(400);
  r = await E(() => ED.doc.camadas[ED.sel].blend);
  ok('Mistura Multiplicar aplicada', r === 'multiply', r);
  await E(() => {
    const sel = document.querySelector('[data-edv="c:blend"]');
    sel.value = ''; sel.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await p.waitForTimeout(300);

  /* 8. Novo texto e edição */
  await E(() => document.querySelector('[data-ed=aba][data-k=texto]').click());
  await p.waitForTimeout(400);
  await p.locator('#editor [data-ed=novoTxt]').first().click();
  await p.waitForTimeout(600);
  r = await E(() => ED.doc.camadas.length);
  ok('Novo texto criou camada', r >= 2, r);
  const idxTxt = await E(() => ED.sel);

  // Editar o texto
  const ta = p.locator('#editor textarea:visible').first();
  await ta.fill('Legenda de teste');
  await p.waitForTimeout(800);
  r = await E(() => ED.doc.camadas[ED.sel].texto);
  ok('Texto editado', r === 'Legenda de teste', r);

  // Mudar fonte
  await E(() => {
    const btn = document.querySelectorAll('[data-ed=fonte]');
    if (btn[2]) btn[2].click();
  });
  await p.waitForTimeout(400);
  r = await E(() => ED.doc.camadas[ED.sel].fonte);
  ok('Fonte alterada', r === 'Cinzel', r);

  // Mudar cor do texto
  await E(() => document.querySelector('[data-ed=corTxt][data-v="#e6c47c"]')?.click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].cor);
  ok('Cor do texto alterada para ouro', r === '#e6c47c', r);

  // Alinhamento à esquerda
  await E(() => document.querySelector('[data-ed=alin][data-v=left]').click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].alin);
  ok('Alinhamento à esquerda', r === 'left', r);

  // Fundo sólido
  await E(() => document.querySelector('[data-ed=fundoTxt][data-v=solido]').click());
  await p.waitForTimeout(400);
  r = await E(() => ED.doc.camadas[ED.sel].fundo);
  ok('Fundo sólido ativado', r === 'solido', r);

  // Itálico
  await E(() => document.querySelector('[data-ed=italico]')?.click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].ital);
  ok('Itálico ativado', r === true, r);

  // Sombra no texto
  await E(() => document.querySelector('[data-ed=sombraTxt]')?.click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].sombra);
  ok('Sombra do texto desativada', !r, r);
  await E(() => document.querySelector('[data-ed=sombraTxt]')?.click());
  await p.waitForTimeout(200);

  /* 9. Adicionar forma (retângulo) */
  await E(() => document.querySelector('[data-ed=aba][data-k=imagem]').click());
  await p.waitForTimeout(400);
  await E(() => document.querySelector('[data-ed=addForma][data-v=retangulo]').click());
  await p.waitForTimeout(500);
  r = await E(() => {
    const c = ED.doc.camadas[ED.sel];
    return [c.t, c.forma, c.w > 0, c.h > 0];
  });
  ok('Forma retângulo criada', r[0] === 'forma' && r[1] === 'retangulo' && r[2] && r[3], r);

  // Mudar cor da forma
  await E(() => document.querySelector('[data-ed=corForma][data-v="#8c2f24"]')?.click());
  await p.waitForTimeout(300);
  r = await E(() => ED.doc.camadas[ED.sel].cor);
  ok('Cor da forma alterada', r === '#8c2f24', r);

  // Adicionar círculo
  await E(() => document.querySelector('[data-ed=addForma][data-v=circulo]').click());
  await p.waitForTimeout(500);
  r = await E(() => ED.doc.camadas[ED.sel].forma);
  ok('Forma círculo criada', r === 'circulo', r);

  // Adicionar linha
  await E(() => document.querySelector('[data-ed=addForma][data-v=linha]').click());
  await p.waitForTimeout(500);
  r = await E(() => ED.doc.camadas[ED.sel].forma);
  ok('Forma linha criada', r === 'linha', r);

  /* 10. Camadas: visibilidade, travar, duplicar, apagar, reordenar */
  await E(() => document.querySelector('[data-ed=aba][data-k=camadas]').click());
  await p.waitForTimeout(400);
  const nCamadas = await E(() => ED.doc.camadas.length);
  ok('Total de camadas ≥ 5', nCamadas >= 5, nCamadas);

  // Ocultar uma camada
  const iVis = await E(() => ED.doc.camadas.length - 1);
  await E(i => document.querySelector(`[data-ed=visCam][data-i="${i}"]`).click(), iVis);
  await p.waitForTimeout(300);
  r = await E(i => ED.doc.camadas[i].vis, iVis);
  ok('Camada ocultada', r === false, r);
  await E(i => document.querySelector(`[data-ed=visCam][data-i="${i}"]`).click(), iVis);
  await p.waitForTimeout(200);

  // Travar uma camada
  await E(i => document.querySelector(`[data-ed=travCam][data-i="${i}"]`).click(), iVis);
  await p.waitForTimeout(300);
  r = await E(i => ED.doc.camadas[i].trav, iVis);
  ok('Camada travada', r === true, r);
  await E(i => document.querySelector(`[data-ed=travCam][data-i="${i}"]`).click(), iVis);
  await p.waitForTimeout(200);

  // Duplicar camada
  const antes = await E(() => ED.doc.camadas.length);
  await E(i => document.querySelector(`[data-ed=dupCam][data-i="${i}"]`).click(), 0);
  await p.waitForTimeout(500);
  r = await E(() => ED.doc.camadas.length);
  ok('Duplicar camada aumentou total', r === antes + 1, [antes, r]);

  // Apagar camada duplicada
  await E(() => document.querySelector('[data-ed=aba][data-k=camadas]').click());
  await p.waitForTimeout(300);
  await E(i => document.querySelector(`[data-ed=rmCam][data-i="${i}"]`).click(), 1);
  await p.waitForTimeout(400);
  r = await E(() => ED.doc.camadas.length);
  ok('Apagar camada voltou ao total', r === antes, [antes, r]);

  // Reordenar: trazer para frente
  await E(() => document.querySelector('[data-ed=aba][data-k=camadas]').click());
  await p.waitForTimeout(300);
  await E(() => { ED.sel = 0 });
  await E(() => document.querySelector('[data-ed=frenteTudo]')?.click());
  await p.waitForTimeout(400);
  r = await E(() => [ED.sel, ED.doc.camadas.length]);
  ok('Trazer para frente moveu camada', r[0] === r[1] - 1 || r[0] > 0, r);

  /* 11. Desfazer / Refazer */
  const histAntes = await E(() => ED.hist.length);
  await E(() => edDesfazer());
  await p.waitForTimeout(500);
  r = await E(() => ED.fut.length);
  ok('Desfazer criou futuro', r >= 1, r);
  await E(() => edRefazer());
  await p.waitForTimeout(500);
  r = await E(() => ED.fut.length);
  ok('Refazer esvaziou futuro', r === 0, r);

  /* 12. Concluir salva */
  await p.locator('#editor [data-ed=concluir]').click();
  await p.waitForTimeout(2000);
  r = await E(() => [!!ED, !!(P().editadas?.includes('0'))]);
  ok('Concluir fechou o editor e gravou', !r[0] && r[1], r);

  /* 13. Reabrir mostra as camadas salvas */
  await p.locator('[data-act=abrirEditor]').first().click();
  await p.waitForSelector('#editor');
  await p.waitForTimeout(1500);
  r = await E(() => ED.doc.camadas.length);
  ok('Reabrir traz camadas salvas', r >= 4, r);

  // Verificar que o texto permanece
  r = await E(() => ED.doc.camadas.some(c => c.t === 'txt' && c.texto === 'Legenda de teste'));
  ok('Texto persiste ao reabrir', r);

  /* 14. Cancelar sem mudanças */
  er.length = 0;
  await p.locator('#editor [data-ed=cancelar]').click();
  await p.waitForTimeout(500);
  ok('Cancelar sem mudar não pergunta', !er.length && !await E(() => !!ED), er);

  /* 15. Baixar imagem */
  await p.locator('[data-act=abrirEditor]').first().click();
  await p.waitForSelector('#editor');
  await p.waitForTimeout(1200);
  r = await E(async () => {
    const cv = await renderDoc(document.createElement('canvas'), 1);
    return [cv.width, cv.height, cv.width > 0 && cv.height > 0];
  });
  ok('Render para download gera canvas válido', r[2], r);
  await p.locator('#editor [data-ed=cancelar]').click();
  await p.waitForTimeout(500);

  console.log('perguntas/erros:', er);
  await b.close(); s.close();
})().catch(e => { console.log('EXC', e.message.slice(0, 500)); process.exit(1) });
