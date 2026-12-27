const B=require('./base');(async()=>{const {b,s,url}=await B.abre(),er=[],c=await b.newContext({viewport:{width:1366,height:820}});const p=await B.pag(c,url,er);await p.waitForTimeout(6000);
await p.evaluate(async()=>{ir('jung');await render()});
for(const q of process.argv.slice(2)){const r=await p.evaluate(async q=>{jQ=q;jMaxCit=8;jListaCit.n=0;let t=performance.now();const l=jListaCit();const tb=performance.now()-t;const bib=l.slice(0,6).map(x=>x[0].tl?x[0].tl.id+' '+x[0][1]:x[0][1]+' ('+x[0][2]+')');const n=jListaCit.n,sem=jListaCit.semPalavra,perto=jListaCit.perto&&jListaCit.perto.dir;
ampQ=q;t=performance.now();const a=filtraAmp();const ta=performance.now()-t;const I=window._ampSmart;
return {bib,n,sem,perto,tb:Math.round(tb),na:a.length,ta:Math.round(ta),I:window._ampInfo&&{lit:_ampInfo.lit,emo:_ampInfo.emo},viv:I&&I.x.viv.map(v=>v.v.n+' '+v.s.toFixed(2)),ob:a.slice(0,9).map(([o,i])=>o.t.slice(0,48)+' ['+emoDaObra(o,i).join(',')+'|'+(OBRA_SIM.get(o.q)||[]).slice(0,5).join(',')+'|'+(OBRA_MIT.get(o.q)||[]).join(',')+']')}},q);
console.log(`\n## ${q}\n LIVROS ${r.n} perto=${r.perto} sem=${r.sem} ${r.tb}ms\n  ${r.bib.join('\n  ')}\n ACERVO ${r.na} ${r.ta}ms ${JSON.stringify(r.I)} viv=${JSON.stringify(r.viv)}\n  ${r.ob.join('\n  ')}`)}
console.log(er,await p.evaluate(()=>window.__rej));await b.close();s.close()})()
