const $=id=>document.getElementById(id);
const short=n=>n.split(' (')[0];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const PANTRY=new Set(PAN);
const ALTRO=-1;
const SUB=new Map();FAM.forEach(f=>f.forEach(a=>SUB.set(a,f.filter(b=>b!==a))));
const REP=new Map();FAM.forEach(f=>f.forEach(a=>REP.set(a,f[0])));
const MOZ=B.findIndex(b=>b[0].startsWith('Mozzarella /')),POM=B.findIndex(b=>b[0].startsWith('Pomodoro (pelati'));
// Senza mozzarella: formaggi che la sostituiscono, dal più al meno adatto.
// [indice in B, gruppo, quota dei grammi di mozzarella]
// 1 fondono come lei; 2 cremosi, dose ridotta; 3 saporiti, metà dose e solo su abbinamenti adatti
const SWAP=new Map([[19,1,1],[15,1,.9],[14,1,.9],[16,1,.9],[40,1,.8],[27,1,.8],[30,1,.8],[23,2,.67],[12,2,.67],[13,2,.78],[17,3,.5],[26,3,.5],[25,3,.5]].map(([b,g,q])=>[b,{g,q}]));
const AFTER=new Set([12,13]); // vanno messi a fine cottura
const STRONG_OK=new Set([97,98,99,136,105,106,110,111,112,104,163,168]); // funghi, patate, cipolla, radicchio, zucca, noci, pere
// Una variante si indica con: posizione in P + VAR * indice del formaggio sostituto
const VAR=10000,vcache=new Map();
const PZ=id=>id<VAR?P[id]:variant(id);
const st=Object.assign({have:[MOZ,POM],plan:[],tipo:0,npz:10,nvar:4,marg:10,only:false,fav:[],th:'auto',lang:/^it\b/i.test(navigator.language)?'it':'en',unit:null},(()=>{try{return JSON.parse(localStorage.getItem('topping2')||'{}')}catch(e){return{}}})());
if(!st.unit)st.unit=st.lang==='it'?'g':'oz';
st.plan=st.plan.filter(r=>P[r.i%VAR]&&(r.i<VAR||SWAP.has(Math.floor(r.i/VAR))));st.have=st.have.filter(i=>B[i]);
let L=T[st.lang];
const EN=()=>st.lang==='en';
const bn=i=>short(EN()?BEN[i]:B[i][0]);
const visB=i=>!(EN()&&HIDE_EN(i)),visP=i=>!(EN()&&P[i%VAR][4].some(HIDE_EN));
const save=()=>{try{localStorage.setItem('topping2',JSON.stringify(st))}catch(e){}};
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
  if(!n)n=red&&moz?'Margherita':red?'Tomato':moz?'White Mozzarella':p[4].includes(144)?'Rosemary':'Olive Oil';
  n=n.replace(/(^|[ (&])([a-z])/g,(x,a,b)=>a+b.toUpperCase());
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
const REPI={'Latticini e formaggi':'🧀','Salumi e carne':'🥓','Ortofrutta':'🥬','Pesce':'🐟','Conserve':'🥫','Salse e condimenti':'🍯','Dispensa':'🌿','Altro':'📦'};
const ICO=[[/pomodor|datterin|ciliegin|piennolo|san marzano/,'🍅'],[/panna|besciamella|fonduta|crema di pecorino/,'🥛'],[/patatine/,'🍟'],[/patate/,'🥔'],[/funghi|tartufo/,'🍄'],[/melanzan/,'🍆'],[/zucchin|cetriol|sottaceti/,'🥒'],[/fiori di zucca/,'🌼'],[/zucca/,'🎃'],[/jalape|peperoncino|piccant|nduja/,'🌶️'],[/peperon/,'🫑'],[/cipoll/,'🧅'],[/aglio/,'🧄'],[/oliv|olio/,'🫒'],[/mais/,'🌽'],[/broccol|cavol/,'🥦'],[/carot/,'🥕'],[/fagiol|piselli|ceci/,'🫛'],[/rucola|insalata|spinaci|scarola|cicoria|bietol|radicchio|friariell|erbe|basilico|origano|rosmarino|salvia|prezzemolo|pesto|capperi|asparag|sedano|finocchi$|carciof/,'🌿'],[/gamber|surimi/,'🦐'],[/polpo/,'🐙'],[/cozze/,'🦪'],[/salmone/,'🍣'],[/wurstel|salsiccia/,'🌭'],[/pancetta|guanciale|lardo|speck|bacon/,'🥓'],[/polpett|ragù|genovese|kebab|cotoletta|tartare|pulled|roast|pastrami|cavallo/,'🍖'],[/pepe$|sale$|paprika|curry|zafferano/,'🧂'],[/miele/,'🍯'],[/uova/,'🥚'],[/agrumi/,'🍋'],[/ketchup|senape|bbq|maionese|mostarda|glassa/,'🥫'],[/crema di nocciole|cioccolato/,'🍫'],[/zucchero/,'🍬'],[/pistacch|noci|nocciol|pinoli|mandorl/,'🥜'],[/ananas/,'🍍'],[/pere/,'🍐'],[/mele/,'🍎'],[/fichi/,'🍇']];
const GI={'Latticini':'🧀','Formaggi':'🧀','Salumi':'🍖','Pesce':'🐟','Carne':'🍖','Verdure':'🥗','Frutta':'🍑','Frutta secca':'🥜'};
const icon=i=>{const n=B[i][0].toLowerCase();for(const[r,e]of ICO)if(r.test(n))return e;return GI[B[i][1]]||'🍽️'};
const GRP=i=>B[i][1];
const isMeat=b=>GRP(b)==='Salumi'||GRP(b)==='Carne'||/carne/i.test(B[b][0]),isFish=b=>GRP(b)==='Pesce'||/pesce|gamberi/i.test(B[b][0]);
const isVeg=b=>(GRP(b)==='Verdure'||GRP(b)==='Frutta'||/verdur/i.test(B[b][0]))&&!PANTRY.has(b);
const isCheese=b=>GRP(b)==='Latticini'||GRP(b)==='Formaggi'||GRP(b)==='Basi e creme';
function dotOf(p){const b=p[4];if(b.some(isMeat))return 'sal';if(b.some(isFish))return 'mar';if(b.some(isVeg))return 'ver';if(b.some(isCheese))return 'for';return 'neu'}
const dot=p=>{const k=dotOf(p);return el('span',{class:'dot d-'+k,role:'img',title:L.dots[k],'aria-label':L.dots[k]})};
const HOT=/piccant|peperoncin|nduja|jalape|diavol|spianata|chili|tabasco/i;
const FILT=[['rossa',p=>p[2]===0],['bianca',p=>p[2]===1],['veg',p=>!p[4].some(b=>isMeat(b)||isFish(b))],['hot',p=>HOT.test(p[3])||p[4].some(b=>/piccante|nduja|jalape|peperoncino/i.test(B[b][0]))],['mare',p=>p[4].some(isFish)],['fav',p=>st.fav.includes(p.orig||p[0])]];
const flt={can:new Set(),menu:new Set()};
const passF=(p,k)=>{for(const f of FILT)if(flt[k].has(f[0])&&!f[1](p))return false;return true};
function renderPills(k,box,after){box.replaceChildren();for(const[id]of FILT)box.append(el('button',{class:'pill','aria-pressed':String(flt[k].has(id)),onclick:()=>{const s=flt[k];if(s.has(id))s.delete(id);else{s.add(id);if(id==='rossa')s.delete('bianca');if(id==='bianca')s.delete('rossa')}renderPills(k,box,after);after()}},L.filt[id]))}
function legend(box){box.replaceChildren();for(const[k,t]of Object.entries(L.dots))box.append(el('span',{},el('span',{class:'dot d-'+k}),t))}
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
  v.en=swapName(enName(p),en,true);v.orig=p[0];v.sw=b;vcache.set(k,v);return v}
