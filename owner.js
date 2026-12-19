/* Broopi owner dashboard (design preview). Sample data lives in this browser only. */
{
/* deactivated accounts, and owners whose home the Broopi team is still onboarding */
function hold(){const {$,esc,ic,inr,pic,STAYS}=B,u=B.ownerUser(),off=u.st!=='Active';let A={};try{A=JSON.parse(localStorage.getItem('broopi-admin')||'{}')||{}}catch(_){}
  const subs=(A.onbx||[]).filter(x=>x.own===u.id).map(x=>({...x,...((A.onb||{})[x.id]||{})})),mine=STAYS.filter(s=>s.own===u.id);
  const ST=[['New submission','Property registered by Broopi'],['Documents pending','Documents checked'],['Inspection scheduled','On-site inspection'],['Inspection completed','Final approval'],['Approved','Live on Broopi']];
  const step=x=>{const i=x.stage==='Changes required'?3:ST.findIndex(t=>t[0]===x.stage);return `<article class="pnl" style="margin-top:18px"><div class="ph2">${ic('building',20,2)}${esc(x.prop)}<span class="grow"></span><span class="chip2 ${x.stage==='Approved'?'g':'a'}">${x.stage==='Approved'?'Live':'In progress'}</span></div><ol class="vst">${ST.map(([k,l],j)=>{const ok=j<i||x.stage==='Approved'||j===0;return `<li class="${ok?'ok':j===i||(i===0&&j===1)?'now':''}"><i>${ok?ic('check',14,3):j+1}</i><span><b>${l}</b><small>${j===2&&x.insp?esc(x.insp):j===3&&x.stage==='Changes required'?'Broopi asked for changes: '+esc(x.note||''):''}</small></span></li>`}).join('')}</ol></article>`};
  $('#side').innerHTML=`<div class="sbr2">${B.logo('white')}<span>Owner Dashboard</span></div>`;$('#mb').remove();$('#ob').remove();$('#oT').textContent=off?'Account deactivated':`Welcome, ${u.first}`;
  B.dashMenu($('#uw'),{name:u.n,role:'Owner',items:[['index.html','search','Guest view']],onOut:()=>{B.ownerOut();location.href='login.html?role=owner'}});
  $('#ov').innerHTML=off?`<div class="lockv"><i>${ic('key',30,2)}</i><h2>This owner account is deactivated</h2><p>You can't manage bookings, prices or availability right now. Please contact the Broopi team to activate it again.</p></div>`
   :`<section class="pnl"><div class="ph2">${ic('shield',20,2)}Your owner account</div><div class="srow"><div><span class="l">Login ID</span><b>${u.id} <span class="chip2 g">Active</span></b></div><span></span></div><div class="srow"><div><span class="l">Name</span><b>${esc(u.n)}</b></div><span></span></div><p class="fhint">Broopi adds your property details, photos, amenities and rules. Bookings, calendar, prices and payouts open here when your first home goes live.${u.sample?' This sample account has no demo bookings. Log in as OWN-1001 to see the full dashboard.':''}</p></section>
    ${subs.map(step).join('')||`<section class="pnl" style="margin-top:18px"><p class="empty2">No property is being onboarded yet. The Broopi team will contact you.</p></section>`}
    ${mine.length?`<section class="pnl" style="margin-top:18px"><div class="ph2">${ic('home',20,2)}Live homes</div>${mine.map(s=>`<div class="srow"><div><span class="l">${esc(s.a)} · ${inr(s.p)} a night</span><b>${esc(s.n)}</b></div><a class="lk2" href="listing.html?s=${s.id}">View</a></div>`).join('')}</section>`:''}`}
const {$,$$,esc,inr,pic,ic,toast,addDays,today,iso,STAYS,quote}=B,i2=B.inr2;
const u=B.ownerUser(),guest=B.user(); /* owners have their own account, separate from any guest login */
if(!u){location.replace('login.html?role=owner&next='+encodeURIComponent('owner.html'+location.hash))}
else if(u.st!=='Active'||u.id!=='OWN-1001')hold();
else{

/* ---------- storage + helpers ---------- */
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(_){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const O=Object.assign({bk:{},blocks:{},price:{},hist:[],reqs:[],changes:[],read:{},notify:{},audit:[]},LS('broopi-owner',{}));
const saveO=()=>put('broopi-owner',O);
const D=n=>addDays(today,n);
const sd=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const wd=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const dy=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const tm=ts=>new Date(ts).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});
const ago=ts=>{const m=Math.round((Date.now()-ts)/6e4);return m<60?`${Math.max(1,m)} min ago`:m<1440?`${Math.round(m/60)} h ago`:sd(new Date(ts))};
const nights=(a,b)=>Math.round((b-a)/864e5);
const ini=n=>n.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
const first=n=>n.split(' ')[0];
const log=(what)=>{O.audit.unshift({what,at:Date.now(),by:`${u.first} (owner)`});O.audit=O.audit.slice(0,30);saveO()};

/* ---------- properties assigned to this owner ---------- */
const PROPS=[{id:'courtyard-2bhk-koramangala',st:'live',since:-210},{id:'palm-court-villa-whitefield',st:'live',since:-120},{id:'garden-room-jakkur',st:'review',since:-6}]
  .map(p=>{const x=STAYS.find(x=>x.id===p.id)||STAYS[0];return {...p,s:{...x,p:x.base}}});
try{const AD=JSON.parse(localStorage.getItem('broopi-admin')||'{}');if(((AD.onb||{})['ONB-2612-031']||{}).stage==='Approved')PROPS[2].st='live'}catch(_){}
const LIVE=PROPS.filter(p=>p.st==='live');
const P=id=>PROPS.find(p=>p.id===id);
const C=LIVE[0].id,V=LIVE[1].id;
const basePrice=id=>({wd:P(id).s.p,we:P(id).s.we||Math.round(P(id).s.p*1.15/100)*100});
const price=id=>O.price[id]||basePrice(id);
const special=(id,d)=>O.reqs.find(r=>r.p===id&&r.status==='Approved'&&d>=new Date(r.from+'T00:00')&&d<=new Date(r.to+'T00:00'));
const priceOn=(id,d)=>{const sp=special(id,d);if(sp)return sp.price;const w=d.getDay();return w===5||w===6?price(id).we:price(id).wd};

/* money: same shared rules as checkout and admin (quote, ownLines in site.js) */
function money(s,n,offer,rule){const q=quote(s,n,offer?B.OFFERS.find(o=>o.code===offer):null,rule);return {q,guest:q.total,host:q.list,net:q.own.net}}
const kOf=b=>b.status==='Cancelled'?1-(b.refund??100)/100:1;

/* ---------- bookings ---------- */
const G=['Rohan Mehta','Priya Nair','Aditya Kulkarni','Sneha Reddy','Vikram Shetty','Fatima Khan','Karan Joshi','Divya Menon','Arjun Rao','Neha Gowda','Imran Sheikh','Lakshmi Iyer'];
const SB=[
 ['BRP-2612-8143',V,0,9,11,4,2,'Request',6,{msg:"Family get-together for my parents' anniversary. We are 6 including 2 kids. Can we use the pool till 9 PM?",purpose:'Family celebration'}],
 ['BRP-2612-8177',V,1,23,26,6,0,'Request',20,{msg:'Small team offsite for our design studio. We need good Wi-Fi and a quiet space for meetings during the day.',purpose:'Work trip'}],
 ['BRP-2612-7954',C,2,2,5,2,0,'Confirmed',90,{msg:'Arriving by the late-evening flight, around 9 PM.',purpose:'Work trip'}],
 ['BRP-2612-7311',C,5,-1,1,2,1,'Confirmed',200,{purpose:'Family visit'}],
 ['BRP-2612-8020',C,3,12,14,2,0,'Confirmed',30],
 ['BRP-2612-8091',C,10,19,22,3,0,'Confirmed',12],
 ['BRP-2612-8102',C,11,27,29,2,0,'Confirmed',10],
 ['BRP-2612-7720',V,4,31,33,8,2,'Confirmed',150,{purpose:'Birthday weekend'}],
 ['BRP-2612-7402',V,6,5,7,4,0,'Cancelled',300,{by:'Guest',reason:'Change of plans',refund:50}],
 ['BRP-2611-6610',C,7,-9,-6,2,0,'Confirmed',600,{rating:5}],
 ['BRP-2611-6455',V,8,-16,-14,6,2,'Confirmed',700,{rating:4}],
 ['BRP-2611-6120',C,9,-25,-22,2,0,'Confirmed',900,{rating:5}],
 ['BRP-2611-5830',V,1,-40,-37,5,0,'Confirmed',1200,{rating:5}],
 ['BRP-2610-5502',C,4,-55,-52,1,0,'Confirmed',1500]];
for(let k=0;k<16;k++){const n=2+k%3,ci=-62-k*9;SB.push([`BRP-26${String(10-Math.floor(k/6)).padStart(2,'0')}-${4900-k*137}`,k%2?V:C,(k+3)%12,ci,ci+n,2+k%3,k%4===1?1:0,'Confirmed',(-ci+20)*24,k%3?{rating:k%5?5:4}:{}])}

function bookings(){const RF=(LS('broopi-admin',{})||{}).rf||{};
  const out=SB.map(([id,p,g,ci,co,ad,ch,st,h,x={}])=>({id,p,g:G[g],ci:D(ci),co:D(co),ad,ch,base:st,created:Date.now()-h*36e5,...x}));
  B.trips().forEach(t=>{const pr=P(t.s);if(!pr||pr.st!=='live'||t.status==='Payment pending')return;
    const dec=String(t.reason||'').startsWith('Declined');
    out.push({id:t.id,p:t.s,g:guest?`${guest.first} ${guest.last||''}`.trim():'Guest',ci:new Date(t.ci+'T00:00'),co:new Date(t.co+'T00:00'),ad:t.ad,ch:t.ch||0,
      base:t.status==='Waiting for host'?'Request':t.status==='Cancelled'?(dec?'Declined':'Cancelled'):'Confirmed',created:new Date(t.at||Date.now()).getTime(),own:1,np:t.np,offer:t.offer,rule:t.rule,msg:t.msg||'',
      refund:t.refundPct,by:t.status==='Cancelled'?(dec?'You':'Guest'):'',reason:dec?t.reason.replace(/^Declined by host:\s*/,''):t.reason,cancelAt:t.cancelAt})});
  return out.map(b=>{const d=O.bk[b.id];if(d&&!b.own)Object.assign(b,{base:d.status,reason:d.reason,by:d.by});
    const s0=P(b.p).s,s={...s0,p:b.np||s0.p0},n=nights(b.ci,b.co),m=money(s,n,b.offer,b.rule||B.payRule(b.created));let status=b.base;
    if(status==='Confirmed')status=b.co<=today?'Completed':b.ci<=today?'In stay':'Upcoming';
    const deadline=status==='Request'?b.created+24*36e5:null;
    if(status==='Request'&&deadline<Date.now())status='Expired';
    if(status==='Cancelled'){b.rf=B.refundOf({id:b.id,total:m.guest,pct:b.refund,by:b.by,at:B.cxAt(b),reason:b.reason,sample:!b.own&&!b.cancelAt},RF);b.refund=b.rf.pct}
    b.orf=B.otherRefunds(b.id,RF).filter(x=>x.eff);
    return {...b,s,n,m,status,deadline}}).sort((a,b)=>b.created-a.created)}
const ST={Request:['a','Needs reply'],Upcoming:['b','Upcoming'],'In stay':['g','In stay'],Completed:['n','Completed'],Cancelled:['r','Cancelled'],Declined:['r','Declined'],Expired:['n','Expired']};
const chip=b=>`<span class="chip2 ${ST[b.status][0]}">${ST[b.status][1]}</span>`;
const active=b=>['Request','Upcoming','In stay'].includes(b.status);
const left=b=>{const h=(b.deadline-Date.now())/36e5;return h<1?`${Math.max(1,Math.round(h*60))} min left`:`${Math.floor(h)} h left`};
const payState=b=>b.status==='Request'?'Payment authorised, captured on confirmation':b.status==='Cancelled'?B.rfText(b.rf):b.status==='Declined'||b.status==='Expired'?'Authorisation released, guest not charged':'Paid in full by guest';

/* ---------- calendar state ---------- */
if(!O.seeded){O.blocks={[C]:{[iso(D(8))]:'maint',[iso(D(9))]:'maint'},[V]:{[iso(D(15))]:'owner',[iso(D(16))]:'owner'}};O.seeded=1;saveO()}
function dayInfo(id,d,BK){const k=iso(d);
  const b=BK.find(b=>b.p===id&&['Request','Upcoming','In stay','Completed'].includes(b.status)&&d>=b.ci&&d<b.co);
  if(b)return {t:b.status==='Request'?'req':'book',b};
  const o=(O.blocks[id]||{})[k];if(o)return {t:o};
  if(B.BLOCKED.has(d.getTime())&&d>=today)return {t:'ext'};
  return {t:''}}
const TL={book:'Booked',req:'Request pending',owner:'Blocked by you',maint:'Maintenance',ext:'Booked on your other site (calendar sync)','':'Open'};

/* ---------- messages (shared store with the guest Messages page) ---------- */
const MS=()=>LS('broopi-msgs',{});
/* ready-made texts for the owner. They only fill the message box: nothing reaches the guest until the owner presses Send */
const tplOf=b=>{const n=first(b.g),s=P(b.p).s;
  return b.status==='Upcoming'?['Welcome message',`Hi ${n}, thanks for booking ${s.n}! 😊\nCheck-in is from 2 PM. The exact address and ${s.self?'self check-in steps':'caretaker contact'} unlock 24 hours before you arrive.\nLet me know your arrival time or if you need anything.`]
   :b.status==='Request'?['Request received',`Hi ${n}, thanks for your request for ${s.n}! I'm checking the dates and will confirm soon.`]
   :b.status==='In stay'?['Hope all is well',`Hi ${n}, I hope you have settled in well. Message me here if you need anything.`]
   :b.status==='Completed'?['Thank you',`Hi ${n}, thanks for staying with us! We'd be glad if you left a review on Broopi.`]:null};
const noReply=x=>x.b&&active(x.b)&&tplOf(x.b)&&!x.msgs.some(m=>m.from==='h');
const tplCard=x=>noReply(x)?`<div class="otp"><i>${ic('chat',19,2)}</i><span><b>${esc(first(x.name))} is waiting to hear from you</b><small>Reply within an hour if you can, 24 hours at most. Nothing is sent until you press Send.</small></span><button type="button" class="btn ghost" data-tpl>Use template</button></div>`:'';
const fillT=(el,b)=>{const c=$('.otp',el.closest('.oth,.obm'));if(c)c.hidden=true;el.value=tplOf(b)[1];growT(el);el.focus();el.setSelectionRange(el.value.length,el.value.length);el.scrollTop=0};
const growT=el=>{el.style.height='auto';el.style.height=Math.min(140,el.scrollHeight+3)+'px'};
function threads(BK){const st=MS(),out=[];
  out.push({id:'osupport',sup:1,name:'Broopi Owner Success',sub:'Ravi · replies within 1 hour',seed:[{from:'g',who:'Ravi',t:Date.now()-5*864e5,text:`Hi ${u.first}, I'm Ravi, your owner success manager at Broopi. Message me here about payouts, verification, pricing approvals or any guest issue.`}]});
  BK.filter(b=>b.status!=='Expired'&&(active(b)||b.co>=D(-10))).forEach(b=>{
    const key=b.own?b.id:'o:'+b.id,seed=[{sys:1,t:b.created,text:b.status==='Request'?`Booking request · ${sd(b.ci)} – ${sd(b.co)}`:`Booking ${b.id} · ${sd(b.ci)} – ${sd(b.co)}`}];
    if(b.own&&b.msg)seed.push({from:'g',t:b.created+1,text:B.maskC(b.msg)});
    if(!b.own){if(b.msg)seed.push({from:'g',t:b.created+6e4,text:b.msg});
      if(b.status==='Upcoming'&&b.id==='BRP-2612-7954')seed.push({from:'h',t:b.created+30*6e4,text:`Hi ${first(b.g)}, you're all set! Late check-in is fine, the smart lock code comes 24 hours before.`},{from:'g',t:Date.now()-50*6e4,text:'Thank you! Is there a place nearby to grab dinner that late?'});
      if(b.status==='In stay')seed.push({from:'g',t:Date.now()-25*6e4,text:"Hi, the geyser in the second bathroom isn't heating. Could someone take a look?"})}
    const stored=(st[key]||[]).map(m=>({...m,from:m.from==='me'?'g':m.from==='them'?'h':m.from}));
    const msgs=seed.concat(stored).sort((a,b)=>a.t-b.t);
    out.push({id:key,b,name:b.g,sub:`${P(b.p).s.n} · ${sd(b.ci)} – ${sd(b.co)}`,msgs})});
  out[0].msgs=out[0].seed.concat((st.osupport||[]).map(m=>({...m,from:m.from==='me'?'h':'g'}))).sort((a,b)=>a.t-b.t);
  out.forEach(x=>x.last=x.msgs[x.msgs.length-1]);
  return out.sort((a,b)=>b.last.t-a.last.t)}
const unr=x=>x.last&&!x.last.sys&&x.last.from==='g'&&x.last.t>(O.read[x.id]||0);

/* ---------- tickets, docs, team, bank seeds ---------- */
if(!O.tickets){O.tickets=[
  {id:'TKT-25102',cat:'Guest complaint',sub:'Balcony door glass cracked after a stay',pri:'High',st:'In progress',at:Date.now()-3*864e5,bk:'BRP-2611-6610',p:C,
   log:[{by:'You',t:Date.now()-3*864e5,text:'Found the balcony door glass cracked after check-out. Photos attached.'},{by:'Ravi · Broopi',t:Date.now()-3*864e5+2*36e5,text:'Thanks. We have asked the guest for their side and booked a glass repair quote. We will update you within 48 hours.'}]},
  {id:'TKT-24817',cat:'Payment / payout',sub:'Payout for 2 Nov stay showed processing',pri:'Medium',st:'Resolved',at:Date.now()-26*864e5,bk:'BRP-2611-5830',p:V,
   log:[{by:'You',t:Date.now()-26*864e5,text:'Payout still shows processing after 3 days.'},{by:'Ravi · Broopi',t:Date.now()-25*864e5,text:'The bank returned the first attempt. It was re-sent and credited today, UTR HDFCN52026110482.'}]}];saveO()}
if(!O.docs){O.docs=[{n:'Owner ID (Aadhaar via DigiLocker)',p:'All properties',st:'Verified'},{n:'Sale deed',p:'Courtyard 2BHK',st:'Verified'},{n:'Rental agreement & owner NOC',p:'Palm Court pool villa',st:'Verified'},{n:'Trade licence (BBMP)',p:'Palm Court pool villa',st:'Expiring',exp:iso(D(23))},{n:'Fire safety certificate',p:'Palm Court pool villa',st:'Verified',exp:iso(D(310))},{n:'Electricity bill (address proof)',p:'Garden room, Jakkur',st:'In review'}];saveO()}
if(!O.team){O.team=[{n:'Manjunath',ph:'98450 •• •• 12',role:'Caretaker',sc:'Check-ins and messages for Palm Court villa'}];saveO()}
if(!O.bank){O.bank={bank:'HDFC Bank',last:'4821',holder:`${u.first} ${u.last||''}`.trim(),ifsc:'HDFC0001234',st:'Verified'};saveO()}

/* ---------- shell (layout follows the client's design PDF, page 26) ---------- */
const NAV=[['home','home','Dashboard'],['listings','building','My Properties'],['bookings','calchk','Bookings'],['pricing','rupee','Pricing'],['calendar','cal','Availability'],['messages','chat','Messages'],['support','ticket','Support Tickets'],['earnings','wallet','Earnings & Payouts'],['reports','bars','Reports'],['settings','gear','Profile & Settings']];
function shell(){const name=`${u.first} ${u.last||''}`.trim();
  $('#side').innerHTML=`<div class="sbr2">${B.logo('white')}<span>Owner Dashboard</span></div>
   <nav class="onav">${NAV.map(([k,i,t])=>`<a href="#${k}" data-k="${k}">${ic(i,20,1.9)}<span>${t}</span><span class="nb" id="nb-${k}" hidden></span></a>`).join('')}</nav>
   <div class="shelp2"><i>${ic('help',22,1.9)}</i><b>Need Help?</b><p>Raise a ticket or chat with Broopi Support.</p><button type="button" id="sRt">Raise a Ticket</button></div>`;
  $('#mb').innerHTML=ic('menu',22,2);
  B.dashMenu($('#uw'),{name,role:'Owner',items:[['index.html','search','Guest view'],['#settings','gear','Profile & Settings'],['#messages','chat','Chat with Broopi Support','osupport']],onOut:()=>{B.ownerOut();location.href='login.html?role=owner'}});
  $('#uw').addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){goThread=a.dataset.go;if(location.hash==='#messages')route()}});
  B.dashPop($('#ob'),$('#bpop'),()=>{const L=alerts();return `<div class="bph"><b>Alerts</b><small>${L.length?`${L.length} need${L.length>1?'':'s'} you`:'All clear'}</small></div>${alertHTML(L)}`});
  $('#sRt').addEventListener('click',()=>{side(false);newTicket()});
  $('#mb').addEventListener('click',()=>side(true));$('#scrim').addEventListener('click',()=>side(false));
  $('#side').addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){if(a.dataset.go)goThread=a.dataset.go;side(false)}});
  addEventListener('hashchange',route);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#drw').hidden)closeB()});
  B.sideDrag()}
