const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.legenda='A raiva engolida não desaparece: muda de endereço. Vai para o corpo.\n\nOlhar a própria raiva é devolvê-la ao lugar dela.';n.texto=n.legenda;n.legendaManual=true;n.formato='carrossel';
 n.slides[0].texto='L1';for(const t of ['L2','L3']){const s=JSON.parse(JSON.stringify(n.slides[0]));s.texto=t;n.slides.push(s);} n.passo='escrever';location.hash='#atelie';await render();});
await p.waitForTimeout(3000);
console.log('escrever:',await p.evaluate(()=>({passos:[...document.querySelectorAll('.passos button')].map(b=>b.textContent),fmt:!!document.querySelector('#view [data-act="formato"]'),h2:[...document.querySelectorAll('#view h2')].map(x=>x.textContent).slice(0,2),rot:document.querySelector('.edlh b')?.textContent})));
await p.setViewportSize({width:1400,height:1200});await p.screenshot({path:'fmt-legenda.png'});
await p.click('.passos [data-v="arte"]');await p.waitForTimeout(3000);
console.log('arte fmt:',await p.evaluate(()=>[...document.querySelectorAll('.fmtarte button')].map(b=>b.textContent+(b.classList.contains('on')?'*':''))));
await p.screenshot({path:'fmt-arte.png'});
await p.click('.fmtarte [data-v="unico"]');await p.waitForTimeout(2500);
console.log('único:',await p.evaluate(()=>({f:P().formato,leg:P().legenda.slice(0,30),man:P().legendaManual,sl:P().slides.map(s=>s.texto),on:[...document.querySelectorAll('.fmtarte button.on')].map(b=>b.textContent),slidesUI:document.querySelectorAll('textarea[data-sl][data-f="texto"]').length})));
await p.screenshot({path:'fmt-unico.png'});
await p.click('.fmtarte [data-v="carrossel"]');await p.waitForTimeout(2500);
console.log('carrossel de novo:',await p.evaluate(()=>({f:P().formato,leg:P().legenda.slice(0,30),sl:P().slides.map(s=>s.texto),slidesUI:document.querySelectorAll('textarea[data-sl][data-f="texto"]').length})));
await p.evaluate(async()=>{location.hash='#montagem';await render()});await p.waitForTimeout(2500);
console.log('montagem passos:',await p.evaluate(()=>[...document.querySelectorAll('.passos button')].map(b=>b.textContent).join(' | ')));
console.log(e);await b.close()})()