const isFav=g=>g.ids.some(i=>st.fav.includes(P[i%VAR][0]));
const mqD=matchMedia('(prefers-color-scheme:dark)');
function applyTheme(){const d=st.th==='dark'||(st.th==='auto'&&mqD.matches);document.documentElement.dataset.th=d?'dark':'light';if(window.Android)Android.setDark(d)}
mqD.addEventListener('change',applyTheme);
function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.opacity=0,1600)}

// Raggruppa le pizze con gli stessi ingredienti base: una riga, il nome più frequente, gli altri come "anche"
const keyOf=l=>[...new Set(l.filter(b=>!PANTRY.has(b)).map(b=>REP.get(b)??b))].sort((a,b)=>a-b).join(',');
function groups(list){
  const m=new Map();
  for(const i of list){const p=PZ(i);const k=keyOf(p[4]);
    if(!m.has(k))m.set(k,{ids:[],n:0});const g=m.get(k);g.ids.push(i);g.n+=p[5]}
  const out=[...m.values()];
  for(const g of out)g.ids.sort((a,b)=>PZ(b)[5]-PZ(a)[5]);
  return out.sort((a,b)=>b.n-a.n||PZ(a.ids[0])[4].length-PZ(b.ids[0])[4].length);
}
const haveSet=()=>{const s=new Set(st.have);PANTRY.forEach(x=>s.add(x));return s};
const gram=(p,b,t)=>b===p.sw?Math.round(B[MOZ][2+t]*SWAP.get(b).q/5)*5:B[b][2+t];
const okB=(b,h)=>h.has(b)||(SUB.get(b)||[]).some(x=>h.has(x));
const missing=(p,h)=>p[4].filter(b=>!okB(b,h));
const subs=(p,h)=>p[4].filter(b=>!h.has(b)&&okB(b,h)).map(b=>bn(b)+' → '+bn(SUB.get(b).find(x=>h.has(x))));

