const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:1200}});const e=[];p.on('pageerror',x=>e.push(x.message));
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.legenda='Olhar a própria raiva é devolvê-la ao lugar dela.';n.texto=n.legenda;n.legendaManual=true;n.formato='unico';n.slides=[n.slides[0]];n.slides[0].texto='Frase da imagem';n.passo='arte';location.hash='#atelie';await render();});
await p.waitForTimeout(3000);
console.log(await p.evaluate(()=>({box:!!document.querySelector('.fmtunico textarea[data-sl="0"]'),val:document.querySelector('.fmtunico textarea')?.value,bot:!!document.querySelector('.fmtunico [data-lamsug="0"]')})));
await p.fill('.fmtunico textarea','Novo texto');await p.waitForTimeout(400);console.log('salvou:',await p.evaluate(()=>P().slides[0].texto));
await p.click('.fmtunico [data-lamsug="0"]');await p.waitForTimeout(3000);console.log('modal:',await p.evaluate(()=>document.querySelector('.lmtopo b')?.textContent+' | '+document.querySelectorAll('.lmcard').length));
await p.keyboard.press('Escape');await p.evaluate(()=>window.scrollTo(0,9999));await p.screenshot({path:'fmt-unico2.png',fullPage:true});
console.log(e);await b.close()})()
