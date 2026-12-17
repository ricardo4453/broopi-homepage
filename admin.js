/* Broopi admin dashboard (design preview). Sample marketplace data, generated the same way on every load. */
{
const {$,$$,esc,inr,pic,ic,toast,addDays,today,iso,STAYS,quote,OFFERS}=B;
const u=B.user();
if(!u){location.replace('login.html?next=admin.html')}
else{

/* ---------- helpers ---------- */
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(_){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const A=Object.assign({newtk:[],role:'super',ovr:{},prop:{},onb:{},bk:{},cust:{},tk:{},offers:[],ofst:{},po:{},txp:{},disp:{},audit:[],flags:{},feat:{},list:{},newst:[],sl:{}},LS('broopi-admin',{}));
const saveA=()=>put('broopi-admin',A);
if(A.comm||A.pb){delete A.comm;delete A.pb;saveA()} /* old 15% rule and weekly batches, replaced by the payment specification */
const OWN=()=>Object.assign({bk:{},blocks:{},price:{},hist:[],reqs:[],changes:[],tickets:[],docs:[],team:[],audit:[]},LS('broopi-owner',{}));
const D=n=>addDays(today,n);
const sd=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const wd=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const dy=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const tm=ts=>new Date(ts).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});
const ago=ts=>{const m=Math.round((Date.now()-ts)/6e4);return m<1?'just now':m<60?`${m} min ago`:m<1440?`${Math.round(m/60)} h ago`:m<2880?'yesterday':sd(new Date(ts))};
const nights=(a,b)=>Math.round((b-a)/864e5);
const ini=n=>String(n).split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
const first=n=>String(n).split(' ')[0];
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const ME=`${u.first} ${u.last||''}`.trim();
function rng(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- roles ---------- */
const ROLES={super:'Super Admin',ops:'Operations Admin',ver:'Verification Executive',fin:'Finance Admin',sup:'Customer Support',mkt:'Marketing Admin'};
const MODS=[['dash','home','Dashboard','Overview'],['props','building','Properties','Supply'],['onb','shield','Onboarding','Supply'],['avail','cal','Availability','Supply'],
 ['bookings','bag','Bookings','Demand'],['customers','users','Customers','Demand'],['owners','key','Owners','Demand'],['messages','chat','Messages','Care'],['tickets','help','Tickets & disputes','Care'],
 ['txns','card','Payments','Finance'],['taxes','doc','Taxes','Finance'],['comm','rupee','Commission','Finance'],['payouts','wallet','Owner Payouts','Finance'],['invoices','doc','Invoices','Finance'],['recon','bars','Reconciliation & Reports','Finance'],['offers','gift','Offers','Growth'],['reports','trend','Reports','Growth'],['settings','gear','Settings','System']];
const PERM={super:Object.fromEntries(MODS.map(m=>[m[0],'e'])),
 ops:{dash:'e',props:'e',onb:'e',avail:'e',bookings:'e',customers:'e',owners:'e',messages:'e',tickets:'e',reports:'v',settings:'v'},
 ver:{dash:'v',onb:'e',props:'v'},
 fin:{dash:'e',bookings:'v',customers:'v',owners:'v',txns:'e',taxes:'e',comm:'e',payouts:'e',invoices:'e',recon:'e',reports:'e',settings:'v'},
 sup:{dash:'v',bookings:'v',customers:'v',owners:'v',messages:'e',tickets:'e'},
 mkt:{dash:'v',offers:'e',reports:'v'}};
const can=(m,l='v')=>{const p=PERM[A.role][m];return l==='v'?!!p:p==='e'};
const pii=()=>A.role==='super'||A.role==='ops';
const nameOf=n=>A.role==='mkt'?`${first(n)} ${String(n).split(' ')[1]?.[0]||''}.`:n;
const acc=n=>B.owners().find(x=>x.n===n&&x.phone); /* registered owners have real contact details */
const phoneOf=n=>{const h=String(hash(n));let p=`9${h.padEnd(9,'7').slice(0,4)} ${h.padEnd(9,'3').slice(4,9)}`;const ac=acc(n),ph=ac?ac.phone:n===ME?u.phone:'';if(ph){const d=ph.replace(/\D/g,'').slice(-10);p=`${d.slice(0,5)} ${d.slice(5)}`}return pii()?`+91 ${p}`:`+91 ${p.slice(0,2)}••• •••${p.slice(-2)}`};
const mailOf=n=>{const ac=acc(n),m=ac?ac.email:n===ME&&u.email?u.email:`${first(n).toLowerCase()}.${(String(n).split(' ')[1]||'guest').toLowerCase()}@gmail.com`;return pii()?m:m.replace(/^(.).*?@/,'$1•••@')};
const log=(what,ent='')=>{A.audit.unshift({what,ent,at:Date.now(),by:`${first(ME)} (${ROLES[A.role]})`});A.audit=A.audit.slice(0,80);saveA()};
const deny=(m='this action')=>toast(`${ROLES[A.role]} can't do ${m}. Switch the preview role from your account menu (top right).`);

/* ---------- owners + properties ---------- */
let OWNERS=B.owners().map(o=>[o.id,o.n]);
const reOwn=()=>{OWNERS=B.owners().map(o=>[o.id,o.n])},OW1=OWNERS[0][1]; /* OW1: the sample owner behind owner.html */
const OMAP={'courtyard-2bhk-koramangala':0,'lakeview-suite-hsr':1,'palm-court-villa-whitefield':0,'studio-loft-indiranagar':2,'teakwood-holiday-home':3,'tech-park-1bhk-whitefield':1,'lakeside-garden-villa':4,'nandi-hills-weekend-home':3,'airport-side-1bhk-yelahanka':5,'hebbal-lake-view-2bhk':6,'garden-room-jakkur':0,'garden-guest-suite-hennur':7,'mango-orchard-farm-kogilu':8,'bright-studio-thanisandra':5,'vineyard-resort-villa-devanahalli':4,'riverside-pool-cottage-kanakapura':8};
const C='courtyard-2bhk-koramangala',V='palm-court-villa-whitefield',GR='garden-room-jakkur';
const S=id=>STAYS.find(s=>s.id===id)||STAYS[0];
const ownerOf=id=>{const x=STAYS.find(s=>s.id===id);return x&&x.own?OWNERS.find(o=>o[0]===x.own)||[x.own,x.own]:OWNERS[OMAP[id]??1]};
const onbApproved=()=>((A.onb['ONB-2612-031']||{}).stage==='Approved');
function propStatus(id){const o=A.prop[id];if(o)return o.st;if(id===GR)return onbApproved()?'Published':'In verification';return id==='nandi-hills-weekend-home'?'Paused':'Published'}
const PST={Published:'g',Paused:'a',Suspended:'r',Archived:'n','In verification':'b'};

/* ---------- bookings ---------- */
const G=['Rohan Mehta','Priya Nair','Aditya Kulkarni','Sneha Reddy','Vikram Shetty','Fatima Khan','Karan Joshi','Divya Menon','Arjun Rao','Neha Gowda','Imran Sheikh','Lakshmi Iyer'];
const CN=G.concat(['Nikhil Jain','Pooja Hegde','Siddharth Rao','Ayesha Siddiqui','Rahul Desai','Kavitha Nair','Manoj Pillai','Tanvi Kapoor','Harish Kumar','Deepa Raman','Varun Mathur','Shreya Ghosh','Abdul Rahman','Meghna Das','Ravi Teja','Anjali Singh','Gaurav Mittal','Sana Mirza']);
const SB=[['BRP-2612-8143',V,0,9,11,4,2,'Request',6,{msg:"Family get-together for my parents' anniversary."}],['BRP-2612-8177',V,1,23,26,6,0,'Request',20,{msg:'Small team offsite for our design studio.'}],
 ['BRP-2612-7954',C,2,2,5,2,0,'Confirmed',90],['BRP-2612-7311',C,5,-1,1,2,1,'Confirmed',200],['BRP-2612-8020',C,3,12,14,2,0,'Confirmed',30],['BRP-2612-8091',C,10,19,22,3,0,'Confirmed',12],['BRP-2612-8102',C,11,27,29,2,0,'Confirmed',10],
 ['BRP-2612-7720',V,4,31,33,8,2,'Confirmed',150],['BRP-2612-7402',V,6,5,7,4,0,'Cancelled',300,{by:'Guest',reason:'Change of plans',refund:50}],['BRP-2611-6610',C,7,-9,-6,2,0,'Confirmed',600],['BRP-2611-6455',V,8,-16,-14,6,2,'Confirmed',700],
 ['BRP-2611-6120',C,9,-25,-22,2,0,'Confirmed',900],['BRP-2611-5830',V,1,-40,-37,5,0,'Confirmed',1200],['BRP-2610-5502',C,4,-55,-52,1,0,'Confirmed',1500]];
for(let k=0;k<16;k++){const n=2+k%3,ci=-62-k*9;SB.push([`BRP-26${String(10-Math.floor(k/6)).padStart(2,'0')}-${4900-k*137}`,k%2?V:C,(k+3)%12,ci,ci+n,2+k%3,k%4===1?1:0,'Confirmed',(-ci+20)*24])}
const GEN=(()=>{const R=rng(2026),out=[],used=new Set();
  STAYS.forEach(s=>{if([C,V,GR].includes(s.id)||s.own)return;let d=-100+Math.floor(R()*6);
    while(d<44){const n=1+Math.floor(R()*(s.t==='service'?6:3));let ok=true;for(let k=0;k<n;k++)if(d+k>=0&&B.BLOCKED.has(D(d+k).getTime()))ok=false;
      if(s.id==='nandi-hills-weekend-home'&&d>-20)ok=false;
      if(ok&&R()<.6){const ci=D(d),lead=2+Math.floor(R()*40);let created=ci.getTime()-lead*864e5-R()*864e5;if(created>Date.now()-36e5)created=Date.now()-(.1+R()*45)*864e5;const cd=new Date(created);
        let id;do{id=`BRP-${String(cd.getFullYear()).slice(2)}${String(cd.getMonth()+1).padStart(2,'0')}-${1000+Math.floor(R()*8999)}`}while(used.has(id));used.add(id);
        const r=R(),req=!s.inst&&d>0&&r<.18,cx=!req&&r>.9,ns=!req&&!cx&&d<-3&&r<.02;
        out.push({id,p:s.id,g:CN[Math.floor(R()*CN.length)],ci,co:D(d+n),ad:1+Math.floor(R()*Math.max(1,s.g-1)),ch:R()<.25?1:0,base:req?'Request':cx?'Cancelled':ns?'No-show':'Confirmed',
          created:req?Date.now()-(1+R()*20)*36e5:created,offer:R()<.12?(s.t==='villa'||s.t==='holiday'||s.t==='farm'?'WEEKEND15':'FIRSTSTAY'):null,refund:cx?(R()<.6?100:50):undefined,by:cx?(R()<.85?'Guest':'Host'):'',reason:cx?['Change of plans','Travel cancelled','Found another stay','Host cancelled: maintenance'][Math.floor(R()*4)]:''})}
      d+=n+1+Math.floor(R()*7)}});
  return out})();
let BK=[];
function build(){const O=OWN();
  const a=SB.map(([id,p,g,ci,co,ad,ch,st,h,x={}])=>({id,p,g:G[g],ci:D(ci),co:D(co),ad,ch,base:st,created:Date.now()-h*36e5,...x}));
  const b=GEN.map(x=>({...x}));
  const c=B.trips().filter(t=>t.status!=='Payment pending').map(t=>{const dec=String(t.reason||'').startsWith('Declined');return {id:t.id,p:t.s,g:ME,ci:new Date(t.ci+'T00:00'),co:new Date(t.co+'T00:00'),ad:t.ad,ch:t.ch||0,base:t.status==='Waiting for host'?'Request':t.status==='Cancelled'?(dec?'Declined':'Cancelled'):'Confirmed',created:new Date(t.at||Date.now()).getTime(),own:1,np:t.np,rule:t.rule,gst:t.gst,offer:t.offer,refund:t.refundPct,by:t.status==='Cancelled'?(dec?'Host':'Guest'):'',reason:t.reason,cancelAt:t.cancelAt,method:t.method}});
  BK=a.concat(b,c).map(x=>{const od=O.bk[x.id];if(od&&!x.own)Object.assign(x,{base:od.status,reason:od.reason,by:od.by==='You'?'Host':od.by});
    const ad=A.bk[x.id];if(ad)Object.assign(x,ad);
    const s1=S(x.p),s={...s1,p:x.np||s1.p0},n=Math.max(1,nights(x.ci,x.co)),q=quote(s,n,x.offer?OFFERS.find(o=>o.code===x.offer):null,x.rule||B.payRule(x.created)),gw=Math.round(q.total*2*1.18)/100;
    let st=x.base;if(st==='Confirmed')st=x.co<=today?'Completed':x.ci<=today?'In stay':'Confirmed';
    if(st==='Request'&&x.created+24*36e5<Date.now())st='Expired';
    const m={q,guest:q.total,disc:q.disc,host:q.list,com:B.add2(q.com,q.own.com),net:q.own.net,gw,rev:B.add2(q.com,q.own.com,-q.disc,q.own.od,-gw)};
    const pm=x.method?(/^UPI/.test(x.method)?'UPI':/^Netbanking/.test(x.method)?'Netbanking':'Card'):['UPI','UPI','UPI','Card','Card','Netbanking','UPI','Wallet'][hash(x.id)%8];
    return {...x,s,n,m,st,pm,own:x.own,o:ownerOf(x.p)}}).sort((a,b)=>b.created-a.created)}
const BST={Request:['a','Pending confirmation'],Confirmed:['b','Confirmed'],'In stay':['g','In stay'],Completed:['n','Completed'],Cancelled:['r','Cancelled'],Declined:['r','Declined'],Expired:['n','Expired'],'No-show':['r','No-show']};
const bchip=b=>`<span class="chip2 ${BST[b.st][0]}">${BST[b.st][1]}</span>`;
const cxTime=b=>b.cancelAt?new Date(b.cancelAt).getTime():Math.max(b.created+6e4,Math.min(b.created+(6+hash(b.id)%60)*36e5,Date.now()-(5+hash(b.id)%50)*6e4,b.ci.getTime()-36e5));
const BANKS=['ICICI Bank','Axis Bank','State Bank of India','Kotak Mahindra Bank'];
const bankOf=(id,n)=>+id.slice(4)>1009?{bank:'Not added',last:'—'}:id==='OWN-1001'?{bank:'HDFC Bank',last:'4821'}:id==='OWN-1006'?{bank:'Canara Bank',last:'0917'}:{bank:BANKS[hash(id)%4],last:String(1000+hash(n)%9000)};
const fundOf=c=>(offers().find(o=>o.code===c)||{}).fund||'Broopi';
const live=b=>['Request','Confirmed','In stay','Completed'].includes(b.st);

/* transactions */
function txn(b){const h=hash(b.id),tid=`TXN${String(h).padStart(10,'0').slice(0,10)}`;
  let st=b.st==='Request'?'Pending':['Declined','Expired'].includes(b.st)?'Not charged':b.st==='Cancelled'?(b.refund>=100?'Refunded':'Partially refunded'):'Successful';
  const refAmt=(b.st==='Cancelled'?Math.round(b.m.guest*(b.refund??100))/100:0)+(b.ref||0);
  const cxAt=b.st==='Cancelled'?cxTime(b):0;
  const refPending=(b.st==='Cancelled'&&Date.now()-cxAt<3*864e5)||(b.refAt&&Date.now()-b.refAt<3*864e5);
  if(b.ref&&st==='Successful')st='Partially refunded';
  if(refPending)st='Refund pending';
  if(A.disp[b.id])st='Disputed';
  return {id:tid,b,st,refAmt,refPending,order:`order_${h.toString(36).toUpperCase().padStart(8,'Q').slice(0,10)}`,pay:`pay_${(h*7).toString(36).toUpperCase().padStart(10,'X').slice(0,12)}`,settle:b.st==='Request'?'':`setl_${(h*3).toString(36).toUpperCase().slice(0,9)}`,at:b.created+6e4}}
const TST={Successful:'g',Pending:'b','Not charged':'n',Refunded:'n','Partially refunded':'a','Refund pending':'a',Disputed:'r',Failed:'r'};

/* tickets */
const SLA={Urgent:1,High:4,Medium:24,Low:48};
function tickets(){const O=OWN(),T=[
  {id:'TKT-25110',src:'Customer',who:'Shreya Ghosh',cat:'Cancellation / refund',sub:'Refund not received for cancelled stay',pri:'High',st:'Open',at:Date.now()-5*36e5,as:'',log:[{by:'Shreya Ghosh',t:Date.now()-5*36e5,text:'I cancelled 4 days ago and still see no refund on my card.'}]},
  {id:'TKT-25108',src:'Customer',who:'Nikhil Jain',cat:'Guest complaint',sub:'Host asked for extra cash for one more guest',pri:'Urgent',st:'Escalated',at:Date.now()-2*36e5,as:'Imran (Ops)',dispute:1,log:[{by:'Nikhil Jain',t:Date.now()-2*36e5,text:'On arrival the caretaker asked for ₹1,500 in cash for my brother. Is this allowed?'},{by:'Kavya (Support)',t:Date.now()-100*6e4,text:'Escalated to operations. Please do not pay outside Broopi.',internal:0}]},
  {id:'TKT-25097',src:'Owner',who:'Suresh Hegde',cat:'Payment / payout',sub:'Payout for last week not received',pri:'Medium',st:'Waiting for owner',at:Date.now()-26*36e5,as:'Nisha (Finance)',log:[{by:'Suresh Hegde',t:Date.now()-26*36e5,text:'Last Tuesday payout did not arrive.'},{by:'Nisha (Finance)',t:Date.now()-20*36e5,text:'The bank rejected the transfer due to an IFSC mismatch. Please confirm your IFSC in Settings.'}]},
  {id:'TKT-25091',src:'Customer',who:'Tanvi Kapoor',cat:'Property issue',sub:'AC not working on arrival',pri:'High',st:'In progress',at:Date.now()-9*36e5,as:'Imran (Ops)',log:[{by:'Tanvi Kapoor',t:Date.now()-9*36e5,text:'The bedroom AC is not cooling. Host is not answering.'}]},
  {id:'TKT-25075',src:'Customer',who:'Varun Mathur',cat:'Booking',sub:'Change dates for my booking',pri:'Low',st:'Resolved',at:Date.now()-4*864e5,as:'Kavya (Support)',log:[{by:'Varun Mathur',t:Date.now()-4*864e5,text:'Can I move my stay by one day?'},{by:'Kavya (Support)',t:Date.now()-4*864e5+36e5,text:'Done. Your new dates are confirmed by the host.'}]}]
  .concat(A.newtk.map(t=>({...t,log:[...t.log]}))).map(t=>Object.assign(t,A.tk[t.id]||{}));
  (O.tickets||[]).forEach(t=>T.push({...t,src:'Owner',who:OW1,owner:1,as:t.as||(t.st==='Resolved'?'Ravi (Owner success)':'Ravi (Owner success)')}));
  return T.map(t=>{const due=t.at+(SLA[t.pri]||24)*36e5,open=!['Resolved','Closed'].includes(t.st);return {...t,due,open,breach:open&&due<Date.now()}}).sort((a,b)=>(b.open-a.open)||(a.due-b.due))}
const TKS={Open:'a','In progress':'b','Waiting for owner':'n','Waiting for customer':'n','Waiting for you':'n',Escalated:'r',Resolved:'g',Closed:'n'};

/* onboarding pipeline */
const STAGES=['New submission','Documents pending','Inspection scheduled','Inspection completed','Changes required','Approved'];
const DOCS=['Owner ID (DigiLocker)','Ownership or authority proof','Address proof','Local registration / licence','Society / building NOC'];
const CHECK=['Matches submitted address & map pin','Cleanliness','Bedrooms & beds as listed','Bathrooms & hot water','Kitchen & appliances','Power backup, Wi-Fi, water','Safety: fire extinguisher, first aid, exits','Photos are genuine'];
function subs(){const base=[
  {id:'ONB-2612-031',owner:OW1,own:'OWN-1001',prop:'Private room with garden view',area:'Jakkur',cat:'Room',stage:'Inspection scheduled',at:Date.now()-6*864e5,insp:wd(D(3))+', 11 AM',ins:'Prakash (Verification)',docs:['ok','ok','rev','ok','na'],link:GR},
  {id:'ONB-2612-044',owner:'Farhan Ali',prop:'Lake-facing 3BHK villa',area:'Sarjapur Road',cat:'Villa',stage:'New submission',at:Date.now()-5*36e5,ins:'',docs:['rev','rev','rev','miss','miss']},
  {id:'ONB-2612-042',owner:'Geetha Murthy',prop:'Heritage home near Basavanagudi',area:'Basavanagudi',cat:'Holiday home',stage:'New submission',at:Date.now()-20*36e5,ins:'',docs:['rev','rev','rev','rev','na']},
  {id:'ONB-2612-038',owner:'Rakesh Shetty',prop:'Serviced studios, 6 units',area:'Electronic City',cat:'Service apartment',stage:'Documents pending',at:Date.now()-3*864e5,ins:'',docs:['ok','miss','ok','exp','rev'],units:6},
  {id:'ONB-2612-027',owner:'Nandini Rao',prop:'Coffee estate cottage',area:'Kanakapura Road',cat:'Cottage',stage:'Inspection completed',at:Date.now()-9*864e5,insp:wd(D(-1))+', 3 PM',ins:'Prakash (Verification)',docs:['ok','ok','ok','ok','na'],chk:[1,1,1,1,1,1,0,1]},
  {id:'ONB-2611-019',owner:'Vinod Kamath',prop:'Rooftop 1BHK, Malleshwaram',area:'Malleshwaram',cat:'Flat',stage:'Changes required',at:Date.now()-16*864e5,insp:wd(D(-6)),ins:'Lavanya (Verification)',docs:['ok','ok','ok','ok','ok'],chk:[1,1,1,0,1,1,0,1],note:'Add a fire extinguisher and fix the bathroom geyser, then send new photos.'},
  {id:'ONB-2611-012',owner:'Ananya Iyer',own:'OWN-1009',link:'mango-orchard-farm-kogilu',prop:'Mango orchard farm stay',area:'Kogilu',cat:'Farm stay',stage:'Approved',at:Date.now()-40*864e5,ins:'Lavanya (Verification)',docs:['ok','ok','ok','ok','na'],chk:[1,1,1,1,1,1,1,1]}];
  return base.concat((A.onbx||[]).map(x=>({...x}))).map(s=>{const o=A.onb[s.id]||{};return {...s,...o,docs:o.docs||s.docs,chk:o.chk||s.chk||Array(8).fill(null)}})}
const DOCST={ok:['g','Verified'],rev:['b','To review'],miss:['r','Missing'],exp:['a','Expired'],na:['n','Not needed']};

/* threads (shared store with guest + owner messages) */
function threads(){const st=LS('broopi-msgs',{}),out=[];
  out.push({id:'support',kind:'sup',name:`${ME} · guest`,sub:'Guest support chat',msgs:(st.support||[]).map(m=>({...m,side:m.from==='me'?'l':'r'}))});
  out.push({id:'osupport',kind:'sup',name:`${OW1} · owner`,sub:'Owner success chat',msgs:(st.osupport||[]).map(m=>({...m,side:m.from==='me'?'l':'r'}))});
  Object.keys(st).filter(k=>/^(o:)?BRP-/.test(k)).forEach(k=>{const id=k.replace(/^o:/,''),b=BK.find(x=>x.id===id);if(!b)return;
    out.push({id:k,kind:'bk',b,name:`${b.g} ↔ ${b.o[1]}`,sub:`${b.s.n} · ${id}`,msgs:st[k].map(m=>({...m,side:m.from==='me'?'l':'r'}))})});
  const nik=BK.find(b=>b.g==='Nikhil Jain'&&b.st!=='Cancelled')||BK[5];
  out.push({id:'s:'+nik.id,kind:'bk',sample:1,b:nik,name:`${nik.g} ↔ ${nik.o[1]}`,sub:`${nik.s.n} · ${nik.id}`,auto:'Contact details or off-platform payment',msgs:[{from:'me',side:'l',t:Date.now()-3*36e5,text:'Hi, we are reaching around 1 PM.'},{from:'them',side:'r',t:Date.now()-170*6e4,text:'Ok. Extra person is 1500 cash, pay caretaker. Call me on ••••••••••'},{from:'me',side:'l',t:Date.now()-160*6e4,text:'Is that allowed? I booked for 3 on Broopi.'}]});
  out.forEach(x=>{x.last=x.msgs[x.msgs.length-1];x.flag=x.auto||A.flags[x.id]});
  return out.filter(x=>x.msgs.length).sort((a,b)=>(b.last?.t||0)-(a.last?.t||0))}

/* offers */
function offers(){const base=OFFERS.map((o,i)=>({code:o.code,name:o.h,type:'%',val:o.pct,cap:o.cap,min:o.min,from:iso(D(-40+i*5)),to:['2027-01-31','2027-02-28','2027-03-31'][i],elig:['New customers','Villas, cottages, farm stays · Fri–Sun','Homes & service apartments · 7+ nights'][i],limit:[2000,800,500][i],per:1,fund:o.fund,stack:'No',st:'Active',views:[18420,9310,4105][i]}));
  return base.concat(A.offers).map(o=>{const st=A.ofst[o.code]||o.st,R=BK.filter(b=>b.offer===o.code&&b.st!=='Cancelled'&&b.st!=='Declined');
    return {...o,st:o.to<iso(today)?'Expired':o.from>iso(today)&&st==='Active'?'Scheduled':st,red:R.length,cost:R.reduce((a,b)=>a+b.m.disc,0),gbv:R.reduce((a,b)=>a+b.m.guest,0)}})}

/* ---------- shell (layout follows the client's design PDF, page 27) ---------- */
const NAV2=[['dash','#dash','home','Dashboard'],
 ['Properties',[['props','#props','building','All Properties','np'],['onb','#onb','users','Onboarding','nonb'],['onb','#onb/ver','shield','Verification','nver'],['avail','#avail','cal','Availability Calendar'],['props','#props/amen','tag','Amenities & Tags']]],
 ['Bookings',[['bookings','#bookings','calchk','All Bookings'],['bookings','#bookings/req','timer','Pending Requests','nreq'],['bookings','#bookings/up','check','Confirmed'],['bookings','#bookings/stay','home','In-Stay'],['bookings','#bookings/done','award','Completed'],['bookings','#bookings/cx','x','Cancelled']]],
 ['Payments & Finance',[['txns','#txns','card','Payments'],['taxes','#taxes','doc','Taxes'],['comm','#comm','rupee','Commission'],['payouts','#payouts','wallet','Owner Payouts','npay'],['invoices','#invoices','doc','Invoices'],['recon','#recon','bars','Reconciliation & Reports']]],
 ['Operations',[['customers','#customers','users','Customers','ncu'],['owners','#owners','key','Property Owners','now'],['offers','#offers','gift','Offers & Discounts'],['offers','#offers/camp','send','Campaigns']]],
 ['Support',[['tickets','#tickets','ticket','Tickets','ntk'],['messages','#messages','chat','Messages','nmsg'],['tickets','#tickets/disp','flag','Disputes','ndsp']]],
 ['Reports & Analytics',[['reports','#reports','bars','Reports'],['reports','#reports/dl','doc','Download Data']]],
 ['settings','#settings','gear','Settings']];
let UMS=null,curR='dash',PEND=null;
function shell(){
  $('#side').innerHTML=`<div class="sbr2">${B.logo('white')}<span>Admin Dashboard</span></div><nav class="onav nav2" id="onav" aria-label="Admin navigation"></nav>`;
  $('#mb').innerHTML=ic('menu',22,2);$('#gsIc').innerHTML=ic('search',17,2.2);$('#ohelp').innerHTML=ic('help',21,1.9);
  UMS=B.dashMenu($('#uw'),{name:ME,role:ROLES[A.role],extra:`<div class="rsel2"><label for="rs">Viewing as (preview)</label><select id="rs">${Object.entries(ROLES).map(([k,n])=>`<option value="${k}" ${A.role===k?'selected':''}>${n}</option>`).join('')}</select><p class="rnote" id="rn"></p></div><hr>`,
    items:[['index.html','search','Guest site'],['#settings','gear','Settings']],onOut:()=>{B.logOut();location.href='login.html?next=admin.html'}});
  $('#rs').addEventListener('change',e=>{A.role=e.target.value;saveA();nav();route();toast(`Now viewing as ${ROLES[A.role]}.`)});
  B.dashPop($('#ob'),$('#bpop'),()=>{const L=alerts();return `<div class="bph"><b>Alerts & tasks</b><small>${L.length} open</small></div>${alertHTML(L)}`});
  $('#ohelp').addEventListener('click',help);gsearch();
  $('#mb').addEventListener('click',()=>side(true));$('#scrim').addEventListener('click',()=>side(false));
  $('#side').addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g){A.navc[g.dataset.g]=!A.navc[g.dataset.g];saveA();nav();counts();markActive(curR);return}
    const a=e.target.closest('a[data-k]');if(!a)return;if(!can(a.dataset.k)){e.preventDefault();deny(`open ${a.textContent.trim()}`)}side(false)});
  addEventListener('hashchange',route);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#drw').hidden)closeD();if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!od.open){e.preventDefault();$('#gsi').focus()}});
  matchMedia('(max-width:1280px)').addEventListener('change',()=>{if(curR==='dash')route()});nav()}
