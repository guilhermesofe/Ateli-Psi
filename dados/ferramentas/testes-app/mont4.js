const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push('PAGE '+x.message+' @ '+(x.stack||'').split('\n').slice(1,4).join(' < ')));
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(8000);
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.legenda='A raiva engolida.';n.texto=n.legenda;n.temas=['raiva','sombra'];
 n.slides=[0,1,2].map(i=>({...JSON.parse(JSON.stringify(n.slides[0])),texto:['A raiva engolida não desaparece.','Vai morar no corpo.','O que você não diz, o corpo diz.'][i]}));
 const bl=await (await fetch('obras-hd/Q107436680.jpg')).blob();await setImg(`img:${n.id}:0`,bl);await setImg(`img:${n.id}:obra`,bl);n.obras=[0];n.obraFixa='c0';save();mSlot=0;location.hash='#montagem';await render();});
await p.waitForTimeout(3000);
const hash=()=>p.evaluate(()=>{const c=document.getElementById('cv');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0;for(let i=0;i<d.length;i+=97)h=(h*31+d[i])|0;return h});
await p.click('[data-casa][data-v="faixa"]');await p.waitForTimeout(2000);
console.log('casa',await p.evaluate(()=>[P().slides[0].casa,casaModelo(P(),0),!!document.querySelector('[data-act=lay]')]));
const h0=await hash();await p.fill('#mtxt','Texto totalmente diferente para testar');await p.waitForTimeout(2500);const h1=await hash();
console.log('texto muda lâmina (faixa):',h0!==h1,await p.evaluate(()=>P().slides[0].texto));
await p.screenshot({path:'mont-faixa.png'});
await p.click('[data-act=slot][data-k="1"]');await p.waitForTimeout(1500);const h2=await hash();await p.fill('#mtxt','Mais um texto novo');await p.waitForTimeout(2500);console.log('texto muda lâmina 2 (panorama):',h2!==(await hash()));
console.log('controles texto visíveis',await p.evaluate(()=>[...document.querySelectorAll('.mont label')].map(l=>l.textContent.trim()).filter(Boolean)));
console.log(e);await b.close()})()