// Formaggi in casa che possono prendere il posto della mozzarella in questa pizza
function altsFor(i,h){
  const p=P[i],l=p[4];if(p[2]===4||h.has(MOZ)||!l.includes(MOZ))return[];
  const r=[];
  for(const[b,{g}]of SWAP){if(!h.has(b)||l.includes(b)||(SUB.get(b)||[]).some(x=>l.includes(x)))continue;
    if(g===3&&(l.some(isFish)||!l.some(x=>isMeat(x)||STRONG_OK.has(x))))continue;
    r.push(b)}
  return r}
// Varianti senza mozzarella: complete (ok) o con un solo altro ingrediente mancante (near).
// skip: combinazioni già presenti tra le ricette originali
function variants(h,skip){
  const ok=[],near=[];if(h.has(MOZ)||![...SWAP.keys()].some(b=>h.has(b)))return{ok,near};
  P.forEach((p,i)=>{if(!visP(i))return;
    for(const b of altsFor(i,h)){const id=i+VAR*b,v=PZ(id),m=missing(v,h).length;if(m>1)return;
      if(skip.has(keyOf(v[4])))continue;(m?near:ok).push(id);return}});
  return{ok,near}}
// Prima i sostituti più adatti, poi le pizze più comuni
const byTier=gs=>gs.sort((a,b)=>SWAP.get(PZ(a.ids[0]).sw).g-SWAP.get(PZ(b.ids[0]).sw).g||b.n-a.n);
const low=b=>bn(b).split(' / ')[0].toLowerCase();
function swapNote(id,h){
  const v=PZ(id),o=altsFor(id%VAR,h).filter(b=>b!==v.sw).map(low);
  return el('div',{class:'meta swap'},L.inst+low(v.sw)+(AFTER.has(v.sw)?L.after:'')+(o.length?L.or+o.join(', '):''))}

function pizzaRow(g,extra){
  const p=PZ(g.ids[0]);
  const names=[...new Set([g.ids[0],...g.ids.filter(i=>!EN()||CLASSIC[PZ(i)[0]])].map(i=>pn(PZ(i))))];
  const row=el('div',{class:'res'});
  const nm=el('b',{},dot(p),names[0]);
  const ing=el('div',{class:'ing'},pi(p));
  const meta=el('div',{class:'meta'},`${L.c[p[2]]} · ${L.s[p[1]]}`+(names.length>1&&!p.sw?` · ${L.also}${names.slice(1,4).join(', ')}${names.length>4?'…':''}`:''));
  const fv=isFav(g);
  const star=el('button',{class:'star','aria-pressed':String(fv),'aria-label':L.fav,title:L.fav,onclick:e=>{e.stopPropagation();const n=p.orig||p[0];if(isFav(g)){st.fav=st.fav.filter(x=>!g.ids.some(i=>P[i%VAR][0]===x))}else st.fav.push(n);save();star.setAttribute('aria-pressed',String(isFav(g)));star.textContent=isFav(g)?'★':'☆'}},fv?'★':'☆');
  const add=el('button',{class:'s',onclick:e=>{e.stopPropagation();addPlan(g.ids[0])}},L.add);
  row.append(nm,el('div',{class:'side'},star,add),ing,meta);
  if(extra)row.append(extra);
  row.addEventListener('click',()=>{const o=row.querySelector('.gr');if(o){o.remove();return}
    const t=+st.tipo,gr=el('div',{class:'gr'},el('div',{},el('span',{text:L.per(t,L.tipiS[t])})));
    for(const b of p[4])gr.append(el('div',{},el('span',{text:bn(b)}),el('span',{text:fmt1(gram(p,b,t),b)})));
    row.append(gr)});
  return row;
}

