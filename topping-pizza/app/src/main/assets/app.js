const $=id=>document.getElementById(id);
const short=n=>n.split(' (')[0];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const PANTRY=new Set(PAN);
const SUB=new Map();FAM.forEach(f=>f.forEach(a=>SUB.set(a,f.filter(b=>b!==a))));
const REP=new Map();FAM.forEach(f=>f.forEach(a=>REP.set(a,f[0])));
const MOZ=B.findIndex(b=>b[0].startsWith('Mozzarella /')),POM=B.findIndex(b=>b[0].startsWith('Pomodoro (pelati'));
// Formaggi che possono stare al posto della mozzarella, dal più al meno adatto.
// [indice in B, gruppo, quota dei grammi di mozzarella]
// 1 fondono come lei; 2 cremosi, dose ridotta; 3 saporiti, metà dose e solo su abbinamenti adatti
const SWAP=new Map([[19,1,1],[15,1,.9],[14,1,.9],[16,1,.9],[40,1,.8],[27,1,.8],[30,1,.8],[23,2,.67],[12,2,.67],[13,2,.78],[17,3,.5],[26,3,.5],[25,3,.5]].map(([b,g,q])=>[b,{g,q}]));
const AFTER=new Set([12,13]); // vanno messi a fine cottura
const STRONG_OK=new Set([97,98,99,136,105,106,110,111,112,104,163,168]); // funghi, patate, cipolla, radicchio, zucca, noci, pere
const PLAIN=new Set([9,10,20,38,39]); // rossa o bianca semplice: pomodoro, mozzarella, parmigiano, grana
// Una variante si indica con: posizione in P + VAR * indice del formaggio sostituto
// Voci generiche ("Altro", "Altri formaggi"…): nessuno le compra, quindi non si scelgono e non si propongono
const GEN=b=>b>=173&&b<186;
// Ricette da controllare prima di metterle in lista: voci generiche o descrizione più precisa dell'ingrediente
P.forEach((p,i)=>{p.dub=DUBBI.has(i)||p[4].some(GEN)});
const VAR=10000,vcache=new Map();
const PZ=id=>id<VAR?P[id]:variant(id);
// Dati salvati: ogni campo non valido torna al valore iniziale
const st=(()=>{
  const it=/^it\b/i.test(navigator.language),d={have:[MOZ,POM],plan:[],tipo:0,npz:10,nvar:4,marg:10,only:false,fav:[],th:'auto',lang:it?'it':'en',unit:null};
  let o={};try{o=JSON.parse(localStorage.getItem('topping2')||'{}')||{}}catch(e){}
  const arr=k=>Array.isArray(o[k])?o[k]:d[k],num=(k,lo,hi)=>Number.isInteger(o[k])&&o[k]>=lo&&o[k]<=hi?o[k]:d[k],one=(k,l)=>l.includes(o[k])?o[k]:d[k],int=Number.isInteger;
  const lang=one('lang',['it','en']);
  const ing=k=>[...new Set(Array.isArray(o[k])?o[k]:[])].filter(i=>int(i)&&B[i]&&!GEN(i));
  return{have:[...new Set(arr('have'))].filter(i=>int(i)&&B[i]&&!GEN(i)&&!PANTRY.has(i)),
    out:ing('out').filter(i=>PANTRY.has(i)),want:ing('want'), // condimenti finiti; ingredienti da usare per primi
    plan:arr('plan').filter(r=>r&&int(r.i)&&r.i>=0&&int(r.q)&&r.q>0&&r.q<1000&&P[r.i%VAR]&&(r.i<VAR||(SWAP.has(Math.floor(r.i/VAR))&&P[r.i%VAR][4].includes(MOZ)))).map(r=>({i:r.i,q:r.q})),
    tipo:num('tipo',0,2),npz:num('npz',1,200),nvar:num('nvar',1,20),marg:num('marg',0,50),only:o.only===true,fav:arr('fav').filter(x=>typeof x==='string'),
    th:one('th',['auto','light','dark']),lang,unit:one('unit',['g','oz'])||(lang==='it'?'g':'oz')}})();
