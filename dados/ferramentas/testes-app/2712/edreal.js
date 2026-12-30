/* Edição de imagens como a pessoa usa: mouse de verdade, desfazer rápido, recorte inteligente, texto novo.
   node edreal.js 1|2|3 roda uma parte; sem número, as três */
const B=require('./base'),fs=require('fs');const go=async(nome,passos)=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:820}}),p=await B.pag(c,url,er);p.removeAllListeners('dialog');p.on('dialog',d=>{er.push('DIALOG '+d.message().slice(0,80));d.accept().catch(()=>{})});
p.on('console',m=>{if(/error|warning/.test(m.type())&&!/ERR_FAILED|Failed to load/.test(m.text()))er.push(m.type()+' '+m.text().slice(0,200))});
const E=(f,a)=>p.evaluate(f,a),w=t=>p.waitForTimeout(t),foto=async()=>{};
await E(async()=>{ir('atelie');P().passo='escrever';await render()});await w(500);await p.locator('#edLeg').click();await p.keyboard.type('A pérola guarda a luz que a alma não sabe dizer.');await w(1200);
const im='data:image/webp;base64,'+fs.readFileSync(require('path').join(__dirname,'../../../../src/miniaturas/Q185372.webp')).toString('base64');
await E(async im=>{const q=P();await setImg('img:'+q.id+':0',await(await fetch(im)).blob());montar(q);save()},im);
await E(async()=>{ir('montagem');await render()});await w(800);await foto('0');
await p.locator('[data-act=abrirEditor]').first().click();await p.waitForSelector('#editor');await w(1500);
const pt=async(x,y)=>{const r=await E(()=>{const r=document.querySelector('#edCv').getBoundingClientRect();return[r.left,r.top,r.width/ED.doc.W]});return[r[0]+x*r[2],r[1]+y*r[2]]};
const aba=async k=>{await p.locator('.edbarra [data-k='+k+']').click();await w(400)};
const add=()=>E(async im=>{const i=new Image();i.src=im;await i.decode();const c=document.createElement('canvas');c.width=1100;c.height=1300;c.getContext('2d').drawImage(i,0,0,1100,1300);await addImagemSrc(c.toDataURL('image/jpeg',.92),'Moça')},im);
const px=(x,y)=>E(([x,y])=>{const c=document.querySelector('#edCv'),k=c.width/ED.doc.W;return[...c.getContext('2d').getImageData(x*k|0,y*k|0,1,1).data].slice(0,3).join()},[x,y]);
const T=(n,k,x='')=>console.log((k?'ok    ':'FALHA ')+n,k?'':JSON.stringify(x)?.slice(0,400));
try{await passos({p,E,w,foto,pt,aba,add,px,T,im})}catch(e){console.log('QUEBROU',String(e.stack).slice(0,500));await foto('erro')}
console.log(nome,'erros',er,await E(()=>window.__rej||[]));await b.close();s.close()};

