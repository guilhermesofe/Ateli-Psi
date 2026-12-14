const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('dialog',d=>d.accept());
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.legenda='MINHA LEGENDA: a raiva engolida não desaparece.';n.texto=n.legenda;n.legendaManual=true;n.formato='carrossel';n.carModo='detalhes';n.obraFixa='c126';n.obras=[126];
 n.slides[0].texto='L1';for(const t of ['L2','L3']){const s=JSON.parse(JSON.stringify(n.slides[0]));s.texto=t;n.slides.push(s);} n.passo='arte';location.hash='#atelie';await render();});
await p.waitForTimeout(4000);
console.log('+Referência:',await p.evaluate(()=>[...document.querySelectorAll('#view button')].filter(b=>/Referência/.test(b.textContent)).length));
const op=await p.evaluate(()=>{const s=document.querySelector('select[data-lamobra="1"]');return {grupos:[...s.querySelectorAll('optgroup')].map(g=>g.label+':'+g.children.length),prim:s.querySelector('optgroup option')?.value,dica:!!s.closest('.fonte-lam').querySelector('p.peq.mut')&&/adicione/.test(s.closest('.fonte-lam').textContent)}});
console.log('select:',JSON.stringify(op));
await p.selectOption('select[data-lamobra="1"]',op.prim);await p.waitForTimeout(2000);
console.log('depois:',await p.evaluate(()=>({obraI:P().slides[1].obraI,obras:P().obras,amp:P().ampRefs,leg:P().legenda.slice(0,30),sel:document.querySelector('select[data-lamobra="1"]').value})));
// addRef direto e troca de série não apagam a legenda
await p.evaluate(()=>{addRef(P(),'c5');});console.log('addRef legenda:',await p.evaluate(()=>P().legenda.slice(0,30)));
// citação da Biblioteca entra no fim
await p.evaluate(()=>{const p=P();p.citacao={texto:'Ninguém se ilumina imaginando figuras de luz.',ref:'C. G. Jung, OC 13'};p.legenda=gerarLegenda(p);});
console.log('citação:',JSON.stringify(await p.evaluate(()=>P().legenda)));
// Refazer explícito ainda refaz
await p.evaluate(()=>{P().passo='publicar';render()});await p.waitForTimeout(1500);await p.click('[data-act="refLeg"]').catch(()=>console.log('sem refLeg'));await p.waitForTimeout(800);
console.log('refazer:',await p.evaluate(()=>({man:!!P().legendaManual,leg:P().legenda.slice(0,40)})));
console.log(e);await b.close()})()