const side=o=>{$('#side').classList.toggle('open',o);$('#scrim').classList.toggle('open',o)};
const RNOTE={super:'Full access, approvals and settings.',ops:'Properties, onboarding, bookings and escalations.',ver:'Assigned inspections only. Cannot publish.',fin:'Money: payments, taxes, commission, payouts, invoices. Cannot verify properties.',sup:'Tickets and chats. Contact details masked, no money edits.',mkt:'Offers and reports only. No identity or payment data.'};
function nav(){if(!A.navc)A.navc={};
  const item=([k,h,i,t,nb])=>{const ok=can(k);return `<a href="${h}" data-k="${k}" class="${ok?'':'lockd'}">${ic(ok?i:'key',19,1.9)}<span>${t}</span>${nb?`<span class="nb" id="${nb}" hidden></span>`:''}</a>`};
  $('#onav').innerHTML=NAV2.map(x=>Array.isArray(x[1])?`<div class="ngrp${A.navc[x[0]]?' shut':''}"><button type="button" class="grp2" aria-expanded="${!A.navc[x[0]]}" data-g="${esc(x[0])}">${x[0]}${ic('down',15,2.4)}</button><div class="gi2">${x[1].map(item).join('')}</div></div>`:item(x)).join('');
  UMS&&UMS.role(ROLES[A.role]);const rn=$('#rn');if(rn)rn.textContent=RNOTE[A.role]}
function markActive(r){const h=location.hash||'#dash',L=$$('.onav a');let hit=L.find(a=>a.getAttribute('href')===h)||L.find(a=>a.getAttribute('href')==='#'+r);
  L.forEach(a=>{if(a===hit)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(hit&&r!=='dash'){const n=hit.closest('.side'),h=hit.getBoundingClientRect(),b=n.getBoundingClientRect();if(h.bottom>b.bottom-10||h.top<b.top+10)n.scrollTop+=h.top-b.top-b.height/2}return hit}
function counts(){build();const T=tickets(),S2=subs(),set=(id,v,c)=>{const e=$('#'+id);if(e){e.textContent=v;e.hidden=!v;e.classList.toggle('c',!!c)}};
  set('np',STAYS.length,1);set('nonb',S2.filter(s=>!['Approved','Rejected'].includes(s.stage)).length,1);set('nver',S2.filter(s=>['Documents pending','Inspection scheduled','Inspection completed'].includes(s.stage)).length);
  set('nreq',BK.filter(b=>b.st==='Request').length);set('ncu',new Set(BK.map(b=>b.g)).size,1);set('now',OWNERS.length,1);set('npay',duePay().length);
  set('ntk',T.filter(t=>t.open).length);set('nmsg',threads().filter(t=>t.flag).length);set('ndsp',T.filter(t=>t.dispute&&t.open).length);
  const al=alerts().length;$('#ob').innerHTML=ic('bell',21,1.9)+(al?`<i>${al}</i>`:'')}
const VIEWS={};
const fresh=()=>{const o=$('#ov'),n=o.cloneNode(false);o.replaceWith(n);return n};
function route(){const k=(location.hash.slice(1)||'dash').split('/')[0],r=VIEWS[k]?k:'dash';curR=r;
  counts();const hit=markActive(r),t=hit?hit.querySelector('span').textContent:MODS.find(m=>m[0]===r)[2];
  if(r==='dash'){$('#oT').innerHTML=`Welcome, ${esc(first(ME))} <span class="wv">👋</span>`;$('#oS').textContent='Manage properties, bookings, owners, payments and operations across Bengaluru.';$('#oS').hidden=false}
  else{$('#oT').textContent=t;$('#oS').hidden=true}
  $('#tctl').innerHTML='';
  document.title=`${t} · Broopi admin`;closeD();
  if(!can(r)){fresh().innerHTML=`<div class="lockv"><i>${ic('key',30,2)}</i><h2>${ROLES[A.role]} can't open ${t}</h2><p>${RNOTE[A.role]} In the live system this page is hidden and the server refuses the data. Switch the preview role from your account menu, top right.</p></div>`;return}
  VIEWS[r]();scrollTo(0,0);
  if(PEND){const x=PEND;PEND=null;setTimeout(x,80)}}
function help(){dlg('Help',`<div class="hlp"><p><kbd>/</kbd><span>Search bookings, properties, customers, owners and tickets</span></p><p><kbd>Esc</kbd><span>Close a panel or pop-up</span></p><p>${ic('shield',18,2)}<span>Switch the preview role from your account menu (top right). Each role only sees its own modules, as in the live system.</span></p><p>${ic('ticket',18,2)}<span>Something broken? Raise a ticket with the category “Technical issue”.</span></p></div>`,()=>true,'Got it')}
function gsearch(){const inp=$('#gsi'),box=$('#gsr');let R=[];
  const run=()=>{const q=inp.value.trim().toLowerCase();if(q.length<2){box.hidden=true;return}R=[];
    if(can('bookings'))BK.filter(b=>(b.id+' '+b.g).toLowerCase().includes(q)).slice(0,4).forEach(b=>R.push(['Bookings','calchk',b.id,`${nameOf(b.g)} · ${b.s.n}`,()=>openBk(b.id)]));
    if(can('props'))STAYS.filter(x=>(x.n+' '+x.a).toLowerCase().includes(q)).slice(0,4).forEach(x=>R.push(['Properties','building',x.n,`${x.a} · ${propStatus(x.id)}`,()=>openProp(x.id)]));
    if(can('customers'))[...new Set(BK.map(b=>b.g))].filter(n=>n.toLowerCase().includes(q)).slice(0,3).forEach(n=>R.push(['Customers','user',nameOf(n),`${BK.filter(b=>b.g===n).length} booking(s)`,()=>{location.hash='#customers'}]));
    if(can('owners'))OWNERS.filter(([id,n])=>(id+' '+n).toLowerCase().includes(q)).slice(0,3).forEach(([id,n])=>R.push(['Owners','key',nameOf(n),id,()=>{location.hash='#owners'}]));
    if(can('tickets'))tickets().filter(t=>(t.id+' '+t.sub+' '+t.who).toLowerCase().includes(q)).slice(0,3).forEach(t=>R.push(['Tickets','ticket',t.id,t.sub,()=>openTk(t.id)]));
    let g='';box.innerHTML=R.length?R.map(([gr,i,t,s2],k)=>{const h=gr!==g?`<div class="gsh">${gr}</div>`:'';g=gr;return `${h}<button type="button" data-i="${k}">${ic(i,16,2)}<span><b>${esc(t)}</b><small>${esc(s2)}</small></span></button>`}).join(''):`<p class="empty2">No matches for “${esc(inp.value.trim())}”.</p>`;box.hidden=false};
  inp.addEventListener('input',run);inp.addEventListener('focus',run);
  box.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const f=R[+b.dataset.i][4];box.hidden=true;inp.value='';inp.blur();f()});
  document.addEventListener('click',e=>{if(!$('#gs').contains(e.target))box.hidden=true});
  inp.addEventListener('keydown',e=>{if(e.key==='Escape'){box.hidden=true;inp.blur()}if(e.key==='Enter'){e.preventDefault();box.querySelector('[data-i]')?.click()}})}
/* confirm or decline a pending request on the owner's behalf; it lands in the owner's dashboard too */
function actBk(id,ok){const b=BK.find(x=>x.id===id);if(!b||b.st!=='Request')return;if(!can('bookings','e'))return deny('confirm or decline bookings for owners');
  const done=r=>{const O=OWN();
    if(b.own)B.saveTrip(id,ok?{status:'Confirmed'}:{status:'Cancelled',cancelAt:new Date().toISOString(),refundPct:100,reason:'Declined by host: '+r});
    else if(b.o[0]==='OWN-1001'){O.bk[id]=ok?{status:'Confirmed',by:'Broopi',at:Date.now()}:{status:'Declined',reason:r,by:'Broopi',at:Date.now()};(O.audit=O.audit||[]).unshift({what:`Broopi ${ok?'confirmed':'declined'} booking ${id} for you${r?`: ${r}`:''}`,at:Date.now(),by:`${first(ME)} (Broopi)`});put('broopi-owner',O)}
    else A.bk[id]=Object.assign(A.bk[id]||{},ok?{base:'Confirmed'}:{base:'Declined',reason:r,by:'Broopi'});
    log(`${ok?'Confirmed':'Declined'} ${id} for owner ${b.o[1]}${r?': '+r:''}`,id);saveA();closeD();route();toast(ok?`${id} confirmed. The guest and owner are notified.`:`${id} declined. The guest is not charged.`)};
  if(ok)done('');else reasonDlg('Decline this request for the owner?',`${esc(nameOf(b.g))} · ${esc(b.s.n)} · ${sd(b.ci)} – ${sd(b.co)}. The owner and the guest see your reason. The guest is not charged.`,done,'Decline request','dng')}
/* new property: added by the Broopi team for a registered owner, then documents, listing, site visit, approval */
const AREAS2=[...new Set(STAYS.map(x=>x.a))].sort();
const KINDS={Flat:'apartment',Studio:'apartment','Service apartment':'service',Villa:'villa','Holiday home':'holiday',Cottage:'holiday','Farm stay':'farm',Room:'room','Guest suite':'room'};
function newSub(title,own=''){if(!can('onb','e'))return deny('add properties');
  const L=B.owners().filter(o=>o.st!=='Deactivated');
  dlg(title,`<p>Adds the property to the onboarding pipeline. Nothing is published until documents, listing and site visit are approved.</p>
   <label class="fl"><span class="lb">Property owner</span><span class="inp"><select id="so"><option value="">Choose a registered owner</option>${L.map(o=>`<option value="${o.id}" ${o.id===own?'selected':''}>${esc(o.n)} · ${o.id}</option>`).join('')}</select></span></label>
   ${can('owners','e')?'<button type="button" class="lnk" id="snw" style="justify-self:start">Owner not in the list? Register a new owner</button>':''}
   <label class="fl"><span class="lb">Property name</span><span class="inp"><input id="sp" maxlength="60" placeholder="2BHK near Indiranagar metro"></span></label>
   <div class="two2"><label class="fl"><span class="lb">Locality</span><span class="inp"><select id="sa">${AREAS2.map(x=>`<option>${x}</option>`).join('')}</select></span></label>
   <label class="fl"><span class="lb">Category</span><span class="inp"><select id="sc">${Object.keys(KINDS).map(k=>`<option>${k}</option>`).join('')}</select></span></label></div>`,()=>{
    const o=L.find(x=>x.id===$('#so').value),pn=$('#sp').value.trim();if(!o)return 'Choose the owner. Every property needs a registered owner.';if(pn.length<4)return 'Add a property name.';
    const id=`ONB-${iso(today).slice(2,4)}${iso(today).slice(5,7)}-${String(50+(A.onbx||[]).length).padStart(3,'0')}`;(A.onbx=A.onbx||[]).push({id,own:o.id,owner:o.n,prop:pn,area:$('#sa').value,cat:$('#sc').value,stage:'New submission',at:Date.now(),ins:'',docs:['miss','miss','miss','miss','miss']});
    log(`Added property ${id}: ${pn} (${o.n}, ${o.id})`,id);saveA();PEND=()=>openSub(id);if(location.hash==='#onb')route();else location.hash='#onb';toast(`${id} added. Now fill in the listing and documents.`)},'Add property');
  $('#snw')?.addEventListener('click',()=>ownForm())}

/* ---------- listing editor (Broopi team only) ---------- */
const PHK=id=>'broopi-ph:'+id;
const stayListing=s=>({n:s.n,kind:s.kind,g:s.g,b:s.b,ba:s.ba,view:s.view||'City view',d:s.d,inst:!!s.inst,am:s.am||[...B.AMEN[s.t].has],host:s.host||{n:B.hostOf(s).n},rl:s.rl||{},p:s.p,we:s.we||Math.round(s.p*1.15/100)*100});
const stayPhotos=s=>s.ph||[s.img,...B.GAL[s.t].filter(x=>x!==s.img)].slice(0,6);
const subListing=s=>A.sl[s.id]||{n:s.prop,kind:s.cat,g:2,b:1,ba:1,view:'City view',d:'',inst:false,am:[],host:{},rl:{},p:0,we:0};
const PARTS=[['det','Details & description'],['pho','Photos (5 or more)'],['ame','Amenities'],['hos','Host details'],['pri','Pricing']];
const partsOk=(l,ph)=>({det:l.n.length>=4&&l.d.length>=40&&l.g>0,pho:ph.length>=5,ame:l.am.length>=3,hos:!!(l.host&&l.host.n),pri:l.p>=500&&l.we>=500});
const subParts=s=>{const st=s.link&&STAYS.find(x=>x.id===s.link);return st?partsOk(stayListing(st),stayPhotos(st)):partsOk(subListing(s),B.photosOf(s.id)||[])};
const kb=n=>n>=1048576?`${(n/1048576).toFixed(1)} MB`:`${Math.round(n/1024)} KB`;
/* automatic compression: longest side 1280 px, JPEG quality 82. Looks the same on screen, loads far faster. */
async function shrink(file){const im=await createImageBitmap(file),big=Math.max(im.width,im.height);if(big<800){im.close();throw Error('small')}
  const k=Math.min(1,1280/big),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);im.close();
  const src=c.toDataURL('image/jpeg',.82);return {src,from:file.size,to:Math.round((src.length-23)*.75)}}
