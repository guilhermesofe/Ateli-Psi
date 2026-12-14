const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push('PAGE '+x.message+' @ '+(x.stack||'').split('\n').slice(1,3).join(' < ')));p.on('dialog',d=>d.accept());
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(8000);
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.legenda='A raiva engolida.';n.texto=n.legenda;n.temas=['raiva','sombra'];
 n.slides=[0,1,2].map(i=>({...JSON.parse(JSON.stringify(n.slides[0])),texto:['A raiva engolida não desaparece.','Vai morar no corpo.','O que você não diz, o corpo diz.'][i]}));
 const bl=await (await fetch('obras-hd/Q107436680.jpg')).blob();await setImg(`img:${n.id}:0`,bl);await setImg(`img:${n.id}:obra`,bl);n.obras=[0];n.obraFixa='c0';save();mSlot=0;location.hash='#montagem';await render();});
await p.waitForTimeout(3500);
const hash=()=>p.evaluate(()=>{const c=document.getElementById('cv');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0;for(let i=0;i<d.length;i+=97)h=(h*31+d[i])|0;return h});
// 1. bordas
const bord=()=>p.evaluate(()=>[...document.querySelectorAll('.borda-pan [data-borda]')].map(b=>(b.textContent.trim())+(b.querySelector('img')?.src?.startsWith('data:')?'✓img':'·')+(b.classList.contains('on')?'*':'')));
await p.waitForTimeout(3000);console.log('BORDAS panorama:',JSON.stringify(await bord()),'antigas:',await p.evaluate(()=>document.querySelectorAll('.casa-pan [data-borda]').length));
let h0=await hash();await p.click('.borda-pan [data-borda="dupla"]');await p.waitForTimeout(2500);console.log('dupla muda lâmina:',(await hash())!==h0,await p.evaluate(()=>slotInfo(P(),mSlot).borda));
await p.screenshot({path:'n-bordas.png'});
await p.click('[data-casa][data-v="faixa"]');await p.waitForTimeout(3500);console.log('BORDAS faixa:',JSON.stringify(await bord()));
// lâmina editada: borda continua valendo
await p.evaluate(async()=>{await abrirEditor(P(),0)});await p.waitForTimeout(2500);
await p.evaluate(async()=>{await salvarArte()});await p.waitForTimeout(2500);
h0=await hash();await p.click('.borda-pan [data-borda="grossa"]');await p.waitForTimeout(2500);console.log('editada: grossa muda lâmina:',(await hash())!==h0,'editadas',await p.evaluate(()=>P().editadas));
await p.click('.borda-pan [data-borda=""]');await p.waitForTimeout(1500);
// 2. editor: lâminas e copiar/colar
await p.click('[data-act=abrirEditor]');await p.waitForTimeout(3000);
console.log('abas no editor:',await p.evaluate(()=>[...document.querySelectorAll('#editor .edlams button')].map(b=>b.textContent+(b.classList.contains('on')?'*':''))));
const nt=await p.evaluate(()=>{const i=ED.doc.camadas.findIndex(c=>c.t==='txt'||c.t==='texto'||/Texto/.test(c.nome||''));ED.sel=i>=0?i:ED.doc.camadas.length-1;return [ED.doc.camadas.length,ED.doc.camadas[ED.sel]?.nome]});console.log('camadas lâm1, selecionada',nt);
await p.locator('#edCv').click({position:{x:5,y:5}}).catch(()=>{});await p.evaluate(()=>{const i=ED.doc.camadas.findIndex(c=>/Texto/.test(c.nome||''));ED.sel=i>=0?i:ED.doc.camadas.length-1;document.activeElement?.blur()});
await p.keyboard.press('Control+c');await p.waitForTimeout(500);
console.log('copiado:',await p.evaluate(()=>document.querySelector('.toast,#toast')?.textContent));
await p.click('#editor [data-edlam="2"]');await p.waitForTimeout(4500);
console.log('trocou para lâmina 3:',await p.evaluate(()=>[ED?.slot,mSlot,document.querySelector('#editor .edlams .on')?.textContent]));
const n3=await p.evaluate(()=>ED.doc.camadas.length);await p.keyboard.press('Control+v');await p.waitForTimeout(800);
console.log('colou na 3:',await p.evaluate(n=>[n,ED.doc.camadas.length,ED.doc.camadas.at(-1).nome,ED.doc.camadas.at(-1).texto?.slice(0,30)],n3));
await p.screenshot({path:'n-editor-colado.png'});
await p.click('#editor [data-ed=concluir]');await p.waitForTimeout(2500);console.log('salvou lâmina 3 editada:',await p.evaluate(()=>P().editadas));
// 3. publicar + trava
await p.evaluate(async()=>{P().passo='publicar';location.hash='#atelie';await render()});await p.waitForTimeout(2500);
console.log('botões finalizar:',await p.evaluate(()=>[...document.querySelectorAll('.fxfim button')].map(b=>b.textContent.trim())));
await p.click('.fxfim [data-pub="sim"]');await p.waitForTimeout(1500);
console.log('publicado:',await p.evaluate(()=>[P().status,P().publicadoEm,P().trancado]),await p.evaluate(()=>[...document.querySelectorAll('.fxfim button')].map(b=>b.textContent.trim())));
await p.screenshot({path:'n-publicar.png'});
const antes=await p.evaluate(()=>JSON.stringify(P().slides)+P().legenda);
// tenta mudar por vários caminhos
await p.evaluate(async()=>{location.hash='#montagem';await render()});await p.waitForTimeout(2500);
console.log('aviso trava montagem:',await p.evaluate(()=>!!document.querySelector('.travaaviso')),'mtxt desabilitado:',await p.evaluate(()=>document.getElementById('mtxt')?.disabled));
await p.click('[data-casa][data-v="titulo"]',{force:true}).catch(x=>console.log('x',x.message.slice(0,80)));await p.waitForTimeout(800);
await p.click('.borda-pan [data-borda="fina"]',{force:true}).catch(()=>{});await p.waitForTimeout(800);
await p.click('[data-act=abrirEditor]',{force:true}).catch(()=>{});await p.waitForTimeout(1500);console.log('editor abriu?',await p.evaluate(()=>!!document.getElementById('editor')));
await p.evaluate(()=>{P().slides[0].texto='MUDEI POR CÓDIGO';});await p.waitForTimeout(1500);
await p.evaluate(async()=>{P().passo='escrever';location.hash='#atelie';await render()});await p.waitForTimeout(2000);
await p.keyboard.press('Control+z');await p.waitForTimeout(800);
console.log('nada mudou no post trancado:',(await p.evaluate(()=>JSON.stringify(P().slides)+P().legenda))===antes);
await p.click('[data-act=slot]',{force:true}).catch(()=>{});
// 4. início
await p.evaluate(async()=>{const x=novoPost('Outro post');x.data=ymd(new Date(Date.now()+86400000*2));S.posts.push(x);const y=novoPost('Terceiro post');y.data=ymd(new Date(Date.now()+86400000*4));S.posts.push(y);save();location.hash='#inicio';await render()});await p.waitForTimeout(2500);
console.log('início botões pub:',await p.evaluate(()=>[...document.querySelectorAll('.inicio [data-pub]')].map(b=>b.textContent.trim())));
await p.screenshot({path:'n-inicio.png'});
await p.click('.destaque [data-pub="sim"]');await p.waitForTimeout(1200);console.log('início marcou:',await p.evaluate(()=>S.posts.filter(x=>x.status==='publicado').length));
// 5. feed
await p.evaluate(async()=>{for(let i=0;i<3;i++){const x=novoPost('Rascunho '+(i+1)+' sobre a sombra');x.slides=x.slides.slice(0,1);S.posts.push(x);}save();location.hash='#feed';await render()});await p.waitForTimeout(3000);
const ordem=()=>p.evaluate(()=>[...document.querySelectorAll('#view .grade > .cel')].map(c=>{const x=S.posts.find(y=>String(y.id)===c.dataset.id);return (x.texto||'').slice(0,12)+(x.status==='publicado'?'(P)':'')}));
console.log('feed antes:',JSON.stringify(await ordem()));
const cel2=p.locator('#view .grade > .cel.rasc').nth(1);await cel2.hover();await cel2.locator('[data-feedmove="-1"]').click();await p.waitForTimeout(1500);
console.log('feed depois ◀:',JSON.stringify(await ordem()),'view',await p.evaluate(()=>view));
const a=p.locator('#view .grade > .cel.rasc').nth(0),z=p.locator('#view .grade > .cel.rasc').nth(3);await a.dragTo(z);await p.waitForTimeout(1500);
console.log('feed depois arrastar:',JSON.stringify(await ordem()));
await p.screenshot({path:'n-feed.png'});
console.log('erros',e);await b.close()})()