// 1. Ho comprato
const USE=B.map(()=>0);P.forEach(p=>p[4].forEach(b=>USE[b]++));
const openRep=new Set(['Latticini e formaggi','Salumi e carne','Ortofrutta']);
function renderHave(){
  const box=$('have');box.replaceChildren();const fq=norm($('hq').value.trim());
  const byR=new Map(REPS.map(r=>[r,[]]));B.forEach((b,i)=>byR.get(reparto(i)).push(i));
  const h=new Set(st.have);
  for(const[r,ids]of byR){
    const vis=ids.filter(i=>visB(i)&&(!fq||norm(B[i][0]+' '+BEN[i]).includes(fq)));if(!vis.length)continue;
    vis.sort((a,b)=>(PANTRY.has(a)-PANTRY.has(b))||((USE[b]||0)-(USE[a]||0)));
    const cnt=el('span',{class:'c'});const upd=()=>{const n=ids.filter(i=>visB(i)&&h.has(i)&&!PANTRY.has(i)).length;cnt.textContent=n||''};upd();
    const d=el('details',{class:'rep'},el('summary',{},REPI[r]+' '+(L.rep[r]||r),cnt));if(fq||openRep.has(r))d.open=true;
    d.addEventListener('toggle',()=>{if(!fq){d.open?openRep.add(r):openRep.delete(r)}});
    const t=el('div',{class:'tiles'});
    for(const i of vis){const pan=PANTRY.has(i);
      const tl=el('button',{class:'tile'+(pan?' pan':''),'aria-pressed':String(pan||h.has(i)),title:EN()?BEN[i]:B[i][0]},el('span',{class:'e','aria-hidden':'true'},icon(i)),el('span',{},bn(i)));
      tl.onclick=()=>{if(pan)return;const k=st.have.indexOf(i);if(k<0){st.have.push(i);h.add(i)}else{st.have.splice(k,1);h.delete(i)}tl.setAttribute('aria-pressed',String(h.has(i)));upd();save();renderCan()};
      t.append(tl)}
    d.append(t);box.append(d)}
}
function renderCan(){
  const h=haveSet();const ok=[],near=[];
  let all=0,alln=0;const ga=[],gna=[];
  P.forEach((p,i)=>{if(!visP(i))return;const m=missing(p,h);if(!m.length)ga.push(i);else if(m.length===1)gna.push(i)});
  const have1=new Set(ga.map(i=>keyOf(P[i][4]))),vr=variants(h,have1),inVar=new Set(vr.ok.map(id=>id%VAR));
  for(let k=gna.length;k--;)if(inVar.has(gna[k]))gna.splice(k,1);
  const near1=new Set(gna.map(i=>keyOf(P[i][4])));vr.near=vr.near.filter(id=>!near1.has(keyOf(PZ(id)[4])));
  all=groups(ga).length+groups(vr.ok).length;alln=groups(gna).length+groups(vr.near).length;
  ga.forEach(i=>{if(passF(PZ(i),'can'))ok.push(i)});gna.forEach(i=>{if(passF(PZ(i),'can'))near.push(i)});
  let go=groups(ok),gn=groups(near),gv=byTier(groups(vr.ok.filter(id=>passF(PZ(id),'can'))));gn=gn.concat(byTier(groups(vr.near.filter(id=>passF(PZ(id),'can')))));
  if(flt.can.has('fav')){go=go.filter(isFav);gv=gv.filter(isFav);gn=gn.filter(isFav)}
  $('hn').textContent=all;$('ht').textContent=L.poss(all);
  $('hs').textContent=L.with(alln);$('hero').classList.toggle('zero',!all);
  $('canT').textContent=L.can(go.length+gv.length);
  const can=$('can');can.replaceChildren();
  if(!go.length&&!gv.length)can.append(el('div',{class:'empty'},L.noCan));
  go.slice(0,60).forEach(g=>{const sb=subs(PZ(g.ids[0]),h);can.append(pizzaRow(g,sb.length?el('div',{class:'meta'},L.sub+sb.join(', ')):null))});
  if(go.length>60)can.append(el('div',{class:'empty'},L.more1(go.length-60)));
  if(gv.length){can.append(el('h3',{},L.swapT(gv.length)));
    gv.slice(0,60).forEach(g=>{const sb=subs(PZ(g.ids[0]),h),n=swapNote(g.ids[0],h);if(sb.length)n.append(' · '+L.sub+sb.join(', '));can.append(pizzaRow(g,n))});
    if(gv.length>60)can.append(el('div',{class:'empty'},L.more1(gv.length-60)))}
  $('nearT').textContent=L.near(gn.length);
  const nr=$('near');nr.replaceChildren();
  gn.slice(0,30).forEach(g=>{const m=missing(PZ(g.ids[0]),h)[0];nr.append(pizzaRow(g,el('div',{class:'meta miss'},L.miss+bn(m))))});
}
function renderCanFilt(){renderPills('can',$('canFilt'),renderCan)}
$('hgo').onclick=()=>$('canSec').scrollIntoView({behavior:'smooth'});
$('hq').addEventListener('input',renderHave);
$('clrHave').onclick=()=>{st.have=[];save();renderHave();renderCan()};