let L=T[st.lang];
const EN=()=>st.lang==='en';
const bn=i=>short(EN()?BEN[i]:B[i][0]);
const visB=i=>!GEN(i)&&!(EN()&&HIDE_EN(i)),visP=i=>!(EN()&&P[i%VAR][4].some(HIDE_EN));
const visH=i=>visP(i)&&!P[i][4].some(GEN);
const save=()=>{try{localStorage.setItem('topping2',JSON.stringify(st));save.ko=false}catch(e){if(!save.ko){save.ko=true;setTimeout(()=>toast(L.saveKo),0)}}};
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a)){if(x==='text')e.textContent=v;else if(x.startsWith('on'))e.addEventListener(x.slice(2),v);else e.setAttribute(x,v)}for(const c of k)if(c!=null)e.append(c);return e};
// Nome inglese: classico se noto, altrimenti dagli ingredienti che contano
const QUIET=new Set([9,10,20]),GRATE=new Set([37,38,39]);
const SHORTN={6:'Datterini',50:'Ham',52:'Speck',59:'Pepperoni',65:'Pancetta',118:'Broccoli',122:'Chickpea',170:'Fig',171:'Chocolate',104:'Pumpkin',28:'Swiss',145:"Herbs",159:'Citrus',91:'Kebab'};
function enName(p){
  if(CLASSIC[p[0]]&&p[2]!==3)return CLASSIC[p[0]];
  let k=p[4].filter(b=>!PANTRY.has(b)&&!QUIET.has(b));
  const m=k.filter(b=>!GRATE.has(b));if(m.length)k=m;
  const red=p[4].some(b=>b===9||b===10),moz=p[4].includes(20);
  k=k.slice().sort((a,b)=>score(b)-score(a)).slice(0,4);
  let n=k.map(b=>SHORTN[b]||bn(b).split(' / ')[0]).join(', ').replace(/, ([^,]*)$/,' & $1');
  if(!m.length&&n&&red&&moz&&p[2]===0)n='Margherita with '+n;
  if(!n)n=red&&moz?'Margherita':red?'Tomato':moz?'White Mozzarella':p[4].includes(144)?'Rosemary':'Olive Oil';
  n=n.replace(/(^|[ (&])(?!with )([a-z])/g,(x,a,b)=>a+b.toUpperCase());
  return p[2]===2?'Fried: '+n:p[2]===3?'Calzone: '+n:p[2]===5?'Focaccia: '+n:n;
}
const score=b=>isMeat(b)?4:isFish(b)?4:isVeg(b)?3:GRP(b)==='Frutta secca'?1:2;
const pn=p=>EN()?(p.en||(p.en=enName(p))):p[0];
const pi=p=>{if(!EN())return p[3];const s=[...new Set(p[4].map(bn))].join(', ');return s[0]+s.slice(1).toLowerCase().replace(/\b(san marzano|parmesan|grana padano|pecorino romano|brie|swiss|taggiasca|piennolo|tuscan|genovese|bbq|gorgonzola|black forest|american)\b/g,m=>m==='bbq'?'BBQ':m.replace(/\b\w/g,c=>c.toUpperCase()))};
// Reparti, icone, bollini, filtri
const REPARTO={'Latticini':'Latticini e formaggi','Formaggi':'Latticini e formaggi','Basi e creme':'Latticini e formaggi','Salumi':'Salumi e carne','Carne':'Salumi e carne','Pesce':'Pesce','Verdure':'Ortofrutta','Frutta':'Ortofrutta','Pomodoro':'Conserve','Frutta secca':'Conserve','Salse':'Salse e condimenti','Condimenti':'Salse e condimenti','Dolce':'Salse e condimenti','Spezie e dispensa':'Dispensa','Altri ingredienti':'Altro'};
const CONS=/olive|capperi|sottaceti|mais|fagiol|piselli|ceci|carciofini|pomodori secchi|crauti|jalape/i,FRESH=/datterin|ciliegin|piennolo|freschi/i;
const reparto=i=>{const b=B[i];if(b[1]==='Pomodoro'&&FRESH.test(b[0]))return 'Ortofrutta';if(b[1]==='Verdure'&&CONS.test(b[0]))return 'Conserve';return REPARTO[b[1]]||'Altro'};
const REPS=['Latticini e formaggi','Salumi e carne','Ortofrutta','Pesce','Conserve','Salse e condimenti','Dispensa','Altro'];
const GRP=i=>B[i][1];
const isMeat=b=>GRP(b)==='Salumi'||GRP(b)==='Carne'||/carne/i.test(B[b][0]),isFish=b=>GRP(b)==='Pesce'||/pesce|gamberi/i.test(B[b][0]);
const isVeg=b=>(GRP(b)==='Verdure'||GRP(b)==='Frutta'||/verdur/i.test(B[b][0]))&&!PANTRY.has(b);
const isCheese=b=>GRP(b)==='Latticini'||GRP(b)==='Formaggi'||GRP(b)==='Basi e creme';
const HOT=/piccant|peperoncin|nduja|jalape|diavol|spianata|chili|tabasco/i;
const FILT=[['veg',p=>!p.dub&&!p[4].some(b=>isMeat(b)||isFish(b))],['hot',p=>HOT.test(p[3])||p[4].some(b=>/piccante|nduja|jalape|peperoncino/i.test(B[b][0]))],['mare',p=>p[4].some(isFish)],['fav',p=>st.fav.includes(p.orig||p[0])]];
const flt={can:new Set(),near:new Set(),menu:new Set()};
const passF=(p,k)=>{for(const f of FILT)if(flt[k].has(f[0])&&!f[1](p))return false;return true};
function renderPills(k,box,after){box.replaceChildren();for(const[id]of FILT)box.append(el('button',{class:'pill','aria-pressed':String(flt[k].has(id)),onclick:()=>{const s=flt[k];if(s.has(id))s.delete(id);else s.add(id);renderPills(k,box,after);after()}},L.filt[id]))}
// Divisione per base: 0 rosse, 1 bianche, 2 altre (focacce, ripiene, fritte, dolci)
const SEG=['red','white','other'],segOf=p=>Math.min(p[2],2),sg={can:0,near:0,menu:0},ALTRE=[5,3,2,4];
// Se la sezione scelta è vuota si mostra la prima che ha pizze. Restituisce la sezione mostrata
function renderSeg(k,box,cnt,after){
  const cur=cnt[sg[k]]?sg[k]:Math.max(0,cnt.findIndex(n=>n));
  box.replaceChildren(...SEG.map((x,i)=>el('button',{class:'sg b-'+x,'aria-pressed':String(i===cur),onclick:()=>{sg[k]=i;after()}},el('i',{'aria-hidden':'true'}),el('span',{},L.seg[i]),el('b',{},String(cnt[i])))));
  return cur}
// Schede di una sezione; tra le "altre" un titolo per tipo
function putCards(box,list,max,extra){
  const cat=g=>PZ((g.recs[0].vers||g.recs[0].ids)[0])[2];
  if(list.length&&cat(list[0])>1)list=ALTRE.flatMap(c=>list.filter(g=>cat(g)===c));
  let last=-1;for(const g of list.slice(0,max)){const c=cat(g);if(c>1&&c!==last)box.append(el('h3',{},L.c[c]));last=c;box.append(pizzaRow(g,extra))}}
const cap=t=>t[0].toUpperCase()+t.slice(1);
// Nome della variante: "Salsiccia e funghi con provola"; una Margherita senza mozzarella diventa "Rossa con ..."
function swapName(n,x,en){
  const r=en?/(?<!buffalo )mozzarella/i:/mozzarella(?! di bufala)/i;
  if(r.test(n))return cap(n.replace(r,x));
  n=n.replace(/margherita/i,en?'Red Pizza':'Rossa');
  const w=en?' with ':' con ';return n.includes(w)?n+' + '+x:n+w+x}
function variant(id){
  const k=id+st.lang;if(vcache.has(k))return vcache.get(k);
  const p=P[id%VAR],b=Math.floor(id/VAR),it=short(B[b][0]).split(' / ')[0].toLowerCase(),en=BEN[b].split(' (')[0].split(' / ')[0].replace(/\b[a-z]/g,c=>c.toUpperCase());
  let hit=false;const txt=p[3].split(', ').map(x=>/^(mozzarella|fiordilatte)$/.test(x)?(hit=true,it):x);if(!hit)txt.push(it);
  const v=[swapName(p[0],it,false),p[1],p[2],txt.join(', '),p[4].map(x=>x===MOZ?b:x),p[5]*.3];
  v.en=swapName(enName(p),en,true);v.orig=p[0];v.sw=b;v.dub=p.dub;vcache.set(k,v);return v}
const isFav=g=>g.ids.some(i=>st.fav.includes(P[i%VAR][0]));
const mqD=matchMedia('(prefers-color-scheme:dark)');
function applyTheme(){const d=st.th==='dark'||(st.th==='auto'&&mqD.matches);document.documentElement.dataset.th=d?'dark':'light';if(window.Android)Android.setDark(d)}
mqD.addEventListener('change',applyTheme);
function toast(t,undo){const e=$('toast'),off=()=>{e.style.opacity=0;e.classList.remove('un')};e.replaceChildren(t);e.classList.toggle('un',!!undo);
  if(undo)e.append(el('button',{onclick:()=>{off();undo()}},L.undo));
  e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(off,undo?7000:1600)}
// Esegue f; se cancella qualcosa di st[k], per 7 secondi si può tornare indietro
function undoable(k,msg,f){const old=JSON.stringify(st[k]),had=st[k].length;f();if(had&&JSON.stringify(st[k])!==old)toast(msg,()=>{st[k]=JSON.parse(old);save();k==='have'?(renderHave(),renderCan(),renderShop()):renderPlan()})}

// Raggruppa le pizze con la stessa base (rossa, bianca, calzone…) e gli stessi ingredienti: una riga, il nome più frequente, gli altri come "anche"
const keyOf=l=>[...new Set(l.filter(b=>!PANTRY.has(b)).map(b=>REP.get(b)??b))].sort((a,b)=>a-b).join(',');
function groups(list){
  const m=new Map();
  for(const i of list){const p=PZ(i);const k=p[2]+'|'+keyOf(p[4]);
    if(!m.has(k))m.set(k,{ids:[],n:0});const g=m.get(k);g.ids.push(i);g.n+=p[5]}
  const out=[...m.values()];
  for(const g of out)g.ids.sort((a,b)=>PZ(b)[5]-PZ(a)[5]);
  return out.sort((a,b)=>b.n-a.n||PZ(a.ids[0])[4].length-PZ(b.ids[0])[4].length);
}
const haveSet=()=>{const s=new Set(st.have);PANTRY.forEach(x=>{if(!st.out.includes(x))s.add(x)});return s};
const setHave=(b,on)=>{const k=PANTRY.has(b)?'out':'have',add=PANTRY.has(b)?!on:on;st[k]=st[k].filter(x=>x!==b);if(add)st[k].push(b)};
// Ingredienti da valorizzare: quelli scelti con "Voglio usare"; se in casa c'è poco, tutti quelli che danno il gusto
const wants=()=>st.want.filter(b=>st.have.includes(b));
const taste=()=>st.have.filter(b=>!PLAIN.has(b));
const focus=()=>{const w=wants();if(w.length)return w;const t=taste();return t.length<=3?t:[]};
const uses=(p,b)=>p[4].includes(b)||(SUB.get(b)||[]).some(x=>p[4].includes(x));
// Condimento massimo per pizza (g): napoletana, romana, teglia 30x40. Oltre, tutto si riduce in proporzione. Dispensa esclusa
const CAP=[280,245,700];
const gram0=(p,b,t)=>b===p.sw?Math.round(B[MOZ][2+t]*SWAP.get(b).q/5)*5:B[b][2+t];
const fac=(p,t)=>(p.fx=p.fx||[0,1,2].map(t=>Math.min(1,CAP[t]/p[4].reduce((a,b)=>a+(PANTRY.has(b)?0:gram0(p,b,t)),0))))[t];
const gram=(p,b,t)=>{const g=gram0(p,b,t),f=fac(p,t);if(f>=1||PANTRY.has(b))return g;return g*f>=20?Math.floor(g*f/5)*5:Math.max(1,Math.floor(g*f))};
const okB=(b,h)=>h.has(b)||(SUB.get(b)||[]).some(x=>h.has(x));
const missing=(p,h)=>p[4].filter(b=>!okB(b,h));
const subs=(p,h)=>p[4].filter(b=>!h.has(b)&&b!==9&&b!==10&&okB(b,h)).map(b=>bn(b)+' → '+bn(SUB.get(b).find(x=>h.has(x))));

const isPlain=l=>l.every(x=>PLAIN.has(x)||PANTRY.has(x));
// Formaggi in casa che possono prendere il posto della mozzarella in questa pizza
function altsFor(i,h){
  const p=P[i],l=p[4];if(p[2]===4||!l.includes(MOZ))return[];
  const r=[],plain=isPlain(l);
  for(const[b,{g}]of SWAP){if(!h.has(b)||l.includes(b)||(SUB.get(b)||[]).some(x=>l.includes(x)))continue;
    if(g===3&&(l.some(isFish)||!(plain||l.some(x=>isMeat(x)||STRONG_OK.has(x)))))continue;
    r.push(b)}
  return r}
// Tutte le pizze fattibili: una scheda per ricetta, con una versione per ogni formaggio in casa.
// cards: {ids, n, vers:[id...], fresh:[id...]}; fresh = versioni da contare, cioè non già in catalogo con un altro nome
// near: a un ingrediente dal completo (solo se manca la mozzarella)
function doable(h,filter=()=>true){
  const done=new Set(),cand=[],near=[];
  P.forEach((p,i)=>{if(visH(i)&&!missing(p,h).length)done.add(keyOf(p[4]))});
  const good=id=>!missing(PZ(id),h).length&&filter(PZ(id));
  P.forEach((p,i)=>{if(!visH(i))return;
    const al=altsFor(i,h).map(b=>i+VAR*b);
    if(good(i)||al.some(id=>good(id)&&(isPlain(p[4])||!done.has(keyOf(PZ(id)[4])))))cand.push(i);
    else if(!h.has(MOZ)){const x=al.find(id=>missing(PZ(id),h).length===1);if(x&&filter(PZ(x)))near.push(x)}});
  const seen=new Set(),cards=[];
  for(const g of groups(cand)){
    const vers=[],fresh=[],o=g.ids.find(good);if(o!=null){vers.push(o);fresh.push(o)}
    for(const b of SWAP.keys()){const i=g.ids.find(i=>altsFor(i,h).includes(b)&&good(i+VAR*b));if(i==null)continue;
      const l=PZ(i+VAR*b)[4],k=l.filter(x=>!PANTRY.has(x)).sort((a,b)=>a-b).join();
      if(seen.has(k))continue;seen.add(k);vers.push(i+VAR*b);if(!done.has(keyOf(l)))fresh.push(i+VAR*b)}
    if(vers.length)cards.push({ids:g.ids,n:g.n,vers,fresh})}
  return{cards,near}}
const low=b=>bn(b).split(' / ')[0].toLowerCase();
// Stesso nome e stessa base, ricette diverse (le Capricciose): una scheda sola
const sameName=n=>norm(n).replace(/^(la|il|pizza) /,'').replace(/quattro/,'4');
const mkey=p=>sameName(pn(p))+'|'+p[2];
const first=g=>PZ((g.vers||g.ids)[0]);
function merge(gs){
  const F=focus(),pr=g=>F.filter(b=>uses(first(g),b)).length;
  const m=new Map();
  for(const g of gs){const k=mkey(P[(g.vers||g.ids)[0]%VAR]);
    if(!m.has(k))m.set(k,{key:k,recs:[],ids:[],n:0,pr:0});const x=m.get(k);x.recs.push(g);x.ids.push(...g.ids);x.n+=g.n}
  for(const x of m.values()){if(F.length)x.recs.sort((a,b)=>pr(b)-pr(a));x.pr=pr(x.recs[0])}
  return[...m.values()].sort((a,b)=>b.pr-a.pr||b.n-a.n)}
// Cosa cambia rispetto alla prima ricetta: "+ uova, senza olive"
function recLabels(recs){
  const set=g=>new Set(P[(g.vers||g.ids)[0]%VAR][4].filter(b=>!PANTRY.has(b)).map(b=>REP.get(b)??b)),a=set(recs[0]),seen={};
  return recs.map((g,k)=>{if(!k)return L.base;const s=set(g),add=[...s].filter(b=>!a.has(b)),rem=[...a].filter(b=>!s.has(b)),cut=(l,n)=>l.slice(0,n).map(low).join(', ')+(l.length>n?'…':'');
    let t=[add.length?'+ '+cut(add,2):'',rem.length?L.no+cut(rem,1):''].filter(Boolean).join(', ')||L.base;
    seen[t]=(seen[t]||0)+1;return seen[t]>1?t+` (${seen[t]})`:t})}
// Le miniature si disegnano solo quando stanno per comparire sullo schermo
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.draw()}}),{rootMargin:'300px'});
const art=(id,cls)=>{const e=el('div',{class:cls});e.innerHTML=pizzaSVG(PZ(id)[4],id);return e};
// Una scheda: ricette con lo stesso nome (recs), e per ognuna le versioni con formaggi diversi (vers)
function pizzaRow(m,extra){
  const recs=m.recs,row=el('div',{class:'res'});let g=recs[0],cur=(g.vers||g.ids)[0],open=false,seen=false,lab=null,warned=false;
  const chips=(title,list,c='')=>el('div',{class:'vers '+c},el('span',{class:'meta'},title),...list.map(([t,on,f])=>el('button',{class:'chip','aria-pressed':String(on),onclick:e=>{e.stopPropagation();const x=e.target.parentNode.scrollLeft;f();fill();const s=row.querySelector('.scorri');if(s&&c)s.scrollLeft=x}},t)));
  const fill=()=>{
    const p=PZ(cur),vers=g.vers||[cur],fv=isFav(m);
    const star=el('button',{class:'star','aria-pressed':String(fv),'aria-label':L.fav,title:L.fav,onclick:e=>{e.stopPropagation();if(isFav(m))st.fav=st.fav.filter(x=>!m.ids.some(i=>P[i%VAR][0]===x));else st.fav.push(p.orig||p[0]);save();fill()}},fv?'♥':'♡');
    const plus=e=>{e.stopPropagation();if(p.dub&&!warned){warned=open=true;fill();return}addPlan(cur)};
    const body=el('div',{class:'tx'},el('b',{role:'button',tabindex:'0','aria-expanded':String(open),onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();row.click();row.querySelector('b').focus()}}},pn(p)),el('div',{class:'ing'},pi(p)));
    if(extra)body.append(extra(p));if(p.dub)body.append(el('div',{class:'meta miss'},L.dub));
    if(g.vers){const sb=subs(p,haveSet());if(sb.length)body.append(el('div',{class:'meta'},L.sub+sb.join(', ')))}
    if(p.sw&&(vers.length===1||AFTER.has(p.sw)))body.append(el('div',{class:'meta swap'},L.inst+low(p.sw)+(AFTER.has(p.sw)?L.after:'')));
    if(!open&&recs.length>1)body.append(el('div',{class:'meta more'},L.recs(recs.length)+' ▾'));
    const th=el('div',{class:'th'});th.draw=()=>{seen=true;th.innerHTML=pizzaSVG(p[4],cur)};if(seen)th.draw();else io.observe(th);
    row.replaceChildren(th,body,el('div',{class:'side'},star,el('button',{class:'plus','aria-label':L.add,title:L.add,onclick:plus},'+')));
    row.classList.toggle('open',open);
    if(open)row.append(art(cur,'big'));
    if(open&&recs.length>1){lab=lab||recLabels(recs);row.append(chips(L.recsT(recs.length),recs.map((x,k)=>[lab[k],x===g,()=>{g=x;cur=(x.vers||x.ids)[0]}]),'scorri'))}
    if(vers.length>1)row.append(chips(L.vers(vers.length),vers.map(id=>[low(PZ(id).sw||MOZ),id===cur,()=>{cur=id}])));
    if(open){const t=+st.tipo,gr=el('div',{class:'gr'},el('div',{},el('span',{text:L.per(t,L.tipiS[t])})));
      const names=[...new Set(g.ids.filter(i=>!EN()||CLASSIC[P[i%VAR][0]]).map(i=>pn(PZ(i))))].filter(n=>n!==pn(p));
      for(const b of p[4])gr.append(el('div',{},el('span',{text:bn(b)}),el('span',{text:fmt1(gram(p,b,t),b)})));
      row.append(gr,el('div',{class:'meta wide'},`${L.c[p[2]]} · ${L.s[p[1]]} · ${L.kind[cur>=VAR?2:cur>=ESS?0:1]}`+(names.length&&!p.sw?` · ${L.also}${names.slice(0,3).join(', ')}${names.length>3?'…':''}`:'')),el('button',{class:'p wide',onclick:plus},p.dub?L.addAny:L.add))}};
  row.addEventListener('click',e=>{if(e.target.closest('.gr,.vers,.addi'))return;open=!open;fill()});fill();
  return row;
}

