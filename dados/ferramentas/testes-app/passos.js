const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
await srv(p);await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
await p.evaluate(async()=>{const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.formato='unico';n.slides=[n.slides[0]];n.slides[0].texto='A raiva engolida não desaparece: muda de endereço.';n.slides[0].rotulo='Sombra';n.slides[0].autor='C. G. Jung';
 const bl=await (await fetch('obras-hd/Q107436680.jpg')).blob();await setImg(`img:${n.id}:0`,bl);await setImg(`img:${n.id}:obra`,bl);n.obras=[0];save();mSlot=0;location.hash='#montagem';render();});
await p.waitForTimeout(2000);
const mods=['','faixa','titulo','manchete','cena','plaqueta','lista','margem','horizontal','fita','arco','circulo','mosaico','diptico','dupla','mandala','cor','citacao','cartao','datilo'];
const out=[];const linhas=[];
for(const m of mods){
 await p.evaluate(async m=>{const n=P();n.slides[0].casa=m;n.casa=m;n.editadas=[];await kvSet(`arte:${n.id}:0`,undefined);if(ED){fecharEditor?.();}document.getElementById('editor')?.remove();ED=null;await abrirEditor(n,0);},m);
 await p.waitForTimeout(1200);
 const thumbs=[];const snap=async()=>{thumbs.push(await p.evaluate(async()=>{const c=document.createElement('canvas');await renderDoc(c,.2);return c.toDataURL('image/jpeg',.8)}))};
 await snap();const passos=await p.evaluate(()=>(ED.doc.passos||[]).map(x=>nomePasso(x.c)));const base=await p.evaluate(()=>ED.doc.passoBase||ED.doc.camadas.map(c=>c.nome));
 if(m==='cartao')await p.screenshot({path:'passo-cartao-0.png'});
 for(let i=0;i<passos.length;i++){await p.click(`#edPainel [data-passo="${i}"]`);await p.waitForTimeout(250);await p.evaluate(()=>{ED.sel=-1;painelEd();});await snap();}
 if(m==='cartao')await p.screenshot({path:'passo-cartao-fim.png'});
 out.push((CASA=>m)()+' | base: '+base.join(' + ')+' | passos: '+passos.join(' → '));linhas.push({m,thumbs});}
fs.writeFileSync('passos.json',JSON.stringify(linhas));console.log(out.join('\n'));console.log(e.slice(0,3));await b.close()})()
