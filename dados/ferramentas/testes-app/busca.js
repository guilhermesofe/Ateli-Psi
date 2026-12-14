// Testes de busca: palavra solta e frase, na Biblioteca (trechos) e no Acervo (obras). Imprime os 5 primeiros de cada.
const {chromium}=require('playwright');const srv=require('./srv');(async()=>{const b=await chromium.launch();const e=[];
const p=await b.newPage();p.on('pageerror',x=>e.push(x.message));await srv(p);await p.goto('http://app.local/index.html');await p.waitForTimeout(7000);
const Q=process.argv.slice(2).length?process.argv.slice(2):['sombra','mãe','mar','espelho','serpente','anima','persona','morte','luz','sonho','herói','criança','Prado',
 'perdi minha mãe','o medo de ficar sozinho','a sombra que eu não aceito','um amor que acabou','renascer depois da dor','o encontro com o inconsciente','a máscara que uso para os outros'];
const r=await p.evaluate(Q=>{const out={};for(const q of Q){ampQ=q;ampArt='';ampTema='';jQ=q;
 let a=[],t=[];try{a=filtraAmp().slice(0,5).map(x=>x[0].t+' — '+x[0].artista)}catch(err){a=['ERRO '+err.message]}
 try{t=jListaCit().slice(0,5).map(([c])=>{const tl=c.tl;return (tl?tl.l+" ":"[cit] ")+String(c[0]).slice(0,70)})}catch(err){t=['ERRO '+err.message]}
 out[q]={acervo:a,trechos:t,nAcervo:(window._ampInfo||{}).lit}}return out},Q);
for(const[q,v]of Object.entries(r)){console.log('\n### '+q);console.log(' ACERVO:',v.acervo.join(' | '));console.log(' TRECHOS:');v.trechos.forEach(x=>console.log('   '+x))}
console.log('\nerros:',e.slice(0,3));await b.close();process.exit(e.length?1:0)})()
