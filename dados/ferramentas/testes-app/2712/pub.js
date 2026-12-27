const B=require('./base');const D=require('os').tmpdir()+'/';(async()=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:820}});const p=await B.pag(c,url,er);
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const perto=c=>{const a=rgb(c);let m=1e9,k=-1;cores.forEach((q,i)=>{const d=rgb(q).reduce((s,x,j)=>s+Math.abs(x-a[j]),0);if(d<m){m=d;k=i}});return m<60?k:-1};const cores=['#c0392b','#2980b9','#27ae60','#f39c12','#8e44ad','#16a085','#7f8c8d'];
const fs=[];for(let i=0;i<7;i++){const d=await p.evaluate(([c,n])=>{const k=document.createElement('canvas');k.width=400;k.height=500;const x=k.getContext('2d');x.fillStyle=c;x.fillRect(0,0,400,500);x.fillStyle='#fff';x.font='bold 220px serif';x.fillText(n,130,330);return k.toDataURL('image/png')},[cores[i],'ABCDEFG'[i]]);fs.push({name:(i+1)+'.png',mimeType:'image/png',buffer:Buffer.from(d.split(',')[1],'base64')})}
await p.evaluate(()=>{if(!document.querySelector('#arqPub'))ir('feed')});await p.waitForTimeout(500);await p.locator('#arqPub').setInputFiles(fs);await p.waitForTimeout(400);
const nomes=()=>p.evaluate(()=>impGr.map(g=>g.ims.map(x=>'ABCDEFG'[parseInt(x.f.name)-1]).join('')).join(' | '));const k=async(sel,n=0)=>{await p.locator('#ficha '+sel).nth(n).click();await p.waitForTimeout(120)};
const ok=async(o,q)=>{const v=await nomes();console.log(v===q?'ok  ':'ERRO',o,'→',v)};
await ok('abre num carrossel','ABCDEFG');await p.screenshot({path:D+'pub1.png'});
await k('[data-act=impSepara]');await ok('separa','A | B | C | D | E | F | G');
await k('[data-act=impUne][data-g="1"]');await ok('junta B ao A','AB | C | D | E | F | G');
await k('[data-act=impUne][data-g="1"]');await k('[data-act=impUne][data-g="2"]');await ok('mais dois grupos','ABC | DE | F | G'.replace('ABC | DE','ABC | DE'));
await p.locator('#impLeg0').fill('legenda um');await p.locator('#impLeg1').fill('legenda dois');await p.locator('#impLeg2').fill('legenda F');await p.locator('#impLeg3').fill('legenda G');
await p.locator('[data-impvai][data-g="1"]').first().selectOption('novo');await p.waitForTimeout(120);console.log('   passa a 1ª para novo:',await nomes());
await p.locator('#ficha [data-act=impUne][data-g="2"]').click();await p.waitForTimeout(120);console.log('   junta de volta:',await nomes());
await p.evaluate(()=>0);await k('[data-act=impMarca]:has-text("Ordenar clicando")',0);await k('[data-act=impClica][data-i="2"]');await p.screenshot({path:D+'pub2.png'});await k('[data-act=impClica][data-i="0"]');await k('[data-act=impClica][data-i="1"]');console.log('   clicando C,A,B no post 1:',await nomes());
await p.locator('[data-impost="0"]').selectOption('2');await p.waitForTimeout(120);console.log('   post 1 vira 3º:',await nomes());
await k('[data-act=impInverte]');console.log('   inverte:',await nomes());
await p.locator('#ficha [data-act=impMarca][data-g="-1"]').click();await p.waitForTimeout(100);const n=await p.evaluate(()=>impGr.length);await k(`[data-act=impClica][data-g="${n-1}"]`);await k('[data-act=impPronto]');console.log('   só o último marcado, Pronto:',await nomes());
await p.screenshot({path:D+'pub3.png'});const esp=await p.evaluate(()=>{impGuarda();return impGr.map(g=>[g.ims.map(x=>x.f.name).join(),g.leg])});
await k('[data-act=impOk]');await p.waitForTimeout(1200);
const res=(await p.evaluate(async()=>{const r=[];for(const q of S.posts.filter(x=>x.status==='publicado'&&x.slides[0]?.tipo==='Publicado').sort((a,b)=>a.criado-b.criado)){const cs=[];for(let i=0;i<q.slides.length;i++){const v=await kvGet(`img:${q.id}:${i}`);const bl=v instanceof Blob?v:typeof v==='string'?await(await fetch(v)).blob():new Blob([v]);const im=await createImageBitmap(bl);const k=document.createElement('canvas');k.width=k.height=1;k.getContext('2d').drawImage(im,0,0,1,1,0,0,1,1);const d=k.getContext('2d').getImageData(0,0,1,1).data;cs.push('#'+[d[0],d[1],d[2]].map(x=>x.toString(16).padStart(2,'0')).join(''))}r.push([cs,q.legenda,q.formato,q.carModo])}return r})).filter(r=>!r[1].startsWith('Os segredos'));
console.log('esperado',JSON.stringify(esp));console.log('gravado ',JSON.stringify(res.map(r=>[r[0].map(c=>(perto(c)+1)+'.png').join(),r[1],r[2],r[3]])));
console.log(JSON.stringify(res.map(r=>[r[0].map(c=>(perto(c)+1)+'.png').join(),r[1]]))===JSON.stringify(esp)?'ok   gravado igual à tela':'ERRO diferente');
await p.evaluate(()=>ir('feed'));await p.waitForTimeout(1000);await p.screenshot({path:D+'pub4.png'});console.log(er);await b.close();s.close()})()