function editListing(x){ /* x: {l,ph,key,live,save(l)} */
  const l=x.l,r=l.rl||{},h=l.host||{},t0=KINDS[l.kind]||x.t||'apartment',cats=[...new Set(Object.values(B.AMEN).flatMap(c=>c.has.concat(c.not)).concat((A.amx||[]).map(y=>y.n),l.am))].sort();
  let ph=[...x.ph],info={},changed=false,busy=0;const opt=(L,v)=>L.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('');
  const f=(id,lb,inp,c='')=>`<label class="fl ${c}"><span class="lb">${lb}</span><span class="inp">${inp}</span></label>`;
  dlg(x.live?'Edit live listing':'Property listing',`<div class="stabs sm" role="group" aria-label="Listing sections" id="etb">${[['det','Details'],['pho','Photos'],['ame','Amenities'],['hos','Host & rules'],['pri','Pricing']].map(([k,n],i)=>`<button type="button" data-e="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
   <div class="esec" data-s="det">${f('en','Property name',`<input id="en" maxlength="60" value="${esc(l.n)}">`)}
    <div class="two2">${f('ek','Type',`<select id="ek">${opt([...new Set(Object.keys(KINDS).concat(l.kind))],l.kind)}</select>`)}${f('ev','View',`<select id="ev">${opt([...new Set(['City view','Garden view','Pool view','Lake view','Hill view','Forest view',l.view])],l.view)}</select>`)}</div>
    <div class="two2 t3">${f('eg','Guests',`<input id="eg" type="number" min="1" max="30" value="${l.g}">`)}${f('eb','Bedrooms',`<input id="eb" type="number" min="0" max="15" value="${l.b}">`)}${f('ea','Bathrooms',`<input id="ea" type="number" min="1" max="15" value="${l.ba}">`)}</div>
    <div><label class="lb2" for="ed">Description <small>(40 characters or more)</small></label><textarea class="ta" id="ed" maxlength="900" placeholder="What makes this home special, the rooms, and what is nearby.">${esc(l.d)}</textarea></div></div>
   <div class="esec" data-s="pho" hidden><div class="phd"><label class="btn ghost">${ic('photo',17,2.2)}Upload photos<input type="file" id="ef" accept="image/jpeg,image/png,image/webp" multiple></label>${x.live?'':'<button type="button" class="lnk" id="esm">Use sample photos (preview)</button>'}</div>
    <p class="fhint">Photos are compressed automatically and stay sharp: JPG, PNG or WebP, at least 800 px wide, up to 10 photos. The first one is the cover.</p><div class="phg" id="epg"></div></div>
   <div class="esec" data-s="ame" hidden><p>Tick only what the team saw at the property.</p><div class="ckg" id="eam">${cats.map(c=>`<label><input type="checkbox" value="${esc(c)}" ${l.am.includes(c)?'checked':''}> ${esc(c)}</label>`).join('')}</div></div>
   <div class="esec" data-s="hos" hidden><div class="two2">${f('hn','Host name shown to guests',`<input id="hn" maxlength="40" value="${esc(h.n||'')}">`)}${f('hp','Caretaker mobile (not public)',`<input id="hp" inputmode="tel" maxlength="14" value="${esc(h.ph||'')}" placeholder="98765 43210">`)}</div>
    <div class="two2">${f('ri','Check-in after',`<select id="ri">${opt(['12:00 PM','1:00 PM','2:00 PM','3:00 PM'],r.in||'2:00 PM')}</select>`)}${f('ro','Check-out before',`<select id="ro">${opt(['10:00 AM','11:00 AM','12:00 PM'],r.out||'11:00 AM')}</select>`)}</div>
    <div class="two2">${f('rs','Smoking',`<select id="rs2">${opt(['No smoking indoors','No smoking on the property','Smoking allowed on the balcony'],r.smoke)}</select>`)}${f('re','Pets',`<select id="re">${opt(['No pets','Pets allowed'],r.pets||(l.am.includes('Pets allowed')?'Pets allowed':'No pets'))}</select>`)}</div>
    ${f('rp','Parties',`<select id="rp">${opt(['No parties. Quiet hours after 10 PM.','Small get-togethers with the host\'s OK. Quiet hours 10 PM to 7 AM.'],r.party||(['villa','holiday','farm'].includes(t0)?'Small get-togethers with the host\'s OK. Quiet hours 10 PM to 7 AM.':''))}</select>`)}
    <div><label class="lb2" for="rm">Other rules and policies <small>(one per line)</small></label><textarea class="ta" id="rm" maxlength="500">${esc(r.more||'')}</textarea></div></div>
   <div class="esec" data-s="pri" hidden><div class="two2">${f('pw','Weekday price per night (₹)',`<input id="pw" inputmode="numeric" maxlength="6" value="${l.p||''}">`)}${f('pe','Weekend price per night (₹)',`<input id="pe" inputmode="numeric" maxlength="6" value="${l.we||''}">`)}</div>
    <label class="sw3"><input type="checkbox" class="sw" id="ei" ${l.inst?'checked':''}> Instant booking, no owner confirmation needed</label><p class="fhint">Broopi and the owner can both change prices. The latest change applies to new bookings only.</p></div>`,()=>{
    if(busy)return 'Photos are still being compressed. Try again in a moment.';
    const num=q=>+$(q).value.replace(/\D/g,''),N={n:$('#en').value.trim(),kind:$('#ek').value,view:$('#ev').value,g:num('#eg'),b:num('#eb'),ba:num('#ea'),d:$('#ed').value.trim(),inst:$('#ei').checked,am:$$('#eam input:checked').map(c=>c.value),host:{n:$('#hn').value.trim(),ph:$('#hp').value.trim()},
      rl:{in:$('#ri').value,out:$('#ro').value,smoke:$('#rs2').value,pets:$('#re').value,party:$('#rp').value,more:$('#rm').value.split('\n').map(y=>y.trim()).filter(Boolean).join('\n')},p:num('#pw'),we:num('#pe')};
    const go=(k,m)=>{tab(k);return m};
    if(N.n.length<4)return go('det','Add a property name.');if(N.g<1||N.g>30||N.b>15||N.ba<1||N.ba>15)return go('det','Check the guests, bedrooms and bathrooms.');
    if(N.host.ph&&!/^[6-9]\d{9}$/.test(N.host.ph.replace(/\D/g,'').slice(-10)))return go('hos','Add a valid 10-digit caretaker mobile, or leave it empty.');
    if((N.p||N.we)&&(N.p<500||N.we<500||N.p>200000||N.we>200000))return go('pri','Prices must be between ₹500 and ₹2,00,000 a night.');
    if(x.live){const ok=partsOk(N,ph),m=PARTS.find(([k])=>!ok[k]);if(m)return go(m[0],`A live listing needs: ${m[1]}.`)}
    if(changed){try{localStorage.setItem(PHK(x.key),JSON.stringify(ph))}catch(_){return go('pho','This preview has no storage left for more photos. Remove a few and try again.')}}
    x.save(N,changed)},x.live?'Save changes':'Save listing');
  od.classList.add('wide');
  const tab=k=>{$$('#etb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===k));$$('.esec',od).forEach(s=>s.hidden=s.dataset.s!==k)};
  const draw=()=>{$('#epg').innerHTML=ph.map((p,i)=>`<figure>${pic(p,`Photo ${i+1}`)}${i?'':'<span class="chip2 b">Cover</span>'}<figcaption>${info[p]?`${kb(info[p].from)} → <b>${kb(info[p].to)}</b>`:`Photo ${i+1}`}</figcaption><div>${i?`<button type="button" data-cv="${i}">Make cover</button>`:'<span></span>'}<button type="button" data-rmv="${i}" aria-label="Remove photo ${i+1}">${ic('x',15,2.6)}</button></div></figure>`).join('')||'<p class="empty2">No photos yet.</p>'};
  draw();$('#etb').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b)tab(b.dataset.e)});
  $('#epg').addEventListener('click',e=>{const c=e.target.closest('[data-cv]'),d=e.target.closest('[data-rmv]');if(c)ph.unshift(ph.splice(+c.dataset.cv,1)[0]);else if(d)ph.splice(+d.dataset.rmv,1);else return;changed=true;draw()});
  $('#esm')?.addEventListener('click',()=>{ph=[...new Set(ph.concat(B.GAL[KINDS[$('#ek').value]||t0]))].slice(0,10);changed=true;draw()});
  $('#ef').addEventListener('change',async e=>{const F=[...e.target.files];e.target.value='';busy++;let bad=0,sm=0,n=0;
    for(const q of F){if(ph.length>=10){toast('10 photos is the limit. Remove one to add another.');break}
      if(!/^image\/(jpeg|png|webp)$/.test(q.type)||q.size>30*1048576){bad++;continue}
      try{const o=await shrink(q);info[o.src]=o;if(!ph.includes(o.src)){ph.push(o.src);n++}changed=true;if($('#epg'))draw()}catch(er){er.message==='small'?sm++:bad++}}
    busy--;if(bad)toast(`${bad} file${bad>1?'s':''} could not be read. Use JPG, PNG or WebP.`);else if(sm)toast(`${sm} photo${sm>1?'s are':' is'} too small. Use photos at least 800 px wide.`);else if(n)toast(`${n} photo${n>1?'s':''} added and compressed.`)})}
/* edit a listing that is already on the site */
function editStay(id){if(!can('props','e'))return deny('edit listings');const s=S(id);
  editListing({l:stayListing(s),ph:stayPhotos(s),key:id,t:s.t,live:1,save:l=>{const pc=l.p!==s.p||l.we!==stayListing(s).we;A.list[id]=l;saveA();
    if(pc){const O=OWN();delete O.price[id];if(ownerOf(id)[0]==='OWN-1001'){O.hist.unshift({p:id,at:Date.now(),what:`Weekday ${inr(l.p)}, weekend ${inr(l.we)} (set by Broopi)`,st:'Live'})}put('broopi-owner',O)}
    B.syncStays();log(`Edited listing ${l.n}${pc?`: price ${inr(l.p)} weekday, ${inr(l.we)} weekend`:''}`,id);if(curR==='props')VIEWS.props();openProp(id);toast('Listing updated on the Broopi website.')}})}
function editSub(id){if(!can('onb','e'))return deny('edit listings');const s=subs().find(x=>x.id===id);if(s.link)return editStay(s.link);
  editListing({l:subListing(s),ph:B.photosOf(id)||[],key:id,save:l=>{A.sl[id]=l;A.onb[id]={...(A.onb[id]||{}),prop:l.n,cat:l.kind};saveA();log(`Updated listing details for ${l.n}`,id);VIEWS.onb();openSub(id);toast('Listing saved. It stays private until it is approved.')}})}
/* approved: create the public listing */
function publish(s){const l=subListing(s),ph=B.photosOf(s.id)||[],t=KINDS[l.kind]||'apartment';let id=`${l.n} ${s.area}`.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);while(STAYS.some(x=>x.id===id))id+='-2';
  const tags={apartment:['homes','apt'],service:['homes','apt','work'],villa:['villa','family'],holiday:['cottage','family'],farm:['farm','family'],room:['homes','homestay']}[t].concat(l.am.includes('Pool')?['pool']:[],l.am.includes('Dedicated workspace')?['work']:[],l.g===2?['couple']:[]);
  localStorage.removeItem(PHK(s.id));try{localStorage.setItem(PHK(id),JSON.stringify(ph))}catch(_){}
  A.newst.push({...l,id,own:s.own,a:s.area,t,r:0,c:0,img:ph[0].startsWith('data:')?'':ph[0],tags:[...new Set(tags)],at:Date.now()});delete A.sl[s.id];saveA();B.syncStays();return id}

/* ---------- shared UI ---------- */
const MAX=40;
function table(heads,rows,more,cls='rsp'){return `<div class="tw"><table class="tbl ${cls}"><thead><tr>${heads.map(h=>`<th${h[0]==='#'?' class="num"':''}>${h.replace(/^#/,'')}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr ${r.a||''}>${r.c.map((c,i)=>`<td data-l="${heads[i].replace(/^#/,'')}"${heads[i][0]==='#'?' class="num"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${!rows.length?'<p class="empty2">Nothing matches these filters.</p>':''}${more?`<p class="fhint" style="text-align:center;margin-top:10px">${more}</p>`:''}`}
const gcell=(n,s)=>`<span class="gc"><span class="gi">${esc(ini(n))}</span><span><b>${esc(n)}</b>${s?`<small>${s}</small>`:''}</span></span>`;
function openD(title,body,foot=''){$('#dpan').innerHTML=`<div class="dph"><h2 id="dpT">${title}</h2><button type="button" class="dx" data-x aria-label="Close">${ic('x',20,2.4)}</button></div><div class="dpb">${body}</div>${foot?`<div class="dpf">${foot}</div>`:''}`;
  $('#drw').hidden=false;document.body.style.overflow='hidden';$('[data-x]',$('#dpan')).addEventListener('click',closeD);$('[data-x]',$('#dpan')).focus();return $('#dpan')}
function closeD(){$('#drw').hidden=true;document.body.style.overflow=''}
$('#drw').addEventListener('click',e=>{if(e.target.id==='drw')closeD()});
const od=$('#od');
function dlg(title,body,onOk,btn='Save',cls=''){od.classList.remove('wide');od.innerHTML=`<div class="odh"><h2 id="odT">${title}</h2><button type="button" class="dx" data-x aria-label="Close">${ic('x',20,2.4)}</button></div><form class="odb" novalidate>${body}<p class="oerr" hidden></p><button class="btn ${cls}" type="submit" style="min-height:50px">${btn}</button></form>`;
  if(!od.open)od.showModal();$('[data-x]',od).addEventListener('click',()=>od.close());
  const f=$('form',od),er=$('.oerr',od);f.addEventListener('submit',e=>{e.preventDefault();const r=onOk();if(typeof r==='string'){er.textContent=r;er.hidden=false}else if(r!==false)od.close()});
  setTimeout(()=>$('input:not([type=radio]):not([type=checkbox]),select,textarea',od)?.focus(),40)}
od.addEventListener('click',e=>{if(e.target===od)od.close()});
const reasonDlg=(title,intro,onOk,btn,cls)=>dlg(title,`<p>${intro}</p><textarea class="ta" id="rz" placeholder="Reason (required, saved in the audit log)" maxlength="300"></textarea>`,()=>{const r=$('#rz').value.trim();if(r.length<5)return 'Add a reason of at least a few words.';onOk(r)},btn,cls);
function csv(name,rows){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(c=>`"${String(c??'').replace(/"/g,'""')}"`).join(',')).join('\n')],{type:'text/csv'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast(`${name} downloaded.`)}
document.addEventListener('click',e=>{const a=e.target.closest('[data-bk]');if(a){e.preventDefault();openBk(a.dataset.bk)}});
const kfmt=v=>v>=1e7?`₹${+(v/1e7).toFixed(2)}Cr`:v>=1e5?`₹${+(v/1e5).toFixed(2)}L`:v>=1e3?`₹${+(v/1e3).toFixed(1)}k`:`₹${v}`;

/* single-series bar chart with hover tooltip (one hue, one axis) */
function bars(el,labels,vals,fmt,tipf){const W=el.clientWidth||640,H=230,pl=58,pr=10,pt=24,pb=28,iw=W-pl-pr,ih=H-pt-pb,mx=Math.max(...vals,1);
  const mag=Math.pow(10,Math.floor(Math.log10(mx*1.1))),unit=[1,2,5,10,20,50].map(k=>k*mag/10).find(x=>Math.ceil(mx*1.1/x)<=5),top=Math.ceil(mx*1.1/unit)*unit,ticks=[...Array(Math.round(top/unit)+1)].map((_,i)=>i*unit);
  const cw=iw/vals.length,bw=Math.min(36,cw*.55),y=v=>pt+ih-(v/top)*ih,last=vals.length-1;
  el.innerHTML=`<div class="tip" hidden></div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">${ticks.map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}" stroke="${t?'#efe6f6':'#cdbfdc'}"/><text x="${pl-10}" y="${y(t)+4}" text-anchor="end" font-size="11.5" fill="#6b6580">${fmt(t)}</text>`).join('')}
   ${vals.map((v,i)=>{const h=Math.max(v?3:0,(v/top)*ih),x=pl+cw*i+cw/2-bw/2,yy=pt+ih-h,r=Math.min(4,h);return `<g class="bh" data-i="${i}"><rect x="${pl+cw*i}" y="${pt}" width="${cw}" height="${ih+pb}" fill="transparent"/>${h?`<path d="M${x},${pt+ih} V${yy+r} Q${x},${yy} ${x+r},${yy} H${x+bw-r} Q${x+bw},${yy} ${x+bw},${yy+r} V${pt+ih} Z" fill="${i===last?'#7a1fc9':'#c9a6ee'}"/>`:''}
    ${i===last&&v?`<text x="${pl+cw*i+cw/2}" y="${yy-7}" text-anchor="middle" font-size="12" font-weight="800" fill="#1e1446">${fmt(v)}</text>`:''}${(i%Math.ceil(vals.length/8)===0&&last-i>=Math.ceil(vals.length/8))||i===last?`<text x="${pl+cw*i+cw/2}" y="${H-8}" text-anchor="middle" font-size="11.5" fill="#6b6580">${labels[i]}</text>`:''}</g>`}).join('')}</svg>`;
  const tip=$('.tip',el);$$('.bh',el).forEach(g=>{const i=+g.dataset.i;g.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();tip.innerHTML=tipf(i);tip.style.left=Math.min(r.width-80,Math.max(80,e.clientX-r.left))+'px';tip.style.top=(y(vals[i])-8)+'px';tip.hidden=false});g.addEventListener('mouseleave',()=>tip.hidden=true)})}
const barlist=rows=>{const mx=Math.max(...rows.map(r=>r[1]),1);return `<div class="bl">${rows.map(([l,v,t])=>`<div><span title="${esc(l)}">${esc(l)}</span><i style="width:${Math.max(1,v/mx*100)}%"></i><em>${t??v}</em></div>`).join('')}</div>`};

/* ---------- approvals from owners ---------- */
function approvals(){const O=OWN(),L=[];
  (O.hist||[]).forEach((h,i)=>{if(h.st==='Waiting for Broopi')L.push({k:'hist',i,p:h.p,what:'Price change',d:h.what,at:h.at})});
  (O.reqs||[]).forEach((r,i)=>{if(r.status==='Waiting for Broopi')L.push({k:'reqs',i,p:r.p,what:'Special date price',d:`${inr(r.price)}/night · ${sd(new Date(r.from+'T00:00'))} – ${sd(new Date(r.to+'T00:00'))} · ${r.reason}`,at:r.at})});
  (O.changes||[]).forEach((c,i)=>{if(c.st==='In review')L.push({k:'changes',i,p:c.p,what:`Listing change: ${c.f}`,d:c.text,at:c.at})});
  return L.sort((a,b)=>b.at-a.at)}
function decide(ap,ok,why=''){const O=OWN();
  if(ap.k==='hist'){const h=O.hist[ap.i];h.st=ok?'Live':'Rejected';if(ok&&h.wd)O.price[h.p]={wd:h.wd,we:h.we}}
  if(ap.k==='reqs')O.reqs[ap.i].status=ok?'Approved':'Rejected';
  if(ap.k==='changes')O.changes[ap.i].st=ok?'Updated on listing':'Not accepted';
  (O.audit=O.audit||[]).unshift({what:`Broopi ${ok?'approved':'rejected'}: ${ap.what}${why?` (${why})`:''}`,at:Date.now(),by:`${first(ME)} (Broopi)`});
  put('broopi-owner',O);log(`${ok?'Approved':'Rejected'} ${ap.what} for ${S(ap.p).n}${why?': '+why:''}`,ap.p)}

/* ---------- alerts ---------- */
function alerts(){const L=[],T=tickets(),S2=subs(),O=OWN();
  const rq=BK.filter(b=>b.st==='Request'),late=rq.filter(b=>b.created+18*36e5<Date.now());
  if(rq.length)L.push({c:late.length?'r':'u',i:'timer',t:`<b>${rq.length} booking request${rq.length>1?'s':''}</b> waiting for owners${late.length?` · ${late.length} near deadline`:''}`,s:'Bookings',go:'#bookings/req'});
  const ver=S2.filter(s=>['New submission','Inspection completed'].includes(s.stage));if(ver.length)L.push({c:'u',i:'shield',t:`<b>${ver.length} submission${ver.length>1?'s':''}</b> to review in onboarding`,s:'Onboarding',go:'#onb'});
  if(can('owners')){const nl=leads().filter(l=>l.st==='New').length,kr=B.owners().filter(o=>o.st==='KYC in review').length;
    if(nl)L.push({c:'u',i:'mail',t:`<b>${nl} property enquir${nl>1?'ies':'y'}</b> to follow up`,s:'Enquiries',go:'#owners/leads'});if(kr)L.push({c:'u',i:'users',t:`<b>${kr} owner registration${kr>1?'s':''}</b> waiting for KYC check`,s:'Owners',go:'#owners'})}
  const br=T.filter(t=>t.breach);if(br.length)L.push({c:'r',i:'help',t:`<b>${br.length} ticket${br.length>1?'s':''}</b> past SLA`,s:'Tickets',go:'#tickets'});
  const dsp=T.filter(t=>t.dispute&&t.open);if(dsp.length)L.push({c:'r',i:'flag',t:`<b>Dispute:</b> ${esc(dsp[0].sub)}`,s:'Urgent',go:'#tickets'});
  if(can('payouts')){const dp=duePay(),fl=pays().filter(p=>p.st==='Failed');if(dp.length)L.push({c:'u',i:'wallet',t:`<b>${dp.length} owner payout${dp.length>1?'s':''}</b> · ${inr(dp.reduce((a,p)=>a+p.amt,0))} waiting for approval`,s:'Payouts',go:'#payouts'});
    if(fl.length)L.push({c:'r',i:'card',t:`<b>${fl.length} failed payout${fl.length>1?'s':''}</b> · ${esc(fl[0].b.o[1])}`,s:'Retry',go:'#payouts'})}
  const ap=approvals();if(ap.length)L.push({c:'u',i:'pen',t:`<b>${ap.length} owner request${ap.length>1?'s':''}</b> to approve (price / listing)`,s:'Properties',go:'#props/req'});
  if(O.bank&&O.bank.st==='Verifying')L.push({c:'u',i:'card',t:`<b>${esc(OW1)}</b> changed payout bank · verify`,s:'Owners',go:'#owners'});
  L.push({c:'r',i:'bolt',t:'<b>1 payment webhook</b> failed signature check, retried OK',s:'Payments',go:'#txns'});
  L.push({i:'doc',t:'<b>Trade licence</b> for Palm Court pool villa expires in 23 days',s:'Owners',go:'#owners'});
  return L}
const alertHTML=L=>`<div class="alr">${L.map(a=>`<a href="${a.go}" class="${a.c||''}"><i>${ic(a.i,18,2)}</i><span>${a.t}</span><small>${a.s}</small></a>`).join('')}</div>`;

/* ================= VIEWS ================= */
let RNG='m',AREA='',CHM='n',BT2='all';
const RNGS={m:'This month',7:'Last 7 days',30:'Last 30 days',90:'Last 90 days'};
const span=k=>{if(k==='m')return [new Date(today.getFullYear(),today.getMonth(),1),addDays(today,1)];return [D(-(+k)+1),addDays(today,1)]};
const spanTxt=k=>{const [a,z]=span(k),e=addDays(z,-1);return a.getMonth()===e.getMonth()?`${a.getDate()} – ${e.getDate()} ${e.toLocaleDateString('en-IN',{month:'short'})}`:`${sd(a)} – ${sd(e)}`};
const CATN={service:'Service Apartment',villa:'Villa',apartment:'Apartment',holiday:'Holiday Home',farm:'Farm Stay',room:'Room'};
const AREA_LL={'Koramangala':[12.9352,77.6245],'HSR Layout':[12.9116,77.6474],'Whitefield':[12.9698,77.75],'Indiranagar':[12.9784,77.6408],'Kanakapura Road':[12.8452,77.539],'Yelahanka':[13.1007,77.5963],'Devanahalli':[13.2437,77.7172],'Hebbal':[13.0358,77.597],'Jakkur':[13.0785,77.608],'Hennur':[13.045,77.6386],'Kogilu':[13.106,77.618],'Thanisandra':[13.056,77.634],'Manyata Tech Park':[13.0473,77.62],'RT Nagar':[13.0213,77.5946]};
let LFP=null;const leaflet=()=>LFP||(LFP=new Promise((ok,no)=>{if(window.L)return ok(window.L);const c=document.createElement('link');c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(c);const sc=document.createElement('script');sc.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';sc.onload=()=>ok(window.L);sc.onerror=no;document.head.appendChild(sc)}));
VIEWS.dash=()=>{const [a,z]=span(RNG),len=z-a,inF=b=>!AREA||b.s.a===AREA;
  const cur=BK.filter(b=>inF(b)&&b.created>=+a&&b.created<+z),prev=BK.filter(b=>inF(b)&&b.created>=+a-len&&b.created<+a),ok=L=>L.filter(live),sum=(L,k)=>ok(L).reduce((x,b)=>x+b.m[k],0),cu=L=>new Set(ok(L).map(b=>b.g)).size;
  const dl=(x,y)=>{if(!y)return '<span class="dl3 nt">No earlier data</span>';const pc=Math.round((x-y)/y*100);return `<span class="dl3 ${pc>=0?'up':'dn'}">${pc>=0?'↑':'↓'} ${Math.abs(pc)}%<small>&nbsp;vs previous period</small></span>`};
  const props=STAYS.filter(x=>!AREA||x.a===AREA),pub=props.filter(x=>propStatus(x.id)==='Published').length,S2=subs();
  const K=[['building',props.length,'Total Properties',`<span class="dl3 nt">${AREA?esc(AREA):'Across Bengaluru'}</span>`,'#props','k1'],['check',pub,'Active Listings',`<span class="dl3 nt">${props.length-pub} paused or in review</span>`,'#props','k3'],
    ['calchk',ok(cur).length,'Total Bookings',dl(ok(cur).length,ok(prev).length),'#bookings','k4'],['rupee',kfmt(sum(cur,'guest')),'Gross Booking Value',dl(sum(cur,'guest'),sum(prev,'guest')),'#txns','k2'],
    ['wallet',kfmt(sum(cur,'com')),'Broopi Commission',dl(sum(cur,'com'),sum(prev,'com')),'#comm','k5'],['users',cu(cur),'Customers Who Booked',dl(cu(cur),cu(prev)),'#customers','k6']];
  const ctl=`<label class="tsel">${ic('pin',16,2)}<b>${esc(AREA||'Bengaluru')}</b><select id="fa" aria-label="City and area"><option value="">Bengaluru</option>${AREAS2.map(x=>`<option ${x===AREA?'selected':''}>${x}</option>`).join('')}</select>${ic('down',14,2.4)}</label>
   <label class="tsel">${ic('cal',16,2)}<b>${RNGS[RNG]} · ${spanTxt(RNG)}</b><select id="fr" aria-label="Date range">${Object.entries(RNGS).map(([k,l])=>`<option value="${k}" ${RNG===k?'selected':''}>${l} · ${spanTxt(k)}</option>`).join('')}</select>${ic('down',14,2.4)}</label>`;
  const inHead=!matchMedia('(max-width:1280px)').matches;$('#tctl').innerHTML=inHead?ctl:'';
  const QA=[['plus','Add Property','onb',()=>newSub('Add a property')],['users','Register Owner','owners',()=>{PEND=()=>ownForm();location.hash='#owners'}],['gift','Create Offer','offers',()=>{PEND=()=>$('#nof')?.click();location.hash='#offers'}],['cal','Block Dates','avail',()=>{location.hash='#avail'}],
    ['calchk','Update Availability','avail',()=>{location.hash='#avail'}],['doc','Generate Invoice','invoices',()=>{location.hash='#invoices'}],['rupee','Record Payment','txns',recTxn],['send','Send Notification','offers',()=>{PEND=()=>$('#ncp')?.click();location.hash='#offers/camp'}]];
  const qok=m=>m==='invoices'||m==='avail'?can(m):can(m,'e');
  const tabs=[['all','All',()=>true],['req','Pending',b=>b.st==='Request'],['up','Confirmed',b=>b.st==='Confirmed'],['stay','In-Stay',b=>b.st==='In stay'],['done','Completed',b=>b.st==='Completed'],['cx','Cancelled',b=>['Cancelled','Declined'].includes(b.st)]];
  const pool=BK.filter(b=>inF(b)&&b.st!=='Expired');
  const mon0=new Date(today.getFullYear(),today.getMonth(),1),mon=BK.filter(b=>inF(b)&&live(b)&&b.created>=+mon0);
  const area=AREAS2.map(x=>[x,STAYS.filter(y=>y.a===x&&propStatus(y.id)!=='Archived').length]).sort((p,q)=>q[1]-p[1]);
  const el=fresh();
  el.innerHTML=`${inHead?'':`<div class="flt">${ctl}</div>`}
   <div class="kp6">${K.map(([i,v,l,d,h,c])=>`<a class="kp ${c}" href="${h}"><span class="ki">${ic(i,22,2)}</span><b>${v}</b><span>${l}</span>${d}</a>`).join('')}</div>
   <div class="ag3"><section class="pnl"><div class="ph3"><h2>Bookings Overview</h2><span class="grow"></span><span class="seg" id="chm" role="group" aria-label="Measure"><button type="button" data-m="n" aria-pressed="${CHM==='n'}">Bookings</button><button type="button" data-m="v" aria-pressed="${CHM==='v'}">Revenue</button></span></div><div class="lch" id="lch"></div><p class="fhint">${RNGS[RNG]} · by booking date · confirmed, in-stay and completed bookings.</p></section>
    <section class="pnl"><div class="ph3"><h2>Bookings by Property Type</h2></div>${donut(ok(cur))}</section>
    <section class="pnl"><div class="ph3"><h2>${ic('bolt',19,2)}Quick Actions</h2></div><div class="qa8">${QA.map(([i,t,m],k)=>`<button type="button" data-qa="${k}" class="${qok(m)?'':'lockd'}">${ic(i,20,2)}<span>${t}</span></button>`).join('')}</div></section></div>
   <div class="ag2"><section class="pnl"><div class="ph3"><h2>Recent Bookings</h2><span class="grow"></span><a href="#bookings">View All Bookings${ic('arrow',14,2.4)}</a><div class="stabs sm rbt" role="group" aria-label="Booking status" id="rbt"></div></div><div id="rbb"></div></section>
    <div class="stack"><section class="pnl"><div class="ph3"><h2>${ic('bell',18,2)}Alerts & Tasks</h2><span class="grow"></span><button type="button" class="lk3" id="alv">View All</button></div>${alertHTML(alerts().slice(0,4))}</section>
     <section class="pnl"><div class="ph3"><h2>${ic('clock',18,2)}Recent Activity</h2><span class="grow"></span><a href="#settings/audit">View All</a></div><div class="act">${activity().slice(0,4).map(x=>`<div><i>${ic(x.i,16,2)}</i><span><b>${esc(x.who)}</b> ${x.t}</span><small>${ago(x.at)}</small></div>`).join('')}</div></section></div></div>
   <div class="ag4"><section class="pnl"><div class="ph3"><h2>Property Onboarding & Verification</h2><span class="grow"></span><a href="#onb">View All</a></div><div class="onv">${[['doc','New Submissions','New submission'],['shield','Document Verification','Documents pending'],['cal','Site Visit Scheduled','Inspection scheduled'],['send','Ready to Publish','Inspection completed']].map(([i,l,st])=>`<a href="#onb${st==='New submission'?'':'/ver'}"><i>${ic(i,17,2)}</i><span>${l}</span><b>${S2.filter(x=>x.stage===st).length}</b></a>`).join('')}</div></section>
    <section class="pnl"><div class="ph3"><h2>Properties by Area <small>(Bengaluru)</small></h2><span class="grow"></span><a href="#cov" id="vmap">View Map</a></div>${barlist(area.slice(0,5).map(([l,v])=>[l,v,String(v)]))}</section>
    <section class="pnl" id="cov"><div class="ph3"><h2>Bengaluru Coverage</h2></div><div class="covm" id="covm" role="img" aria-label="Map of Bengaluru areas with Broopi properties"></div></section>
    <section class="pnl"><div class="ph3"><h2>Revenue & Transactions <small>(This Month)</small></h2><span class="grow"></span><a href="#reports">View Report</a></div><div class="rvt">
      <div class="g"><i>${ic('calchk',18,2)}</i><span><b>${inr(mon.reduce((x,b)=>x+b.m.guest,0))}</b><small>Total Booking Value</small></span></div>
      <div class="p"><i>${ic('wallet',18,2)}</i><span><b>${inr(mon.reduce((x,b)=>x+b.m.com,0))}</b><small>Broopi Commission</small></span></div>
      <div class="b"><i>${ic('building',18,2)}</i><span><b>${inr(mon.reduce((x,b)=>x+b.m.net,0))}</b><small>Payout to Owners</small></span></div></div></section></div>`;
  const drawRB=()=>{const f=tabs.find(t=>t[0]===BT2),L=pool.filter(f[2]),show=(BT2==='req'?L.slice().sort((p,q)=>p.created-q.created):L).slice(0,6),eb=can('bookings','e');
    $('#rbt').innerHTML=tabs.map(([k,l,fn])=>`<button type="button" data-rb="${k}" aria-pressed="${BT2===k}">${l} (${pool.filter(fn).length})</button>`).join('');
    $('#rbb').innerHTML=show.length?`<div class="tw"><table class="tbl rsp obt rbk"><thead><tr><th>Booking ID</th><th>Property</th><th>Guest</th><th>Check-in – Check-out</th><th class="num">Amount</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${show.map(b=>`<tr data-bk="${b.id}"><td data-l="Booking ID"><b class="mono">${b.id}</b><small>${ago(b.created)}</small></td><td data-l="Property" class="nol"><span class="pg">${pic(b.s.img,b.s.n)}<span><b>${esc(b.s.n)}</b><small>${esc(b.s.a)}</small></span></span></td>
       <td data-l="Guest"><span class="gl">${ic('user',13,2.2)}<b>${esc(nameOf(b.g))}</b></span><small>${b.ad+b.ch} guest${b.ad+b.ch>1?'s':''}</small></td><td data-l="Check-in – Check-out"><span class="sdt"><span>${sd(b.ci)} – ${sd(b.co)}<small>${b.n} night${b.n>1?'s':''}</small></span></span></td>
       <td data-l="Amount" class="num"><b>${inr(b.m.guest)}</b></td><td data-l="Status">${bchip(b)}</td>
       <td class="nol act">${b.st==='Request'&&eb?`<button type="button" class="tbtn p" data-okb="${b.id}">${ic('check',14,2.8)}Confirm</button><button type="button" class="tbtn" data-nob="${b.id}">${ic('x',14,2.6)}Decline</button>`:b.st==='Completed'&&can('invoices')?`<button type="button" class="tbtn" data-ivb="${b.id}">${ic('doc',14,2.4)}Invoice</button>`:`<button type="button" class="tbtn" data-bk="${b.id}">View</button>`}</td></tr>`).join('')}</tbody></table></div>`:`<p class="empty2">No ${f[1].toLowerCase()} bookings${AREA?` in ${esc(AREA)}`:''}.</p>`};
  drawRB();ovChart($('#lch'),pts(a,z,inF),CHM);covMap(area);
  el.addEventListener('click',e=>{const t=e.target.closest('[data-rb]');if(t){BT2=t.dataset.rb;drawRB();return}
    const okb=e.target.closest('[data-okb]'),nob=e.target.closest('[data-nob]'),ivb=e.target.closest('[data-ivb]');
    if(okb||nob||ivb){e.preventDefault();e.stopPropagation();if(ivb)openInv(ivb.dataset.ivb);else actBk((okb||nob).dataset[okb?'okb':'nob'],!!okb);return}
    const q=e.target.closest('[data-qa]');if(q){const x=QA[+q.dataset.qa];if(q.classList.contains('lockd'))return deny(x[1].toLowerCase());x[3]()}},true);
  $('#alv').addEventListener('click',e=>{e.stopPropagation();$('#ob').click()});
  $('#vmap').addEventListener('click',e=>{e.preventDefault();$('#cov').scrollIntoView({behavior:'smooth',block:'center'})});
  $('#chm').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;CHM=b.dataset.m;$$('#chm button').forEach(x=>x.setAttribute('aria-pressed',x===b));ovChart($('#lch'),pts(a,z,inF),CHM)});
  const hc=inHead?$('#tctl'):el;
  $('#fa',hc).addEventListener('change',e=>{AREA=e.target.value;VIEWS.dash()});$('#fr',hc).addEventListener('change',e=>{RNG=e.target.value;VIEWS.dash()})};
/* monotone cubic path (Fritsch–Carlson): smooth, never overshoots below zero or above a peak */
function mono(Q){const n=Q.length;if(n<3)return Q.map((q,i)=>`${i?'L':'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  const d=[],m=[];for(let i=0;i<n-1;i++)d.push((Q[i+1][1]-Q[i][1])/(Q[i+1][0]-Q[i][0]));
  m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){if(!d[i]){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],h=a*a+b*b;if(h>9){const t=3/Math.sqrt(h);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
  let s=`M${Q[0][0].toFixed(1)} ${Q[0][1].toFixed(1)}`;for(let i=0;i<n-1;i++){const h=(Q[i+1][0]-Q[i][0])/3;s+=` C${(Q[i][0]+h).toFixed(1)} ${(Q[i][1]+m[i]*h).toFixed(1)} ${(Q[i+1][0]-h).toFixed(1)} ${(Q[i+1][1]-m[i+1]*h).toFixed(1)} ${Q[i+1][0].toFixed(1)} ${Q[i+1][1].toFixed(1)}`}return s}
function pts(a,z,inF){const days=Math.round((z-a)/864e5),step=days>31?7:1,n=Math.ceil(days/step),out=[];
  for(let i=0;i<n;i++){const s0=+a+i*step*864e5,e0=Math.min(+z,s0+step*864e5),L=BK.filter(b=>inF(b)&&live(b)&&b.st!=='Request'&&b.created>=s0&&b.created<e0);out.push({d:new Date(s0),n:L.length,v:L.reduce((x,b)=>x+b.m.guest,0),wk:step>1})}
  return out}
/* bookings overview: one bar per day (per week for long ranges) */
function ovChart(el,P,key){const k=(el.clientWidth||640)<520?Math.ceil(P.length/4):1;bars(el,P.map((p,i)=>i%k===0?sd(p.d):''),P.map(p=>p[key]),key==='v'?kfmt:v=>String(Math.round(v)),i=>{const p=P[i];return `${p.wk?'Week of ':''}${wd(p.d)}<b>${key==='v'?inr(p.v):p.n+' booking'+(p.n===1?'':'s')}</b>`});$('svg',el)?.setAttribute('aria-label',key==='v'?'Booking value by day':'Bookings by day')}
function lineChart(el,P,key){const W=Math.max(280,el.clientWidth||600),H=230,pl=52,pr=14,pt=14,pb=28,iw=W-pl-pr,ih=H-pt-pb,V=P.map(p=>p[key]),mx=Math.max(1,...V);
  const mag=Math.pow(10,Math.floor(Math.log10(mx))),unit=[1,2,2.5,5,10].map(k=>k*mag).find(u=>Math.ceil(mx/u)<=4)||mag*10,top=Math.max(unit,Math.ceil(mx/unit)*unit),f=key==='v'?kfmt:v=>String(Math.round(v));
  const x=i=>pl+(P.length<2?iw/2:iw*i/(P.length-1)),y=v=>pt+ih-v/top*ih,ln=mono(P.map((p,i)=>[x(i),y(p[key])])),ev=Math.max(1,Math.ceil(P.length/6));
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${key==='v'?'Booking value':'Bookings'} over time"><defs><linearGradient id="lgA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b3dff" stop-opacity=".22"/><stop offset="1" stop-color="#8b3dff" stop-opacity="0"/></linearGradient></defs>
   ${[...Array(Math.round(top/unit)+1)].map((_,k)=>{const v=k*unit;return `<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="${v?'#efe8f7':'#d9cfe6'}"/><text x="${pl-8}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="#6b6580">${f(v)}</text>`}).join('')}
   ${P.map((p,i)=>i%ev===0?`<text x="${x(i)}" y="${H-8}" text-anchor="${i===0?'start':'middle'}" font-size="11" fill="#6b6580">${sd(p.d)}</text>`:'').join('')}
   <path d="${ln} L${x(P.length-1)} ${y(0)} L${x(0)} ${y(0)} Z" fill="url(#lgA)"/><path d="${ln}" fill="none" stroke="#7a1fc9" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
   <line class="lx" x1="0" x2="0" y1="${pt}" y2="${pt+ih}" stroke="#b9a5d6" stroke-dasharray="3 3" visibility="hidden"/><circle class="ld" r="5" fill="#7a1fc9" stroke="#fff" stroke-width="2" visibility="hidden"/>
   <rect x="${pl-6}" y="0" width="${iw+12}" height="${H}" fill="transparent" class="lh"/></svg><div class="ltip" hidden></div>`;
  const sv=$('svg',el),tip=$('.ltip',el),lx=$('.lx',el),ld=$('.ld',el);
  const show=ev2=>{const r=sv.getBoundingClientRect(),mx2=(ev2.clientX-r.left)*W/r.width,i=Math.max(0,Math.min(P.length-1,Math.round((mx2-pl)/(iw/Math.max(1,P.length-1))))),p=P[i];
    lx.setAttribute('x1',x(i));lx.setAttribute('x2',x(i));lx.setAttribute('visibility','visible');ld.setAttribute('cx',x(i));ld.setAttribute('cy',y(p[key]));ld.setAttribute('visibility','visible');
    tip.innerHTML=`${p.wk?'Week of ':''}${wd(p.d)}<b>${key==='v'?inr(p.v):p.n+' booking'+(p.n===1?'':'s')}</b>`;tip.hidden=false;const px=x(i)/W*r.width;tip.style.left=Math.min(r.width-150,Math.max(0,px-70))+'px';tip.style.top=Math.max(0,y(p[key])/H*r.height-58)+'px'};
  sv.addEventListener('pointermove',show);sv.addEventListener('pointerleave',()=>{tip.hidden=true;lx.setAttribute('visibility','hidden');ld.setAttribute('visibility','hidden')})}
function donut(L){const tot=L.length;if(!tot)return '<p class="empty2">No bookings in this period.</p>';
  const by=Object.keys(CATN).map(k=>[CATN[k],L.filter(b=>b.s.t===k).length]).sort((p,q)=>q[1]-p[1]);let rows=by.slice(0,4);const rest=by.slice(4).reduce((x,r)=>x+r[1],0);rows.push(['Others',rest]);rows=rows.filter(r=>r[1]);
  const C=['#4c1d95','#7c3aed','#a78bfa','#c4b5fd','#e2d8fb'],r=52,c=2*Math.PI*r;let acc=0;
  const seg=rows.map(([l,v],i)=>{const ln=v/tot*c,o=`<circle r="${r}" cx="70" cy="70" fill="none" stroke="${C[i]}" stroke-width="24" stroke-dasharray="${Math.max(.5,ln-2).toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="${(-acc).toFixed(2)}" transform="rotate(-90 70 70)"><title>${l}: ${v} booking${v>1?'s':''} (${Math.round(v/tot*100)}%)</title></circle>`;acc+=ln;return o}).join('');
  return `<div class="dnt"><svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="Bookings by property type">${seg}<text x="70" y="69" text-anchor="middle" font-size="24" font-weight="800" fill="#1e1446">${tot}</text><text x="70" y="87" text-anchor="middle" font-size="11" fill="#6b6580">Bookings</text></svg>
   <ul>${rows.map(([l,v],i)=>`<li><i style="background:${C[i]}"></i><span>${l}</span><b>${Math.round(v/tot*100)}%</b></li>`).join('')}</ul></div>`}
function covMap(area){const el=$('#covm');if(!el)return;const pts2=area.filter(([x,n])=>n&&AREA_LL[x]);
  const fallback=()=>{el.classList.add('off');el.innerHTML=`<div class="covl">${pts2.map(([x,n])=>`<span>${ic('pin',13,2.2)}${esc(x)} <b>(${n})</b></span>`).join('')}</div>`};
  leaflet().then(L2=>{if(!document.body.contains(el))return;const m=L2.map(el,{zoomControl:false,scrollWheelZoom:false,doubleClickZoom:false,touchZoom:false,boxZoom:false,keyboard:false,attributionControl:true}).setView([13.0,77.63],10);
    L2.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',{maxZoom:16,attribution:'&copy; Esri'}).addTo(m);
    if(!pts2.length)return;m.invalidateSize();m.fitBounds(pts2.map(([x])=>AREA_LL[x]),{padding:[26,26],maxZoom:12,animate:false});
    /* areas closer than 32px on screen share one bubble, so nothing overlaps */
    let G=pts2.map(([x,n])=>({L:[[x,n]],n,ll:AREA_LL[x]}));
    for(let k=0;k<20;k++){let hit=null;for(let i=0;i<G.length&&!hit;i++)for(let j=i+1;j<G.length;j++)if(m.latLngToContainerPoint(G[i].ll).distanceTo(m.latLngToContainerPoint(G[j].ll))<32){hit=[i,j];break}
      if(!hit)break;const [i,j]=hit,a=G[i],b=G[j],L3=a.L.concat(b.L);G=G.filter((_,q)=>q!==i&&q!==j);G.push({L:L3,n:a.n+b.n,ll:[L3.reduce((t,[x])=>t+AREA_LL[x][0],0)/L3.length,L3.reduce((t,[x])=>t+AREA_LL[x][1],0)/L3.length]})}
    G.forEach(g=>{const ll=g.ll,nm=g.L.map(([x,n])=>`${x} (${n})`),big=g.L.slice().sort((p,q)=>q[1]-p[1])[0][0],lab=g.L.length>1?`${big} +${g.L.length-1}`:big;
      L2.marker(ll,{icon:L2.divIcon({className:'cvp',html:`<span class="cvn" data-n="${g.n}">${esc(lab)}</span><b class="${g.L.length>1?'m':''}">${g.n}</b>`,iconSize:[26,26],iconAnchor:[13,13]}),keyboard:false,title:nm.join(', ')}).bindTooltip(nm.map(esc).join('<br>'),{direction:'top',offset:[0,-12]}).addTo(m)});
    const box=el.getBoundingClientRect(),kept=[...el.querySelectorAll('.cvp b')].map(b=>b.getBoundingClientRect()),ov=(r,k)=>!(r.right<k.left||r.left>k.right||r.bottom<k.top||r.top>k.bottom);
    [...el.querySelectorAll('.cvn')].sort((p,q)=>q.dataset.n-p.dataset.n).forEach(s=>{const r=s.getBoundingClientRect();if(r.left<box.left+2||r.right>box.right-2||r.top<box.top+2||kept.some(k=>ov(r,k)))s.classList.add('hid');else kept.push(r)})}).catch(fallback)}
function recTxn(){if(!can('txns','e'))return deny('record transactions');
  dlg('Record a manual adjustment',`<p>For money that moved outside the gateway, such as a goodwill credit or a deduction agreed with an owner. Finance must approve it before it reaches a statement.</p><div class="two2">
   <label class="fl"><span class="lb">Booking ID</span><span class="inp"><input id="tb" maxlength="14" placeholder="BRP-2612-0000"></span></label><label class="fl"><span class="lb">Type</span><span class="inp"><select id="tt"><option>Goodwill credit to guest</option><option>Deduction from owner payout</option><option>Bank charge</option></select></span></label>
   <label class="fl"><span class="lb">Amount (₹)</span><span class="inp rupee"><input id="ta" inputmode="numeric" maxlength="7"></span></label></div><textarea class="ta" id="tz" placeholder="Reason (required, saved in the audit log)" maxlength="300"></textarea>`,()=>{
    const id=$('#tb').value.trim().toUpperCase(),amt=+$('#ta').value.replace(/\D/g,''),why=$('#tz').value.trim(),b=BK.find(x=>x.id===id);
    if(!b)return 'No booking with that ID.';if(!amt)return 'Add an amount.';if(amt>b.m.guest)return `Amount can't be more than the booking value (${inr(b.m.guest)}).`;if(why.length<5)return 'Add a reason.';
    log(`Recorded ${$('#tt').value.toLowerCase()} of ${inr(amt)} on ${id}, awaiting finance approval: ${why}`,id);toast('Saved. It waits for finance approval before it reaches any statement.')},'Save adjustment')}
function activity(){const L=A.audit.map(a=>({i:'pen',who:a.by,t:esc(a.what),at:a.at}));
  BK.slice(0,12).forEach(b=>L.push({i:'bag',who:nameOf(b.g),t:`${b.st==='Request'?'requested':b.st==='Cancelled'?'cancelled':'booked'} <span data-bk="${b.id}" style="color:var(--brand);font-weight:700;cursor:pointer">${b.id}</span> · ${esc(b.s.n)}`,at:b.st==='Cancelled'?cxTime(b):b.created}));
  tickets().forEach(t=>L.push({i:'help',who:t.who,t:`opened ticket ${t.id}: ${esc(t.sub)}`,at:t.at}));
  return L.sort((a,b)=>b.at-a.at)}

/* ---------- properties ---------- */
VIEWS.amen=()=>{const el=fresh(),ed=can('props','e'),AM=B.AMEN,AI=B.AM_IC||{};A.amx=A.amx||[];
  const all=[...new Set(Object.values(AM).flatMap(c=>c.has.concat(c.not)).concat(A.amx.map(x=>x.n)))].sort(),cats=Object.keys(CATN);
  const TAGS=[['fav','Broopi Pick','Chosen by guests: top ratings and few cancellations'],['sh','Star Host','Owner replies fast and keeps every booking'],['inst','Instant booking','Guests book without waiting for the owner'],['self','Self check-in','Smart lock or key box, no meeting needed']];
  el.innerHTML=`<div class="hi"><div><h2>Amenities & tags</h2><p>The amenity list the Broopi team picks from when adding a property, and the badges shown on property cards. Owners can't change amenities.</p></div>${ed?`<button type="button" class="btn" id="nam">${ic('plus',18,2.4)}Add amenity</button>`:''}</div>
   <section class="pnl"><div class="ph3"><h2>Amenities</h2><small class="fhint">${all.length} in the list · ✓ = usually offered for that type</small></div><div class="tw"><table class="tbl amt"><thead><tr><th>Amenity</th>${cats.map(c=>`<th class="num">${CATN[c]}</th>`).join('')}<th class="num">Properties</th></tr></thead><tbody>
    ${all.map(n=>{const x=A.amx.find(y=>y.n===n);return `<tr><td><span class="gl">${ic(AI[n]||'check',15,2)}<b>${esc(n)}</b>${x?' <span class="chip2 b">Added</span>':''}</span></td>${cats.map(c=>`<td class="num">${AM[c].has.includes(n)?'✓':'<span class="fhint">–</span>'}</td>`).join('')}<td class="num">${STAYS.filter(s=>(AM[s.t]||{has:[]}).has.includes(n)).length}</td></tr>`}).join('')}</tbody></table></div></section>
   <section class="pnl" style="margin-top:18px"><div class="ph3"><h2>Tags & badges</h2></div><div class="rps">${TAGS.map(([k,l,d])=>`<div class="rp"><i>${ic(k==='fav'?'star':k==='sh'?'shield':k==='inst'?'bolt':'key',20,2)}</i><b>${l}</b><small>${d}</small><small><b>${STAYS.filter(s=>s[k]).length}</b> of ${STAYS.length} properties</small></div>`).join('')}</div></section>`;
  $('#nam')?.addEventListener('click',()=>dlg('Add an amenity',`<label class="fl"><span class="lb">Amenity name</span><span class="inp"><input id="amn" maxlength="30" placeholder="EV charging"></span></label><p class="fhint" style="margin:12px 0 6px">Offered for</p><div class="ckg">${cats.map(c=>`<label><input type="checkbox" value="${c}"> ${CATN[c]}</label>`).join('')}</div>`,()=>{
    const n=$('#amn').value.trim(),cs=$$('.ckg input:checked',od).map(x=>x.value);if(n.length<3)return 'Add an amenity name.';if(all.some(x=>x.toLowerCase()===n.toLowerCase()))return 'That amenity is already in the list.';if(!cs.length)return 'Pick at least one property type.';
    A.amx.push({n,cats:cs});log(`Added amenity "${n}" for ${cs.map(c=>CATN[c]).join(', ')}`);VIEWS.amen();toast(`${n} added. You can now pick it when you edit a listing.`)},'Add amenity'))};
VIEWS.props=()=>{const sub=location.hash.split('/')[1];if(sub==='amen')return VIEWS.amen();let tab=sub==='req'?'req':'all',Q='',FS='';
  const el=fresh();
  const draw=()=>{const ap=approvals();
    el.innerHTML=`<div class="tb"><div class="stabs" role="group"><button type="button" data-t="all" aria-pressed="${tab==='all'}">All listings<b>${STAYS.length}</b></button><button type="button" data-t="req" aria-pressed="${tab==='req'}">Owner requests<b>${ap.length}</b></button></div><span class="grow"></span>
     ${tab==='all'?`<input class="fsrch" id="pq" type="search" placeholder="Search property, area or owner" value="${esc(Q)}" aria-label="Search properties"><select class="fsel" id="ps" aria-label="Status"><option value="">All statuses</option>${Object.keys(PST).map(s=>`<option ${s===FS?'selected':''}>${s}</option>`).join('')}</select>`:''}<button type="button" class="btn" data-add>${ic('plus',17,2.4)}Add property</button></div>
     <section class="pnl">${tab==='all'?table(['Property','Area','Owner','Status','#Rating','#Price','#Bookings (90d)','Featured'],STAYS.filter(s=>(!FS||propStatus(s.id)===FS)&&(!Q||(s.n+s.a+ownerOf(s.id)[1]).toLowerCase().includes(Q))).map(s=>({a:`data-p="${s.id}" style="cursor:pointer"`,c:[`<span class="gc">${pic(s.img,'').replace('<img','<img style="width:44px;height:44px;border-radius:12px;object-fit:cover"')}<span><b>${esc(s.n)}</b><small>${esc(s.kind)}</small></span></span>`,esc(s.a),esc(nameOf(ownerOf(s.id)[1])),`<span class="chip2 ${PST[propStatus(s.id)]}">${propStatus(s.id)}</span>`,s.c?`★ ${s.r}`:'New',inr(s.p),BK.filter(b=>b.p===s.id&&live(b)&&b.created>Date.now()-90*864e5).length,A.feat[s.id]?`<span class="chip2 b">${ic('star',12,2.4)}Home page</span>`:'—']})))
      :ap.length?`<div class="tkt">${ap.map((a,i)=>`<div class="tk"><button type="button" aria-expanded="true" style="cursor:default"><span><b>${esc(a.what)} · ${esc(S(a.p).n)}</b><small>${esc(nameOf(ownerOf(a.p)[1]))} · sent ${ago(a.at)}</small></span><span class="chip2 a">Waiting</span></button><div class="tkb"><div class="tlog"><div>${esc(a.d)}${a.k==='hist'||a.k==='reqs'?`<small>Current weekday price ${inr((OWN().price[a.p]||{}).wd||S(a.p).p)} · new prices never change confirmed bookings</small>`:''}</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-ok="${i}" style="min-height:40px">${ic('check',16,2.6)}Approve</button><button type="button" class="btn ghost" data-no="${i}" style="min-height:40px">Reject</button></div></div></div>`).join('')}</div>`:`<p class="empty2">${ic('check',18,2.4)} No owner requests waiting. Price changes over 25%, special prices and listing notes from owners appear here.</p>`}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;history.replaceState(null,'',tab==='req'?'#props/req':'#props');draw()}});
    $('#pq')?.addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();const p=e.target.selectionStart;draw();const n=$('#pq');n.focus();n.setSelectionRange(p,p)});
    $('#ps')?.addEventListener('change',e=>{FS=e.target.value;draw()});
    $$('[data-ok]',el).forEach(b=>b.addEventListener('click',()=>{if(!can('props','e'))return deny('approve owner requests');decide(ap[+b.dataset.ok],true);counts();draw();toast('Approved. The owner sees it in their dashboard.')}));
    $$('[data-no]',el).forEach(b=>b.addEventListener('click',()=>{if(!can('props','e'))return deny('reject owner requests');reasonDlg('Reject this request?','The owner sees your reason.',r=>{decide(ap[+b.dataset.no],false,r);counts();draw();toast('Rejected. The owner has been told why.')},'Reject','dng')}))};
  draw();el.addEventListener('click',e=>{if(e.target.closest('[data-add]'))return newSub('Add a property');const r=e.target.closest('[data-p]');if(r)openProp(r.dataset.p)})};
function openProp(id){const s=S(id),st=propStatus(id),o=ownerOf(id),L=BK.filter(b=>b.p===id),hist=A.audit.filter(a=>a.ent===id);
  const p=openD(esc(s.n),`<div style="border-radius:16px;overflow:hidden;height:170px">${pic(s.img,s.n).replace('<img','<img style="width:100%;height:100%;object-fit:cover"')}</div>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip2 ${PST[st]}">${st}</span>${A.feat[id]?`<span class="chip2 b">Featured on home page</span>`:''}${s.inst?'<span class="chip2 n">Instant Book</span>':'<span class="chip2 n">Request to book</span>'}</div>
   <div class="bx"><h3>${ic('building',17,2)}Listing</h3><div class="kv3"><div><span>Type</span><b>${esc(s.kind)}</b></div><div><span>Area</span><b>${esc(s.a)}, Bengaluru</b></div><div><span>Capacity</span><b>${s.g} guests · ${s.b} bedroom${s.b>1?'s':''} · ${s.ba} bath${s.ba>1?'s':''}</b></div><div><span>Base price</span><b>${inr(s.p)} / night</b></div><div><span>Owner</span><b>${esc(nameOf(o[1]))} · ${o[0]}</b></div><div><span>Verified</span><b>${s.own?dy(new Date(s.at)):st==='In verification'?'Not yet':dy(D(-120-hash(id)%200))+' · Prakash (Verification)'}</b></div></div></div>
   <div class="bx"><h3>${ic('bag',17,2)}Performance</h3><div class="kv3"><div><span>Bookings (all time)</span><b>${L.filter(live).length}</b></div><div><span>Upcoming</span><b>${L.filter(b=>['Request','Confirmed'].includes(b.st)).length}</b></div><div><span>Cancellations</span><b>${L.filter(b=>b.st==='Cancelled').length}</b></div><div><span>Rating</span><b>${s.c?`★ ${s.r} · ${s.c} reviews`:'No reviews yet'}</b></div><div><span>Gross booking value</span><b>${inr(L.filter(live).reduce((a,b)=>a+b.m.guest,0))}</b></div></div></div>
   <div class="bx"><h3>${ic('clock',17,2)}History</h3>${hist.length?`<ol class="btl">${hist.map(h=>`<li><i>${ic('pen',12,2.6)}</i><span><b>${esc(h.what)}</b><small>${esc(h.by)} · ${dy(new Date(h.at))}, ${tm(h.at)}</small></span></li>`).join('')}</ol>`:'<p class="fhint" style="margin:0">No admin changes yet.</p>'}</div>
   ${st==='Suspended'?'<p class="fhint">Suspended: new bookings are blocked. Existing bookings, guest chats, refunds and support stay active.</p>':''}`,
   `${st==='Published'?`<a class="btn ghost" href="listing.html?s=${id}" target="_blank" rel="noopener">${ic('search',16,2.2)}Public page</a>`:''}<button type="button" class="btn ghost" data-f>${ic('star',16,2.2)}${A.feat[id]?'Unfeature':'Feature'}</button><button type="button" class="btn ghost" data-st>Change status</button><button type="button" class="btn" data-el>${ic('pen',16,2.2)}Edit listing</button>`);
  $('[data-el]',p).addEventListener('click',()=>editStay(id));
  $('[data-f]',p).addEventListener('click',()=>{if(!can('props','e'))return deny('feature listings');A.feat[id]=!A.feat[id];log(`${A.feat[id]?'Featured':'Unfeatured'} ${s.n} on the home page`,id);openProp(id);toast(A.feat[id]?'Featured on the home page and search.':'Removed from featured.')});
  $('[data-st]',p).addEventListener('click',()=>{if(!can('props','e'))return deny('change listing status');if(st==='In verification'){toast('Publish this property from Onboarding after verification.');return}
    dlg('Change listing status',`<div class="rsn2">${[['Published','Bookable and visible in search'],['Paused','Hidden from search, no new bookings, owner can ask to resume'],['Suspended','Blocked by Broopi (quality or safety). Existing bookings continue'],['Archived','Removed permanently from the marketplace']].map(([k,d])=>`<label><input type="radio" name="ns" value="${k}" ${k===st?'checked':''}><span><b>${k}</b><br><small style="color:var(--muted)">${d}</small></span></label>`).join('')}</div><textarea class="ta" id="rz" placeholder="Reason (required, the owner is notified)" maxlength="300"></textarea>`,()=>{
      const ns=$('input[name=ns]:checked').value,r=$('#rz').value.trim();if(ns===st)return 'Pick a different status.';if(r.length<5)return 'Add a reason.';
      const up=BK.filter(b=>b.p===id&&['Request','Confirmed','In stay'].includes(b.st)).length;
      A.prop[id]={st:ns,reason:r};log(`Status of ${s.n}: ${st} → ${ns} (${r})`,id);counts();VIEWS.props();openProp(id);toast(`${s.n} is now ${ns}.${up&&ns!=='Published'?` ${up} existing booking(s) are kept.`:''}`)},'Update status')})}

/* ---------- onboarding ---------- */
VIEWS.onb=()=>{const L=subs(),el=fresh(),ver=location.hash.split('/')[1]==='ver',SG=ver?STAGES.slice(1,5):STAGES;
  el.innerHTML=`<div class="hi"><div><h2>${ver?'Verification queue':'Onboarding pipeline'}</h2><p>${ver?'Documents, site visits and fixes still open. A property can only be published after every document is verified and the site visit is passed.':'Only the Broopi team adds properties. Each one needs a registered owner, verified documents, a complete listing and a passed site visit before it is published.'}</p></div>${ver?'':`<button type="button" class="btn" id="nsub">${ic('plus',18,2.4)}Add property</button>`}</div>
   <div class="kb${ver?' k4':''}">${SG.map(st=>{const C2=L.filter(s=>s.stage===st);return `<section class="kcol"><h3>${st}<b>${C2.length}</b></h3>${C2.map(s=>{const miss=s.docs.filter(d=>d==='miss'||d==='exp').length,age=Math.round((Date.now()-s.at)/864e5);
     return `<button type="button" class="kc" data-s="${s.id}"><b>${esc(s.prop)}</b><small>${esc(s.area)} · ${esc(s.cat)}${s.units?` · ${s.units} units`:''}</small><small>${esc(nameOf(s.owner))} · ${s.id}</small><span class="km">${miss?`<span class="r">${miss} doc${miss>1?'s':''} missing</span>`:''}${s.insp&&st==='Inspection scheduled'?`<span class="w">${esc(s.insp)}</span>`:''}${s.ins?`<span>${esc(s.ins.split(' ')[0])}</span>`:'<span class="w">Unassigned</span>'}<span>${age?age+' d':'today'}</span></span></button>`}).join('')||'<p class="fhint" style="text-align:center">Empty</p>'}</section>`}).join('')}</div>`;
  el.addEventListener('click',e=>{const c=e.target.closest('[data-s]');if(c)openSub(c.dataset.s)});
  $('#nsub')?.addEventListener('click',()=>can('onb','e')?newSub('Add a property'):deny('onboarding'))};
function openSub(id){const s=subs().find(x=>x.id===id),edit=can('onb','e'),pub=A.role==='super'||A.role==='ops',i=STAGES.indexOf(s.stage),oa=s.own&&B.owners().find(o=>o.id===s.own),PO=subParts(s);
  const save=(patch,msg)=>{A.onb[id]={...(A.onb[id]||{}),stage:s.stage,docs:s.docs,chk:s.chk,ins:s.ins,insp:s.insp,...patch};saveA();log(msg,id);counts();VIEWS.onb();openSub(id)};
  const p=openD(`${esc(s.prop)}`,`<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip2 b">${s.stage}</span><span class="chip2 n">${s.id}</span></div>
   <div class="bx"><h3>${ic('user',17,2)}Owner & property</h3><div class="kv3"><div><span>Owner</span><b>${esc(nameOf(s.owner))}</b></div><div><span>Phone</span><b>${phoneOf(s.owner)}</b></div><div><span>Owner account</span><b>${oa?`${oa.id} · ${oa.st}`:'Not registered yet'}</b></div><div><span>Property</span><b>${esc(s.cat)} in ${esc(s.area)}</b></div><div><span>Submitted</span><b>${dy(new Date(s.at))}</b></div>${s.units?`<div><span>Inventory</span><b>${s.units} identical units (unit-level calendar)</b></div>`:''}</div>${!oa&&can('owners','e')?`<button type="button" class="btn ghost" data-ro2 style="margin-top:10px;min-height:40px">${ic('users',16,2.2)}Register this owner</button>`:''}</div>
   <div class="bx"><h3>${ic('building',17,2)}Listing</h3><div class="ckl">${PARTS.map(([k,n])=>`<div><span>${n}</span><span class="chip2 ${PO[k]?'g':'r'}">${PO[k]?'Done':'Missing'}</span></div>`).join('')}</div>${edit?`<button type="button" class="btn ghost" data-eds style="margin-top:10px;min-height:40px">${ic('pen',16,2.2)}${i===5?'Edit live listing':'Edit listing'}</button>`:''}</div>
   <div class="bx"><h3>${ic('doc',17,2)}Documents</h3><div class="ckl">${DOCS.map((d,k)=>`<div><span>${d}<br><span class="chip2 ${DOCST[s.docs[k]][0]}" style="margin-top:4px">${DOCST[s.docs[k]][1]}</span></span>${edit&&s.docs[k]!=='ok'&&s.docs[k]!=='na'?`<span class="seg"><button type="button" class="p" data-dv="${k}">Verify</button><button type="button" class="f" data-dr="${k}">Request</button></span>`:''}</div>`).join('')}</div></div>
   <div class="bx"><h3>${ic('cal',17,2)}Inspection</h3><div class="kv3" style="margin-bottom:10px"><div><span>Inspector</span><b>${s.ins?esc(s.ins):'Not assigned'}</b></div><div><span>Visit</span><b>${s.insp?esc(s.insp):'Not scheduled'}</b></div></div>
    <div class="ckl">${CHECK.map((c,k)=>`<div><span>${c}</span>${edit&&i>=2?`<span class="seg"><button type="button" class="p" data-ck="${k}:1" aria-pressed="${s.chk[k]===1}">Pass</button><button type="button" class="f" data-ck="${k}:0" aria-pressed="${s.chk[k]===0}">Fail</button></span>`:`<span class="chip2 ${s.chk[k]===1?'g':s.chk[k]===0?'r':'n'}">${s.chk[k]===1?'Pass':s.chk[k]===0?'Fail':'—'}</span>`}</div>`).join('')}</div>
    ${s.note?`<div class="req2" style="margin-top:10px"><small>Changes requested</small>${esc(s.note)}</div>`:''}</div>`,
   edit?`${i<2?`<button type="button" class="btn ghost" data-as>${ic('user',16,2.2)}${s.ins?'Reschedule':'Assign inspector'}</button>`:''}${i>=2&&i<5?`<button type="button" class="btn ghost" data-ch>Request changes</button>`:''}${i<5?`<button type="button" class="btn" data-nx>${i===0?'Start review':i===1?'Docs complete':i===2?'Mark inspected':i===3||i===4?(pub?'Approve & publish':'Recommend pass'):''}</button>`:`<a class="btn" href="${s.link?`listing.html?s=${s.link}`:'#props'}">View listing</a>`}`:'');
  $('[data-ro2]',p)?.addEventListener('click',()=>ownForm({n:s.owner,area:s.area,done:(oid,n)=>{A.onb[id]={...(A.onb[id]||{}),own:oid,owner:n};saveA()}}));
  if(!edit)return;
  $('[data-eds]',p)?.addEventListener('click',()=>editSub(id));
  $$('[data-dv]',p).forEach(b=>b.addEventListener('click',()=>{const d=[...s.docs];d[+b.dataset.dv]='ok';save({docs:d},`Verified "${DOCS[+b.dataset.dv]}" for ${s.prop}`)}));
  $$('[data-dr]',p).forEach(b=>b.addEventListener('click',()=>{const d=[...s.docs];d[+b.dataset.dr]='miss';save({docs:d,stage:i<1?'Documents pending':s.stage},`Requested "${DOCS[+b.dataset.dr]}" from ${s.owner}`);toast('Document marked as needed.')}));
  $$('[data-ck]',p).forEach(b=>b.addEventListener('click',()=>{const [k,v]=b.dataset.ck.split(':').map(Number),c=[...s.chk];c[k]=v;A.onb[id]={...(A.onb[id]||{}),stage:s.stage,docs:s.docs,chk:c,ins:s.ins,insp:s.insp};saveA();openSub(id)}));
  $('[data-as]',p)?.addEventListener('click',()=>dlg('Schedule inspection',`<label class="fl"><span class="lb">Verification executive</span><span class="inp"><select id="ie"><option>Prakash (Verification)</option><option>Lavanya (Verification)</option><option>Joseph (Verification)</option></select></span></label><label class="fl"><span class="lb">Visit date</span><span class="inp"><input type="date" id="idt" min="${iso(D(1))}" value="${iso(D(2))}"></span></label><label class="fl"><span class="lb">Time</span><span class="inp"><select id="itm"><option>10 AM</option><option>11 AM</option><option>3 PM</option><option>5 PM</option></select></span></label>`,()=>{
    const d=$('#idt').value;if(!d||d<iso(D(1)))return 'Pick a date from tomorrow.';save({ins:$('#ie').value,insp:`${wd(new Date(d+'T00:00'))}, ${$('#itm').value}`,stage:'Inspection scheduled'},`Scheduled inspection of ${s.prop} with ${$('#ie').value}`);toast('Inspection scheduled. Owner and inspector notified.')},'Schedule'));
  $('[data-ch]',p)?.addEventListener('click',()=>reasonDlg('Request changes','Tell the owner exactly what to fix. They get the checklist with your note.',r=>save({stage:'Changes required',note:r},`Requested changes for ${s.prop}: ${r}`),'Send to owner'));
  $('[data-nx]',p)?.addEventListener('click',()=>{
    if(i===1&&s.docs.some(d=>d==='miss'||d==='exp'||d==='rev'))return toast('Verify or request every document first.');
    if(i===2&&s.chk.some(c=>c===null))return toast('Mark every checklist item pass or fail first.');
    if(i>=3){if(s.docs.some(d=>d!=='ok'&&d!=='na'))return toast('All documents must be verified before approval.');const f=s.chk.filter(c=>c===0).length;
      if(f)return toast(`${f} checklist item${f>1?'s':''} failed. Request changes instead.`);
      if(!oa)return toast('Register the owner first. Every property needs an owner account.');if(oa.st!=='Active')return toast(`${oa.n}'s account is not active yet. Finish the owner registration first.`);
      const miss=PARTS.find(([k])=>!PO[k]);if(miss)return toast(`Listing is not complete: ${miss[1]}.`);
      if(!pub){save({rec:'Pass'},`Recommended pass for ${s.prop}`);return toast('Recommended. Operations will approve and publish.')}
      const link=s.link||publish(s);save({stage:'Approved',link},`Approved and published ${s.prop}`);return toast('Published. It is now live on the Broopi website.')}
    save({stage:STAGES[i+1]},`Moved ${s.prop} to ${STAGES[i+1]}`)})}

/* ---------- availability ---------- */
let AV=14;
VIEWS.avail=()=>{const el=fresh(),O=OWN();
  const P=STAYS.filter(s=>propStatus(s.id)!=='In verification'&&propStatus(s.id)!=='Archived'),days=[...Array(AV)].map((_,i)=>D(i));
  const cell=(s,d)=>{const k=iso(d),ov=(A.ovr[s.id]||{})[k],b=BK.find(b=>b.p===s.id&&['Request','Confirmed','In stay'].includes(b.st)&&d>=b.ci&&d<b.co);
    if(ov&&ov.t!=='open')return {t:ov.t==='maint'?'maint':'owner',ov,b};if(b)return {t:b.st==='Request'?'req':'book',b,ov};
    const ob=((O.blocks||{})[s.id]||{})[k];if(ob&&!ov)return {t:ob,src:'owner'};if(B.BLOCKED.has(d.getTime())&&!ov)return {t:'ext'};return {t:'',ov}};
  el.innerHTML=`<div class="tb"><span class="seg" role="group" aria-label="Range">${[14,30].map(n=>`<button type="button" data-n="${n}" aria-pressed="${AV===n}">${n} days</button>`).join('')}</span><span class="grow"></span>
    <div class="lgd" style="margin:0">${[['','Open'],['book','Booked'],['req','Request'],['owner','Unavailable'],['maint','Maintenance'],['ext','Other site']].map(([t,l])=>`<span><i class="${t?'t-'+t:''}"></i>${l}</span>`).join('')}<span><i style="box-shadow:0 0 0 2px #1e1446"></i>Admin override</span></div></div>
   <div class="agw"><table class="ag"><thead><tr><th class="pn">Property</th>${days.map(d=>`<th class="${d.getDay()===5||d.getDay()===6?'we':''}">${d.toLocaleDateString('en-IN',{weekday:'narrow'})}<br>${d.getDate()}</th>`).join('')}</tr></thead>
    <tbody>${P.map(s=>`<tr class="${propStatus(s.id)==='Suspended'?'sus':''}"><th class="pn" title="${esc(s.n)}">${esc(s.n)}<small>${esc(s.a)} · ${propStatus(s.id)}</small></th>${days.map(d=>{const c=cell(s,d);return `<td><button type="button" class="${c.t?'t-'+c.t:''}${c.ov?' ov':''}" data-c="${s.id}|${iso(d)}" title="${wd(d)}: ${c.b?(c.t==='req'?'Request · ':'Booked · ')+esc(nameOf(c.b.g)):c.t==='owner'?(c.src?'Blocked by owner':'Unavailable (admin)'):c.t==='maint'?'Maintenance':c.t==='ext'?'Booked on another site':'Open'}${c.ov?` · override: ${esc(c.ov.reason)}`:''}" aria-label="${esc(s.n)} ${wd(d)}">${c.b&&c.b.ci.getTime()===d.getTime()?esc(ini(c.b.g)):''}</button></td>`}).join('')}</tr>`).join('')}</tbody></table></div>
   <p class="fhint" style="margin-top:12px">${ic('info',14,2)} Tap a date to override it. Every override needs a reason and is logged with your name. Overrides never remove a confirmed booking.</p>`;
  $('.seg',el).addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b){AV=+b.dataset.n;VIEWS.avail()}});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;if(!can('avail','e'))return deny('override availability');
    const [pid,k]=b.dataset.c.split('|'),s=S(pid),d=new Date(k+'T00:00'),c=cell(s,d);
    dlg(`${esc(s.n)} · ${wd(d)}`,`${c.b?`<div class="req2"><small>${c.t==='req'?'Pending request':'Confirmed booking'} on this date</small>${esc(nameOf(c.b.g))} · ${c.b.id} · ${sd(c.b.ci)} – ${sd(c.b.co)}</div>`:''}
      <div class="rsn2">${[['open','Available','Guests can book this date'],['unavail','Unavailable','Blocked by Broopi on behalf of the owner'],['maint','Maintenance','Repairs, deep cleaning or inspection']].map(([v,l,dsc],i)=>`<label><input type="radio" name="ot" value="${v}" ${(c.ov?c.ov.t===v:i===0)?'checked':''}><span><b>${l}</b><br><small style="color:var(--muted)">${dsc}</small></span></label>`).join('')}</div>
      <textarea class="ta" id="rz" placeholder="Reason (required, saved in the audit log)" maxlength="200"></textarea>${c.ov?`<p class="fhint">Current override by ${esc(c.ov.by)}: ${esc(c.ov.reason)}</p>`:''}`,()=>{
      const t=$('input[name=ot]:checked').value,r=$('#rz').value.trim();if(r.length<5)return 'Add a reason for the override.';
      if(c.b&&c.t==='book'&&t!=='open')return `This date has a confirmed booking (${c.b.id}). Cancel or move the booking first — overrides can't create a double booking.`;
      (A.ovr[pid]=A.ovr[pid]||{})[k]={t,reason:r,by:first(ME),at:Date.now()};log(`Availability override ${s.n} ${sd(d)}: ${t} (${r})`,pid);VIEWS.avail();
      toast(c.b&&c.t==='req'&&t!=='open'?'Saved. The pending request will be declined automatically when it expires.':'Override saved.')},'Save override')})};

