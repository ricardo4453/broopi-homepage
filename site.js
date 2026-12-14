{
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const U=id=>`img/${id}.jpg`;
const pic=(id,alt,extra='')=>`<img src="${U(id)}" alt="${esc(alt)}" loading="lazy" decoding="async"${extra}>`;
const P={
 pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
 shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 doc:'<path d="M14 3H6v18h12V7l-4-4z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
 chat:'<path d="M4 5h16v11H9l-5 4V5z"/><path d="M8 10h8M8 13h5"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 compare:'<rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/>',
 book:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9 15.5 2 2 4-4"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8L12 3z" fill="currentColor" stroke="none"/>',
 heart:'<path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.3 4.5 7.4 4.5c1.9 0 3.6 1 4.6 2.6 1-1.6 2.7-2.6 4.6-2.6 3.1 0 5.4 2.9 4.4 6.2C19.5 15.4 12 20 12 20z"/>',
 share:'<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/>',
 wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
 bed:'<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
 pool:'<path d="M2 19c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M8 15V6a2 2 0 0 1 4 0M14 15V6a2 2 0 0 1 4 0M8 9.5h6M8 12.5h6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.8.8 3 2.6 3.5 5.2"/>',
 bag:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 hearts:'<path d="M9.5 17.5S3.5 14 2.5 10.2C1.8 7.6 3.6 5.5 6 5.5c1.4 0 2.6.7 3.3 1.8"/><path d="M15 20s-5-3-6-6.3c-.7-2.2.9-4.2 3-4.2 1.3 0 2.4.7 3 1.7.6-1 1.7-1.7 3-1.7 2.1 0 3.7 2 3 4.2C20 17 15 20 15 20z"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
 receipt:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 desk:'<path d="M3 10h18M5 10v10M19 10v10M5 15h6"/><rect x="8" y="3" width="8" height="7" rx="1"/>',
 left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 nosmoke:'<path d="M3 14h13v4H3zM19 14v4M21 14v4M4 4l16 16"/>',
 paw:'<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 18c0-3 2-5 4-5s4 2 4 5-2 2-4 2-4 1-4-2z"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
 id:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h4"/>',
 party:'<path d="M4 20 9 7l8 8z"/><path d="M14 4v2M19 9h2M17 5l-1 1"/>',
 play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',pause:'<path d="M9 6v12M15 6v12"/>',
 ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
 fb:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
 li:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
 yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z"/>'
};
const ic=(n,s=22,w=1.9)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
let sid=0;
const stamp=(cls='stamp')=>{const id='sp'+(++sid);return `<svg class="${cls}" viewBox="0 0 200 200" role="img" aria-label="Broopi Verified seal"><defs><path id="${id}" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs><circle cx="100" cy="100" r="99" fill="#ffb23f"/><circle cx="100" cy="100" r="99" fill="none" stroke="#24104f" stroke-width="3" stroke-dasharray="2 6" opacity=".35"/><circle cx="100" cy="100" r="54" fill="#24104f"/><g class="ring"><text font-family="Unbounded, sans-serif" font-size="15" font-weight="600" fill="#24104f"><textPath href="#${id}" textLength="458" lengthAdjust="spacing">BROOPI VERIFIED · INSPECTED IN PERSON · </textPath></text></g><path d="m78 101 15 15 30-32" fill="none" stroke="#ffb23f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`};

/* ---------- sample data ---------- */
const TL={apartment:'Apartment',service:'Service apartment',villa:'Villa',holiday:'Holiday home'};
const CATS=[
 {k:'apartment',n:'Apartments',d:'Furnished homes for city stays',img:'1600607687939-ce8a6c25118c',alt:'Modern apartment living room'},
 {k:'service',n:'Service apartments',d:'Hotel-style service, room to live',img:'1582719478250-c89cae4dc85b',alt:'Serviced bedroom with wooden floors'},
 {k:'villa',n:'Villas',d:'Private pools and gardens for groups',img:'1580587771525-78b9dba3b914',alt:'Modern villa with a pool'},
 {k:'holiday',n:'Holiday homes',d:'Weekend getaways at the city edge',img:'1566073771259-6a8506099945',alt:'Wooden holiday home beside a pool'}];
const AREAS=[
 {n:'Koramangala',d:'Cafés, start-up offices and late-night food',p:2800,img:'1484154218962-a197022b5858',near:['Cafés and restaurants on 80 Feet Road','Start-up offices and co-working spaces','Short ride to HSR Layout and Indiranagar']},
 {n:'HSR Layout',d:'Quiet sectors close to Outer Ring Road',p:2600,img:'1505693416388-ac5ce068fe85',near:['Outer Ring Road tech parks','Neighbourhood parks and lakes','Short ride to Koramangala']},
 {n:'Whitefield',d:'Near ITPL and the eastern tech parks',p:3200,img:'1522708323590-d24dbb6b0267',near:['ITPL and nearby tech parks','Malls and hospitals in the area','Metro connections to the city']},
 {n:'Indiranagar',d:'100 Feet Road food, shopping and nightlife',p:2900,img:'1615874959474-d609969a20ed',near:['Restaurants and shops on 100 Feet Road','Metro station nearby','Short ride to MG Road']}];
const NEAR_DEFAULT=['Easy road access from the city','Shops and restaurants nearby','Exact directions shared after booking'];
const TRIPS=[
 {k:'work',n:'Work trips',tag:'Work-ready',ic:'bag',img:'1586023492125-27b2c045efd7',alt:'Bright studio with a work chair',d:'Fast Wi-Fi, a real desk and power backup, a short ride from the tech parks. Add your GSTIN for a company invoice.',pts:['Wi-Fi checked on site','GST invoice for your company','Near ORR, ITPL and Koramangala']},
 {k:'couple',n:'Couple getaways',tag:'Couple-friendly',ic:'hearts',img:'1615874959474-d609969a20ed',alt:'Warm boho bedroom',d:'Private homes with no shared spaces: quiet suites, pool villas and hill views. Check in together with valid ID.',pts:['Private, self-contained stays','Couple-friendly check-in','Pool villas and hill views']},
 {k:'friends',n:'Weekends with friends',tag:'Group-friendly',ic:'users',img:'1512917774080-9991f1c4c750',alt:'White villa with a private pool',d:'Big villas and holiday homes with pools, lawns and kitchens. See the price per person before you book.',pts:['Room for 6 to 10 guests','Pools, lawns and barbecues','Price per person shown']}];
const TRIP_TAG=Object.fromEntries(TRIPS.map(t=>[t.k,t.tag]));
const STAYS=[
 {id:'courtyard-2bhk-koramangala',trip:['work','couple'],n:'Courtyard 2BHK near Sony World',a:'Koramangala',t:'apartment',g:4,b:2,ba:2,p:3800,r:4.9,c:27,inst:true,img:'1502672260266-1c1ef2d93688',
  d:'A bright two-bedroom apartment on a quiet lane, with a plant-filled living room, a full kitchen and a work desk by the window. Cafés, gyms and the Sony World junction are a short walk away.'},
 {id:'lakeview-suite-hsr',trip:['work','couple'],n:'Lakeview serviced suite',a:'HSR Layout',t:'service',g:2,b:1,ba:1,p:2900,r:4.8,c:41,inst:true,img:'1631049307264-da0ec9d70304',
  d:'A calm one-bedroom suite with daily housekeeping, fresh linen and a kitchenette. Made for work trips and longer stays close to Outer Ring Road.'},
 {id:'palm-court-villa-whitefield',trip:['friends','couple'],n:'Palm Court pool villa',a:'Whitefield',t:'villa',g:8,b:4,ba:4,p:14500,r:4.9,c:12,inst:false,img:'1613490493576-7fde63acd811',
  d:'A four-bedroom villa with a private pool, a shaded deck and a large living space for families and groups. A caretaker lives on site and helps with check-in.'},
 {id:'studio-loft-indiranagar',trip:['work','couple'],n:'Studio loft off 100 Feet Road',a:'Indiranagar',t:'apartment',g:2,b:0,ba:1,p:2600,r:0,c:0,inst:true,img:'1586023492125-27b2c045efd7',
  d:'A compact studio with a sofa corner, a kitchenette and a proper bed, a short walk from the restaurants and shops of 100 Feet Road.'},
 {id:'teakwood-holiday-home',trip:['friends'],n:'Teakwood holiday home',a:'Kanakapura Road',t:'holiday',g:6,b:3,ba:3,p:8900,r:4.7,c:9,inst:false,img:'1600585154340-be6161a56a0c',
  d:'A three-bedroom weekend home with a garden, a barbecue corner and big windows onto the trees. An easy drive out of the city for a slower weekend.'},
 {id:'tech-park-1bhk-whitefield',trip:['work'],n:'Tech park serviced 1BHK',a:'Whitefield',t:'service',g:3,b:1,ba:1,p:3200,r:4.8,c:33,inst:true,img:'1618773928121-c32242e63f39',
  d:'A serviced one-bedroom with housekeeping, power backup and fast Wi-Fi, a short ride from the Whitefield tech parks.'},
 {id:'lakeside-garden-villa',trip:['friends'],n:'Lakeside garden villa',a:'Yelahanka',t:'villa',g:10,b:5,ba:5,p:16800,r:0,c:0,inst:false,img:'1600596542815-ffad4c1539a9',
  d:'A five-bedroom villa with a pool, a wide lawn and a caretaker, on the north side of the city towards the airport.'},
 {id:'nandi-hills-weekend-home',trip:['couple','friends'],n:'Nandi Hills weekend home',a:'Devanahalli',t:'holiday',g:6,b:3,ba:2,p:9500,r:4.9,c:16,inst:false,img:'1564013799919-ab600027ffc6',
  d:'A three-bedroom home with a pool and hill views, close to the Nandi Hills road for sunrise drives and quiet evenings.'}];
const GAL={apartment:['1600607687939-ce8a6c25118c','1484154218962-a197022b5858','1505693416388-ac5ce068fe85','1522708323590-d24dbb6b0267'],
 service:['1582719478250-c89cae4dc85b','1560448204-e02f11c3d0e2','1484154218962-a197022b5858','1505693416388-ac5ce068fe85'],
 villa:['1580587771525-78b9dba3b914','1560448204-e02f11c3d0e2','1505693416388-ac5ce068fe85','1600607687939-ce8a6c25118c'],
 holiday:['1566073771259-6a8506099945','1615874959474-d609969a20ed','1484154218962-a197022b5858','1560448204-e02f11c3d0e2']};
const AMEN={
 apartment:{Essentials:['Wi-Fi','Air conditioning in bedrooms','Washing machine','Power backup'],Kitchen:['Full kitchen','Refrigerator','Microwave','Water purifier'],Work:['Dedicated workspace','Desk chair'],Safety:['CCTV at building entrance','Fire extinguisher','First-aid kit']},
 service:{Essentials:['Wi-Fi','Air conditioning','Daily housekeeping','Power backup'],Kitchen:['Kitchenette','Refrigerator','Microwave'],Building:['Lift','Gym','24-hour security'],Safety:['Fire extinguisher','First-aid kit']},
 villa:{Outdoor:['Private pool','Garden and deck','Parking for 3 cars'],Essentials:['Wi-Fi','Air conditioning','Power backup','Washing machine'],Kitchen:['Full kitchen','Dining for 10'],Safety:['Caretaker on site','CCTV at gate','Fire extinguisher']},
 holiday:{Outdoor:['Garden','Barbecue area','Parking'],Essentials:['Wi-Fi','Power backup','Hot water'],Kitchen:['Full kitchen','Refrigerator'],Safety:['Caretaker on call','Fire extinguisher','First-aid kit']}};
const LOCS=['Bengaluru','Koramangala','HSR Layout','Whitefield','Indiranagar','Jayanagar','JP Nagar','Electronic City','Hebbal','Marathahalli','Yelahanka','Devanahalli','Kanakapura Road'];
const OFFERS=[
 {code:'FIRSTSTAY',v:'10% off',h:'Your first Broopi stay',p:'New customers. Up to ₹1,000 off, minimum 2 nights.',till:'Valid till 31 Jan 2027',pct:10,cap:1000,min:2},
 {code:'WEEKEND15',v:'15% off',h:'Weekend villa escapes',p:'Friday to Sunday stays at villas and holiday homes.',till:'Valid till 28 Feb 2027',pct:15,cap:3000,min:2},
 {code:'STAY7',v:'20% off',h:'Long stays for work',p:'Service apartments booked for 7 nights or more.',till:'Valid till 31 Mar 2027',pct:20,cap:6000,min:7}];
const KN={stays:'ವಾಸ್ತವ್ಯಗಳು',villas:'ವಿಲ್ಲಾಗಳು',sa:'ಸರ್ವೀಸ್ ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳು',hh:'ಹಾಲಿಡೇ ಹೋಮ್‌ಗಳು',offers:'ಆಫರ್‌ಗಳು',support:'ಸಹಾಯ',list:'ನಿಮ್ಮ ಆಸ್ತಿಯನ್ನು ಸೇರಿಸಿ',signin:'ಸೈನ್ ಇನ್',pill:'ಪ್ರತಿ ವಾಸ್ತವ್ಯವನ್ನು ಖುದ್ದಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',h1:'ಬೆಂಗಳೂರಿನಲ್ಲಿ ಪರಿಶೀಲಿತ ವಾಸ್ತವ್ಯಗಳು',hsub:'ಕೆಲಸದ ಪ್ರವಾಸ, ದಂಪತಿಗಳ ವಿಹಾರ ಮತ್ತು ಸ್ನೇಹಿತರೊಂದಿಗೆ ವಾರಾಂತ್ಯಕ್ಕೆ. ಪ್ರತಿ ಮನೆಯನ್ನು ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸಿದೆ.',go:'ವಾಸ್ತವ್ಯಗಳನ್ನು ತೋರಿಸಿ',reserve:'ಕಾಯ್ದಿರಿಸಿ'};

/* ---------- toast ---------- */
let tT;
function toast(msg,code){const t=$('#toast');t.textContent=msg;if(code){const c=document.createElement('code');c.textContent=code;t.append(document.createElement('br'),c)}t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),4500)}

