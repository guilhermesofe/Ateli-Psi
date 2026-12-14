const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await srv(p);const ph=fs.readFileSync('ph.webp');
await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:ph}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
await p.evaluate(()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.serie=S.perfil.series[1];
 n.legenda='A raiva engolida não desaparece: muda de endereço. Vai para o corpo, para o sono, para a irritação com quem não tem culpa.\n\nJung lembra que o que não é trazido à consciência volta como destino.';n.texto=n.legenda;n.legendaManual=true;n.notas='nota antiga';n.passo='escrever';location.hash='#atelie';render()});
await p.waitForTimeout(5000);
const st=()=>p.evaluate(()=>{const v=document.querySelector('#view'),tr=v.querySelector('.edunico');const vis=[...v.querySelectorAll('.edunico .edcard')].filter(c=>c.offsetParent);
 return {trilhos:[...v.querySelectorAll('.edtrilho .edtt b')].map(x=>x.textContent),fil:[...v.querySelectorAll('[data-sugfil]')].map(x=>x.textContent+(x.classList.contains('on')?'*':'')),
 vis:vis.length,tipos:vis.map(c=>c.dataset.sugtipo[0]).join(''),rola:tr?.querySelector('[data-edrola]')?.hidden?'(oculto)':tr?.querySelector('[data-edrola]')?.textContent,
 acordes:/Acordes cromáticos/.test(v.innerHTML),notas:!!v.querySelector('#notas'),leu:v.querySelector('.curleu')?.textContent,leuDentro:!!v.querySelector('.curbox .curleu'),edbanco:!!v.querySelector('#edTrilhos .edbanco'),cur:v.querySelectorAll('.curbox').length}});
console.log('inicial',JSON.stringify(await st()));
await p.click('[data-sugfil="trechos"]');await p.waitForTimeout(200);console.log('trechos',JSON.stringify(await st()));
await p.click('.edunico [data-edrola]');await p.waitForTimeout(200);console.log('ver todos',JSON.stringify(await st()));
await p.click('.edunico [data-edrola]');await p.waitForTimeout(200);console.log('ver menos',JSON.stringify(await st()));
if(await p.$('[data-sugfil="leg"]')){await p.click('[data-sugfil="leg"]');await p.waitForTimeout(200);console.log('leg',JSON.stringify(await st()));}else console.log('leg: sem itens com fonte nesse grupo (filtro oculto, esperado)');await p.click('[data-sugfil="todas"], [data-sugfil=""]').catch(()=>{});
// inserir na legenda
const antes=await p.evaluate(()=>P().legenda.length);
const txt=await p.evaluate(()=>{const c=[...document.querySelectorAll('.edunico .edcard')].find(c=>c.offsetParent);return c.querySelector('p').textContent});
await p.evaluate(()=>{const c=[...document.querySelectorAll('.edunico .edcard')].find(c=>c.offsetParent);c.querySelector('[data-dest="leg"]').click()});await p.waitForTimeout(600);
console.log('legenda cresceu',antes,'->',await p.evaluate(()=>P().legenda.length),'contém',await p.evaluate(t=>P().legenda.includes(t.slice(0,40)),txt));
await p.waitForTimeout(1500);
await p.click('[data-sugfil="frases"]');await p.waitForTimeout(200);console.log('frases',JSON.stringify(await st()));
// (o menu "Lâmina ▾" saiu das sugestões no patch 0036)
await p.waitForTimeout(1500);console.log('depois do re-render',JSON.stringify(await st()));
await p.setViewportSize({width:1400,height:2400});await p.screenshot({path:'uni-escrever.png'});
await p.evaluate(()=>{location.hash='#montagem';render()});await p.waitForTimeout(2500);
console.log('montagem cores',await p.evaluate(()=>!!document.querySelector('.faixa-acordes')));
await p.evaluate(()=>{P().passo='arte';location.hash='#atelie';render()});await p.waitForTimeout(2500);
console.log('arte ok',await p.evaluate(()=>[...document.querySelectorAll('#view h2')].map(x=>x.textContent).join('|')));
console.log('notas preservadas',await p.evaluate(()=>P().notas));
console.log(e);await b.close()})()