/* ---------- bookings ---------- */
VIEWS.bookings=()=>{const sub=location.hash.split('/')[1];let F=['req','up','stay','done','cx','ex'].includes(sub)?sub:'all',Q='',lim=MAX;
  const G2={all:()=>true,req:b=>b.st==='Request',up:b=>b.st==='Confirmed',stay:b=>b.st==='In stay',done:b=>b.st==='Completed',cx:b=>['Cancelled','Declined','Expired'].includes(b.st),ex:b=>b.st==='No-show'||!!A.disp[b.id]||(b.st==='Request'&&b.created+18*36e5<Date.now())};
  const el=fresh();
  const draw=()=>{const L=BK.filter(G2[F]).filter(b=>!Q||(b.id+b.g+b.s.n+b.o[1]).toLowerCase().includes(Q));
    el.innerHTML=`<div class="tb"><div class="stabs" role="group">${[['all','All'],['req','Pending'],['up','Confirmed'],['stay','In stay'],['done','Completed'],['cx','Cancelled'],['ex','Exceptions']].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${F===k}">${l}<b>${BK.filter(G2[k]).length}</b></button>`).join('')}</div></div>
     <div class="tb"><input class="fsrch" id="bq" type="search" placeholder="Booking ID, guest, property or owner" value="${esc(Q)}" aria-label="Search bookings"><span class="grow"></span>${can('reports')?`<button type="button" class="btn ghost" id="bcsv" style="min-height:44px">${ic('doc',16,2.2)}Export CSV</button>`:''}</div>
     <section class="pnl">${table(['Booking','Guest','Property · owner','Stay','#Amount','Status','Payment'],L.slice(0,lim).map(b=>({a:`data-bk="${b.id}" style="cursor:pointer"`,c:[`<span class="mono">${b.id}</span><small>${ago(b.created)}</small>`,`<b>${esc(nameOf(b.g))}</b>`,`${esc(b.s.n)}<small>${esc(nameOf(b.o[1]))}</small>`,`${sd(b.ci)} – ${sd(b.co)}<small>${b.n} night${b.n>1?'s':''} · ${b.ad+b.ch} guest${b.ad+b.ch>1?'s':''}</small>`,`<b>${inr(b.m.guest)}</b>`,bchip(b),`<span class="chip2 ${TST[txn(b).st]}">${txn(b).st}</span>`]})),L.length>lim?`Showing ${lim} of ${L.length} · <button type="button" class="lk2" id="more">Show more</button>`:'')}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){F=b.dataset.f;lim=MAX;draw()}});
    $('#bq').addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();lim=MAX;const p=e.target.selectionStart;draw();$('#bq').focus();$('#bq').setSelectionRange(p,p)});
    $('#more')?.addEventListener('click',()=>{lim+=MAX;draw()});
    $('#bcsv')?.addEventListener('click',()=>csv(`broopi-bookings-${iso(today)}.csv`,[['Booking','Created','Guest','Property','Owner','Check-in','Check-out','Nights','Guests','Guest paid','Discount','Commission','Owner payout','Status']].concat(L.map(b=>[b.id,new Date(b.created).toISOString(),nameOf(b.g),b.s.n,b.o[1],iso(b.ci),iso(b.co),b.n,b.ad+b.ch,b.m.guest,b.m.disc,b.m.com,b.m.net,BST[b.st][1]]))))};
  draw();if(/^BRP-/.test(sub||''))openBk(sub)};