// 1. Ho comprato
const USE=B.map(()=>0);P.forEach(p=>p[4].forEach(b=>USE[b]++));
// In vista i più usati per reparto; gli altri sotto "Mostra tutti". Fontal: poche ricette, ma è comune e sostituisce la mozzarella
const PIN=new Set([40]),TOPN={'Latticini e formaggi':15},allRep=new Set();
const tileIcon=i=>{const e=el('span',{class:'e','aria-hidden':'true'});e.innerHTML=icona(i);return e};
// Il banco: vaschetta piena = ce l'hai, vuota = non ce l'hai. rep '' = solo quello che hai in casa
const CASA='';let rep=null;
const vasca=(i,on)=>{const v=el('span',{class:'v'}),up=on=>{v.replaceChildren(on?el('img',{src:vascaImg(i),alt:'',draggable:'false'}):tileIcon(i))};v.up=up;up(on);return v};
const useFirst=b=>{const on=!st.want.includes(b);st.want=st.want.filter(x=>x!==b);if(on)st.want.push(b);hi=0;aim=true;save();renderHave();renderCan()};
function renderReps(h){
  const n=r=>r===CASA?st.have.length:B.filter((b,i)=>h.has(i)&&!PANTRY.has(i)&&visB(i)&&reparto(i)===r).length;
  const box=$('reps'),x=box.scrollLeft;box.replaceChildren(...[CASA,...REPS].map(r=>el('button',{class:'rp','aria-pressed':String(r===rep&&!$('hq').value.trim()),onclick:()=>{rep=r;$('hq').value='';$('hqb').hidden=true;renderHave();const t=$('banco').getBoundingClientRect().top;if(t<0)$('banco').scrollIntoView()}},r===CASA?L.casa:L.repS[r]||L.rep[r]||r,n(r)?el('small',{},String(n(r))):null)));box.scrollLeft=x}