const side=o=>{$('#side').classList.toggle('open',o);$('#scrim').classList.toggle('open',o)};
let BK=[],TH=[],goThread=null,lastTh=null;
function counts(){BK=bookings();TH=threads(BK);
  const rq=BK.filter(b=>b.status==='Request').length,um=TH.filter(unr).length,tk=O.tickets.filter(t=>t.st!=='Resolved'&&t.st!=='Closed').length;
  [['bookings',rq],['messages',um],['support',tk]].forEach(([k,n])=>{const e=$('#nb-'+k);e.textContent=n;e.hidden=!n});
  const al=alerts().length;$('#ob').innerHTML=ic('bell',21,1.9)+(al?`<i>${al}</i>`:'')}

function route(){const k=(location.hash.slice(1)||'home').split('/')[0],r=VIEWS[k]?k:'home',t=NAV.find(n=>n[0]===r)[2];
  $$('.onav a').forEach(a=>{if(a.dataset.k===r)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(r==='home'){$('#oT').innerHTML=`Welcome, ${esc(u.first)} <span class="rtag">Owner</span>`;$('#oS').textContent='Manage your properties, bookings and guests on Broopi.';$('#oS').hidden=false}
  else{$('#oT').textContent=t;$('#oS').hidden=true}
  document.title=`${t} · Broopi owner`;
  counts();$('#ov').innerHTML='';VIEWS[r]();scrollTo(0,0)}

/* ---------- alerts ---------- */
function alerts(){const A=[];
  BK.filter(b=>b.status==='Request').sort((a,b)=>a.deadline-b.deadline).forEach(b=>{const h=(b.deadline-Date.now())/36e5;A.push({c:h<6?'r':'u',i:'timer',t:`<b>${esc(first(b.g))}</b> wants to book ${esc(P(b.p).s.n)}`,s:`Reply · ${left(b)}`,go:`bk:${b.id}`})});
  BK.filter(b=>b.status==='Upcoming'&&b.ci<=D(3)).forEach(b=>A.push({i:'key',t:`<b>${esc(first(b.g))}</b> checks in ${b.ci.getTime()===D(1).getTime()?'tomorrow':wd(b.ci)} at 2 PM`,s:esc(P(b.p).s.n.split(' ').slice(0,2).join(' ')),go:`bk:${b.id}`}));
  BK.filter(b=>b.status==='In stay').forEach(b=>A.push({i:'home',t:`<b>${esc(first(b.g))}</b> is staying now, checks out ${b.co.getTime()===D(1).getTime()?'tomorrow':wd(b.co)}`,s:'In stay',go:`bk:${b.id}`}));
  TH.filter(x=>x.b&&x.b.own&&x.b.status==='Upcoming'&&noReply(x)&&!unr(x)).forEach(x=>A.push({c:'u',i:'chat',t:`<b>${esc(first(x.name))}</b> booked ${esc(P(x.b.p).s.n)}. Send a welcome message`,s:'Within 24 hours',go:`bk:${x.b.id}`}));
  const um=TH.filter(unr).length;if(um)A.push({c:'u',i:'chat',t:`<b>${um} unread guest message${um>1?'s':''}</b>`,s:'Reply fast',go:'#messages'});
  const nx=payouts().filter(p=>p.st==='Pending').pop();if(nx)A.push({i:'wallet',t:`Payout of <b>${inr(nx.amt)}</b> is due next`,s:sd(nx.date),go:'#earnings'});
  O.docs.filter(d=>d.st==='Expiring').forEach(d=>A.push({c:'r',i:'doc',t:`<b>${esc(d.n)}</b> expires in ${nights(today,new Date(d.exp+'T00:00'))} days`,s:'Contact Broopi',go:'#settings'}));
  PROPS.filter(p=>p.st==='review').forEach(p=>A.push({i:'shield',t:`${esc(p.s.n)}: on-site inspection`,s:`${wd(D(3))}, 11 AM`,go:'#listings'}));
  if(O.bank.st==='Verifying')A.push({c:'u',i:'card',t:'<b>New bank account</b> is being verified',s:'Payouts on hold',go:'#settings'});
  return A}
const alertHTML=A=>`<div class="alr">${A.map(a=>`<a href="${a.go.startsWith('#')?a.go:'#'}" data-go="${a.go}" class="${a.c||''}"><i>${ic(a.i,18,2)}</i><span>${a.t}</span><small>${a.s}</small></a>`).join('')||'<p class="empty2">All clear. Nothing needs your attention.</p>'}</div>`;
document.addEventListener('click',e=>{const a=e.target.closest('[data-go^="bk:"]');if(a){e.preventDefault();openB(a.dataset.go.slice(3))}});

/* ---------- payouts: read only. Broopi records the transfers in the admin dashboard and this page shows the same record ---------- */
function payouts(){const po=(LS('broopi-admin',{})||{}).po||{};
  return BK.filter(b=>['Upcoming','In stay','Completed'].includes(b.status)||(b.status==='Cancelled'&&b.refund<100)).map(b=>{const k=kOf(b),d=B.ownShare(b.m.q,k),p=B.payoutOf(b.id,b.ci,{own:b.own,net:d.net,hold:O.bank.st==='Verified'?'':'Bank details being verified'},po),adj=B.add2(0,...p.adj.map(a=>a.a));
    return {...p,raw:p.st,st:B.ownSt(p.st),id:p.no,b,k,d:{...d,adj,net:p.net},amt:p.net,date:p.at?new Date(p.at):p.due}}).sort((a,b)=>b.date-a.date)}
const payN=p=>p.st,short=m=>m.replace('Bank transfer ','').replace(/[()]/g,'');
/* dated history of one payout, oldest values kept. Staff names and internal notes are not part of it */
const payHist=p=>p.hist.length?`<ol class="btl">${p.hist.slice().reverse().map(h=>`<li class="${['Failed','Reversed'].includes(h.st)?'x':h.st==='On hold'?'w':''}"><i>${ic('check',12,2.8)}</i><span><b>${B.ownSt(h.st)}</b><small>${dy(new Date(h.at))}, ${tm(h.at)}${h.why?' · '+esc(h.why):''}</small>${h.ref||h.method?`<small class="chg">${[h.amt&&i2(h.amt),h.method&&esc(h.method),h.date&&dy(B.dOf(h.date)),h.ref&&esc(h.ref)].filter(Boolean).join(' · ')}</small>`:''}</span></li>`).join('')}</ol>`:'';
/* settlement statement for one booking, and the report for one month; both print to PDF */
function openDoc(title,html,file){$('#dpan').innerHTML=`<div class="dph"><h2 id="dpT">${title}</h2><button type="button" class="dx" data-x aria-label="Close">${ic('x',20,2.4)}</button></div><div class="dpb">${html}</div><div class="dpf"><button type="button" class="btn" data-pr>${ic('doc',17,2.2)}Download PDF</button></div>`;
  $('#drw').hidden=false;document.body.style.overflow='hidden';$('[data-x]',$('#dpan')).focus();$('[data-x]',$('#dpan')).addEventListener('click',closeB);$('[data-pr]',$('#dpan')).addEventListener('click',()=>B.savePDF(file))}
function openSS(id){const p=payouts().find(x=>x.b.id===id);if(!p)return toast('The statement is ready once the booking is confirmed.');const b=p.b;
  openDoc('Settlement statement',B.statementDoc({id:b.id,stay:b.s,owner:O.bank.holder,q:b.m.q,k:p.k,ci:b.ci,co:b.co,p,bank:`${O.bank.bank} •••• ${O.bank.last}`}),'Broopi-settlement-'+b.id)}
function openBatch(bt){const L=payouts().filter(p=>p.pays.some(t=>t.batch===bt)),t=L[0].pays.find(x=>x.batch===bt);openDoc('Batch settlement statement',B.batchDoc({no:bt,date:t.date,method:t.method,ref:t.ref,owner:O.bank.holder,bank:`${O.bank.bank} •••• ${O.bank.last}`,items:L.map(p=>({id:p.b.id,stay:p.b.s.n,list:p.d.list,ded:B.add2(p.amt,-p.d.adj,-p.d.list),adj:p.d.adj,amt:p.pays.find(x=>x.batch===bt).amt}))}),bt)}
function monthDoc(M,L){const t=k=>B.add2(...L.map(p=>p.d[k])),n=M.toLocaleDateString('en-IN',{month:'long',year:'numeric'}),c=(l,v,x='')=>`<tr class="${x}"><td>${l}</td><td class="num">${i2(v)}</td></tr>`;
  return `<div class="pdoc"><div class="pdh"><div><img src="${B.payCfg().co.logo||'img/logo-text.svg?v=57'}" alt="Broopi"><p>${esc(O.bank.holder)}<br>${esc(O.bank.bank)} •••• ${esc(O.bank.last)}</p></div><div class="r"><h3>Monthly payout report</h3><p>${n}<br>${L.length} booking${L.length===1?'':'s'}</p></div></div>
   <table><tbody>${c('Owner-listed price',t('list'))}${t('od')?c('Less owner-funded discounts',-t('od')):''}${t('gst')?c('Less GST deduction',-t('gst')):''}${c('Less TDS',-t('tds'))}${c('Less Broopi commission',-t('com'))}${t('adj')?c('Adjustments',t('adj')):''}${c('Net payout',t('net'),'tot')}</tbody></table>
   <table class="pcd"><thead><tr><th>Booking</th><th>Payout</th><th>Method and reference</th><th class="num">Listed price</th><th class="num">Net payout</th></tr></thead><tbody>${L.map(p=>`<tr><td>${p.b.id}<small>${esc(p.b.s.n)}</small></td><td data-l="Payout">${payN(p)}<small>${sd(p.date)}</small></td><td data-l="Method and reference">${p.method?esc(short(p.method)):'Not yet'}<small>${esc(p.ref||'')}</small></td><td class="num" data-l="Listed price">${i2(p.d.list)}</td><td class="num" data-l="Net payout">${i2(p.d.net)}</td></tr>`).join('')}</tbody></table>
   <p class="pdn">For payout transparency. It does not replace a tax invoice or a TDS certificate. The GST and TDS treatment is waiting for approval by Broopi's chartered accountant.</p></div>`}

/* ---------- views ---------- */
const VIEWS={};
const fresh=()=>{const o=$('#ov'),n=o.cloneNode(false);o.replaceWith(n);return n};
const hour=new Date().getHours();
/* dashboard home (design PDF page 26): summary cards, bookings table, quick actions, 7-day availability, booking details + guest chat */
let SEL=null,BT='all';
const BTABS=[['all','All',b=>b.status!=='Expired'],['req','Pending',b=>b.status==='Request'],['up','Confirmed',b=>b.status==='Upcoming'],['stay','In Stay',b=>b.status==='In stay'],['done','Completed',b=>b.status==='Completed'],['cx','Cancelled',b=>['Cancelled','Declined'].includes(b.status)]];
const ST2={Request:['a','Pending Confirmation'],Upcoming:['g','Confirmed'],'In stay':['b','In Stay'],Completed:['n','Completed'],Cancelled:['r','Cancelled'],Declined:['r','Declined'],Expired:['n','Expired']};
const chip2=b=>`<span class="chip2 ${ST2[b.status][0]}">${ST2[b.status][1]}</span>`;
const rel=ts=>{const d=new Date(ts);d.setHours(0,0,0,0);const n=Math.round((today-d)/864e5);return n<=0?'Today':n===1?'Yesterday':sd(new Date(ts))};
const gtxt=b=>`${b.ad} Adult${b.ad>1?'s':''}${b.ch?` · ${b.ch} Child${b.ch>1?'ren':''}`:''}`;
const okc=b=>['Upcoming','In stay'].includes(b.status);
const gPhone=b=>`+91 9${String(8000000000+parseInt(b.id.slice(-4))*13771).slice(0,4)} ${String(parseInt(b.id.slice(-4))*7).padStart(5,'0').slice(0,5)}`;
const gMail=b=>b.own&&guest&&guest.email?guest.email:`${first(b.g).toLowerCase()}.${(b.g.split(' ')[1]||'guest').toLowerCase()}@gmail.com`;
VIEWS.home=()=>{const up=BK.filter(b=>b.status==='Upcoming'||b.status==='In stay');
  const m0=new Date(today.getFullYear(),today.getMonth(),1),m1=new Date(today.getFullYear(),today.getMonth()+1,1);
  const mon=payouts().filter(p=>p.date>=m0&&p.date<m1).reduce((a,p)=>a+p.amt,0);
  if(!BK.some(b=>b.id===SEL))SEL=(BK.filter(b=>b.status==='Request').sort((a,b)=>a.deadline-b.deadline)[0]||up.slice().sort((a,b)=>a.ci-b.ci)[0]||BK[0]||{}).id;
  const K=[['building',PROPS.length,'My Properties','View Properties','#listings','k1'],['calchk',BK.filter(BTABS[0][2]).length,'Total Bookings','View Bookings','#bookings','k2'],
    ['bed',up.length,'Upcoming Stays','View Details','#bookings/up','k3'],['rupee',inr(mon),'This Month (Earnings)','View Payouts','#earnings','k4']];
  const days=[...Array(7)].map((_,i)=>D(i));
  fresh().innerHTML=`<div class="kp4">${K.map(([i,v,l,a,h,c])=>`<a class="kp ${c}" href="${h}"><span class="ki">${ic(i,22,2)}</span><b>${v}</b><span>${l}</span><em>${a}${ic('arrow',15,2.4)}</em></a>`).join('')}</div>
   <div class="odg"><div class="stack">
    <section class="pnl"><div class="ph3"><h2>Bookings</h2><div class="stabs sm" role="group" aria-label="Booking status" id="btabs"></div></div><div id="btb"></div></section>
    <div class="g2e"><section class="pnl"><h2 class="h2s">Quick Actions</h2><div class="qal">
      ${[['#pricing','rupee','Update Pricing'],['#calendar','cal','Manage Availability'],['','ticket','Raise a Support Ticket'],['#earnings','wallet','View Earnings & Payouts']].map(([h,i,t])=>h?`<a href="${h}"><i>${ic(i,18,2)}</i><span>${t}</span>${ic('right',16,2.4)}</a>`:`<button type="button" data-nt><i>${ic(i,18,2)}</i><span>${t}</span>${ic('right',16,2.4)}</button>`).join('')}</div></section>
     <section class="pnl"><h2 class="h2s">${ic('cal',19,2)}Property Availability <small>(Next 7 Days)</small></h2><div class="pav">
      ${PROPS.map(p=>{const L=days.map(d=>dayInfo(p.id,d,BK).t),free=L.filter(t=>!t).length,live=p.st==='live';
        const c=!live?['n','In verification']:free===7?['g','Available']:free===0?['r','Fully booked']:['a',`${free} of 7 nights free`];
        return `<a href="#calendar" class="pvr">${pic(p.s.img,p.s.n)}<span><b>${esc(p.s.n)}</b><small>${esc(p.s.a)}</small>${live?`<span class="d7">${L.map((t,i)=>`<i class="${t?'t-'+t:''}" title="${wd(days[i])}: ${TL[t]}"></i>`).join('')}</span>`:''}</span><span class="chip2 ${c[0]}">${c[1]}</span></a>`}).join('')}</div></section></div>
   </div><aside class="pnl obd" id="obd" aria-label="Booking details"></aside></div>`;
  const drawT=()=>{const f=BTABS.find(t=>t[0]===BT),L=BK.filter(f[2]).sort((a,b)=>BT==='req'||BT==='up'?a.ci-b.ci:0),show=L.slice(0,6);
    $('#btabs').innerHTML=BTABS.map(([k,l,fn])=>`<button type="button" data-bt="${k}" aria-pressed="${BT===k}">${l} (${BK.filter(fn).length})</button>`).join('');
    $('#btb').innerHTML=show.length?`<div class="tw"><table class="tbl rsp obt"><thead><tr><th>Booking ID</th><th>Property & Guest</th><th>Stay Dates</th><th class="num">Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>
     ${show.map(b=>`<tr data-sel="${b.id}" class="${b.id===SEL?'on':''}"><td data-l="Booking ID"><b class="mono">${b.id}</b><small>${rel(b.created)}</small></td>
      <td data-l="Property & Guest" class="nol"><span class="pg">${pic(b.s.img,b.s.n)}<span><b>${esc(b.s.n)}</b><small>${esc(b.s.a)}</small><span class="gl">${ic('user',13,2.2)}<b>${esc(b.g)}</b></span><small>${gtxt(b)}</small></span></span></td>
      <td data-l="Stay Dates"><span class="sdt">${ic('cal',14,2)}<span>${sd(b.ci)} – ${sd(b.co)}<small>(${b.n} night${b.n>1?'s':''})</small></span></span></td>
      <td data-l="Amount" class="num"><b>${inr(b.m.host)}</b></td><td data-l="Status">${chip2(b)}</td>
      <td class="nol act">${b.status==='Request'?`<button type="button" class="tbtn p" data-ok="${b.id}">${ic('check',14,2.8)}Confirm<span class="cbk">&nbsp;Booking</span></button><button type="button" class="tbtn" data-no="${b.id}">${ic('x',14,2.6)}Decline</button>`:`<button type="button" class="tbtn" data-sel2="${b.id}">View Details</button>`}</td></tr>`).join('')}</tbody></table></div>
     <p class="tfoot"><a href="#bookings${BT==='all'?'':'/'+BT}">View all ${L.length} booking${L.length>1?'s':''}${ic('arrow',14,2.4)}</a></p>`:`<p class="empty2">No ${f[1].toLowerCase()} bookings right now.</p>`};
  const pick=id=>{SEL=id;if(!$('#obd')?.offsetParent){openB(id);return}drawT();detail()};
  drawT();detail();
  const ov=$('#ov');wireReq(ov);
  ov.addEventListener('click',e=>{const t=e.target.closest('[data-bt]');if(t){BT=t.dataset.bt;drawT();return}
    if(e.target.closest('[data-ok],[data-no],a,[data-nt],form,input'))return;
    const v=e.target.closest('[data-sel2]')||e.target.closest('tr[data-sel]');if(v)pick(v.dataset.sel2||v.dataset.sel)});
  $('[data-nt]').addEventListener('click',()=>newTicket())};
function detail(){const el=$('#obd'),b=BK.find(x=>x.id===SEL);if(!el)return;
  if(!b){el.innerHTML='<p class="empty2">Select a booking to see its details.</p>';return}
  const m=b.m,q=m.q,key=b.own?b.id:'o:'+b.id,th=TH.find(t=>t.id===key),msgs=th?th.msgs.filter(x=>!x.sys).slice(-3):[];
  el.innerHTML=`<div class="obh"><h2>Booking Details</h2>${chip2(b)}</div>
   <div class="obp">${pic(b.s.img,b.s.n)}<div><b>${esc(b.s.n)}</b><small>${ic('pin',13,2)}${esc(b.s.a)}, Bengaluru</small><small>Booking ID: <span class="bid">${b.id}</span></small><a class="vpl" href="listing.html?s=${b.p}" target="_blank" rel="noopener">View Property${ic('ext',14,2.2)}</a></div></div>
   ${b.status==='Request'?`<p class="obq">${ic('clock',15,2.4)}<span>Reply within <b>${left(b)}</b>. After that the request expires and the guest is not charged.</span></p>`:''}
   <div class="obg"><div><h3>Guest Details</h3><p>${ic('user',15,2)}<span>${esc(b.g)}</span></p>${okc(b)?`<p>${ic('mail',15,2)}<span>${esc(gMail(b))}</span></p><p>${ic('phone',15,2)}<span>${gPhone(b)}</span></p>`:`<p class="mut">${ic('shield',15,2)}<span>${b.status==='Request'?'Email and phone are shared after you confirm':'Contact details are no longer shared'}</span></p>`}</div>
    <div><h3>Stay Details</h3><p>${ic('cal',15,2)}<span>${sd(b.ci)} – ${dy(b.co)}</span></p><p>${ic('users',15,2)}<span>${b.ad+b.ch} Guest${b.ad+b.ch>1?'s':''} <small>(${gtxt(b)})</small></span></p><p>${ic('moon',15,2)}<span>${b.n} Night${b.n>1?'s':''}</span></p></div></div>
   <div class="obs"><h3>Booking Summary</h3>${B.lineHTML(B.ownLines(q,kOf(b),{adj:(payouts().find(x=>x.b.id===b.id)||{adj:[]}).adj}),'b','tt')}<p class="fhint">Sample figures. GST and TDS treatment is waiting for approval by Broopi's CA.</p></div>
   ${b.status==='Request'?`<div class="oba"><button type="button" class="btn" data-ok="${b.id}">${ic('check',16,2.6)}Confirm Booking</button><button type="button" class="btn ghost" data-no="${b.id}">${ic('x',16,2.4)}Decline</button></div>`:''}
   <div class="obm"><h3>${ic('chat',17,2)}Message with Guest</h3>
    ${th?`<div class="obms" id="obms">${msgs.length?msgs.map(x=>`<div class="obb2 ${x.from==='g'?'g':'h'}">${x.from==='g'?`<span class="gi">${ini(b.g)}</span>`:''}<p>${esc(x.text)}<time>${tm(x.t)}${x.from==='h'?' · You':''}</time></p></div>`).join(''):`<p class="empty2">No messages yet.</p>`}</div>${tplCard(th)}
    <form class="obf" id="obf"><label class="att" title="Attach a photo or PDF (up to 5 MB)">${ic('clip',18,2)}<input type="file" id="obfile" accept="image/jpeg,image/png,image/webp,application/pdf" aria-label="Attach a photo or PDF"></label><textarea id="obt" rows="1" placeholder="Type a message..." aria-label="Message ${esc(first(b.g))}" maxlength="1000"></textarea><button type="submit" class="sndb" aria-label="Send">${ic('send',17,2.2)}</button></form>
    <a class="oball" href="#messages" data-th="${key}">Open full chat${ic('arrow',14,2.4)}</a>`:`<p class="empty2">Chat closes 10 days after check-out. Raise a ticket if you need help with this stay.</p>`}</div>`;
  const ms=$('#obms');if(ms)ms.scrollTop=ms.scrollHeight;
  $('[data-th]',el)?.addEventListener('click',e=>{goThread=e.currentTarget.dataset.th});
  const post=(raw,note)=>{let text=raw.trim();if(!text)return;text=text.replace(/(\+?\d[\d\s-]{8,}\d)/g,'••••••••••').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'••••@••••');
    const st=MS();(st[key]=st[key]||[]).push({from:'them',t:Date.now(),text});put('broopi-msgs',st);O.read[key]=Date.now();saveO();
    if(note)toast(note);else if(text!==raw.trim())toast('Contact details are hidden. Keep chats and payments on Broopi.');
    TH=threads(BK);detail();$('#obt')?.focus();
    if(!b.own)setTimeout(()=>{const s2=MS();(s2[key]=s2[key]||[]).push({from:'me',t:Date.now(),text:'Thank you! 🙏'});put('broopi-msgs',s2);TH=threads(BK);if(SEL===b.id&&$('#obd'))detail();counts()},1500)};
  $('#obf')?.addEventListener('submit',e=>{e.preventDefault();post($('#obt').value)});
  $('#obt')?.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();post($('#obt').value)}});$('#obt')?.addEventListener('input',e=>growT(e.target));
  $('.obm [data-tpl]',el)?.addEventListener('click',()=>fillT($('#obt'),b));
  $('#obfile')?.addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
    if(!/^(image\/(jpeg|png|webp)|application\/pdf)$/.test(f.type)){toast('Send a JPG, PNG, WebP photo or a PDF.');return}
    if(f.size>5*1024*1024){toast('That file is over 5 MB. Try a smaller one.');return}
    post(`📎 ${f.name} (${f.size>1048576?(f.size/1048576).toFixed(1)+' MB':Math.max(1,Math.round(f.size/1024))+' KB'})`,'Attached. In the live app files are virus-scanned and stored privately.')})}

