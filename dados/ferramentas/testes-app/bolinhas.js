// Mede todas as bolinhas de cor e seletores de cor: largura = altura e cantos 50%.
const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const e=[];let ruins=0;
const p=await b.newPage({viewport:{width:1280,height:860}});p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
const mede=async(nome,foto)=>{const r=await p.evaluate(()=>{const o=[];for(const el of document.querySelectorAll('.corb,.bolinha,.edcores button,input[type=color]')){const bb=el.getBoundingClientRect();if(!bb.width)continue;const cs=getComputedStyle(el);o.push({k:(el.className||el.tagName).toString().slice(0,20),w:+bb.width.toFixed(1),h:+bb.height.toFixed(1),r:cs.borderTopLeftRadius})}return o});
 const mal=r.filter(x=>Math.abs(x.w-x.h)>0.6||!(x.r==='50%'||parseFloat(x.r)>=x.w/2-0.6));ruins+=mal.length;
 console.log(nome.padEnd(16),'bolinhas:',r.length,'tamanhos:',[...new Set(r.map(x=>x.w+'x'+x.h))].join(' '),mal.length?'OVAIS: '+JSON.stringify(mal.slice(0,4)):'ok');if(foto)await p.screenshot({path:`bol-${nome}.png`,clip:foto});};
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('A raiva engolida não desaparece: muda de endereço.');S.posts.unshift(n);S.atual=n.id;n.legenda=n.texto;
 const bl=await (await fetch('obras-hd/Q107436680.jpg')).blob();await setImg(`img:${n.id}:0`,bl);await setImg(`img:${n.id}:obra`,bl);n.obras=[0];n.obraFixa='c0';save();mSlot=0;location.hash='#montagem';await render();});
await p.waitForTimeout(4000);await mede('montagem');
await p.evaluate(()=>{const c=document.querySelector('[data-usa=cor],[data-casa][data-v=cor],[data-corsolida]');c?.click()});await p.waitForTimeout(2500);
await p.evaluate(()=>document.querySelector('[data-corsolida]')?.click());await p.waitForTimeout(2500);
const pan=await p.evaluate(()=>{const el=document.querySelector('.corb')?.closest('.linha,div');el?.scrollIntoView({block:'center'});const r=el?.getBoundingClientRect();return r?{x:Math.max(0,r.x-10),y:Math.max(0,r.y-30),width:Math.min(700,r.width+20),height:r.height+60}:null});
await p.waitForTimeout(500);await mede('cor-solida',pan);
await p.evaluate(async()=>{P().passo='arte';P().base='col';location.hash='#atelie';await render()});await p.waitForTimeout(2500);await mede('arte-colagem');
await p.evaluate(async()=>{location.hash='#montagem';await render();await abrirEditor(P(),0)});await p.waitForTimeout(3000);
await p.evaluate(()=>{ED.aba='texto';let i=ED.doc.camadas.findIndex(c=>c.t==='txt');if(i<0){ED.doc.camadas.push({id:'tt',t:'txt',nome:'Texto',texto:'Teste',fonte:'serif',peso:500,tam:72,cor:'#f4eee2',alin:'center',fundo:'solido',corFundo:'#15120f',sombra:true,esp:0,lh:1.16,larg:800,x:540,y:540,s:1,rot:0,vis:true,aj:{}});i=ED.doc.camadas.length-1}ED.doc.camadas[i].fundo='solido';ED.sel=i;painelEd()});await p.waitForTimeout(1500);
const ed=await p.evaluate(()=>{const el=document.querySelector('.edcores');el?.scrollIntoView({block:'center'});const r=el?.getBoundingClientRect();return r?{x:Math.max(0,r.x-12),y:Math.max(0,r.y-12),width:r.width+24,height:r.height+24}:null});
await p.waitForTimeout(500);await mede('editor-texto',ed);
await p.evaluate(()=>{fecharEditor();location.hash='#acervo';return render()});await p.waitForTimeout(4000);await mede('acervo');
await p.evaluate(()=>document.querySelector('.obra img')?.click());await p.waitForTimeout(2500);await mede('ficha');
await p.evaluate(async()=>{location.hash='#inicio';await render()});await p.waitForTimeout(2000);await mede('inicio');
console.log('erros de página:',e.slice(0,5),'ovais:',ruins);await b.close();process.exit(ruins||e.length?1:0)})()