/* ---------- popovers ---------- */
let openP=null,skip=false;
function place(p,a){const par=p.offsetParent||document.body,pr=par.getBoundingClientRect(),ar=a.getBoundingClientRect(),w=p.offsetWidth;
 let x=Math.max(16,Math.min(ar.left,innerWidth-16-w)); p.style.left=(x-pr.left)+'px'; p.style.top=(ar.bottom-pr.top+10)+'px'}
function showP(p,a){if(openP&&openP!==p) hideP(); skip=true; setTimeout(()=>skip=false); p.hidden=false; openP=p; p._a=a; if(a) place(p,a); $$(`[data-pop="${p.id}"]`).forEach(b=>b.setAttribute('aria-expanded','true'))}
function hideP(){if(!openP) return; openP.hidden=true; $$(`[data-pop="${openP.id}"]`).forEach(b=>b.setAttribute('aria-expanded','false')); openP=null}
function toggleP(p,a){openP===p?hideP():showP(p,a)}
document.addEventListener('click',e=>{if(skip||!openP||!e.target.isConnected) return; if(openP.contains(e.target)||e.target.closest('[data-pop]')) return; hideP()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openP){const a=openP._a; hideP(); a?.focus()}});
addEventListener('resize',()=>{if(openP&&openP._a) place(openP,openP._a)});