function table(L,short){if(!L.length)return '<p class="empty2">No bookings match.</p>';
  return `<table class="tbl rsp"><thead><tr><th>Guest</th>${short?'':'<th>Booking</th>'}<th>Property</th><th>Dates</th>${short?'':'<th>Guests</th>'}<th class="num">You earn</th><th>Status</th><th></th></tr></thead><tbody>
   ${L.map(b=>`<tr data-go="bk:${b.id}"><td class="nol"><span class="gc"><span class="gi">${ini(b.g)}</span><span><b>${esc(b.g)}</b>${short?`<small>${b.id}</small>`:''}</span></span></td>${short?'':`<td data-l="Booking"><span class="mono">${b.id}</span></td>`}
    <td data-l="Property">${esc(b.s.n)}</td><td data-l="Dates">${sd(b.ci)} – ${sd(b.co)}<small>${b.n} night${b.n>1?'s':''}</small></td>${short?'':`<td data-l="Guests">${b.ad+b.ch}</td>`}
    <td data-l="You earn" class="num"><b>${['Cancelled','Declined','Expired'].includes(b.status)?(b.status==='Cancelled'&&b.refund<100?inr(B.ownShare(b.m.q,kOf(b)).net):'—'):inr(b.m.net)}</b></td><td data-l="Status">${chip(b)}</td>
    <td class="nol">${b.status==='Request'?`<button type="button" class="tbtn p" data-ok="${b.id}">Confirm</button>`:`<button type="button" class="tbtn" data-go="bk:${b.id}">View</button>`}</td></tr>`).join('')}</tbody></table>`}