// 2. Serata
function addPlan(i){const x=st.plan.find(r=>r.i===i);if(x)x.q++;else st.plan.push({i,q:1});save();renderPlan();toast(L.added+pn(PZ(i)))}
function pool(){
  const t=+st.tipo,h=haveSet();
  const r=P.map((p,i)=>i).filter(i=>{const p=P[i];if(!visP(i))return false;if(![0,1,5].includes(p[2]))return false;
    if(st.only&&missing(p,h).length)return false;return true});
  if(!st.only)return r;
  return r.concat(variants(h,new Set(r.map(i=>keyOf(P[i][4])))).ok.filter(id=>[0,1,5].includes(PZ(id)[2])));
}
function pick(cands,chosen,cat){
  const used=new Set();chosen.forEach(i=>PZ(i)[4].forEach(b=>used.add(b)));
  const gs=groups(cands.filter(i=>(cat==null||(cat===0?PZ(i)[2]===0:PZ(i)[2]!==0))&&!chosen.some(c=>pn(PZ(c)).toLowerCase()===pn(PZ(i)).toLowerCase())));
  let best=null,bs=-1e9;
  for(const g of gs){const p=PZ(g.ids[0]);let sh=0,nw=0;
    for(const b of p[4]){if(PANTRY.has(b))continue;used.has(b)?sh++:nw++}
    if(chosen.length&&!nw)continue;
    const s=Math.log(1+g.n)*(.6+Math.random())+(chosen.length?.7*sh-.5*nw:-.3*nw);
    if(s>bs){bs=s;best=g.ids[0]}}
  return best;
}
function propose(){
  const cands=pool();const n=Math.max(1,+st.npz||1),v=Math.min(Math.max(1,+st.nvar||1),n);
  const ch=[];const nRed=Math.ceil(v*.6);
  for(let k=0;k<v;k++){let x=pick(cands,ch,k<nRed?0:1);if(x==null)x=pick(cands,ch,null);if(x==null)break;ch.push(x)}
  if(!ch.length){toast(L.none);return}
  st.plan=ch.map((i,k)=>({i,q:Math.floor(n/ch.length)+(k<n%ch.length?1:0)}));save();renderPlan();
}
function renderPlan(){
  const box=$('plan');box.replaceChildren();const t=+st.tipo;
  const tot=st.plan.reduce((a,r)=>a+r.q,0);
  $('tot').textContent=tot?L.tot(tot,t):'';
  $('nb').hidden=!tot;$('nb').textContent=tot;
  $('nlab').textContent=t==2?L.nTg:L.nPz;$('slipTipo').textContent=L.tipiS[t];
  if(!st.plan.length)box.append(el('div',{class:'empty'},L.planE));
  st.plan.forEach((r,k)=>{const p=PZ(r.i);
    const q=el('div',{class:'qty'},el('button',{'aria-label':L.minus,onclick:()=>{r.q>1?r.q--:st.plan.splice(k,1);save();renderPlan()}},'−'),el('b',{},String(r.q)),el('button',{'aria-label':L.plus,onclick:()=>{r.q++;save();renderPlan()}},'+'));
    const act=el('div',{class:'act'},el('button',{class:'s',onclick:()=>{const others=st.plan.filter((_,j)=>j!==k).map(x=>x.i);const x=pick(pool().filter(i=>i!==r.i&&pn(PZ(i))!==pn(p)),others,p[2]===0?0:1);if(x!=null){r.i=x;save();renderPlan()}else toast(L.noAlt)}},L.swap),el('button',{class:'s',onclick:()=>{st.plan.splice(k,1);save();renderPlan()}},L.rem));
    box.append(el('div',{class:'pl'},el('div',{},el('b',{},dot(p),pn(p)),el('div',{class:'ing'},pi(p)),AFTER.has(p.sw)?el('div',{class:'ing swap'},cap(low(p.sw))+L.after):null),q,act))});
  renderShop();
}
const dec=(x,d)=>{const s=String(+x.toFixed(d));return EN()?s:s.replace('.',',')};
// Quantità per una pizza
function fmt1(g,b){const oil=b===138;
  if(st.unit==='g')return g+(oil?' ml':' g');
  if(oil)return dec(Math.max(.5,Math.round(g/14.8*2)/2),1)+' tbsp';
  const o=g/28.35;return o<.1?L.pinch:dec(o,1)+' oz'}