function openBk(id){const b=BK.find(x=>x.id===id);if(!b)return;const t=txn(b),m=b.m,q=m.q,fin=can('txns','e'),ops=can('bookings','e')&&A.role!=='fin';
  const ev=[[b.created,'Booking created','Quote snapshot saved · '+(b.offer?`offer ${b.offer}`:'no offer'),''],[t.at,'Payment '+(b.st==='Request'?'authorised':'captured'),`${b.pm} · ${t.pay}`,'']];
  if(b.st==='Request')ev.push([b.created+2*6e4,'Waiting for owner',`Auto-expires ${wd(new Date(b.created+24*36e5))}, ${tm(b.created+24*36e5)}`,'w']);
  if(['Confirmed','In stay','Completed'].includes(b.st))ev.push([b.created+(b.s.inst?6e4:3*36e5),b.s.inst?'Instant confirmation':'Confirmed by owner','Invoice issued',''],[b.ci.getTime()+14*36e5,'Check-in',wd(b.ci),b.ci<=today?'':'w']);
  if(b.st==='Completed')ev.push([b.co.getTime()+11*36e5,'Check-out',wd(b.co),'']);
  if(b.ref)ev.push([b.refAt,`Refund ${inr(b.ref)} by Broopi`,`${b.refWhy||''} · ${t.refPending?'pending at gateway':'completed'}`,t.refPending?'w':'']);
  if(['Cancelled','Declined','Expired'].includes(b.st))ev.push([cxTime(b),`${b.st} by ${b.st==='Expired'?'system':b.by||'guest'}`,b.reason||'',' x'],[Date.now(),t.refPending?'Refund pending at gateway':'Refund '+(t.refAmt?'completed':'not applicable'),t.refAmt?inr(t.refAmt):'','x']);
  const p=openD(`Booking ${b.id}`,`<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">${bchip(b)}<span class="chip2 ${TST[t.st]}">${t.st}</span></div>
   <div class="bx"><h3>${ic('user',17,2)}Guest & stay</h3><div class="kv3"><div><span>Lead guest</span><b>${esc(nameOf(b.g))}</b></div><div><span>Phone</span><b>${A.role==='mkt'?'Hidden':phoneOf(b.g)}</b></div><div><span>Email</span><b>${A.role==='mkt'?'Hidden':mailOf(b.g)}</b></div><div><span>Property</span><b>${esc(b.s.n)}</b></div><div><span>Owner</span><b>${esc(nameOf(b.o[1]))}</b></div><div><span>Dates</span><b>${wd(b.ci)} – ${wd(b.co)} · ${b.n} night${b.n>1?'s':''}</b></div><div><span>Guests</span><b>${b.ad} adult${b.ad>1?'s':''}${b.ch?` + ${b.ch} ${b.ch>1?'children':'child'}`:''}</b></div></div></div>
   ${A.role==='mkt'?'':`<div class="bx"><h3>${ic('wallet',17,2)}Customer price</h3>${rows2(B.payLines(q,{code:b.offer,tot:'Customer paid'}))}</div><div class="bx"><h3>${ic('key',17,2)}Owner payout</h3>${rows2(B.ownLines(q,b.st==='Cancelled'?1-(b.refund??100)/100:1))}<p class="fhint">Tax rule ${q.R.tv}, commission rule ${q.R.cv}</p></div>`}
   <div class="bx"><h3>${ic('clock',17,2)}Timeline</h3><ol class="btl">${ev.sort((a,z)=>a[0]-z[0]).map(([at,tt,s2,c])=>`<li class="${c.trim()}"><i>${ic(c.includes('x')?'x':c==='w'?'clock':'check',12,2.8)}</i><span><b>${tt}</b><small>${esc(s2)} · ${dy(new Date(at))}, ${tm(at)}</small></span></li>`).join('')}</ol></div>`,
   `${fin&&['Confirmed','In stay','Completed'].includes(b.st)?`<button type="button" class="btn ghost" data-inv>${ic('doc',16,2.2)}Invoice</button>`:''}${fin&&['Confirmed','Completed','In stay','Cancelled'].includes(b.st)&&!t.refPending?`<button type="button" class="btn ghost" data-rf>Refund</button>`:''}${ops&&b.st==='Request'?`<button type="button" class="btn ghost" data-nob2>Decline</button><button type="button" class="btn" data-okb2>${ic('check',16,2.6)}Confirm for owner</button>`:''}${ops&&b.st==='Confirmed'?`<button type="button" class="btn dng" data-cx>Cancel booking</button>`:''}`);
  $('[data-okb2]',p)?.addEventListener('click',()=>actBk(b.id,true));$('[data-nob2]',p)?.addEventListener('click',()=>actBk(b.id,false));
  $('[data-inv]',p)?.addEventListener('click',()=>openInv(b.id));
  $('[data-rf]',p)?.addEventListener('click',()=>{const mx=B.add2(m.guest,-t.refAmt);if(mx<=0)return toast('This booking is already fully refunded.');
    dlg('Issue a refund',`<p>${b.id} · paid ${B.inr2(m.guest)} by ${b.pm}${t.refAmt?` · already refunded ${inr(t.refAmt)}`:''}.</p><label class="fl"><span class="lb">Amount (max ${B.inr2(mx)})</span><span class="inp rupee"><input id="ra" inputmode="decimal" value="${mx}"></span></label><textarea class="ta" id="rz" placeholder="Reason (required, part of the credit note)" maxlength="300"></textarea><p class="fhint">Shown as “Refund pending” until the gateway confirms. A credit note is created automatically.</p>`,()=>{
      const a=+$('#ra').value.replace(/[^\d.]/g,''),r=$('#rz').value.trim();if(!a||a>mx)return `Enter an amount up to ${B.inr2(mx)}.`;if(r.length<5)return 'Add a reason.';
      A.bk[id]={...(A.bk[id]||{}),ref:(b.ref||0)+a,refAt:Date.now(),refWhy:r};log(`Refund ${inr(a)} on ${id}: ${r}`,id);counts();route();openBk(id);toast('Refund sent to the gateway. Status stays pending until confirmed.')},'Send refund','dng')});
  $('[data-cx]',p)?.addEventListener('click',()=>reasonDlg('Cancel this booking?',`Broopi cancels on behalf of guest or owner. The guest gets a full refund and both sides are notified.`,r=>{A.bk[id]={...(A.bk[id]||{}),base:'Cancelled',by:'Broopi',reason:r,refund:100,cancelAt:new Date().toISOString()};log(`Cancelled ${id}: ${r}`,id);counts();route();openBk(id);toast('Booking cancelled. Full refund started.')},'Cancel booking','dng'))}

/* ---------- customers ---------- */
VIEWS.customers=()=>{let Q='';const el=fresh(),T=tickets();
  const C2=[...new Set(BK.map(b=>b.g))].map(n=>{const L=BK.filter(b=>b.g===n);return {n,L,id:`CUS-${String(hash(n)).slice(0,5)}`,spend:L.filter(live).reduce((a,b)=>a+b.m.guest,0),last:L.reduce((a,b)=>b.ci>a?b.ci:a,new Date(0)),tk:T.filter(t=>t.who===n).length,st:(A.cust[n]||{}).st||'Active'}}).sort((a,b)=>b.spend-a.spend);
  const draw=()=>{const L=C2.filter(c=>!Q||(c.n+c.id).toLowerCase().includes(Q));
    el.innerHTML=`<div class="tb"><input class="fsrch" id="cq" type="search" placeholder="Search name or customer ID" value="${esc(Q)}" aria-label="Search customers"><span class="grow"></span><span class="fhint" style="margin:0">${pii()?'Full contact details visible for your role':'Contact details masked for your role'}</span></div>
     <section class="pnl">${table(['Customer','Contact','Verified','#Bookings','#Spend','Last stay','#Tickets','Status'],L.map(c=>({a:`data-c="${esc(c.n)}" style="cursor:pointer"`,c:[gcell(nameOf(c.n),c.id),`${phoneOf(c.n)}<small>${mailOf(c.n)}</small>`,`<span class="chip2 g">${ic('check',12,3)}Mobile</span>`,c.L.length,inr(c.spend),c.last.getTime()?sd(c.last):'—',c.tk||'—',`<span class="chip2 ${c.st==='Active'?'g':'r'}">${c.st}</span>`]})))}</section>`;
    $('#cq').addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();const p=e.target.selectionStart;draw();$('#cq').focus();$('#cq').setSelectionRange(p,p)})};
  draw();el.addEventListener('click',e=>{const r=e.target.closest('[data-c]');if(!r)return;const c=C2.find(x=>x.n===r.dataset.c);
    const p=openD(esc(nameOf(c.n)),`<div class="gcard"><span class="gi">${ini(c.n)}</span><span><b>${esc(nameOf(c.n))}</b><small>${c.id} · ${phoneOf(c.n)} · ${mailOf(c.n)}</small></span></div>
     <div class="bx"><h3>${ic('bag',17,2)}Bookings</h3><div class="act">${c.L.map(b=>`<div><i>${ic('bag',15,2)}</i><span><b data-bk="${b.id}" style="cursor:pointer;color:var(--brand)">${b.id}</b> · ${esc(b.s.n)}<br><small style="white-space:normal">${sd(b.ci)} – ${sd(b.co)} · ${inr(b.m.guest)}</small></span>${bchip(b)}</div>`).join('')}</div></div>
     <div class="bx"><h3>${ic('help',17,2)}Support history</h3>${tickets().filter(t=>t.who===c.n).map(t=>`<p style="margin:0 0 6px;font-size:14px"><b>${t.id}</b> · ${esc(t.sub)} · <span class="chip2 ${TKS[t.st]||'n'}">${t.st}</span></p>`).join('')||'<p class="fhint" style="margin:0">No tickets.</p>'}</div>
     ${c.st!=='Active'?`<div class="req2"><small>Restricted</small>${esc((A.cust[c.n]||{}).reason||'')}</div>`:''}`,can('customers','e')&&A.role!=='fin'?`<button type="button" class="btn ${c.st==='Active'?'dng':''}" data-r>${c.st==='Active'?'Restrict account':'Lift restriction'}</button>`:'');
    $('[data-r]',p)?.addEventListener('click',()=>reasonDlg(c.st==='Active'?'Restrict this account?':'Lift the restriction?',c.st==='Active'?'A restricted customer can log in and see bookings, but cannot make new bookings.':'The customer can book again.',r2=>{A.cust[c.n]={st:c.st==='Active'?'Restricted':'Active',reason:r2};log(`${c.st==='Active'?'Restricted':'Unrestricted'} customer ${c.id}: ${r2}`);VIEWS.customers();toast('Account updated.')},c.st==='Active'?'Restrict':'Lift restriction',c.st==='Active'?'dng':''))})};

/* ---------- owners ---------- */
/* Owners never register themselves: Super Admin and Operations create, activate, deactivate and reset owner accounts. */
const OST={Active:'g','KYC in review':'a',Deactivated:'r'};
const KYC=['Photo ID','PAN card','Ownership proof','Address proof'];
const leads=()=>LS('broopi-leads',[]);
const setLead=(id,p)=>put('broopi-leads',leads().map(l=>l.id===id?{...l,...p}:l));
const fileBad=f=>!/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(f.type)?'Documents must be a PDF, JPG, PNG or WebP.':f.size>10*1048576?'Each document can be up to 10 MB.':'';
function ownForm(o={}){if(!can('owners','e'))return deny('manage owner accounts');const e0=o.acc,v=e0||{n:o.n||'',phone:o.phone||'',email:o.email||'',own:{}},w=v.own||{};
  const f=(id,lb,inp)=>`<label class="fl"><span class="lb">${lb}</span><span class="inp">${inp}</span></label>`,sel=(L,x)=>L.map(y=>`<option ${y===x?'selected':''}>${y}</option>`).join('');
  dlg(e0?`Edit owner ${e0.id}`:'Register a property owner',`${e0?'':'<p>Only the Broopi team can create owner accounts. The login ID and password are issued after KYC is verified.</p>'}
   <h3 class="eh">Contact details</h3><div class="two2">${f('wn','Full name (as on ID)',`<input id="wn" maxlength="60" autocomplete="off" value="${esc(v.n)}">`)}${f('wm','Mobile number',`<input id="wm" inputmode="tel" maxlength="14" autocomplete="off" placeholder="98765 43210" value="${esc((v.phone||'').replace(/^\+91\s*/,''))}">`)}</div>
   <div class="two2">${f('we2','Email address',`<input id="we2" type="email" maxlength="80" autocomplete="off" value="${esc(v.email||'')}">`)}${f('wa','Home address',`<input id="wa" maxlength="140" autocomplete="off" value="${esc(v.addr||'')}">`)}</div>
   <h3 class="eh">Property ownership</h3><div class="two2">${f('wt','Right to list the property',`<select id="wt">${sel(['Owner','Joint owner','Power of attorney','Lease with sublet permission'],w.type)}</select>`)}${f('wd2','Ownership document no.',`<input id="wd2" maxlength="40" autocomplete="off" placeholder="Sale deed or lease number" value="${esc(w.doc||'')}">`)}</div>
   ${f('wp','Property address',`<input id="wp" maxlength="160" autocomplete="off" value="${esc(w.addr||o.area||'')}">`)}
   <h3 class="eh">KYC</h3><div class="two2">${f('wk','PAN',`<input id="wk" maxlength="10" autocomplete="off" style="text-transform:uppercase" placeholder="${e0&&e0.pan?esc(e0.pan):'ABCPK1234F'}">`)}${f('wg','GSTIN (optional)',`<input id="wg" maxlength="15" autocomplete="off" style="text-transform:uppercase" value="${esc(v.gst||'')}">`)}</div>
   ${e0?'':`<div class="two2">${KYC.map((k,i)=>f('wf'+i,k,`<input type="file" id="wf${i}" accept=".pdf,image/jpeg,image/png,image/webp">`)).join('')}</div><p class="fhint">You can add a missing document later. In this preview only the file name is kept. Please use test documents.</p>`}`,()=>{
    const n=$('#wn').value.trim().replace(/\s+/g,' '),m=$('#wm').value.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,''),em=$('#we2').value.trim().toLowerCase(),pan=$('#wk').value.trim().toUpperCase(),gst=$('#wg').value.trim().toUpperCase(),pa=$('#wp').value.trim(),ad=$('#wa').value.trim();
    if(n.length<3)return "Add the owner's full name.";if(!/^[6-9]\d{9}$/.test(m))return 'Add a valid 10-digit Indian mobile number.';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return 'Add a valid email address.';
    const ph=`+91 ${m.slice(0,5)} ${m.slice(5)}`,dup=B.owners().find(x=>(!e0||x.id!==e0.id)&&(x.phone===ph||x.email===em));if(dup)return `${dup.id} already uses this mobile or email. Every owner needs a separate account.`;
    if(!e0&&ad.length<8)return "Add the owner's home address.";if(!e0&&pa.length<5)return 'Add the property address.';
    if((!e0||pan)&&!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan))return 'Enter a valid PAN, like ABCPK1234F.';if(gst&&!/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/.test(gst))return 'Enter a valid 15-character GSTIN, or leave it empty.';
    const rec={n,phone:ph,email:em,addr:ad,gst,own:{type:$('#wt').value,doc:$('#wd2').value.trim(),addr:pa}};if(pan)rec.pan=pan.slice(0,4)+'•••••'+pan.slice(-1);
    if(e0){B.saveOwner(e0.id,rec);reOwn();log(`Edited owner details ${e0.id}`,e0.id);counts();VIEWS.owners();openOwner(e0.id);toast('Owner details saved.');return}
    const F=KYC.map((_,i)=>$('#wf'+i).files[0]),fb=F.filter(Boolean).map(fileBad).find(Boolean);if(fb)return fb;
    const id=B.addOwner({...rec,st:'KYC in review',at:Date.now(),by:`${first(ME)} (${ROLES[A.role]})`,kyc:F.map((x,i)=>({n:KYC[i],f:x?x.name.slice(0,60):'',st:x?'rev':'miss'}))});if(!id)return 'This preview has no storage left. Clear the site data and try again.';
    reOwn();log(`Registered owner ${id}: ${n}`,id);o.done&&o.done(id,n);counts();const show=()=>openOwner(id);if(curR==='owners'){VIEWS.owners();show()}else{PEND=show;location.hash='#owners'}toast(`${id} created. Verify the KYC documents to issue the login.`)},e0?'Save details':'Register owner');
  od.classList.add('wide')}
function credsDlg(o,pw,t){const url=new URL('login.html?role=owner',location.href).href,txt=`Broopi owner login\n${url}\nLogin ID: ${o.id}\nTemporary password: ${pw}\nValid for 72 hours. You will set your own password at first login.`;
  dlg(t,`<p>Share these privately with <b>${esc(o.n)}</b>. The password is shown only once.</p><div class="crd"><div><span>Login ID</span><b>${o.id}</b></div><div><span>Temporary password</span><b>${esc(pw)}</b></div></div><button type="button" class="btn ghost" id="ccp">${ic('doc',16,2.2)}Copy login details</button><p class="fhint">Valid for 72 hours. The owner must set a new password at first login. The live system sends this by email and SMS; this preview does not send anything.</p>`,()=>{},'Done');
  $('#ccp').addEventListener('click',()=>navigator.clipboard.writeText(txt).then(()=>toast('Login details copied.'),()=>toast('Copy is blocked by the browser. Please select and copy the text.')))}
function openOwner(id){const a=B.owners().find(x=>x.id===id);if(!a)return;const O=OWN(),me=id==='OWN-1001',k=OWNERS.findIndex(x=>x[0]===id),ed=can('owners','e')&&A.role!=='fin',P=STAYS.filter(s=>ownerOf(s.id)[0]===id);
  const bank=me&&O.bank?O.bank:{...bankOf(id,a.n),st:k===5?'Failed':k>8?'Not added':'Verified'},ky=a.kyc,ready=ky&&ky.every(d=>d.st==='ok'),set=p=>{B.saveOwner(id,p);reOwn();counts();if(curR==='owners')VIEWS.owners();openOwner(id)};
  const p=openD(esc(nameOf(a.n)),`<div class="gcard"><span class="gi">${ini(a.n)}</span><span><b>${esc(nameOf(a.n))}</b><small>${phoneOf(a.n)} · ${esc(mailOf(a.n))}</small></span></div>
   <div class="bx"><h3>${ic('key',17,2)}Owner account</h3><div class="kv3"><div><span>Login ID</span><b>${a.st==='KYC in review'?'Issued after KYC':id}</b></div><div><span>Status</span><b><span class="chip2 ${OST[a.st]}">${a.st}</span></b></div><div><span>Registered</span><b>${dy(new Date(a.at))}${a.by?` · ${esc(a.by)}`:''}</b></div><div><span>Last login</span><b>${a.seen?ago(a.seen):a.must?'Not yet, temporary password issued':'No login recorded'}</b></div>${a.reason&&a.st==='Deactivated'?`<div><span>Reason</span><b>${esc(a.reason)}</b></div>`:''}</div></div>
   ${a.own?`<div class="bx"><h3>${ic('home',17,2)}Ownership</h3><div class="kv3"><div><span>Right to list</span><b>${esc(a.own.type||'')}</b></div><div><span>Property address</span><b>${esc(a.own.addr||'')}</b></div><div><span>Document no.</span><b>${esc(a.own.doc||'Not added')}</b></div></div></div>`:''}
   ${ky?`<div class="bx"><h3>${ic('doc',17,2)}KYC documents</h3><div class="ckl">${ky.map((d,i)=>`<div><span>${d.n}${d.f?`<br><small class="fhint" style="overflow-wrap:anywhere">${esc(d.f)}</small>`:''}<br><span class="chip2 ${DOCST[d.st][0]}" style="margin-top:4px">${DOCST[d.st][1]}</span></span>${ed&&d.st!=='ok'?`<span class="seg">${d.st==='rev'?`<button type="button" class="p" data-kv="${i}">Verify</button>`:''}<button type="button" data-ku="${i}">${d.f?'Replace':'Upload'}</button></span>`:''}</div>`).join('')}</div></div>`:''}
   <div class="bx"><h3>${ic('building',17,2)}Properties</h3><div class="act">${P.map(s=>`<div><i>${ic('home',15,2)}</i><span><b>${esc(s.n)}</b><br><small>${esc(s.a)} · ${inr(s.p)}/night</small></span><span class="chip2 ${PST[propStatus(s.id)]}">${propStatus(s.id)}</span></div>`).join('')||'<p class="fhint" style="margin:0">No live property yet.</p>'}</div>${ed&&can('onb','e')&&a.st!=='Deactivated'?`<button type="button" class="btn ghost" data-ap style="margin-top:10px;min-height:40px">${ic('plus',16,2.4)}Add property</button>`:''}</div>
   <div class="bx"><h3>${ic('card',17,2)}Payout bank</h3><div class="kv3">${bank.st==='Not added'?'<div><span>Account</span><b>Not added yet</b></div>':`<div><span>Account</span><b>${esc(bank.bank)} •••• ${esc(bank.last)}</b></div><div><span>Status</span><b>${bank.st}${bank.st==='Failed'?' · IFSC mismatch':bank.st==='Verifying'?' · ₹1 test deposit sent':''}</b></div>`}<div><span>PAN</span><b>${pii()||A.role==='fin'?esc(a.pan||'ABCP•••••K')+(ready||!ky?' · verified':''):'Hidden for your role'}</b></div></div></div>
   ${me?`<div class="bx"><h3>${ic('doc',17,2)}Documents</h3><div class="act">${(O.docs||[]).map((d,i)=>`<div><i>${ic('doc',15,2)}</i><span><b>${esc(d.n)}</b><br><small style="white-space:normal">${esc(d.p)}${d.exp?' · expires '+dy(new Date(d.exp+'T00:00')):''}</small></span>${ed&&d.st==='Expiring'?`<button type="button" class="tbtn" data-rn="${i}">Add renewal</button>`:`<span class="chip2 ${d.st==='Verified'?'g':'a'}">${d.st}</span>`}</div>`).join('')||'<p class="fhint" style="margin:0">The sample documents load after the owner logs in once.</p>'}</div></div>
    <div class="bx"><h3>${ic('users',17,2)}Helpers with access</h3>${(O.team||[]).map((t,i)=>`<p style="margin:0 0 6px;font-size:14px"><b>${esc(t.n)}</b> · ${esc(t.role)} · ${esc(t.sc)}${t.st?` <span class="chip2 a">Waiting</span>${ed?` <span class="seg"><button type="button" data-ha="${i}">Approve</button><button type="button" data-hr="${i}">Reject</button></span>`:''}`:''}</p>`).join('')||'<p class="fhint" style="margin:0">None</p>'}</div>`:''}`,
   `${(can('owners','e')||A.role==='fin')&&bank.st==='Verifying'?`<button type="button" class="btn" data-vb>${ic('check',16,2.6)}Confirm bank (₹1 credited)</button>`:''}${ed?`<button type="button" class="btn ghost" data-ed>${ic('pen',16,2.2)}Edit</button>${a.st==='Active'?`<button type="button" class="btn ghost" data-rp>Reset password</button><button type="button" class="btn dng" data-off>Deactivate</button>`:a.st==='Deactivated'?`<button type="button" class="btn" data-on>Activate account</button>`:`<button type="button" class="btn" data-fin>${ic('check',16,2.6)}Complete registration</button>`}`:''}`);
  const on=(q,f)=>$$(q,p).forEach(b=>b.addEventListener('click',()=>f(b))),ownLog=(w)=>{const O2=OWN();(O2.audit=O2.audit||[]).unshift({what:w,at:Date.now(),by:`${first(ME)} (Broopi)`});return O2};
  on('[data-kv]',b=>{const L=ky.map(x=>({...x}));L[+b.dataset.kv].st='ok';log(`Verified ${L[+b.dataset.kv].n} for ${id}`,id);set({kyc:L})});
  on('[data-ku]',b=>{const i=+b.dataset.ku;dlg(`Upload ${ky[i].n}`,`<p>For ${esc(a.n)}. In this preview only the file name is kept. Please use a test document.</p><label class="fl"><span class="lb">PDF or photo, up to 10 MB</span><span class="inp"><input type="file" id="kf" accept=".pdf,image/jpeg,image/png,image/webp"></span></label>`,()=>{const x=$('#kf').files[0];if(!x)return 'Choose a file.';const bad=fileBad(x);if(bad)return bad;const L=ky.map(y=>({...y}));L[i]={...L[i],f:x.name.slice(0,60),st:'rev'};log(`Uploaded ${L[i].n} for ${id}`,id);set({kyc:L})},'Upload')});
  on('[data-fin]',()=>{if(!ready)return toast('Upload and verify every KYC document first.');const pw=B.issueLogin(id);if(!pw)return toast('Could not save the login in this browser.');log(`Completed registration and issued login for ${id}`,id);set({st:'Active'});credsDlg(a,pw,'Owner registered')});
  on('[data-rp]',()=>dlg('Reset this owner\'s password?',`<p>${esc(a.n)} (${id}) gets a new temporary password. The old password stops working now.</p>`,()=>{const pw=B.issueLogin(id);if(!pw)return 'Could not save the login in this browser.';log(`Reset password for ${id}`,id);openOwner(id);credsDlg(a,pw,'New temporary password');return false},'Reset password'));
  on('[data-off]',()=>reasonDlg('Deactivate this owner account?','The owner cannot log in. Their live homes are paused, and existing bookings are kept.',r=>{const L=P.filter(s=>propStatus(s.id)==='Published');L.forEach(s=>A.prop[s.id]={st:'Paused',reason:'Owner account deactivated',auto:1});log(`Deactivated owner ${id}: ${r}`,id);set({st:'Deactivated',reason:r});toast(`${id} deactivated.${L.length?` ${L.length} home${L.length>1?'s':''} paused.`:''}`)},'Deactivate','dng'));
  on('[data-on]',()=>{P.forEach(s=>{if((A.prop[s.id]||{}).auto)delete A.prop[s.id]});log(`Activated owner ${id}`,id);set({st:'Active',reason:''});toast(`${id} is active again. Homes paused by the deactivation are live.`)});
  on('[data-ed]',()=>ownForm({acc:a}));on('[data-ap]',()=>newSub('Add a property',id));
  on('[data-rn]',b=>dlg('Add renewed document',`<p>${esc(O.docs[+b.dataset.rn].n)} for ${esc(O.docs[+b.dataset.rn].p)}</p><label class="fl"><span class="lb">Renewed document</span><span class="inp"><input type="file" id="rf" accept=".pdf,image/jpeg,image/png,image/webp"></span></label><label class="fl"><span class="lb">New expiry date</span><span class="inp"><input type="date" id="rd" min="${iso(D(30))}"></span></label>`,()=>{const x=$('#rf').files[0];if(!x)return 'Choose the document.';if(fileBad(x))return fileBad(x);if(!$('#rd').value||$('#rd').value<iso(D(30)))return 'Add an expiry date at least 30 days away.';
    const i=+b.dataset.rn,O2=ownLog(`Broopi renewed ${O.docs[i].n}`);O2.docs[i]={...O2.docs[i],st:'Verified',exp:$('#rd').value};put('broopi-owner',O2);log(`Renewed ${O.docs[i].n} for ${id}`,id);openOwner(id);toast('Document renewed.')},'Save'));
  on('[data-ha]',b=>{const i=+b.dataset.ha,O2=ownLog(`Broopi approved access for ${O.team[i].n}`);delete O2.team[i].st;put('broopi-owner',O2);log(`Approved helper ${O.team[i].n} for ${id}`,id);openOwner(id)});
  on('[data-hr]',b=>{const i=+b.dataset.hr,O2=ownLog(`Broopi did not approve access for ${O.team[i].n}`);O2.team.splice(i,1);put('broopi-owner',O2);log(`Rejected helper ${O.team[i].n} for ${id}`,id);openOwner(id)});
  on('[data-vb]',()=>{const O2=OWN();O2.bank.st='Verified';(O2.audit=O2.audit||[]).unshift({what:'Broopi verified your new payout account',at:Date.now(),by:'Broopi Finance'});put('broopi-owner',O2);log(`Verified new payout bank for ${a.n}`);counts();if(curR==='owners')VIEWS.owners();openOwner(id);toast('Bank verified. Payouts resume in the next batch.')})}