/* ---------- calendar ---------- */
const pad=n=>String(n).padStart(2,'0'), iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=new Date(); today.setHours(0,0,0,0);
const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const fmtL=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const nightsOf=st=>st.ci&&st.co?Math.round((st.co-st.ci)/864e5):0;
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function Cal(el,st,o={}){
  const first=new Date(today.getFullYear(),today.getMonth(),1);
  let view=new Date(first); const bk=o.blocked||new Set();
  el.innerHTML=`<div class="ch"><button type="button" class="rb" data-nav="-1" aria-label="Previous month">${ic('left',18,2.2)}</button><b class="ct"></b><button type="button" class="rb" data-nav="1" aria-label="Next month">${ic('right',18,2.2)}</button></div><div class="cb"></div><div class="cf"><span class="cn"></span><button type="button" class="cc">Clear dates</button></div>`;
  function month(y,m){
    const off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();let h='<span></span>'.repeat(off);
    for(let d=1;d<=n;d++){const dt=new Date(y,m,d),t=dt.getTime(),past=dt<today,b=bk.has(t);
      const c=[(st.ci&&t===st.ci.getTime())||(st.co&&t===st.co.getTime())?'sel':'',st.ci&&st.co&&t>st.ci.getTime()&&t<st.co.getTime()?'in':'',t===today.getTime()?'td':'',b?'bk':''].join(' ');
      h+=`<button type="button" class="${c}" data-t="${t}" ${past||b?'disabled':''} aria-label="${dt.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}${b?', booked':''}">${d}</button>`}
    return `<div class="mo"><h4>${MN[m]} ${y}</h4><div class="wd"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div><div class="days">${h}</div></div>`}
  function draw(){
    const n=o.months?o.months():2;let h='';for(let i=0;i<n;i++){const v=new Date(view.getFullYear(),view.getMonth()+i,1);h+=month(v.getFullYear(),v.getMonth())}
    $('.cb',el).innerHTML=h; $('[data-nav="-1"]',el).disabled=view<=first;
    $('.ct',el).textContent=st.ci&&!st.co?'Select check-out date':'Select check-in date';
    const nn=nightsOf(st); $('.cn',el).textContent=nn?`${nn} night${nn>1?'s':''} · ${fmt(st.ci)} to ${fmt(st.co)}`:st.ci?'Now choose your check-out date':'Add dates for exact prices';
  }
  function blockedBetween(a,b){for(let t=a.getTime()+864e5;t<b.getTime();t+=864e5) if(bk.has(t)) return true; return bk.has(a.getTime())}
  el.addEventListener('click',e=>{
    const nv=e.target.closest('[data-nav]'); if(nv){view=new Date(view.getFullYear(),view.getMonth()+ +nv.dataset.nav,1);draw();return}
    if(e.target.closest('.cc')){st.ci=st.co=null;draw();o.onChange?.();return}
    const b=e.target.closest('button[data-t]'); if(!b||b.disabled) return; const d=new Date(+b.dataset.t);
    if(!st.ci||st.co||d<=st.ci){st.ci=d;st.co=null}
    else if(blockedBetween(st.ci,d)){toast('Some nights in that range are already booked. Please pick other dates.');st.ci=d;st.co=null}
    else st.co=d;
    draw(); o.onChange?.(!!st.co);
  });
  const mq=matchMedia('(min-width:720px)'); mq.addEventListener('change',()=>draw());
  return {draw,show(d){if(d) view=new Date(d.getFullYear(),d.getMonth(),1); draw()}};
}

