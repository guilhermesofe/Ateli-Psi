/* Salvamento da edição de imagens: o que se conclui em cada aba do editor volta igual depois de fechar o programa.
   node salved.js 1|2|3|4|5 roda uma parte; sem número, todas */
const B=require('./base'),fs=require('fs'),path=require('path');
const im='data:image/webp;base64,'+fs.readFileSync(path.join(__dirname,'../../../../src/miniaturas/Q185372.webp')).toString('base64');
const go=async(nome,f)=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:820}});
const abre=async()=>{const p=await B.pag(c,url,er);p.removeAllListeners('dialog');p.on('dialog',d=>d.accept().catch(()=>{}));return p};let p=await abre();
const X={c,abre,get p(){return p},set p(v){p=v},E:(g,a)=>p.evaluate(g,a),w:t=>p.waitForTimeout(t),T:(n,k,x='')=>console.log((k?'ok    ':'FALHA ')+n,k?'':JSON.stringify(x)?.slice(0,500)),
novo:async(n=1)=>{await X.E(async()=>{ir('atelie');P().passo='escrever';await render()});await X.w(400);await p.locator('#edLeg').click();await p.keyboard.type('A pérola guarda a luz que a alma não sabe dizer.');await X.w(900);
await X.E(async([im,n])=>{const q=P(),i=new Image();i.src=im;await i.decode();const c=document.createElement('canvas');c.width=1100;c.height=1300;c.getContext('2d').drawImage(i,0,0,1100,1300);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));montar(q);while(q.slides.length<n)q.slides.push({...JSON.parse(JSON.stringify(q.slides[0])),texto:'Lâmina '+(q.slides.length+1)});for(let k=0;k<n;k++)await setImg('img:'+q.id+':'+k,bl);save();ir('montagem');await render()},[im,n]);await X.w(700)},
edita:async(slot=0)=>{await X.E(async s=>{mSlot=s;ir('montagem');await render();await abrirEditor(P(),s)},slot);await p.waitForSelector('#editor');await X.w(900)},
aba:async k=>{await p.locator('.edbarra [data-k='+k+']').click();await X.w(300)},
conclui:async()=>{await p.locator('[data-ed=concluir]').click();await p.waitForSelector('#editor',{state:'detached'});await X.w(500)},
/* fechar e abrir o programa */
reabre:async(id)=>{await p.close();p=await abre();await X.w(1200);if(id)await X.E(async id=>{abrirPost?.(id)??0},id).catch(()=>{});},
/* arte gravada: resumo das camadas e da imagem */
arte:(id,slot=0)=>X.E(async([id,s])=>{const d=await kvGet(`arte:${id}:${s}`),u=await kvGet(`img:${id}:${s}:arte`);let h=0;for(const ch of String(u))h=(h*31+ch.charCodeAt(0))|0;const p=S.posts.find(x=>x.id===id);return{ed:(p?.editadas||[]).includes(String(s)),img:u?u.length+':'+h:null,cam:d?.camadas.map(c=>[c.nome,c.t,c.texto,c.cor,c.fonte,c.tam,c.forma,Math.round(c.x),Math.round(c.y),+(c.s||1).toFixed(3),c.rot,!!c.flip,c.vis,!!c.trav,JSON.stringify(c.aj),c.blend||'',String(c.src||'').length].join('|'))}},[id,slot])};
try{await f(X)}catch(e){console.log('FALHA quebrou',String(e.stack).slice(0,600))}console.log(nome,'erros',er);await b.close();s.close()};
const igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const VISTAS=['inicio','atelie','feed','agenda','acervo','artistas','simbolos','jung','perfil','montagem'];
const partes=[
/* 1. cada aba do editor */
async X=>{const{E,w,T,aba}=X;await X.novo();const id=await E(()=>P().id);
const sel=()=>E(()=>{ED.sel=ED.doc.camadas.findIndex(c=>c.nome==='Moça');painelEd();desenhaEd()});
const faz={Imagem:async()=>{await E(async im=>{const i=new Image();i.src=im;await i.decode();const c=document.createElement('canvas');c.width=1100;c.height=1300;c.getContext('2d').drawImage(i,0,0,1100,1300);await addImagemSrc(c.toDataURL('image/jpeg',.9),'Moça')},im);await w(400);await aba('imagem');await X.p.locator('[data-ed=addForma][data-v=circulo]').click()},
Mover:async()=>{await sel();await aba('mover');await X.p.keyboard.press('Shift+ArrowRight')},
Ajustar:async()=>{await sel();await aba('ajustar');await X.p.locator('[data-ed=filtro]').nth(2).click()},
Texto:async()=>{await aba('texto');await X.p.locator('[data-ed=novoTxt]').click();await w(200);await X.p.locator('#edTxt').fill('Frase guardada')},
Recortar:async()=>{await sel();await aba('selecao');await X.p.locator('[data-ed=ferr][data-k=varinha]').click();await w(300);const q=await E(()=>{const c=ED.doc.camadas[ED.sel],k=caixa(c),r=document.querySelector('#edCv').getBoundingClientRect(),e=r.width/ED.doc.W;return[r.left+(c.x-.4*k.w)*e,r.top+(c.y-.4*k.h)*e]});await X.p.mouse.click(...q);await w(700);await X.p.locator('[data-ed=usaSel][data-v=apagar]').click();await w(600)},
Camadas:async()=>{await aba('camadas');await X.p.locator('[data-ed=visCam]').first().click()}};
let ant=null;for(const[n,g]of Object.entries(faz)){await X.edita();await g();await X.conclui();/* conclui logo depois da mudança, sem esperar */
const a=await X.arte(id);T(n+': gravou',a.ed&&a.img&&!igual(a,ant),a);await X.reabre();const b=await X.arte(id);T(n+': volta igual ao reabrir o programa',igual(a,b),[a,b]);await E(id=>{S.atual=id},id);
const ve=await E(async id=>{const p=S.posts.find(x=>x.id===id);const c=document.createElement('canvas');await desenhar(c,p,0,1);const i=await getImg(`img:${id}:0:arte`),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL()===d.toDataURL()},id);T(n+': a lâmina mostra a arte salva',ve);ant=b}
await E(id=>{const q=S.posts.find(x=>x.id===id);return q},id);for(const v of VISTAS){await E(async v=>{ir(v);await render()},v);await w(350)}T('passar por todas as telas não mexe na arte',igual(await X.arte(id),ant),[ant,await X.arte(id)]);
await E(async()=>{ir('montagem');await render();await abrirEditor(P(),0)});await w(1200);const d=await E(()=>ED.doc.camadas.map(c=>c.nome+(c.vis?'':'-oculta')));T('reabrir o editor traz as camadas',d.some(x=>x.startsWith('Moça'))&&d.some(x=>x.startsWith('Círculo'))&&d.some(x=>x.startsWith('Texto')),d)},
/* 2. lâminas, Story e Reels; texto do modelo editado; mudar a legenda depois */
async X=>{const{E,w,T,aba}=X;await X.novo(3);const id=await E(()=>P().id);const f={};
for(const s of [0,1,2,'story','reels']){await X.edita(s);await aba('texto');await X.p.locator('[data-ed=novoTxt]').click();await w(200);await X.p.locator('#edTxt').fill('Marca '+s);await X.conclui();f[s]=await X.arte(id,s)}
await X.reabre();for(const s in f){const a=await X.arte(id,s);T('slot '+s+' guarda a sua arte',igual(a,f[s])&&a.cam.some(x=>x.includes('Marca '+s)),a)}
await E(id=>{S.atual=id},id);await X.edita(0);await aba('texto');await X.p.locator('[data-ed=novoTxt]').click();await w(200);await X.p.locator('#edTxt').fill('Troca rápida');await X.p.locator('[data-edlam="1"]').click();await w(2500);T('trocar de lâmina no topo salva a anterior',(await X.arte(id,0)).cam.some(x=>x.includes('Troca rápida')));
await E(()=>{const b=document.querySelector('[data-ed=cancelar]');b?.click()});await w(600);
/* texto do modelo: acrescentar, mudar cor/letra/tamanho/conteúdo, concluir, reabrir */
await X.edita(1);await aba('mover');const at=X.p.locator('[data-passo=todos]');if(await at.count())await at.first().click();await w(500);
await E(()=>{ED.sel=ED.doc.camadas.findIndex(c=>c.t==='txt'&&c.base);painelEd()});await aba('texto');await X.p.locator('#edTxt').fill('Texto do modelo mudado');await X.p.locator('[data-ed=corTxt]').nth(4).click();await X.p.locator('[data-ed=fonte]').nth(2).click();await w(200);const q=()=>E(()=>{const c=ED.doc.camadas.find(c=>c.t==='txt'&&c.base);return c&&[c.texto,c.cor,c.fonte]});const m=await q();await X.conclui();await X.edita(1);T('texto do modelo editado volta ao reabrir o editor',igual(await q(),m),[m,await q()]);
await X.p.locator('[data-ed=cancelar]').click();await w(500);await E(()=>{P().slides[1].layout={...P().slides[1].layout,pos:'topo'};save()});await w(400);await X.edita(1);const z=await q();T('…e a cor e a letra continuam depois de mudar o modelo da lâmina',z&&z[1]===m[1]&&z[2]===m[2],[m,z]);T('…e as camadas acrescentadas também',await E(()=>ED.doc.camadas.some(c=>c.texto==='Marca 1')))},
/* 3. fechar no meio; disco falhando */
async X=>{const{E,w,T,aba}=X;await X.novo();const id=await E(()=>P().id);
await X.edita();await aba('texto');await X.p.locator('[data-ed=novoTxt]').click();await w(200);await X.p.locator('#edTxt').fill('Primeira');await X.conclui();const a=await X.arte(id);
await X.edita();await aba('texto');await X.p.locator('[data-ed=novoTxt]').click();await w(200);await X.p.locator('#edTxt').fill('Não concluída');await w(1900);await X.reabre();T('fechar no meio não estraga a arte salva',igual(await X.arte(id),a));await E(id=>{S.atual=id},id);await X.edita();T('fechar no meio: a edição volta',await E(()=>ED.doc.camadas.some(c=>c.texto==='Não concluída')));
await X.p.locator('[data-ed=cancelar]').click();await w(700);await X.edita();T('cancelar volta à arte salva',await E(()=>!ED.doc.camadas.some(c=>c.texto==='Não concluída')&&ED.doc.camadas.some(c=>c.texto==='Primeira')));
/* disco falhando na hora de concluir */
await aba('texto');await X.p.locator('[data-ed=novoTxt]').click();await w(200);await X.p.locator('#edTxt').fill('Com disco cheio');await w(300);
await E(()=>{window._pr=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(v,k){if(/^(arte|img):/.test(k))throw new DOMException('cheio','QuotaExceededError');return _pr.call(this,v,k)}});
await X.p.locator('[data-ed=concluir]').click();await w(1500);const st=await E(()=>({editor:!!document.querySelector('#editor'),aviso:[...document.querySelectorAll('.toast,#toast')].map(x=>x.textContent).join('|')}));T('disco falhou: não diz que salvou e mantém o editor aberto',st.editor&&!/Arte salva/.test(st.aviso),st);
await E(()=>{IDBObjectStore.prototype.put=_pr});if(st.editor){await X.conclui();T('disco voltou: conclui e grava',(await X.arte(id)).cam.some(x=>x.includes('Com disco cheio')))}},
/* 4. outras telas e duas janelas */
async X=>{const{E,w,T}=X;await X.novo();const id=await E(()=>P().id);
await E(async()=>{ir('perfil');await render()});await w(500);const cp=await E(()=>{const i=[...document.querySelectorAll('#view input[type=text],#view input:not([type]),#view textarea')].find(x=>x.offsetParent&&Object.keys(x.dataset).length);if(!i)return null;i.focus();i.value='Valor de teste';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));document.documentElement.dispatchEvent(new MouseEvent('mouseleave'));return JSON.stringify(i.dataset)});for(let i=0;i<10&&!await E(async()=>String(await kvGet('state')).includes('Valor de teste'));i++)await w(50);await X.reabre();T('Perfil: campo '+cp+' guardado',!cp||await E(()=>JSON.stringify(S.perfil).includes('Valor de teste')));
await E(id=>{S.atual=id;const p=P();p.legenda='Legenda da janela 1';save()},id);await w(700);
const p1=X.p,p2=await X.abre();await p2.waitForSelector('#telaAviso',{timeout:20000}).catch(()=>{});
T('segunda janela avisa e não deixa mexer',await p2.evaluate(()=>!!document.querySelector('#telaAviso')));T('primeira janela segue normal',await p1.evaluate(()=>!document.querySelector('#telaAviso')));
await p1.evaluate(()=>{P().legenda='Mudada na janela 1';save()});await w(800);await p2.evaluate(()=>{S.perfil.teste2='velho';save();return salvaJa()});await p2.waitForTimeout(700);
await p1.close();await p2.waitForFunction(()=>!document.querySelector('#telaAviso')&&typeof estadoLido!=='undefined'&&estadoLido&&S?.posts?.length&&document.querySelector('#view')?.children.length,null,{timeout:30000}).catch(()=>{});X.p=p2;T('fechou a primeira: a segunda abre atualizada',await E(id=>!document.querySelector('#telaAviso')&&S.posts.find(p=>p.id===id)?.legenda==='Mudada na janela 1'&&!S.perfil.teste2,id),await E(id=>[!!document.querySelector('#telaAviso'),S.posts.find(p=>p.id===id)?.legenda,S.perfil.teste2,S.posts.length,S.atual===id],id));
await E(()=>{P().legenda='Agora na segunda';save()});for(let i=0;i<60&&!await E(async()=>String(await kvGet('state')).includes('Agora na segunda'));i++)await w(50);await X.reabre();T('…e grava',await E(id=>S.posts.find(p=>p.id===id)?.legenda==='Agora na segunda',id))},
/* 5. fechar ou minimizar enquanto o programa abre; leitura falhando */
async X=>{const{E,T}=X;await X.novo();const id=await E(()=>P().id);await E(()=>salvaJa());const url=X.p.url();
for(const[n,ev]of[['fechar','pagehide'],['minimizar','visibilitychange']]){await X.p.close();const p=await X.c.newPage();
/* o evento sai antes de o estado ser lido: a leitura é segurada por 1,5 s */
await p.addInitScript(ev=>{const g=IDBObjectStore.prototype.get;let s=0;const oc=Object.getOwnPropertyDescriptor(IDBRequest.prototype,'onsuccess');IDBObjectStore.prototype.get=function(k){const q=g.call(this,k);if(k==='state'&&!s++)Object.defineProperty(q,'onsuccess',{set(f){oc.set.call(q,e=>{const v=q.result;setTimeout(()=>f.call(q,e),1500)})}});return q};
addEventListener('DOMContentLoaded',()=>setTimeout(()=>{if(ev==='visibilitychange')Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});(ev==='pagehide'?window:document).dispatchEvent(new Event(ev,{bubbles:true}))},300))},ev);
await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(900);await p.close();X.p=await X.abre();T(n+' enquanto abre não apaga os posts',await X.p.evaluate(id=>S.posts.some(p=>p.id===id),id))}
await X.p.close();const p=await X.c.newPage();await p.addInitScript(()=>{const g=IDBObjectStore.prototype.get;IDBObjectStore.prototype.get=function(k){if(k==='state')throw new Error('falhou');return g.call(this,k)}});await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);T('leitura falhou: avisa e não começa do zero',await p.evaluate(()=>!!document.querySelector('#telaAviso')));await p.close();X.p=await X.abre();T('…e os posts continuam lá',await X.p.evaluate(id=>S.posts.some(p=>p.id===id),id))}];
const so=+process.argv[2];(async()=>{for(const[i,f]of partes.entries())if(!so||so===i+1)await go('parte '+(i+1),f)})();