VIEWS.owners=()=>{const el=fresh(),tab=location.hash.split('/')[1]==='leads'?'leads':'own',LD=leads(),O=OWN(),ed=can('owners','e')&&A.role!=='fin';
  const head=`<div class="tb"><div class="stabs" role="group"><button type="button" data-t="own" aria-pressed="${tab==='own'}">Owner accounts<b>${OWNERS.length}</b></button><button type="button" data-t="leads" aria-pressed="${tab==='leads'}">Enquiries<b>${LD.filter(l=>l.st!=='Registered').length}</b></button></div><span class="grow"></span>${ed?`<button type="button" class="btn" data-reg>${ic('plus',17,2.4)}Register owner</button>`:''}</div>`;
  const L=B.owners().map((a,k)=>{const P=STAYS.filter(s=>ownerOf(s.id)[0]===a.id),bank=k===0&&O.bank?O.bank:{...bankOf(a.id,a.n),st:k===5?'Failed':k>8?'Not added':'Verified'},vk=(a.kyc||[]).filter(d=>d.st==='ok').length;
    return {a,P,bank,gbv:BK.filter(b=>b.o[0]===a.id&&live(b)).reduce((x,b)=>x+b.m.guest,0),docs:a.kyc?(vk===a.kyc.length?'All valid':`${vk} of ${a.kyc.length} verified`):k===0||k===3?'1 expiring':'All valid'}});
  el.innerHTML=head+`<section class="pnl">${tab==='own'?table(['Owner','Login ID','#Properties','KYC & documents','Payout bank','#Booking value','Account'],L.map(({a,P,bank,gbv,docs})=>({a:`data-o="${a.id}" style="cursor:pointer"`,c:[gcell(nameOf(a.n)),a.st==='KYC in review'?'<small>Issued after KYC</small>':`<b class="mono">${a.id}</b>`,P.length,`<span class="chip2 ${docs==='All valid'?'g':'a'}">${docs}</span>`,bank.st==='Not added'?'<small>Not added</small>':`${esc(bank.bank)} ••${esc(bank.last)}<small><span class="chip2 ${bank.st==='Verified'?'g':bank.st==='Failed'?'r':'a'}">${bank.st}</span></small>`,inr(gbv),`<span class="chip2 ${OST[a.st]}">${a.st}</span>`]})))
    :LD.length?table(['Enquiry','Property','Contact','Message','Status','Actions'],LD.map(l=>({c:[`<b>${esc(nameOf(l.n))}</b><small>${l.id} · ${ago(l.at)}</small>`,`${esc(l.type)}<small>${esc(l.area)} · ${esc(l.count)}</small>`,pii()?`+91 ${esc(l.phone)}<small>${esc(l.email||'')}</small>`:`+91 ${esc(l.phone.slice(0,2))}••••••${esc(l.phone.slice(-2))}`,esc(l.msg||'—'),`<span class="chip2 ${l.st==='New'?'a':l.st==='Registered'?'g':'b'}">${l.st}</span>${l.own?`<small>${l.own}</small>`:''}`,ed&&l.st!=='Registered'?`${l.st==='New'?`<button type="button" class="tbtn" data-ct="${l.id}">Mark contacted</button> `:''}<button type="button" class="tbtn p" data-lr="${l.id}">Register owner</button>`:'—']})))
    :`<p class="empty2">No enquiries yet. When someone sends the form on the “List your property” page, it appears here. An enquiry never creates an account.</p>`}</section>${tab==='own'?'<p class="fhint">Owners cannot sign up. Only Super Admin and Operations can create, activate, deactivate or reset an owner account.</p>':''}`;
  el.addEventListener('click',e=>{const q=s=>e.target.closest(s),t=q('[data-t]'),r=q('[data-o]'),c=q('[data-ct]'),lr=q('[data-lr]');
    if(t){history.replaceState(null,'',t.dataset.t==='leads'?'#owners/leads':'#owners');return VIEWS.owners()}if(q('[data-reg]'))return ownForm();
    if(c){setLead(c.dataset.ct,{st:'Contacted'});log(`Marked enquiry ${c.dataset.ct} as contacted`);counts();return VIEWS.owners()}
    if(lr){const l=LD.find(x=>x.id===lr.dataset.lr);return ownForm({n:l.n,phone:l.phone,email:l.email,area:l.area,done:id=>{setLead(l.id,{st:'Registered',own:id});history.replaceState(null,'','#owners')}})}
    if(r)openOwner(r.dataset.o)})};

/* ---------- messages ---------- */
VIEWS.messages=()=>{let F='all',cur=null;const el=fresh();
  el.innerHTML=`<div class="tb"><span class="seg" role="group">${[['all','All'],['flag','Flagged'],['sup','Support chats']].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${F===k}">${l}</button>`).join('')}</span></div><div class="obox" id="obox"><div class="otl" id="otl"></div><section class="oth" id="oth"></section></div>`;
  const list=()=>{const T=threads().filter(t=>F==='all'||(F==='flag'?t.flag:t.kind==='sup'));
    $('#otl').innerHTML=T.map(x=>`<button type="button" class="oti" data-t="${x.id}" aria-current="${cur===x.id}"><span class="gi${x.kind==='sup'?' sup':''}">${x.kind==='sup'?ic('help',20,2):ini(x.b.g)}</span><span><b>${esc(x.kind==='bk'?`${nameOf(x.b.g)} ↔ ${nameOf(x.b.o[1])}`:x.name)}</b><small>${esc(x.sub)}</small><span class="ls">${x.flag?'<span class="flag">'+ic('flag',11,2.6)+'Flagged</span> ':''}${esc((x.last?.text||'').split('\n')[0])}</span></span><span><time>${ago(x.last.t)}</time></span></button>`).join('')||'<p class="empty2">No conversations.</p>'};
  const open=id=>{const x=threads().find(t=>t.id===id);if(!x)return;cur=id;$('#obox').classList.add('open');list();const edit=can('messages','e');
    $('#oth').innerHTML=`<div class="othh"><button type="button" class="dx tbk2" aria-label="Back">${ic('back',20,2.4)}</button><div class="grow"><b>${esc(x.kind==='bk'?`${nameOf(x.b.g)} ↔ ${nameOf(x.b.o[1])}`:x.name)}</b><small>${esc(x.sub)}</small></div>${x.kind==='bk'&&edit?`<button type="button" class="btn ghost" data-fl style="min-height:38px;padding:0 12px;font-size:13px">${ic('flag',15,2.4)}${A.flags[x.id]?'Unflag':'Flag'}</button><button type="button" class="btn" data-es style="min-height:38px;padding:0 12px;font-size:13px">${A.newtk.some(t=>t.bk===x.b.id)?'View ticket':'Open ticket'}</button>`:''}</div>
     <div class="oms">${x.flag?`<div class="osys" style="background:#ffe4ea;color:#be123c">${ic('flag',12,2.6)} ${esc(x.auto||'Flagged by '+A.flags[x.id])}</div>`:''}${x.kind==='bk'?`<div class="obk">${bchip(x.b)}<span class="grow"><b data-bk="${x.b.id}" style="cursor:pointer">${x.b.id}</b> · ${esc(x.b.s.n)}</span></div>`:'<div class="osys">Automated welcome message sent at sign-up</div>'}
      ${x.msgs.map(m=>`<div class="obb ${m.side==='l'?'g':'h'}">${esc(m.text)}<time>${m.side==='l'?(x.kind==='sup'?esc(first(x.id==='osupport'?OW1:ME)):esc(nameOf(x.b.g))):(x.kind==='sup'?esc(m.who||'Broopi'):esc(nameOf(x.b.o[1])))} · ${tm(m.t)}</time></div>`).join('')}</div>
     ${x.kind==='sup'&&edit?`<form class="ocmp" id="acmp"><textarea id="atx" rows="1" placeholder="Reply as ${x.id==='support'?'Kavya (Support)':'Ravi (Owner success)'}" aria-label="Reply"></textarea><button type="submit" aria-label="Send">${ic('send',19,2.2)}</button></form>`:x.kind==='bk'?'<p class="fhint" style="padding:10px 16px;margin:0;border-top:1px solid var(--line)">Guest–host chats are read-only for Broopi. Flag it or open a ticket to step in.</p>':''}`;
    const ms=$('.oms');ms.scrollTop=ms.scrollHeight;
    $('.tbk2').addEventListener('click',()=>{$('#obox').classList.remove('open');cur=null;list()});
    $('[data-fl]')?.addEventListener('click',()=>{if(A.flags[x.id])delete A.flags[x.id];else A.flags[x.id]=`${first(ME)} (${ROLES[A.role]})`;log(`${A.flags[x.id]?'Flagged':'Unflagged'} conversation on ${x.b.id}`);saveA();counts();open(id)});
    $('[data-es]')?.addEventListener('click',()=>{const ex=A.newtk.find(t=>t.bk===x.b.id);if(ex){location.hash='#tickets';setTimeout(()=>openTk(ex.id),60);return}
      const tid='TKT-'+(25120+A.newtk.length);A.newtk.push({id:tid,src:'Customer',who:x.b.g,cat:'Guest complaint',sub:`Chat flagged on ${x.b.id}: ${x.auto||'needs Broopi'}`,pri:'High',st:'Open',at:Date.now(),as:'Imran (Ops)',dispute:1,bk:x.b.id,log:[{by:`${first(ME)} (${ROLES[A.role]})`,t:Date.now(),text:`Opened from the guest–host chat. Last message: “${(x.last?.text||'').slice(0,140)}”`,internal:1}]});
      log(`Opened ticket ${tid} from conversation ${x.b.id}`);counts();open(id);toast(`Ticket ${tid} opened and assigned to Operations.`)});
    $('#acmp')?.addEventListener('submit',e=>{e.preventDefault();const v=$('#atx').value.trim();if(!v)return;const st=LS('broopi-msgs',{});(st[x.id]=st[x.id]||[]).push({from:'them',who:x.id==='support'?'Kavya':'Ravi',t:Date.now(),text:v});put('broopi-msgs',st);log(`Replied in ${x.id==='support'?'guest':'owner'} support chat`);open(id);toast(`Sent. ${x.id==='support'?'The guest':'The owner'} sees it in their Messages.`)})};
  list();$('.seg',el).addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){F=b.dataset.f;$$('.seg button',el).forEach(z=>z.setAttribute('aria-pressed',z===b));list()}});
  $('#otl').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)open(b.dataset.t)});
  if(innerWidth>960){const T=threads();if(T.length)open((T.find(t=>t.flag)||T[0]).id)}};

/* ---------- tickets ---------- */
VIEWS.tickets=()=>{let F=location.hash.split('/')[1]==='disp'?'disp':'open';const el=fresh();
  const draw=()=>{const T=tickets(),L=T.filter(t=>F==='all'||(F==='open'?t.open:F==='breach'?t.breach:F==='disp'?t.dispute:!t.open));
    el.innerHTML=`<div class="tb"><div class="stabs" role="group">${[['open','Open'],['breach','Past SLA'],['disp','Disputes'],['done','Resolved'],['all','All']].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${F===k}">${l}<b>${T.filter(t=>k==='all'||(k==='open'?t.open:k==='breach'?t.breach:k==='disp'?t.dispute:!t.open)).length}</b></button>`).join('')}</div></div>
     <section class="pnl">${table(['Ticket','From','Category','Priority','SLA','Assignee','Status'],L.map(t=>({a:`data-t="${t.id}" style="cursor:pointer"`,c:[`<b>${esc(t.sub)}</b><small>${t.id} · ${ago(t.at)}</small>`,`${esc(nameOf(t.who))}<small>${t.src}</small>`,esc(t.cat),`<span class="chip2 ${t.pri==='Urgent'?'r':t.pri==='High'?'a':'n'}">${t.pri}</span>`,t.open?(t.breach?`<span class="chip2 r">Breached ${Math.round((Date.now()-t.due)/36e5)} h</span>`:`${Math.max(1,Math.round((t.due-Date.now())/36e5))} h left`):'—',t.as?esc(t.as):'<span class="chip2 a">Unassigned</span>',`<span class="chip2 ${TKS[t.st]||'n'}">${t.st}</span>`]})))}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){F=b.dataset.f;draw()}})};
  draw();el.addEventListener('click',e=>{const r=e.target.closest('tr[data-t]');if(r)openTk(r.dataset.t)})};
function openTk(id){const t=tickets().find(x=>x.id===id),edit=can('tickets','e');
  const p=openD(`${t.id}`,`<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip2 ${TKS[t.st]||'n'}">${t.st}</span><span class="chip2 ${t.pri==='Urgent'?'r':t.pri==='High'?'a':'n'}">${t.pri}</span>${t.dispute?'<span class="chip2 r">Dispute</span>':''}${t.breach?'<span class="chip2 r">SLA breached</span>':''}</div>
   <div><b style="color:#1e1446;font-size:16px">${esc(t.sub)}</b><p class="fhint" style="margin:4px 0 0">${t.src} · ${esc(nameOf(t.who))} · ${esc(t.cat)}${t.bk?` · <span data-bk="${t.bk}" style="color:var(--brand);cursor:pointer;font-weight:700">${t.bk}</span>`:''}</p></div>
   <div class="tlog">${t.log.map(l=>`<div ${l.internal?'style="background:#fffcf3;border-color:#f5d48c"':''}><small>${esc(l.by)}${l.internal?' · internal note':''} · ${dy(new Date(l.t))}, ${tm(l.t)}</small>${esc(l.text)}</div>`).join('')}</div>
   ${edit?`<div class="two2"><label class="fl"><span class="lb">Status</span><span class="inp"><select id="tst">${['Open','In progress',t.src==='Owner'?'Waiting for owner':'Waiting for customer','Escalated','Resolved','Closed'].map(s=>`<option ${s===t.st||(t.st==='Waiting for you'&&s==='Waiting for owner')?'selected':''}>${s}</option>`).join('')}</select></span></label>
    <label class="fl"><span class="lb">Assignee</span><span class="inp"><select id="tas">${['','Kavya (Support)','Ravi (Owner success)','Imran (Ops)','Nisha (Finance)'].map(s=>`<option value="${s}" ${s===t.as?'selected':''}>${s||'Unassigned'}</option>`).join('')}</select></span></label></div>
    <textarea class="ta" id="trp" placeholder="Reply to ${esc(first(t.who))}, or add an internal note" maxlength="1000"></textarea><label style="display:flex;gap:8px;align-items:center;font-size:14px;color:var(--ink2)"><input type="checkbox" id="tin" style="accent-color:var(--brand)"> Internal note (not shown to ${t.src.toLowerCase()})</label>`:''}`,
   edit?`<button type="button" class="btn" data-sv>Save & send</button>`:'');
  $('[data-sv]',p)?.addEventListener('click',()=>{const st=$('#tst').value,as=$('#tas').value,v=$('#trp').value.trim(),inn=$('#tin').checked,who=as||`${first(ME)} (${ROLES[A.role]})`;
    if(st==='Resolved'&&!v&&!t.log.some(l=>l.by!==t.who))return toast('Add a resolution note before resolving.');
    const entry=v?{by:inn?who:who.replace('Ravi (Owner success)','Ravi · Broopi'),t:Date.now(),text:v,internal:inn?1:0}:null;
    if(t.owner){const O=OWN(),k=O.tickets.findIndex(x=>x.id===id);if(k>=0){if(entry&&!inn)O.tickets[k].log.push({by:'Ravi · Broopi',t:Date.now(),text:v});O.tickets[k].st=st==='Waiting for owner'?'Waiting for you':st;O.tickets[k].as=as;put('broopi-owner',O)}
      if(entry&&inn)A.tk[id]={...(A.tk[id]||{}),notes:[...((A.tk[id]||{}).notes||[]),entry]}}
    else{const base=tickets().find(x=>x.id===id);A.tk[id]={st,as,log:entry?base.log.concat(entry):base.log}}
    saveA();log(`Ticket ${id}: ${st}${as?' · '+as:''}${v?' · replied':''}`);counts();VIEWS.tickets();openTk(id);toast(t.owner&&!inn&&v?'Reply sent. The owner sees it in their Support page.':'Ticket updated.')})}

/* ---------- finance: shared helpers ---------- */
const i2=B.inr2,per=ts=>iso(new Date(ts)).slice(0,7),PERS=[...Array(6)].map((_,i)=>per(new Date(today.getFullYear(),today.getMonth()-i,1)));
const perN=p=>new Date(p+'-01T00:00').toLocaleDateString('en-IN',{month:'long',year:'numeric'});
let FP=per(Date.now()); /* month shown in Taxes, Commission and Reconciliation */
const perSel=()=>`<label class="tsel">${ic('cal',16,2)}<b>${FP==='all'?'All months':perN(FP)}</b><select data-per aria-label="Month">${PERS.map(p=>`<option value="${p}" ${p===FP?'selected':''}>${perN(p)}</option>`).join('')}<option value="all" ${FP==='all'?'selected':''}>All months</option></select>${ic('down',14,2.4)}</label>`;
const inPer=ts=>FP==='all'||per(ts)===FP,tot=(L,f)=>B.add2(...L.map(f)),fk=(i,v,l,s,c='')=>`<div class="kpi${c}"><span class="ki">${ic(i,20,2)}</span><b>${v}</b><span>${l}</span><small>${s}</small></div>`;
const k4=(...a)=>`<div class="kpis k4">${a.join('')}</div>`;
const tabsH=(L,cur)=>`<div class="stabs" role="group">${L.map(([k,l,n])=>`<button type="button" data-f="${k}" aria-pressed="${cur===k}">${l}${n!=null?`<b>${n}</b>`:''}</button>`).join('')}</div>`;
const caOk=()=>[1,2,3,4,5].every(k=>(B.payCfg().ca[k]||{}).st==='Confirmed');
const caNote=()=>caOk()?'':`<div class="ro" style="margin-bottom:14px">${ic('shield',16,2.2)}<span>Sample figures. Live tax deductions and payouts stay off until Broopi's chartered accountant confirms the treatment in writing. <a class="lk2" href="#settings/ca">See the 5 points</a></span></div>`;
const moreH=(L,lim)=>L.length>lim?`Showing ${lim} of ${L.length} · <button type="button" class="lk2" data-more>Show more</button>`:'';
const rows2=L=>`<div class="kv3">${B.lineHTML(L,'b','tt')}</div>`;
const csvB=(l='Download CSV')=>`<button type="button" class="btn ghost" data-csv style="min-height:44px">${ic('doc',16,2.2)}${l}</button>`;
const poC=s=>`<span class="chip2 ${B.PAYST[s]}">${s}</span>`,cd2=x=>`<span class="mono">${x}</span>`;
const paidB=()=>BK.filter(b=>['Confirmed','In stay','Completed','No-show','Cancelled'].includes(b.st));
/* what is left of each amount after a cancellation refund; every finance screen reads these same numbers */
function led(b){const t=txn(b),k=b.st==='Cancelled'?1-(b.refund??100)/100:1,f=x=>Math.round(x*100*k)/100,q=b.m.q,o=B.ownShare(q,k),good=b.ref||0;
  const d={t,k,col:b.m.guest,ref:t.refAmt,good,list:o.list,com:f(q.com),gst:f(q.gst),val:f(q.taxable),cgst:f(q.cgst),ocom:o.com,ogst:o.gst,obase:o.base,tds:o.tds,net:o.net,od:o.od,bd:f(B.add2(q.disc,-q.own.od))};
  d.rnd=B.add2(d.col,-d.ref,d.good,d.bd,-d.com,-d.gst,-d.cgst,-d.ocom,-d.ogst,-d.tds,-d.net);d.ok=Math.abs(d.rnd)<.1;return d}
const invOf=()=>Object.fromEntries(invList().filter(x=>x.type==='Invoice').map(x=>[x.b.id,x.no]));
/* tabs, search, month and "show more" work the same way on every finance page */
function bindF(el,draw,h){el.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){h.f(f.dataset.f);return draw()}if(e.target.closest('[data-more]')){h.more();return draw()}if(e.target.closest('[data-csv]'))h.csv()});
  el.addEventListener('change',e=>{if(e.target.matches('[data-per]')){FP=e.target.value;draw()}});
  el.addEventListener('input',e=>{if(!e.target.matches('[data-q]'))return;const p=e.target.selectionStart;h.q(e.target.value.trim().toLowerCase());draw();const n=$('[data-q]',el);n.focus();n.setSelectionRange(p,p)})}

/* ---------- payments ---------- */
const FAILP=[{id:'TXN0099142211',why:'UPI timeout, no booking created',amt:8505,at:Date.now()-3*36e5,pm:'UPI'},{id:'TXN0099140873',why:'Card declined by the bank',amt:31200,at:Date.now()-20*36e5,pm:'Card'}];
VIEWS.txns=()=>{let F='all',Q='',lim=MAX;const el=fresh(),FT=['all','Successful','Pending','Failed','Refunded','Partially refunded','Refund pending','Disputed'];
  const draw=()=>{const T=BK.map(txn),hit=t=>!Q||(t.id+t.pay+t.b.id+t.b.g+t.b.s.n+t.b.o[1]).toLowerCase().includes(Q),L=T.filter(t=>(F==='all'||t.st===F)&&hit(t)),X=FAILP.filter(x=>(F==='all'||F==='Failed')&&(!Q||x.id.toLowerCase().includes(Q))),cap=T.filter(t=>['Successful','Partially refunded','Disputed'].includes(t.st));
    el.innerHTML=k4(fk('card',kfmt(Math.round(tot(cap,t=>t.b.m.guest))),'Collected from customers',`${cap.length} successful payments`),fk('timer',T.filter(t=>t.st==='Pending').length,'Pending','Authorised, waiting for the owner'),fk('x',FAILP.length,'Failed','No booking created'),fk('clock',T.filter(t=>t.refPending).length,'Refunds pending','Waiting for the payment gateway',' hot'))+
     `<div class="tb">${tabsH(FT.map(k=>[k,k==='all'?'All':k,k==='all'?T.length+FAILP.length:k==='Failed'?FAILP.length:T.filter(t=>t.st===k).length]),F)}</div><div class="tb"><input class="fsrch" data-q type="search" placeholder="Booking, reference, customer, property or owner" value="${esc(Q)}" aria-label="Search payments"><span class="grow"></span>${can('txns','e')?csvB():''}</div>
     <section class="pnl">${table(['Date','Booking','Customer','Property · owner','Gateway reference','#Amount','#Refund','Status'],X.map(x=>({c:[`${sd(new Date(x.at))}<small>${tm(x.at)}</small>`,'Not created','Not recorded',esc(x.why),`${cd2(x.id)}<small>${x.pm}</small>`,i2(x.amt),'0','<span class="chip2 r">Failed</span>']})).concat(L.slice(0,lim).map(t=>({a:`data-x="${t.b.id}"`,c:[`${sd(new Date(t.at))}<small>${tm(t.at)}</small>`,cd2(t.b.id),esc(nameOf(t.b.g)),`${esc(t.b.s.n)}<small>${esc(nameOf(t.b.o[1]))}</small>`,`${cd2(t.pay)}<small>${t.b.pm}</small>`,`<b>${i2(t.b.m.guest)}</b>`,t.refAmt?i2(t.refAmt):'0',`<span class="chip2 ${TST[t.st]}">${t.st}</span>`]}))),moreH(L,lim))}</section>`};
  bindF(el,draw,{f:v=>{F=v;lim=MAX},q:v=>{Q=v;lim=MAX},more:()=>{lim+=MAX},csv:()=>csv(`broopi-payments-${iso(today)}.csv`,[['Date','Transaction','Booking','Customer','Property','Owner','Gateway order','Gateway payment','Method','Amount','Refund','Status']].concat(BK.map(txn).map(t=>[iso(new Date(t.at)),t.id,t.b.id,t.b.g,t.b.s.n,t.b.o[1],t.order,t.pay,t.b.pm,t.b.m.guest,t.refAmt,t.st])))});
  el.addEventListener('click',e=>{const r=e.target.closest('[data-x]');if(r)openTx(r.dataset.x)});draw()};
function openTx(bid){const b=BK.find(x=>x.id===bid),m=b.m,q=m.q,t=txn(b),R=q.R,live=!['Pending','Not charged'].includes(t.st);
  const L=[['Customer collection','Gateway',m.guest],['Owner-listed tariff','Owner',-q.list],...(q.disc?[[`Discount ${b.offer}, funded by ${fundOf(b.offer)}`,'Discount',q.disc]]:[]),['Broopi commission from customer','Commission',-q.com],['Accommodation GST','GST payable',-q.gst],['GST on Broopi commission','GST payable',-q.cgst]];
  const P=[['Owner-listed tariff','Owner',q.list],...(q.own.od?[['Owner-funded discount','Discount',-q.own.od]]:[]),...(R.og?[[`Owner-side GST deduction (${q.rate}%)`,'GST withheld',-q.own.gst]]:[]),[`TDS (${R.tds}%)`,'TDS payable',-q.own.tds],[`Broopi commission from owner (${R.com}%)`,'Commission',-q.own.com],['Owner payout','Owner bank',-q.own.net]];
  const lt=X=>`<table class="ldg"><thead><tr><th>Entry</th><th>Account</th><th class="num">Amount</th></tr></thead><tbody>${X.map(([n,a,v])=>`<tr><td>${n}</td><td>${a}</td><td class="num ${v<0?'db':'cr'}">${v<0?'':'+'}${i2(v)}</td></tr>`).join('')}</tbody></table>`;
  const p=openD(`Payment ${t.id}`,`<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip2 ${TST[t.st]}">${t.st}</span><span class="chip2 n">${b.pm}</span></div>
   <div class="bx"><h3>${ic('card',17,2)}References</h3><div class="kv3"><div><span>Booking</span><b data-bk="${b.id}" style="cursor:pointer;color:var(--brand)">${b.id}</b></div><div><span>Date</span><b>${dy(new Date(t.at))}, ${tm(t.at)}</b></div><div><span>Customer</span><b>${esc(nameOf(b.g))}</b></div><div><span>Property</span><b>${esc(b.s.n)}</b></div><div><span>Owner</span><b>${esc(nameOf(b.o[1]))}</b></div><div><span>Gateway order</span><b class="mono">${t.order}</b></div><div><span>Gateway payment</span><b class="mono">${t.pay}</b></div><div><span>Settlement</span><b class="mono">${t.settle||'Not yet'}</b></div></div></div>
   <div class="bx"><h3>${ic('user',17,2)}Customer payment ledger</h3>${lt(L)}</div>
   <div class="bx"><h3>${ic('key',17,2)}Owner payout ledger</h3>${lt(P)}</div>
   <div class="bx"><h3>${ic('doc',17,2)}Other entries</h3><div class="kv3"><div><span>Refund to customer${t.refPending?' (pending at the gateway)':''}</span><b>${i2(-t.refAmt)}</b></div><div><span>Gateway charges (estimate, gateway not chosen)</span><b>${i2(live?-m.gw:0)}</b></div></div><p class="fhint">Rates saved with this booking: tax rule ${R.tv}, commission rule ${R.cv}. Entries are never edited. A correction is added as a new entry.${b.st==='Cancelled'?' After the cancellation, commission, taxes and payout are reduced by the same share as the refund.':''}</p></div>`,
   can('txns','e')&&['Confirmed','In stay','Completed'].includes(b.st)?`<button type="button" class="btn ghost" data-inv>${ic('doc',16,2.2)}Invoice</button><button type="button" class="btn ghost" data-dp>${t.st==='Disputed'?'Clear dispute':'Mark disputed'}</button>`:'');
  $('[data-inv]',p)?.addEventListener('click',()=>openInv(b.id));
  $('[data-dp]',p)?.addEventListener('click',()=>{const on=!A.disp[b.id];if(on){A.disp[b.id]=1;if(payOf(b).st!=='Paid')setPo(b,{st:'On hold',why:'Customer dispute'},'Held because of a dispute')}else{const held=payOf(b).why==='Customer dispute';delete A.disp[b.id];if(held)setPo(b,{st:'Pending'},'Dispute cleared')}
    log(`${on?'Marked':'Cleared'} dispute on ${b.id}`,b.id);counts();if(curR==='txns')VIEWS.txns();openTx(bid);toast(on?'Marked as disputed. An unpaid owner payout is put on hold.':'Dispute cleared.')})}

