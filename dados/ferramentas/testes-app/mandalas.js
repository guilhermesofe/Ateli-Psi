// Filtro Mandalas: só mandalas, sem repetidas; obras tiradas do filtro continuam no acervo no grupo certo, sem mudar posição.
const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const e=[];
const p=await b.newPage({viewport:{width:1280,height:860}});p.on('pageerror',x=>e.push(x.message));await srv(p);
await p.route('http://app.local/miniaturas/*.webp',r=>r.continue());
await p.goto('http://app.local/index.html');await p.waitForTimeout(8000);
const r=await p.evaluate(()=>{const m=AMP.filter(o=>o.col==='mandala'&&ampVisivel(o));const g={};AMP.forEach(o=>{if(o.grupo)g[o.grupo]=(g[o.grupo]||0)+1});
 return {n:m.length,semMand:m.filter(o=>!/mandala|mandara|yantra/i.test(o.t+' '+(o.desc||''))).map(o=>o.t),grupos:g,total:AMP.length,i6073:AMP[6073]?.q}});
console.log(JSON.stringify(r));
await p.evaluate(async()=>{location.hash='#acervo';await render();document.querySelector('[data-act=fxMand]')?.click()});await p.waitForTimeout(3000);
const btn=await p.evaluate(()=>document.querySelector('[data-act=fxMand]')?.textContent);console.log('botão:',btn);
await p.screenshot({path:'mandalas.png'});console.log('erros:',e.slice(0,3));await b.close();process.exit(e.length?1:0)})()