/* ---------- guests ---------- */
function Guests(el,st,max,onChange){
  el.innerHTML=`<div class="gr"><div><b>Adults</b><small>Age 13 or above</small></div><div class="st"><button type="button" class="rb" data-g="ad:-1" aria-label="Fewer adults">&minus;</button><output></output><button type="button" class="rb" data-g="ad:1" aria-label="More adults">+</button></div></div>
  <div class="gr"><div><b>Children</b><small>Age 2 to 12</small></div><div class="st"><button type="button" class="rb" data-g="ch:-1" aria-label="Fewer children">&minus;</button><output></output><button type="button" class="rb" data-g="ch:1" aria-label="More children">+</button></div></div>
  <p>${max?`This stay allows up to ${max} guests.`:'Each stay shows its maximum guests. We check it again before you pay.'}</p>`;
  const out=$$('output',el);
  function draw(){out[0].textContent=st.ad;out[1].textContent=st.ch;const tot=st.ad+st.ch,cap=max||16;
    $('[data-g="ad:-1"]',el).disabled=st.ad<=1;$('[data-g="ch:-1"]',el).disabled=st.ch<=0;$('[data-g="ad:1"]',el).disabled=tot>=cap;$('[data-g="ch:1"]',el).disabled=tot>=cap}
  el.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b||b.disabled)return;const[k,v]=b.dataset.g.split(':');st[k]+=+v;draw();onChange?.()});
  draw(); return {draw};
}
const guestText=st=>{const n=st.ad+st.ch;return `${n} guest${n>1?'s':''}`};