/* ---------- taxes ---------- */
const TXK={gst:['Accommodation GST','To be remitted','Remitted'],cg:['GST on commission','To be remitted','Remitted'],og:['GST deducted from owner','CA to confirm','Adjusted'],tds:['TDS','To be deposited','Deposited']};
const txSt=(k,p)=>(A.txp[k+':'+p]||{}).st||(p>=per(Date.now())?'Open':TXK[k][1]),txC=s=>({Open:'b',Remitted:'g',Deposited:'g',Adjusted:'g',Reconciled:'g','Return filed':'g'})[s]||'a';
const panOf=o=>{const a=B.owners().find(x=>x.id===o[0])||{};return !a.kyc?'Verified':a.pan?(a.kyc[0]&&a.kyc[0].st==='ok'?'Verified':'To verify'):'Missing'};
VIEWS.taxes=()=>{let F=(location.hash.split('/')[1])||'gst',lim=MAX;const el=fresh(),isO=k=>k==='og'||k==='tds';
  const rowsOf=k=>{const inv=isO(k)?{}:invOf(),at=b=>isO(k)?+addDays(b.ci,1):b.created;return paidB().filter(b=>inPer(at(b))).map(b=>({b,l:led(b),inv:inv[b.id]||'',p:per(at(b))})).filter(x=>x.l.k>0)};
  const draw=()=>{const G=rowsOf('gst'),O2=rowsOf('tds'),L=isO(F)?O2:G,sc=r=>`<span class="chip2 ${txC(txSt(F,r.p))}">${txSt(F,r.p)}</span>`,rule=F==='rules'||F==='calc';
    const T={gst:[['Booking','Invoice','Property','#Taxable value','#Rate','#GST amount','Period status'],r=>[cd2(r.b.id),cd2(r.inv),esc(r.b.s.n),i2(r.l.val),r.b.m.q.rate+'%',`<b>${i2(r.l.gst)}</b>`,sc(r)]],
      cg:[['Booking','Invoice','#Commission (taxable value)','#Rate','#GST amount','Period status'],r=>[cd2(r.b.id),cd2(r.inv),i2(r.l.com),r.b.m.q.R.cg+'%',`<b>${i2(r.l.cgst)}</b>`,sc(r)]],
      og:[['Booking','Owner','#Base','#Rate','#GST deducted','Payout','Period status'],r=>[cd2(r.b.id),esc(nameOf(r.b.o[1])),i2(r.l.obase),r.b.m.q.rate+'%',`<b>${i2(r.l.ogst)}</b>`,poC(payOf(r.b).st),sc(r)]],
      tds:[['Booking','Owner','PAN','#Base','#Rate','#TDS','Deducted on','Deposit status'],r=>{const p=payOf(r.b),pn=panOf(r.b.o);return [cd2(r.b.id),esc(nameOf(r.b.o[1])),`<span class="chip2 ${pn==='Verified'?'g':'a'}">${pn}</span>`,i2(r.l.obase),r.b.m.q.R.tds+'%',`<b>${i2(r.l.tds)}</b>`,p.st==='Paid'?sd(new Date(p.at||p.due)):'With payout',sc(r)]}]}[F];
    el.innerHTML=caNote()+k4(fk('home',i2(tot(G,r=>r.l.gst)),'Accommodation GST','Paid by customers on the stay'),fk('wallet',i2(tot(G,r=>r.l.cgst)),'GST on commission','Paid by customers on the commission'),fk('key',i2(tot(O2,r=>r.l.ogst)),'GST deducted from owners','Withheld at payout'),fk('doc',i2(tot(O2,r=>r.l.tds)),'TDS','Withheld at payout'))+
     `<div class="tb">${tabsH([['gst','Accommodation GST'],['cg','GST on commission'],['og','Deducted from owner'],['tds','TDS'],['calc','Calculator'],['rules','Tax rules']],F)}</div>${rule?'':`<div class="tb">${perSel()}${FP!=='all'&&can('taxes','e')?`<button type="button" class="btn ghost" data-ps style="min-height:44px">Update ${F==='tds'?'deposit':'remittance'} status</button>`:''}<span class="grow"></span>${csvB('Download report')}</div>`}
     <section class="pnl">${F==='rules'?taxRulesH():F==='calc'?calcH():table(T[0],L.slice(0,lim).map(r=>({a:`data-x="${r.b.id}"`,c:T[1](r)})),moreH(L,lim))}</section>${rule?'':`<p class="fhint">GST is grouped by payment date and owner deductions by payout date. The CA confirms the tax period, place of supply and return to use.</p>`}`;
    if(F==='calc')bindCalc(el);if(F==='rules')bindRules(el,draw)};
  bindF(el,draw,{f:v=>{F=v;lim=MAX;history.replaceState(null,'','#taxes/'+v)},more:()=>{lim+=MAX},csv:()=>{const L=rowsOf(F),o=isO(F);
    csv(`broopi-${{gst:'accommodation-gst',cg:'commission-gst',og:'owner-gst-deducted',tds:'tds'}[F]}-${FP}.csv`,[o?['Booking','Owner','PAN status','Base','Rate %','Amount','Payout date','Period','Status','Reference']:['Booking','Invoice','Property','Taxable value','Rate %','Amount','Period','Status','Reference']].concat(L.map(r=>{const rf=(A.txp[F+':'+r.p]||{}).ref||'',q=r.b.m.q;
      return o?[r.b.id,r.b.o[1],panOf(r.b.o),r.l.obase,F==='tds'?q.R.tds:q.rate,F==='tds'?r.l.tds:r.l.ogst,iso(addDays(r.b.ci,1)),r.p,txSt(F,r.p),rf]:[r.b.id,r.inv,r.b.s.n,F==='cg'?r.l.com:r.l.val,F==='cg'?q.R.cg:q.rate,F==='cg'?r.l.cgst:r.l.gst,r.p,txSt(F,r.p),rf]})))}});
  el.addEventListener('click',e=>{const r=e.target.closest('[data-x]');if(r)return openTx(r.dataset.x);
    if(e.target.closest('[data-ps]')){const key=F+':'+FP,o=A.txp[key]||{},S2=['Open',TXK[F][1],TXK[F][2],F==='tds'?'Return filed':'Reconciled'];
      dlg(`${TXK[F][0]}, ${perN(FP)}`,`<label class="fl"><span class="lb">Status</span><span class="inp"><select id="xs">${S2.map(s=>`<option ${s===txSt(F,FP)?'selected':''}>${s}</option>`).join('')}</select></span></label><label class="fl"><span class="lb">Challan or return reference (optional)</span><span class="inp"><input id="xr" maxlength="40" value="${esc(o.ref||'')}"></span></label>`,()=>{A.txp[key]={st:$('#xs').value,ref:$('#xr').value.trim()};log(`${TXK[F][0]} for ${perN(FP)}: ${$('#xs').value}${A.txp[key].ref?' · '+A.txp[key].ref:''}`);draw();toast('Status saved.')})}});
  draw()};
/* calculator: the same quote() the checkout uses */
const calcH=()=>`<div class="ph2">${ic('rupee',20,2)}Check one booking</div><div class="two2" style="max-width:520px"><label class="fl"><span class="lb">Owner-listed price per night</span><span class="inp rupee"><input id="ck" inputmode="decimal" maxlength="9" value="8999"></span></label><label class="fl"><span class="lb">Nights</span><span class="inp"><input id="cn" inputmode="numeric" maxlength="2" value="1"></span></label></div><div class="g2" id="cr2" style="margin-top:16px"></div><p class="fhint">The two sides are separate calculations, as in the specification. Checkout, invoices, the ledger and payouts all use this same calculation.</p>`;
function bindCalc(el){const f=()=>{const p=+$('#ck',el).value.replace(/[^\d.]/g,''),n=Math.min(60,+$('#cn',el).value.replace(/\D/g,'')||1);if(!p){$('#cr2',el).innerHTML='<p class="empty2">Enter a price.</p>';return}const q=quote({p,t:''},n,null);
    $('#cr2',el).innerHTML=`<div class="bx"><h3>${ic('user',17,2)}Customer checkout</h3>${rows2(B.payLines(q,{p1:'Owner-listed price',tot:'Total customer payment',base:1}))}</div><div class="bx"><h3>${ic('key',17,2)}Owner payout</h3>${rows2(B.ownLines(q))}</div>`};f();['#ck','#cn'].forEach(s=>$(s,el).addEventListener('input',f))}
/* versioned rules: bookings keep the version they were made with */
const rSt=(L,r)=>{const now=L.filter(x=>x.at<=Date.now()&&!x.off).sort((a,b)=>a.at-b.at).pop();return r.off?['n','Cancelled']:r===now?['g','Active']:r.at>Date.now()?['b','Scheduled']:['n','Ended']};
const rFrom=r=>r.at?dy(new Date(r.at)):'Start',rch=(L,r)=>(s=>`<span class="chip2 ${s[0]}">${s[1]}</span>`)(rSt(L,r)),newB=id=>A.role==='super'?`<button type="button" class="lnk" id="${id}">${ic('plus',15,2.4)} New version</button>`:'';
const taxRulesH=()=>{const L=B.payCfg().tax;return `<div class="ph2">${ic('doc',20,2)}Tax rules<span class="grow"></span>${newB('ntx')}</div>${table(['Version','#Threshold','#GST up to it','#GST above it','#Commission GST','Owner GST cut','#TDS','Section','From','Status'],L.slice().reverse().map(r=>({c:[`<b>${r.v}</b>`,inr(r.thr),r.lo+'%',r.hi+'%',r.cg+'%',r.og?'Yes':'No',r.tds+'%',esc(r.sec||'To be confirmed'),rFrom(r),rch(L,r)]})))}<p class="fhint">The 2% TDS is Broopi's instruction, not a confirmed legal rate. The CA confirms the section, rate, base and timing. A new version applies only to new bookings.</p>`};
const comRulesH=()=>{const L=B.payCfg().com;return `<div class="ph2">${ic('wallet',20,2)}Commission rules<span class="grow"></span>${newB('ncv')}</div>${table(['Version','#Rate','Base','Charged to customer','Deducted from owner','From','Status'],L.slice().reverse().map(r=>({c:[`<b>${r.v}</b>`,r.rate+'%','Owner-listed price',r.cust?'Yes':'No',r.own?'Yes':'No',rFrom(r),rch(L,r)]})))}<p class="fhint">The specification applies the commission on both sides. On a ₹8,999 booking Broopi receives ₹899.90 from the customer and ₹899.90 from the owner. The CA must confirm this.</p>`};
function bindRules(el,draw){const nm=(v,lo,hi)=>{const x=+v;return v.trim()!==''&&x>=lo&&x<=hi},fld=(id,l,v)=>`<label class="fl"><span class="lb">${l}</span><span class="inp"><input id="${id}" inputmode="decimal" maxlength="7" value="${v}"></span></label>`,ck=(id,l,on)=>`<label class="ck2"><input type="checkbox" id="${id}" ${on?'checked':''}><span>${l}</span></label>`,
    dt=`<label class="fl"><span class="lb">Applies to bookings from</span><span class="inp"><input type="date" id="rd" min="${iso(today)}" value="${iso(today)}"></span></label>`,
    add=(k,rec,what)=>{const d=$('#rd').value;if(!d||d<iso(today))return 'Pick today or a later date.';const c=B.payCfg(),L=c[k],at=d===iso(today)?Date.now():+new Date(d+'T00:00');L.forEach(r=>{if(r.at>Date.now())r.off=1});L.push({v:(k==='tax'?'T':'C')+(L.length+1),at,by:`${first(ME)} (${ROLES[A.role]})`,...rec});B.savePay(c);B.syncStays();log(`${what} ${L[L.length-1].v} from ${dy(new Date(at))}`);counts();draw();toast('New version saved. Earlier bookings keep their rates.')};
  $('#ntx',el)?.addEventListener('click',()=>{const r=B.payRule();dlg('New tax rule version',`<div class="two2">${fld('rt','GST threshold per night (₹)',r.thr)}${fld('rl','GST up to the threshold (%)',r.lo)}${fld('rh','GST above the threshold (%)',r.hi)}${fld('rc','GST on Broopi commission (%)',r.cg)}${fld('rtd','TDS (%)',r.tds)}<label class="fl"><span class="lb">TDS section</span><span class="inp"><input id="rx" maxlength="30" value="${esc(r.sec)}" placeholder="After CA approval"></span></label></div>${ck('ro','Deduct accommodation GST from the owner payout',r.og)}${dt}`,()=>{
      if(!nm($('#rt').value,0,100000))return 'Enter a threshold between 0 and 1,00,000.';for(const i of ['rl','rh','rc','rtd'])if(!nm($('#'+i).value,0,40))return 'Rates must be between 0 and 40%.';
      return add('tax',{thr:+$('#rt').value,lo:+$('#rl').value,hi:+$('#rh').value,cg:+$('#rc').value,og:$('#ro').checked?1:0,tds:+$('#rtd').value,sec:$('#rx').value.trim()},'Tax rule')},'Save version')});
  $('#ncv',el)?.addEventListener('click',()=>{const r=B.payRule();dlg('New commission version',`${fld('rr','Commission (%)',r.com)}${ck('r1','Add it to the customer price',r.cust)}${ck('r2','Deduct it from the owner payout',r.own)}${dt}`,()=>{if(!nm($('#rr').value,0,30))return 'The rate must be between 0 and 30%.';
      return add('com',{rate:+$('#rr').value,cust:$('#r1').checked?1:0,own:$('#r2').checked?1:0},'Commission rule')},'Save version')})}

/* ---------- commission ---------- */
VIEWS.comm=()=>{let F=(location.hash.split('/')[1])==='rules'?'rules':'list',lim=MAX;const el=fresh(),bt=l=>B.add2(l.com,l.ocom,-l.bd);
  const rowsOf=()=>paidB().filter(b=>inPer(b.created)).map(b=>({b,l:led(b)})).filter(x=>x.l.k>0);
  const draw=()=>{const L=rowsOf();el.innerHTML=caNote()+k4(fk('user',i2(tot(L,r=>r.l.com)),'From customers','Added to the listed price'),fk('key',i2(tot(L,r=>r.l.ocom)),'From owners','Deducted at payout'),fk('doc',i2(tot(L,r=>r.l.cgst)),'GST on commission','Charged to customers'),fk('gift',i2(tot(L,r=>r.l.bd)),'Adjustments','Discounts funded by Broopi'))+
     `<div class="tb">${tabsH([['list','By booking'],['rules','Commission rules']],F)}${F==='list'?`<span class="grow"></span>${perSel()}${csvB()}`:''}</div><section class="pnl">${F==='rules'?comRulesH():table(['Booking','Property','#Base (listed price)','#Rate','#From customer','#GST on it','#From owner','#Adjustments','#Broopi total'],L.slice(0,lim).map(({b,l})=>({a:`data-x="${b.id}"`,c:[cd2(b.id),`${esc(b.s.n)}${l.k<1?'<small>Partly refunded</small>':''}`,i2(l.list),b.m.q.R.com+'%',i2(l.com),i2(l.cgst),i2(l.ocom),l.bd?i2(-l.bd):'0',`<b>${i2(bt(l))}</b>`]})),moreH(L,lim))}</section>`;
    if(F==='rules')bindRules(el,draw)};
  bindF(el,draw,{f:v=>{F=v;lim=MAX;history.replaceState(null,'','#comm'+(v==='rules'?'/rules':''))},more:()=>{lim+=MAX},csv:()=>csv(`broopi-commission-${FP}.csv`,[['Booking','Property','Owner','Base','Rate %','From customer','GST on commission','From owner','Adjustments','Broopi total']].concat(rowsOf().map(({b,l})=>[b.id,b.s.n,b.o[1],l.list,b.m.q.R.com,l.com,l.cgst,l.ocom,-l.bd,bt(l)])))});
  el.addEventListener('click',e=>{const r=e.target.closest('[data-x]');if(r)openTx(r.dataset.x)});draw()};

/* ---------- invoices, credit notes, settlement statements ---------- */
const SSN='Settlement statement';
function invList(){const L=paidB().slice().sort((a,b)=>a.created-b.created);let n=1040,c=12;
  const out=[],cn=()=>`CN/26-27/${String(++c).padStart(5,'0')}`;L.forEach(b=>{const no=b.own?B.invNo(b.id):`BRP/26-27/${String(++n).padStart(6,'0')}`;out.push({no,b,type:'Invoice',amt:b.m.guest,at:b.created+5*6e4});
    if(b.st==='Cancelled'&&b.refund!==0)out.push({no:cn(),b,type:'Credit note',amt:-txn({...b,ref:0}).refAmt,at:cxTime(b),inv:no,why:`Refund for cancellation (${b.refund??100}%)`});
    if(b.ref)out.push({no:cn(),b,type:'Credit note',amt:-b.ref,at:b.refAt,inv:no,why:`Partial refund: ${b.refWhy||''}`})});
  return out.sort((a,b)=>b.at-a.at)}
VIEWS.invoices=()=>{let Q='',F='all',lim=MAX;const el=fresh(),I=invList().concat(pays().map(p=>({no:'SS-'+p.b.id.slice(4),b:p.b,type:SSN,amt:p.amt,at:p.at||+p.due}))).sort((a,b)=>(a.at>Date.now())-(b.at>Date.now())||b.at-a.at),ms=B.coMiss();
  const draw=()=>{const L=I.filter(x=>(F==='all'||x.type===F)&&(!Q||(x.no+x.b.id+x.b.g+x.b.o[1]).toLowerCase().includes(Q)));
    el.innerHTML=`${ms.length?`<div class="ro" style="margin-bottom:14px">${ic('info',16,2.2)}<span>Documents are marked Draft until the company details are complete. Missing: ${ms.join(', ')}. <a class="lk2" href="#settings/co">Add company details</a></span></div>`:''}
     <div class="tb">${tabsH([['all','All'],['Invoice','Booking invoices'],['Credit note','Credit notes'],[SSN,'Owner statements']].map(([k,l])=>[k,l,I.filter(x=>k==='all'||x.type===k).length]),F)}<input class="fsrch" data-q type="search" placeholder="Number, booking, customer or owner" value="${esc(Q)}" aria-label="Search invoices"></div>
     <section class="pnl">${table(['Number','Type','Booking','Customer or owner','Issued','#Amount',''],L.slice(0,lim).map(x=>({a:`data-i="${x.b.id}|${x.type}|${x.no}"`,c:[`<span class="mono" style="color:#1e1446;font-weight:700">${x.no}</span>`,`<span class="chip2 ${x.type==='Credit note'?'a':x.type==='Invoice'?'n':'b'}">${x.type}</span>`,cd2(x.b.id),esc(nameOf(x.type===SSN?x.b.o[1]:x.b.g)),x.at>Date.now()?`Due ${sd(new Date(x.at))}`:sd(new Date(x.at)),`<b>${i2(x.amt)}</b>`,`<button type="button" class="tbtn">View</button>`]})),moreH(L,lim))}</section>`};
  bindF(el,draw,{f:v=>{F=v;lim=MAX},q:v=>{Q=v;lim=MAX},more:()=>{lim+=MAX}});
  el.addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(r){const [id,ty,no]=r.dataset.i.split('|');ty===SSN?openSS(id):openInv(id,no)}});draw()};
function openInv(id,no){const I=invList(),x=I.find(v=>v.b.id===id&&v.no===no)||I.find(v=>v.b.id===id&&v.type==='Invoice');if(!x)return toast('No invoice yet. It is issued when the booking is confirmed and paid.');const b=x.b,t=txn(b);
  const p=openD(`${x.type} ${x.no}`,B.invoiceDoc({no:x.no,at:x.at,id:b.id,ref:t.pay,method:b.pm,paid:t.st==='Successful'?'Paid in full':t.st,guest:{n:nameOf(b.g),email:mailOf(b.g),gst:b.gst},stay:b.s,q:b.m.q,ci:b.ci,co:b.co,guests:`${b.ad+b.ch} guest${b.ad+b.ch>1?'s':''}`,owner:nameOf(b.o[1])},x.type==='Credit note'?{amt:-x.amt,why:x.why,inv:x.inv}:null),
   `<button type="button" class="btn ghost" data-em>${ic('mail',16,2.2)}Email</button><button type="button" class="btn" data-pr>${ic('doc',16,2.2)}Download PDF</button>`);
  $('[data-pr]',p).addEventListener('click',()=>B.savePDF(x.no));$('[data-em]',p).addEventListener('click',()=>toast(`Preview only. In the live app ${x.no} is emailed to the customer.`))}
function openSS(id){const x=pays().find(p=>p.b.id===id);if(!x)return toast('No payout for this booking.');const b=x.b;
  const p=openD(SSN,B.statementDoc({id:b.id,stay:b.s,owner:nameOf(b.o[1]),q:b.m.q,k:x.k,ci:b.ci,co:b.co,p:x,bank:x.bank.last==='—'?'':`${x.bank.bank} •••• ${x.bank.last}`}),`<button type="button" class="btn" data-pr>${ic('doc',16,2.2)}Download PDF</button>`);$('[data-pr]',p).addEventListener('click',()=>B.savePDF('SS-'+b.id.slice(4)))}

/* ---------- owner payouts: one record per booking ---------- */
let BKM={},FAILID='';
function bankSt(o){if(BKM[o[0]])return BKM[o[0]];const O=OWN();return BKM[o[0]]=o[0]==='OWN-1001'&&O.bank?O.bank:{...bankOf(o[0],o[1]),st:+o[0].slice(4)>1009?'Not added':'Verified'}}
function payOf(b){const bk=bankSt(b.o);return B.payoutOf(b.id,b.ci,{nb:bk.st==='Not added',fail:b.id===FAILID?'IFSC mismatch at the bank':'',hold:A.disp[b.id]?'Customer dispute':bk.st==='Verified'?'':'Bank details not verified'},A.po)}
function pays(){BKM={};const f=BK.filter(b=>b.o[0]==='OWN-1006'&&['Completed','In stay'].includes(b.st)&&addDays(b.ci,1)<today).sort((a,b)=>b.ci-a.ci)[0];FAILID=f?f.id:'';
  return BK.filter(b=>['Confirmed','In stay','Completed'].includes(b.st)||(b.st==='Cancelled'&&b.refund<100)).map(b=>{const k=b.st==='Cancelled'?1-b.refund/100:1;return {...payOf(b),b,k,amt:B.ownShare(b.m.q,k).net,bank:bankSt(b.o)}}).sort((a,b)=>b.due-a.due)}
const duePay=()=>pays().filter(p=>p.st==='Pending'&&p.due<=D(7));
function setPo(b,rec,note){const o=A.po[b.id]||{},h=(o.hist||[]).concat({st:rec.st,by:`${first(ME)} (${ROLES[A.role]})`,at:Date.now(),note:note||''});A.po[b.id]={...rec,hist:h};log(`Payout ${b.id}: ${rec.st}${note?', '+note:''}`,b.id)}
VIEWS.payouts=()=>{let F='all',Q='',lim=MAX;const el=fresh();
  const draw=()=>{const PO=pays(),L=PO.filter(p=>(F==='all'||p.st===F)&&(!Q||(p.b.id+p.b.o[1]+p.b.s.n).toLowerCase().includes(Q))),dp=duePay(),n=s=>PO.filter(p=>p.st===s),S2=['Pending','Approved','Processing','Paid','Failed','Reversed','On hold'],ap=n('Approved').concat(n('Processing'));
    el.innerHTML=caNote()+k4(fk('clock',i2(tot(dp,p=>p.amt)),'Waiting for approval',`${dp.length} due in the next 7 days`,dp.length?' hot':''),fk('send',i2(tot(ap,p=>p.amt)),'Approved or processing',`${ap.length} payout${ap.length===1?'':'s'}`),fk('check',i2(tot(n('Paid').filter(p=>per(p.at||p.due)===per(Date.now())),p=>p.amt)),'Paid this month','Net amount to owners'),fk('x',n('Failed').length+n('On hold').length,'Failed or on hold','Need action',n('Failed').length?' hot':''))+
     `<div class="tb">${tabsH([['all','All',PO.length],...S2.map(s=>[s,s,n(s).length])],F)}</div><div class="tb"><input class="fsrch" data-q type="search" placeholder="Booking, owner or property" value="${esc(Q)}" aria-label="Search payouts"><span class="grow"></span>${can('payouts','e')?csvB():''}${dp.length&&can('payouts','e')?`<button type="button" class="btn" data-all style="min-height:44px">${ic('check',16,2.6)}Approve ${dp.length} due</button>`:''}</div>
     <section class="pnl">${table(['Booking','Owner','#Listed price','#GST deduction','#TDS','#Commission','#Net payout','Due','Bank','Status'],L.slice(0,lim).map(p=>{const s=B.ownShare(p.b.m.q,p.k);return {a:`data-p="${p.b.id}"`,c:[`${cd2(p.b.id)}${p.k<1?'<small>Partly refunded</small>':''}`,`<span class="w2">${esc(nameOf(p.b.o[1]))}<small>${esc(p.b.s.n)}</small></span>`,i2(s.list),i2(-s.gst),i2(-s.tds),i2(-s.com),`<b>${i2(s.net)}</b>${s.od?`<small>after ${i2(s.od)} offer share</small>`:''}`,sd(p.due).replace(' ','&nbsp;'),`<span class="chip2 ${p.bank.st==='Verified'?'g':'a'}">${p.bank.st}</span>`,`${poC(p.st)}${p.why?`<small>${esc(p.why)}</small>`:''}`]}}),moreH(L,lim))}</section>`};
  bindF(el,draw,{f:v=>{F=v;lim=MAX},q:v=>{Q=v;lim=MAX},more:()=>{lim+=MAX},csv:()=>csv(`broopi-payouts-${iso(today)}.csv`,[['Booking','Owner','Property','Listed price','Owner-funded discount','GST deduction','TDS','Commission','Net payout','Due date','Bank status','Payout status','Reference']].concat(pays().map(p=>{const s=B.ownShare(p.b.m.q,p.k);return [p.b.id,p.b.o[1],p.b.s.n,s.list,s.od,s.gst,s.tds,s.com,s.net,iso(p.due),p.bank.st,p.st,p.ref]})))});
  el.addEventListener('click',e=>{if(e.target.closest('[data-all]')){if(A.role!=='super')return toast('Only a Super Admin can approve payouts.');const L=duePay();
      return dlg(`Approve ${L.length} payout${L.length>1?'s':''}`,`<p>Total to owners: <b>${i2(tot(L,p=>p.amt))}</b>. Each approval is saved in the audit trail. No money moves in this preview.</p>`,()=>{L.forEach(p=>setPo(p.b,{st:'Approved'}));counts();draw();toast(`${L.length} payout${L.length>1?'s':''} approved.`)},'Approve')}
    const r=e.target.closest('[data-p]');if(r)openPo(r.dataset.p)});draw()};
function openPo(id){const x=pays().find(p=>p.b.id===id);if(!x)return;const b=x.b,fin=can('payouts','e'),S=x.st,bt=(k,l,c='ghost')=>`<button type="button" class="btn ${c}" data-k="${k}">${l}</button>`;
  const p=openD(`Payout ${b.id}`,`<div style="display:flex;gap:8px;flex-wrap:wrap">${poC(S)}${x.why?`<span class="chip2 n">${esc(x.why)}</span>`:''}</div>
   <div class="bx"><h3>${ic('wallet',17,2)}Settlement</h3>${rows2(B.ownLines(b.m.q,x.k))}</div>
   <div class="bx"><h3>${ic('key',17,2)}Owner and bank</h3><div class="kv3"><div><span>Owner</span><b>${esc(nameOf(b.o[1]))}</b></div><div><span>Property</span><b>${esc(b.s.n)}</b></div><div><span>Bank</span><b>${x.bank.last==='—'?'Not added':`${esc(x.bank.bank)} •••• ${esc(x.bank.last)}`}</b></div><div><span>Bank details</span><b>${x.bank.st}</b></div><div><span>PAN</span><b>${panOf(b.o)}</b></div><div><span>Due date</span><b>${dy(x.due)}</b></div><div><span>Payment reference</span><b class="mono">${esc(x.ref||'Not yet')}</b></div></div></div>
   <div class="bx"><h3>${ic('clock',17,2)}Audit trail</h3>${x.hist.length?`<ol class="btl">${x.hist.slice().reverse().map(h=>`<li class="${['Failed','Reversed'].includes(h.st)?'x':h.st==='On hold'?'w':''}"><i>${ic('check',12,2.8)}</i><span><b>${h.st}</b><small>${esc(h.by)} · ${dy(new Date(h.at))}, ${tm(h.at)}${h.note?' · '+esc(h.note):''}</small></span></li>`).join('')}</ol>`:'<p class="fhint" style="margin:0">Sample record. Every approval and status change made here is listed with the person and time.</p>'}</div>`,
   `${bt('ss','Statement')}${fin?`${['Pending','Approved'].includes(S)?bt('hold','Hold'):''}${S==='On hold'?bt('rel','Release hold'):''}${S==='Pending'&&A.role==='super'?bt('ok','Approve',''):''}${S==='Approved'?bt('send','Mark processing',''):''}${S==='Processing'?bt('bad','Mark failed')+bt('paid','Mark paid',''):''}${['Failed','Reversed'].includes(S)?bt('retry','Retry',''):''}${S==='Paid'?bt('rev','Mark reversed'):''}`:''}`);
  const go=(rec,note,msg)=>{setPo(b,rec,note);counts();if(curR==='payouts')VIEWS.payouts();openPo(id);toast(msg)},ver=f=>x.bank.st!=='Verified'?toast('Verify the owner bank details first.'):f();
  const K={ss:()=>openSS(id),ok:()=>ver(()=>go({st:'Approved'},'','Payout approved.')),send:()=>go({st:'Processing'},'Sent to the bank','Payout is processing.'),retry:()=>ver(()=>go({st:'Processing'},'Sent again','Payout sent again.')),
    rel:()=>A.disp[b.id]?toast('Clear the customer dispute first.'):ver(()=>go({st:'Pending'},'Hold released','Hold released. The payout needs approval.')),
    hold:()=>reasonDlg('Put this payout on hold?','The owner sees the hold in their dashboard.',r=>go({st:'On hold',why:r},r,'Payout on hold.'),'Hold payout'),
    bad:()=>reasonDlg('Mark as failed?','Use this when the bank rejects the transfer.',r=>go({st:'Failed',why:r},r,'Marked as failed.'),'Mark failed'),
    rev:()=>reasonDlg('Mark as reversed?','Use this when the bank returns the money.',r=>go({st:'Reversed',why:r},r,'Marked as reversed.'),'Mark reversed'),
    paid:()=>dlg('Mark as paid',`<label class="fl"><span class="lb">Bank reference (UTR)</span><span class="inp"><input id="ut" maxlength="24" autocomplete="off"></span></label>`,()=>{const v=$('#ut').value.trim().toUpperCase();if(!/^[A-Z0-9]{8,24}$/.test(v))return 'Enter the bank reference, 8 to 24 letters or numbers.';go({st:'Paid',ref:v,at:Date.now()},`Reference ${v}`,'Payout marked as paid.')},'Save')};
  $$('[data-k]',p).forEach(e=>e.addEventListener('click',()=>K[e.dataset.k]()))}

