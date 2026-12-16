/* Broopi admin dashboard (design preview). Sample marketplace data, generated the same way on every load. */
{
const {$,$$,esc,inr,pic,ic,toast,addDays,today,iso,STAYS,quote,OFFERS}=B;
const u=B.user();
if(!u){location.replace('login.html?next=admin.html')}
else{

/* ---------- helpers ---------- */
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(_){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const A=Object.assign({newtk:[],role:'super',ovr:{},prop:{},onb:{},bk:{},cust:{},tk:{},pb:{},offers:[],ofst:{},comm:null,audit:[],flags:{},feat:{}},LS('broopi-admin',{}));
const saveA=()=>put('broopi-admin',A);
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
 ['txns','card','Transactions','Finance'],['invoices','doc','Invoices','Finance'],['payouts','wallet','Payouts','Finance'],['offers','gift','Offers','Growth'],['reports','trend','Reports','Growth'],['settings','gear','Settings','System']];
const PERM={super:Object.fromEntries(MODS.map(m=>[m[0],'e'])),
 ops:{dash:'e',props:'e',onb:'e',avail:'e',bookings:'e',customers:'e',owners:'e',messages:'e',tickets:'e',reports:'v',settings:'v'},
 ver:{dash:'v',onb:'e',props:'v'},
 fin:{dash:'e',bookings:'v',customers:'v',owners:'v',txns:'e',invoices:'e',payouts:'e',reports:'e',settings:'v'},
 sup:{dash:'v',bookings:'v',customers:'v',owners:'v',messages:'e',tickets:'e'},
 mkt:{dash:'v',offers:'e',reports:'v'}};
const can=(m,l='v')=>{const p=PERM[A.role][m];return l==='v'?!!p:p==='e'};
const pii=()=>A.role==='super'||A.role==='ops';
const nameOf=n=>A.role==='mkt'?`${first(n)} ${String(n).split(' ')[1]?.[0]||''}.`:n;
const phoneOf=n=>{const h=String(hash(n));let p=`9${h.padEnd(9,'7').slice(0,4)} ${h.padEnd(9,'3').slice(4,9)}`;if(n===ME&&u.phone){const d=u.phone.replace(/\D/g,'').slice(-10);p=`${d.slice(0,5)} ${d.slice(5)}`}return pii()?`+91 ${p}`:`+91 ${p.slice(0,2)}••• •••${p.slice(-2)}`};
const mailOf=n=>{const m=n===ME&&u.email?u.email:`${first(n).toLowerCase()}.${(String(n).split(' ')[1]||'guest').toLowerCase()}@gmail.com`;return pii()?m:m.replace(/^(.).*?@/,'$1•••@')};
const log=(what,ent='')=>{A.audit.unshift({what,ent,at:Date.now(),by:`${first(ME)} (${ROLES[A.role]})`});A.audit=A.audit.slice(0,80);saveA()};
const deny=(m='this action')=>toast(`${ROLES[A.role]} can't do ${m}. Switch role in the sidebar to try it.`);

/* ---------- owners + properties ---------- */
const OWNERS=[['OWN-1001',ME],['OWN-1002','Rahul Verma'],['OWN-1003','Meera Pillai'],['OWN-1004','Karthik Gowda'],['OWN-1005','Divya Shenoy'],['OWN-1006','Suresh Hegde'],['OWN-1007','Priya Bhat'],['OWN-1008','Arjun Nair'],['OWN-1009','Ananya Iyer']];
const OMAP={'courtyard-2bhk-koramangala':0,'lakeview-suite-hsr':1,'palm-court-villa-whitefield':0,'studio-loft-indiranagar':2,'teakwood-holiday-home':3,'tech-park-1bhk-whitefield':1,'lakeside-garden-villa':4,'nandi-hills-weekend-home':3,'airport-side-1bhk-yelahanka':5,'hebbal-lake-view-2bhk':6,'garden-room-jakkur':0,'garden-guest-suite-hennur':7,'mango-orchard-farm-kogilu':8,'bright-studio-thanisandra':5,'vineyard-resort-villa-devanahalli':4,'riverside-pool-cottage-kanakapura':8};
const C='courtyard-2bhk-koramangala',V='palm-court-villa-whitefield',GR='garden-room-jakkur';
const S=id=>STAYS.find(s=>s.id===id)||STAYS[0];
const ownerOf=id=>OWNERS[OMAP[id]??1];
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
  STAYS.forEach(s=>{if([C,V,GR].includes(s.id))return;let d=-100+Math.floor(R()*6);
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
  const c=B.trips().filter(t=>t.status!=='Payment pending').map(t=>{const dec=String(t.reason||'').startsWith('Declined');return {id:t.id,p:t.s,g:ME,ci:new Date(t.ci+'T00:00'),co:new Date(t.co+'T00:00'),ad:t.ad,ch:t.ch||0,base:t.status==='Waiting for host'?'Request':t.status==='Cancelled'?(dec?'Declined':'Cancelled'):'Confirmed',created:new Date(t.at||Date.now()).getTime(),own:1,offer:t.offer,refund:t.refundPct,by:t.status==='Cancelled'?(dec?'Host':'Guest'):'',reason:t.reason,cancelAt:t.cancelAt,method:t.method}});
  BK=a.concat(b,c).map(x=>{const od=O.bk[x.id];if(od&&!x.own)Object.assign(x,{base:od.status,reason:od.reason,by:od.by==='You'?'Host':od.by});
    const ad=A.bk[x.id];if(ad)Object.assign(x,ad);
    const s=S(x.p),n=Math.max(1,nights(x.ci,x.co)),q=quote(s,n,x.offer?OFFERS.find(o=>o.code===x.offer):null),host=q.base+q.clean,com=Math.round(host*.15),cg=Math.round(com*.18),tds=Math.round(host*.001),gw=Math.round(q.total*.02*1.18);
    let st=x.base;if(st==='Confirmed')st=x.co<=today?'Completed':x.ci<=today?'In stay':'Confirmed';
    if(st==='Request'&&x.created+24*36e5<Date.now())st='Expired';
    const m={q,guest:q.total,disc:q.disc,host,com,cg,tds,gw,net:host-com-cg-tds,rev:com-q.disc-gw};
    const pm=x.method?(/^UPI/.test(x.method)?'UPI':/^Netbanking/.test(x.method)?'Netbanking':'Card'):['UPI','UPI','UPI','Card','Card','Netbanking','UPI','Wallet'][hash(x.id)%8];
    return {...x,s,n,m,st,pm,own:x.own,o:ownerOf(x.p)}}).sort((a,b)=>b.created-a.created)}
const BST={Request:['a','Pending confirmation'],Confirmed:['b','Confirmed'],'In stay':['g','In stay'],Completed:['n','Completed'],Cancelled:['r','Cancelled'],Declined:['r','Declined'],Expired:['n','Expired'],'No-show':['r','No-show']};
const bchip=b=>`<span class="chip2 ${BST[b.st][0]}">${BST[b.st][1]}</span>`;
const cxTime=b=>b.cancelAt?new Date(b.cancelAt).getTime():Math.max(b.created+6e4,Math.min(b.created+(6+hash(b.id)%60)*36e5,Date.now()-(5+hash(b.id)%50)*6e4,b.ci.getTime()-36e5));
const BANKS=['ICICI Bank','Axis Bank','State Bank of India','Kotak Mahindra Bank'];
const bankOf=(id,n)=>id==='OWN-1001'?{bank:'HDFC Bank',last:'4821'}:id==='OWN-1006'?{bank:'Canara Bank',last:'0917'}:{bank:BANKS[hash(id)%4],last:String(1000+hash(n)%9000)};
const fundOf=c=>(offers().find(o=>o.code===c)||{}).fund||'Broopi';
const live=b=>['Request','Confirmed','In stay','Completed'].includes(b.st);

/* transactions */
function txn(b){const h=hash(b.id),tid=`TXN${String(h).padStart(10,'0').slice(0,10)}`;
  let st=b.st==='Request'?'Authorised':['Declined','Expired'].includes(b.st)?'Voided':b.st==='Cancelled'?(b.refund>=100?'Refunded':'Partially refunded'):'Captured';
  const refAmt=(b.st==='Cancelled'?Math.round(b.m.guest*(b.refund??100)/100):0)+(b.ref||0);
  const cxAt=b.st==='Cancelled'?cxTime(b):0;
  const refPending=(b.st==='Cancelled'&&Date.now()-cxAt<3*864e5)||(b.refAt&&Date.now()-b.refAt<3*864e5);
  if(b.ref&&st==='Captured')st='Partially refunded';
  if(refPending)st='Refund pending';
  if(b.id===DISPUTED)st='Disputed';
  return {id:tid,b,st,refAmt,refPending,order:`order_${h.toString(36).toUpperCase().padStart(8,'Q').slice(0,10)}`,pay:`pay_${(h*7).toString(36).toUpperCase().padStart(10,'X').slice(0,12)}`,settle:b.st==='Request'?'':`setl_${(h*3).toString(36).toUpperCase().slice(0,9)}`,at:b.created+6e4}}
let DISPUTED='';
const TST={Captured:'g',Authorised:'b',Voided:'n',Refunded:'n','Partially refunded':'a','Refund pending':'a',Disputed:'r',Failed:'r'};

/* payouts: weekly batches released on Tuesday for stays checked-in the week before */
function batches(){const out=[],base=new Date(today);base.setDate(base.getDate()-((base.getDay()+5)%7));
  for(let w=-6;w<=1;w++){const day=addDays(base,w*7),from=addDays(day,-7),to=day,id=`PB-${iso(day).replace(/-/g,'').slice(2)}`;
    const L=BK.filter(b=>['Completed','In stay','Confirmed'].includes(b.st)&&addDays(b.ci,1)>=from&&addDays(b.ci,1)<to);
    const by={};L.forEach(b=>{const k=b.o[0];(by[k]=by[k]||{o:b.o,amt:0,n:0,bk:[]});by[k].amt+=b.m.net;by[k].n++;by[k].bk.push(b.id)});
    const lines=Object.values(by).map(l=>{const fail=w===-2&&l.o[0]==='OWN-1006'&&!(A.pb[id+':'+l.o[0]]==='retried');return {...l,st:w<0?(fail?'Failed':'Paid'):'',ref:w<0&&!fail?`HDFCN5${String(hash(id+l.o[0])).slice(0,10)}`:'',why:fail?'IFSC mismatch at beneficiary bank':''}});
    let st=w<0?'Paid':w===0?'Awaiting approval':'Draft';if(A.pb[id])st=A.pb[id];
    if(w<0&&lines.some(l=>l.st==='Failed'))st='Paid with failures';
    lines.forEach(l=>{if(!l.st)l.st=st==='Approved'||st==='Processing'?'Processing':st==='Paid'?'Paid':'Pending'});
    out.push({id,day,from,to,lines,st,total:lines.reduce((a,l)=>a+l.amt,0),prep:w===0?'Nisha (Finance)':w<0?'Nisha (Finance)':''})}
  return out.reverse()}

/* tickets */
const SLA={Urgent:1,High:4,Medium:24,Low:48};
function tickets(){const O=OWN(),T=[
  {id:'TKT-25110',src:'Customer',who:'Shreya Ghosh',cat:'Cancellation / refund',sub:'Refund not received for cancelled stay',pri:'High',st:'Open',at:Date.now()-5*36e5,as:'',log:[{by:'Shreya Ghosh',t:Date.now()-5*36e5,text:'I cancelled 4 days ago and still see no refund on my card.'}]},
  {id:'TKT-25108',src:'Customer',who:'Nikhil Jain',cat:'Guest complaint',sub:'Host asked for extra cash for one more guest',pri:'Urgent',st:'Escalated',at:Date.now()-2*36e5,as:'Imran (Ops)',dispute:1,log:[{by:'Nikhil Jain',t:Date.now()-2*36e5,text:'On arrival the caretaker asked for ₹1,500 in cash for my brother. Is this allowed?'},{by:'Kavya (Support)',t:Date.now()-100*6e4,text:'Escalated to operations. Please do not pay outside Broopi.',internal:0}]},
  {id:'TKT-25097',src:'Owner',who:'Suresh Hegde',cat:'Payment / payout',sub:'Payout for last week not received',pri:'Medium',st:'Waiting for owner',at:Date.now()-26*36e5,as:'Nisha (Finance)',log:[{by:'Suresh Hegde',t:Date.now()-26*36e5,text:'Last Tuesday payout did not arrive.'},{by:'Nisha (Finance)',t:Date.now()-20*36e5,text:'The bank rejected the transfer due to an IFSC mismatch. Please confirm your IFSC in Settings.'}]},
  {id:'TKT-25091',src:'Customer',who:'Tanvi Kapoor',cat:'Property issue',sub:'AC not working on arrival',pri:'High',st:'In progress',at:Date.now()-9*36e5,as:'Imran (Ops)',log:[{by:'Tanvi Kapoor',t:Date.now()-9*36e5,text:'The bedroom AC is not cooling. Host is not answering.'}]},
  {id:'TKT-25075',src:'Customer',who:'Varun Mathur',cat:'Booking',sub:'Change dates for my booking',pri:'Low',st:'Resolved',at:Date.now()-4*864e5,as:'Kavya (Support)',log:[{by:'Varun Mathur',t:Date.now()-4*864e5,text:'Can I move my stay by one day?'},{by:'Kavya (Support)',t:Date.now()-4*864e5+36e5,text:'Done. Your new dates are confirmed by the host.'}]}]
  .concat(A.newtk.map(t=>({...t,log:[...t.log]}))).map(t=>Object.assign(t,A.tk[t.id]||{}));
  (O.tickets||[]).forEach(t=>T.push({...t,src:'Owner',who:ME,owner:1,as:t.as||(t.st==='Resolved'?'Ravi (Owner success)':'Ravi (Owner success)')}));
  return T.map(t=>{const due=t.at+(SLA[t.pri]||24)*36e5,open=!['Resolved','Closed'].includes(t.st);return {...t,due,open,breach:open&&due<Date.now()}}).sort((a,b)=>(b.open-a.open)||(a.due-b.due))}
const TKS={Open:'a','In progress':'b','Waiting for owner':'n','Waiting for customer':'n','Waiting for you':'n',Escalated:'r',Resolved:'g',Closed:'n'};

/* onboarding pipeline */
const STAGES=['New submission','Documents pending','Inspection scheduled','Inspection completed','Changes required','Approved'];
const DOCS=['Owner ID (DigiLocker)','Ownership or authority proof','Address proof','Local registration / licence','Society / building NOC'];
const CHECK=['Matches submitted address & map pin','Cleanliness','Bedrooms & beds as listed','Bathrooms & hot water','Kitchen & appliances','Power backup, Wi-Fi, water','Safety: fire extinguisher, first aid, exits','Photos are genuine'];
function subs(){const base=[
  {id:'ONB-2612-031',owner:ME,prop:'Private room with garden view',area:'Jakkur',cat:'Room',stage:'Inspection scheduled',at:Date.now()-6*864e5,insp:wd(D(3))+', 11 AM',ins:'Prakash (Verification)',docs:['ok','ok','rev','ok','na'],link:GR},
  {id:'ONB-2612-044',owner:'Farhan Ali',prop:'Lake-facing 3BHK villa',area:'Sarjapur Road',cat:'Villa',stage:'New submission',at:Date.now()-5*36e5,ins:'',docs:['rev','rev','rev','miss','miss']},
  {id:'ONB-2612-042',owner:'Geetha Murthy',prop:'Heritage home near Basavanagudi',area:'Basavanagudi',cat:'Holiday home',stage:'New submission',at:Date.now()-20*36e5,ins:'',docs:['rev','rev','rev','rev','na']},
  {id:'ONB-2612-038',owner:'Rakesh Shetty',prop:'Serviced studios, 6 units',area:'Electronic City',cat:'Service apartment',stage:'Documents pending',at:Date.now()-3*864e5,ins:'',docs:['ok','miss','ok','exp','rev'],units:6},
  {id:'ONB-2612-027',owner:'Nandini Rao',prop:'Coffee estate cottage',area:'Kanakapura Road',cat:'Cottage',stage:'Inspection completed',at:Date.now()-9*864e5,insp:wd(D(-1))+', 3 PM',ins:'Prakash (Verification)',docs:['ok','ok','ok','ok','na'],chk:[1,1,1,1,1,1,0,1]},
  {id:'ONB-2611-019',owner:'Vinod Kamath',prop:'Rooftop 1BHK, Malleshwaram',area:'Malleshwaram',cat:'Flat',stage:'Changes required',at:Date.now()-16*864e5,insp:wd(D(-6)),ins:'Lavanya (Verification)',docs:['ok','ok','ok','ok','ok'],chk:[1,1,1,0,1,1,0,1],note:'Add a fire extinguisher and fix the bathroom geyser, then send new photos.'},
  {id:'ONB-2611-012',owner:'Ananya Iyer',prop:'Mango orchard farm stay',area:'Kogilu',cat:'Farm stay',stage:'Approved',at:Date.now()-40*864e5,ins:'Lavanya (Verification)',docs:['ok','ok','ok','ok','na'],chk:[1,1,1,1,1,1,1,1]}];
  return base.map(s=>{const o=A.onb[s.id]||{};return {...s,...o,docs:o.docs||s.docs,chk:o.chk||s.chk||Array(8).fill(null)}})}
const DOCST={ok:['g','Verified'],rev:['b','To review'],miss:['r','Missing'],exp:['a','Expired'],na:['n','Not needed']};

/* threads (shared store with guest + owner messages) */
function threads(){const st=LS('broopi-msgs',{}),out=[];
  out.push({id:'support',kind:'sup',name:`${ME} · guest`,sub:'Guest support chat',msgs:(st.support||[]).map(m=>({...m,side:m.from==='me'?'l':'r'}))});
  out.push({id:'osupport',kind:'sup',name:`${ME} · owner`,sub:'Owner success chat',msgs:(st.osupport||[]).map(m=>({...m,side:m.from==='me'?'l':'r'}))});
  Object.keys(st).filter(k=>/^(o:)?BRP-/.test(k)).forEach(k=>{const id=k.replace(/^o:/,''),b=BK.find(x=>x.id===id);if(!b)return;
    out.push({id:k,kind:'bk',b,name:`${b.g} ↔ ${b.o[1]}`,sub:`${b.s.n} · ${id}`,msgs:st[k].map(m=>({...m,side:m.from==='me'?'l':'r'}))})});
  const nik=BK.find(b=>b.g==='Nikhil Jain'&&b.st!=='Cancelled')||BK[5];
  out.push({id:'s:'+nik.id,kind:'bk',sample:1,b:nik,name:`${nik.g} ↔ ${nik.o[1]}`,sub:`${nik.s.n} · ${nik.id}`,auto:'Contact details or off-platform payment',msgs:[{from:'me',side:'l',t:Date.now()-3*36e5,text:'Hi, we are reaching around 1 PM.'},{from:'them',side:'r',t:Date.now()-170*6e4,text:'Ok. Extra person is 1500 cash, pay caretaker. Call me on ••••••••••'},{from:'me',side:'l',t:Date.now()-160*6e4,text:'Is that allowed? I booked for 3 on Broopi.'}]});
  out.forEach(x=>{x.last=x.msgs[x.msgs.length-1];x.flag=x.auto||A.flags[x.id]});
  return out.filter(x=>x.msgs.length).sort((a,b)=>(b.last?.t||0)-(a.last?.t||0))}

/* offers + commission */
if(!A.comm){A.comm=[{v:'v1',rate:12,fixed:0,base:'Nightly price + cleaning',from:'2026-07-01',to:'2026-09-30',by:'Super Admin',st:'Retired'},{v:'v2',rate:15,fixed:0,base:'Nightly price + cleaning',from:'2026-10-01',to:'',by:'Super Admin',st:'Active'}];saveA()}
function offers(){const base=OFFERS.map((o,i)=>({code:o.code,name:o.h,type:'%',val:o.pct,cap:o.cap,min:o.min,from:iso(D(-40+i*5)),to:['2027-01-31','2027-02-28','2027-03-31'][i],elig:['New customers','Villas, cottages, farm stays · Fri–Sun','Homes & service apartments · 7+ nights'][i],limit:[2000,800,500][i],per:1,fund:['Broopi','Shared 50/50','Owner'][i],stack:'No',st:'Active',views:[18420,9310,4105][i]}));
  return base.concat(A.offers).map(o=>{const st=A.ofst[o.code]||o.st,R=BK.filter(b=>b.offer===o.code&&b.st!=='Cancelled'&&b.st!=='Declined');
    return {...o,st:o.to<iso(today)?'Expired':o.from>iso(today)&&st==='Active'?'Scheduled':st,red:R.length,cost:R.reduce((a,b)=>a+b.m.disc,0),gbv:R.reduce((a,b)=>a+b.m.guest,0)}})}

/* ---------- shell ---------- */
const NAVBADGE={};
function shell(){
  $('#side').innerHTML=`<div class="sbr">${B.logo('white')}<span class="stag">Admin</span></div>
   <div class="rsel"><label for="rs">Viewing as (preview)</label><select id="rs">${Object.entries(ROLES).map(([k,n])=>`<option value="${k}" ${A.role===k?'selected':''}>${n}</option>`).join('')}</select><p class="rnote" id="rn"></p></div>
   <nav class="onav" id="onav"></nav>
   <div class="suser"><span class="ua">${esc(u.first[0].toUpperCase())}</span><span><b>${esc(ME)}</b><small id="sr"></small></span><button type="button" id="oOut" aria-label="Log out">${ic('logout',20,1.9)}</button></div>`;
  $('#mb').innerHTML=ic('menu',22,2);$('#gv').innerHTML=`${ic('search',17,2.2)}<span>Guest site</span>`;
  $('#rs').addEventListener('change',e=>{A.role=e.target.value;saveA();nav();route();toast(`Now viewing as ${ROLES[A.role]}.`)});
  $('#oOut').addEventListener('click',()=>{B.logOut();location.href='login.html?next=admin.html'});
  $('#mb').addEventListener('click',()=>side(true));$('#scrim').addEventListener('click',()=>side(false));
  $('#side').addEventListener('click',e=>{const a=e.target.closest('a[data-k]');if(!a)return;if(!can(a.dataset.k)){e.preventDefault();deny(`open ${a.textContent.trim()}`)}side(false)});
  $('#ob').addEventListener('click',()=>{location.hash='#dash';setTimeout(()=>$('#alerts')?.scrollIntoView({behavior:'smooth',block:'center'}),80)});
  addEventListener('hashchange',route);addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#drw').hidden)closeD()});nav()}
const side=o=>{$('#side').classList.toggle('open',o);$('#scrim').classList.toggle('open',o)};
const RNOTE={super:'Full access, approvals and settings.',ops:'Properties, onboarding, bookings and escalations.',ver:'Assigned inspections only. Cannot publish.',fin:'Money: transactions, invoices, payouts. Cannot verify properties.',sup:'Tickets and chats. Contact details masked, no money edits.',mkt:'Offers and reports only. No identity or payment data.'};
function nav(){let g='';$('#onav').innerHTML=MODS.map(([k,i,t,gr])=>{const h=gr!==g?`<div class="grp">${gr}</div>`:'';g=gr;const ok=can(k);
   return `${h}<a href="#${k}" data-k="${k}" class="${ok?'':'lockd'}">${ic(ok?i:'key',20,1.9)}<span>${t}</span><span class="nb" id="nb-${k}" hidden></span></a>`}).join('');
  $('#rn').textContent=RNOTE[A.role];$('#sr').textContent=ROLES[A.role];$('#rb').innerHTML=`${ic('shield',14,2.4)}${ROLES[A.role]}`}
function counts(){build();const T=tickets(),S2=subs();
  const n={bookings:BK.filter(b=>b.st==='Request').length,tickets:T.filter(t=>t.open).length,onb:S2.filter(s=>!['Approved','Rejected'].includes(s.stage)).length,props:approvals().length,payouts:batches().filter(b=>b.st==='Awaiting approval').length,messages:threads().filter(t=>t.flag).length};
  Object.entries(n).forEach(([k,v])=>{const e=$('#nb-'+k);if(e){e.textContent=v;e.hidden=!v}});
  const al=alerts().length;$('#ob').innerHTML=ic('bell',21,1.9)+(al?`<i>${al}</i>`:'')}
const VIEWS={};
const fresh=()=>{const o=$('#ov'),n=o.cloneNode(false);o.replaceWith(n);return n};
function route(){const k=(location.hash.slice(1)||'dash').split('/')[0],r=VIEWS[k]?k:'dash';
  $$('.onav a').forEach(a=>{if(a.dataset.k===r)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const t=MODS.find(m=>m[0]===r)[2];$('#oT').textContent=t;document.title=`${t} · Broopi admin`;counts();closeD();
  if(!can(r)){fresh().innerHTML=`<div class="lockv"><i>${ic('key',30,2)}</i><h2>${ROLES[A.role]} can't open ${t}</h2><p>${RNOTE[A.role]} In the live system this page is hidden and the server refuses the data. Switch role in the sidebar to preview it.</p></div>`;return}
  VIEWS[r]();scrollTo(0,0)}

/* ---------- shared UI ---------- */
const MAX=40;
function table(heads,rows,more,cls='rsp'){return `<div class="tw"><table class="tbl ${cls}"><thead><tr>${heads.map(h=>`<th${h[0]==='#'?' class="num"':''}>${h.replace(/^#/,'')}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr ${r.a||''}>${r.c.map((c,i)=>`<td data-l="${heads[i].replace(/^#/,'')}"${heads[i][0]==='#'?' class="num"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${!rows.length?'<p class="empty2">Nothing matches these filters.</p>':''}${more?`<p class="fhint" style="text-align:center;margin-top:10px">${more}</p>`:''}`}
const gcell=(n,s)=>`<span class="gc"><span class="gi">${esc(ini(n))}</span><span><b>${esc(n)}</b>${s?`<small>${s}</small>`:''}</span></span>`;
function openD(title,body,foot=''){$('#dpan').innerHTML=`<div class="dph"><h2 id="dpT">${title}</h2><button type="button" class="dx" data-x aria-label="Close">${ic('x',20,2.4)}</button></div><div class="dpb">${body}</div>${foot?`<div class="dpf">${foot}</div>`:''}`;
  $('#drw').hidden=false;document.body.style.overflow='hidden';$('[data-x]',$('#dpan')).addEventListener('click',closeD);$('[data-x]',$('#dpan')).focus();return $('#dpan')}
function closeD(){$('#drw').hidden=true;document.body.style.overflow=''}
$('#drw').addEventListener('click',e=>{if(e.target.id==='drw')closeD()});
const od=$('#od');
function dlg(title,body,onOk,btn='Save',cls=''){od.innerHTML=`<div class="odh"><h2 id="odT">${title}</h2><button type="button" class="dx" data-x aria-label="Close">${ic('x',20,2.4)}</button></div><form class="odb" novalidate>${body}<p class="oerr" hidden></p><button class="btn ${cls}" type="submit" style="min-height:50px">${btn}</button></form>`;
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
  const br=T.filter(t=>t.breach);if(br.length)L.push({c:'r',i:'help',t:`<b>${br.length} ticket${br.length>1?'s':''}</b> past SLA`,s:'Tickets',go:'#tickets'});
  const dsp=T.filter(t=>t.dispute&&t.open);if(dsp.length)L.push({c:'r',i:'flag',t:`<b>Dispute:</b> ${esc(dsp[0].sub)}`,s:'Urgent',go:'#tickets'});
  const pb=batches().find(b=>b.st==='Awaiting approval');if(pb)L.push({c:'u',i:'wallet',t:`<b>Payout batch ${pb.id}</b> · ${inr(pb.total)} awaiting approval`,s:'Payouts',go:'#payouts'});
  const fl=batches().flatMap(b=>b.lines.filter(l=>l.st==='Failed'));if(fl.length)L.push({c:'r',i:'card',t:`<b>${fl.length} failed payout</b> · ${esc(fl[0].o[1])}`,s:'Retry',go:'#payouts'});
  const ap=approvals();if(ap.length)L.push({c:'u',i:'pen',t:`<b>${ap.length} owner request${ap.length>1?'s':''}</b> to approve (price / listing)`,s:'Properties',go:'#props/req'});
  if(O.bank&&O.bank.st==='Verifying')L.push({c:'u',i:'card',t:`<b>${esc(ME)}</b> changed payout bank · verify`,s:'Owners',go:'#owners'});
  L.push({c:'r',i:'bolt',t:'<b>1 payment webhook</b> failed signature check, retried OK',s:'Transactions',go:'#txns'});
  L.push({i:'doc',t:'<b>Trade licence</b> for Palm Court pool villa expires in 23 days',s:'Owners',go:'#owners'});
  return L}
const alertHTML=L=>`<div class="alr">${L.map(a=>`<a href="${a.go}" class="${a.c||''}"><i>${ic(a.i,18,2)}</i><span>${a.t}</span><small>${a.s}</small></a>`).join('')}</div>`;

/* ================= VIEWS ================= */
let RNG=30,AREA='',CAT='',CHM='gbv';
VIEWS.dash=()=>{const inF=b=>(!AREA||b.s.a===AREA)&&(!CAT||b.s.t===CAT),rng2=(a,z)=>BK.filter(b=>inF(b)&&b.created>=Date.now()-a*864e5&&b.created<Date.now()-z*864e5);
  const cur=rng2(RNG,0),prev=rng2(RNG*2,RNG),ok=L=>L.filter(live),sum=(L,k)=>ok(L).reduce((a,b)=>a+b.m[k],0);
  const delta=(a,b)=>{if(!b)return '';const p=Math.round((a-b)/b*100);return `<span class="dl2 ${p>=0?'up':'dn2'}">${p>=0?'▲':'▼'} ${Math.abs(p)}% vs previous ${RNG} days</span>`};
  const props=STAYS.filter(s=>(!AREA||s.a===AREA)&&(!CAT||s.t===CAT)),pub=props.filter(s=>propStatus(s.id)==='Published').length,S2=subs();
  const PB=batches(),due=PB.filter(b=>['Awaiting approval','Draft','Approved'].includes(b.st)).reduce((a,b)=>a+b.total,0);
  const rp=BK.filter(b=>inF(b)&&b.st==='Cancelled').map(txn).filter(t=>t.refPending);
  const custs=new Set(BK.map(b=>b.g)).size;
  const K=[['building','Total properties',props.length,`${STAYS.length} in Bengaluru`],['check','Published listings',pub,`${props.length-pub} paused or in review`],['shield','Verification pending',S2.filter(s=>!['Approved','Rejected'].includes(s.stage)).length,'In onboarding pipeline'],
    ['bag','Bookings',ok(cur).length,delta(ok(cur).length,ok(prev).length)],['timer','Pending confirmations',BK.filter(b=>inF(b)&&b.st==='Request').length,'Owners have 24 h'],
    ['trend','Gross booking value',kfmt(sum(cur,'guest')),delta(sum(cur,'guest'),sum(prev,'guest'))],['wallet','Broopi commission',kfmt(sum(cur,'com')),delta(sum(cur,'com'),sum(prev,'com'))],
    ['card','Payouts due',kfmt(due),'Next batch Tuesday'],['x','Refunds pending',rp.length,rp.length?inr(rp.reduce((a,t)=>a+t.refAmt,0))+' at gateway':'None'],['users','Customers · owners',`${custs} · ${OWNERS.length}`,'With at least one booking']];
  const areas=[...new Set(STAYS.map(s=>s.a))].sort(),cats=[...new Set(STAYS.map(s=>s.t))];
  fresh().innerHTML=`<div class="flt"><span class="seg" role="group" aria-label="Date range">${[7,30,90].map(r=>`<button type="button" data-r="${r}" aria-pressed="${RNG===r}">${r} days</button>`).join('')}</span>
    <select class="fsel" id="fa" aria-label="Area"><option value="">All areas</option>${areas.map(a=>`<option ${a===AREA?'selected':''}>${a}</option>`).join('')}</select>
    <select class="fsel" id="fc" aria-label="Category"><option value="">All categories</option>${cats.map(c=>`<option value="${c}" ${c===CAT?'selected':''}>${{apartment:'Homes & flats',service:'Service apartments',villa:'Villas',holiday:'Holiday homes & cottages',farm:'Farm stays',room:'Rooms'}[c]}</option>`).join('')}</select>
    <span class="grow"></span><span class="fhint fupd" style="margin:0">Bengaluru · updated ${tm(Date.now())}</span></div>
   <div class="kpis k10">${K.map(([i,l,v,s])=>`<div class="kpi"><span class="ki">${ic(i,20,2)}</span><b>${v}</b><span>${l}</span>${String(s).startsWith('<span')?s:`<small>${s}</small>`}</div>`).join('')}</div>
   <div class="g2"><div class="stack">
     <section class="pnl"><div class="ph2">${ic('trend',20,2)}<span id="cht"></span><span class="grow"></span><span class="seg" id="chm"><button type="button" data-m="gbv" aria-pressed="${CHM==='gbv'}">Value</button><button type="button" data-m="n" aria-pressed="${CHM==='n'}">Count</button></span></div><div class="ech" id="ch1"></div><p class="fhint">Last 12 weeks by booking date · confirmed bookings only (pending requests and cancellations excluded).</p></section>
     <div class="g2 g2h" style="grid-template-columns:1fr 1fr"><section class="pnl"><div class="ph2">${ic('bag',20,2)}Booking status mix</div>${(()=>{const L=cur,tot=L.length||1,keys=['Confirmed','Completed','In stay','Request','Cancelled','Declined','Expired','No-show'];return barlist(keys.map(k=>[BST[k][1],L.filter(b=>b.st===k).length]).filter(r=>r[1]).map(([l,v])=>[l,v,`${v} <small>· ${Math.round(v/tot*100)}%</small>`]))})()}</section>
      <section class="pnl"><div class="ph2">${ic('search',20,2)}Conversion (sample)</div><div class="fun">${[['Searches',48210],['Stay page views',21890],['Checkout started',2140],['Paid bookings',ok(cur).length*9||1]].map(([l,v],i,a)=>`<div><span>${l}</span><i><b style="width:${Math.max(2,v/a[0][1]*100)}%"></b></i><em><b>${v.toLocaleString('en-IN')}</b>${i?` · ${(v/a[i-1][1]*100).toFixed(1)}%`:''}</em></div>`).join('')}</div><p class="fhint">Analytics events arrive with the full build; numbers here are illustrative.</p></section></div>
     <section class="pnl"><div class="ph2">${ic('pin',20,2)}Supply by area<span class="grow"></span></div>${table(['Area','#Leads','#Submitted','#Verified','#Published','#Bookings'],areas.filter(a=>!AREA||a===AREA).map(a=>{const P=STAYS.filter(s=>s.a===a),h=hash(a);const pubn=P.filter(s=>propStatus(s.id)==='Published').length;return {c:[`<b>${a}</b>`,P.length*3+h%7,P.length+h%3,P.filter(s=>propStatus(s.id)!=='In verification').length,pubn,BK.filter(b=>b.s.a===a&&live(b)).length]}}),'','cmp')}</section></div>
    <div class="stack"><section class="pnl" id="alerts"><div class="ph2">${ic('bell',20,2)}Operational alerts</div>${alertHTML(alerts())}</section>
     <section class="pnl"><div class="ph2">${ic('clock',20,2)}Recent activity</div><div class="act">${activity().slice(0,9).map(a=>`<div><i>${ic(a.i,16,2)}</i><span><b>${esc(a.who)}</b> ${a.t}</span><small>${ago(a.at)}</small></div>`).join('')}</div></section></div></div>`;
  const draw=()=>{const wk=[...Array(12)].map((_,i)=>D(-7*(11-i)-6)),L=BK.filter(b=>inF(b)&&live(b)&&b.st!=='Request');
    const vals=wk.map(w=>L.filter(b=>b.created>=w.getTime()&&b.created<addDays(w,7).getTime()).reduce((a,b)=>a+(CHM==='gbv'?b.m.guest:1),0));
    $('#cht').textContent=CHM==='gbv'?'Gross booking value per week':'Bookings per week';
    bars($('#ch1'),wk.map(w=>sd(w)),vals,CHM==='gbv'?kfmt:v=>String(v),i=>`Week of ${sd(wk[i])}<b>${CHM==='gbv'?inr(vals[i]):vals[i]+' bookings'}</b>`)};
  draw();
  $('#chm').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;CHM=b.dataset.m;$$('#chm button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  $('.flt .seg').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){RNG=+b.dataset.r;VIEWS.dash()}});
  $('#fa').addEventListener('change',e=>{AREA=e.target.value;VIEWS.dash()});$('#fc').addEventListener('change',e=>{CAT=e.target.value;VIEWS.dash()})};
function activity(){const L=A.audit.map(a=>({i:'pen',who:a.by,t:esc(a.what),at:a.at}));
  BK.slice(0,12).forEach(b=>L.push({i:'bag',who:nameOf(b.g),t:`${b.st==='Request'?'requested':b.st==='Cancelled'?'cancelled':'booked'} <span data-bk="${b.id}" style="color:var(--brand);font-weight:700;cursor:pointer">${b.id}</span> · ${esc(b.s.n)}`,at:b.st==='Cancelled'?cxTime(b):b.created}));
  tickets().forEach(t=>L.push({i:'help',who:t.who,t:`opened ticket ${t.id}: ${esc(t.sub)}`,at:t.at}));
  return L.sort((a,b)=>b.at-a.at)}

/* ---------- properties ---------- */
VIEWS.props=()=>{const sub=location.hash.split('/')[1];let tab=sub==='req'?'req':'all',Q='',FS='';
  const el=fresh();
  const draw=()=>{const ap=approvals();
    el.innerHTML=`<div class="tb"><div class="stabs" role="group"><button type="button" data-t="all" aria-pressed="${tab==='all'}">All listings<b>${STAYS.length}</b></button><button type="button" data-t="req" aria-pressed="${tab==='req'}">Owner requests<b>${ap.length}</b></button></div><span class="grow"></span>
     ${tab==='all'?`<input class="fsrch" id="pq" type="search" placeholder="Search property, area or owner" value="${esc(Q)}" aria-label="Search properties"><select class="fsel" id="ps" aria-label="Status"><option value="">All statuses</option>${Object.keys(PST).map(s=>`<option ${s===FS?'selected':''}>${s}</option>`).join('')}</select>`:''}</div>
     <section class="pnl">${tab==='all'?table(['Property','Area','Owner','Status','#Rating','#Price','#Bookings (90d)','Featured'],STAYS.filter(s=>(!FS||propStatus(s.id)===FS)&&(!Q||(s.n+s.a+ownerOf(s.id)[1]).toLowerCase().includes(Q))).map(s=>({a:`data-p="${s.id}" style="cursor:pointer"`,c:[`<span class="gc">${pic(s.img,'').replace('<img','<img style="width:44px;height:44px;border-radius:12px;object-fit:cover"')}<span><b>${esc(s.n)}</b><small>${esc(s.kind)}</small></span></span>`,esc(s.a),esc(nameOf(ownerOf(s.id)[1])),`<span class="chip2 ${PST[propStatus(s.id)]}">${propStatus(s.id)}</span>`,s.c?`★ ${s.r}`:'New',inr(s.p),BK.filter(b=>b.p===s.id&&live(b)&&b.created>Date.now()-90*864e5).length,A.feat[s.id]?`<span class="chip2 b">${ic('star',12,2.4)}Home page</span>`:'—']})))
      :ap.length?`<div class="tkt">${ap.map((a,i)=>`<div class="tk"><button type="button" aria-expanded="true" style="cursor:default"><span><b>${esc(a.what)} · ${esc(S(a.p).n)}</b><small>${esc(nameOf(ownerOf(a.p)[1]))} · sent ${ago(a.at)}</small></span><span class="chip2 a">Waiting</span></button><div class="tkb"><div class="tlog"><div>${esc(a.d)}${a.k==='hist'||a.k==='reqs'?`<small>Current weekday price ${inr((OWN().price[a.p]||{}).wd||S(a.p).p)} · new prices never change confirmed bookings</small>`:''}</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-ok="${i}" style="min-height:40px">${ic('check',16,2.6)}Approve</button><button type="button" class="btn ghost" data-no="${i}" style="min-height:40px">Reject</button></div></div></div>`).join('')}</div>`:`<p class="empty2">${ic('check',18,2.4)} No owner requests waiting. Price changes over 25%, special prices and listing edits from owners appear here.</p>`}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;history.replaceState(null,'',tab==='req'?'#props/req':'#props');draw()}});
    $('#pq')?.addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();const p=e.target.selectionStart;draw();const n=$('#pq');n.focus();n.setSelectionRange(p,p)});
    $('#ps')?.addEventListener('change',e=>{FS=e.target.value;draw()});
    $$('[data-ok]',el).forEach(b=>b.addEventListener('click',()=>{if(!can('props','e'))return deny('approve owner requests');decide(ap[+b.dataset.ok],true);counts();draw();toast('Approved. The owner sees it in their dashboard.')}));
    $$('[data-no]',el).forEach(b=>b.addEventListener('click',()=>{if(!can('props','e'))return deny('reject owner requests');reasonDlg('Reject this request?','The owner sees your reason.',r=>{decide(ap[+b.dataset.no],false,r);counts();draw();toast('Rejected. The owner has been told why.')},'Reject','dng')}))};
  draw();el.addEventListener('click',e=>{const r=e.target.closest('[data-p]');if(r)openProp(r.dataset.p)})};
function openProp(id){const s=S(id),st=propStatus(id),o=ownerOf(id),L=BK.filter(b=>b.p===id),hist=A.audit.filter(a=>a.ent===id);
  const p=openD(esc(s.n),`<div style="border-radius:16px;overflow:hidden;height:170px">${pic(s.img,s.n).replace('<img','<img style="width:100%;height:100%;object-fit:cover"')}</div>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip2 ${PST[st]}">${st}</span>${A.feat[id]?`<span class="chip2 b">Featured on home page</span>`:''}${s.inst?'<span class="chip2 n">Instant Book</span>':'<span class="chip2 n">Request to book</span>'}</div>
   <div class="bx"><h3>${ic('building',17,2)}Listing</h3><div class="kv3"><div><span>Type</span><b>${esc(s.kind)}</b></div><div><span>Area</span><b>${esc(s.a)}, Bengaluru</b></div><div><span>Capacity</span><b>${s.g} guests · ${s.b} bedroom${s.b>1?'s':''} · ${s.ba} bath${s.ba>1?'s':''}</b></div><div><span>Base price</span><b>${inr(s.p)} / night</b></div><div><span>Owner</span><b>${esc(nameOf(o[1]))} · ${o[0]}</b></div><div><span>Verified</span><b>${dy(D(-120-hash(id)%200))} · Prakash (Verification)</b></div></div></div>
   <div class="bx"><h3>${ic('bag',17,2)}Performance</h3><div class="kv3"><div><span>Bookings (all time)</span><b>${L.filter(live).length}</b></div><div><span>Upcoming</span><b>${L.filter(b=>['Request','Confirmed'].includes(b.st)).length}</b></div><div><span>Cancellations</span><b>${L.filter(b=>b.st==='Cancelled').length}</b></div><div><span>Rating</span><b>${s.c?`★ ${s.r} · ${s.c} reviews`:'No reviews yet'}</b></div><div><span>Gross booking value</span><b>${inr(L.filter(live).reduce((a,b)=>a+b.m.guest,0))}</b></div></div></div>
   <div class="bx"><h3>${ic('clock',17,2)}History</h3>${hist.length?`<ol class="btl">${hist.map(h=>`<li><i>${ic('pen',12,2.6)}</i><span><b>${esc(h.what)}</b><small>${esc(h.by)} · ${dy(new Date(h.at))}, ${tm(h.at)}</small></span></li>`).join('')}</ol>`:'<p class="fhint" style="margin:0">No admin changes yet.</p>'}</div>
   ${st==='Suspended'?'<p class="fhint">Suspended: new bookings are blocked. Existing bookings, guest chats, refunds and support stay active.</p>':''}`,
   `<a class="btn ghost" href="listing.html?s=${id}" target="_blank" rel="noopener">${ic('search',16,2.2)}Public page</a><button type="button" class="btn ghost" data-f>${ic('star',16,2.2)}${A.feat[id]?'Unfeature':'Feature'}</button><button type="button" class="btn" data-st>Change status</button>`);
  $('[data-f]',p).addEventListener('click',()=>{if(!can('props','e'))return deny('feature listings');A.feat[id]=!A.feat[id];log(`${A.feat[id]?'Featured':'Unfeatured'} ${s.n} on the home page`,id);openProp(id);toast(A.feat[id]?'Featured on the home page and search.':'Removed from featured.')});
  $('[data-st]',p).addEventListener('click',()=>{if(!can('props','e'))return deny('change listing status');if(st==='In verification'){toast('Publish this property from Onboarding after verification.');return}
    dlg('Change listing status',`<div class="rsn2">${[['Published','Bookable and visible in search'],['Paused','Hidden from search, no new bookings, owner can ask to resume'],['Suspended','Blocked by Broopi (quality or safety). Existing bookings continue'],['Archived','Removed permanently from the marketplace']].map(([k,d])=>`<label><input type="radio" name="ns" value="${k}" ${k===st?'checked':''}><span><b>${k}</b><br><small style="color:var(--muted)">${d}</small></span></label>`).join('')}</div><textarea class="ta" id="rz" placeholder="Reason (required, the owner is notified)" maxlength="300"></textarea>`,()=>{
      const ns=$('input[name=ns]:checked').value,r=$('#rz').value.trim();if(ns===st)return 'Pick a different status.';if(r.length<5)return 'Add a reason.';
      const up=BK.filter(b=>b.p===id&&['Request','Confirmed','In stay'].includes(b.st)).length;
      A.prop[id]={st:ns,reason:r};log(`Status of ${s.n}: ${st} → ${ns} (${r})`,id);counts();VIEWS.props();openProp(id);toast(`${s.n} is now ${ns}.${up&&ns!=='Published'?` ${up} existing booking(s) are kept.`:''}`)},'Update status')})}

/* ---------- onboarding ---------- */
VIEWS.onb=()=>{const L=subs(),el=fresh();
  el.innerHTML=`<div class="hi"><div><h2>Onboarding pipeline</h2><p>Every property is checked in person before it goes live. Verification executives recommend; operations approves and publishes.</p></div></div>
   <div class="kb">${STAGES.map(st=>{const C2=L.filter(s=>s.stage===st);return `<section class="kcol"><h3>${st}<b>${C2.length}</b></h3>${C2.map(s=>{const miss=s.docs.filter(d=>d==='miss'||d==='exp').length,age=Math.round((Date.now()-s.at)/864e5);
     return `<button type="button" class="kc" data-s="${s.id}"><b>${esc(s.prop)}</b><small>${esc(s.area)} · ${esc(s.cat)}${s.units?` · ${s.units} units`:''}</small><small>${esc(nameOf(s.owner))} · ${s.id}</small><span class="km">${miss?`<span class="r">${miss} doc${miss>1?'s':''} missing</span>`:''}${s.insp&&st==='Inspection scheduled'?`<span class="w">${esc(s.insp)}</span>`:''}${s.ins?`<span>${esc(s.ins.split(' ')[0])}</span>`:'<span class="w">Unassigned</span>'}<span>${age?age+' d':'today'}</span></span></button>`}).join('')||'<p class="fhint" style="text-align:center">Empty</p>'}</section>`}).join('')}</div>`;
  el.addEventListener('click',e=>{const c=e.target.closest('[data-s]');if(c)openSub(c.dataset.s)})};
function openSub(id){const s=subs().find(x=>x.id===id),edit=can('onb','e'),pub=A.role==='super'||A.role==='ops',i=STAGES.indexOf(s.stage);
  const save=(patch,msg)=>{A.onb[id]={...(A.onb[id]||{}),stage:s.stage,docs:s.docs,chk:s.chk,ins:s.ins,insp:s.insp,...patch};saveA();log(msg,id);counts();VIEWS.onb();openSub(id)};
  const p=openD(`${esc(s.prop)}`,`<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip2 b">${s.stage}</span><span class="chip2 n">${s.id}</span></div>
   <div class="bx"><h3>${ic('user',17,2)}Owner & property</h3><div class="kv3"><div><span>Owner</span><b>${esc(nameOf(s.owner))}</b></div><div><span>Phone</span><b>${phoneOf(s.owner)}</b></div><div><span>Property</span><b>${esc(s.cat)} in ${esc(s.area)}</b></div><div><span>Submitted</span><b>${dy(new Date(s.at))}</b></div>${s.units?`<div><span>Inventory</span><b>${s.units} identical units (unit-level calendar)</b></div>`:''}</div></div>
   <div class="bx"><h3>${ic('doc',17,2)}Documents</h3><div class="ckl">${DOCS.map((d,k)=>`<div><span>${d}<br><span class="chip2 ${DOCST[s.docs[k]][0]}" style="margin-top:4px">${DOCST[s.docs[k]][1]}</span></span>${edit&&s.docs[k]!=='ok'&&s.docs[k]!=='na'?`<span class="seg"><button type="button" class="p" data-dv="${k}">Verify</button><button type="button" class="f" data-dr="${k}">Request</button></span>`:''}</div>`).join('')}</div></div>
   <div class="bx"><h3>${ic('cal',17,2)}Inspection</h3><div class="kv3" style="margin-bottom:10px"><div><span>Inspector</span><b>${s.ins?esc(s.ins):'Not assigned'}</b></div><div><span>Visit</span><b>${s.insp?esc(s.insp):'Not scheduled'}</b></div></div>
    <div class="ckl">${CHECK.map((c,k)=>`<div><span>${c}</span>${edit&&i>=2?`<span class="seg"><button type="button" class="p" data-ck="${k}:1" aria-pressed="${s.chk[k]===1}">Pass</button><button type="button" class="f" data-ck="${k}:0" aria-pressed="${s.chk[k]===0}">Fail</button></span>`:`<span class="chip2 ${s.chk[k]===1?'g':s.chk[k]===0?'r':'n'}">${s.chk[k]===1?'Pass':s.chk[k]===0?'Fail':'—'}</span>`}</div>`).join('')}</div>
    ${s.note?`<div class="req2" style="margin-top:10px"><small>Changes requested</small>${esc(s.note)}</div>`:''}</div>`,
   edit?`${i<2?`<button type="button" class="btn ghost" data-as>${ic('user',16,2.2)}${s.ins?'Reschedule':'Assign inspector'}</button>`:''}${i>=2&&i<5?`<button type="button" class="btn ghost" data-ch>Request changes</button>`:''}${i<5?`<button type="button" class="btn" data-nx>${i===0?'Start review':i===1?'Docs complete':i===2?'Mark inspected':i===3||i===4?(pub?'Approve & publish':'Recommend pass'):''}</button>`:`<a class="btn" href="${s.link?`listing.html?s=${s.link}`:'#props'}">View listing</a>`}`:'');
  if(!edit)return;
  $$('[data-dv]',p).forEach(b=>b.addEventListener('click',()=>{const d=[...s.docs];d[+b.dataset.dv]='ok';save({docs:d},`Verified "${DOCS[+b.dataset.dv]}" for ${s.prop}`)}));
  $$('[data-dr]',p).forEach(b=>b.addEventListener('click',()=>{const d=[...s.docs];d[+b.dataset.dr]='miss';save({docs:d,stage:i<1?'Documents pending':s.stage},`Requested "${DOCS[+b.dataset.dr]}" from ${s.owner}`);toast('Owner asked for the document by WhatsApp and email.')}));
  $$('[data-ck]',p).forEach(b=>b.addEventListener('click',()=>{const [k,v]=b.dataset.ck.split(':').map(Number),c=[...s.chk];c[k]=v;A.onb[id]={...(A.onb[id]||{}),stage:s.stage,docs:s.docs,chk:c,ins:s.ins,insp:s.insp};saveA();openSub(id)}));
  $('[data-as]',p)?.addEventListener('click',()=>dlg('Schedule inspection',`<label class="fl"><span class="lb">Verification executive</span><span class="inp"><select id="ie"><option>Prakash (Verification)</option><option>Lavanya (Verification)</option><option>Joseph (Verification)</option></select></span></label><label class="fl"><span class="lb">Visit date</span><span class="inp"><input type="date" id="idt" min="${iso(D(1))}" value="${iso(D(2))}"></span></label><label class="fl"><span class="lb">Time</span><span class="inp"><select id="itm"><option>10 AM</option><option>11 AM</option><option>3 PM</option><option>5 PM</option></select></span></label>`,()=>{
    const d=$('#idt').value;if(!d||d<iso(D(1)))return 'Pick a date from tomorrow.';save({ins:$('#ie').value,insp:`${wd(new Date(d+'T00:00'))}, ${$('#itm').value}`,stage:'Inspection scheduled'},`Scheduled inspection of ${s.prop} with ${$('#ie').value}`);toast('Inspection scheduled. Owner and inspector notified.')},'Schedule'));
  $('[data-ch]',p)?.addEventListener('click',()=>reasonDlg('Request changes','Tell the owner exactly what to fix. They get the checklist with your note.',r=>save({stage:'Changes required',note:r},`Requested changes for ${s.prop}: ${r}`),'Send to owner'));
  $('[data-nx]',p)?.addEventListener('click',()=>{
    if(i===1&&s.docs.some(d=>d==='miss'||d==='exp'||d==='rev'))return toast('Verify or request every document first.');
    if(i===2&&s.chk.some(c=>c===null))return toast('Mark every checklist item pass or fail first.');
    if(i>=3){if(s.docs.some(d=>d!=='ok'&&d!=='na'))return toast('All documents must be verified before approval.');const f=s.chk.filter(c=>c===0).length;
      if(f)return toast(`${f} checklist item${f>1?'s':''} failed. Request changes instead.`);
      if(!pub){save({rec:'Pass'},`Recommended pass for ${s.prop}`);return toast('Recommended. Operations will approve and publish.')}
      save({stage:'Approved'},`Approved and published ${s.prop}`);return toast(s.link?'Published. The owner dashboard now shows it as live.':'Approved and published. Owner notified.')}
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
VIEWS.bookings=()=>{const sub=location.hash.split('/')[1];let F=sub==='req'?'req':'all',Q='',lim=MAX;
  const G2={all:()=>true,req:b=>b.st==='Request',up:b=>b.st==='Confirmed',stay:b=>b.st==='In stay',done:b=>b.st==='Completed',cx:b=>['Cancelled','Declined','Expired'].includes(b.st),ex:b=>b.st==='No-show'||b.id===DISPUTED||(b.st==='Request'&&b.created+18*36e5<Date.now())};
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
   ${A.role==='mkt'?'':`<div class="bx"><h3>${ic('wallet',17,2)}Price snapshot</h3><div class="kv3"><div><span>${b.n} × ${inr(b.s.p)}</span><b>${inr(q.base)}</b></div>${q.clean?`<div><span>Cleaning</span><b>${inr(q.clean)}</b></div>`:''}${q.disc?`<div><span>${esc(b.offer)} · funded by ${esc(fundOf(b.offer))}</span><b>−${inr(q.disc)}</b></div>`:''}<div><span>GST ${q.rate}%</span><b>${inr(q.gst)}</b></div><div class="tt"><span>Guest paid</span><b>${inr(m.guest)}</b></div><div><span>Commission 15% (rule v2)</span><b>${inr(m.com)}</b></div><div><span>Owner payable</span><b>${inr(m.net)}</b></div></div></div>`}
   <div class="bx"><h3>${ic('clock',17,2)}Timeline</h3><ol class="btl">${ev.sort((a,z)=>a[0]-z[0]).map(([at,tt,s2,c])=>`<li class="${c.trim()}"><i>${ic(c.includes('x')?'x':c==='w'?'clock':'check',12,2.8)}</i><span><b>${tt}</b><small>${esc(s2)} · ${dy(new Date(at))}, ${tm(at)}</small></span></li>`).join('')}</ol></div>`,
   `${fin&&['Confirmed','In stay','Completed'].includes(b.st)?`<button type="button" class="btn ghost" data-inv>${ic('doc',16,2.2)}Invoice</button>`:''}${fin&&['Confirmed','Completed','In stay','Cancelled'].includes(b.st)&&!t.refPending?`<button type="button" class="btn ghost" data-rf>Refund</button>`:''}${ops&&['Request','Confirmed'].includes(b.st)?`<button type="button" class="btn dng" data-cx>Cancel booking</button>`:''}`);
  $('[data-inv]',p)?.addEventListener('click',()=>openInv(b.id));
  $('[data-rf]',p)?.addEventListener('click',()=>{const mx=m.guest-t.refAmt;if(mx<=0)return toast('This booking is already fully refunded.');
    dlg('Issue a refund',`<p>${b.id} · paid ${inr(m.guest)} by ${b.pm}${t.refAmt?` · already refunded ${inr(t.refAmt)}`:''}.</p><label class="fl"><span class="lb">Amount (max ${inr(mx)})</span><span class="inp rupee"><input id="ra" inputmode="numeric" value="${mx}"></span></label><textarea class="ta" id="rz" placeholder="Reason (required, part of the credit note)" maxlength="300"></textarea><p class="fhint">Shown as “Refund pending” until the gateway confirms. A credit note is created automatically.</p>`,()=>{
      const a=+$('#ra').value.replace(/\D/g,''),r=$('#rz').value.trim();if(!a||a>mx)return `Enter an amount up to ${inr(mx)}.`;if(r.length<5)return 'Add a reason.';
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
VIEWS.owners=()=>{const el=fresh(),O=OWN();
  const L=OWNERS.map(([id,n],k)=>{const P=STAYS.filter(s=>ownerOf(s.id)[0]===id),Bk=BK.filter(b=>b.o[0]===id&&live(b));
    const bank=k===0&&O.bank?O.bank:{...bankOf(id,n),st:k===5?'Failed':'Verified'};
    return {id,n,P,Bk,bank,gbv:Bk.reduce((a,b)=>a+b.m.guest,0),resp:[96,91,99,88,94,79,97,92,90][k],docs:k===0?'1 expiring':k===3?'1 expiring':'All valid',st:(A.cust['own:'+id]||{}).st||'Active'}});
  el.innerHTML=`<section class="pnl">${table(['Owner','#Properties','Documents','Payout bank','#Response rate','#Booking value','Status'],L.map(o=>({a:`data-o="${o.id}" style="cursor:pointer"`,c:[gcell(nameOf(o.n),o.id),o.P.length,`<span class="chip2 ${o.docs==='All valid'?'g':'a'}">${o.docs}</span>`,`${esc(o.bank.bank)} ••${esc(o.bank.last)}<small><span class="chip2 ${o.bank.st==='Verified'?'g':o.bank.st==='Failed'?'r':'a'}">${o.bank.st}</span></small>`,`${o.resp}%`,inr(o.gbv),`<span class="chip2 ${o.st==='Active'?'g':'r'}">${o.st}</span>`]})))}</section>`;
  el.addEventListener('click',e=>{const r=e.target.closest('[data-o]');if(!r)return;const o=L.find(x=>x.id===r.dataset.o),me=o.id==='OWN-1001';
    const p=openD(esc(nameOf(o.n)),`<div class="gcard"><span class="gi">${ini(o.n)}</span><span><b>${esc(nameOf(o.n))}</b><small>${o.id} · ${phoneOf(o.n)} · ${mailOf(o.n)}</small></span></div>
     <div class="bx"><h3>${ic('building',17,2)}Properties</h3><div class="act">${o.P.map(s=>`<div><i>${ic('home',15,2)}</i><span><b>${esc(s.n)}</b><br><small>${esc(s.a)} · ${inr(s.p)}/night</small></span><span class="chip2 ${PST[propStatus(s.id)]}">${propStatus(s.id)}</span></div>`).join('')}</div></div>
     <div class="bx"><h3>${ic('card',17,2)}Payout bank</h3><div class="kv3"><div><span>Account</span><b>${esc(o.bank.bank)} •••• ${esc(o.bank.last)}</b></div><div><span>Status</span><b>${o.bank.st}${o.bank.st==='Failed'?' · IFSC mismatch':o.bank.st==='Verifying'?' · ₹1 test deposit sent':''}</b></div><div><span>PAN</span><b>${pii()||A.role==='fin'?'ABCP•••••K · verified':'Hidden for your role'}</b></div></div></div>
     ${me?`<div class="bx"><h3>${ic('doc',17,2)}Documents</h3><div class="act">${(O.docs||[]).map(d=>`<div><i>${ic('doc',15,2)}</i><span><b>${esc(d.n)}</b><br><small style="white-space:normal">${esc(d.p)}${d.exp?' · expires '+dy(new Date(d.exp+'T00:00')):''}</small></span><span class="chip2 ${d.st==='Verified'?'g':d.st==='Expiring'?'r':'a'}">${d.st}</span></div>`).join('')}</div></div>
      <div class="bx"><h3>${ic('users',17,2)}Helpers with access</h3>${(O.team||[]).map(t=>`<p style="margin:0 0 6px;font-size:14px"><b>${esc(t.n)}</b> · ${esc(t.role)} · ${esc(t.sc)}</p>`).join('')||'<p class="fhint" style="margin:0">None</p>'}</div>`:''}`,
     `${(can('owners','e')||A.role==='fin')&&o.bank.st==='Verifying'?`<button type="button" class="btn" data-vb>${ic('check',16,2.6)}Confirm bank (₹1 credited)</button>`:''}${can('owners','e')&&A.role!=='fin'?`<button type="button" class="btn ghost" data-ro>${o.st==='Active'?'Restrict owner':'Lift restriction'}</button>`:''}`);
    $('[data-vb]',p)?.addEventListener('click',()=>{const O2=OWN();O2.bank.st='Verified';(O2.audit=O2.audit||[]).unshift({what:'Broopi verified your new payout account',at:Date.now(),by:'Broopi Finance'});put('broopi-owner',O2);log(`Verified new payout bank for ${o.n}`);counts();VIEWS.owners();toast('Bank verified. Payouts resume in the next batch.')});
    $('[data-ro]',p)?.addEventListener('click',()=>reasonDlg(o.st==='Active'?'Restrict this owner?':'Lift restriction?','A restricted owner keeps existing bookings but their listings stop taking new ones.',r2=>{A.cust['own:'+o.id]={st:o.st==='Active'?'Restricted':'Active',reason:r2};log(`${o.st==='Active'?'Restricted':'Unrestricted'} owner ${o.id}: ${r2}`);VIEWS.owners();toast('Owner updated.')},'Save','dng'))})};

/* ---------- messages ---------- */
VIEWS.messages=()=>{let F='all',cur=null;const el=fresh();
  el.innerHTML=`<div class="tb"><span class="seg" role="group">${[['all','All'],['flag','Flagged'],['sup','Support chats']].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${F===k}">${l}</button>`).join('')}</span></div><div class="obox" id="obox"><div class="otl" id="otl"></div><section class="oth" id="oth"></section></div>`;
  const list=()=>{const T=threads().filter(t=>F==='all'||(F==='flag'?t.flag:t.kind==='sup'));
    $('#otl').innerHTML=T.map(x=>`<button type="button" class="oti" data-t="${x.id}" aria-current="${cur===x.id}"><span class="gi${x.kind==='sup'?' sup':''}">${x.kind==='sup'?ic('help',20,2):ini(x.b.g)}</span><span><b>${esc(x.kind==='bk'?`${nameOf(x.b.g)} ↔ ${nameOf(x.b.o[1])}`:x.name)}</b><small>${esc(x.sub)}</small><span class="ls">${x.flag?'<span class="flag">'+ic('flag',11,2.6)+'Flagged</span> ':''}${esc((x.last?.text||'').split('\n')[0])}</span></span><span><time>${ago(x.last.t)}</time></span></button>`).join('')||'<p class="empty2">No conversations.</p>'};
  const open=id=>{const x=threads().find(t=>t.id===id);if(!x)return;cur=id;$('#obox').classList.add('open');list();const edit=can('messages','e');
    $('#oth').innerHTML=`<div class="othh"><button type="button" class="dx tbk2" aria-label="Back">${ic('back',20,2.4)}</button><div class="grow"><b>${esc(x.kind==='bk'?`${nameOf(x.b.g)} ↔ ${nameOf(x.b.o[1])}`:x.name)}</b><small>${esc(x.sub)}</small></div>${x.kind==='bk'&&edit?`<button type="button" class="btn ghost" data-fl style="min-height:38px;padding:0 12px;font-size:13px">${ic('flag',15,2.4)}${A.flags[x.id]?'Unflag':'Flag'}</button><button type="button" class="btn" data-es style="min-height:38px;padding:0 12px;font-size:13px">${A.newtk.some(t=>t.bk===x.b.id)?'View ticket':'Open ticket'}</button>`:''}</div>
     <div class="oms">${x.flag?`<div class="osys" style="background:#ffe4ea;color:#be123c">${ic('flag',12,2.6)} ${esc(x.auto||'Flagged by '+A.flags[x.id])}</div>`:''}${x.kind==='bk'?`<div class="obk">${bchip(x.b)}<span class="grow"><b data-bk="${x.b.id}" style="cursor:pointer">${x.b.id}</b> · ${esc(x.b.s.n)}</span></div>`:'<div class="osys">Automated welcome message sent at sign-up</div>'}
      ${x.msgs.map(m=>`<div class="obb ${m.side==='l'?'g':'h'}">${esc(m.text)}<time>${m.side==='l'?(x.kind==='sup'?esc(first(ME)):esc(nameOf(x.b.g))):(x.kind==='sup'?esc(m.who||'Broopi'):esc(nameOf(x.b.o[1])))} · ${tm(m.t)}</time></div>`).join('')}</div>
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
VIEWS.tickets=()=>{let F='open';const el=fresh();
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

/* ---------- transactions ---------- */
VIEWS.txns=()=>{let F='all',lim=MAX;const el=fresh();
  const draw=()=>{const T=BK.map(txn);DISPUTED=DISPUTED||'';const extra=[{id:'TXN0099142211',b:null,st:'Failed',why:'UPI timeout · no booking created',amt:8505,at:Date.now()-3*36e5,pm:'UPI'},{id:'TXN0099140873',b:null,st:'Failed',why:'Card declined by bank (insufficient funds)',amt:31200,at:Date.now()-20*36e5,pm:'Card'}];
    const L=T.filter(t=>F==='all'||(F==='ref'?['Refunded','Partially refunded','Refund pending'].includes(t.st):F==='disp'?t.st==='Disputed':t.st===F));
    const cap=T.filter(t=>['Captured','Partially refunded','Disputed'].includes(t.st)),sett=cap.filter(t=>t.b.created<Date.now()-2*864e5),unm=cap.length-sett.length;
    el.innerHTML=`<div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div class="kpi"><span class="ki">${ic('card',20,2)}</span><b>${kfmt(cap.reduce((a,t)=>a+t.b.m.guest,0))}</b><span>Captured</span><small>${cap.length} payments</small></div><div class="kpi"><span class="ki">${ic('check',20,2)}</span><b>${sett.length}</b><span>Matched to settlement</span><small>Gateway report T+2</small></div><div class="kpi${unm?' hot':''}"><span class="ki">${ic('clock',20,2)}</span><b>${unm}</b><span>Awaiting settlement</span><small>Not yet in gateway report</small></div><div class="kpi hot"><span class="ki">${ic('x',20,2)}</span><b>${T.filter(t=>t.refPending).length}</b><span>Refunds pending</span><small>Waiting for gateway webhook</small></div></div>
     <div class="tb"><div class="stabs" role="group">${[['all','All'],['Captured','Captured'],['Authorised','Authorised'],['ref','Refunds'],['disp','Disputes'],['Failed','Failed']].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${F===k}">${l}</button>`).join('')}</div><span class="grow"></span>${can('txns','e')?`<button type="button" class="btn ghost" id="rec" style="min-height:44px">${ic('doc',16,2.2)}Reconciliation CSV</button>`:''}</div>
     <section class="pnl">${F==='Failed'?table(['Transaction','When','Method','#Amount','Status','Reason'],extra.map(x=>({c:[`<span class="mono">${x.id}</span>`,ago(x.at),x.pm,inr(x.amt),'<span class="chip2 r">Failed</span>',esc(x.why)]}))):table(['Transaction','Booking','Payer','Method','#Gross','#Tax','#Commission','#Refund','Status'],L.slice(0,lim).map(t=>({a:`data-x="${t.b.id}" style="cursor:pointer"`,c:[`<span class="mono">${t.id}</span><small>${ago(t.at)}</small>`,`<span class="mono">${t.b.id}</span>`,`${esc(nameOf(t.b.g))}<small>${phoneOf(t.b.g)}</small>`,t.b.pm,inr(t.b.m.guest),inr(t.b.m.q.gst),inr(t.b.m.com),t.refAmt?inr(t.refAmt):'—',`<span class="chip2 ${TST[t.st]}">${t.st}</span>`]})),L.length>lim?`Showing ${lim} of ${L.length} · <button type="button" class="lk2" id="more">Show more</button>`:'')}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){F=b.dataset.f;lim=MAX;draw()}});
    $('#more')?.addEventListener('click',()=>{lim+=MAX;draw()});
    $('#rec')?.addEventListener('click',()=>csv(`broopi-reconciliation-${iso(today)}.csv`,[['Transaction','Booking','Gateway order','Gateway payment','Settlement ref','Method','Gross','GST','Discount','Commission','GST on commission','Gateway fee','Owner payable','Refund','Status','Matched']].concat(T.map(t=>[t.id,t.b.id,t.order,t.pay,t.settle,t.b.pm,t.b.m.guest,t.b.m.q.gst,t.b.m.disc,t.b.m.com,t.b.m.cg,t.b.m.gw,t.b.m.net,t.refAmt,t.st,t.settle&&t.b.created<Date.now()-2*864e5?'Yes':'Pending']))))};
  draw();el.addEventListener('click',e=>{const r=e.target.closest('[data-x]');if(r)openTx(r.dataset.x)})};
function openTx(bid){const b=BK.find(x=>x.id===bid),t=txn(b),m=b.m,q=m.q;
  const L=[['Customer payment captured',m.guest,'cr','Gateway'],['GST on stay collected (liability)',-q.gst,'db','Tax'],...(q.disc?[[`Discount ${b.offer} · funded by ${fundOf(b.offer)}`,-q.disc,'db',fundOf(b.offer)==='Owner'?'Owner':'Marketing']]:[]),['Owner payable (before fees)',-(m.host),'db','Owner'],['Broopi commission 15% (rule v2)',m.com,'cr','Revenue'],['GST on commission 18%',m.cg,'cr','Tax'],['TDS 194-O 0.1% withheld',m.tds,'cr','Tax'],['Gateway fee 2% + GST',-m.gw,'db','Cost']];
  if(t.refAmt)L.push([`Refund to customer${t.refPending?' (pending at gateway)':''}`,-t.refAmt,'db','Gateway']);
  const p=openD(`Transaction ${t.id}`,`<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip2 ${TST[t.st]}">${t.st}</span><span class="chip2 n">${b.pm}</span></div>
   <div class="bx"><h3>${ic('card',17,2)}References</h3><div class="kv3"><div><span>Booking</span><b data-bk="${b.id}" style="cursor:pointer;color:var(--brand)">${b.id}</b></div><div><span>Payer</span><b>${esc(nameOf(b.g))} · ${phoneOf(b.g)}</b></div><div><span>Owner</span><b>${esc(nameOf(b.o[1]))}</b></div><div><span>Gateway order</span><b class="mono">${t.order}</b></div><div><span>Gateway payment</span><b class="mono">${t.pay}</b></div><div><span>Settlement</span><b class="mono">${t.settle||'—'}</b></div></div></div>
   <div class="bx"><h3>${ic('doc',17,2)}Ledger (immutable)</h3><table class="ldg"><thead><tr><th>Entry</th><th>Account</th><th class="num">Amount</th></tr></thead><tbody>${L.map(([l,a,c,acc])=>`<tr><td>${l}</td><td>${acc}</td><td class="num ${c}">${a<0?'−':'+'}${inr(Math.abs(a))}</td></tr>`).join('')}</tbody></table><p class="fhint">Stored in paise. Corrections are new entries, never edits.</p></div>
   <div class="bx"><h3>${ic('bolt',17,2)}Webhook events</h3><ol class="btl"><li><i>${ic('check',12,2.8)}</i><span><b>order.created</b><small>${dy(new Date(b.created))}, ${tm(b.created)}</small></span></li><li><i>${ic('check',12,2.8)}</i><span><b>payment.${b.st==='Request'?'authorized':'captured'}</b><small>Signature verified · idempotency key ${t.pay.slice(-6)} · ${tm(t.at)}</small></span></li>${t.refAmt?`<li class="${t.refPending?'w':''}"><i>${ic(t.refPending?'clock':'check',12,2.8)}</i><span><b>refund.${t.refPending?'created':'processed'}</b><small>${t.refPending?'Waiting for gateway confirmation':'Confirmed by gateway'}</small></span></li>`:''}</ol></div>`,
   can('txns','e')&&['Confirmed','In stay','Completed'].includes(b.st)?`<button type="button" class="btn ghost" data-inv>${ic('doc',16,2.2)}Invoice</button><button type="button" class="btn ghost" data-dp>${t.st==='Disputed'?'Clear dispute':'Mark disputed'}</button>`:'');
  $('[data-inv]',p)?.addEventListener('click',()=>openInv(b.id));
  $('[data-dp]',p)?.addEventListener('click',()=>{DISPUTED=DISPUTED===b.id?'':b.id;log(`${DISPUTED?'Marked':'Cleared'} chargeback on ${t.id}`);VIEWS.txns();openTx(bid);toast(DISPUTED?'Marked as disputed. Owner payout for this booking is held.':'Dispute cleared.')})}

/* ---------- invoices ---------- */
function invList(){const L=BK.filter(b=>['Confirmed','In stay','Completed','Cancelled'].includes(b.st)).slice().sort((a,b)=>a.created-b.created);let n=1040,c=12;
  const out=[];L.forEach(b=>{if(b.st!=='Cancelled'||b.refund<100)out.push({no:`BRP/26-27/${String(++n).padStart(6,'0')}`,b,type:'Tax invoice',amt:b.m.guest,at:b.created+5*6e4});
    if(b.st==='Cancelled')out.push({no:`CN/26-27/${String(++c).padStart(5,'0')}`,b,type:'Credit note',amt:-Math.round(b.m.guest*(b.refund??100)/100),at:cxTime(b)});
    if(b.ref)out.push({no:`CN/26-27/${String(++c).padStart(5,'0')}`,b,type:'Credit note',amt:-b.ref,at:b.refAt,part:1})});
  return out.sort((a,b)=>b.at-a.at)}
VIEWS.invoices=()=>{let Q='',F='all',lim=MAX;const el=fresh(),I=invList();
  const draw=()=>{const L=I.filter(x=>(F==='all'||x.type===F)&&(!Q||(x.no+x.b.id+x.b.g).toLowerCase().includes(Q)));
    el.innerHTML=`<div class="ro" style="margin-bottom:14px">${ic('info',16,2.2)}<span>Issuer, GST registration and place-of-supply are set in Settings → Taxes. Re-downloading always returns the same issued document; corrections create a credit note.</span></div>
     <div class="tb"><div class="stabs">${[['all','All'],['Tax invoice','Invoices'],['Credit note','Credit notes']].map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${F===k}">${l}<b>${I.filter(x=>k==='all'||x.type===k).length}</b></button>`).join('')}</div><input class="fsrch" id="iq" type="search" placeholder="Invoice no., booking or customer" value="${esc(Q)}" aria-label="Search invoices"></div>
     <section class="pnl">${table(['Number','Type','Booking','Customer','Issued','#Amount',''],L.slice(0,lim).map(x=>({a:`data-i="${x.b.id}|${x.type}" style="cursor:pointer"`,c:[`<span class="mono" style="color:#1e1446;font-weight:700">${x.no}</span>`,`<span class="chip2 ${x.type==='Credit note'?'a':'n'}">${x.type}</span>`,`<span class="mono">${x.b.id}</span>`,esc(nameOf(x.b.g)),sd(new Date(x.at)),`<b>${x.amt<0?'−':''}${inr(Math.abs(x.amt))}</b>`,`<button type="button" class="tbtn">View</button>`]})),L.length>lim?`Showing ${lim} of ${L.length} · <button type="button" class="lk2" id="more">Show more</button>`:'')}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){F=b.dataset.f;draw()}});$('#more')?.addEventListener('click',()=>{lim+=MAX;draw()});
    $('#iq').addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();const p=e.target.selectionStart;draw();$('#iq').focus();$('#iq').setSelectionRange(p,p)})};
  draw();el.addEventListener('click',e=>{const r=e.target.closest('[data-i]');if(r){const [id,ty]=r.dataset.i.split('|');openInv(id,ty)}})};
function openInv(id,type='Tax invoice'){const x=invList().find(v=>v.b.id===id&&v.type===type)||invList().find(v=>v.b.id===id);if(!x)return toast('No invoice for this booking yet.');const b=x.b,q=b.m.q,half=Math.round(q.gst/2),cn=x.type==='Credit note';
  const p=openD(`${x.type} ${x.no}`,`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border-bottom:2px solid #1e1446;padding-bottom:12px"><div><img src="img/logo-text.svg?v=23" alt="Broopi" style="height:22px"><p class="fhint" style="margin:6px 0 0">Broopi Stays (sample legal entity) · Bengaluru, Karnataka<br>GSTIN 29AAAAA0000A1Z5 (sample)</p></div><div style="text-align:right"><b style="color:#1e1446;font-size:17px">${x.type}</b><p class="fhint" style="margin:4px 0 0">${x.no}<br>${dy(new Date(x.at))}</p></div></div>
   <div class="kv3"><div><span>Billed to</span><b>${esc(nameOf(b.g))}</b></div><div><span>Booking</span><b>${b.id}</b></div><div><span>Stay</span><b>${esc(b.s.n)} · ${sd(b.ci)} – ${sd(b.co)}</b></div><div><span>Place of supply</span><b>Karnataka (29)</b></div>${cn?`<div><span>Against invoice</span><b>BRP/26-27/…${String(hash(b.id)).slice(-3)}</b></div>`:''}</div>
   <table class="ldg"><thead><tr><th>Description</th><th>SAC</th><th class="num">Amount</th></tr></thead><tbody>${cn?`<tr><td>${x.part?`Partial refund: ${esc(b.refWhy||'')}`:`Refund for cancellation (${b.refund??100}%)`}</td><td>996311</td><td class="num">−${inr(Math.abs(x.amt))}</td></tr>`:`<tr><td>Accommodation, ${b.n} × ${inr(b.s.p)}</td><td>996311</td><td class="num">${inr(q.base)}</td></tr>${q.clean?`<tr><td>Cleaning fee</td><td>996311</td><td class="num">${inr(q.clean)}</td></tr>`:''}${q.disc?`<tr><td>Discount ${esc(b.offer)}</td><td></td><td class="num">−${inr(q.disc)}</td></tr>`:''}<tr><td>Taxable value</td><td></td><td class="num">${inr(q.taxable)}</td></tr><tr><td>CGST ${q.rate/2}%</td><td></td><td class="num">${inr(half)}</td></tr><tr><td>SGST ${q.rate/2}%</td><td></td><td class="num">${inr(q.gst-half)}</td></tr>`}<tr><td><b>Total (INR)</b></td><td></td><td class="num"><b>${x.amt<0?'−':''}${inr(Math.abs(x.amt))}</b></td></tr></tbody></table>
   <p class="fhint">Paid by ${b.pm} · ${txn(b).pay} · Payment status: ${txn(b).st}. Sample document — final issuer and GST treatment to be confirmed by Broopi finance.</p>`,
   `<button type="button" class="btn ghost" data-em>${ic('mail',16,2.2)}Email</button><button type="button" class="btn" data-pr>${ic('doc',16,2.2)}Download PDF</button>`);
  $('[data-pr]',p).addEventListener('click',()=>print());$('[data-em]',p).addEventListener('click',()=>{log(`Emailed ${x.no} to customer`);toast(`${x.type} emailed to ${mailOf(b.g)}.`)})}

/* ---------- payouts ---------- */
VIEWS.payouts=()=>{const el=fresh(),PB=batches(),fin=can('payouts','e');
  el.innerHTML=`<div class="ro" style="margin-bottom:14px">${ic('shield',16,2.2)}<span>Role separation: Finance prepares a batch, a Super Admin approves it. Payouts are released only for stays that have checked in, paid in full and not disputed.</span></div>
   <div class="tkt">${PB.map((b,k)=>`<div class="tk"><button type="button" data-b="${k}" aria-expanded="${k<2}"><span><b>${b.id} · release ${wd(b.day)}</b><small>Check-ins ${sd(b.from)} – ${sd(addDays(b.to,-1))} · ${b.lines.length} owner${b.lines.length!==1?'s':''} · ${inr(b.total)}${b.prep?` · prepared by ${b.prep}`:''}</small></span><span class="chip2 ${b.st==='Paid'?'g':b.st==='Paid with failures'?'r':b.st==='Awaiting approval'?'a':b.st==='Draft'?'n':'b'}">${b.st}</span></button>
     <div class="tkb" ${k<2?'':'hidden'}>${table(['Owner','#Stays','#Amount','Bank','Status','Reference'],b.lines.map(l=>({c:[esc(nameOf(l.o[1])),l.n,inr(l.amt),(b2=>`${b2.bank.replace(' Bank','').replace('State of India','SBI').replace('Kotak Mahindra','Kotak')} ••${b2.last}`)(bankOf(l.o[0],l.o[1])),`<span class="chip2 ${l.st==='Paid'?'g':l.st==='Failed'?'r':l.st==='Processing'?'b':'n'}">${l.st}</span>${l.why?`<small>${esc(l.why)}</small>`:''}`,l.st==='Failed'&&fin?`<button type="button" class="tbtn p" data-rt="${b.id}:${l.o[0]}">Retry</button>`:`<span class="mono">${l.ref||'—'}</span>`]})))}
      ${b.st==='Draft'&&fin?`<button type="button" class="btn ghost" data-pp="${b.id}" style="min-height:42px">Prepare batch</button>`:''}${b.st==='Awaiting approval'&&fin?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-ap="${b.id}" style="min-height:42px">${ic('check',16,2.6)}Approve & release ${inr(b.total)}</button><button type="button" class="btn ghost" data-csv="${k}" style="min-height:42px">Bank file (CSV)</button></div>`:''}</div></div>`).join('')}</div>`;
  el.addEventListener('click',e=>{const h=e.target.closest('[data-b]');if(h){const pn=h.nextElementSibling;pn.hidden=!pn.hidden;h.setAttribute('aria-expanded',!pn.hidden);return}
    const ap=e.target.closest('[data-ap]');if(ap){if(A.role!=='super')return toast('Only a Super Admin can approve. Finance prepared this batch, so a second person must release it.');A.pb[ap.dataset.ap]='Processing';log(`Approved payout batch ${ap.dataset.ap}`);counts();VIEWS.payouts();return toast('Approved. The bank file is sent; statuses update from the bank.')}
    const pp=e.target.closest('[data-pp]');if(pp){A.pb[pp.dataset.pp]='Awaiting approval';log(`Prepared payout batch ${pp.dataset.pp}`);counts();VIEWS.payouts();return toast('Batch prepared and sent for approval.')}
    const rt=e.target.closest('[data-rt]');if(rt){A.pb[rt.dataset.rt]='retried';log(`Retried failed payout ${rt.dataset.rt} after IFSC correction`);counts();VIEWS.payouts();return toast('Payout re-sent with the corrected IFSC.')}
    const cv=e.target.closest('[data-csv]');if(cv){const b=PB[+cv.dataset.csv];csv(`${b.id}-bank-file.csv`,[['Beneficiary','Account','Amount','Narration']].concat(b.lines.map(l=>[l.o[1],bankOf(l.o[0],l.o[1]).bank+' XXXX'+bankOf(l.o[0],l.o[1]).last,l.amt,`Broopi payout ${b.id}`])))}})};

/* ---------- offers ---------- */
VIEWS.offers=()=>{const el=fresh(),L=offers(),ed=can('offers','e');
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
   ['wallet','Revenue & commission','Gross value, commission, discounts and gateway cost',()=>[['Booking','Guest paid','Commission','Discount','Gateway fee','Broopi net']].concat(BK.filter(live).map(b=>[b.id,b.m.guest,b.m.com,b.m.disc,b.m.gw,b.m.rev]))],
   ['x','Cancellations','Who cancelled, why, and refunds',()=>[['Booking','Cancelled by','Reason','Refund %']].concat(BK.filter(b=>['Cancelled','Declined'].includes(b.st)).map(b=>[b.id,b.by||'Guest',b.reason||'',b.refund??100]))],
   ['users','Owner statements','Per-owner earnings and payouts',()=>[['Owner','Stays','Owner payout']].concat(OWNERS.map(([id,n])=>[n,BK.filter(b=>b.o[0]===id&&live(b)).length,BK.filter(b=>b.o[0]===id&&live(b)).reduce((a,b)=>a+b.m.net,0)]))],
   ['gift','Offer performance','Redemptions, discount cost and bookings value',()=>[['Code','Redeemed','Discount cost','Bookings value']].concat(offers().map(o=>[o.code,o.red,o.cost,o.gbv]))]].filter(r=>!mk||['Bookings','Occupancy by area','Category performance','Offer performance'].includes(r[1]));
  el.innerHTML=`<div class="g2"><section class="pnl"><div class="ph2">${ic('cal',20,2)}Occupancy by area · last 30 days</div>${barlist(ar.map(a=>[a,occ(a),occ(a)+'%']).sort((a,b)=>b[1]-a[1]))}</section>
    <section class="pnl"><div class="ph2">${ic('building',20,2)}Bookings by category</div>${barlist([...new Set(STAYS.map(s=>s.t))].map(c=>[{apartment:'Homes & flats',service:'Service apartments',villa:'Villas',holiday:'Holiday homes',farm:'Farm stays',room:'Rooms'}[c],BK.filter(b=>b.s.t===c&&live(b)).length]).sort((a,b)=>b[1]-a[1]))}</section></div>
   <h3 style="font-size:17px;color:#1e1446;margin:22px 0 12px">Download reports</h3><div class="rps">${R.map((r,k)=>`<div class="rp"><i>${ic(r[0],20,2)}</i><b>${r[1]}</b><small>${r[2]}</small><button type="button" class="btn ghost" data-r="${k}" style="min-height:38px;padding:0 13px;font-size:13.5px">${ic('doc',15,2.2)}CSV</button></div>`).join('')}</div>${mk?'<p class="fhint" style="margin-top:12px">Finance and identity reports are hidden for Marketing.</p>':''}`;
  el.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){const r=R[+b.dataset.r];csv(`broopi-${r[1].toLowerCase().replace(/[^a-z]+/g,'-')}-${iso(today)}.csv`,r[3]())}})};

/* ---------- settings ---------- */
const TPL=[['Booking confirmed','WhatsApp · SMS · Email','Hi {{name}}, your stay at {{property}} is confirmed for {{dates}}. Booking {{id}}. Check-in details arrive 24 hours before. — Broopi','ನಮಸ್ಕಾರ {{name}}, {{property}} ನಲ್ಲಿ ನಿಮ್ಮ ವಾಸ್ತವ್ಯ {{dates}} ಕ್ಕೆ ದೃಢಪಡಿಸಲಾಗಿದೆ. ಬುಕಿಂಗ್ {{id}}. — Broopi'],
 ['New booking request (owner)','WhatsApp · SMS','{{guest}} wants to book {{property}} for {{dates}}. Reply within {{hours}} hours: {{link}}','{{guest}} ಅವರು {{property}} ಅನ್ನು {{dates}} ಕ್ಕೆ ಬುಕ್ ಮಾಡಲು ಬಯಸುತ್ತಾರೆ. {{hours}} ಗಂಟೆಯೊಳಗೆ ಉತ್ತರಿಸಿ: {{link}}'],
 ['Refund processed','SMS · Email','Your refund of {{amount}} for booking {{id}} has been processed. It reaches your account in 5–7 working days.','ಬುಕಿಂಗ್ {{id}} ಗೆ {{amount}} ಮರುಪಾವತಿ ಪ್ರಕ್ರಿಯೆಗೊಂಡಿದೆ.'],
 ['Payout sent (owner)','WhatsApp · Email','Payout {{batch}} of {{amount}} sent to {{bank}}. Reference {{utr}}.','ಪಾವತಿ {{batch}} — {{amount}} ಅನ್ನು {{bank}} ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.']];
VIEWS.settings=()=>{let tab=(location.hash.split('/')[1])||'roles';const el=fresh(),sup=A.role==='super';
  const draw=()=>{el.innerHTML=`<div class="tb"><div class="stabs">${[['roles','Roles'],['comm','Commission'],['tax','Taxes'],['pol','Policies'],['tpl','Templates'],['audit','Audit log']].map(([k,l])=>`<button type="button" data-t="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div></div>
   <section class="pnl">${{
    roles:()=>`<div class="ph2">${ic('users',20,2)}Roles & permissions<span class="grow"></span><span class="fhint" style="margin:0">✓ edit · V view only · — no access</span></div><div class="tw"><table class="pmx"><thead><tr><th>Module</th>${Object.entries(ROLES).map(([k,n])=>`<th>${n.replace(' Admin','').replace('Verification Executive','Verification').replace('Customer ','')}</th>`).join('')}</tr></thead><tbody>${MODS.map(([k,,t])=>`<tr><td>${t}</td>${Object.keys(ROLES).map(r=>{const p=PERM[r][k];return `<td class="${p==='e'?'y':p?'v':'n'}">${p==='e'?ic('check',16,2.8):p?'V':'—'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div><p class="fhint">Every role is checked on the server too. Staff accounts use their own login with OTP and are listed in the audit log for every change.</p>`,
    comm:()=>`<div class="ph2">${ic('wallet',20,2)}Commission rules<span class="grow"></span>${sup?`<button type="button" class="lnk" id="ncv">${ic('plus',15,2.4)} New version</button>`:''}</div>${table(['Version','#Rate','#Fixed fee','Eligible base','From','To','Status'],A.comm.slice().reverse().map(c=>({c:[`<b>${c.v}</b>`,c.rate+'%',c.fixed?inr(c.fixed):'—',esc(c.base),sd(new Date(c.from+'T00:00')),c.to?sd(new Date(c.to+'T00:00')):'—',`<span class="chip2 ${c.st==='Active'?'g':c.st==='Scheduled'?'b':'n'}">${c.st}</span>`]})))}<p class="fhint">Each booking stores the rule version used, so past statements never change. Sample rates: Broopi to confirm the marketplace commission (the spec warns not to reuse the 8% property-management rate).</p>`,
    tax:()=>`<div class="ph2">${ic('doc',20,2)}Taxes</div><div class="srow"><div><span class="l">GST on stays up to ₹7,500 a night</span><b>5% (sample)</b></div><span></span></div><div class="srow"><div><span class="l">GST on stays above ₹7,500 a night</span><b>18% (sample)</b></div><span></span></div><div class="srow"><div><span class="l">GST on Broopi commission</span><b>18%</b></div><span></span></div><div class="srow"><div><span class="l">TDS on owner payouts (Sec. 194-O)</span><b>0.1%</b></div><span></span></div><div class="srow"><div><span class="l">Invoice issuer · place of supply</span><b>Broopi Stays · state of the property</b></div><span></span></div><p class="fhint">Finance must confirm issuer, GST registration and classification before launch. Values are versioned like commission rules.</p>`,
    pol:()=>`<div class="ph2">${ic('shield',20,2)}Cancellation policy (v1)</div><ol class="btl"><li><i>${ic('check',12,2.8)}</i><span><b>Full refund</b><small>Until 2 PM the day before check-in</small></span></li><li class="w"><i>${ic('clock',12,2.8)}</i><span><b>50% refund</b><small>From then until check-in</small></span></li><li class="x"><i>${ic('x',12,2.8)}</i><span><b>No refund</b><small>After check-in or no-show</small></span></li></ol><p class="fhint">The policy is copied into every booking at the time of booking. Owner requests auto-expire after 24 hours.</p>`,
    tpl:()=>`<div class="ph2">${ic('chat',20,2)}Notification templates</div><div class="tpl">${TPL.map((t,k)=>`<button type="button" data-tp="${k}"><span><b>${t[0]}</b><small>${t[1]} · English + ಕನ್ನಡ</small></span>${ic('right',16,2.4)}</button>`).join('')}</div>`,
    audit:()=>{const O=OWN(),L=A.audit.map(a=>({...a,src:'Admin'})).concat((O.audit||[]).map(a=>({...a,src:'Owner'}))).sort((a,b)=>b.at-a.at);return `<div class="ph2">${ic('clock',20,2)}Audit log</div>${L.length?table(['When','Who','Action','Source'],L.slice(0,60).map(a=>({c:[`${sd(new Date(a.at))}, ${tm(a.at)}`,esc(a.by),esc(a.what),a.src]}))):'<p class="empty2">No changes yet. Every admin and owner action is recorded here.</p>'}`}}[tab]()}</section>`;
    $('.stabs',el).addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;history.replaceState(null,'','#settings/'+tab);draw()}});
    $('#ncv')?.addEventListener('click',()=>dlg('New commission version',`<div class="two2"><label class="fl"><span class="lb">Rate %</span><span class="inp"><input id="cr" inputmode="decimal" maxlength="4" value="15"></span></label><label class="fl"><span class="lb">Fixed fee per booking (₹)</span><span class="inp rupee"><input id="cf" inputmode="numeric" maxlength="4" value="0"></span></label></div><label class="fl"><span class="lb">Effective from</span><span class="inp"><input type="date" id="cd" min="${iso(D(1))}" value="${iso(D(16))}"></span></label><p class="fhint">Applies only to bookings made on or after this date.</p>`,()=>{
      const r=+$('#cr').value,f=+$('#cf').value||0,d=$('#cd').value;if(!(r>=0&&r<=30))return 'Rate must be between 0 and 30%.';if(!d||d<iso(D(1)))return 'Pick a date from tomorrow.';
      const cur=A.comm.find(c=>c.st==='Active');if(cur)cur.to=iso(addDays(new Date(d+'T00:00'),-1));A.comm.filter(c=>c.st==='Scheduled').forEach(c=>c.st='Cancelled');
      A.comm.push({v:'v'+(A.comm.length+1),rate:r,fixed:f,base:'Nightly price + cleaning',from:d,to:'',by:ROLES[A.role],st:'Scheduled'});log(`Scheduled commission v${A.comm.length} at ${r}% from ${d}`);draw();toast('New version scheduled.')},'Schedule version'));
    $$('[data-tp]',el).forEach(b=>b.addEventListener('click',()=>{const t=TPL[+b.dataset.tp];dlg(esc(t[0]),`<p>${t[1]}</p><b style="font-size:13px;color:var(--muted)">English</b><div class="tprev">${esc(t[2])}</div><b style="font-size:13px;color:var(--muted)">ಕನ್ನಡ</b><div class="tprev" lang="kn">${esc(t[3])}</div><p class="fhint">Delivery status, provider message ID and retries are logged for every send.</p>`,()=>{},'Close')}))};
  draw()};

/* ---------- start ---------- */
shell();route();
}
}