/* ---------- wishlist + cards ---------- */
let W=new Set(); try{W=new Set(JSON.parse(localStorage.getItem('broopi-wish')||'[]'))}catch(_){}
const beds=s=>s.b?`${s.b} bedroom${s.b>1?'s':''}`:'Studio';
function card(s){return `<article class="sc"><a class="ph" href="listing.html?s=${s.id}" tabindex="-1" aria-hidden="true">${pic(s.img,'')}</a><span class="seal" title="Broopi Verified: documents checked and inspected in person">${ic('check',18,3)}</span><button class="heart" type="button" data-w="${s.id}" aria-pressed="${W.has(s.id)}" aria-label="Save ${esc(s.n)} to wishlist">${ic('heart',21,2)}</button>
 <div class="sb"><p class="kind">${TL[s.t]} · ${esc(s.a)}</p><h3><a href="listing.html?s=${s.id}">${esc(s.n)}</a></h3><p class="meta">${s.g} guests · ${beds(s)} · ${s.ba} bath${s.ba>1?'s':''}</p><p class="tags">${s.trip.map(k=>`<span>${TRIP_TAG[k]}</span>`).join('')}</p>
 <div class="pr"><span><b>${inr(s.p)}</b> a night</span>${s.c?`<em>${ic('star',14)}${s.r}</em>`:'<em class="new">New</em>'}</div></div></article>`}