function renderHave(){
  if(rep==null)rep=st.have.length>3?CASA:REPS[0];
  const box=$('have'),fq=norm($('hq').value.trim()),h=haveSet();renderReps(h);
  let vis=fq?B.map((_,i)=>i).filter(i=>visB(i)&&norm(B[i][0]+' '+BEN[i]).includes(fq)):rep===CASA?st.have.slice().reverse():B.map((_,i)=>i).filter(i=>visB(i)&&reparto(i)===rep);
  if(fq||rep!==CASA)vis.sort((a,b)=>(PANTRY.has(a)-PANTRY.has(b))||((USE[b]||0)-(USE[a]||0)));
  const nTop=TOPN[rep]||12,cut=!fq&&rep!==CASA&&vis.length>nTop+3,all=vis.length;
  if(cut&&!allRep.has(rep)){const top=new Set([...vis.filter(i=>PIN.has(i)),...vis.filter(i=>!PIN.has(i))].slice(0,nTop));vis=vis.filter(i=>top.has(i)||h.has(i)||PANTRY.has(i))}
  const t=el('div',{class:'vs'});
  for(const i of vis){
    const v=vasca(i,h.has(i)),w=st.want.includes(i),tl=el('button',{class:'tile','aria-pressed':String(h.has(i)),title:EN()?BEN[i]:B[i][0]},v,w&&h.has(i)?el('i',{class:'cart'},L.first1):null,el('span',{class:'nm'},bn(i)));
    tl.onclick=()=>{const on=!h.has(i);setHave(i,on);on?h.add(i):h.delete(i);tl.setAttribute('aria-pressed',String(on));v.up(on);v.classList.toggle('fill',on);save();renderReps(h);renderCan();renderShop();pop()};
    t.append(rep===CASA&&!fq?el('div',{},tl,el('button',{class:'prima','aria-pressed':String(w),'aria-label':L.sel+': '+bn(i),onclick:()=>useFirst(i)},w?L.first1:L.first0)):tl)}
  box.replaceChildren(t);if(!vis.length)box.append(el('p',{class:'hint'},fq?L.noIng:L.noHave));
  if(cut)box.append(el('button',{class:'s all',onclick:()=>{allRep.has(rep)?allRep.delete(rep):allRep.add(rep);renderHave()}},allRep.has(rep)?L.lessI:L.allI(all)));
  $('clrHave').hidden=!!fq||rep!==CASA||!st.have.length}
