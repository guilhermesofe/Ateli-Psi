const B=require('./base');(async()=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:820}});const p=await B.pag(c,url,er);
console.log(await p.evaluate(async()=>{for(let i=1;i<=9;i++)await kvSet('bak:state:2026-11-0'+i,JSON.stringify(S));for(let i=1;i<=5;i++)await kvSet('bak:state:antes-de-restaurar-179000000000'+i,JSON.stringify(S));await copiaDiaria();const k=(await kvKeys()).filter(x=>String(x).startsWith('bak:')).map(x=>x.slice(10));ir('perfil');await render();await new Promise(r=>setTimeout(r,600));return [k,document.querySelector('#baklista').innerText]}));
const im=await p.evaluate(async()=>{const a=await (await fetch('fluxo.js')).text();return a.length});
console.log(im,er);await b.close();s.close()})()