function wireReq(root){root.addEventListener('click',e=>{const ok=e.target.closest('[data-ok]'),no=e.target.closest('[data-no]');
  if(ok){e.stopPropagation();confirmB(ok.dataset.ok)}else if(no){e.stopPropagation();declineB(no.dataset.no)}})}

/* bookings list */
VIEWS.bookings=()=>{const sub=location.hash.split('/')[1];let F=['req','up','stay','done','cx'].includes(sub)?sub:'all',PF='',Q='';
  const groups={all:b=>b.status!=='Expired',req:b=>b.status==='Request',up:b=>b.status==='Upcoming',stay:b=>b.status==='In stay',done:b=>b.status==='Completed',cx:b=>['Cancelled','Declined','Expired'].includes(b.status)};
  const labels=[['all','All'],['req','Requests'],['up','Upcoming'],['stay','In stay'],['done','Completed'],['cx','Cancelled']];
  fresh().innerHTML=`<div class="tb"><div class="stabs" role="group" aria-label="Status">${labels.map(([k,l])=>`<button type="button" data-f="${k}" aria-pressed="${F===k}">${l}<b>${BK.filter(groups[k]).length}</b></button>`).join('')}</div></div>
   <div class="tb"><input class="fsrch" id="bq" type="search" placeholder="Search guest or booking ID" aria-label="Search bookings"><select class="fsel" id="pf" aria-label="Property"><option value="">All properties</option>${LIVE.map(p=>`<option value="${p.id}">${esc(p.s.n)}</option>`).join('')}</select></div>
   <section class="pnl"><div class="tw" id="btbl"></div></section><p class="fhint" style="margin-top:12px">${ic('info',14,2)} You can't cancel a confirmed booking or change its price yourself. Open the booking and send a change request to Broopi.</p>`;
  const draw=()=>{let L=BK.filter(groups[F]).filter(b=>(!PF||b.p===PF)&&(!Q||(b.g+' '+b.id).toLowerCase().includes(Q)));
    if(F==='up'||F==='req')L=L.sort((a,b)=>a.ci-b.ci);$('#btbl').innerHTML=table(L)};
  draw();
  $('.stabs').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;F=b.dataset.f;$$('.stabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  $('#pf').addEventListener('change',e=>{PF=e.target.value;draw()});$('#bq').addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();draw()});
  wireReq($('#ov'));if(/^BRP-/.test(sub||''))openB(sub)};

/* booking drawer */
function openB(id){const b=BK.find(x=>x.id===id);if(!b)return;const m=b.m,q=m.q,ok=['Upcoming','In stay'].includes(b.status),key=b.own?b.id:'o:'+b.id;
  const phone=ok?`+91 9${String(8000000000+parseInt(b.id.slice(-4))*13771).slice(0,4)} ${String(parseInt(b.id.slice(-4))*7).padStart(5,'0').slice(0,5)}`:'Shown after you confirm';
  $('#dpan').innerHTML=`<div class="dph"><h2 id="dpT">Booking ${b.id}</h2><button type="button" class="dx" data-x aria-label="Close">${ic('x',20,2.4)}</button></div>
   <div class="dpb"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px">${chip(b)}${b.status==='Request'?`<span class="dl${(b.deadline-Date.now())/36e5<6?' u':''}">${ic('clock',13,2.6)}Reply within ${left(b)}</span>`:''}</div>
    <div class="gcard"><span class="gi">${ini(b.g)}</span><span><b>${esc(b.g)}</b><small>${ic('check',12,3)} Verified mobile & email · ${b.own?'Booked from this browser':`${2+parseInt(b.id.slice(-2))%7} past stays on Broopi`}</small></span></div>
    ${b.msg?`<div class="req2"><small>Message from ${esc(first(b.g))}${b.purpose?` · ${esc(b.purpose)}`:''}</small>${esc(b.msg)}</div>`:''}
    <div class="bx"><h3>${ic('cal',17,2)}Stay</h3><div class="kv3"><div><span>Property</span><b>${esc(b.s.n)}</b></div><div><span>Check-in</span><b>${wd(b.ci)}, 2 PM</b></div><div><span>Check-out</span><b>${wd(b.co)}, 11 AM</b></div><div><span>Nights</span><b>${b.n}</b></div><div><span>Guests</span><b>${b.ad} adult${b.ad>1?'s':''}${b.ch?`, ${b.ch} child${b.ch>1?'ren':''}`:''}</b></div><div><span>Phone</span><b>${phone}</b></div><div><span>Requested</span><b>${ago(b.created)}</b></div></div></div>
    <div class="bx"><h3>${ic('wallet',17,2)}Money</h3><div class="kv3">${B.lineHTML(B.ownLines(q,kOf(b),{adj:(payouts().find(x=>x.b.id===b.id)||{adj:[]}).adj}),'b','tt')}</div>${(p=>p?`<div class="kv3" style="margin-top:10px;border-top:1px solid var(--line);padding-top:10px"><div><span>Payout status</span><b><span class="chip2 ${B.PAYST[p.st]}">${payN(p)}</span></b></div>${p.why?`<div><span>Reason</span><b>${esc(p.why)}</b></div>`:''}<div><span>${p.st==='Paid'?'Paid on':'Due date'}</span><b>${dy(p.date)}</b></div><div><span>Payment method</span><b>${esc(p.method||'Not yet')}</b></div><div><span>Transaction reference</span><b class="mono">${esc(p.ref||'Not yet')}</b></div>${p.st==='Partly paid'?`<div><span>Paid so far</span><b>${i2(p.paid)}</b></div>`:''}</div>${p.hist.length?`<h3 style="margin-top:14px">${ic('clock',17,2)}Payout history</h3>${payHist(p)}`:''}<button type="button" class="btn ghost" data-ss style="margin-top:12px;min-height:42px;width:100%">${ic('doc',16,2.2)}Settlement statement</button>`:`<div class="kv3"><div><span>Payment</span><b>${payState(b)}</b></div></div>`)(payouts().find(x=>x.b.id===b.id))}
     <p class="fhint">Sample figures. GST and TDS treatment is waiting for approval by Broopi's CA.</p></div>
    <div class="bx"><h3>${ic('doc',17,2)}Cancellation terms</h3><div class="kv3"><div><span>Free cancellation</span><b>Until ${wd(addDays(b.ci,-1))}, 2 PM</b></div><div><span>Then</span><b>50% refund until check-in</b></div>${b.status==='Cancelled'||b.status==='Declined'?`<div><span>Cancelled by</span><b>${esc(b.by||'Guest')}</b></div><div><span>Reason</span><b>${esc(b.reason||'')}</b></div>${b.rf?`<div><span>Guest refund</span><b>${esc(B.rfText(b.rf))}</b></div>`:''}`:''}</div></div></div>
   <div class="dpf">${b.status==='Request'?`<button type="button" class="btn ghost" data-no="${b.id}">Decline</button><button type="button" class="btn" data-ok="${b.id}">${ic('check',17,2.6)}Confirm booking</button>`
     :`<a class="btn ghost" href="#messages" data-th="${key}">${ic('chat',17,2.2)}Message</a>${ok?`<button type="button" class="btn ghost" data-vc>${ic('doc',17,2.2)}Voucher</button><button type="button" class="btn ghost" data-cr>Request change</button>`:''}`}</div>`;
  $('#drw').hidden=false;document.body.style.overflow='hidden';$('[data-x]',$('#dpan')).focus();
  $('[data-x]',$('#dpan')).addEventListener('click',closeB);
  $('[data-ok]',$('#dpan'))?.addEventListener('click',()=>{closeB();confirmB(b.id)});
  $('[data-no]',$('#dpan'))?.addEventListener('click',()=>{closeB();declineB(b.id)});
  $('[data-th]',$('#dpan'))?.addEventListener('click',e=>{goThread=e.currentTarget.dataset.th;closeB();if(location.hash==='#messages')route()});
  $('[data-vc]',$('#dpan'))?.addEventListener('click',()=>print());$('[data-ss]',$('#dpan'))?.addEventListener('click',()=>openSS(b.id));
  $('[data-cr]',$('#dpan'))?.addEventListener('click',()=>{closeB();newTicket({cat:'Booking',bk:b.id,p:b.p,sub:`Change request for ${b.id}`})})}
function closeB(){$('#drw').hidden=true;document.body.style.overflow=''}
$('#drw').addEventListener('click',e=>{if(e.target.id==='drw')closeB()});

function confirmB(id){const b=BK.find(x=>x.id===id);if(!b)return;
  if(b.own)B.saveTrip(id,{status:'Confirmed'});else O.bk[id]={status:'Confirmed',at:Date.now()};
  log(`Confirmed booking ${id} (${b.g})`);saveO();route();toast(`Confirmed. ${first(b.g)} gets check-in details 24 hours before arrival.`)}
function declineB(id){const b=BK.find(x=>x.id===id);if(!b)return;
  dlg('Decline this request?',`<p>${esc(b.g)} · ${wd(b.ci)} – ${wd(b.co)}. The guest is not charged and Broopi suggests similar homes to them.</p>
   <div class="rsn2">${['These dates are no longer available','Group size is too large for the property','Property needs maintenance on these dates',"Guest's plans don't fit the house rules",'Other reason'].map((r,i)=>`<label><input type="radio" name="dr" value="${r}" ${i?'':'checked'}>${r}</label>`).join('')}</div>
   <textarea class="ta" id="dnote" placeholder="Add a note for Broopi (required for 'Other reason')" maxlength="300"></textarea>
   <p class="fhint">Declines are shared with Broopi. Frequent declines can lower how your listing ranks.</p>`,()=>{
    let r=$('input[name=dr]:checked').value;const note=$('#dnote').value.trim();if(r==='Other reason'){if(note.length<5)return 'Tell us why in a few words.';r=note}
    if(b.own)B.saveTrip(id,{status:'Cancelled',cancelAt:new Date().toISOString(),refundPct:100,reason:'Declined by host: '+r});else O.bk[id]={status:'Declined',reason:r,by:'You',at:Date.now()};
    log(`Declined booking ${id}: ${r}`);saveO();route();toast('Request declined. The guest has been told and is not charged.')},'Decline request','dng')}

/* calendar */
let CP=C,CM=new Date(today.getFullYear(),today.getMonth(),1);
VIEWS.calendar=()=>{let a=null,z=null;
  fresh().innerHTML=`<div class="tb"><div class="pchips" role="group" aria-label="Property">${LIVE.map(p=>`<button type="button" data-p="${p.id}" aria-pressed="${p.id===CP}">${pic(p.s.img,'')}${esc(p.s.n)}</button>`).join('')}</div></div>
   <div class="g2"><section class="pnl"><div class="calh"><button type="button" class="cnav" id="cpv" aria-label="Previous month">${ic('left',18,2.4)}</button><h3 id="cmn"></h3><button type="button" class="cnav" id="cnx" aria-label="Next month">${ic('right',18,2.4)}</button><span class="grow"></span></div>
     <div class="cgrid" id="cg"></div>
     <div class="lgd">${[['','Open · nightly price'],['book','Booked'],['req','Request'],['owner','Blocked by you'],['maint','Maintenance'],['ext','Other site (sync)']].map(([t,l])=>`<span><i class="${t?'t-'+t:''}"></i>${l}</span>`).join('')}<span><i style="background:#f5a524;border-radius:50%;width:9px;height:9px;border:0"></i>Special price</span></div>
     <div class="cbar" id="cbar" hidden><b id="csel"></b><button type="button" class="w" data-c="owner">Block</button><button type="button" data-c="maint">Maintenance</button><button type="button" data-c="open">Open</button><button type="button" data-c="price">Special price</button><button type="button" data-c="clear" aria-label="Clear selection">${ic('x',16,2.6)}</button></div></section>
    <div class="stack"><section class="pnl"><div class="ph2">${ic('bag',20,2)}Coming up</div><div class="cside" id="cside"></div></section>
     <section class="pnl"><div class="ph2">${ic('info',20,2)}How blocks work</div><div class="prv" style="font-size:13.5px;color:var(--ink2);gap:10px">
      <span>${ic('check',14,2.6)} Tap a start and end date, then block, mark maintenance or open them again.</span><span>${ic('check',14,2.6)} Dates with a booking or request can't be blocked. Ask Broopi support if plans change.</span><span>${ic('check',14,2.6)} Calendar sync with other booking sites (iCal) comes with the full build.</span></div></section></div></div>`;
  const draw=()=>{const y=CM.getFullYear(),mo=CM.getMonth(),f0=new Date(y,mo,1),dim=new Date(y,mo+1,0).getDate(),pad=(f0.getDay()+6)%7;
    $('#cmn').textContent=CM.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
    $('#cpv').disabled=CM<=new Date(today.getFullYear(),today.getMonth(),1);$('#cnx').disabled=CM>=new Date(today.getFullYear(),today.getMonth()+5,1);
    const lo=a&&z?(a<z?a:z):a,hi=a&&z?(a<z?z:a):a;
    $('#cg').innerHTML=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span class="cwd">${d}</span>`).join('')+[...Array(pad)].map(()=>'<span class="cday blank"></span>').join('')+
     [...Array(dim)].map((_,i)=>{const d=new Date(y,mo,i+1),x=dayInfo(CP,d,BK),past=d<today,sel=lo&&d>=lo&&d<=hi,s0=x.b&&x.b.ci.getTime()===d.getTime();
       return `<button type="button" class="cday${x.t?' t-'+x.t:''}${past?' t-past':''}${d.getTime()===today.getTime()?' today':''}${sel?' sel':''}" data-d="${iso(d)}" ${past?'disabled':''} aria-label="${wd(d)}: ${TL[x.t]}${x.b?', '+esc(x.b.g):''}">
        <span class="dn">${i+1}</span>${x.b&&(s0||d.getDay()===1||i===0)?`<span class="who">${esc(first(x.b.g))}</span>`:x.t==='maint'?'<span class="who">Maint.</span>':x.t==='owner'?'<span class="who">Blocked</span>':x.t==='ext'?'<span class="who">Other site</span>':''}
        ${special(CP,d)?'<i class="spc" title="Special price"></i>':''}${x.t===''||x.t==='owner'||x.t==='maint'?`<span class="pr"><span class="pf">${inr(priceOn(CP,d))}</span><span class="pk">${+(priceOn(CP,d)/1000).toFixed(1)}k</span></span>`:''}</button>`}).join('');
    const bar=$('#cbar');bar.hidden=!lo;if(lo){const n=nights(lo,hi)+1;$('#csel').textContent=`${sd(lo)}${n>1?' – '+sd(hi):''} · ${n} night${n>1?'s':''} selected`}};
  const side2=()=>{const L=BK.filter(b=>b.p===CP&&active(b)).sort((a,b)=>a.ci-b.ci).slice(0,5);
    $('#cside').innerHTML=L.map(b=>`<button type="button" class="it2" data-go="bk:${b.id}"><i class="${b.status==='Request'?'t-req':'t-book'}">${ini(b.g)}</i><span><b>${esc(b.g)}</b><small>${sd(b.ci)} – ${sd(b.co)} · ${ST[b.status][1]}</small></span></button>`).join('')||'<p class="empty2">No upcoming stays.</p>'};
  draw();side2();
  $('.pchips').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;CP=b.dataset.p;a=z=null;$$('.pchips button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();side2()});
  $('#cpv').addEventListener('click',()=>{CM=new Date(CM.getFullYear(),CM.getMonth()-1,1);draw()});$('#cnx').addEventListener('click',()=>{CM=new Date(CM.getFullYear(),CM.getMonth()+1,1);draw()});
  $('#cg').addEventListener('click',e=>{const c=e.target.closest('[data-d]');if(!c||c.disabled)return;const d=new Date(c.dataset.d+'T00:00');if(!a||z){a=d;z=null}else z=d;draw()});
  $('#cbar').addEventListener('click',e=>{const k=e.target.closest('[data-c]')?.dataset.c;if(!k)return;
    if(k==='clear'){a=z=null;draw();return}
    const lo=z&&z<a?z:a,hi=z?(z<a?a:z):a,days=[];for(let d=new Date(lo);d<=hi;d=addDays(d,1))days.push(d);
    if(k==='price'){location.hash='#pricing';setTimeout(()=>{$('#sf')&&($('#sf').value=iso(lo),$('#stt').value=iso(hi),$('#sp').focus())},80);return}
    const clash=days.find(d=>['book','req','ext'].includes(dayInfo(CP,d,BK).t));
    if(clash&&k!=='open'){toast(`${sd(clash)} has a booking or request. Those dates can't be blocked — contact Broopi support if plans change.`);return}
    const bl=O.blocks[CP]=O.blocks[CP]||{};days.forEach(d=>{const t=dayInfo(CP,d,BK).t;if(k==='open'){if(t==='owner'||t==='maint')delete bl[iso(d)]}else bl[iso(d)]=k});
    log(`${k==='open'?'Opened':k==='maint'?'Maintenance block':'Blocked'} ${sd(lo)}${days.length>1?' – '+sd(hi):''} at ${P(CP).s.n}`);saveO();a=z=null;draw();
    toast(k==='open'?'Dates opened for booking.':k==='maint'?'Marked for maintenance. Guests can’t book these dates.':'Dates blocked. Guests can’t book them.')})};

