const B=require('./base');(async()=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:820}}),p=await B.pag(c,url,er),cd=await c.newCDPSession(p);await cd.send('Performance.enable');
const {execSync}=require('child_process');const rss=()=>{try{return Math.round(execSync("ps -eo rss,args | grep -- '--type=renderer' | grep -v grep | sort -rn | head -1").toString().trim().split(' ')[0]/1024)}catch(e){return 0}};
const m=async n=>{await cd.send('HeapProfiler.collectGarbage');const x=Object.fromEntries((await cd.send('Performance.getMetrics')).metrics.map(y=>[y.name,y.value]));console.log(n.padEnd(34),'heap',Math.round(x.JSHeapUsedSize/1e6)+'MB','nós',x.Nodes,'ouvintes',x.JSEventListeners,'IMG',await p.evaluate(()=>IMG.size),'processo',rss()+'MB')};
await p.waitForTimeout(3000);await m('aberto');
const ir=v=>p.evaluate(async v=>{ir(v);await render();await new Promise(r=>setTimeout(r,500))},v);
for(const v of ['atelie','montagem','feed','agenda','acervo','artistas','simbolos','jung','perfil']){await ir(v);await m(v)}
for(let k=0;k<6;k++)for(const q of ['burnout','mar','perdi minha mãe','culpa','medo de envelhecer'])await p.evaluate(async q=>{ampQ=q;ir('acervo');await render()},q);await m('30 buscas no Acervo');
for(let k=0;k<8;k++)for(const v of ['montagem','acervo','jung','inicio'])await p.evaluate(async v=>{ir(v);await render()},v);await p.waitForTimeout(1000);await m('60 trocas de tela');
for(let k=0;k<8;k++)for(const v of ['montagem','acervo','jung','inicio'])await p.evaluate(async v=>{ir(v);await render()},v);await p.waitForTimeout(1000);await m('120 trocas de tela');
await b.close();s.close()})()
