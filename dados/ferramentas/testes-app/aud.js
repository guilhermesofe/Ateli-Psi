const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.route('http://app.local/largo.jpg',r=>r.fulfill({status:200,contentType:'image/jpeg',body:fs.readFileSync('largo.jpg')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.legenda='Texto inicial.';n.texto=n.legenda;n.legendaManual=true;n.formato='carrossel';n.slides[0].texto='A raiva engolida não desaparece: ela muda de endereço e volta como destino';n.passo='escrever';location.hash='#atelie';await render();save();});
await p.waitForTimeout(2000);
// 1 nitidez
console.log('1 qualidade:',await p.evaluate(()=>{const c=document.createElement('canvas');c.width=10;c.height=10;const g=c.getContext('2d');g.drawImage(document.createElement('canvas'),0,0);return g.imageSmoothingQuality}));
// 2 flush
console.log('2 flush:',await p.evaluate(async()=>{P().legenda='MUDOU AGORA';dispatchEvent(new Event('pagehide'));await new Promise(r=>setTimeout(r,80));return JSON.parse(await kvGet('state')).posts[0].legenda}));
// 5 undo global
await p.evaluate(()=>{P().legenda='Texto inicial.';save()});await p.waitForTimeout(1600);
await p.evaluate(()=>{P().legenda='Primeira mudança.';save()});await p.waitForTimeout(900);
await p.evaluate(()=>{P().legenda='Segunda mudança.';save()});await p.waitForTimeout(900);
await p.evaluate(()=>document.activeElement.blur());
console.log('5 botões:',await p.evaluate(()=>[...document.querySelectorAll('.hpbox button')].map(b=>b.textContent+(b.disabled?'(off)':''))));
await p.keyboard.press('Control+z');await p.waitForTimeout(700);const u1=await p.evaluate(()=>P().legenda);
await p.keyboard.press('Control+z');await p.waitForTimeout(700);const u2=await p.evaluate(()=>P().legenda);
await p.keyboard.press('Control+y');await p.waitForTimeout(700);const r1=await p.evaluate(()=>P().legenda);
console.log('5 undo:',u1,'|',u2,'| redo:',r1,'| caixa da legenda:',await p.evaluate(()=>document.getElementById('edLeg')?.value));
await p.click('.hpbox [data-hp="y"]');await p.waitForTimeout(700);console.log('5 botão refazer:',await p.evaluate(()=>P().legenda));
// 4 temas acompanham
await p.evaluate(()=>{P().temasFix=false;P().temas=['amor'];});
await p.fill('#edLeg','O luto e a morte de quem amamos: a ausência, a saudade e a despedida.');await p.waitForTimeout(2600);
console.log('4 temas:',await p.evaluate(()=>P().temas));
// 6 quebra
console.log('6 quebra:',await p.evaluate(()=>{const g=document.createElement('canvas').getContext('2d');g.font='60px Georgia';const t='A raiva engolida não desaparece: ela muda de endereço e volta como destino';return JSON.stringify(quebrar(g,t,860))}));
// 3 + 8 editor
await p.evaluate(async()=>{location.hash='#montagem';await render()});await p.waitForTimeout(2500);
await p.evaluate(async()=>{const bl=await (await fetch('/largo.jpg')).blob();await setImg(`img:${P().id}:0`,bl);await setImg(`img:${P().id}:obra`,bl);P().slides[0].casa='cartao';P().editadas=[];await kvSet(`arte:${P().id}:0`,undefined);await render();await abrirEditor(P(),0)});await p.waitForTimeout(3000);
const info=await p.evaluate(()=>({n:ED.doc.camadas.length,nomes:ED.doc.camadas.map(c=>c.nome+(c.base?'*':'')),hist:ED.hist.length,tam:ED.hist.map(h=>h.length),docJson:JSON.stringify(ED.doc).length}));console.log('3 editor:',JSON.stringify(info));
// mover a camada de texto perto do terço vertical
await p.evaluate(()=>{const {W,H}=ED.doc;ED.doc.camadas.push(_txtCam('Teste','Teste de encaixe',W/2+100,H/2+150,500,60,'#ffffff'));ED.doc.camadas.push(_txtCam('Outra','Outra',300,1000,300,50,'#ffffff'));edHist();desenhaEd();});
const r=await p.evaluate(()=>{const i=ED.doc.camadas.findIndex(c=>c.nome==='Teste');ED.sel=i;const c=ED.doc.camadas[i];const so=document.querySelector('#edCv');const R=so.getBoundingClientRect();const k=ED.z;return {i,x:c.x,y:c.y,W:ED.doc.W,H:ED.doc.H,R:{l:R.left,t:R.top,w:R.width,h:R.height},k,id:so.id}});
console.log('8 antes:',JSON.stringify(r));
const px=(X,Y)=>[r.R.l+X*r.k,r.R.t+Y*r.k];
let [sx,sy]=px(r.x,r.y);await p.mouse.move(sx,sy);await p.mouse.down();
const alvoY=r.H/3+5; let [tx,ty]=px(r.x+37,alvoY);await p.mouse.move(tx,ty,{steps:8});
console.log('8 durante:',await p.evaluate(i=>({x:ED.doc.camadas[i].x,y:ED.doc.camadas[i].y,guias:ED.guias}),r.i));
await p.screenshot({path:'aud-snap.png'});
await p.mouse.up();await p.waitForTimeout(800);
for(let j=0;j<3;j++){await p.evaluate(i=>{ED.doc.camadas[i].x+=50;edMudou()},r.i);await p.waitForTimeout(450);}
console.log('3 hist depois:',await p.evaluate(()=>({n:ED.hist.length,tam:ED.hist.map(h=>h.length),src:ED_SRC.size})));
await p.evaluate(()=>edDesfazer());console.log('3 desfazer ok:',await p.evaluate(i=>ED.doc.camadas.filter(c=>c.src).every(c=>c.src.startsWith('data:'))));
await p.evaluate(()=>fecharEditor());
// 2 cópias
await p.waitForTimeout(9000);
console.log('2 cópias:',await p.evaluate(async()=>(await kvKeys()).filter(k=>String(k).startsWith('bak:'))));
await p.evaluate(async()=>{location.hash='#perfil';await render()});await p.waitForTimeout(1500);
console.log('2 perfil:',await p.evaluate(()=>document.getElementById('baklista')?.textContent));
await p.evaluate(()=>{P().legenda='ANTES DE RESTAURAR'});await p.click('[data-bakrest]');await p.waitForTimeout(1500);
console.log('2 restaurado:',await p.evaluate(()=>S.posts.length+' posts; legenda '+(S.posts[0]?.legenda||'').slice(0,30)));
console.log(e);await b.close()})()
