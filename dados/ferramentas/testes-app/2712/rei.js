const B=require('./base');const D='';(async()=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext();const p=await B.pag(c,url,er);p.removeAllListeners('dialog');p.on('dialog',d=>d.accept());
await p.locator('nav >> text=Biblioteca').first().click();await p.waitForTimeout(500);await p.locator('[data-act=jImport]').first().click();await p.waitForTimeout(300);await p.locator('#jArq').setInputFiles(process.argv[2]);await p.waitForTimeout(400);await p.locator('[data-act=jImpOk]').click();await p.waitForFunction(()=>LIVROS.length>0,null,{timeout:30000});await p.waitForTimeout(500);
const est=()=>p.evaluate(async()=>({livros:LIVROS.map(l=>[l.id,l.titulo,l.edicao]),guardados:(await kvKeys()).filter(k=>/^jung:(txt|arq)/.test(k)),toast:document.querySelector('#toast').textContent.slice(0,90)}));
await p.locator('#jq').fill('medo');await p.keyboard.press('Enter');await p.waitForTimeout(1500);console.log('antes',JSON.stringify(await est()));
await p.evaluate(()=>reindexar(0));await p.waitForTimeout(2500);console.log('relido',JSON.stringify(await est()));
await p.evaluate(async()=>{window.__o=lerEPUB;lerEPUB=async()=>{throw Error('falha simulada')};await reindexar(0)});await p.waitForTimeout(1000);console.log('falhou',JSON.stringify(await est()));
console.log('erros',er.length,er[0]?.slice(0,200));await b.close();s.close()})()
