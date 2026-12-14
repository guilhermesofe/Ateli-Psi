const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.stack.slice(0,600)));p.on('dialog',d=>d.accept());
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(8000);
const bot=()=>p.evaluate(()=>({btns:[...document.querySelectorAll('#ficha .fneste button, #ficha .altares button, #ficha [data-act=relPaleta], #ficha [data-act=obraEditor], #ficha [data-act=obraBaixar], #ficha [data-ref-add], #ficha [data-ref-prin]')].map(b=>b.textContent.trim()),neste:document.querySelector('#ficha .fneste')?.innerText}));
// sem post
await p.evaluate(()=>{S.posts=[];S.atual=null;location.hash='#acervo';render()});await p.waitForTimeout(1500);
await p.evaluate(()=>abrirFicha(126));await p.waitForTimeout(1200);console.log('SEM POST',JSON.stringify(await bot()));
// novo post a partir da obra
await p.click('[data-ficha-novo]');await p.waitForTimeout(3000);
console.log('NOVO',JSON.stringify(await p.evaluate(()=>({view,n:S.posts.length,passo:P().passo,obras:P().obras,h2:document.querySelector('#view h2')?.textContent,ficha:!!document.querySelector('#ficha'),passosOn:document.querySelector('.passos .on, [data-v].on')?.textContent}))));
await p.screenshot({path:'ficha-novo-legenda.png'});
// post com legenda, levar AMP para a arte
await p.evaluate(async()=>{const x=P();x.legenda='A raiva engolida não desaparece.';x.texto=x.legenda;x.legendaManual=true;save();location.hash='#acervo';await render()});await p.waitForTimeout(1500);
await p.evaluate(()=>abrirAmp(4945));await p.waitForTimeout(1200);console.log('AMP',JSON.stringify(await bot()));
await p.screenshot({path:'ficha-amp-enxuta.png'});
await p.click('[data-ficha-arte]');await p.waitForTimeout(3000);
console.log('ARTE',JSON.stringify(await p.evaluate(()=>({view,passo:P().passo,amp:P().ampRefs,obras:P().obras,leg:P().legenda.slice(0,40),ficha:!!document.querySelector('#ficha'),opt:[...document.querySelectorAll('select[data-lamobra] option')].map(o=>o.textContent).filter(t=>/Joan|Joana/.test(t)).length}))));
await p.screenshot({path:'ficha-levou-arte.png'});
// reabrir a mesma ficha: deve dizer já está
await p.evaluate(()=>abrirAmp(4945));await p.waitForTimeout(1000);console.log('DE NOVO',JSON.stringify(await bot()));
await p.evaluate(()=>fecharFicha());
// ficha curada aberta de dentro da Arte
await p.evaluate(()=>abrirFicha(5));await p.waitForTimeout(1000);console.log('CURADA NA ARTE',JSON.stringify(await bot()));
await p.screenshot({path:'ficha-curada-enxuta.png'});
console.log('ESTRUTURA CURADA',await p.evaluate(()=>{const f=document.querySelector('#ficha');return {h2:f.querySelector('h2').textContent,ref:f.dataset.ref,textos:[...f.querySelectorAll('.ftextos h3')].map(h=>h.textContent),dt:[...f.querySelectorAll('.ftxt dl>dt')].map(d=>d.textContent),fundoVis:[...f.querySelectorAll('[data-act=usarFundo]')].filter(x=>x.offsetParent).length}}));
await p.evaluate(()=>fecharFicha());await p.evaluate(()=>{const j=AMP.findIndex(o=>o.cur===5);abrirAmp(j)});await p.waitForTimeout(1200);
console.log('MESMA OBRA PELO ACERVO',await p.evaluate(()=>{const f=document.querySelector('#ficha');return {h2:f.querySelector('h2').textContent,ref:f.dataset.ref,textos:[...f.querySelectorAll('.ftextos h3')].map(h=>h.textContent),dt:[...f.querySelectorAll('.ftxt dl>dt')].map(d=>d.textContent)}}));
await p.screenshot({path:'ficha-unica.png'});
console.log('LAMOBRA',await p.evaluate(()=>[...document.querySelectorAll('select[data-lamobra]')].map(s=>[...s.options].map(o=>o.value+':'+o.textContent.slice(0,25)).join(' / ')).slice(0,1)));
console.log(e);await b.close()})()
