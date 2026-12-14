// Em empate de cruzamento, trechos do Jung vêm antes dos dicionários.
const {chromium}=require('playwright');const srv=require('./srv');(async()=>{const b=await chromium.launch();const e=[];
const p=await b.newPage();p.on('pageerror',x=>e.push(x.message));await srv(p);await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
const r=await p.evaluate(()=>{const out={};const J=new Set(['oc3','oc5','oc6','oc71','oc72','oc83','oc9','oc12','hom']);let erros=0;
 for(const q of ['sombra','mãe','herói','serpente','renascimento']){const c=ctxCruz({texto:q});const l=TL.trechos.map(t=>({t,c:cruzaTrechoLivro(t,c,null)})).filter(x=>x.c.n).sort(ordemTrecho);
  for(let i=1;i<l.length;i++)if(l[i].c.n===l[i-1].c.n&&J.has(l[i].t.l)&&!J.has(l[i-1].t.l))erros++;
  out[q]=l.slice(0,6).map(x=>x.t.l+'('+x.c.n+')').join(' ')}return {out,erros}});
console.log(r.out,'inversões:',r.erros,'erros:',e.slice(0,3));await b.close();process.exit(r.erros||e.length?1:0)})()
