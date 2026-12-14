const {chromium}=require('playwright');const srv=require('./srv');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const e=[];p.on('pageerror',x=>e.push('PAGE '+x.message+' @'+(x.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_FAILED|net::/.test(m.text()))e.push('CONSOLE '+m.text().slice(0,200))});p.on('dialog',d=>d.accept());
await srv(p);await p.route('http://app.local/miniaturas/*.webp',r=>r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('ph.webp')}));
await p.goto('http://app.local/index.html');await p.waitForTimeout(8000);
await p.evaluate(async()=>{S.posts=S.posts.filter(x=>!x.exemplo);const n=novoPost('x');S.posts.unshift(n);S.atual=n.id;n.legenda='A raiva engolida não desaparece: muda de endereço. Vai morar no corpo, no cansaço, na ironia.';n.texto=n.legenda;n.legendaManual=true;n.temas=analisar(n.texto).temas.map(x=>x.k).slice(0,4);
 n.slides=[0,1,2].map(i=>JSON.parse(JSON.stringify(n.slides[0])));n.slides.forEach((s,i)=>{s.texto=['A raiva engolida não desaparece.','Vai morar no corpo.','O que você não diz, o corpo diz.'][i];});
 const bl=await (await fetch('obras-hd/Q107436680.jpg')).blob();await setImg(`img:${n.id}:0`,bl);await setImg(`img:${n.id}:obra`,bl);n.obras=[0];n.obraFixa='c0';n.passo='arte';save();mSlot=0;location.hash='#montagem';await render();});
await p.waitForTimeout(3500);
await p.screenshot({path:'mont-0.png',fullPage:true});
const inv=await p.evaluate(()=>{const v=document.querySelector('#view');const vis=x=>x.offsetParent&&getComputedStyle(x).visibility!=='hidden';
 const sec=x=>{let s=x.closest('section,.pan,.mont,details,div.bloco');const h=s?.querySelector('h2,h3,summary,label');return (h?.textContent||'').trim().slice(0,30)};
 return [...v.querySelectorAll('button,select,input,textarea,a[data-act]')].filter(vis).map((x,i)=>({i,tag:x.tagName,txt:(x.textContent||x.placeholder||x.value||'').trim().replace(/\s+/g,' ').slice(0,40),act:x.dataset.act||Object.keys(x.dataset).join(','),title:x.title||'',sec:sec(x)}))});
fs.writeFileSync('mont-inv.json',JSON.stringify(inv,null,0));console.log('controles visíveis:',inv.length);
const estado=await p.evaluate(()=>JSON.stringify(P()));
const res=[];
for(let k=0;k<inv.length;k++){const it=inv[k];if(it.tag!=='BUTTON')continue;
 await p.evaluate(async s=>{document.getElementById('editor')?.remove();if(typeof ED!=='undefined'&&ED){try{fecharEditor()}catch(x){};ED=null}document.querySelector('#ficha')?.remove();document.querySelector('.lmodal')?.remove();const o=JSON.parse(s);const i=S.posts.findIndex(x=>x.id===o.id);if(i<0)S.posts.unshift(o);else S.posts[i]=o;S.atual=o.id;mSlot=0;location.hash='#montagem';view='montagem';await render()},estado);
 await p.waitForTimeout(700);const n0=e.length;
 const r=await p.evaluate(({it})=>{const v=document.querySelector('#view');const vis=x=>x.offsetParent&&getComputedStyle(x).visibility!=='hidden';const l=[...v.querySelectorAll('button,select,input,textarea,a[data-act]')].filter(vis);const x=l[it.i];if(!x)return 'sumiu';if((x.textContent||'').trim().replace(/\s+/g,' ').slice(0,40)!==it.txt)return 'mudou:'+x.textContent.trim().slice(0,30);x.click();return 'ok'},{it});
 await p.waitForTimeout(1300);
 const dep=await p.evaluate(s=>{const a=JSON.parse(s),b=P();const dif=Object.keys({...a,...b}).filter(k=>!k.startsWith('_')&&JSON.stringify(a[k])!==JSON.stringify(b[k]));return {view,editor:!!document.getElementById('editor'),modal:!!document.querySelector('#ficha,.lmodal,.modal'),dif,toast:document.querySelector('.toast,#toast')?.textContent?.slice(0,60)||''}},estado);
 res.push({...it,r,...dep,erros:e.slice(n0)});
}
fs.writeFileSync('mont-res2.json',JSON.stringify(res,null,1));
for(const x of res)console.log(`${x.i} [${x.sec}] "${x.txt}" act=${x.act} → ${x.r} view=${x.view}${x.editor?' EDITOR':''}${x.modal?' MODAL':''} dif=${x.dif.join(',')} ${x.toast} ${x.erros.length?'ERROS:'+x.erros.join(' | '):''}`);
await b.close()})()
