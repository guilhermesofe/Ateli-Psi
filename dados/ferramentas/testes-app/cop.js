const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(8000);
const conta=()=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/copiar/i.test(b.textContent)).map(b=>b.textContent.trim().slice(0,40)));
await p.evaluate(async()=>{const n=novoPost('A raiva engolida não desaparece: muda de endereço. Vai morar no corpo.');S.posts.unshift(n);S.atual=n.id;save();});
for(const [nome,fn] of [['legenda',()=>{P().passo='escrever';location.hash='#atelie'}],['arte',()=>{P().passo='arte';location.hash='#atelie'}],['arte-gemini',()=>{P().passo='arte';P().caminho='gemini';location.hash='#atelie'}],['montagem-gemini',()=>{location.hash='#montagem'}],['publicar',()=>{P().caminho='acervo';P().passo='publicar';location.hash='#atelie'}],['jung',()=>{location.hash='#jung'}],['biblioteca',()=>{location.hash='#biblioteca'}],['acervo',()=>{location.hash='#acervo'}]]){
 await p.evaluate(async f=>{eval('('+f+')')();await render()},fn.toString());await p.waitForTimeout(2000);console.log(nome,JSON.stringify(await conta()));}
console.log(e);await b.close()})()
