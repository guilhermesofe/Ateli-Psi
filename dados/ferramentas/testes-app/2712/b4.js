const B=require('./base');(async()=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:820}});const p=await B.pag(c,url,er);await p.waitForTimeout(1000);
await p.locator('nav >> text=Biblioteca').first().click().catch(e=>console.log('nav',e.message.slice(0,80)));await p.waitForTimeout(800);
for(const [q,m] of [['ciúme','enter'],['dinheiro','clique']]){const t=p.locator('#jq');await t.click();await t.fill(q);const v0=await t.inputValue();if(m==='enter')await p.keyboard.press('Enter');else await p.locator('#view button:has-text("Pesquisar")').first().click();
for(const w of [300,1500,3000]){await p.waitForTimeout(w);console.log(q,m,w,JSON.stringify(await p.evaluate(()=>({view,jQ,campo:document.querySelector('#jq')?.value,est:jEstado,n:jListaCit.n,tela:document.querySelector('#view').innerText.slice(60,200)}))))}
console.log(JSON.stringify(await p.evaluate(()=>jListaCit().slice(0,8).map(x=>x[0].tl.id+' '+x[0][1]+' ('+(x[0][0].match(/ci[uú]m\w*|dinheiro/gi)||[]).length+')')),null,1))}
console.log(er);await p.screenshot({path:require('os').tmpdir()+'/bib.png'});await b.close();s.close()})()