// Quantità da comprare, arrotondata per eccesso
function fmt(g,b){const oil=b===138;
  if(st.unit==='g'){const r=Math.ceil(g/10-1e-9)*10;return r>=1000?dec(r/1000,2)+(oil?' l':' kg'):r+(oil?' ml':' g')}
  if(oil)return dec(Math.ceil(g/29.57*2-1e-9)/2,1)+' fl oz';
  const o=Math.ceil(g/28.35*2-1e-9)/2;return o>=16?dec(Math.ceil(g/453.6*10-1e-9)/10,1)+' lb':dec(o,1)+' oz'}
function shopList(){
  const t=+st.tipo,m=1+(+st.marg||0)/100,need=new Map();
  for(const r of st.plan)for(const b of PZ(r.i)[4])need.set(b,(need.get(b)||0)+gram(PZ(r.i),b,t)*r.q);
  return [...need].map(([b,g])=>[b,g*m]).sort((a,b)=>PANTRY.has(a[0])-PANTRY.has(b[0])||b[1]-a[1]);
}
function renderShop(){
  const box=$('shop');box.replaceChildren();const SL=shopList();
  if(!SL.length){box.append(el('div',{class:'hint'},L.shopE));return}
  const h=new Set(st.have);
  for(const[b,g]of SL){const pan=PANTRY.has(b);
    box.append(el('div',{class:'li'+(pan?' pan':'')},el('span',{},bn(b),el('br'),el('small',{},(pan?L.pantry:h.has(b)?L.bought:''))),el('b',{},fmt(g,b))))}
}
function shopText(){const t=+st.tipo,SL=shopList();if(!SL.length)return '';
  return `${L.evening} – ${L.tipiS[t]}: `+st.plan.map(r=>`${r.q}× ${pn(PZ(r.i))}`).join(', ')+'\n\n'+L.spesa(+st.marg||0)+':\n'+SL.map(([b,g])=>`- ${bn(b)}: ${fmt(g,b)}`).join('\n')}
$('copy').onclick=()=>{const x=shopText();if(!x)return toast(L.shopE);if(window.Android){Android.copy(x);toast(L.copied)}else navigator.clipboard.writeText(x).then(()=>toast(L.copied),()=>toast(L.copyKo))};
$('share').onclick=()=>{const x=shopText();if(!x)return toast(L.shopE);if(window.Android)Android.share(x);else $('copy').click()};
const LIM={npz:[1,200],nvar:[1,20],marg:[0,50]};
$('tipo').onchange=()=>{st.tipo=+$('tipo').value;save();renderPlan()};
for(const k in LIM){const[lo,hi]=LIM[k],c=v=>Math.min(hi,Math.max(lo,Math.round(+v)||lo));$(k).value=st[k];
  $(k).addEventListener('input',()=>{st[k]=c($(k).value);save();renderPlan()});$(k).addEventListener('change',()=>{$(k).value=st[k]})}