const partes=[async({p,E,w,foto,pt,aba,add,px,T})=>{
await foto('1');console.log(await E(()=>JSON.stringify(ED.doc.camadas.map(c=>[c.t,c.nome,c.trav]))));
await add();await w(800);await foto('2');
await aba('ajustar');await w(600);await foto('3');
const a=await px(540,600);await p.locator('[data-ed=filtro]').nth(2).click();await w(700);T('filtro muda a tela',a!==await px(540,600));await foto('4');
for(const k of await E(()=>[...document.querySelectorAll('#edPainel input[type=range]')].map(x=>x.dataset.edv))){const antes=await E(()=>{const c=document.querySelector('#edCv');return c.toDataURL().length+c.toDataURL().slice(5000,5200)});const l=p.locator(`#edPainel input[data-edv="${k}"]`);const v0=await l.inputValue();await l.evaluate((e)=>{e.value=e.value==e.max?e.min:e.max;e.dispatchEvent(new Event('input',{bubbles:true}))});await w(450);const dep=await E(()=>{const c=document.querySelector('#edCv');return c.toDataURL().length+c.toDataURL().slice(5000,5200)});T('controle '+k+' muda a imagem',antes!==dep);await l.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v0);await w(300)}
await w(600);
// cantos e giro com mouse
const cx=()=>E(()=>{const c=ED.doc.camadas[ED.sel],k=caixa(c);return{x:c.x,y:c.y,s:c.s,rot:c.rot,w:k.w,h:k.h}});
await aba('mover');let m=await cx();let [x,y]=await pt(m.x+m.w/2,m.y+m.h/2);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-60,y-80,{steps:6});await p.mouse.up();await w(500);let n=await cx();T('canto reduz',n.s<m.s,[m,n]);
[x,y]=await pt(n.x,n.y);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+70,y+40,{steps:6});await p.mouse.up();await w(500);let o=await cx();T('arrastar move',o.x>n.x,[n,o]);
T('barrinha não cobre a bolinha',await E(()=>{const c=ED.doc.camadas[ED.sel],k=caixa(c),r=document.querySelector('#edCv').getBoundingClientRect(),e=r.width/ED.doc.W,x=r.left+c.x*e,y=r.top+(c.y-k.h/2-34/ED.z)*e,f=document.querySelector('#edFlut').getBoundingClientRect();return!(x>f.left&&x<f.right&&y>f.top&&y<f.bottom)}));T('arrasto acompanha o mouse',Math.abs((o.x-n.x)-70/(await E(()=>document.querySelector('#edCv').getBoundingClientRect().width/ED.doc.W)))<22,[n.x,o.x]);
const g=await E(()=>{const c=ED.doc.camadas[ED.sel],k=caixa(c);return[c.x,c.y-k.h/2-34/ED.z]});[x,y]=await pt(...g);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+80,y+20,{steps:6});await p.mouse.up();await w(500);let r=await cx();T('bolinha gira',Math.abs(r.rot)>5,[o,r]);await foto('5');
// ctrl+z rápido
const h=await E(()=>ED.hist.length);await p.keyboard.press('Control+z');await w(500);T('desfazer giro',(await cx()).rot===o.rot,[await cx(),h]);await p.keyboard.press('Control+z');await w(400);T('desfazer mover',Math.abs((await cx()).x-n.x)<1,await cx());
await p.keyboard.press('Control+y');await w(300);await p.keyboard.press('Control+y');await w(400);T('refazer',(await cx()).rot===r.rot);
// desfazer logo depois de mudar
await aba('ajustar');await p.locator('[data-ed=espelhar]').click();await p.keyboard.press('Control+z');await w(700);T('Ctrl+Z imediato desfaz o espelhar',!(await E(()=>ED.doc.camadas[ED.sel]?.flip)),await cx());T('…e nada mais',(await cx()).rot===r.rot,await cx());
await p.keyboard.press('Control+y');await w(400);T('…e o refazer volta',await E(()=>!!ED.doc.camadas[ED.sel]?.flip));
// setas, delete
await aba('mover');const a1=await cx();await p.keyboard.press('ArrowRight');await w(500);T('seta move 1',(await cx()).x===a1.x+1);
const q=await E(()=>ED.doc.camadas.length);await p.keyboard.press('Delete');await w(500);T('Delete apaga',await E(()=>ED.doc.camadas.length)===q-1);await p.keyboard.press('Control+z');await w(500);T('volta',await E(()=>ED.doc.camadas.length)===q);
},async({p,E,w,pt,aba,add,T})=>{await add();await w(800);await aba('selecao');await p.waitForFunction(()=>document.querySelector('#edAviso').hidden&&ED.selc?.embs,null,{timeout:90000});
const q=await E(()=>{const c=ED.doc.camadas[ED.sel],k=caixa(c);return[c.x-.05*k.w,c.y-.1*k.h]});const[x,y]=await pt(...q);await p.mouse.click(x,y);await p.waitForFunction(()=>ED.selc?.temAlgo,null,{timeout:60000});await w(500);await p.locator('[data-ed=nivel]').nth(2).click();await w(500);
const r=await E(()=>{const{mask:m,w,h}=ED.selc,v=new Uint8Array(w*h);let n=0,a=0;for(let s=0;s<w*h;s++){if(m[s])a++;if(v[s])continue;n++;const f=[s],k=m[s];v[s]=1;while(f.length){const i=f.pop(),x=i%w;for(const j of[x?i-1:-1,x<w-1?i+1:-1,i>=w?i-w:-1,i<w*h-w?i+w:-1])if(j>=0&&!v[j]&&m[j]===k){v[j]=1;f.push(j)}}}return[n,a/w/h]});T('recorte inteligente sem pontinhos',r[0]<8&&r[1]>.2,r);},async({p,E,w,aba,T})=>{await aba('texto');await p.locator('[data-ed=novoTxt]').click();await w(500);await p.locator('[data-ed=modeloTxt][data-m=citacao]').click();await w(500);
T('texto novo não cai sobre outro',await E(()=>{const g=document.createElement('canvas').getContext('2d'),t=ED.doc.camadas.filter(c=>c.t==='txt').map(c=>{const h=medidas(c,g)[1]/2;return[c.y-h,c.y+h]});return t.length===2&&(t[0][1]<=t[1][0]||t[1][1]<=t[0][0])}));
T('véu fica atrás dos outros textos',await E(()=>ED.doc.camadas.filter(c=>c.t==='txt')[0].fundo==='veu'&&ED.doc.camadas[ED.sel].fundo==='veu'));
T('aba Feed fora do painel',await E(()=>{const f=document.querySelector('.pvf-aba').getBoundingClientRect(),q=document.querySelector('#edPainel').getBoundingClientRect();return f.right<=q.left+1}));}];
const so=+process.argv[2];(async()=>{for(const[i,f]of partes.entries())if(!so||so===i+1)await go('parte '+(i+1),f)})();