$('hqo').onclick=()=>{const o=$('hqb').hidden;$('hqb').hidden=!o;if(o)$('hq').focus();else{$('hq').value='';renderHave()}};
// La pizza in alto è sempre una pizza vera: fattibile subito o, se non ce n'è, con un solo acquisto
let hi=0,aim=false,hero=[];
function renderHero(){
  const n=hero.length,m=n?hero[hi%n]:null;$('hnext').hidden=n<2;
  if(!m){$('live').innerHTML=pizzaSVG([],4);$('hp').textContent=L.noCan;$('hm').textContent='';return}
  const id=(m.recs[0].vers||m.recs[0].ids)[0],p=PZ(id),ms=missing(p,haveSet());
  $('live').innerHTML=pizzaSVG(p[4],id);$('hp').textContent=pn(p);$('hm').textContent=ms.length?L.miss+low(ms[0]):''}
function pop(){const e=$('live');e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
// Pizze complete e pizze a cui manca un ingrediente, con i filtri f. La stessa funzione serve Dispensa e consigli d'acquisto
function calc(h,f){
  const d=doable(h,f),keys=new Set(d.cards.flatMap(g=>g.ids)),nr=[];
  P.forEach((p,i)=>{if(visH(i)&&!keys.has(i)&&f(p)&&missing(p,h).length===1)nr.push(i)});
  const nk=new Set(nr.map(i=>keyOf(P[i][4])));
  return{cards:merge(d.cards),near:merge(groups(nr).concat(groups(d.near.filter(id=>!nk.has(keyOf(PZ(id)[4]))))))}}
const LIMC=80,LIMN=30,lims={can:LIMC,near:LIMN};
const segM=m=>segOf(first(m.recs[0]));
// Un elenco con le sue sezioni e il suo "Mostra altre": il numero scritto è sempre quello delle schede che si possono aprire
function renderList(k,list,step,extra){
  if(aim){const z=list.find(m=>m.pr);if(z)sg[k]=segM(z)}
  const cur=renderSeg(k,$(k+'Seg'),[0,1,2].map(z=>list.filter(m=>segM(m)===z).length),()=>{lims[k]=step;renderCan()});
  const l=list.filter(m=>segM(m)===cur),box=$(k),mo=$(k+'More');box.replaceChildren();putCards(box,l,lims[k],extra);
  mo.hidden=l.length<=lims[k];mo.textContent=L.more(Math.min(step,l.length-lims[k]));mo.onclick=()=>{lims[k]+=step;renderCan()};
  return l}
function renderCan(){
  const h=haveSet(),memo=new Map(),get=k=>{const s=[...flt[k]].sort().join();if(!memo.has(s))memo.set(s,calc(h,p=>passF(p,k)));return memo.get(s)};
  if(!memo.has(''))memo.set('',calc(h,()=>true));
  const all=memo.get(''),c=get('can').cards,nr=get('near').near,n=all.cards.length;
  $('hn').textContent=$('mn').textContent=n;$('ht').textContent=L.poss(n);$('hs').textContent=L.with(all.near.length);
  hero=n?all.cards:all.near;renderHero();
  const recs=c.flatMap(m=>m.recs),nv=recs.reduce((a,g)=>a+g.vers.filter(i=>i>=VAR).length,0);
  $('canT').textContent=L.can(c.length);$('canD').textContent=c.length?L.det(recs.length,nv):L.noCan;
  renderList('can',c,LIMC);
  $('nearT').textContent=L.near(nr.length);
  renderList('near',nr,LIMN,p=>addBtn(missing(p,h)[0]));aim=false;
  // Nessun ingrediente scelto resta senza risposta
  const F=focus(),un=[...new Set([...F,...taste()])].filter(b=>!all.cards.some(m=>m.recs.some(g=>g.vers.some(i=>uses(PZ(i),b))))).slice(0,3);
  $('ans').replaceChildren(...un.map(b=>{const best=new Map();for(const m of all.near)for(const g of m.recs){const p=first(g);if(!uses(p,b))continue;const x=missing(p,h)[0],y=best.get(x)||{n:0,p};y.n+=g.n;best.set(x,y)}
    const t=[...best].sort((x,y)=>y[1].n-x[1].n)[0];return el('div',{},el('b',{},L.nearU(cap(low(b)))+' '),t?L.nearB(low(t[0]),pn(t[1].p)):L.nearN)}));
  clearTimeout(renderCan.t);renderCan.t=setTimeout(renderBuy,60)}
// Cosa aggiungo alla spesa: un solo prodotto nuovo, al massimo tre proposte, gusti nuovi contati a parte dalle varianti
let sim=null;
function advice(){
  const h=haveSet(),f=p=>passF(p,'can'),base=new Set(calc(h,f).cards.map(m=>m.key)),W=wants(),M=new Map();
  P.forEach((p,i)=>{if(!visH(i)||p.dub||!f(p))return;const ms=missing(p,h);if(ms.length!==1)return;const k=mkey(p);if(base.has(k))return;
    for(const b of[ms[0],...(SUB.get(ms[0])||[])]){if(!visB(b)||h.has(b))continue;if(!M.has(b))M.set(b,{b,keys:new Map(),n:0,w:0});
      const x=M.get(b);if(!x.keys.has(k)){x.keys.set(k,[]);if(W.some(w=>uses(p,w)))x.w++}x.keys.get(k).push(i);x.n+=p[5]}});
  // Prima scelta veloce, poi le cinque migliori si ricalcolano come se il prodotto fosse in casa: il numero promesso è quello vero
  const fam=new Set(),out=[],cat=g=>g.vers.some(i=>i<VAR),top=[...M.values()].sort((a,b)=>b.w-a.w||b.keys.size-a.keys.size).slice(0,24);
  for(const x of top)x.k=groups([...x.keys.values()].flat()).length;
  for(const x of top.sort((a,b)=>b.w-a.w||b.k-a.k||b.n-a.n||USE[b.b]-USE[a.b])){
    const r=REP.get(x.b)??x.b;if(fam.has(r))continue;fam.add(r);out.push(x);if(out.length===5)break}
  for(const x of out){
    const c=calc(new Set([...h,x.b]),f).cards;x.gs=c.filter(m=>!base.has(m.key)&&m.recs.some(cat));
    x.v=SWAP.has(x.b)?c.reduce((a,m)=>a+m.recs.reduce((a,g)=>a+g.vers.filter(i=>Math.floor(i/VAR)===x.b).length,0),0):0;
    const e=[],nm=i=>sameName(pn(P[i])),twin=(i,j)=>nm(i)===nm(j);
    for(const no of[(i,j)=>alike(i,j)||twin(i,j),twin])for(const m of x.gs){const i=m.recs.find(cat).vers.find(i=>i<VAR);if(e.length<3&&!e.some(j=>no(i,j)))e.push(i)}
    x.ex=e;x.w=x.gs.filter(m=>m.recs.some(g=>W.some(w=>uses(first(g),w)))).length}
  return out.filter(x=>x.gs.length).sort((a,b)=>b.w-a.w||b.gs.length-a.gs.length||b.n-a.n).slice(0,3)}
function renderBuy(){
  const box=$('buy');box.replaceChildren();const l=advice();if(!l.some(x=>x.b===sim))sim=null;
  $('buyH').textContent=l.length?L.buyH:L.buyN;
  for(const x of l){const on=sim===x.b,w=el('div',{class:'adv'+(on?' on':'')});
    w.append(el('button',{class:'advb','aria-expanded':String(on),'data-b':x.b,onclick:()=>{sim=on?null:x.b;renderBuy()}},tileIcon(x.b),el('span',{},el('b',{},bn(x.b)+': '+L.newG(x.gs.length)),el('small',{},(x.v?L.newV(x.v)+'. ':'')+x.ex.map(i=>pn(P[i])).join(', ')))));
    w.append(addBtn(x.b));
    if(on){w.append(el('p',{class:'hint'},L.simH));putCards(w,x.gs,LIMC);
      w.append(el('div',{class:'btns'},el('button',{onclick:()=>{sim=null;renderBuy()}},L.close)))}
    box.append(w)}}
// "Ce l'ho": solo qui un acquisto passa in dispensa
// Dopo l'aggiunta la pagina resta dov'era: stessa posizione nell'elenco, anche se sopra compaiono pizze nuove
function gotIt(b,from){
  const row=from&&from.closest('#near .res'),k=row?[...document.querySelectorAll('#near .res')].indexOf(row):-1,sec=from&&from.closest('.anc'),y=row?row.getBoundingClientRect().top:sec?sec.getBoundingClientRect().top:0;
  const back=()=>{save();renderHave();renderCan();clearTimeout(renderCan.t);renderBuy();renderShop();renderPlan()};
  const n0=+$('hn').textContent;setHave(b,true);back();
  if(sec){const l=document.querySelectorAll('#near .res'),e=k<0?sec:l[Math.min(k,l.length-1)]||$('nearSec');scrollBy(0,e.getBoundingClientRect().top-y)}
  const n=+$('hn').textContent-n0;toast(L.putIn+low(b)+(n>0?'. '+L.plusN(n):''),()=>{const y=sec?sec.getBoundingClientRect().top:0;setHave(b,false);back();if(sec)scrollBy(0,sec.getBoundingClientRect().top-y)})}
const addBtn=b=>el('button',{class:'addi',onclick:e=>{e.stopPropagation();gotIt(b,e.currentTarget)}},'+ '+L.addI(low(b)));
function renderCanFilt(){for(const k of['can','near'])renderPills(k,$(k+'Filt'),()=>{lims[k]=k==='can'?LIMC:LIMN;renderCan()})}
$('hnext').onclick=()=>{hi++;renderHero();pop()};
const goBuy=()=>{goTab('comprato');$('buySec').scrollIntoView({behavior:'smooth'})};$('hbuy').onclick=goBuy;
// Sopra le schede in basso: "Vedi le pizze" mentre si riempiono le vaschette, "Vai alla spesa" nella Serata
const dock=()=>{const b=$('t-comprato').classList.contains('on');$('mgo').hidden=!(b&&$('hero').getBoundingClientRect().bottom<40&&$('canSec').getBoundingClientRect().top>innerHeight-150);
  $('goShop').hidden=!(st.plan.length&&$('t-serata').classList.contains('on')&&$('slip').getBoundingClientRect().top>innerHeight*.7)};
addEventListener('scroll',dock,{passive:true});
$('hgo').onclick=$('live').onclick=$('mgo').onclick=()=>$('canSec').scrollIntoView({behavior:'smooth'});
$('hq').addEventListener('input',renderHave);
$('clrHave').onclick=()=>undoable('have',L.undoH,()=>{st.have=[];save();renderHave();renderCan();renderShop()});

// 2. Serata
function addPlan(i){const x=st.plan.find(r=>r.i===i);if(x)x.q++;else st.plan.push({i,q:1});save();renderPlan();toast(L.added+pn(PZ(i)))}
function pool(){
  const t=+st.tipo,h=haveSet();
  const r=P.map((p,i)=>i).filter(i=>{const p=P[i];if(!visH(i))return false;if(![0,1,5].includes(p[2]))return false;
    if(st.only&&missing(p,h).length)return false;return true});
  return r.concat(doable(h,p=>[0,1,5].includes(p[2])).cards.flatMap(g=>g.fresh.filter(id=>id>=VAR)));
}
// Quasi uguali: togliendo mozzarella e pomodoro, hanno in comune almeno il 60% degli ingredienti
const core=i=>new Set(PZ(i)[4].filter(b=>!PANTRY.has(b)&&b!==MOZ&&B[b][1]!=='Pomodoro').map(b=>REP.get(b)??b));
function alike(a,b){const x=core(a),y=core(b);if(!x.size||!y.size)return false;const c=[...x].filter(b=>y.has(b)).length;return c/(x.size+y.size-c)>=.6}
// again: accetta anche un'altra versione di una pizza già scelta
function pick(cands,chosen,cat,again){
  const used=new Set();chosen.forEach(i=>PZ(i)[4].forEach(b=>used.add(b)));
  const h=haveSet(),W=wants().filter(b=>!used.has(b)),k2=i=>PZ(i)[2]+'|'+keyOf(PZ(i)[4]),ck=new Set(chosen.map(k2)),cost=taste().length?1.1:.5;
  const gs=groups(cands.filter(i=>(cat==null||PZ(i)[2]===cat)&&!ck.has(k2(i))&&!chosen.some(c=>(!again&&(P[c%VAR][0]===P[i%VAR][0]||alike(c,i)))||pn(PZ(c)).toLowerCase()===pn(PZ(i)).toLowerCase())));
  let best=null,bs=-1e9;
  // Vince chi usa quello che c'è in casa; ogni prodotto nuovo da comprare pesa contro
  for(const g of gs){const p=PZ(g.ids[0]);if(p.dub)continue;let sh=0,own=0,nw=0;
    for(const b of p[4]){if(PANTRY.has(b))continue;if(used.has(b))sh++;else if(okB(b,h))own+=PLAIN.has(b)?.2:1;else nw++}
    const s=Math.log(1+g.n)*(.6+Math.random())+.5*sh+.9*own-cost*nw+(W.some(b=>uses(p,b))?4:0);
    if(s>bs){bs=s;best=g.ids[0]}}
  return best;
}
let note=null; // gusti chiesti e trovati nell'ultima proposta
function propose(){
  const cands=pool(),n=Math.max(1,+st.npz||1),ask=Math.max(1,+st.nvar||1),v=Math.min(ask,n);
  const ch=[];const nRed=Math.ceil(v*.6);
  for(let k=0;k<v;k++){let x=pick(cands,ch,k<nRed?0:1);if(x==null)x=pick(cands,ch,null);if(x==null)x=pick(cands,ch,null,true);if(x==null)break;ch.push(x)}
  if(!ch.length){toast(L.none);return}
  st.plan=ch.map((i,k)=>({i,q:Math.floor(n/ch.length)+(k<n%ch.length?1:0)}));note=ch.length<ask?{got:ch.length,ask,few:ch.length<v}:null;save();renderPlan();
}
function renderPlan(){
  const box=$('plan');box.replaceChildren();const t=+st.tipo;
  const tot=st.plan.reduce((a,r)=>a+r.q,0);
  $('tot').textContent=tot?L.tot(tot,t):'';
  $('nb').hidden=!tot;$('nb').textContent=tot;
  $('nlab').textContent=t==2?L.nTg:L.nPz;$('slipTipo').textContent=L.tipiS[t];
  if(!st.plan.length)box.append(el('div',{class:'empty'},L.planE));
  if(note&&st.plan.length!==note.got)note=null;$('note').hidden=!note;
  if(note)$('note').replaceChildren(el('span',{},(note.few?L.noteV:L.noteN)(note.got,note.ask)),note.few?el('button',{class:'s',onclick:goBuy},L.noteB):'');
  title();$('cfgT').textContent=L.cfg(Math.max(1,+st.npz||1),Math.max(1,+st.nvar||1),t)+' · '+L.tipiS[t];if(!st.plan.length)$('cfg').open=true;const h=haveSet();
  SEG.forEach((_,z)=>{const rs=st.plan.filter(r=>segOf(PZ(r.i))===z);if(!rs.length)return;
    box.append(el('h3',{class:'sh b-'+SEG[z]},el('i',{'aria-hidden':'true'}),L.seg[z]+' · '+rs.reduce((a,r)=>a+r.q,0)),el('div',{class:'bin'}));const com=el('div',{class:'com'});box.append(com);
    rs.forEach(r=>{const k=st.plan.indexOf(r),p=PZ(r.i);
    const ms=missing(p,h),q=el('div',{class:'qty'},el('button',{'aria-label':(r.q>1?L.minus:L.rem)+': '+pn(p),onclick:()=>{r.q>1?r.q--:st.plan.splice(k,1);save();renderPlan()}},r.q>1?'−':'×'),el('button',{'aria-label':L.plus+': '+pn(p),onclick:()=>{r.q++;save();renderPlan()}},'+'),
      el('button',{class:'swapb','aria-label':L.swap+': '+pn(p),title:L.swap,onclick:()=>{const others=st.plan.filter((_,j)=>j!==k).map(x=>x.i),c=pool().filter(i=>i!==r.i&&pn(PZ(i))!==pn(p)&&!PZ(i).dub),x=pick(c,others,p[2])??pick(c,others,null);if(x!=null){r.i=x;save();renderPlan()}else toast(L.noAlt)}},'↻'));
    const th=el('div',{class:'th'});th.innerHTML=pizzaSVG(p[4],r.i);
    com.append(el('div',{class:'pl'},el('div',{class:'pt'},el('b',{class:'pq'},r.q+'×'),th),el('b',{class:'pn'},pn(p)),el('div',{class:'ing'},pi(p)),el('div',{class:'ing '+(ms.length?'miss':'ok')},ms.length?L.miss+ms.map(low).join(', '):L.allOk),p.dub?el('div',{class:'ing miss'},L.dub):null,AFTER.has(p.sw)?el('div',{class:'ing swap'},cap(low(p.sw))+L.after):null,q))})});
  renderShop();dock();
}
const dec=(x,d)=>{const s=String(+x.toFixed(d));return EN()?s:s.replace('.',',')};
// Quantità per una pizza
function fmt1(g,b){const oil=b===138;
  if(st.unit==='g')return g+(oil?' ml':' g');
  if(oil)return dec(Math.max(.5,Math.round(g/14.8*2)/2),1)+' tbsp';
  const o=g/28.35;return o<.1?L.pinch:dec(o,1)+' oz'}
// Quantità da comprare, arrotondata per eccesso
const SPEZIE=b=>GRP(b)==='Spezie e dispensa'&&b!==138&&b!==139; // si comprano a vasetto o a mazzetto, non a grammi
function fmt(g,b){const oil=b===138;if(SPEZIE(b))return L.qb;
  if(st.unit==='g'){const r=g<20?Math.ceil(g-1e-9):Math.ceil(g/10-1e-9)*10;return r>=1000?dec(r/1000,2)+(oil?' l':' kg'):r+(oil?' ml':' g')}
  if(oil)return dec(Math.ceil(g/29.57*2-1e-9)/2,1)+' fl oz';
  const o=Math.ceil(g/28.35*2-1e-9)/2;return o>=16?dec(Math.ceil(g/453.6*10-1e-9)/10,1)+' lb':dec(o,1)+' oz'}
// Righe: [ingrediente, grammi, ingredienti della ricetta che sostituisce]. Se in casa c'è un sostituto accettato, si usa quello
function shopList(){
  const t=+st.tipo,m=1+(+st.marg||0)/100,need=new Map(),h=haveSet();
  for(const r of st.plan){const p=PZ(r.i);for(const b of p[4]){if(GEN(b))continue;
    const u=h.has(b)?b:(SUB.get(b)||[]).find(x=>h.has(x))??b;
    if(!need.has(u))need.set(u,{g:0,al:new Set()});const x=need.get(u);x.g+=gram(p,b,t)*r.q;if(u!==b)x.al.add(b)}}
  return [...need].map(([b,x])=>[b,x.g*m,[...x.al]]).sort((a,b)=>PANTRY.has(a[0])-PANTRY.has(b[0])||b[1]-a[1]);
}
const inCasa=b=>haveSet().has(b);
const daVerif=()=>st.plan.filter(r=>PZ(r.i).dub).map(r=>[r.q+'× '+pn(PZ(r.i)),PZ(r.i)[3]]);
const alPosto=al=>al.length?L.inst2+al.map(low).join(', '):'';
function renderShop(){
  const box=$('shop');box.replaceChildren();const SL=shopList();
  if(!SL.length){box.append(el('div',{class:'hint'},L.shopE));return}
  const buy=SL.filter(x=>!inCasa(x[0])),got=SL.filter(x=>inCasa(x[0]));
  const li=([b,g,al])=>el('div',{class:'li'+(inCasa(b)?' pan':'')},el('span',{},bn(b),el('br'),el('small',{},[PANTRY.has(b)?L.pantry:'',alPosto(al),SPEZIE(b)||!+st.marg?'':L.use+fmt1(Math.round(g/(1+st.marg/100)),b)].filter(Boolean).join(' · '))),el('b',{},fmt(g,b)));
  // Da comprare: vaschette vuote con la quantità dentro. Un tocco = comprato, la vaschetta passa piena sul banco
  box.append(el('h3',{},L.buy),buy.length?el('p',{class:'hint'},L.fillH):el('div',{class:'hint'},L.buy0),el('div',{class:'vs'},...buy.map(([b,g,al])=>el('button',{class:'tile got','aria-label':`${bn(b)}, ${fmt(g,b)}. ${L.have1}`,onclick:()=>gotIt(b)},el('span',{class:'v qv'},el('b',{},fmt(g,b))),el('span',{class:'nm'},bn(b)),el('small',{},alPosto(al)||(SPEZIE(b)||!+st.marg?'':L.use+fmt1(Math.round(g/(1+st.marg/100)),b)))))));
  if(got.length)box.append(el('h3',{},L.got),...got.map(li));
  const dv=daVerif();if(dv.length)box.append(el('h3',{class:'ver'},L.ver),...dv.map(([n,t])=>el('div',{class:'li'},el('span',{},n,el('br'),el('small',{},t)))));
}
function shopText(){const t=+st.tipo,SL=shopList();if(!SL.length)return '';
  const row=([b,g,al])=>`- ${bn(b)}: ${fmt(g,b)}${al.length?` (${alPosto(al)})`:''}`,buy=SL.filter(x=>!inCasa(x[0])),got=SL.filter(x=>inCasa(x[0]));
  return `${L.evening} – ${L.tipiS[t]}\n`+SEG.map((_,z)=>[L.seg[z],st.plan.filter(r=>segOf(PZ(r.i))===z)]).filter(x=>x[1].length).map(([n,l])=>`${n}: `+l.map(r=>`${r.q}× ${pn(PZ(r.i))}`).join(', ')).join('\n')
    +`\n\n${L.spesa(+st.marg||0)}:\n`+(buy.length?buy.map(row).join('\n'):L.buy0)+(got.length?`\n\n${L.got}:\n`+got.map(row).join('\n'):'')+(daVerif().length?`\n\n⚠ ${L.ver}:\n`+daVerif().map(([n,t])=>`- ${n}: ${t}`).join('\n'):'')}
$('copy').onclick=()=>{const x=shopText();if(!x)return toast(L.shopE);if(window.Android){Android.copy(x);toast(L.copied)}else navigator.clipboard.writeText(x).then(()=>toast(L.copied),()=>toast(L.copyKo))};
$('share').onclick=()=>{const x=shopText();if(!x)return toast(L.shopE);if(window.Android)Android.share(x);else $('copy').click()};
const LIM={npz:[1,200],nvar:[1,20],marg:[0,50]};
$('tipo').onchange=()=>{st.tipo=+$('tipo').value;save();renderPlan()};
for(const k in LIM){const[lo,hi]=LIM[k],c=v=>Math.min(hi,Math.max(lo,Math.round(+v)||lo));$(k).value=st[k];
  $(k).addEventListener('input',()=>{st[k]=c($(k).value);save();renderPlan()});$(k).addEventListener('change',()=>{$(k).value=st[k]})}
$('onlyHave').checked=st.only;$('onlyHave').onchange=()=>{st.only=$('onlyHave').checked;save()};
$('prop').onclick=()=>{undoable('plan',L.undoP,propose);if(st.plan.length){$('cfg').open=false;scrollTo(0,0)}};$('clrPlan').onclick=()=>undoable('plan',L.undoC,()=>{st.plan=[];save();renderPlan()});

// 3. Menu
let mSt='',lim=50;
function renderStF(){const f=$('stF');f.replaceChildren();[['',L.allS],...L.s.map((s,i)=>[String(i),s])].forEach(([v,t])=>f.append(el('button',{class:'chip','aria-pressed':String(mSt===v),onclick:()=>{mSt=v;lim=50;renderStF();renderMenu()}},t)))}
function renderMenu(){
  const q=norm($('q').value.trim());
  const ids=P.map((p,i)=>i).filter(i=>{const p=PZ(i);if(!visP(i))return false;if(mSt!==''&&p[1]!=mSt)return false;
    if(!passF(p,'menu'))return false;
    if(q)return q.split(/\s+/).every(w=>norm(EN()?pn(p)+' '+p[0]+' '+p[4].map(b=>BEN[b]).join(' '):p[0]+' '+p[3]).includes(w));return true});
  let gs=groups(ids);if(flt.menu.has('fav'))gs=gs.filter(isFav);const sn=g=>segOf(PZ(g.ids[0])),cur=renderSeg('menu',$('mSeg'),[0,1,2].map(k=>gs.filter(g=>sn(g)===k).length),()=>{lim=50;renderMenu()});
  $('mcount').textContent=gs.length?'':L.none;gs=merge(gs.filter(g=>sn(g)===cur));
  const box=$('menu');box.replaceChildren();putCards(box,gs,lim);
  $('more').hidden=gs.length<=lim;
}
$('q').addEventListener('input',()=>{lim=50;renderMenu()});
$('more').onclick=()=>{lim+=50;renderMenu()};

$('goShop').onclick=()=>$('slip').scrollIntoView({behavior:'smooth'});
// Titolo della schermata: sul banco parla la pizza, altrove dice dove sei
function title(){const t=document.querySelector('.tab.on').id.slice(2),n=st.plan.reduce((a,r)=>a+r.q,0);$('top').className='top '+t;$('ttl').textContent=t==='serata'?L.stasera(n,+st.tipo):t==='menu'?L.t3:L.a1+' '+L.a2}
// Tab
function goTab(t){document.querySelectorAll('nav button').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.t===t)));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id==='t-'+t));title();scrollTo(0,0);dock()}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>goTab(b.dataset.t));
// Tasto indietro di Android: chiude le impostazioni, poi torna alla prima scheda, poi esce (false)
window.appBack=()=>{if($('dlg').open){$('dlg').close();return true}if(sim!=null){sim=null;renderBuy();return true}if(!$('t-comprato').classList.contains('on')){goTab('comprato');return true}return false};