$('onlyHave').checked=st.only;$('onlyHave').onchange=()=>{st.only=$('onlyHave').checked;save()};
$('prop').onclick=propose;$('clrPlan').onclick=()=>{st.plan=[];save();renderPlan()};

// 3. Menu
let mSt='',lim=50;
function renderStF(){const f=$('stF');f.replaceChildren();[['',L.allS],...L.s.map((s,i)=>[String(i),s])].forEach(([v,t])=>f.append(el('button',{class:'chip','aria-pressed':String(mSt===v),onclick:()=>{mSt=v;lim=50;renderStF();renderMenu()}},t)))}
function renderMenu(){
  const q=norm($('q').value.trim()),c=$('cat').value;
  const ids=P.map((p,i)=>i).filter(i=>{const p=PZ(i);if(!visP(i))return false;if(mSt!==''&&p[1]!=mSt)return false;if(c!==''&&p[2]!=c)return false;
    if(!passF(p,'menu'))return false;
    if(q)return q.split(/\s+/).every(w=>norm(EN()?pn(p)+' '+p[0]+' '+p[4].map(b=>BEN[b]).join(' '):p[0]+' '+p[3]).includes(w));return true});
  let gs=groups(ids);if(flt.menu.has('fav'))gs=gs.filter(isFav);$('mcount').textContent=L.cnt(gs.length);
  const box=$('menu');box.replaceChildren();gs.slice(0,lim).forEach(g=>box.append(pizzaRow(g)));
  $('more').hidden=gs.length<=lim;
}
$('q').addEventListener('input',()=>{lim=50;renderMenu()});$('cat').onchange=()=>{lim=50;renderMenu()};
$('more').onclick=()=>{lim+=50;renderMenu()};

// Tab
function goTab(t){document.querySelectorAll('nav button').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.t===t)));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id==='t-'+t));scrollTo(0,0)}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>goTab(b.dataset.t));
// Tasto indietro di Android: chiude le impostazioni, poi torna alla prima scheda, poi esce (false)
window.appBack=()=>{if($('dlg').open){$('dlg').close();return true}if(!$('t-comprato').classList.contains('on')){goTab('comprato');return true}return false};

// Impostazioni e lingua
const opts=(id,list,val)=>{$(id).replaceChildren(...list.map(([v,t])=>el('option',{value:v},t)));$(id).value=val};
$('th').onclick=()=>$('dlg').showModal();$('dClose').onclick=()=>$('dlg').close();
$('sLang').onchange=()=>{st.lang=$('sLang').value;save();applyLang()};
$('sUnit').onchange=()=>{st.unit=$('sUnit').value;save();renderAll()};
$('sTh').onchange=()=>{st.th=$('sTh').value;save();applyTheme()};
const navH=()=>document.documentElement.style.setProperty('--navh',document.querySelector('nav').offsetHeight+'px');addEventListener('resize',navH);
function renderAll(){renderHave();renderCanFilt();renderCan();renderPlan();renderStF();renderPills('menu',$('mFilt'),()=>{lim=50;renderMenu()});renderMenu()}
function applyLang(){
  L=T[st.lang];document.documentElement.lang=L.lang;
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=L[e.dataset.i]);
  document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=L[e.dataset.ph]);
  document.querySelectorAll('[data-al]').forEach(e=>e.setAttribute('aria-label',L[e.dataset.al]));
  opts('tipo',L.tipi.map((x,i)=>[i,x]),st.tipo);opts('cat',[['',L.all],...L.c.map((x,i)=>[i,x])],$('cat').value);
  $('sLang').value=st.lang;opts('sUnit',[['oz',L.unitI],['g',L.unitM]],st.unit);opts('sTh',Object.entries(L.th),st.th);
  legend($('leg1'));legend($('leg2'));renderAll();navH()}
applyTheme();applyLang();