/* properties */
VIEWS.listings=()=>{const occ=id=>{let n=0;for(let i=0;i<30;i++){const t=dayInfo(id,D(i),BK).t;if(t==='book'||t==='ext')n++}return Math.round(n/30*100)};
  fresh().innerHTML=`<div class="ro" style="margin-bottom:16px">${ic('shield',16,2.2)}<span>Only the Broopi team can add properties or edit a listing: title, photos, description, amenities, host details and house rules. You manage prices, availability and bookings. If something is wrong, tell us and our team will update it.</span></div>
   <div class="lst">${PROPS.map(p=>{const s=p.s,rv=p.st==='live';return `<article class="lc"><div class="lim">${pic(s.img,s.n)}<span class="chip2 ${rv?'g':'a'}">${rv?ic('check',13,3)+'Live':'In verification'}</span></div><div class="lb2">
     <div><h3>${esc(s.n)}</h3><p class="lm">${esc(s.kind)} in ${esc(s.a)} · ${s.g} guests · ${s.b} bedroom${s.b>1?'s':''} · ${s.ba} bath${s.ba>1?'s':''} · ${s.inst?'Bookings confirmed on payment':'You confirm each booking'} (set by Broopi)</p></div>
     ${rv?`<div class="lstat"><div><b>★ ${s.r}</b><span>${s.c} reviews</span></div><div><b>${occ(p.id)}%</b><span>Booked, next 30 days</span></div><div><b>${BK.filter(b=>b.p===p.id&&active(b)).length}</b><span>Upcoming stays</span></div><div><b>${inr(price(p.id).wd)}</b><span>Weekday price</span></div></div>
      <div class="lbtns"><a class="btn" href="listing.html?s=${s.id}" target="_blank" rel="noopener">${ic('search',16,2.2)}View public page</a><a class="btn ghost" href="#calendar" data-cp="${p.id}">${ic('cal',16,2.2)}Calendar</a><a class="btn ghost" href="#pricing" data-cp="${p.id}">${ic('tag',16,2.2)}Pricing</a><button type="button" class="btn ghost" data-ch="${p.id}">${ic('chat',16,2.2)}Ask Broopi to update</button></div>`
     :`<ol class="vst"><li class="ok"><i>${ic('check',14,3)}</i><span><b>Property registered by Broopi</b><small>${dy(D(p.since))}</small></span></li><li class="ok"><i>${ic('check',14,3)}</i><span><b>Documents checked</b><small>${dy(D(p.since+3))} · 1 document in review</small></span></li><li class="now"><i>3</i><span><b>On-site inspection</b><small>${wd(D(3))}, 11 AM · Broopi verification executive</small></span></li><li><i>4</i><span><b>Photo shoot by Broopi</b><small>After the inspection</small></span></li><li><i>5</i><span><b>Goes live</b><small>You'll get a WhatsApp and email</small></span></li></ol>
      <div class="lbtns"><button type="button" class="btn ghost" data-rs>${ic('cal',16,2.2)}Reschedule inspection</button><a class="btn ghost" href="#settings">${ic('doc',16,2.2)}Documents</a></div>`}</div></article>`}).join('')}</div>
   ${O.changes.length?`<section class="pnl" style="margin-top:18px"><div class="ph2">${ic('pen',20,2)}Your change requests</div><div class="tw"><table class="tbl rsp"><thead><tr><th>Sent</th><th>Property</th><th>Change</th><th>Status</th></tr></thead><tbody>${O.changes.map(c=>`<tr><td data-l="Sent">${sd(new Date(c.at))}</td><td data-l="Property">${esc(P(c.p).s.n)}</td><td data-l="Change"><b>${esc(c.f)}</b><small>${esc(c.text)}</small></td><td data-l="Status"><span class="chip2 a">${c.st}</span></td></tr>`).join('')}</tbody></table></div></section>`:''}`;
  $('#ov').addEventListener('click',e=>{const cp=e.target.closest('[data-cp]');if(cp){CP=PP=cp.dataset.cp}
    const ch=e.target.closest('[data-ch]');if(ch)changeReq(ch.dataset.ch);
    if(e.target.closest('[data-rs]'))toast('Ravi from Broopi will call you to pick a new inspection slot.')})};
function changeReq(id){dlg('Ask Broopi to update this listing',`<p>${esc(P(id).s.n)}. You can't edit the listing yourself. The Broopi team checks your note and makes the change.</p>
   <label class="fl"><span class="lb">What should change?</span><span class="inp"><select id="cf"><option>Title or description</option><option>Photos</option><option>Amenities</option><option>House rules</option><option>Check-in / check-out times</option><option>Address or map pin</option><option>Something else</option></select></span></label>
   <textarea class="ta" id="ct" placeholder="Describe the change, e.g. 'We added a 55-inch TV and a washing machine.'" maxlength="600"></textarea>`,()=>{
   const t=$('#ct').value.trim();if(t.length<10)return 'Describe the change in a sentence or two.';O.changes.unshift({p:id,f:$('#cf').value,text:t,at:Date.now(),st:'In review'});log(`Change request: ${$('#cf').value} at ${P(id).s.n}`);saveO();route();toast('Change request sent to Broopi.')},'Send request')}

/* pricing */
let PP=C;
VIEWS.pricing=()=>{const pr=price(PP),s=P(PP).s,mn=Math.round(s.p*.6/100)*100,mx=Math.round(s.p*1.6/100)*100;
  fresh().innerHTML=`<div class="tb"><div class="pchips" role="group" aria-label="Property">${LIVE.map(p=>`<button type="button" data-p="${p.id}" aria-pressed="${p.id===PP}">${pic(p.s.img,'')}${esc(p.s.n)}</button>`).join('')}</div></div>
   <div class="pgrid"><section class="pnl"><div class="ph2">${ic('tag',20,2)}Nightly price</div>
     <div class="cur"><div><span>Weekdays (Sun–Thu nights)</span><b>${inr(pr.wd)}</b></div><div><span>Weekends (Fri & Sat nights)</span><b>${inr(pr.we)}</b></div></div>
     <form id="pfm" novalidate><div class="pin"><label class="fl"><span class="lb">New weekday price</span><span class="inp rupee"><input id="pw" inputmode="numeric" value="${pr.wd}" maxlength="6"></span></label><label class="fl"><span class="lb">New weekend price</span><span class="inp rupee"><input id="pe" inputmode="numeric" value="${pr.we}" maxlength="6"></span></label></div>
      <p class="fhint">Allowed range for this home: ${inr(mn)} – ${inr(mx)}. Bigger changes go to Broopi for approval. Confirmed bookings keep the price they were booked at.</p><p class="ferr" id="perr" hidden></p>
      <button class="btn" type="submit" style="margin-top:14px;min-height:48px">Save prices</button></form></section>
    <section class="pnl"><div class="ph2">${ic('search',20,2)}What guests see</div><div class="prv" id="prv"></div></section>
    <section class="pnl"><div class="ph2">${ic('sparkle',20,2)}Special date price</div><p class="fhint" style="margin:-6px 0 12px">For festivals, long weekends or events. Broopi reviews special prices within 24 hours.</p>
     <form id="sfm" novalidate><div class="pin"><label class="fl"><span class="lb">From</span><span class="inp"><input type="date" id="sf" min="${iso(today)}"></span></label><label class="fl"><span class="lb">To</span><span class="inp"><input type="date" id="stt" min="${iso(today)}"></span></label>
      <label class="fl"><span class="lb">Price per night</span><span class="inp rupee"><input id="sp" inputmode="numeric" maxlength="6" placeholder="${pr.we+1000}"></span></label><label class="fl"><span class="lb">Reason</span><span class="inp"><select id="sr"><option>Festival</option><option>Long weekend</option><option>Local event</option><option>Low season offer</option></select></span></label></div>
      <p class="ferr" id="serr" hidden></p><button class="btn ghost" type="submit" style="margin-top:14px;min-height:48px">Send for approval</button></form></section>
    <section class="pnl"><div class="ph2">${ic('clock',20,2)}Price history</div><div class="tw">${(()=>{const H=O.hist.filter(h=>h.p===PP).concat(O.reqs.filter(r=>r.p===PP).map(r=>({at:r.at,what:`Special ${inr(r.price)}/night, ${sd(new Date(r.from+'T00:00'))} – ${sd(new Date(r.to+'T00:00'))} (${r.reason})`,st:r.status}))).sort((a,b)=>b.at-a.at);
      return H.length?`<table class="tbl rsp"><thead><tr><th>Date</th><th>Change</th><th>Status</th></tr></thead><tbody>${H.map(h=>`<tr><td data-l="Date">${sd(new Date(h.at))}</td><td data-l="Change">${esc(h.what)}</td><td data-l="Status"><span class="chip2 ${h.st==='Approved'||h.st==='Live'?'g':'a'}">${h.st}</span></td></tr>`).join('')}</tbody></table>`:`<p class="empty2">No changes yet. Prices were set with Broopi at onboarding (${inr(basePrice(PP).wd)} weekday).</p>`})()}</div></section></div>`;
  const prev=()=>{const w=+$('#pw').value.replace(/\D/g,'')||pr.wd,e=+$('#pe').value.replace(/\D/g,'')||pr.we,s2={...s,p:w},q=quote(s2,2,null),we1=quote({...s,p:e},1,null);
    $('#prv').innerHTML=`${B.lineHTML(B.payLines(q,{p1:'Your price',tot:'Guest pays'}),'b','tt')}${B.lineHTML(B.ownLines(q).slice(1,-1),'b')}
     <div class="you"><span>You receive for 2 weeknights</span><b>${i2(q.own.net)}</b></div><p class="fhint">A weekend night at ${inr(e)} pays you ${i2(we1.own.net)} after GST deduction, TDS and commission.</p>`};
  prev();['#pw','#pe'].forEach(s=>$(s).addEventListener('input',prev));
  $('.pchips').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){PP=b.dataset.p;VIEWS.pricing()}});
  $('#pfm').addEventListener('submit',e=>{e.preventDefault();const w=+$('#pw').value.replace(/\D/g,''),we=+$('#pe').value.replace(/\D/g,''),er=$('#perr');er.hidden=true;
    const bad=[w,we].some(v=>!v||v<mn||v>mx);if(bad){er.textContent=`Prices must be between ${inr(mn)} and ${inr(mx)}.`;er.hidden=false;return}
    if(we<w){er.textContent='Weekend price should not be lower than the weekday price.';er.hidden=false;return}
    if(w===pr.wd&&we===pr.we){toast('No change to save.');return}
    const big=Math.abs(w-pr.wd)/pr.wd>.25||Math.abs(we-pr.we)/pr.we>.25;
    O.hist.push({p:PP,at:Date.now(),what:`Weekday ${inr(pr.wd)} → ${inr(w)}, weekend ${inr(pr.we)} → ${inr(we)}`,st:big?'Waiting for Broopi':'Live',wd:w,we});
    if(!big)O.price[PP]={wd:w,we};log(`Price change at ${s.n}: ${inr(w)} / ${inr(we)}${big?' (sent for approval)':''}`);saveO();VIEWS.pricing();
    toast(big?'Change is over 25%, so Broopi will approve it within 24 hours.':'New prices are live for new bookings.')});
  $('#sfm').addEventListener('submit',e=>{e.preventDefault();const f=$('#sf').value,t=$('#stt').value,p=+$('#sp').value.replace(/\D/g,''),er=$('#serr');er.hidden=true;
    const fail=m=>{er.textContent=m;er.hidden=false};
    if(!f||!t)return fail('Pick the start and end dates.');if(t<f)return fail('The end date must be on or after the start date.');if(f<iso(today))return fail('Dates must be today or later.');
    if(!p||p<mn||p>mx*1.5)return fail(`Special price must be between ${inr(mn)} and ${inr(Math.round(mx*1.5))}.`);
    O.reqs.push({id:'SP-'+Date.now().toString().slice(-5),p:PP,from:f,to:t,price:p,reason:$('#sr').value,status:'Waiting for Broopi',at:Date.now()});log(`Special price request ${inr(p)} for ${f} – ${t} at ${s.n}`);saveO();VIEWS.pricing();toast('Special price sent. Broopi reviews it within 24 hours.')})};