// Impostazioni e lingua
const opts=(id,list,val)=>{$(id).replaceChildren(...list.map(([v,t])=>el('option',{value:v},t)));$(id).value=val};
$('th').onclick=()=>$('dlg').showModal();$('dClose').onclick=()=>$('dlg').close();
$('sLang').onchange=()=>{st.lang=$('sLang').value;save();applyLang()};
$('sUnit').onchange=()=>{st.unit=$('sUnit').value;save();renderAll()};
$('sTh').onchange=()=>{st.th=$('sTh').value;save();applyTheme()};
const navH=()=>document.documentElement.style.setProperty('--navh',document.querySelector('nav').offsetHeight+'px');addEventListener('resize',()=>{navH();dock()});
function renderAll(){aim=true;renderHave();renderCanFilt();renderCan();renderPlan();renderStF();renderPills('menu',$('mFilt'),()=>{lim=50;renderMenu()});renderMenu()}
function applyLang(){
  L=T[st.lang];document.documentElement.lang=L.lang;
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=L[e.dataset.i]);
  document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=L[e.dataset.ph]);
  document.querySelectorAll('[data-al]').forEach(e=>e.setAttribute('aria-label',L[e.dataset.al]));
  opts('tipo',L.tipi.map((x,i)=>[i,x]),st.tipo);
  $('sLang').value=st.lang;opts('sUnit',[['oz',L.unitI],['g',L.unitM]],st.unit);opts('sTh',Object.entries(L.th),st.th);
  $('goShop').textContent=L.goShop;renderAll();title();navH()}
applyTheme();applyLang();
