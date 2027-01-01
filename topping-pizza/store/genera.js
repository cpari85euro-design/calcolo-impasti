// Rifà grafica e schermate dello store dall'app vera: node store/genera.js  (serve Playwright)
// I numeri nei titoli si leggono dall'app: rilancialo se cambiano le ricette.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const QUI=__dirname,APP='file://'+path.join(QUI,'../app/src/main/assets/index.html');
const HAVE=[20,10,7,98,111,38,59,95,125,62],WANT=[62]; // indici in data.js; l'ultimo è il primo sul banco
const G={
it:{dir:'it',loc:'it-IT',unit:'g',plan:['Margherita','Diavola','Prosciutto e funghi','Salsiccia e friarielli'],
  tag:'Dagli ingredienti che hai alle pizze che puoi fare',
  n:['1-banco','2-pizze-pronte','3-cosa-compro','4-comande','5-lista-spesa','6-menu'],
  t:(a,b)=>[`${a} ingredienti sul banco, ${b} gusti pronti`,'Le pizze che puoi fare subito','Un acquisto in più, tanti gusti nuovi','La serata in comande, pizza per pizza','La spesa già pesata, in grammi','Rosse, bianche, calzoni e focacce']},
en:{dir:'.',loc:'en-US',unit:'oz',plan:['Margherita','Diavola','Prosciutto e funghi','Salsiccia e friarielli'],
  tag:'From what you have to the pizzas you can make',
  n:['1-counter','2-ready-to-make','3-what-to-buy','4-orders','5-shopping-list','6-menu'],
  t:(a,b)=>[`${a} ingredients, ${b} flavors ready to make`,'Every pizza you can make right now','One more item, plenty of new flavors','Pizza night, sorted into orders','A shopping list with the amounts','Red, white, stuffed and focaccia']}};
(async()=>{const b=await chromium.launch();
await Promise.all(Object.entries(G).map(async([g,c])=>{
  const out=path.join(QUI,c.dir);fs.mkdirSync(out,{recursive:true});
  const x=await b.newContext({viewport:{width:360,height:620},locale:c.loc,deviceScaleFactor:2.5,colorScheme:'light',hasTouch:true,isMobile:true});
  await x.addInitScript(([l,h,w,u])=>{let s=7;Math.random=()=>(s=s*16807%2147483647)/2147483647;
    if(!localStorage.topping2)localStorage.topping2=JSON.stringify({have:h,want:w,lang:l,th:'light',unit:u,npz:8,nvar:4,marg:10,tipo:0})},[g,HAVE,WANT,c.unit]);
  const p=await x.newPage();p.on('pageerror',e=>{throw e});await p.goto(APP);await p.evaluate(()=>document.fonts.ready);
  const [a,n]=await p.evaluate(()=>[st.have.length,+document.getElementById('hn').textContent]),shots=[];
  const s=async()=>{await p.waitForTimeout(700);shots.push((await p.screenshot()).toString('base64'))};
  const to=(q,o)=>p.evaluate(([q,o])=>scrollTo({top:document.querySelector(q).getBoundingClientRect().top+scrollY-o,behavior:'instant'}),[q,o]);
  await s();await to('#canSec',12);await s();await to('#buySec',12);await s();
  const miss=await p.evaluate(N=>{const ids=N.map(n=>P.findIndex((p,i)=>p[0].toLowerCase()===n.toLowerCase()&&visH(i)&&!p.dub));
    st.plan=ids.filter(i=>i>=0).map(i=>({i,q:2}));save();renderPlan();document.getElementById('cfg').open=false;goTab('serata');return N.filter((_,k)=>ids[k]<0)},c.plan);
  if(miss.length)throw Error('Pizze non trovate: '+miss);
  await s();await to('#slip',0);await s();await p.click('[data-t=menu]');await s();
  // Composizione: titolo entro il 20% dell'altezza, nessuna cornice di telefono (regole Google)
  const pizza=await p.evaluate(()=>pizzaSVG(P.find(p=>p[0]==='Diavola')[4].concat([98,125]),11));
  const tray=await p.evaluate(()=>[20,59,98,95,125,7].map(i=>vasca(i,true).outerHTML).join(''));
  const q=await x.browser().newPage({viewport:{width:1080,height:1920}});await q.goto(APP);
  const css=`body{margin:0;background:#c8341f;color:#fff;overflow:hidden}`;
  for(const[i,t]of c.t(a,n).entries()){
    await q.evaluate(([css,t,img])=>{document.body.innerHTML=`<style>${css}h6{margin:0;height:350px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 70px;font:800 74px/1.08 Archivo;font-stretch:105%;text-wrap:balance}img{display:block;margin:0 auto;width:900px;height:1550px;border-radius:36px 36px 0 0;box-shadow:0 10px 60px #0006;position:absolute;left:90px;top:370px}</style><h6>${t}</h6><img src="data:image/png;base64,${img}">`;return document.querySelector('img').decode()},[css,t,shots[i]]);
    await q.screenshot({path:path.join(out,`phone-${c.n[i]}.png`)})}
  await q.setViewportSize({width:1024,height:500});
  await q.evaluate(([css,z,tr,tag,name])=>{document.body.innerHTML=`<style>${css}
    .l{position:absolute;left:70px;top:84px;width:470px}.l b{display:block;font:800 88px/.95 Archivo;font-stretch:112%}.l span{display:block;margin-top:22px;font:600 31px/1.25 Archivo;text-wrap:balance}
    .z{position:absolute;left:560px;top:22px;width:400px;height:400px}.z svg{width:100%;height:100%}
    .f{position:absolute;left:0;right:0;bottom:0;height:112px;padding:14px 20px 0;background:linear-gradient(#c3cacd,#a9b2b5);display:grid;grid-template-columns:repeat(6,1fr);gap:14px;box-shadow:0 -6px 18px #0004}.f>*{width:100%!important;height:120px!important}</style>
    <div class="z">${z}</div><div class="f">${tr}</div><div class="l"><b>${name}</b><span>${tag}</span></div>`},[css,pizza,tray,c.tag,g==='it'?'Topping<br>pizza':'Pizza<br>Toppings']);
  await q.waitForTimeout(300);await q.screenshot({path:path.join(out,'feature-1024x500.png')});
  console.log(g,a,n)}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