/* earnings */
let EM=0;
const ETABS=[['','Monthly earnings'],['history','Settlement history'],['refunds','Refunds and adjustments']];
const eTabs=c=>`<div class="tb"><div class="stabs">${ETABS.map(([k,l])=>`<button type="button" data-et="${k}" aria-pressed="${c===k}">${l}</button>`).join('')}</div></div><div class="ro" style="margin-bottom:14px">${ic('info',16,2.2)}<span>Broopi records every transfer here. This page is read only. Something looks wrong? <a class="lk2" href="#support">Raise a ticket</a></span></div>`;
const eWire=()=>$$('[data-et]').forEach(b=>b.addEventListener('click',()=>{location.hash='#earnings'+(b.dataset.et?'/'+b.dataset.et:'')}));
const csvO=(name,rows,msg)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(c=>`"${(typeof c!=='number'&&/^[=+@]/.test(String(c))?"'":'')+String(c??'').replace(/"/g,'""')}"`).join(',')).join('\n')],{type:'text/csv'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast(msg)};
function payHistory(){const PO=payouts(),el=fresh(),SS=['All','Pending','Processing','Partly paid','Paid','Failed','Reversed','On hold'];let F='All',Q='',lim=30;
  el.innerHTML=`${eTabs('history')}<div class="tb"><div class="stabs" id="hst">${SS.filter(s=>s==='All'||PO.some(p=>p.st===s)).map(s=>`<button type="button" data-hs="${s}">${s}<b>${s==='All'?PO.length:PO.filter(p=>p.st===s).length}</b></button>`).join('')}</div></div><div class="tb"><input class="fsrch" id="hq" type="search" placeholder="Booking, property or reference" aria-label="Search settlements"><span class="grow"></span><button type="button" class="btn ghost" id="hcsv" style="min-height:44px">${ic('doc',16,2.2)}Download history</button></div><section class="pnl"><div class="tw" id="htb"></div></section>`;
  const get=()=>PO.filter(p=>(F==='All'||p.st===F)&&(!Q||[p.b.id,p.b.s.n,p.ref,p.id].join(' ').toLowerCase().includes(Q)));
  const draw=()=>{const L=get();$$('[data-hs]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hs===F));
    $('#htb').innerHTML=L.length?`<table class="tbl rsp"><thead><tr><th>Booking</th><th class="num">Booking amount</th><th class="num">Deductions</th><th class="num">Net payout</th><th>Method</th><th>Payment date</th><th>Reference</th><th>Status</th><th></th></tr></thead><tbody>${L.slice(0,lim).map(p=>{const bt=p.pays.filter(t=>t.batch).map(t=>t.batch).pop();return `<tr data-go="bk:${p.b.id}"><td data-l="Booking"><span class="mono">${p.b.id}</span><small>${esc(p.b.s.n)}</small></td><td data-l="Booking amount" class="num">${i2(p.d.list)}</td><td data-l="Deductions" class="num">${i2(B.add2(p.amt,-p.d.adj,-p.d.list))}${p.d.adj?`<small>${i2(p.d.adj)} adjusted</small>`:''}</td><td data-l="Net payout" class="num"><b>${i2(p.amt)}</b>${p.st==='Partly paid'?`<small>${i2(p.paid)} paid</small>`:''}</td><td data-l="Method">${p.method?esc(short(p.method)):'Not yet'}</td><td data-l="Payment date">${p.pays.length?sd(B.dOf(p.pays[p.pays.length-1].date)):`Due ${sd(p.due)}`}</td><td data-l="Reference">${p.ref?`<span class="mono">${esc(p.ref)}</span>`:'Not yet'}</td><td data-l="Status"><span class="chip2 ${B.PAYST[p.st]}">${p.st}</span>${p.why?`<small>${esc(p.why)}</small>`:''}</td><td data-l="Download"><button type="button" class="tbtn" data-st="${p.b.id}">Statement</button>${bt?`<button type="button" class="tbtn" data-bt="${bt}">Batch</button>`:''}</td></tr>`}).join('')}</tbody></table>${L.length>lim?`<p class="fhint" style="text-align:center;margin-top:10px">Showing ${lim} of ${L.length} · <button type="button" class="lk2" id="hmr">Show more</button></p>`:''}`:'<p class="empty2">No settlements match.</p>';
    $$('#htb [data-st]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openSS(b.dataset.st)}));$$('#htb [data-bt]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openBatch(b.dataset.bt)}));$('#hmr')?.addEventListener('click',()=>{lim+=30;draw()})};
  $('#hst').addEventListener('click',e=>{const b=e.target.closest('[data-hs]');if(b){F=b.dataset.hs;lim=30;draw()}});$('#hq').addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();draw()});
  $('#hcsv').addEventListener('click',()=>csvO(`broopi-settlement-history-${iso(today)}.csv`,[['Payout','Booking','Property','Booking amount','Owner-funded discount','GST deduction','TDS','Commission','Adjustments','Net payout','Paid','Transfer','Transfer amount','Method','Payment date','Reference','Status']].concat(get().flatMap(p=>(p.pays.length?p.pays:[{}]).map((t,i)=>[p.id,p.b.id,p.b.s.n,p.d.list,-p.d.od,-p.d.gst,-p.d.tds,-p.d.com,p.d.adj,p.amt,p.paid,p.pays.length?i+1:'',t.amt??'',t.method||'',t.date||'',t.ref||'',t.st||p.st]))),'Settlement history downloaded.'));eWire();draw()}
function payRefunds(){const el=fresh(),PO=payouts(),R=BK.filter(b=>b.rf).map(b=>({b,r:b.rf})).concat(BK.flatMap(b=>(b.orf||[]).map(r=>({b,r})))).sort((a,b)=>b.r.at-a.r.at),AJ=PO.flatMap(p=>p.adj.map(a=>({p,a}))).sort((a,b)=>(b.a.at||0)-(a.a.at||0));
  const tb=(H,L,e)=>L.length?`<div class="tw"><table class="tbl rsp"><thead><tr>${H.map(h=>`<th${h[0]==='#'?' class="num"':''}>${h.replace('#','')}</th>`).join('')}</tr></thead><tbody>${L.map(([id,c])=>`<tr data-go="bk:${id}">${c.map((x,i)=>`<td data-l="${H[i].replace('#','')}"${H[i][0]==='#'?' class="num"':''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<p class="empty2">${e}</p>`;
  el.innerHTML=`${eTabs('refunds')}<section class="pnl"><div class="ph2">${ic('back',20,2)}Cancellations and guest refunds</div>${tb(['Booking','Cancelled by','Reason','#Guest paid','#Guest refund','#Your payout','Refund status'],R.map(({b,r})=>{const p=PO.find(x=>x.b.id===b.id);return [b.id,[`<span class="mono">${b.id}</span><small>${esc(b.s.n)}</small>`,r.kind==='Cancellation'?r.by:'Refund from Broopi',esc(r.reason||''),i2(r.paid||b.m.guest),i2(r.eff),r.kind==='Cancellation'?i2(p?p.amt:0):'No change',`<span class="chip2 ${B.RFST[r.show]}">${r.show==='Not started'?'No refund due':r.show}</span>`]]}),'No cancellations.')}</section>
   <section class="pnl" style="margin-top:18px"><div class="ph2">${ic('rupee',20,2)}Payout adjustments</div>${tb(['Booking','Reason','Date','#Amount'],AJ.map(({p,a})=>[p.b.id,[`<span class="mono">${p.b.id}</span><small>${esc(p.b.s.n)}</small>`,esc(a.l),a.at?dy(new Date(a.at)):'',i2(a.a)]]),'No adjustments. If Broopi adds to or deducts from a payout, the amount and reason show here.')}</section>`;eWire()}
VIEWS.earnings=()=>{const sub=location.hash.split('/')[1];if(sub==='history')return payHistory();if(sub==='refunds')return payRefunds();const PO=payouts(),months=[...Array(6)].map((_,i)=>new Date(today.getFullYear(),today.getMonth()-5+i,1));
  const inM=(p,m)=>p.date>=m&&p.date<new Date(m.getFullYear(),m.getMonth()+1,1);
  const vals=months.map(m=>PO.filter(p=>inM(p,m)));
  const sel=5+EM,M=months[sel],L=vals[sel];
  const sum=k=>B.add2(...L.map(p=>p.d[k])),q1=(L[0]||{b:{m:{q:quote({p:1000,t:''},1,null)}}}).b.m.q.R,gr=[...new Set(L.map(p=>p.b.m.q.rate+'%'))].join(' and ');
  fresh().innerHTML=`${eTabs('')}<div class="g2"><section class="pnl"><div class="ph2">${ic('trend',20,2)}Net earnings by month<span class="grow"></span><button type="button" class="lnk" id="mpdf">${ic('doc',15,2.2)} Monthly report</button><button type="button" class="lnk" id="csv">${ic('doc',15,2.2)} CSV</button></div>
     <div class="ech" id="ech"><div class="tip" id="tip" hidden></div></div><p class="fhint">Tap a month to see its breakdown. Paid payouts are counted on the payment date, the others on the due date.</p></section>
    <section class="pnl"><div class="ph2">${ic('wallet',20,2)}${M.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</div><div class="brk">
     <div><span>Owner-listed price<small>${L.length} booking${L.length===1?'':'s'} in this month</small></span><b>${i2(sum('list'))}</b></div>
     ${sum('od')?`<div class="neg"><span>Owner-funded discounts</span><b>${i2(-sum('od'))}</b></div>`:''}
     <div class="neg"><span>GST deduction<small>${gr||'5% or 18%'} of the listed price</small></span><b>${i2(-sum('gst'))}</b></div>
     <div class="neg"><span>TDS<small>${q1.tds}% of the listed price${q1.sec?', '+esc(q1.sec):', section to be confirmed'}</small></span><b>${i2(-sum('tds'))}</b></div>
     <div class="neg"><span>Broopi commission<small>${q1.com}% of the listed price</small></span><b>${i2(-sum('com'))}</b></div>
     ${sum('adj')?`<div><span>Adjustments</span><b>${i2(sum('adj'))}</b></div>`:''}<div class="net"><span>Net payout</span><b>${i2(sum('net'))}</b></div></div><p class="fhint">Sample figures. GST and TDS treatment is waiting for approval by Broopi's CA. Cancelled stays show only your share after the refund.</p>
     <div class="bankc"><i>${ic('card',20,2)}</i><span><b>${esc(O.bank.bank)} •••• ${esc(O.bank.last)}</b><small>${O.bank.st==='Verified'?'Verified · payouts are due the day after check-in':'Being verified · payouts on hold'}</small></span><a class="lk2" href="#settings" style="margin-left:auto">Change</a></div></section></div>
   <section class="pnl" style="margin-top:18px"><div class="ph2">${ic('bag',20,2)}Payouts in ${M.toLocaleDateString('en-IN',{month:'long'})}</div><div class="tw">${L.length?`<table class="tbl rsp"><thead><tr><th>Booking</th><th class="num">Listed price</th><th class="num">GST deduction</th><th class="num">TDS</th><th class="num">Commission</th><th class="num">Net payout</th><th>Payout</th><th>Reference</th><th></th></tr></thead><tbody>
    ${L.map(p=>`<tr data-go="bk:${p.b.id}"><td data-l="Booking"><span class="mono">${p.b.id}</span><small>${esc(p.b.s.n)}${p.k<1?' · cancelled, partial':''}</small></td><td data-l="Listed price" class="num">${i2(p.d.list)}</td><td data-l="GST deduction" class="num">${i2(-p.d.gst)}<small>${p.b.m.q.rate}%</small></td><td data-l="TDS" class="num">${i2(-p.d.tds)}<small>${p.b.m.q.R.tds}%</small></td><td data-l="Commission" class="num">${i2(-p.d.com)}<small>${p.b.m.q.R.com}%</small></td><td data-l="Net payout" class="num"><b>${i2(p.amt)}</b></td><td data-l="Payout"><span class="chip2 ${B.PAYST[p.st]}">${payN(p)}</span><small>${sd(p.date)}</small></td><td data-l="Reference"><span class="mono">${esc(p.ref||'Not yet')}</span></td><td data-l="Statement"><button type="button" class="tbtn" data-st="${p.b.id}">Statement</button></td></tr>`).join('')}</tbody></table>`:'<p class="empty2">No payouts in this month.</p>'}</div></section>`;
  eWire();chart(months,vals,sel);
  $('#mpdf').addEventListener('click',()=>L.length?openDoc('Monthly payout report',monthDoc(M,L),'Broopi-payouts-'+iso(M).slice(0,7)):toast('No payouts in this month.'));
  $$('[data-st]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();openSS(b.dataset.st)}));
  $('#csv').addEventListener('click',()=>{const rows=[['Booking','Guest','Property','Check-in','Listed price','Owner-funded discount','GST rate %','GST deduction','TDS rate %','TDS','Commission rate %','Commission','Adjustments','Net payout','Payout status','Payout date','Method','Reference']].concat(L.map(p=>[p.b.id,p.b.g,p.b.s.n,iso(p.b.ci),p.d.list,p.d.od,p.b.m.q.rate,p.d.gst,p.b.m.q.R.tds,p.d.tds,p.b.m.q.R.com,p.d.com,p.d.adj,p.amt,payN(p),iso(p.date),p.method,p.ref]));
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n')],{type:'text/csv'}));a.download=`broopi-statement-${iso(M).slice(0,7)}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('Statement downloaded (CSV).')})};
function chart(months,vals,sel){const el=$('#ech'),W=el.clientWidth||600,H=250,pl=58,pr=10,pt=26,pb=30,iw=W-pl-pr,ih=H-pt-pb;
  const tot=vals.map(L=>L.reduce((a,p)=>a+p.amt,0)),mx=Math.max(...tot,1),mag=Math.pow(10,Math.floor(Math.log10(mx*1.1))),unit=[1,2,5,10,20,50].map(k=>k*mag/10).find(u=>Math.ceil(mx*1.1/u)<=5),top=Math.ceil(mx*1.1/unit)*unit;
  const ticks=[...Array(Math.round(top/unit)+1)].map((_,i)=>i*unit),bw=Math.min(54,iw/months.length*.5),cx=i=>pl+iw/months.length*(i+.5),y=v=>pt+ih-(v/top)*ih;
  const kfmt=v=>v>=1e5?`₹${+(v/1e5).toFixed(2)}L`:v>=1e3?`₹${+(v/1e3).toFixed(1)}k`:`₹${v}`;
  el.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Net earnings for the last 6 months">
   ${ticks.map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}" stroke="${t?'#efe6f6':'#cdbfdc'}" stroke-width="1"/><text x="${pl-10}" y="${y(t)+4}" text-anchor="end" font-size="11.5" fill="#6b6580">${kfmt(t)}</text>`).join('')}
   ${tot.map((v,i)=>{const h=Math.max(v?3:0,(v/top)*ih),x=cx(i)-bw/2,yy=pt+ih-h,r=Math.min(4,h);return `<g class="bar" data-i="${i}" style="cursor:pointer">
     <rect x="${cx(i)-iw/months.length/2}" y="${pt}" width="${iw/months.length}" height="${ih+pb}" fill="transparent"/>
     ${h?`<path d="M${x},${pt+ih} V${yy+r} Q${x},${yy} ${x+r},${yy} H${x+bw-r} Q${x+bw},${yy} ${x+bw},${yy+r} V${pt+ih} Z" fill="${i===sel?'#7a1fc9':'#d9b8f2'}"/>`:''}
     ${i===sel&&v?`<text x="${cx(i)}" y="${yy-8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e1446">${inr(v)}</text>`:''}
     <text x="${cx(i)}" y="${H-8}" text-anchor="middle" font-size="12" font-weight="${i===sel?800:600}" fill="${i===sel?'#1e1446':'#6b6580'}">${months[i].toLocaleDateString('en-IN',{month:'short'})}</text></g>`}).join('')}</svg>`);
  const tip=$('#tip');
  $$('.bar',el).forEach(g=>{const i=+g.dataset.i;
    g.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();tip.innerHTML=`${months[i].toLocaleDateString('en-IN',{month:'long',year:'numeric'})}<b>${inr(tot[i])}</b>${vals[i].length} payout${vals[i].length===1?'':'s'}`;tip.style.left=Math.min(r.width-70,Math.max(70,e.clientX-r.left))+'px';tip.style.top=(y(tot[i])-10)+'px';tip.hidden=false});
    g.addEventListener('mouseleave',()=>tip.hidden=true);
    g.addEventListener('click',()=>{EM=i-5;VIEWS.earnings()})})}

/* messages */
VIEWS.messages=()=>{fresh().innerHTML=`<div class="obox" id="obox"><div class="otl" id="otl"></div><section class="oth" id="oth" aria-live="polite"></section></div>`;
  const list=()=>{$('#otl').innerHTML=TH.map(x=>`<button type="button" class="oti${unr(x)?' unr':''}" data-t="${x.id}" aria-current="${cur===x.id}"><span class="gi${x.sup?' sup':''}">${x.sup?ic('help',22,2):ini(x.name)}</span><span><b>${esc(x.name)}</b><small>${esc(x.sub)}</small><span class="ls">${x.last.from==='h'?'You: ':''}${esc(x.last.text.split('\n')[0])}</span></span><span><time>${ago(x.last.t)}</time>${unr(x)?'<i class="ud"></i>':''}</span></button>`).join('')};
  let cur=null;
  const open=id=>{const x=TH.find(t=>t.id===id);if(!x)return;cur=lastTh=id;O.read[id]=Date.now();saveO();$('#obox').classList.add('open');
    const b=x.b;
    $('#oth').innerHTML=`<div class="othh"><button type="button" class="dx tbk2" aria-label="Back">${ic('back',20,2.4)}</button><span class="gi${x.sup?' sup':''}">${x.sup?ic('help',20,2):ini(x.name)}</span><div class="grow"><b>${esc(x.name)}</b><small>${esc(x.sub)}</small></div></div>
     <div class="oms" id="oms">${b?`<div class="obk">${chip(b)}<span class="grow"><b>${b.id}</b> · ${b.ad+b.ch} guests · you earn ${inr(b.m.net)}</span><button type="button" data-go="bk:${b.id}">Booking</button></div>`:''}${x.msgs.map(m=>m.sys?`<div class="osys">${esc(m.text)}</div>`:`<div class="obb ${m.from}">${esc(m.text)}<time>${m.from==='h'?'You · ':m.who?esc(m.who)+' · ':''}${tm(m.t)}</time></div>`).join('')}</div>
     ${tplCard(x)}<div class="oqr">${b&&tplOf(b)&&!noReply(x)?`<button type="button" class="tp" data-tpl>${ic('doc',14,2.2)}${tplOf(b)[0]}</button>`:''}${(x.sup?['When is my next payout?','Please approve my special price','A guest damaged something']:[b&&!P(b.p).s.self?'Check-in is from 2 PM. The caretaker meets you there.':'Check-in is from 2 PM. The smart lock code comes 24 hours before.','Yes, that works for us!','Sending someone to check right away.','Free parking is in the basement.']).map(q=>`<button type="button">${esc(q)}</button>`).join('')}</div>
     <form class="ocmp" id="ocmp"><textarea id="otx" rows="1" placeholder="Message ${esc(first(x.name))}" aria-label="Write a message" maxlength="1000"></textarea><button type="submit" aria-label="Send">${ic('send',19,2.2)}</button></form>`;
    const ms=$('#oms');ms.scrollTop=ms.scrollHeight;list();counts();
    $('.tbk2').addEventListener('click',()=>{$('#obox').classList.remove('open');cur=null;list()});
    const send=raw=>{let text=raw.trim();if(!text)return;text=text.replace(/(\+?\d[\d\s-]{8,}\d)/g,'••••••••••').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'••••@••••');
      const st=MS(),k=x.id;(st[k]=st[k]||[]).push(x.sup?{from:'me',t:Date.now(),text}:{from:'them',t:Date.now(),text});put('broopi-msgs',st);
      if(text!==raw.trim())toast('Contact details are hidden. Keep chats and payments on Broopi.');
      TH=threads(BK);open(k);
      const reply=x.sup?`Thanks ${u.first}, I've logged this as ticket TKT-${25200+Math.floor(Math.random()*90)}. I'll update you within the hour.`:x.b&&!x.b.own?'Thank you! 🙏':null;
      if(reply)setTimeout(()=>{const s2=MS();(s2[k]=s2[k]||[]).push(x.sup?{from:'them',who:'Ravi',t:Date.now(),text:reply}:{from:'me',t:Date.now(),text:reply});put('broopi-msgs',s2);O.read[k]=Date.now()+1;saveO();TH=threads(BK);if(cur===k)open(k)},1500)};
    $('#ocmp').addEventListener('submit',e=>{e.preventDefault();send($('#otx').value)});
    $('#otx').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send($('#otx').value)}});
    $('#otx').addEventListener('input',e=>growT(e.target));
    $('#oth').querySelectorAll('[data-tpl]').forEach(t=>t.addEventListener('click',()=>fillT($('#otx'),b)));
    $('.oqr').addEventListener('click',e=>{const q=e.target.closest('button');if(q&&!('tpl' in q.dataset))send(q.textContent)})};
  list();$('#otl').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)open(b.dataset.t)});
  if(goThread&&TH.some(t=>t.id===goThread))open(goThread);else if(innerWidth>960)open((TH.find(unr)||TH[0]).id);goThread=null};

/* support */
VIEWS.support=()=>{const steps=['Open','In progress','Waiting for you','Resolved'];
  fresh().innerHTML=`<div class="hi"><div><h2>Support tickets</h2><p>For payouts, guest issues, damages, pricing or anything else. Urgent during a stay? Call Broopi support on <a href="tel:+918904747555" style="color:var(--brand);font-weight:700">+91 89047 47555</a>.</p></div><button type="button" class="btn" data-nt>${ic('plus',18,2.4)}New ticket</button></div>
   <section class="pnl"><div class="tkt">${O.tickets.map((t,i)=>`<div class="tk"><button type="button" data-tk="${i}" aria-expanded="${i===0}"><span><b>${esc(t.sub)}</b><small>${t.id} · ${esc(t.cat)} · ${t.pri} priority · ${t.bk?t.bk+' · ':''}opened ${sd(new Date(t.at))}</small></span><span class="chip2 ${t.st==='Resolved'?'g':t.st==='Open'?'a':'b'}">${t.st}</span></button>
     <div class="tkb" ${i?'hidden':''}><div class="tsteps">${steps.map(s=>`<span class="${steps.indexOf(s)<=steps.indexOf(t.st)?'on':''}">${s}</span>`).join('')}</div><div class="tlog">${t.log.map(l=>`<div><small>${esc(l.by)} · ${sd(new Date(l.t))}, ${tm(l.t)}</small>${esc(l.text)}</div>`).join('')}</div>
      ${t.st!=='Resolved'?`<form class="ocmp" data-tr="${i}" style="padding:0;border:0"><textarea rows="1" placeholder="Add a reply" aria-label="Reply to ticket"></textarea><button type="submit" aria-label="Send">${ic('send',19,2.2)}</button></form>`:''}</div></div>`).join('')}</div></section>`;
  $('#ov').addEventListener('click',e=>{if(e.target.closest('[data-nt]'))newTicket();const b=e.target.closest('[data-tk]');if(b){const p=b.nextElementSibling;p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)}});
  $$('[data-tr]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const t=O.tickets[+f.dataset.tr],v=$('textarea',f).value.trim();if(!v)return;t.log.push({by:'You',t:Date.now(),text:v});if(t.st==='Waiting for you')t.st='In progress';saveO();VIEWS.support();toast('Reply added to the ticket.')}))};
function newTicket(o={}){dlg('New support ticket',`<div class="two2"><label class="fl"><span class="lb">Category</span><span class="inp"><select id="tc">${['Booking','Payment / payout','Cancellation / refund','Property issue','Guest complaint','Pricing','Availability','Technical issue','Account','Other'].map(c=>`<option ${c===o.cat?'selected':''}>${c}</option>`).join('')}</select></span></label>
   <label class="fl"><span class="lb">Priority</span><span class="inp"><select id="tp"><option>Low</option><option selected>Medium</option><option>High</option><option>Urgent (guest in stay)</option></select></span></label></div>
   <label class="fl"><span class="lb">Linked booking (optional)</span><span class="inp"><select id="tb"><option value="">None</option>${BK.filter(b=>b.status!=='Expired').slice(0,20).map(b=>`<option value="${b.id}" ${b.id===o.bk?'selected':''}>${b.id} · ${esc(b.g)} · ${sd(b.ci)}</option>`).join('')}</select></span></label>
   <label class="fl"><span class="lb">Subject</span><span class="inp"><input id="ts" maxlength="90" value="${esc(o.sub||'')}" placeholder="Short summary"></span></label>
   <textarea class="ta" id="td" placeholder="What happened? Add dates, amounts and what you'd like Broopi to do." maxlength="1500"></textarea>
   <label class="fl"><span class="lb">Photos or documents (optional)</span><span class="inp"><input type="file" id="tf" accept="image/*,.pdf" multiple></span></label>`,()=>{
   const s=$('#ts').value.trim(),d=$('#td').value.trim();if(s.length<5)return 'Add a short subject.';if(d.length<15)return 'Describe the issue in a little more detail.';
   const bk=$('#tb').value,id='TKT-'+(25200+O.tickets.length*7+Math.floor(Math.random()*6)),files=$('#tf').files.length;
   O.tickets.unshift({id,cat:$('#tc').value,sub:s,pri:$('#tp').value.split(' ')[0],st:'Open',at:Date.now(),bk,log:[{by:'You',t:Date.now(),text:d+(files?`\n📎 ${files} attachment${files>1?'s':''}`:'')}]});
   log(`Raised ticket ${id}`);saveO();location.hash='#support';route();toast(`Ticket ${id} created. Broopi replies within ${$('#tp').value.startsWith('Urgent')?'30 minutes':'4 working hours'}.`)},'Create ticket')}

/* settings */
VIEWS.settings=()=>{const N=Object.assign({req:{wa:1,sms:1,email:1},chk:{wa:1,sms:0,email:1},msg:{wa:1,sms:0,email:0},pay:{wa:0,sms:1,email:1},doc:{wa:1,sms:0,email:1}},O.notify),bk=O.bank;
  fresh().innerHTML=`<div class="g2"><div class="stack">
   <section class="pnl"><div class="ph2">${ic('user',20,2)}Owner profile</div>
    <div class="srow"><div><span class="l">Name</span><b>${esc(`${u.first} ${u.last||''}`)}</b></div><span></span></div>
    <div class="srow"><div><span class="l">Mobile</span><b>${esc(u.phone||'Not added')} ${u.phone?'<span class="chip2 g">Verified</span>':''}</b></div><span></span></div>
    <div class="srow"><div><span class="l">Email</span><b>${esc(u.email||'Not added')}</b></div><span></span></div>
    <div class="srow"><div><span class="l">Owner type</span><b>Individual owner</b></div><span></span></div>
    <div class="srow"><div><span class="l">Login ID</span><b>${u.id}</b></div><span></span></div><div class="srow"><div><span class="l">Password</span><b>••••••••</b></div><button type="button" class="lk2" data-pw>Change</button></div>
    <p class="fhint">Your account is created and managed by Broopi. To change your name, mobile or email, contact the Broopi team.</p></section>
   <section class="pnl"><div class="ph2">${ic('card',20,2)}Bank & tax details</div>
    <div class="srow"><div><span class="l">Payout account</span><b>${esc(bk.bank)} •••• ${esc(bk.last)} <span class="chip2 ${bk.st==='Verified'?'g':'a'}">${bk.st==='Verified'?'Verified':'Verifying · ₹1 test deposit'}</span></b></div><button type="button" class="lk2" data-bank>Change</button></div>
    <div class="srow"><div><span class="l">Account holder</span><b>${esc(bk.holder)} · IFSC ${esc(bk.ifsc.slice(0,4))}•••••••</b></div><span></span></div>
    <div class="srow"><div><span class="l">PAN</span><b>ABCPR••••K <span class="chip2 g">Verified</span></b></div><span></span></div>
    <div class="srow"><div><span class="l">GSTIN</span><b class="no">Not added</b></div><button type="button" class="lk2" data-gst>Add</button></div>
    <p class="fhint">${ic('shield',13,2.2)} Bank changes need a one-time code and a ₹1 test deposit. Payouts pause for up to 24 hours while we verify.</p></section>
   <section class="pnl"><div class="ph2">${ic('users',20,2)}People who help you<span class="grow"></span><button type="button" class="lnk" data-inv>${ic('plus',15,2.4)} Request access</button></div>
    ${O.team.map((t,i)=>`<div class="srow"><div><span class="l">${esc(t.role)} · ${esc(t.sc)}</span><b>${esc(t.n)} · ${esc(t.ph)}${t.st==='Waiting for Broopi'?' <span class="chip2 a">Waiting for Broopi</span>':''}</b></div><button type="button" class="lk2 red" data-rm="${i}">Remove</button></div>`).join('')||'<p class="empty2">Only you can manage these homes.</p>'}
    <p class="fhint">Broopi approves every helper before they get access. They never see your bank details or earnings unless they are an Accountant.</p></section></div>
   <div class="stack"><section class="pnl" id="docs"><div class="ph2">${ic('doc',20,2)}Documents</div>
    ${O.docs.map((d,i)=>`<div class="doc"><i>${ic('doc',19,2)}</i><span><b>${esc(d.n)}</b><small>${esc(d.p)}${d.exp?` · expires ${dy(new Date(d.exp+'T00:00'))}`:''}</small></span>${d.st==='Expiring'?`<a class="btn" href="#messages" data-osup style="min-height:38px;padding:0 13px;font-size:13.5px">Contact Broopi</a>`:`<span class="chip2 ${d.st==='Verified'?'g':'a'}">${d.st}</span>`}</div>`).join('')}<p class="fhint">KYC and property documents are added and verified by the Broopi team.</p></section>
   <section class="pnl"><div class="ph2">${ic('bell',20,2)}Notifications</div><table class="nmx"><thead><tr><th scope="col">Event</th><th scope="col">WhatsApp</th><th scope="col">SMS</th><th scope="col">Email</th></tr></thead><tbody>
    ${[['req','New booking request'],['chk','Check-in reminders'],['msg','Guest messages'],['pay','Payouts'],['doc','Document expiry']].map(([k,l])=>`<tr><td>${l}</td>${['wa','sms','email'].map(c=>{const lock=k==='req'&&c==='sms';return `<td><input type="checkbox" class="sw" data-n="${k}.${c}" ${N[k][c]||lock?'checked':''} ${lock?'disabled':''} aria-label="${l} by ${c}"></td>`}).join('')}</tr>`).join('')}</tbody></table><p class="fhint">Booking request SMS stays on so you never miss a reply deadline.</p></section>
   <section class="pnl"><div class="ph2">${ic('clock',20,2)}Activity log</div>${O.audit.length?O.audit.slice(0,8).map(a=>`<div class="srow"><div><span class="l">${sd(new Date(a.at))}, ${tm(a.at)} · ${esc(a.by)}</span><b style="font-size:14px;font-weight:600">${esc(a.what)}</b></div><span></span></div>`).join(''):'<p class="empty2">Changes you make show here for your records.</p>'}</section></div></div>`;
  $$('[data-n]').forEach(i=>i.addEventListener('change',()=>{const [k,c]=i.dataset.n.split('.');O.notify[k]={...N[k],...(O.notify[k]||{}),[c]:i.checked?1:0};saveO();toast('Saved')}));
  $('[data-bank]').addEventListener('click',bankDlg);
  $('[data-gst]').addEventListener('click',()=>dlg('Add GSTIN',`<p>Add your GSTIN to get tax invoices for Broopi's commission and claim input credit.</p><label class="fl"><span class="lb">GSTIN</span><span class="inp"><input id="gi" maxlength="15" placeholder="29ABCDE1234F1Z5" style="text-transform:uppercase"></span></label>`,()=>{const v=$('#gi').value.trim().toUpperCase();if(!/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/.test(v))return 'Enter a valid 15-character GSTIN.';log('Added GSTIN '+v.slice(0,4)+'•••');toast('GSTIN sent for verification.')}, 'Save'));
  $('[data-inv]').addEventListener('click',()=>dlg('Request access for a helper',`<label class="fl"><span class="lb">Name</span><span class="inp"><input id="hn" maxlength="40"></span></label><label class="fl"><span class="lb">Mobile number</span><span class="inp"><input id="hp" inputmode="tel" maxlength="12" placeholder="98765 43210"></span></label>
    <div class="rsn2">${[['Manager','Bookings, calendar and guest messages'],['Caretaker','Check-ins and guest messages'],['Accountant','Earnings, payouts and statements only']].map(([r,d],i)=>`<label><input type="radio" name="hr" value="${r}|${d}" ${i?'':'checked'}><span><b>${r}</b><br><small style="color:var(--muted)">${d}</small></span></label>`).join('')}</div>`,()=>{
    const n=$('#hn').value.trim(),p=$('#hp').value.replace(/\D/g,'');if(n.length<2)return 'Enter their name.';if(!/^[6-9]\d{9}$/.test(p))return 'Enter a valid 10-digit mobile number.';const [r,d]=$('input[name=hr]:checked').value.split('|');
    O.team.push({n,ph:`${p.slice(0,5)} •• •• ${p.slice(-2)}`,role:r,sc:d,st:'Waiting for Broopi'});log(`Requested access for ${n} as ${r}`);saveO();VIEWS.settings();toast(`Request sent. ${n} gets access after Broopi approves.`)},'Send request'));
  $$('[data-rm]').forEach(b=>b.addEventListener('click',()=>{const t=O.team[+b.dataset.rm];O.team.splice(+b.dataset.rm,1);log(`Removed ${t.n} (${t.role})`);saveO();VIEWS.settings();toast(`${t.n} no longer has access.`)}));
  $('[data-osup]')?.addEventListener('click',()=>{goThread='osupport'});
  $('[data-pw]').addEventListener('click',()=>dlg('Change password',['c0:Current password:current-password','c1:New password:new-password','c2:Repeat new password:new-password'].map(x=>x.split(':')).map(([i,l,ac])=>`<label class="fl"><span class="lb">${l}</span><span class="inp"><input id="${i}" type="password" autocomplete="${ac}" maxlength="64"></span></label>`).join(''),()=>{
    if(B.pwHash($('#c0').value)!==B.ownerUser().pw)return 'Your current password is not right.';const m=B.pwBad($('#c1').value,$('#c2').value);if(m)return m;
    B.saveOwner(u.id,{pw:B.pwHash($('#c1').value)});log('Changed the login password');toast('Password changed.')},'Change password'))};
function bankDlg(){dlg('Change payout account',`<p>For your safety we confirm it's you with a one-time code, then send ₹1 to the new account.</p>
  <label class="fl"><span class="lb">Account holder name</span><span class="inp"><input id="bh" maxlength="60" value="${esc(O.bank.holder)}"></span></label>
  <div class="two2"><label class="fl"><span class="lb">Account number</span><span class="inp"><input id="ba" inputmode="numeric" maxlength="18"></span></label><label class="fl"><span class="lb">IFSC</span><span class="inp"><input id="bi" maxlength="11" placeholder="HDFC0001234" style="text-transform:uppercase"></span></label></div>`,()=>{
  const h=$('#bh').value.trim(),a=$('#ba').value.replace(/\D/g,''),i=$('#bi').value.trim().toUpperCase();
  if(h.length<3)return 'Enter the account holder name.';if(a.length<9||a.length>18)return 'Account numbers have 9 to 18 digits.';if(!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(i))return 'Enter a valid 11-character IFSC, like HDFC0001234.';
  dlg('Enter the code',`<p>We sent a 6-digit code to ${esc(u.phone||'your mobile')}. Demo code: <b>123456</b></p><label class="fl"><span class="lb">6-digit code</span><span class="inp"><input id="bc" inputmode="numeric" maxlength="6" autocomplete="one-time-code"></span></label>`,()=>{
    if($('#bc').value.trim()!=='123456')return 'That code is not right. Try 123456.';
    const BN={HDFC:'HDFC Bank',ICIC:'ICICI Bank',SBIN:'State Bank of India',UTIB:'Axis Bank',KKBK:'Kotak Mahindra Bank',CNRB:'Canara Bank'};
    O.bank={bank:BN[i.slice(0,4)]||i.slice(0,4)+' Bank',last:a.slice(-4),holder:h,ifsc:i,st:'Verifying'};log(`Changed payout account to •••• ${a.slice(-4)} (verifying)`);saveO();route();toast('New account added. Payouts resume once the ₹1 test deposit is confirmed.')},'Verify');return false},'Continue')}

/* reports (owner) */
VIEWS.reports=()=>{const el=fresh(),win=30,live=LIVE;
  const occ=(id,n)=>{let k=0;for(let i=1;i<=n;i++)if(dayInfo(id,D(-i),BK).t==='book')k++;return Math.round(k/n*100)};
  const y0=new Date(today.getFullYear(),0,1),done=BK.filter(b=>['Upcoming','In stay','Completed'].includes(b.status));
  const earn=id=>done.filter(b=>b.p===id&&b.ci>=y0).reduce((a,b)=>a+b.m.net,0),nightsOf=id=>done.filter(b=>b.p===id&&b.ci>=y0).reduce((a,b)=>a+b.n,0);
  const resp=BK.filter(b=>['Upcoming','In stay','Completed','Declined'].includes(b.status)&&!b.own),dec=BK.filter(b=>b.status==='Declined').length,cx=BK.filter(b=>b.status==='Cancelled');
  const adr=(()=>{const n=done.reduce((a,b)=>a+b.n,0);return n?Math.round(done.reduce((a,b)=>a+b.m.q.base,0)/n):0})();
  const months=[...Array(6)].map((_,i)=>new Date(today.getFullYear(),today.getMonth()-5+i,1)),bm=months.map(m=>BK.filter(b=>b.ci>=m&&b.ci<new Date(m.getFullYear(),m.getMonth()+1,1)&&['Upcoming','In stay','Completed'].includes(b.status)).length),mx=Math.max(1,...bm);
  const bar=(l,v,max,t)=>`<div><span>${l}</span><i style="width:${Math.max(2,v/Math.max(1,max)*100)}%"></i><em>${t}</em></div>`;
  el.innerHTML=`<div class="kp4">${[['bars',`${Math.round(live.reduce((a,p)=>a+occ(p.id,win),0)/Math.max(1,live.length))}%`,'Occupancy, last 30 days','k1'],['calchk',done.filter(b=>b.ci>=y0).length,`Stays in ${today.getFullYear()}`,'k2'],['rupee',inr(adr),'Average nightly price','k3'],['x',cx.length+dec,'Cancelled or declined','k4']]
     .map(([i,v,l,c])=>`<div class="kp ${c}"><span class="ki">${ic(i,22,2)}</span><b>${v}</b><span>${l}</span></div>`).join('')}</div>
   <div class="g2"><section class="pnl"><h2 class="h2s">${ic('bars',19,2)}Occupancy by property</h2><div class="rbl">${live.map(p=>bar(esc(p.s.n),occ(p.id,win),100,`${occ(p.id,win)}% · ${occ(p.id,90)}% in 90 days`)).join('')}</div><p class="fhint">Booked nights ÷ nights in the period. Your own blocks and maintenance count as not booked.</p></section>
    <section class="pnl"><h2 class="h2s">${ic('rupee',19,2)}Earnings by property, ${today.getFullYear()}</h2><div class="rbl">${live.map(p=>bar(esc(p.s.n),earn(p.id),Math.max(...live.map(x=>earn(x.id))),`${inr(earn(p.id))} · ${nightsOf(p.id)} nights`)).join('')}</div><p class="fhint">After GST deduction, TDS and commission. Payout dates are on Earnings & Payouts.</p></section>
    <section class="pnl"><h2 class="h2s">${ic('calchk',19,2)}Stays by check-in month</h2><div class="mbar">${months.map((m,i)=>`<div><i style="height:${Math.max(4,bm[i]/mx*100)}%" title="${bm[i]} stays"></i><b>${bm[i]}</b><span>${m.toLocaleDateString('en-IN',{month:'short'})}</span></div>`).join('')}</div></section>
    <section class="pnl"><h2 class="h2s">${ic('timer',19,2)}Requests and cancellations</h2><div class="brk">
      <div><span>Requests you confirmed<small>Of requests answered in time</small></span><b>${resp.length?Math.round((resp.length-dec)/resp.length*100):100}%</b></div>
      <div><span>Requests you declined</span><b>${dec}</b></div>
      <div><span>Guest cancellations</span><b>${cx.filter(b=>(b.by||'Guest')==='Guest').length}</b></div>
      <div><span>Expired requests<small>Not answered within 24 hours</small></span><b>${BK.filter(b=>b.status==='Expired').length}</b></div></div>
      <button type="button" class="btn ghost" id="rcsv" style="margin-top:14px">${ic('doc',16,2.2)}Download report (CSV)</button></section></div>`;
  $('#rcsv').addEventListener('click',()=>{const rows=[['Property','Occupancy 30 days %','Occupancy 90 days %',`Earnings ${today.getFullYear()}`,'Nights']].concat(live.map(p=>[p.s.n,occ(p.id,30),occ(p.id,90),earn(p.id),nightsOf(p.id)]));
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n')],{type:'text/csv'}));a.download=`broopi-owner-report-${iso(today)}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('Report downloaded.')})};

/* dialog helper */
const od=$('#od');
function dlg(title,body,onOk,btn='Save',cls=''){od.innerHTML=`<div class="odh"><h2 id="odT">${title}</h2><button type="button" class="dx" data-x aria-label="Close">${ic('x',20,2.4)}</button></div><form class="odb" novalidate>${body}<p class="oerr" hidden></p><button class="btn ${cls}" type="submit" style="min-height:50px">${btn}</button></form>`;
  if(!od.open)od.showModal();$('[data-x]',od).addEventListener('click',()=>od.close());
  const f=$('form',od),er=$('.oerr',od);f.addEventListener('submit',e=>{e.preventDefault();const r=onOk();if(typeof r==='string'){er.textContent=r;er.hidden=false}else if(r!==false)od.close()});
  setTimeout(()=>$('input:not([type=radio]),select,textarea',od)?.focus(),40)}
od.addEventListener('click',e=>{if(e.target===od)od.close()});

/* Broopi saved a change in another tab: show it here without a manual refresh */
addEventListener('storage',e=>{if(!['broopi-admin','broopi-trips','broopi-msgs'].includes(e.key))return;counts();const k=(location.hash.slice(1)||'home').split('/')[0];
  if(['home','bookings','earnings','reports','messages'].includes(k)&&!od.open&&$('#drw').hidden&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){const y=scrollY;if(k==='messages')goThread=lastTh;route();scrollTo(0,y)}});
shell();route();
}
}