/* ---------- reconciliation & reports ---------- */
VIEWS.recon=()=>{let F='bk',lim=MAX;const el=fresh(),TB=[['bk','By booking'],['day','Daily'],['mon','Monthly'],['own','Owner-wise'],['prop','Property-wise'],['ref','Refunds']];
  const HD=['Collected','Refunded','Accommodation GST','GST on commission','Commission, customer','Commission, owner','GST deducted','TDS','Owner payout','Broopi discounts and goodwill','Rounding'],vals=l=>[l.col,l.ref,l.gst,l.cgst,l.com,l.ocom,l.ogst,l.tds,l.net,B.add2(l.bd,l.good),l.rnd];
  const base=()=>paidB().filter(b=>F==='mon'||inPer(b.created)).map(b=>({b,l:led(b)})),late=b=>b.created>=Date.now()-2*864e5;
  const data=L=>{if(F==='bk')return L.map(({b,l})=>({k:b.id,s:b.s.n,v:vals(l),ok:l.ok,due:late(b),id:b.id}));if(F==='ref')return L.filter(x=>x.l.ref).map(({b,l})=>({k:b.id,s:`${nameOf(b.g)} · ${b.st==='Cancelled'?b.reason||'Cancelled':b.refWhy||''}`,v:[l.col,l.ref],st:l.t.refPending?'Pending at gateway':'Completed',id:b.id}));
    const key={day:x=>iso(new Date(x.b.created)),mon:x=>per(x.b.created),own:x=>x.b.o[1],prop:x=>x.b.s.n}[F],G={};L.forEach(x=>{(G[key(x)]=G[key(x)]||[]).push(x)});
    return Object.entries(G).sort((a,b)=>F==='day'||F==='mon'?b[0].localeCompare(a[0]):a[0].localeCompare(b[0])).map(([k,X])=>{const V=X.map(x=>vals(x.l));return {k:F==='day'?dy(new Date(k+'T00:00')):F==='mon'?perN(k):k,s:`${X.length} booking${X.length>1?'s':''}`,v:HD.map((_,i)=>tot(V,v=>v[i])),ok:X.every(x=>x.l.ok)}})};
  const draw=()=>{const all=base(),R=data(all),un=all.filter(x=>!x.l.ok).length;
    el.innerHTML=k4(fk('card',i2(tot(all,x=>x.l.col)),'Collected',`${all.length} bookings`),fk('check',all.length-un,'Balanced bookings','Collections match taxes, commission and payouts'),fk('x',un,'Not balanced',un?'Need a check':'Nothing to fix',un?' hot':''),fk('clock',all.filter(x=>late(x.b)).length,'Awaiting gateway settlement','Paid in the last 2 days'))+
     `<div class="tb">${tabsH(TB,F)}</div><div class="tb">${F==='mon'?'':perSel()}<span class="grow"></span>${csvB('Export to spreadsheet')}</div>
     <section class="pnl">${F==='ref'?table(['Booking','Customer · reason','#Paid','#Refunded','Status'],R.slice(0,lim).map(r=>({a:`data-x="${r.id}"`,c:[cd2(r.k),esc(r.s),i2(r.v[0]),`<b>${i2(r.v[1])}</b>`,`<span class="chip2 ${r.st==='Completed'?'g':'a'}">${r.st}</span>`]})),moreH(R,lim)):table([{bk:'Booking',day:'Date',mon:'Month',own:'Owner',prop:'Property'}[F],'#Collected','#Refunded','#GST, stay + commission','#Commission, both sides','#Owner GST + TDS held','#Owner payout','Match'],R.slice(0,lim).map(r=>({a:r.id?`data-x="${r.id}"`:'',c:[`<span class="w2"><b>${esc(r.k)}</b><small>${esc(r.s)}</small></span>`,i2(r.v[0]),r.v[1]?i2(r.v[1]):'0',i2(B.add2(r.v[2],r.v[3])),i2(B.add2(r.v[4],r.v[5])),i2(B.add2(r.v[6],r.v[7])),`<b>${i2(r.v[8])}</b>`,`<span class="chip2 ${r.ok?'g':'r'}">${r.ok?'Balanced':'Check'}</span>${r.due?'<small>Settlement due</small>':''}`]})),moreH(R,lim))}</section><p class="fhint">The export has every amount in its own column, including discounts paid by Broopi and rounding.</p>`};
  bindF(el,draw,{f:v=>{F=v;lim=MAX},more:()=>{lim+=MAX},csv:()=>{const R=data(base());csv(`broopi-reconciliation-${TB.find(t=>t[0]===F)[1].toLowerCase().replace(/ /g,'-')}-${F==='mon'?'all':FP}.csv`,F==='ref'?[['Booking','Customer and reason','Paid','Refunded','Status']].concat(R.map(r=>[r.k,r.s,...r.v,r.st])):[['Group','Detail',...HD,'Balanced']].concat(R.map(r=>[r.k,r.s,...r.v,r.ok?'Yes':'No'])))}});
  el.addEventListener('click',e=>{const r=e.target.closest('[data-x]');if(r)openTx(r.dataset.x)});draw()};

/* ---------- offers ---------- */
VIEWS.camp=()=>{const el=fresh(),ed=can('offers','e');A.camp=A.camp||[];
  const SEG={all:['All customers who opted in',0.62],past:['Guests with a completed stay',0.34],lapsed:['No booking in 6 months',0.21],biz:['Business travellers',0.18],owners:['Property owners',1]};
  const reach=k=>k==='owners'?OWNERS.length:Math.round(new Set(BK.map(b=>b.g)).size*SEG[k][1])||1;
  const CS=[{n:'Long weekend at farm stays near Bengaluru',seg:'past',ch:'Email',at:Date.now()-9*864e5,st:'Sent',sample:1},{n:'New: service apartments near Manyata',seg:'biz',ch:'WhatsApp',at:Date.now()+2*864e5,st:'Scheduled',sample:1}].concat(A.camp).sort((a,b)=>b.at-a.at);
  el.innerHTML=`<div class="hi"><div><h2>Campaigns & notifications</h2><p>Messages go only to people who opted in to offers. WhatsApp and SMS use pre-approved templates; every send is logged.</p></div>${ed?`<button type="button" class="btn" id="ncp">${ic('send',18,2.2)}New campaign</button>`:''}</div>
   <section class="pnl"><div class="tw"><table class="tbl rsp"><thead><tr><th>Campaign</th><th>Audience</th><th>Channel</th><th class="num">Reach</th><th>When</th><th>Status</th></tr></thead><tbody>
    ${CS.map(c=>`<tr><td data-l="Campaign"><b>${esc(c.n)}</b>${c.sample?'<small>Sample</small>':c.msg?`<small>${esc(c.msg.slice(0,70))}${c.msg.length>70?'…':''}</small>`:''}</td><td data-l="Audience">${SEG[c.seg][0]}</td><td data-l="Channel">${c.ch}</td><td data-l="Reach" class="num">${reach(c.seg)}</td><td data-l="When">${wd(new Date(c.at))}</td><td data-l="Status"><span class="chip2 ${c.st==='Sent'?'g':'b'}">${c.st}</span></td></tr>`).join('')}</tbody></table></div></section>`;
  $('#ncp')?.addEventListener('click',()=>dlg('New campaign',`<label class="fl"><span class="lb">Campaign name</span><span class="inp"><input id="cn" maxlength="50" placeholder="Monsoon weekend stays"></span></label><div class="two2">
    <label class="fl"><span class="lb">Audience</span><span class="inp"><select id="cs">${Object.entries(SEG).map(([k,v])=>`<option value="${k}">${v[0]} (~${reach(k)})</option>`).join('')}</select></span></label><label class="fl"><span class="lb">Channel</span><span class="inp"><select id="cc"><option>Email</option><option>WhatsApp</option><option>SMS</option><option>In-app notification</option></select></span></label>
    <label class="fl"><span class="lb">Send on</span><span class="inp"><input type="date" id="cd" value="${iso(D(1))}" min="${iso(today)}"></span></label><label class="fl"><span class="lb">Link to offer (optional)</span><span class="inp"><select id="co"><option value="">None</option>${offers().filter(o=>o.st==='Active').map(o=>`<option>${esc(o.code)}</option>`).join('')}</select></span></label></div>
    <textarea class="ta" id="cm" maxlength="320" placeholder="Message (keep it short, no personal data)"></textarea><p class="fhint">Only people who opted in get this. Every message includes an unsubscribe link or STOP keyword.</p>`,()=>{
    const n=$('#cn').value.trim(),m=$('#cm').value.trim(),d=$('#cd').value;if(n.length<3)return 'Add a campaign name.';if(m.length<10)return 'Write the message.';if(!d||d<iso(today))return 'Pick today or a later date.';
    const now=d===iso(today),c={n,seg:$('#cs').value,ch:$('#cc').value,msg:m+($('#co').value?` · code ${$('#co').value}`:''),at:now?Date.now():new Date(d+'T10:00').getTime(),st:now?'Sent':'Scheduled'};
    A.camp.push(c);log(`${now?'Sent':'Scheduled'} campaign "${n}" by ${c.ch} to ${SEG[c.seg][0].toLowerCase()}`);VIEWS.camp();toast(now?'Campaign queued. In the live app it goes out through the messaging provider.':'Campaign scheduled.')},'Save campaign'))};
VIEWS.offers=()=>{if(location.hash.split('/')[1]==='camp')return VIEWS.camp();const el=fresh(),L=offers(),ed=can('offers','e');
  el.innerHTML=`<div class="hi"><div><h2>Offers & coupons</h2><p>Coupons are checked on the server at quote time and again at payment. Redemptions are reserved so a limit can't be overused.</p></div>${ed?`<button type="button" class="btn" id="nof">${ic('plus',18,2.4)}New offer</button>`:''}</div>
   <div class="ofs">${L.map(o=>`<article class="of"><div class="oc"><code>${esc(o.code)}</code><span class="chip2 ${o.st==='Active'?'g':o.st==='Paused'?'a':o.st==='Scheduled'?'b':'n'}">${o.st}</span></div><h3>${esc(o.name)}</h3><p>${o.type==='%'?`${o.val}% off, up to ${inr(o.cap)}`:`${inr(o.val)} off`} · min ${o.min} night${o.min>1?'s':''} · ${esc(o.elig)}</p><p>${sd(new Date(o.from+'T00:00'))} – ${sd(new Date(o.to+'T00:00'))} · funded by ${esc(o.fund)} · stacking: ${esc(o.stack)}</p>
    <div class="om"><div><b>${o.red}</b>Redeemed</div><div><b>${kfmt(o.cost)}</b>Discount cost</div><div><b>${kfmt(o.gbv)}</b>Bookings value</div></div>
    <div><div class="ob"><i style="width:${Math.min(100,o.red/o.limit*100)}%"></i></div><p style="margin-top:4px">${o.red} of ${o.limit.toLocaleString('en-IN')} uses · ${o.per} per customer · ${o.views.toLocaleString('en-IN')} views</p></div>
    ${ed&&o.st!=='Expired'?`<div class="oa2"><button type="button" class="btn ghost" data-ps="${esc(o.code)}">${o.st==='Paused'?'Resume':'Pause'}</button></div>`:''}</article>`).join('')}</div>`;
  el.addEventListener('click',e=>{const b=e.target.closest('[data-ps]');if(b){const o=L.find(x=>x.code===b.dataset.ps);A.ofst[o.code]=o.st==='Paused'?'Active':'Paused';log(`${A.ofst[o.code]==='Paused'?'Paused':'Resumed'} offer ${o.code}`);VIEWS.offers();toast(`${o.code} ${A.ofst[o.code]==='Paused'?'paused. Checkout stops accepting it now.':'is live again.'}`)}});
  $('#nof')?.addEventListener('click',()=>dlg('New offer',`<div class="two2"><label class="fl"><span class="lb">Campaign name</span><span class="inp"><input id="on" maxlength="40" placeholder="Monsoon getaways"></span></label><label class="fl"><span class="lb">Coupon code</span><span class="inp"><input id="oc" maxlength="12" placeholder="MONSOON10" style="text-transform:uppercase"></span></label>
    <label class="fl"><span class="lb">Discount type</span><span class="inp"><select id="ot"><option value="%">Percentage</option><option value="₹">Fixed amount</option></select></span></label><label class="fl"><span class="lb">Value</span><span class="inp"><input id="ov" inputmode="numeric" maxlength="5" placeholder="10"></span></label>
    <label class="fl"><span class="lb">Max discount (₹)</span><span class="inp rupee"><input id="ocp" inputmode="numeric" maxlength="6" value="1500"></span></label><label class="fl"><span class="lb">Minimum nights</span><span class="inp"><input id="omn" inputmode="numeric" maxlength="2" value="2"></span></label>
    <label class="fl"><span class="lb">Starts</span><span class="inp"><input type="date" id="of2" value="${iso(D(1))}"></span></label><label class="fl"><span class="lb">Ends</span><span class="inp"><input type="date" id="ot2" value="${iso(D(45))}"></span></label>
    <label class="fl"><span class="lb">Who can use it</span><span class="inp"><select id="oe"><option>All customers</option><option>New customers</option><option>Villas & holiday homes</option><option>Selected areas</option><option>Referral</option></select></span></label><label class="fl"><span class="lb">Funding</span><span class="inp"><select id="ofd"><option>Broopi</option><option>Owner</option><option>Shared 50/50</option></select></span></label>
    <label class="fl"><span class="lb">Total uses</span><span class="inp"><input id="ol" inputmode="numeric" maxlength="6" value="500"></span></label><label class="fl"><span class="lb">Combine with other offers</span><span class="inp"><select id="ost"><option>No</option><option>Yes</option></select></span></label></div>`,()=>{
    const n=$('#on').value.trim(),c=$('#oc').value.trim().toUpperCase(),t=$('#ot').value,v=+$('#ov').value,cap=+$('#ocp').value.replace(/\D/g,''),mn=+$('#omn').value,f=$('#of2').value,to=$('#ot2').value,lim=+$('#ol').value;
    if(n.length<3)return 'Add a campaign name.';if(!/^[A-Z0-9]{4,12}$/.test(c))return 'Code must be 4–12 letters or numbers.';if(offers().some(o=>o.code===c))return 'That code already exists.';
    if(!v||(t==='%'&&(v<1||v>50))||(t==='₹'&&(v<100||v>10000)))return t==='%'?'Percentage must be 1–50.':'Fixed discount must be ₹100–₹10,000.';if(!f||!to||to<=f)return 'End date must be after the start date.';if(!lim)return 'Set a usage limit.';
    A.offers.push({code:c,name:n,type:t,val:v,cap:t==='%'?cap:v,min:mn||1,from:f,to,elig:$('#oe').value,limit:lim,per:1,fund:$('#ofd').value,stack:$('#ost').value,st:'Active',views:0});log(`Created offer ${c} (${t==='%'?v+'%':inr(v)})`);VIEWS.offers();toast(`${c} created${f>iso(today)?' and scheduled':''}.`)},'Create offer'))};

/* ---------- reports ---------- */
VIEWS.reports=()=>{const el=fresh(),mk=A.role==='mkt',ar=[...new Set(STAYS.map(s=>s.a))];
  const occ=a=>{const P=STAYS.filter(s=>s.a===a&&propStatus(s.id)==='Published');if(!P.length)return 0;let bn=0;P.forEach(s=>BK.filter(b=>b.p===s.id&&live(b)).forEach(b=>{for(let d=new Date(b.ci);d<b.co;d=addDays(d,1))if(d>=D(-30)&&d<today)bn++}));return Math.round(bn/(P.length*30)*100)};
  const R=[['bag','Bookings','Every booking with status, dates and amounts',()=>[['Booking','Created','Property','Area','Check-in','Nights','Guest paid','Status']].concat(BK.map(b=>[b.id,new Date(b.created).toISOString().slice(0,10),b.s.n,b.s.a,iso(b.ci),b.n,b.m.guest,BST[b.st][1]]))],
   ['cal','Occupancy by area','Booked nights ÷ available nights, last 30 days',()=>[['Area','Published','Occupancy %']].concat(ar.map(a=>[a,STAYS.filter(s=>s.a===a&&propStatus(s.id)==='Published').length,occ(a)]))],
   ['building','Category performance','Bookings, value and rating by category',()=>[['Category','Properties','Bookings','Gross value']].concat([...new Set(STAYS.map(s=>s.t))].map(c=>[c,STAYS.filter(s=>s.t===c).length,BK.filter(b=>b.s.t===c&&live(b)).length,BK.filter(b=>b.s.t===c&&live(b)).reduce((a,b)=>a+b.m.guest,0)]))],
   ['wallet','Revenue & commission','Commission from customers and owners, discounts and gateway cost',()=>[['Booking','Guest paid','Commission','Discount','Gateway fee','Broopi net']].concat(BK.filter(live).map(b=>[b.id,b.m.guest,b.m.com,b.m.disc,b.m.gw,b.m.rev]))],
   ['x','Cancellations','Who cancelled, why, and refunds',()=>[['Booking','Cancelled by','Reason','Refund %']].concat(BK.filter(b=>['Cancelled','Declined'].includes(b.st)).map(b=>[b.id,b.by||'Guest',b.reason||'',b.refund??100]))],
   ['users','Owner statements','Per-owner earnings and payouts',()=>[['Owner','Stays','Owner payout']].concat(OWNERS.map(([id,n])=>[n,BK.filter(b=>b.o[0]===id&&live(b)).length,BK.filter(b=>b.o[0]===id&&live(b)).reduce((a,b)=>a+b.m.net,0)]))],
   ['gift','Offer performance','Redemptions, discount cost and bookings value',()=>[['Code','Redeemed','Discount cost','Bookings value']].concat(offers().map(o=>[o.code,o.red,o.cost,o.gbv]))]].filter(r=>!mk||['Bookings','Occupancy by area','Category performance','Offer performance'].includes(r[1]));
  el.innerHTML=`<div class="g2"><section class="pnl"><div class="ph2">${ic('cal',20,2)}Occupancy by area · last 30 days</div>${barlist(ar.map(a=>[a,occ(a),occ(a)+'%']).sort((a,b)=>b[1]-a[1]))}</section>
    <section class="pnl"><div class="ph2">${ic('building',20,2)}Bookings by category</div>${barlist([...new Set(STAYS.map(s=>s.t))].map(c=>[{apartment:'Homes & flats',service:'Service apartments',villa:'Villas',holiday:'Holiday homes',farm:'Farm stays',room:'Rooms'}[c],BK.filter(b=>b.s.t===c&&live(b)).length]).sort((a,b)=>b[1]-a[1]))}</section>
    <section class="pnl"><div class="ph2">${ic('bag',20,2)}Booking status mix · all bookings</div>${barlist(Object.keys(BST).map(s=>[BST[s][1],BK.filter(b=>b.st===s).length]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]))}</section>
    <section class="pnl"><div class="ph2">${ic('clock',20,2)}Booking requests not confirmed</div>${barlist([['Waiting for owner now',BK.filter(b=>b.st==='Request').length],['Declined by owner',BK.filter(b=>b.st==='Declined').length],['Expired (no reply in 24 h)',BK.filter(b=>b.st==='Expired').length]])}</section></div>
   <h3 id="dlh" style="font-size:17px;color:#1e1446;margin:22px 0 12px;scroll-margin-top:96px">Download reports</h3><div class="rps">${R.map((r,k)=>`<div class="rp"><i>${ic(r[0],20,2)}</i><b>${r[1]}</b><small>${r[2]}</small><button type="button" class="btn ghost" data-r="${k}" style="min-height:38px;padding:0 13px;font-size:13.5px">${ic('doc',15,2.2)}CSV</button></div>`).join('')}</div>${mk?'<p class="fhint" style="margin-top:12px">Finance and identity reports are hidden for Marketing.</p>':''}`;
  el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){const r=R[+b.dataset.r];csv(`broopi-${r[1].toLowerCase().replace(/[^a-z]+/g,'-')}-${iso(today)}.csv`,r[3]())}});
  if(location.hash.split('/')[1]==='dl')setTimeout(()=>$('#dlh')?.scrollIntoView({behavior:'smooth',block:'start'}),60)};

/* ---------- settings ---------- */
const TPL=[['Booking confirmed','WhatsApp · SMS · Email','Hi {{name}}, your stay at {{property}} is confirmed for {{dates}}. Booking {{id}}. Check-in details arrive 24 hours before. — Broopi','ನಮಸ್ಕಾರ {{name}}, {{property}} ನಲ್ಲಿ ನಿಮ್ಮ ವಾಸ್ತವ್ಯ {{dates}} ಕ್ಕೆ ದೃಢಪಡಿಸಲಾಗಿದೆ. ಬುಕಿಂಗ್ {{id}}. — Broopi'],
 ['New booking request (owner)','WhatsApp · SMS','{{guest}} wants to book {{property}} for {{dates}}. Reply within {{hours}} hours: {{link}}','{{guest}} ಅವರು {{property}} ಅನ್ನು {{dates}} ಕ್ಕೆ ಬುಕ್ ಮಾಡಲು ಬಯಸುತ್ತಾರೆ. {{hours}} ಗಂಟೆಯೊಳಗೆ ಉತ್ತರಿಸಿ: {{link}}'],
 ['Refund processed','SMS · Email','Your refund of {{amount}} for booking {{id}} has been processed. It reaches your account in 5–7 working days.','ಬುಕಿಂಗ್ {{id}} ಗೆ {{amount}} ಮರುಪಾವತಿ ಪ್ರಕ್ರಿಯೆಗೊಂಡಿದೆ.'],
 ['Payout sent (owner)','WhatsApp · Email','Payout {{batch}} of {{amount}} sent to {{bank}}. Reference {{utr}}.','ಪಾವತಿ {{batch}} — {{amount}} ಅನ್ನು {{bank}} ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.']];
const CAQ=['Is accommodation GST charged to the customer, and who remits it?','Can the same GST also be deducted from the owner payout? If yes, on what legal basis?','The TDS section, rate, taxable base, timing and reporting process.','Is the Broopi commission charged to the customer, deducted from the owner, or both, and how is GST applied to it?','Which invoices does Broopi issue, and which must the property owner issue?'];
VIEWS.settings=()=>{let tab=(location.hash.split('/')[1])||'roles';const el=fresh(),sup=A.role==='super';
  const draw=()=>{el.innerHTML=`<div class="tb"><div class="stabs">${[['roles','Roles'],['co','Company'],['tax','Tax rules'],['comm','Commission rules'],['ca','CA approval'],['pol','Policies'],['tpl','Templates'],['audit','Audit log']].map(([k,l])=>`<button type="button" data-t="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div></div>
   <section class="pnl">${{
    roles:()=>`<div class="ph2">${ic('users',20,2)}Roles & permissions<span class="grow"></span><span class="fhint" style="margin:0">✓ edit · V view only · — no access</span></div><div class="tw"><table class="pmx"><thead><tr><th>Module</th>${Object.entries(ROLES).map(([k,n])=>`<th>${n.replace(' Admin','').replace('Verification Executive','Verification').replace('Customer ','')}</th>`).join('')}</tr></thead><tbody>${MODS.map(([k,,t])=>`<tr><td>${t}</td>${Object.keys(ROLES).map(r=>{const p=PERM[r][k];return `<td class="${p==='e'?'y':p?'v':'n'}">${p==='e'?ic('check',16,2.8):p?'V':'—'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div><p class="fhint">Every role is checked on the server too. Staff accounts use their own login with OTP and are listed in the audit log for every change.</p>`,
    co:()=>{const c=B.payCfg().co;return `<div class="ph2">${ic('building',20,2)}Company details<span class="grow"></span>${sup?`<button type="button" class="lnk" id="coe">${ic('pen',15,2.2)} Edit</button>`:''}</div>${B.CO_F.map(([k,l])=>`<div class="srow"><div><span class="l">${l}</span>${c[k]?`<b>${esc(c[k])}</b>`:'<b class="no">Waiting for Broopi</b>'}</div><span></span></div>`).join('')}<div class="srow"><div><span class="l">Logo</span><b><img src="${c.logo||'img/logo-text.svg?v=45'}" alt="Broopi logo" style="height:26px;width:auto;max-width:200px"></b></div><span></span></div><p class="fhint">These details print on every invoice and statement. Empty fields stay empty and the document is marked Draft.</p>`},
    comm:comRulesH,tax:taxRulesH,
    ca:()=>`<div class="ph2">${ic('shield',20,2)}Points for Broopi's chartered accountant</div><p class="fhint" style="margin:-6px 0 8px">Live tax deductions and payouts stay off until all 5 points are confirmed in writing.</p>${CAQ.map((t,i)=>{const o=B.payCfg().ca[i+1]||{};return `<div class="srow"><div><span class="l">Point ${i+1}${o.at?` · ${dy(new Date(o.at))} · ${esc(o.by)}`:''}</span><b style="font-weight:600">${t}</b>${o.note?`<span class="l" style="margin-top:4px">${esc(o.note)}</span>`:''}</div><span style="display:grid;gap:6px;justify-items:end"><span class="chip2 ${o.st==='Confirmed'?'g':'a'}">${o.st||'Open'}</span>${sup?`<button type="button" class="lk2" data-ca="${i+1}">Update</button>`:''}</span></div>`}).join('')}`,
    pol:()=>`<div class="ph2">${ic('shield',20,2)}Cancellation policy (v1)</div><ol class="btl"><li><i>${ic('check',12,2.8)}</i><span><b>Full refund</b><small>Until 2 PM the day before check-in</small></span></li><li class="w"><i>${ic('clock',12,2.8)}</i><span><b>50% refund</b><small>From then until check-in</small></span></li><li class="x"><i>${ic('x',12,2.8)}</i><span><b>No refund</b><small>After check-in or no-show</small></span></li></ol><p class="fhint">The policy is copied into every booking at the time of booking. Owner requests auto-expire after 24 hours.</p>`,
    tpl:()=>`<div class="ph2">${ic('chat',20,2)}Notification templates</div><div class="tpl">${TPL.map((t,k)=>`<button type="button" data-tp="${k}"><span><b>${t[0]}</b><small>${t[1]} · English + ಕನ್ನಡ</small></span>${ic('right',16,2.4)}</button>`).join('')}</div>`,
    audit:()=>{const O=OWN(),L=A.audit.map(a=>({...a,src:'Admin'})).concat((O.audit||[]).map(a=>({...a,src:'Owner'}))).sort((a,b)=>b.at-a.at);return `<div class="ph2">${ic('clock',20,2)}Audit log</div>${L.length?table(['When','Who','Action','Source'],L.slice(0,60).map(a=>({c:[`${sd(new Date(a.at))}, ${tm(a.at)}`,esc(a.by),esc(a.what),a.src]}))):'<p class="empty2">No changes made in the dashboard yet. Every admin and owner action is recorded here.</p>'}<div class="ph2" id="mact" style="margin-top:26px">${ic('bag',20,2)}Marketplace activity</div><div class="act">${activity().filter(x=>x.i!=='pen').slice(0,40).map(x=>`<div><i>${ic(x.i,16,2)}</i><span><b>${esc(x.who)}</b> ${x.t}</span><small>${ago(x.at)}</small></div>`).join('')}</div>`}}[tab]()}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;history.replaceState(null,'','#settings/'+tab);draw()}});
    if(tab==='tax'||tab==='comm')bindRules(el,draw);
    $('#coe')?.addEventListener('click',()=>{const c=B.payCfg().co;let lg=c.logo||'';dlg('Company details',`${B.CO_F.map(([k,l])=>`<label class="fl"><span class="lb">${l}</span><span class="inp"><input id="co_${k}" maxlength="${{addr:200,gstin:15,cin:21}[k]||100}" autocomplete="off" value="${esc(c[k]||'')}"></span></label>`).join('')}<label class="fl"><span class="lb">Logo (PNG, JPG or SVG, up to 300 KB)</span><span class="inp"><input type="file" id="colg" accept="image/png,image/jpeg,image/svg+xml"></span></label>`,()=>{
      const v=Object.fromEntries(B.CO_F.map(([k])=>[k,$('#co_'+k).value.trim()]));v.gstin=v.gstin.toUpperCase();v.cin=v.cin.toUpperCase();
      if(v.gstin&&!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v.gstin))return 'Enter a valid 15-character GSTIN, or leave it empty.';if(v.cin&&!/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(v.cin))return 'Enter a valid 21-character CIN, or leave it empty.';if(v.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email))return 'Enter a valid email address.';
      if(lg)v.logo=lg;const p=B.payCfg();p.co=v;B.savePay(p);log('Updated company details');draw();toast('Company details saved. Invoices and statements use them now.')});
      $('#colg').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(f.size>3e5){e.target.value='';return toast('Choose a logo up to 300 KB.')}const r=new FileReader();r.onload=()=>{lg=r.result};r.readAsDataURL(f)})});
    $$('[data-ca]',el).forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.ca,o=B.payCfg().ca[k]||{};dlg(`Point ${k}`,`<p>${CAQ[k-1]}</p><label class="fl"><span class="lb">Status</span><span class="inp"><select id="cas"><option>Open</option><option ${o.st==='Confirmed'?'selected':''}>Confirmed</option></select></span></label><textarea class="ta" id="can" maxlength="400" placeholder="What the CA confirmed, and the date of the letter">${esc(o.note||'')}</textarea>`,()=>{const st=$('#cas').value,n=$('#can').value.trim();if(st==='Confirmed'&&n.length<10)return 'Write what the CA confirmed.';const p=B.payCfg();p.ca[k]={st,note:n,at:Date.now(),by:first(ME)};B.savePay(p);log(`CA point ${k}: ${st}`);draw();toast('Saved.')})}));
    $$('[data-tp]',el).forEach(b=>b.addEventListener('click',()=>{const t=TPL[+b.dataset.tp];dlg(esc(t[0]),`<p>${t[1]}</p><b style="font-size:13px;color:var(--muted)">English</b><div class="tprev">${esc(t[2])}</div><b style="font-size:13px;color:var(--muted)">ಕನ್ನಡ</b><div class="tprev" lang="kn">${esc(t[3])}</div><p class="fhint">Delivery status, provider message ID and retries are logged for every send.</p>`,()=>{},'Close')}))};
  draw()};

/* ---------- start ---------- */
shell();route();
}
}
