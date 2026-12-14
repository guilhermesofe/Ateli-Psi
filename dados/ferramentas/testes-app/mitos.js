// Mitos e Arquétipos: cada mito com trechos mostra livro, Jung primeiro, e obras ligadas que abrem a ficha.
const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const e=[];
const p=await b.newPage({viewport:{width:1280,height:860}});p.on('pageerror',x=>e.push(x.message));
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
await p.evaluate(async()=>{location.hash='#mitos';await render()});await p.waitForTimeout(2000);
const r=await p.evaluate(()=>BANCO.mit.map(m=>({id:m.id,tr:mitTrechos(m).map(t=>t.l),ob:mitObras(m).length})));
const sem=r.filter(x=>!x.tr.length).map(x=>x.id);console.log('mitos:',r.length,'sem trecho:',sem.join(','));
const jung=['oc5','oc6','oc83','oc9','oc12','hom'];let fora=0;for(const x of r){let viuOutro=false;for(const l of x.tr){if(!jung.includes(l))viuOutro=true;else if(viuOutro)fora++}}
console.log('ordem Jung errada:',fora,'| com obras:',r.filter(x=>x.ob).length,'| obras por mito:',r.map(x=>x.id+':'+x.ob).join(' '));
await p.evaluate(()=>{const s=[...document.querySelectorAll('.mito')].find(x=>x.textContent.includes('Graal')||x.textContent.includes('Parsifal'));s.querySelectorAll('details').forEach(d=>d.open=true);s.scrollIntoView()});await p.waitForTimeout(1500);
await p.screenshot({path:'mitos-graal.png'});
const ok=await p.evaluate(()=>{const f=document.querySelector('.mito details[open] .mitobras figure');if(!f)return 'sem figura';f.click();return 'clicou'});await p.waitForTimeout(2000);
const ficha=await p.evaluate(()=>!!document.querySelector('#ficha')&&getComputedStyle(document.querySelector('#ficha')).display!=='none');console.log('clique na obra:',ok,'ficha abriu:',ficha);
await p.screenshot({path:'mitos-ficha.png'});
console.log('erros:',e.slice(0,4));await b.close();process.exit(e.length||fora||!ficha||sem.length>1?1:0)})()
