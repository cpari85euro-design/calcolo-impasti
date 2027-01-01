// Disegni: la pizza che si compone con gli ingredienti e le icone di formaggi e salumi.
// Tutto in SVG generato qui: nessuna immagine da scaricare.
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const f1=x=>x.toFixed(1);
// Macchia irregolare dai bordi morbidi
function blob(x,y,r,rnd,w=.16,n=9,sq=1){
  const p=[];for(let i=0;i<n;i++){const a=i/n*6.283,q=r*(1-w+2*w*rnd());p.push([x+Math.cos(a)*q,y+Math.sin(a)*q*sq])}
  const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(p[n-1],p[0]),d='M'+s.map(f1);
  for(let i=0;i<n;i++)d+='Q'+p[i].map(f1)+' '+m(p[i],p[(i+1)%n]).map(f1);return d+'Z'}
const C=(x,y,r,f,o='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${o}/>`;
const D=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const S=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const dots=(rnd,r,n,q,c)=>{let s='';for(let i=0;i<n;i++){const a=rnd()*6.283,k=Math.sqrt(rnd())*r;s+=C(Math.cos(a)*k,Math.sin(a)*k,q*(.7+.6*rnd()),c)}return s};
// Forme dei condimenti, disegnate attorno a 0,0
const SH={
  slice:(r,a,b)=>C(0,0,13,b)+C(0,0,11.6,a)+dots(r,8.5,7,1.5,'#f3cdb4'),
  morta:(r,a,b)=>D(blob(0,0,16,r,.12),b)+D(blob(0,0,14.5,r,.12),a)+dots(r,10,5,1.8,'#fff1ea'),
  ham:(r,a,b)=>D(blob(0,0,16,r,.24,8,.72),a)+S('M-10,-2Q-3,-8 3,-2T12,-3',b,2.4)+S('M-8,5Q0,0 9,5',b,1.8),
  chunk:(r,a,b)=>D(blob(-4,1,7.5,r,.25,7),a)+D(blob(6,-3,6,r,.25,7),a)+C(-6,-1,1.5,b)+C(5,-4,1.3,b)+C(-2,4,1.2,b),
  cube:(r,a,b)=>[[-7,-3,20],[4,4,-25],[5,-7,50]].map(([x,y,t])=>`<g transform="translate(${x},${y})rotate(${t})"><rect x="-6" y="-3" width="12" height="6" rx="1.6" fill="${a}"/><rect x="-6" y="-.8" width="12" height="1.8" fill="${b}"/></g>`).join(''),
  fungo:(r,a,b)=>D('M-13,0C-13,-12 13,-12 13,0C13,4 6,3 4,2L4.500,10Q0,13 -4.500,10L-4,2C-6,3 -13,4 -13,0Z',b)+D('M-11,-1C-11,-9.500 11,-9.500 11,-1C9,1.500 4,.5 2.500,0L3,9Q0,10.500 -3,9L-2.500,0C-4,.5 -9,1.500 -11,-1Z',a)+S('M-7,-2Q0,-6 7,-2',b,1.2),
  oliva:(r,a,b)=>`<circle r="5.200" fill="none" stroke="${a}" stroke-width="4"/>`+S('M-5,-3Q-3,-6 0,-6',b,1),
  foglia:(r,a,b)=>D('M-14,2C-9,-10 6,-11 14,-3C8,9 -6,11 -14,2Z',a)+S('M-11,2Q0,-1 11,-2.500',b,1.3),
  rucola:(r,a,b)=>D('M-15,2L-6,-1L-8,-7L-1,-3L1,-9L6,-3Q14,-6 15,0Q13,6 6,3L2,9L-1,3L-8,7L-6,2Z',a)+S('M-15,2L11,0',b,1.2),
  verde:(r,a,b)=>D(blob(0,0,11,r,.32,9,.8),a)+S('M-9,3Q-2,-5 8,-3',b,1.6)+S('M-3,6Q2,0 7,4',b,1.3),
  cipolla:(r,a,b)=>S('M-11,5A12,12 0 0 1 11,5',a,2.6)+S('M-7,7A8,8 0 0 1 7,7',b,2.2),
  striscia:(r,a,b)=>S('M-12,4Q0,-10 12,3',a,5)+S('M-10,2Q0,-9 9,0',b,1.2,'opacity=".6"'),
  rondella:(r,a,b)=>C(0,0,11.5,a)+C(0,0,9.6,b)+dots(r,5.5,5,.9,a),
  melanz:(r,a,b)=>D(blob(0,0,16,r,.07),a)+D(blob(0,0,13.800,r,.07),b)+dots(r,9,8,1,'#a98146'),
  patata:(r,a,b)=>D(blob(0,0,12.500,r,.08),b)+D(blob(0,0,11,r,.08),a)+C(-3,-3,1.6,b)+C(4,2,1.2,b),
  stick:(r,a,b)=>[-28,18,70].map((t,i)=>`<rect x="-12" y="${-5+i*3}" width="24" height="4.600" rx="1.300" transform="rotate(${t})" fill="${a}" stroke="${b}" stroke-width=".8"/>`).join(''),
  ciliegino:(r,a,b)=>C(0,0,9.500,a)+C(0,0,7.300,b)+[0,120,240].map(t=>`<ellipse cx="0" cy="-3.600" rx="1.900" ry="2.500" fill="#f7c65a" transform="rotate(${t})"/>`).join(''),
  spicchio:(r,a,b)=>D('M-11,6Q-9,-9 0,-11Q9,-9 11,6Q0,10 -11,6Z',b)+D('M-7.500,5Q-6,-5 0,-7Q6,-5 7.500,5Q0,7 -7.500,5Z',a)+S('M0,-6L0,6',b,1.1),
  fetta:(r,a,b)=>D('M-13,-3Q0,-11 13,-3Q9,8 0,8Q-9,8 -13,-3Z',b)+D('M-11,-2.500Q0,-8 11,-2.500Q7,6 0,6Q-7,6 -11,-2.500Z',a),
  alice:(r,a,b)=>S('M-15,3Q-5,-7 4,0T16,-3',a,4.600)+S('M-14,2.500Q-5,-7 4,0T15,-3',b,1.2),
  gambero:(r,a,b)=>S('M7,-7A9,9 0 1 0 6,8',a,6.200)+S('M4,-9A9,9 0 0 0 -4,-7M-9,-3A9,9 0 0 0 -9,3M-6,7A9,9 0 0 0 0,9.500',b,1.500)+D('M5,6L12,5L10,12Z',a),
  cozza:(r,a,b)=>D('M-12,4Q-8,-11 9,-8Q14,3 2,8Q-7,10 -12,4Z',a)+D('M-7,3Q-4,-5 6,-4Q8,2 1,5Q-4,6 -7,3Z',b),
  tentacolo:(r,a,b)=>C(0,0,9.500,a)+C(0,0,6.500,b)+C(0,0,2.600,a),
  bits:(r,a,b)=>[0,1,2,3,4].map(i=>D(blob((r()-.5)*24,(r()-.5)*24,2.900,r,.3,6),i%2?a:b)).join(''),
  perle:(r,a,b)=>[0,1,2,3,4,5].map(()=>C((r()-.5)*24,(r()-.5)*24,2.900,a,`stroke="${b}" stroke-width=".7"`)).join(''),
  scaglia:(r,a,b)=>D('M-13,-3L-3,-7L12,-2L6,4L-8,5Z',a,`stroke="${b}" stroke-width="1"`),
  palla:(r,a,b)=>C(0,0,9,b)+C(-.6,-.8,7.600,a)+C(-3,-3,1.800,'#fff','opacity=".35"')
};
// [nome in data.js, forma, colore, dettaglio, quanti pezzi]
const TOP=[
  [/caciocavallo|provolone/,'melt','#f2d27a'],[/^provola affumicata|^scamorza/,'melt','#eec378'],[/^provola/,'melt','#f7dc93'],
  [/gorgonzola|erborinati/,'blu','#f6ecc9','#4f7f86'],[/^burrata/,'burrata'],[/^stracciatella/,'fili'],
  [/^ricotta salata|pecorino romano|parmigiano|grana/,'scaglia','#f8e6ab','#d9b660',5],[/ricotta|mascarpone|spalmabile|capra|feta|primosale/,'fiocchi','#fffaf0'],
  [/emmental|edamer|fontal|fontina|gouda|maasdam|asiago|caciotta|cheddar|fuso|altri formaggi/,'melt','#f7cf5f'],
  [/stracchino|brie|taleggio|camembert|tomino|mozzarella/,'melt','#fdf4dc'],
  [/fonduta|crema di pecorino|^panna|besciamella|crema di tartufo/,'crema','#f7e9bd'],
  [/piennolo|datterini|ciliegini/,'ciliegino','#c9281b','#e5533c',5],[/pomodori secchi/,'fetta','#a32a1a','#7d1d12',5],[/pomodori freschi/,'ciliegino','#cf2f20','#ea6247',4],
  [/salame piccante|soppressata/,'slice','#c23a22','#8f2414',7],[/salame|finocchiona/,'slice','#b9544c','#8c3a35',6],[/mortadella/,'morta','#eeb0a4','#dd8f83',4],
  [/coppa|lonza|pastrami|roast/,'slice','#a8473f','#7c2f2a',5],[/wurstel/,'rondella','#b5512f','#e79a78',7],
  [/crudo|speck|bresaola|culatello|cavallo/,'ham','#b8463c','#f0c4b4',5],[/cotto|cotta|tacchino|foresta/,'ham','#eba79b','#f9d9cf',5],
  [/salsiccia/,'chunk','#a9604a','#e4b49c',7],[/nduja/,'chunk','#b82a16','#e8623d',6],[/lardo/,'ham','#f7e6dc','#e5b9ab',4],
  [/pancetta|guanciale|cicoli/,'cube','#b34a3c','#f6d6c4',7],[/porchetta|pulled|kebab|genovese|tartare|carne|ragù|cotoletta/,'chunk','#8f5136','#c98d66',7],[/polpette/,'palla','#93522f','#6f3a1f',6],
  [/alici|sardine|sgombro/,'alice','#8c6a55','#d9c4ae',5],[/tonno|baccalà|surimi|pesce spada|altro pesce/,'chunk','#dba98e','#f3d6c4',6],[/gamber/,'gambero','#ef8159','#fbc2a4',5],
  [/salmone/,'ham','#f08a5d','#fbd0b5',5],[/cozze/,'cozza','#2b2f3a','#f0a04b',5],[/calamari/,'oliva','#f3e4cf','#cdb08c',7],[/polpo/,'tentacolo','#8e3f5c','#f3d9dc',6],[/bottarga/,'bits','#d9822b','#b5631a',3],
  [/porcini/,'fungo','#ead2a8','#8a5a33',5],[/funghi/,'fungo','#f4e7d2','#a98462',6],[/tartufo/,'rondella','#3b2c22','#8d7560',4],
  [/melanzan/,'melanz','#4b2350','#dcbd85',4],[/fiori di zucca/,'foglia','#f3a62b','#c97b12',5],[/zucchin/,'rondella','#3f7d35','#dce8ae',6],[/^zucca/,'spicchio','#f0952f','#cf711a',5],
  [/patatine/,'stick','#f6cf5c','#d9a02e',5],[/patate/,'patata','#f7dd8d','#d9aa4a',6],[/crusco/,'striscia','#8e1f17','#c14b3c',5],[/^peperoni/,'striscia','#dc3a22','#f7a13c',6],
  [/rossa \/ di tropea/,'cipolla','#8e3a72','#c98ab5',6],[/cipolla/,'cipolla','#f3e6c8','#d9b98a',6],[/radicchio/,'verde','#7c2146','#f0d6dd',5],
  [/rucola|insalata/,'rucola','#4c9238','#2f6a24',6],[/friarielli|scarola|cicoria|spinaci|bietole|cavolo nero|foglia/,'verde','#2f6b2c','#79a85a',6],[/broccoli/,'verde','#4f8f35','#a6cc78',5],
  [/asparagi|fagiol|sedano|finocchi$/,'striscia','#6fa342','#cfe3a0',5],[/carciof/,'spicchio','#c9c98a','#7d8a45',5],[/jalape/,'oliva','#4c8f2e','#a9d17c',7],
  [/mais/,'perle','#f8cb3a','#d99c12',4],[/piselli|capperi/,'perle','#6f9440','#48662a',4],[/ceci/,'perle','#d9b06c','#a97f3f',4],[/taggiasche|olive nere/,'oliva','#2d2430','#7a6a80',7],[/^olive/,'oliva','#7c8a34','#c3cd83',7],
  [/verdur|sottaceti|carot/,'striscia','#e58a2c','#fbd19b',5],[/cavolfiore|crauti/,'verde','#efe6c3','#c6b77d',5],[/uova/,'uovo'],
  [/pesto/,'salsa','#4f8a2f'],[/glassa|bbq/,'salsa','#3a1d17'],[/maionese|salse/,'salsa','#fbeec2'],[/senape|miele|mostarda/,'salsa','#dfa020'],[/ketchup/,'salsa','#b5210f'],[/nocciole \(|crema di nocciole|cioccolato|pizza dolce/,'salsa','#5a3019'],
  [/pistacch/,'bits','#8fae45','#5f7d28',5],[/noci|nocciole|mandorle|pinoli|semi/,'bits','#c9985a','#8d5f2f',5],
  [/ananas/,'spicchio','#fbd84b','#e0a81e',5],[/pere|mele|frutta|agrumi/,'fetta','#f7ecb5','#c9b84c',5],[/fichi/,'fetta','#b5485f','#5f2c4f',5],
  [/^basilico/,'foglia','#3f8f3a','#266325',3],[/^aglio/,'bits','#fbf3dd','#e0cf9f',2],[/^origano|erbe|rosmarino|prezzemolo|salvia/,'bits','#3f6f2f','#5f9444',3],[/^peperoncino/,'bits','#c4200f','#e2492f',2]
];
const topOf=B.map(b=>{const n=b[0].toLowerCase();return TOP.find(t=>t[0].test(n))||null});
// ids: ingredienti (posizioni in B). seed: stessa pizza, stesso disegno
function pizzaSVG(ids,seed=1){
  const r=rng(seed*7919+13),red=ids.some(b=>B[b][1]==='Pomodoro'&&/^pomodoro/i.test(B[b][0]));
  const ts=[...new Set(ids)].map(b=>topOf[b]).filter(Boolean),is=(...k)=>ts.filter(t=>k.includes(t[1]));
  let s=D(blob(0,3,96,r,.012,14),'#000','opacity=".14"')+D(blob(0,0,95,r,.014,14),'#c67f38')+D(blob(0,-1,91,r,.014,14),'#e6ab5e');
  for(let i=0;i<13;i++){const a=i/13*6.283+r()*.3,q=86+r()*3;s+=`<ellipse cx="${f1(Math.cos(a)*q)}" cy="${f1(Math.sin(a)*q)}" rx="${f1(3+r()*4)}" ry="${f1(1.500+r()*2)}" transform="rotate(${f1(a*57.3+90)} ${f1(Math.cos(a)*q)} ${f1(Math.sin(a)*q)})" fill="#8a4a1c" opacity="${f1(.25+r()*.4)}"/>`}
  const cr=is('crema')[0];
  s+=D(blob(0,0,81,r,.022,16),red?'#a92a17':'#dcae66')+D(blob(0,0,78,r,.022,16),cr?cr[2]:red?'#cf3d22':'#f4dca2');
  // posti a spirale: vicini al centro e verso il bordo, senza ammucchiarsi
  const spot=(k,n,R,o)=>{const q=R*Math.sqrt((k+.5)/n),a=k*2.39996+o;return[Math.cos(a)*q+(r()-.5)*5,Math.sin(a)*q+(r()-.5)*5]};
  const ml=is('melt','blu').slice(0,3);let k=0;const nm=ml.length?10:0,off=r()*6;
  for(;k<nm;k++){const t=ml[k%ml.length],[x,y]=spot(k,nm,66,off),R=13+r()*9;
    s+=D(blob(x,y,R+1.500,r,.2),'#d9a24a','opacity=".35"')+D(blob(x,y,R,r,.2),t[2]);
    if(t[1]==='blu')for(let j=0;j<5;j++)s+=D(blob(x+(r()-.5)*R*1.3,y+(r()-.5)*R*1.3,2,r,.4,6),t[3])}
  for(const t of is('salsa').slice(0,2)){const y0=r()*8;s+=S('M-62,'+f1(-28+y0)+'Q-40,-62 -22,-30T14,-30T52,-34M-70,'+f1(8+y0)+'Q-48,-20 -26,8T18,8T68,4M-50,'+f1(42+y0)+'Q-32,20 -12,42T26,42T54,34',t[2],5.500,'opacity=".92"')}
  const its=ts.filter(t=>SH[t[1]]).slice(0,8),big=its.filter(t=>t[1]!=='bits'),cut=big.length>5?.55:big.length>3?.72:big.length===1?1.5:1,list=[];
  const cnt=its.map(t=>t[1]==='bits'?t[4]:Math.max(2,Math.round(t[4]*cut)));
  for(let j=0;cnt.some(c=>c>j);j++)its.forEach((t,i)=>{if(cnt[i]>j)list.push(t)});
  const o2=r()*6;list.forEach((t,j)=>{const[x,y]=spot(j,list.length,68,o2),z=(big.length>4?.92:1.12)*(.92+r()*.18);
    s+=`<g transform="translate(${f1(x)},${f1(y)})rotate(${Math.round(r()*360)})scale(${z.toFixed(2)})">${SH[t[1]](r,t[2],t[3])}</g>`});
  for(const t of is('fiocchi').slice(0,1))for(let j=0;j<7;j++){const[x,y]=spot(j,7,58,o2+1.7);s+=D(blob(x,y+1.500,7.500,r,.2),'#cbb488','opacity=".5"')+D(blob(x,y,7.500,r,.2),t[2])}
  if(is('fili').length)for(let j=0;j<6;j++){const[x,y]=spot(j,6,56,o2+.9);s+=S(`M${f1(x-11)},${f1(y)}q6,-9 11,0t11,0M${f1(x-8)},${f1(y+6)}q5,-7 9,0t8,-1`,'#fffdf6',4.600)}
  if(is('burrata').length)s+=D(blob(0,3,25,r,.05),'#b99a62','opacity=".5"')+D(blob(0,0,24,r,.05),'#fffdf6')+S('M-7,-9Q0,-15 7,-9M-9,3Q0,-4 10,2',"#e2d6bc",2.200);
  if(is('uovo').length){const b=is('burrata').length?[34,28]:[0,0];s+=D(blob(b[0],b[1],23,r,.12),'#fffaf0')+C(b[0],b[1],10,'#f6a51c')+C(b[0]-3,b[1]-3,2.500,'#ffe09a')}
  return `<svg viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">${s}</svg>`}

// Icone dei reparti dove l'emoji è sempre la stessa: ogni formaggio e salume ha forma e colore suoi
const IC={
  spicchio:(a,b,x)=>D('M4,27L25,10Q40,12 44,24L44,37L4,38Z',b)+D('M4,27L25,10Q40,12 44,24Z',a)+D('M4,27H41V37L4,38Z',a)+S('M4,27H41',"#00000022",1.200)+(x==='h'?C(14,32.500,2.400,'#0000002e')+C(25,31.500,3,'#0000002e')+C(34,34,2,'#0000002e')+C(27,19,2.400,'#0000002e'):x==='b'?D(blob(13,32,2.600,rng(3),.4,6),'#4a7d86')+D(blob(23,33.500,3,rng(5),.4,6),'#4a7d86')+D(blob(33,31,2.700,rng(8),.4,6),'#4a7d86')+D(blob(27,19,2.800,rng(9),.4,6),'#4a7d86'):x==='g'?dots(rng(4),0,0,0,'')+[10,17,24,31,37].map((q,i)=>C(q,31+(i%2)*3,.9,'#00000030')).join(''):''),
  bufala:(a,b)=>D('M3,37Q14,33 24,35T45,37Q42,45 24,45Q6,45 3,37Z','#dfeaf0')+D('M24,3Q45,3 45,23Q45,41 24,41Q3,41 3,23Q3,3 24,3Z',b)+D('M24,4.500Q43,4.500 43,22Q43,38 23,38Q5,38 5,23Q5,4.500 24,4.500Z',a)+S('M18,8Q24,13 31,8',b,1.800)+S('M10,19Q12,12 18,11',b,1.800)+D('M37,31Q42,38 37,42Q32,38 37,31Z','#a9cbdc'),
  palla:(a,b)=>D('M24,8Q42,8 42,26Q42,41 24,41Q6,41 6,26Q6,8 24,8Z',b)+D('M24,8Q40,8 40,24Q40,38 23,38Q7,38 7,25Q7,8 24,8Z',a)+S('M13,20Q16,13 23,12.500','#ffffff',2.400,'opacity=".8"'),
  burrata:(a,b)=>D('M24,14Q43,16 42,29Q41,41 24,41Q7,41 6,29Q5,16 24,14Z',b)+D('M24,14Q41,16 40,27Q39,38 24,38Q8,38 8,27Q7,16 24,14Z',a)+D('M24,15Q15,6 19,5Q24,8 29,5Q33,6 24,15Z',a,`stroke="${b}" stroke-width="1.200"`)+S('M20,14H28','#5f8f3f',2.400),
  pera:(a,b)=>D('M24,4Q30,4 29,11Q41,18 40,30Q39,43 24,43Q9,43 8,30Q7,18 19,11Q18,4 24,4Z',b)+D('M24,5Q28.500,5 27.500,12Q37.500,18 36.500,29Q35.500,39 23,39Q10.500,39 10,29Q9.500,18 20,12Q19.500,5 24,5Z',a)+S('M18.500,12.500Q24,15 29.500,12.500','#8a6a3a',1.900)+S('M15,27Q16,21 20,18.500','#ffffff',2.200,'opacity=".6"'),
  ciotola:(a,b)=>D('M7,23Q12,8 20,14Q26,6 32,14Q40,12 41,23Z',a,`stroke="${b}" stroke-width="1.200"`)+D('M4,22H44Q43,40 24,40Q5,40 4,22Z','#4f86a8')+D('M4,22H44L43.500,26H4.500Z','#79abc8'),
  forma:(a,b)=>D('M5,22V31Q5,40 24,40Q43,40 43,31V22Z',b)+`<ellipse cx="24" cy="21" rx="19" ry="9" fill="${a}" stroke="${b}" stroke-width="1.200"/>`+D('M24,21L41,18Q44,22 39,26Z','#fff3cf'),
  panetto:(a,b)=>D('M5,20L30,12L44,18V31L19,40L5,33Z',b)+D('M5,20L30,12L44,18L19,27Z',a)+D('M5,20L19,27V40L5,33Z',a,'opacity=".75"'),
  fetta:(a,b,x)=>C(24,24,19,b)+C(24,24,16.800,a)+(x==='m'?[[16,18],[29,15],[33,27],[20,31],[25,24]].map(q=>C(q[0],q[1],2.500,'#fff1ea')).join(''):x==='c'?D(blob(24,24,8,rng(3),.35),'#f6d3c2','opacity=".85"')+D(blob(24,24,4,rng(6),.3),a):[[15,17],[24,13],[32,18],[34,28],[26,24],[17,27],[23,34],[13,23],[30,33]].map(q=>C(q[0],q[1],1.700,'#f8d9c6')).join('')),
  prosciutto:(a,b)=>D('M6,26Q6,10 24,8Q43,8 43,24Q42,39 25,40Q8,41 6,26Z',b)+D('M9.500,26Q10,13 24,11.500Q39,11.500 39,24Q38,35 25,36Q11,37 9.500,26Z',a)+S('M16,19Q23,15 27,21T35,22M15,28Q22,24 28,30',b,1.900),
  tranci:(a,b)=>[8,19,30].map(y=>`<path d="M5,${y+3}Q14,${y-3} 24,${y+3}T43,${y+2}V${y+9}Q34,${y+13} 24,${y+10}T5,${y+10}Z" fill="${a}"/><path d="M5,${y+5.500}Q14,${y} 24,${y+5.500}T43,${y+4.500}V${y+6.500}Q34,${y+10} 24,${y+7.500}T5,${y+7.500}Z" fill="${b}"/>`).join(''),
  salsiccia:(a,b)=>S('M9,14Q12,37 38,33',b,13.500)+S('M9,14Q12,37 38,33',a,11)+S('M10,17Q14,31 32,31','#ffffff',1.800,'opacity=".45"')+S('M8.500,7L9,10M42,32.500L45,32',b,2.400)
};
const ICT=[
  [/mozzarella di bufala/,'bufala','#ffffff','#b9c7cc'],[/^mozzarella/,'palla','#fffdf5','#d9cdb4'],[/^burrata/,'burrata','#fffdf5','#cfc2a6'],[/^provola affumicata/,'pera','#d99a4e','#9a5f24'],[/^scamorza/,'pera','#e8b870','#b57f38'],[/^provola/,'pera','#f8e3a4','#cfa94e'],[/caciocavallo/,'pera','#eec75f','#b98a24'],[/provolone/,'pera','#f3d277','#a9812c'],
  [/ricotta salata/,'forma','#fffaf0','#cdbfa5'],[/panna|besciamella|ricotta|stracciatella|mascarpone|spalmabile/,'ciotola','#fffdf6','#d9ccb0'],[/fonduta|crema di pecorino/,'ciotola','#f8dc85','#cfa53d'],
  [/gorgonzola/,'spicchio','#f8efcf','#cdb98a','b'],[/erborinati/,'spicchio','#e9e6d3','#8f9a8c','b'],[/parmigiano/,'spicchio','#f3d98c','#a8742a','g'],[/grana/,'spicchio','#f8e7ae','#c99a45','g'],[/pecorino/,'spicchio','#fdf3d2','#3a322b','g'],
  [/emmental/,'spicchio','#f9dc7a','#d9a93a','h'],[/maasdam/,'spicchio','#f9d56a','#d9862a','h'],[/edamer/,'spicchio','#f8d870','#c62f20'],[/gouda/,'spicchio','#f6c653','#d98b1e'],[/fontal/,'spicchio','#f8dc8c','#a5502c'],[/fontina/,'spicchio','#f3cd78','#7d5630'],[/asiago/,'spicchio','#f7e2a0','#c08f47','g'],[/cheddar/,'spicchio','#f29a35','#c9701a'],
  [/brie|camembert|tomino/,'forma','#fffaf0','#d6cab2'],[/caciotta|primosale/,'forma','#f8e8b4','#cfae62'],[/taleggio/,'panetto','#e9ae74','#c07f45'],[/stracchino|feta|capra/,'panetto','#fffdf6','#d3c8b0'],[/fuso/,'panetto','#f8c94e','#d99a22'],
  [/mortadella/,'fetta','#f0b3a8','#d98a7e','m'],[/salame piccante/,'fetta','#c8371f','#8a2010'],[/soppressata/,'fetta','#a8362a','#6f1f18'],[/salame|finocchiona/,'fetta','#bf5a50','#8a3a33'],[/coppa|culatello/,'fetta','#b0453d','#7c2c27','c'],[/lonza|pastrami|roast/,'fetta','#c46a5e','#8d463c','c'],
  [/crudo/,'prosciutto','#c2483c','#f5d3c4'],[/speck/,'prosciutto','#9f3a33','#5f3a2a'],[/bresaola|cavallo$/,'prosciutto','#8a2430','#641721'],[/cotto|cotta/,'prosciutto','#f2b0a4','#fbe0d6'],[/tacchino/,'prosciutto','#f3d5c0','#dfb091'],[/foresta/,'prosciutto','#a84a42','#33241f'],
  [/pancetta/,'tranci','#c2503f','#fae0d0'],[/guanciale/,'tranci','#f5d8c8','#b5483a'],[/lardo/,'tranci','#fff3ea','#e8bfae'],[/porchetta/,'tranci','#d9a07a','#8a4f2a'],
  [/wurstel/,'salsiccia','#d9744a','#a84a26'],[/salsiccia/,'salsiccia','#b8584a','#7f3228'],[/nduja/,'salsiccia','#cc2f16','#8a1a0a']
];
const artOf=B.map(b=>{if(!/^(Latticini|Formaggi|Basi e creme|Salumi)$/.test(b[1]))return null;const n=b[0].toLowerCase(),t=ICT.find(t=>t[0].test(n));return t?`<svg viewBox="0 0 48 48" aria-hidden="true">${IC[t[1]](t[2],t[3],t[4])}</svg>`:null});

// Icona di un ingrediente nell'elenco: formaggi e salumi hanno la loro, gli altri usano lo stesso disegno che va sulla pizza
const VASO=(c,t)=>D('M13,14H35V37Q35,43 29,43H19Q13,43 13,37Z','#e9ddc6')+D('M15,20H33V37Q33,41 29,41H19Q15,41 15,37Z',c)+D('M12,7H36V14H12Z',t||'#8a5a33');
const BOTT=c=>D('M20,3H28V13Q35,17 35,25V41Q35,45 31,45H17Q13,45 13,41V25Q13,17 20,13Z','#d9cfb8')+D('M15.500,25Q16,19 24,17Q32,19 32.500,25V40Q32.500,42.500 30,42.500H18Q15.500,42.500 15.500,40Z',c)+D('M19.500,2H28.500V7H19.500Z','#6b4a2e');
const POMO=()=>D('M24,12Q43,8 42,26Q41,43 24,43Q7,43 6,26Q5,8 24,12Z','#cf3320')+S('M12,22Q14,16 19,15.500','#ffffff',2.200,'opacity=".55"')+D('M24,14L14,11L22,9L24,3L27,9L35,10Z','#3f8f3a');
const ICX=[[/cipolla/,n=>{const v=/rossa/.test(n);return D('M24,5Q26,13 34,17Q43,23 41,32Q38,42 24,43Q10,42 7,32Q5,23 14,17Q22,13 24,5Z',v?'#8e3a72':'#d99a4a',`stroke="${v?'#65264f':'#a86d28'}" stroke-width="1.500"`)+S('M24,13Q12,24 18,42M24,13V42M24,13Q36,24 30,42',v?'#c98ab5':'#f3cf94',1.600)}],[/^calamari/,()=>[[17,18,11],[32,27,10],[17,35,8]].map(([x,y,q])=>C(x,y,q,'none',`stroke="#c9a27c" stroke-width="7"`)+C(x,y,q,'none',`stroke="#fdf3e6" stroke-width="4.500"`)).join('')],[/^carote/,()=>D('M15,13Q25,8 32,16Q38,26 40,45Q22,38 14,26Q10,18 15,13Z','#ee8a2c')+S('M19,20L25,18M22,28L31,25M29,35L35,33','#c4661a',1.600)+S('M17,13Q10,10 8,4M18,12Q16,6 18,2M15,15Q8,16 3,13','#3f8f3a',3)],[/^peperoni/,()=>D('M24,12Q32,7 39,13Q45,21 39,34Q36,44 29,43Q24,41 19,43Q12,44 9,34Q3,21 9,13Q16,7 24,12Z','#dc3a22')+S('M24,13Q20,26 23,41M13,18Q11,24 13,31','#f58a6c',2)+S('M24,12Q24,6 29,3','#3f8f3a',4.500)],[/^broccoli/,()=>D('M19,26H29L32,44H16Z','#a6cc78')+[[14,20],[24,13],[34,20],[24,23]].map(([x,y])=>D(blob(x,y,10,rng(x+y),.14),'#4f8f35')).join('')+dots(rng(5),0,0,0,'')],[/san marzano/,()=>D('M24,8Q36,9 34,26Q32,44 24,45Q16,44 14,26Q12,9 24,8Z','#c62b1c')+S('M19,18Q18,24 19.500,30','#ffffff',2,'opacity=".5"')+D('M24,11L15,9L22,7L24,2L27,7L33,8Z','#3f8f3a')],[/^pomodoro/,POMO],[/olio al tartufo/,()=>BOTT('#8d7a3c')],[/olio piccante/,()=>BOTT('#cf5a22')],[/^olio|colatura/,()=>BOTT('#b9a62e')],[/^pepe$/,()=>VASO('#3d342d','#2a1f17')],[/^sale$/,()=>VASO('#ffffff','#6c8aa0')],[/paprika/,()=>VASO('#c43a1c')],[/curry|zafferano/,()=>VASO('#e8a81e')],[/^peperoncino/,()=>S('M12,14Q16,36 38,38','#c9281b',9)+S('M14,17Q19,32 32,35','#f0705a',2)+S('M11,12Q9,7 13,4','#3f8f3a',3.400)],[/^aglio/,()=>D('M24,4Q27,13 34,18Q43,26 38,36Q34,43 24,43Q14,43 10,36Q5,26 14,18Q21,13 24,4Z','#fbf5e6','stroke="#cdbb98" stroke-width="1.600"')+S('M24,14V41M17,20Q13,32 18,41M31,20Q35,32 30,41','#d9c8a6',1.500)],[/miele/,()=>VASO('#e5a01c')],[/crema di nocciole|cioccolato/,()=>VASO('#5a3019')],[/ketchup/,()=>BOTT('#b5210f')],[/bbq|glassa/,()=>BOTT('#3a1d17')],[/senape|mostarda/,()=>VASO('#dfa020')],[/maionese|salse/,()=>VASO('#f6e6b0')],[/pesto/,()=>VASO('#4f8a2f')],[/tartufo/,()=>VASO('#6d5a48')],[/zucchero/,()=>VASO('#fffaf5','#d98b9b')],[/uova/,()=>D('M24,4Q39,18 38,30Q37,44 24,44Q11,44 10,30Q9,18 24,4Z','#f3dcc0','stroke="#cfae86" stroke-width="1.500"')]];
function icona(i){
  if(artOf[i])return artOf[i];const n=B[i][0].toLowerCase(),a=ICX.find(x=>x[0].test(n));
  if(a)return `<svg viewBox="0 0 48 48" aria-hidden="true">${a[1](n)}</svg>`;
  const t=topOf[i],r=rng(i*31+7);
  return t&&SH[t[1]]?`<svg viewBox="-18 -18 36 36" aria-hidden="true">${SH[t[1]](r,t[2],t[3])}</svg>`:`<svg viewBox="0 0 48 48" aria-hidden="true">${VASO(t&&t[2]||'#c9a46a')}</svg>`}

// La vaschetta piena vista dall'alto. Diventa un'immagine una volta sola e si riusa
// Nella vaschetta ogni ingrediente ha il suo aspetto anche quando sulla pizza usa lo stesso disegno di altri
const VT=[[/^colatura|^olio/,'icona'],[/^ragù/,'onde','#8a3a22','#c9724e'],[/^genovese/,'onde','#a8713f','#e2b884'],[/pulled/,'striscia','#9a5a36','#cf9a70'],[/kebab/,'fetta','#a06a42','#6d4226'],[/cotoletta/,'patata','#dc9a3e','#a86a20'],[/tartare/,'chunk','#a82c2c','#d8605a'],
  [/baccalà/,'chunk','#f4ece0','#d5c6b0'],[/surimi/,'stick','#fbf3ee','#e0523c'],[/pesce spada/,'ham','#f1d9cc','#d9a893'],[/sgombro/,'alice','#4f6c80','#c9d6dc'],[/sardine/,'alice','#8d9aa3','#e3e9ec'],
  [/spinaci/,'foglia','#2b6a30','#5f9c4c'],[/scarola/,'verde','#8fb551','#e3edb4'],[/cicoria/,'striscia','#4c8436','#b9d39a'],[/cavolo nero/,'foglia','#23443a','#5d8571'],[/bietole/,'verde','#2f7a3a','#f0e2e2'],[/insalata/,'verde','#79ac3f','#cfe59a'],
  [/fagiol/,'perle','#b3572f','#7d3518'],[/sedano/,'spicchio','#bcd68a','#6f9f42'],[/finocchi$/,'cipolla','#dfe8c4','#9dba72'],[/verdure grigl/,'rondella','#5b3f28','#b88a4a'],[/^noci/,'chunk','#b98850','#7c5228'],[/^nocciole/,'palla','#c48a4e','#8a5526'],[/mandorle/,'foglia','#e2c08d','#a9793f'],[/pinoli/,'perle','#f1ddab','#c9a562'],
  [/capperi/,'perle','#7d8f4a','#4a5a26'],[/crema di tartufo/,'onde','#5b4a3c','#a08a74'],[/mostarda/,'chunk','#e09a24','#f6cf6a'],[/^pere/,'fetta','#f3efc6','#a9b84c'],[/^mele/,'fetta','#fbf3d2','#c23a2c'],[/agrumi/,'rondella','#e9b820','#fbeb9a'],[/salvia/,'foglia','#8aa687','#c4d4bf'],[/prezzemolo/,'verde','#3f8a35','#8fc474'],[/rosmarino/,'alice','#4a6e4a','#8fb08a']];
const _v=new Map();
function vascaImg(i){
  if(_v.has(i))return _v.get(i);
  const n=B[i][0].toLowerCase(),t=VT.find(x=>x[0].test(n))||topOf[i],r=rng(i*13+5),k=t&&t[1],icx=ICX.find(x=>x[0].test(n));let s='',bg='#c9b48c';
  const fondo=c=>{bg=c},g=(x,y,z,a,q)=>`<g transform="translate(${f1(x)},${f1(y)})rotate(${Math.round(a)})scale(${z})">${q}</g>`;
  const onde=(c,l,o)=>{fondo(c);for(let j=0;j<6;j++)s+=S(`M${f1(-8+r()*18)},${f1(6+j*14)}q20,-9 42,0t48,-1`,l,3,`opacity="${o}"`)};
  const sparsi=(m,z,f)=>{for(let j=0;j<m;j++){const x=(j*.754878%1)*118-4+(r()-.5)*8,y=(j*.56984%1)*86-4+(r()-.5)*8;s+=g(x,y,z,r()*360,f())}};
  const file=(q,z,cx,ry)=>{for(let y=0;y<ry;y++)for(let x=0;x<cx;x++)s+=g((x+.5)*110/cx+(y%2?4:-4)-24*z+(r()-.5)*3,(y+.5)*78/ry-24*z+(r()-.5)*3,z,0,q)};
  if(/^pomodoro \(|fichi/.test(n)&&k!=='fetta')onde('#c9341d','#ef6a4c',.55);
  else if(k==='onde')onde(t[2],t[3],.6);
  else if(k==='crema'||k==='salsa')onde(t[2]||'#f7e9bd',/^#(f|e)/.test(t[2])?'#b98f3e':'#ffffff',.32);
  else if(k==='fiocchi'||k==='fili'){fondo('#d9ccb0');for(let j=0;j<30;j++){const x=(j*.754878%1)*116-3,y=(j*.56984%1)*84-3;s+=k==='fili'?S(`M${f1(x-14)},${f1(y)}q8,-11 14,0t14,0`,'#cfc09c',8)+S(`M${f1(x-14)},${f1(y-1)}q8,-11 14,0t14,0`,'#fffdf6',6):D(blob(x,y+2,11,r,.2),'#cbb993')+D(blob(x,y,10.5,r,.2),t[2])}}
  else if(artOf[i]){fondo('#efe6d2');file(artOf[i].replace(/^<svg[^>]*>|<\/svg>$/g,''),/cott|cotta|crudo|affumicato|speck|bresaola/.test(n)&&!/provola/.test(n)?1.12:.9,3,3)}
  else if(k&&SH[k]&&!(icx&&(k==='bits'&&!/tartufo/.test(n)||/carote/.test(n)))){fondo(t[3]||t[2]);s+='<rect width="110" height="78" fill="#000" opacity=".28"/>';sparsi(k==='bits'||k==='perle'?46:38,1.15,()=>SH[k](r,t[2],t[3]))}
  else if(icx){fondo('#d8d2c4');file(icx[1](n),.9,3,/carote|aglio|uova|peperoncino/.test(n)?3:1)}
  else{fondo('#e0d4ba');file(icona(i).replace(/^<svg[^>]*>|<\/svg>$/g,''),.8,3,2)}
  const u='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 78" width="220" height="156" preserveAspectRatio="xMidYMid slice"><rect width="110" height="78" fill="${bg}"/>${s}</svg>`);
  _v.set(i,u);return u}
