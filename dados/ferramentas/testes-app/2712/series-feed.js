const B=require('./base');(async()=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:900}});const p=await B.pag(c,url,er);await p.waitForTimeout(800);
const nomes=await p.evaluate(()=>S.perfil.series);console.log('séries:',nomes.join(' · '));
await p.evaluate(ns=>{for(let i=0;i<9;i++){const q=novoPost('A vida pede escuta. Às vezes o cansaço diz muito.');q.serie=ns[i];S.posts.unshift(q)}},nomes);await p.evaluate(()=>{const q=S.posts[2];q.serie='';const z=novoPost();z.status='publicado';z.legenda='O luto pede tempo: tudo escurece antes de clarear.';z.criado=1;z.slides=[{tipo:'Publicado',texto:'',layout:LAY('base')}];S.posts.push(z);window.__z=z.id;save();ir('feed')});await p.waitForTimeout(900);
const bus=()=>p.evaluate(()=>document.querySelector('.fxbus').innerText.replace(/\n+/g,' / '));console.log(await bus());
const antes=await p.evaluate(()=>JSON.stringify({...S.posts.find(x=>x.id===__z),serie:0}));
await p.locator('[data-act=poeSerie][data-id="'+await p.evaluate(()=>__z)+'"]').click();await p.waitForTimeout(200);await p.screenshot({path:require('os').tmpdir()+'/ser1.png'});await p.locator('#serMenu [data-ser="Arquétipos"]').click();await p.waitForTimeout(400);
console.log('importado marcado:',await p.evaluate(()=>S.posts.find(x=>x.id===__z).serie),'só a etiqueta mudou:',antes===await p.evaluate(()=>JSON.stringify({...S.posts.find(x=>x.id===__z),serie:0})),'continua no feed:',await p.evaluate(()=>view));
await p.locator('#fSerie').selectOption('Arquétipos');await p.waitForTimeout(400);console.log('filtro',await p.evaluate(()=>document.querySelectorAll('.cel').length));await p.locator('#fSerie').selectOption('');await p.waitForTimeout(300);
await p.evaluate(()=>{const s=S.perfil.series;S.posts.forEach((x,i)=>x.serie=i<4?s[1]:i<6?s[5]:'');render()});await p.waitForTimeout(400);console.log(await bus());
await p.locator('[data-act=novoSerie]').click();await p.waitForTimeout(500);console.log('criou:',await p.evaluate(()=>[view,P().serie]));
await p.evaluate(()=>{S.posts.forEach(x=>x.serie='');ir('feed')});await p.waitForTimeout(500);console.log(await bus());
console.log(er);await b.close();s.close()})()