document.addEventListener('click',e=>{const h=e.target.closest('[data-w]');if(!h)return;e.preventDefault();const id=h.dataset.w,s=STAYS.find(x=>x.id===id);
  if(W.has(id)){W.delete(id);toast('Removed from your wishlist')}else{W.add(id);toast(`Saved ${s?s.n:'this stay'} to your wishlist`)}
  $$(`[data-w="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',W.has(id)));try{localStorage.setItem('broopi-wish',JSON.stringify([...W]))}catch(_){}});

/* ---------- header, drawer, language, sign in ---------- */
let signed=false, afterSign=null;
function initHeader(){
  const menu=$('#staysMenu');
  menu.innerHTML=`<a href="index.html#featured" data-cat="all"><span class="mi">${ic('home')}</span><span>All stays<small>Every verified stay in Bengaluru</small></span></a>`+CATS.map(c=>`<a href="index.html#featured" data-cat="${c.k}">${pic(c.img,'')}<span>${c.n}<small>${c.d}</small></span></a>`).join('');
  $('#staysBtn').addEventListener('click',()=>toggleP(menu));
  const top=$('#top'),burger=$('#burger'),drawer=$('#drawer');
  addEventListener('scroll',()=>top.classList.toggle('sc',scrollY>8),{passive:true});
  const closeDrawer=()=>{drawer.hidden=true;burger.setAttribute('aria-expanded','false')};
  burger.addEventListener('click',()=>{const o=drawer.hidden;drawer.style.top=top.getBoundingClientRect().bottom+'px';drawer.hidden=!o;burger.setAttribute('aria-expanded',String(o))});
  drawer.addEventListener('click',e=>{if(e.target.closest('a,button')) closeDrawer()});
  $('#soc').innerHTML=[['ig','Instagram'],['fb','Facebook'],['li','LinkedIn'],['yt','YouTube']].map(([k,n])=>`<a href="#" aria-label="Broopi on ${n}">${ic(k,20)}</a>`).join('');
  /* language */
  const EN={};$$('[data-i]').forEach(el=>{if(!(el.dataset.i in EN))EN[el.dataset.i]=el.textContent});
  const setLang=l=>{$$('[data-i]').forEach(el=>{const k=el.dataset.i;el.textContent=(l==='kn'&&KN[k])||EN[k]});document.documentElement.lang=l;
    $$('.lEn').forEach(b=>b.setAttribute('aria-pressed',l!=='kn'));$$('.lKn').forEach(b=>b.setAttribute('aria-pressed',l==='kn'));try{localStorage.setItem('broopi-lang',l)}catch(_){}};
  $$('.lEn').forEach(b=>b.addEventListener('click',()=>setLang('en')));$$('.lKn').forEach(b=>b.addEventListener('click',()=>setLang('kn')));
  try{if(localStorage.getItem('broopi-lang')==='kn')setLang('kn')}catch(_){}
  /* sign in dialog */
  document.body.insertAdjacentHTML('beforeend',`<dialog id="signDlg" aria-labelledby="sdT"><div class="dh"><b id="sdT">Sign in or sign up</b><button class="dx" type="button" id="sdX" aria-label="Close">${ic('x',20,2.2)}</button></div><div class="db">
  <form id="s1"><h3>Welcome to Broopi</h3><p>We'll send you a one-time code. No password needed.</p><div class="seg" role="tablist"><button type="button" role="tab" aria-selected="true" id="sm">Mobile</button><button type="button" role="tab" aria-selected="false" id="se">Email</button></div>
  <div class="fl" id="sMob"><label for="sPhone">Mobile number</label><div class="pfx"><span>+91</span><input id="sPhone" inputmode="numeric" maxlength="10" autocomplete="tel-national"></div></div>
  <div class="fl" id="sMail" hidden><label for="sEmail">Email address</label><input id="sEmail" type="email" autocomplete="email"></div><p class="err" id="sErr"></p><button class="btn" type="submit">Send code</button></form>
  <form id="s2" hidden><h3>Enter your code</h3><p id="s2p">We sent a 6-digit code.</p><div class="otp" id="otp">${Array.from({length:6},(_,i)=>`<input inputmode="numeric" maxlength="1" aria-label="Digit ${i+1}" autocomplete="${i?'off':'one-time-code'}">`).join('')}</div>
  <button class="btn" type="submit">Verify and continue</button><div class="rs"><span>Demo: any 6 digits work</span><button type="button" id="resend" disabled>Resend in 30s</button></div></form></div></dialog>`);
  const dlg=$('#signDlg');let mode='m',rT;const digits=$$('#otp input');
  const open=()=>{$('#s1').hidden=false;$('#s2').hidden=true;$('#sErr').textContent='';dlg.showModal()};
  $$('.signin').forEach(b=>b.addEventListener('click',()=>{afterSign=null;open()}));
  $('#sdX').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  const setMode=m=>{mode=m;$('#sm').setAttribute('aria-selected',m==='m');$('#se').setAttribute('aria-selected',m==='e');$('#sMob').hidden=m!=='m';$('#sMail').hidden=m!=='e';$('#sErr').textContent=''};
  $('#sm').addEventListener('click',()=>setMode('m'));$('#se').addEventListener('click',()=>setMode('e'));
  $('#sPhone').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,''));
  digits.forEach((d,i)=>{d.addEventListener('input',()=>{d.value=d.value.replace(/\D/g,'').slice(-1);if(d.value&&digits[i+1])digits[i+1].focus()});d.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!d.value&&digits[i-1])digits[i-1].focus()})});
  $('#otp').addEventListener('paste',e=>{const t=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,6);if(!t)return;e.preventDefault();digits.forEach((d,i)=>d.value=t[i]||'');digits[Math.min(t.length,5)].focus()});
  const timer=()=>{let s=30;const b=$('#resend');b.disabled=true;clearInterval(rT);b.textContent=`Resend in ${s}s`;rT=setInterval(()=>{s--;if(s<=0){clearInterval(rT);b.disabled=false;b.textContent='Resend code'}else b.textContent=`Resend in ${s}s`},1000)};
  $('#resend').addEventListener('click',()=>{toast('A new code is on its way.');timer()});
  $('#s1').addEventListener('submit',e=>{e.preventDefault();const ph=$('#sPhone').value.trim(),em=$('#sEmail').value.trim();
    if(mode==='m'&&!/^[6-9]\d{9}$/.test(ph)){$('#sErr').textContent='Enter a valid 10-digit mobile number.';return}
    if(mode==='e'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){$('#sErr').textContent='Enter a valid email address.';return}
    $('#s2p').textContent=mode==='m'?`We sent a 6-digit code to +91 ${ph.slice(0,2)}••••••${ph.slice(-2)}.`:`We sent a 6-digit code to ${em}.`;
    $('#s1').hidden=true;$('#s2').hidden=false;digits.forEach(d=>d.value='');digits[0].focus();timer()});
  $('#s2').addEventListener('submit',e=>{e.preventDefault();if(digits.some(d=>!d.value)){toast('Enter all 6 digits of the code.');return}
    clearInterval(rT);dlg.close();signed=true;$$('.signin').forEach(b=>{b.textContent='My account';b.removeAttribute('data-i')});
    if(afterSign){const f=afterSign;afterSign=null;f()}else toast('You are signed in. Welcome to Broopi!')});
  B.requireSignIn=cb=>{if(signed){cb();return}afterSign=cb;open()};
}

window.B={$,$$,esc,inr,slug,U,pic,ic,stamp,TL,CATS,AREAS,TRIPS,TRIP_TAG,NEAR_DEFAULT,STAYS,GAL,AMEN,LOCS,OFFERS,toast,showP,hideP,toggleP,place,Cal,Guests,guestText,today,iso,fmt,fmtL,nightsOf,card,beds,initHeader,wished:id=>W.has(id)};
}
