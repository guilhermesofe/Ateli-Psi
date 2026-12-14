const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push('PAGE '+x.message));
await srv(p);await p.goto('http://app.local/index.html');await p.waitForTimeout(8000);
await p.evaluate(async()=>{S.posts=[];for(let i=0;i<4;i++){const x=novoPost('Rascunho '+(i+1)+' sobre a sombra');S.posts.push(x);}S.atual=S.posts[0].id;save();location.hash='#feed';await render()});await p.waitForTimeout(3000);
const ordem=()=>p.evaluate(()=>[...document.querySelectorAll('#view .grade > .cel')].map(c=>S.posts.find(y=>String(y.id)===c.dataset.id).texto.slice(9,10)).join(''));
console.log('antes',await ordem(), await p.evaluate(()=>[...document.querySelectorAll('#view .grade > .cel')].map(c=>c.draggable+'/'+c.className).join(' ')));
const r=await p.evaluate(()=>{const cs=[...document.querySelectorAll('#view .grade > .cel.rasc')];const dt=new DataTransfer();
 cs[0].dispatchEvent(new DragEvent('dragstart',{bubbles:true,dataTransfer:dt}));const ov=new DragEvent('dragover',{bubbles:true,cancelable:true,dataTransfer:dt});cs[2].dispatchEvent(ov);
 cs[2].dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:dt}));return ov.defaultPrevented});
await p.waitForTimeout(1500);console.log('sintético: dragover aceito',r,'depois',await ordem());
const a=p.locator('#view .grade > .cel.rasc').nth(0),z=p.locator('#view .grade > .cel.rasc').nth(3);await a.dragTo(z);await p.waitForTimeout(1500);console.log('mouse dragTo',await ordem());
console.log(e);await b.close()})()
