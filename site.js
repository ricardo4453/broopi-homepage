{
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const inr2=n=>{const v=Math.round(n*100)/100;return (v<0?'−':'')+'₹'+Math.abs(v).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}; /* money with paise */
const U=id=>String(id).startsWith('data:')?id:`img/${id}.jpg`;
const pic=(id,alt,extra='')=>`<img src="${U(id)}" alt="${esc(alt)}" loading="lazy" decoding="async"${extra}>`;
const P={
 pause:'<path d="M9 5v14M15 5v14"/>',
 rupee:'<path d="M6 4h12M6 9h12M6 4h4a5 5 0 0 1 0 10H6l8 7"/>',bars:'<path d="M3 21h18M6 17v-5M11 17V6M16 17v-8M21 17v-3"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
 clip:'<path d="m21 11-8.6 8.6a5 5 0 0 1-7-7L14 4a3.3 3.3 0 0 1 4.7 4.7L10 17.3a1.7 1.7 0 0 1-2.4-2.4L15.5 7"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 ticket:'<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 6v12"/>',
 calchk:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/>',play:'<path d="M8 5.5v13l10.5-6.5z"/>',
 home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
 house:'<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
 villa:'<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M9.5 21v-4a2.5 2.5 0 0 1 5 0v4"/><path d="M8.5 11.5h.01M15.5 11.5h.01"/>',
 balloon:'<path d="M12 3a6 6 0 0 0-6 6c0 4 6 9 6 9s6-5 6-9a6 6 0 0 0-6-6z"/><path d="M10.5 18h3l-.5 3h-2z"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',
 heart:'<path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.3 4.5 7.4 4.5c1.9 0 3.6 1 4.6 2.6 1-1.6 2.7-2.6 4.6-2.6 3.1 0 5.4 2.9 4.4 6.2C19.5 15.4 12 20 12 20z"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.8.8 3 2.6 3.5 5.2"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4 4 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
 baby:'<circle cx="12" cy="13" r="8"/><path d="M12 5c0-1.5 1-2.2 2.2-2"/><path d="M9 12h.01M15 12h.01M9.5 16a3.5 3.5 0 0 0 5 0"/>',
 paw:'<circle cx="6.5" cy="10" r="2"/><circle cx="10" cy="5.5" r="2"/><circle cx="14" cy="5.5" r="2"/><circle cx="17.5" cy="10" r="2"/><path d="M8 18c0-3 2-5.5 4-5.5s4 2.5 4 5.5-2 2.2-4 2.2-4 .8-4-2.2z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 sliders:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
 map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 calplus:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
 calspark:'<rect x="3" y="5" width="15" height="16" rx="3"/><path d="M3 10h15M7 3v4M14 3v4"/><path d="M20 3v4M18 5h4"/>',
 calweek:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M7 14h10M7 17.5h6"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
 send:'<path d="M21 3 3 10.5l7.5 3L14 21z"/><path d="m10.5 13.5 4-4"/>',
 train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8.5 17 6 21M15.5 17l2.5 4M9 14h.01M15 14h.01"/>',
 plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7 .5L16 5.5c1-1 2.600-1.300 3.300-.8.600.7.200 2.300-.8 3.300L14 12.500l.5 7L13 21z"/><path d="m7.500 14.500-2 .3 3.700 3.700.3-2"/>',
 cross:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 trend:'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
 target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
 building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01M10 21v-3h4v3"/>',
 trees:'<path d="M7 21v-5M17 21v-4"/><path d="M7 16a4 4 0 0 1-3-6.5A4 4 0 0 1 7 3a4 4 0 0 1 3 6.5A4 4 0 0 1 7 16z"/><path d="M17 17a3.5 3.5 0 0 1-3-5.5A3.5 3.5 0 0 1 17 7a3.5 3.5 0 0 1 3 4.5A3.5 3.5 0 0 1 17 17z"/>',
 mountain:'<path d="m3 20 6.5-11 4 6.5L16 12l5 8z"/><circle cx="17" cy="6" r="2"/>',
 leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 14 10"/>',
 palm:'<path d="M12 21v-9"/><path d="M12 12c-1-4-5-5-8-4 3 0 5 2 5 2M12 12c1-4 5-5 8-4-3 0-5 2-5 2M12 12c-2-3-2-6 0-8 2 2 2 5 0 8"/><path d="M7 21h10"/>',
 cabin:'<path d="M3 11 12 4l9 7"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-5h4v5"/><path d="M16 6.5V3.5h2v4.5"/>',
 pool:'<path d="M2 19c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M8 15V6a2 2 0 0 1 4 0M14 15V6a2 2 0 0 1 4 0M8 9.5h6M8 12.5h6"/>',
 bag:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 wallet:'<path d="M4 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V7z"/><path d="M4 7l11-3v3"/><path d="M16 13.5h2"/>',
 tent:'<path d="M12 4 3 20h18z"/><path d="M9.5 20 12 15l2.5 5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/>',
 logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
 chat:'<path d="M4 5h16v11H9l-5 4V5z"/><path d="M8 10h8M8 13h5"/>',
 shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
 shieldo:'<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3z"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8L12 3z" fill="currentColor" stroke="none"/>',
 staro:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8L12 3z"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 share:'<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v8h14v-8"/>',
 grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
 photo:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 8"/>',
 bed:'<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.5" cy="11.5" r="2"/>',
 bath:'<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
 door:'<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><path d="M14 12h.01"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="m9 14.5-1.5 6.5L12 19l4.5 2-1.5-6.5"/>',
 snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
 car:'<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M5 12h14"/><circle cx="8" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/>',
 tv:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
 washer:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M8 6.5h.01M11 6.5h.01"/>',
 fridge:'<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 10h12M9 6v1.5M9 13v3"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 kitchen:'<path d="M7 21h10v-7H7z"/><path d="M7 14a4 4 0 0 1-1-7.8A4 4 0 0 1 12 4a4 4 0 0 1 6 2.2A4 4 0 0 1 17 14"/>',
 wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
 desk:'<path d="M3 10h18M5 10v10M19 10v10M5 15h6"/><rect x="8" y="3" width="8" height="7" rx="1"/>',
 sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
 gym:'<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
 grill:'<path d="M4 10h16a8 8 0 0 1-16 0z"/><path d="M8 17.5 6 21M16 17.5 18 21M9 6.5c0-1 1-1.2 1-2.5M13 6.5c0-1 1-1.2 1-2.5"/>',
 fire:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-9-1 2-2 3-3 3 0-2-1-4-1-4C7 8 6 11 6 15a6 6 0 0 0 6 6z"/>',
 aid:'<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M9 6V4h6v2M12 10v6M9 13h6"/>',
 dryer:'<path d="M14 9a5 5 0 1 0-5 5h5z"/><circle cx="9" cy="9" r="1.5"/><path d="M14 9h6v3h-6M11 14l-1 7h3l1-7"/>',
 water:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 lift:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 9 3-3 3 3M9 15l3 3 3-3"/>',
 nosmoke:'<path d="M3 14h13v4H3zM19 14v4M21 14v4M4 4l16 16"/>',
 ban:'<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
 doc:'<path d="M14 3H6v18h12V7l-4-4z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9.5 17h5"/>',
 chatq:'<path d="M4 5h16v11H9l-5 4V5z"/>',
 expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
 fb:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
 li:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
 yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z"/>'
};
const ic=(n,s=22,w=1.9)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||''}</svg>`;
const logo=(v='')=>`<a class="logo" href="index.html" aria-label="Broopi home"><img src="img/logo-text${v==='white'?'-white':''}.svg?v=58" alt="Broopi" width="2323" height="442"></a>`;

/* ---------- sample data ---------- */
const CATS=[
 {k:'all',n:'All Stays',i:'home'},{k:'views',n:'Amazing Views',i:'mountain'},{k:'farm',n:'Farm Stays',i:'leaf'},{k:'villa',n:'Villas',i:'villa'},
 {k:'resort',n:'Resorts',i:'palm'},{k:'cottage',n:'Cottages',i:'cabin'},{k:'pool',n:'Pool Stays',i:'pool'},{k:'family',n:'Family Stays',i:'users'},
 {k:'couple',n:'Couple Stays',i:'heart'},{k:'work',n:'Work Trips',i:'bag'},{k:'budget',n:'Budget Stays',i:'wallet'},{k:'unique',n:'Unique Stays',i:'tent'}];
const TYPES=[{k:'homes',n:'Homes',i:'house'},{k:'villa',n:'Villas',i:'palm'},{k:'apt',n:'Apartments',i:'building'},{k:'homestay',n:'Homestays',i:'home'},{k:'resort',n:'Resorts',i:'building'},{k:'cottage',n:'Cottages',i:'mountain'}];
const NEAR=[['Yelahanka','2.4 km away','building'],['Jakkur','3.1 km away','house'],['Hebbal','5.8 km away','trees'],['Thanisandra','5.9 km away','building'],['Manyata Tech Park','7.1 km away','building'],['RT Nagar','6.8 km away','pin'],['Hennur','7.6 km away','house'],['Kogilu','8.3 km away','building']];
const TRENDING=[['Koramangala','Cafés, start-ups and nightlife'],['Indiranagar','100 Feet Road food and shopping'],['Whitefield','Near ITPL and the tech parks'],['HSR Layout','Quiet sectors near Outer Ring Road']];
const GETAWAYS=[['Nandi Hills','Sunrise drives, 1 hour away'],['Devanahalli','Vineyards and resort villas'],['Kanakapura Road','Riverside cottages and pools'],['Kogilu','Farm stays and orchards']];
const AREAS=[
 {n:'Koramangala',d:'Cafés, start-up offices and late-night food',p:2800,img:'1484154218962-a197022b5858',near:['Cafés and restaurants on 80 Feet Road','Start-up offices and co-working spaces','Short ride to HSR Layout and Indiranagar']},
 {n:'HSR Layout',d:'Quiet sectors close to Outer Ring Road',p:2600,img:'1505693416388-ac5ce068fe85',near:['Outer Ring Road tech parks','Neighbourhood parks and lakes','Short ride to Koramangala']},
 {n:'Whitefield',d:'Near ITPL and the eastern tech parks',p:3200,img:'1522708323590-d24dbb6b0267',near:['ITPL and nearby tech parks','Malls and hospitals in the area','Metro connections to the city']},
 {n:'Indiranagar',d:'100 Feet Road food, shopping and nightlife',p:2900,img:'1615874959474-d609969a20ed',near:['Restaurants and shops on 100 Feet Road','Metro station nearby','Short ride to MG Road']}];
const LOCS=['Bengaluru','Koramangala','HSR Layout','Whitefield','Indiranagar','Yelahanka','Jakkur','Hebbal','Thanisandra','Manyata Tech Park','RT Nagar','Hennur','Kogilu','Devanahalli','Kanakapura Road','Electronic City','Marathahalli','JP Nagar','Jayanagar'];
/* what is near a stay: real positions from OpenStreetMap. Distances are worked out in a straight line from the centre of the area, because the exact address stays private until booking */
const APOS={'Koramangala':[12.9357,77.6241],'HSR Layout':[12.9116,77.6389],'Whitefield':[12.9705,77.75],'Indiranagar':[12.9733,77.6405],'Yelahanka':[13.1007,77.5963],'Devanahalli':[13.2484,77.7134],'Hebbal':[13.0382,77.5919],'Jakkur':[13.0785,77.6069],'Hennur':[13.0371,77.6414],'Kogilu':[13.1067,77.6174],'Thanisandra':[13.0522,77.6316],'Kanakapura Road':[12.8972,77.5712],'Manyata Tech Park':[13.0483,77.6211],'RT Nagar':[13.0227,77.5957],'Electronic City':[12.8497,77.665],'Marathahalli':[12.9553,77.6984],'JP Nagar':[12.9097,77.5866],'Jayanagar':[12.9293,77.5824]};
const PLACES={
 metro:[['Yeshwanthpur metro station',13.0233,77.5499],['Mantri Square Sampige Road metro station',12.9905,77.5707],['Jalahalli metro station',13.0394,77.5197],['Peenya metro station',13.0331,77.5332],['Sandal Soap Factory metro station',13.0147,77.554],['Benniganahalli metro station',12.9965,77.6685],['Krishnarajapura metro station',12.9999,77.6777],['Swami Vivekananda Road metro station',12.9859,77.6449],['Trinity metro station',12.973,77.617],['Halasuru metro station',12.9765,77.6267],['Cubbon Park metro station',12.981,77.5976],['BTM Layout metro station',12.9166,77.6081],['Hongasandra metro station',12.9021,77.6317],['Garudacharpalya metro station',12.9935,77.7037],['Nallurhalli metro station',12.9766,77.7249],['Hoodi metro station',12.9888,77.7113],['Indiranagar metro station',12.9783,77.6387],['MG Road metro station',12.9755,77.6068],['Central Silk Board metro station',12.9164,77.6219],['Kadugodi Tree Park metro station',12.9857,77.747],['Hopefarm Channasandra metro station',12.9873,77.7539],['Kundalahalli metro station',12.9776,77.7156],['Baiyappanahalli metro station',12.9908,77.6524],['Jayanagar metro station',12.9288,77.5803],['Yelachenahalli metro station',12.8974,77.5714],['Vajarahalli metro station',12.8771,77.5445],['Nagasandra metro station',13.048,77.5005],['Electronic City metro station',12.8565,77.6636],['Jayadeva Hospital metro station',12.9167,77.6]],
 rail:[['KSR Bengaluru railway station',12.9759,77.5654],['Yesvantpur Junction',13.0238,77.5508],['SMVT Bengaluru railway station',12.9997,77.6412],['Yelahanka Junction',13.105,77.5919],['Whitefield railway station',12.9957,77.7579],['Devanahalli railway station',13.2475,77.7054],['Krishnarajapuram railway station',13.0006,77.6743]],
 air:[['Kempegowda International Airport',13.1976,77.7075]],
 shop:[['Nexus Koramangala',12.9348,77.6113],['Phoenix Marketcity',12.9977,77.6966],['Phoenix Mall of Asia',13.0709,77.5903],['The Galleria Mall, Yelahanka',13.0943,77.5951],['MSR Elements Mall',13.0448,77.6265],['Nexus Shantiniketan',12.9897,77.7281],['Nexus Whitefield',12.9597,77.748],['Forum South Bengaluru',12.888,77.5629],['Orion Mall',13.011,77.5552],['1 MG Mall',12.9736,77.6204]],
 care:[["St. John's Medical College Hospital",12.9297,77.6184],['Manipal Hospital, Old Airport Road',12.9597,77.6492],['Manipal Hospital, Whitefield',12.9582,77.7454],['Manipal Hospital, Hebbal',13.051,77.5939],['Aster CMI Hospital',13.0546,77.5916],['Bangalore Baptist Hospital',13.0358,77.5895],['Apollo Hospital, Bannerghatta Road',12.8963,77.5983],['Cytecare Hospital',13.1186,77.6079],['Narayana Multispeciality Hospital, HSR',12.9082,77.6435],['Akash Hospital, Devanahalli',13.2328,77.7091],['Regal Hospital',13.083,77.6347],['Chinmaya Mission Hospital',12.9779,77.6462],['Vydehi Hospital',12.9769,77.7268]],
 work:[['Manyata Tech Park',13.0483,77.6211],['ITPL, Whitefield',12.9878,77.7372],['Bagmane Tech Park',12.9788,77.6589],['Electronic City Phase 1',12.8497,77.665],['Ecospace, Bellandur',12.9283,77.6812],['Embassy GolfLinks',12.9534,77.6443],['Aerospace Park',13.181,77.7241]],
 see:[['Cubbon Park',12.9743,77.5922],['Lalbagh',12.9483,77.58],['Hebbal Lake',13.0472,77.5867],['Jakkur Lake',13.0867,77.6117],['Yelahanka Lake',13.1121,77.5955],['Agara Lake',12.9202,77.6418],['Ulsoor Lake',12.9824,77.6192],['Nandi Hills',13.3701,77.6842],['Varthur Lake',12.9484,77.7393],['Rachenahalli Lake',13.0625,77.6124],['Turahalli Forest',12.8827,77.5257],['Bangalore Palace',12.9986,77.592],['Nagawara Lake',13.0448,77.6069],['Hennur Biodiversity Park',13.0355,77.6266],['Bannerghatta Zoo',12.8008,77.5745]]};
/* nearest n places of a kind: [name, km]. The first one always shows, the others only when they are within max km */
function nearest(area,kind,n=1,max=12){const p=APOS[area];if(!p)return [];const r=Math.PI/180,km=(a,b)=>{const x=(b[1]-a[1])*r*Math.cos((a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return Math.hypot(x,y)*6371};
  return PLACES[kind].map(x=>[x[0],km(p,[x[1],x[2]])]).filter(x=>x[0]!==area).sort((a,b)=>a[1]-b[1]).slice(0,n).filter((x,i)=>i?x[1]<=max:kind!=='metro'||x[1]<=20)}
const kmText=k=>k<.95?`${Math.max(100,Math.round(k*10)*100)} m`:k<9.95?`${k.toFixed(1)} km`:`${Math.round(k)} km`;
const NORTH=['Yelahanka','Jakkur','Hebbal','Hennur','Kogilu','Thanisandra','Devanahalli'];
const S=(id,kind,t,n,a,g,b,ba,p,r,c,img,tags,x={})=>({id,kind,t,n,a,g,b,ba,p,r,c,img,tags,...x});
const STAYS=[
 S('courtyard-2bhk-koramangala','Flat','apartment','Courtyard 2BHK near Sony World','Koramangala',4,2,2,3800,4.92,27,'1502672260266-1c1ef2d93688',['homes','apt','work','couple','family'],{fav:1,sh:1,inst:1,self:1,view:'Garden view',d:'A bright two-bedroom flat on a quiet lane, with a plant-filled living room, a full kitchen and a work desk by the window. Cafés, gyms and the Sony World junction are a short walk away.'}),
 S('lakeview-suite-hsr','Service apartment','service','Lakeview serviced suite','HSR Layout',2,1,1,2900,4.85,41,'1631049307264-da0ec9d70304',['homes','apt','work','couple'],{sh:1,inst:1,view:'Lake view',d:'A calm one-bedroom suite with daily housekeeping, fresh linen and a kitchenette. Made for work trips and longer stays close to Outer Ring Road.'}),
 S('palm-court-villa-whitefield','Villa','villa','Palm Court pool villa','Whitefield',8,4,4,14500,4.9,12,'1613490493576-7fde63acd811',['villa','pool','family','views'],{fav:1,view:'Pool view',d:'A four-bedroom villa with a private pool, a shaded deck and a large living space for families and groups. A caretaker lives on site and helps with check-in.'}),
 S('studio-loft-indiranagar','Studio','apartment','Studio loft off 100 Feet Road','Indiranagar',2,0,1,2600,0,0,'1586023492125-27b2c045efd7',['homes','apt','work','couple','budget','unique'],{inst:1,self:1,view:'City view',d:'A compact studio with a sofa corner, a kitchenette and a proper bed, a short walk from the restaurants and shops of 100 Feet Road.'}),
 S('teakwood-holiday-home','Cottage','holiday','Teakwood holiday home','Kanakapura Road',6,3,3,8900,4.7,9,'1600585154340-be6161a56a0c',['cottage','family','views'],{view:'Forest view',d:'A three-bedroom weekend home with a garden, a barbecue corner and big windows onto the trees. An easy drive out of the city for a slower weekend.'}),
 S('tech-park-1bhk-whitefield','Service apartment','service','Tech park serviced 1BHK','Whitefield',3,1,1,3200,4.8,33,'1618773928121-c32242e63f39',['homes','apt','work','budget'],{inst:1,self:1,view:'City view',d:'A serviced one-bedroom with housekeeping, power backup and fast Wi-Fi, a short ride from the Whitefield tech parks.'}),
 S('lakeside-garden-villa','Villa','villa','Lakeside garden villa','Yelahanka',10,5,5,16800,0,0,'1600596542815-ffad4c1539a9',['villa','pool','family'],{view:'Garden view',d:'A five-bedroom villa with a pool, a wide lawn and a caretaker, on the north side of the city towards the airport.'}),
 S('nandi-hills-weekend-home','Holiday home','holiday','Nandi Hills weekend home','Devanahalli',6,3,2,9500,4.9,16,'1564013799919-ab600027ffc6',['views','pool','couple','family','cottage'],{fav:1,sh:1,view:'Hill view',d:'A three-bedroom home with a pool and hill views, close to the Nandi Hills road for sunrise drives and quiet evenings.'}),
 S('airport-side-1bhk-yelahanka','Flat','apartment','Airport-side 1BHK with balcony','Yelahanka',3,1,1,2400,4.78,58,'1522708323590-d24dbb6b0267',['homes','apt','budget','work'],{inst:1,self:1,view:'City view',d:'A tidy one-bedroom flat with a balcony and a work table, 25 minutes from the airport. Handy for early flights and short work trips.'}),
 S('hebbal-lake-view-2bhk','Flat','apartment','Hebbal lake-view 2BHK','Hebbal',4,2,2,3600,4.88,22,'1600607687939-ce8a6c25118c',['homes','apt','views','family','work'],{sh:1,inst:1,view:'Lake view',d:'A modern two-bedroom flat looking over Hebbal Lake, with a full kitchen and quick access to the airport road and Manyata Tech Park.'}),
 S('garden-room-jakkur','Room','room','Private room with garden view','Jakkur',2,1,1,1600,4.81,64,'1615874959474-d609969a20ed',['homes','homestay','budget','couple'],{self:1,view:'Garden view',d:'A warm private room with an attached bathroom in a family home, looking onto a small garden. Breakfast can be arranged with the host.'}),
 S('garden-guest-suite-hennur','Guest suite','room','Garden guest suite','Hennur',2,1,1,2100,4.86,35,'1582719478250-c89cae4dc85b',['homes','homestay','couple','budget'],{fav:1,sh:1,inst:1,view:'Garden view',d:'A self-contained guest suite with its own entrance, wooden floors and a kitchenette, in a quiet lane off Hennur Main Road.'}),
 S('mango-orchard-farm-kogilu','Farm stay','farm','Mango orchard farm stay','Kogilu',8,3,3,7800,4.75,11,'1566073771259-6a8506099945',['farm','family','views','unique'],{view:'Orchard view',d:'A three-bedroom farmhouse in a mango orchard with a pool, open lawns and a bonfire area. Great for family weekends and get-togethers.'}),
 S('bright-studio-thanisandra','Flat','apartment','Bright studio near Manyata Tech Park','Thanisandra',2,0,1,2200,4.8,90,'1560448204-e02f11c3d0e2',['homes','apt','work','budget'],{inst:1,self:1,view:'City view',d:'A sunny studio with big windows, a work desk and a kitchenette, ten minutes from Manyata Tech Park.'}),
 S('vineyard-resort-villa-devanahalli','Resort villa','villa','Vineyard resort villa','Devanahalli',6,3,3,12500,4.93,19,'1580587771525-78b9dba3b914',['resort','pool','couple','villa'],{fav:1,sh:1,view:'Vineyard view',d:'A three-bedroom villa in a vineyard resort with a private plunge pool, resort dining and spa access on request.'}),
 S('riverside-pool-cottage-kanakapura','Cottage','holiday','Riverside pool cottage','Kanakapura Road',4,2,2,6800,4.7,14,'1512917774080-9991f1c4c750',['cottage','pool','couple','resort'],{view:'River view',d:'A two-bedroom cottage with a pool, a riverside walk and a quiet sit-out, an easy drive from south Bengaluru.'})];
const GAL={apartment:['1600607687939-ce8a6c25118c','1484154218962-a197022b5858','1505693416388-ac5ce068fe85','1522708323590-d24dbb6b0267','1560448204-e02f11c3d0e2','1502672260266-1c1ef2d93688'],
 service:['1582719478250-c89cae4dc85b','1560448204-e02f11c3d0e2','1484154218962-a197022b5858','1505693416388-ac5ce068fe85','1618773928121-c32242e63f39','1631049307264-da0ec9d70304'],
 villa:['1600596542815-ffad4c1539a9','1560448204-e02f11c3d0e2','1505693416388-ac5ce068fe85','1600607687939-ce8a6c25118c','1484154218962-a197022b5858','1613490493576-7fde63acd811'],
 holiday:['1566073771259-6a8506099945','1615874959474-d609969a20ed','1484154218962-a197022b5858','1560448204-e02f11c3d0e2','1505693416388-ac5ce068fe85','1600585154340-be6161a56a0c'],
 farm:['1600585154340-be6161a56a0c','1484154218962-a197022b5858','1615874959474-d609969a20ed','1505693416388-ac5ce068fe85','1560448204-e02f11c3d0e2','1566073771259-6a8506099945'],
 room:['1505693416388-ac5ce068fe85','1484154218962-a197022b5858','1631049307264-da0ec9d70304','1560448204-e02f11c3d0e2','1582719478250-c89cae4dc85b','1615874959474-d609969a20ed']};
const AM_IC={'Wi-Fi':'wifi','Air conditioning':'snow','Free parking':'car','Kitchen':'kitchen','Kitchenette':'kitchen','Pool':'pool','TV':'tv','Washing machine':'washer','Refrigerator':'fridge','Dedicated workspace':'desk','Power backup':'bolt','Caretaker':'user','Exterior security cameras':'camera','Hot water':'water','Lift':'lift','Daily housekeeping':'sparkle','Gym':'gym','Garden':'trees','Barbecue grill':'grill','Pets allowed':'paw','Hair dryer':'dryer','First-aid kit':'aid','Fire extinguisher':'fire','24-hour security':'shield','Smoke alarm':'fire','Bonfire area':'fire'};
const AMEN={
 apartment:{has:['Wi-Fi','Air conditioning','Kitchen','Washing machine','TV','Dedicated workspace','Power backup','Refrigerator','Lift','Free parking','Hot water','Smoke alarm','First-aid kit','Fire extinguisher'],not:['Pool','Hair dryer','Pets allowed']},
 service:{has:['Wi-Fi','Air conditioning','Daily housekeeping','TV','Kitchenette','Gym','Lift','Power backup','Refrigerator','Dedicated workspace','24-hour security','Fire extinguisher'],not:['Pool','Free parking','Pets allowed']},
 villa:{has:['Pool','Wi-Fi','Air conditioning','Free parking','Kitchen','TV','Garden','Barbecue grill','Caretaker','Washing machine','Power backup','Exterior security cameras','Fire extinguisher','First-aid kit'],not:['Lift','Dedicated workspace','Daily housekeeping']},
 holiday:{has:['Garden','Wi-Fi','Free parking','Kitchen','Barbecue grill','Caretaker','Hot water','Power backup','Pets allowed','Air conditioning','Fire extinguisher','First-aid kit'],not:['TV','Lift','Daily housekeeping']},
 farm:{has:['Garden','Pool','Free parking','Kitchen','Caretaker','Wi-Fi','Bonfire area','Barbecue grill','Pets allowed','Power backup','First-aid kit'],not:['Air conditioning','TV','Lift']},
 room:{has:['Wi-Fi','Air conditioning','TV','Hot water','Refrigerator','Dedicated workspace','Power backup','Smoke alarm','First-aid kit'],not:['Kitchen','Free parking','Pool']}};
const HOSTS=['Ananya','Rahul','Meera','Karthik','Divya','Suresh','Priya','Arjun'];
const OFFERS=[
 {code:'FIRSTSTAY',v:'10% off',h:'Your first Broopi stay',p:'New customers. Up to ₹1,000 off, minimum 2 nights.',till:'Valid till 31 Jan 2027',pct:10,cap:1000,min:2,fund:'Broopi'},
 {code:'WEEKEND15',v:'15% off',h:'Weekend villa escapes',p:'Friday to Sunday stays at villas, cottages and farm stays.',till:'Valid till 28 Feb 2027',pct:15,cap:3000,min:2,fund:'Shared 50/50'},
 {code:'STAY7',v:'20% off',h:'Long stays for work',p:'Homes and service apartments booked for 7 nights or more.',till:'Valid till 31 Mar 2027',pct:20,cap:6000,min:7,fund:'Owner'}];
const KN={allstays:'ಎಲ್ಲಾ ವಾಸ್ತವ್ಯಗಳು',homes:'ಮನೆಗಳು',villas:'ವಿಲ್ಲಾಗಳು',tour:'ನಗರ ಪ್ರವಾಸ',exp:'ಅನುಭವಗಳು',offers:'ಆಫರ್‌ಗಳು',list:'ನಿಮ್ಮ ಆಸ್ತಿಯನ್ನು ಸೇರಿಸಿ',
 h1a:'ಬೆಂಗಳೂರಿನಲ್ಲಿ',hsubm:'ಪ್ರತಿ ಬ್ರೂಪಿ ಮನೆಯನ್ನು ನಮ್ಮ ಸ್ಥಳೀಯ ತಂಡ ಖುದ್ದಾಗಿ ಭೇಟಿ ನೀಡಿ ಪರಿಶೀಲಿಸುತ್ತದೆ.',hsub:'ಪ್ರತಿ ಬ್ರೂಪಿ ಮನೆಯನ್ನು ನಮ್ಮ ಸ್ಥಳೀಯ ತಂಡ ಖುದ್ದಾಗಿ ಭೇಟಿ ನೀಡಿ ಪರಿಶೀಲಿಸುತ್ತದೆ. ಬುಕ್ ಮಾಡುವ ಮೊದಲು ದೃಢಪಡಿಸಿದ ಸೌಲಭ್ಯಗಳು, ಅನುಮೋದಿತ ಫೋಟೋಗಳು ಮತ್ತು ಪೂರ್ಣ ಬೆಲೆಯನ್ನು ಹೋಲಿಸಿ.',
 where:'ಎಲ್ಲಿ',cin:'ಚೆಕ್-ಇನ್',cout:'ಚೆಕ್-ಔಟ್',who:'ಯಾರು',find:'ವಾಸ್ತವ್ಯ ಹುಡುಕಿ',h1b:'ಪರಿಶೀಲಿಸಿದ ವಾಸ್ತವ್ಯಗಳು',eyebrow:'ಬ್ರೂಪಿ ಪರಿಶೀಲಿತ · ಬೆಂಗಳೂರು',t1:'ಖುದ್ದಾಗಿ ಭೇಟಿ ನೀಡಿ ಪರಿಶೀಲನೆ',t2:'ಮಾಲೀಕರ ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆ',t3:'ಸುರಕ್ಷಿತ UPI ಮತ್ತು ಕಾರ್ಡ್ ಪಾವತಿ',support:'ಸಹಾಯ',signin:'ಸೈನ್ ಇನ್',book:'ಈಗ ಬುಕ್ ಮಾಡಿ'};

/* ---------- toast ---------- */
let tT;
function toast(msg,code){const t=$('#toast');t.textContent=msg;if(code){const c=document.createElement('code');c.textContent=code;t.append(document.createElement('br'),c)}t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),4600)}

/* ---------- popovers ---------- */
let openP=null,skip=false;
function place(p,a){const par=p.offsetParent||document.body,pr=par.getBoundingClientRect(),ar=a.getBoundingClientRect(),w=p.offsetWidth;
 const al=p.dataset.align==='right'?ar.right-w:p.dataset.align==='center'?ar.left+ar.width/2-w/2:ar.left;
 const x=Math.max(16,Math.min(al,innerWidth-16-w)); p.style.left=(x-pr.left)+'px'; p.style.top=(ar.bottom-pr.top+12)+'px'}
function showP(p,a){const sw=!!(openP&&openP!==p&&innerWidth<=760); if(openP&&openP!==p) hideP(); if(sw){p.classList.add('swap');setTimeout(()=>p.classList.remove('swap'),250)} skip=true; setTimeout(()=>skip=false); p.hidden=false; openP=p; p._a=a; if(a) place(p,a);
 {const r=p.getBoundingClientRect(),over=r.bottom-innerHeight+16;if(!p.dataset.noscroll&&getComputedStyle(p).position!=='fixed'&&over>0)scrollBy({top:Math.min(over,r.top-90),behavior:'smooth'})}
 $$(`[data-pop="${p.id}"]`).forEach(b=>{b.setAttribute('aria-expanded','true');b.classList.add('on')}); p.dispatchEvent(new Event('popopen'))}
function hideP(){if(!openP) return; const p=openP; p.hidden=true; $$(`[data-pop="${p.id}"]`).forEach(b=>{b.setAttribute('aria-expanded','false');b.classList.remove('on')}); openP=null; p.dispatchEvent(new Event('popclose'))}
function toggleP(p,a){openP===p?hideP():showP(p,a)}
/* phones: while a bottom sheet is open, the page behind must not move (iOS Safari ignores overflow:hidden for touch).
   Touches outside the sheet are blocked; inside, only a part that can still scroll that way may move. */
{const SHEETS='#hpops .pop:not([hidden]),.search .pop:not([hidden]),#bCal:not([hidden]),.msx:not([hidden])',DLG='dialog[open]';let sx=0,sy=0;
 addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 addEventListener('touchmove',e=>{if(e.touches.length>1)return;const dlg=document.querySelector(DLG),open=dlg||(innerWidth<=760&&document.querySelector(SHEETS));if(!open)return;
  const sh=e.target.closest&&e.target.closest(dlg?DLG:SHEETS);if(!sh){e.preventDefault();return}
  const dx=e.touches[0].clientX-sx,dy=e.touches[0].clientY-sy,hz=Math.abs(dx)>Math.abs(dy);
  for(let el=e.target;el&&el!==sh.parentElement;el=el.parentElement){const cs=getComputedStyle(el);
   if(hz){if(el.scrollWidth>el.clientWidth+1&&/auto|scroll/.test(cs.overflowX))return}
   else if(el.scrollHeight>el.clientHeight+1&&/auto|scroll/.test(cs.overflowY)&&((dy>0&&el.scrollTop>0)||(dy<0&&el.scrollTop+el.clientHeight<el.scrollHeight-1)))return}
  e.preventDefault()},{passive:false})}
document.addEventListener('click',e=>{if(skip||!openP||!e.target.isConnected) return; if(openP.contains(e.target)||e.target.closest('[data-pop]')) return; hideP()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openP){const a=openP._a; hideP(); a?.focus?.()}});
addEventListener('resize',()=>{if(openP&&openP._a) place(openP,openP._a)});

/* ---------- dates ---------- */
const pad=n=>String(n).padStart(2,'0'), iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=new Date(); today.setHours(0,0,0,0);
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const addMonths=(d,n)=>new Date(d.getFullYear(),d.getMonth()+n,d.getDate());
const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const fmtL=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const nightsOf=st=>st.ci&&st.co?Math.round((st.co-st.ci)/864e5):0;
const range=st=>{if(!st.ci||!st.co)return '';const a=st.ci,b=st.co;return a.getMonth()===b.getMonth()?`${a.getDate()} – ${b.getDate()} ${b.toLocaleDateString('en-IN',{month:'short'})}`:`${fmt(a)} – ${fmt(b)}`};
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function Cal(el,st,o={}){
  const first=new Date(today.getFullYear(),today.getMonth(),1); let view=new Date(first); const bk=o.blocked||new Set();
  el.classList.add('calw');
  el.innerHTML=`<button type="button" class="cn p" data-nav="-1" aria-label="Previous month">${ic('left',18,2.4)}</button><button type="button" class="cn n" data-nav="1" aria-label="Next month">${ic('right',18,2.4)}</button><div class="cb"></div>`;
  const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  function month(y,m){
    const off=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();let h='<span></span>'.repeat(off);
    for(let d=1;d<=n;d++){const dt=new Date(y,m,d),t=dt.getTime(),past=dt<today,b=bk.has(t),ci=st.ci&&t===st.ci.getTime(),co=st.co&&t===st.co.getTime();
      const c=[ci||co?'sel':'',ci&&st.co?'s0':'',co?'s1':'',st.ci&&st.co&&t>st.ci.getTime()&&t<st.co.getTime()?'in':'',t===today.getTime()?'td':'',b?'bk':''].join(' ');
      h+=`<button type="button" class="${c}" data-t="${t}" ${past||b?'disabled':''} aria-label="${dt.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}${b?', booked':''}"><span>${d}</span></button>`}
    return `<div class="mo"><h4>${MN[m]} ${y}</h4><div class="wd">${WD.map(w=>`<span>${w}</span>`).join('')}</div><div class="days">${h}</div></div>`}
  function draw(){
    const n=o.months?o.months():2;let h='';for(let i=0;i<n;i++){const v=new Date(view.getFullYear(),view.getMonth()+i,1);h+=month(v.getFullYear(),v.getMonth())}
    $('.cb',el).innerHTML=h; $('[data-nav="-1"]',el).disabled=view<=first; o.onDraw?.()}
  function blockedBetween(a,b){for(let t=a.getTime();t<b.getTime();t+=864e5) if(bk.has(t)) return true; return false}
  el.addEventListener('click',e=>{
    const nv=e.target.closest('[data-nav]'); if(nv){view=new Date(view.getFullYear(),view.getMonth()+ +nv.dataset.nav,1);draw();return}
    const b=e.target.closest('button[data-t]'); if(!b||b.disabled) return; const d=new Date(+b.dataset.t);
    const lm=o.long?o.long():0;
    if(lm){const co=addMonths(d,lm);if(blockedBetween(d,co)){toast('Some nights in that stay are already booked. Try another move-in date.');return}st.ci=d;st.co=co}
    else if(!st.ci||st.co||d<=st.ci){st.ci=d;st.co=null}
    else if(blockedBetween(st.ci,d)){toast('Some nights in that range are already booked. Please pick other dates.');st.ci=d;st.co=null}
    else st.co=d;
    draw(); o.onChange?.(!!st.co);
  });
  return {draw,show(d){if(d) view=new Date(d.getFullYear(),d.getMonth(),1); draw()}};
}

/* ---------- guests ---------- */
const guestN=st=>st.ad+st.ch;
/* [parties, quiet hours]: one wording for the listing and the checkout */
const partyRule=s=>{const t=(s.rl&&s.rl.party)||(['villa','holiday','farm'].includes(s.t)?'Small get-togethers with the host\'s OK. Quiet hours 10 PM to 7 AM.':'No parties. Quiet hours after 10 PM.'),i=t.indexOf('. ');return i<0?[t,'']:[t.slice(0,i),t.slice(i+2).replace(/\.$/,'')]};
const guestText=st=>{const n=guestN(st);let t=`${n} guest${n>1?'s':''}`;if(st.inf)t+=`, ${st.inf} infant${st.inf>1?'s':''}`;if(st.pets)t+=', pet';return t};
function Guests(el,st,max,onChange,onDone){
  const row=(k,i,t,s)=>`<div class="gr" data-row="${k}"><i>${ic(i,24,1.8)}</i><span><b>${t}</b><small>${s}</small></span><div class="st"><button type="button" class="sm" data-g="${k}:-1" aria-label="Fewer ${t.toLowerCase()}">${ic('minus',16,2.6)}</button><output>0</output><button type="button" class="sp" data-g="${k}:1" aria-label="More ${t.toLowerCase()}">${ic('plus',16,2.6)}</button></div></div>`;
  el.innerHTML=`<div class="gh"><div class="gill" aria-hidden="true"><span>${ic('user',24,2)}</span><span>${ic('smile',24,2)}</span><span>${ic('paw',20,2)}</span></div><div><b>Who's joining the stay?</b><small>Add your travel squad</small></div></div>
  ${row('ad','users','Adults','Ages 13 or above')}${row('ch','smile','Children','Ages 2 – 12')}${row('inf','baby','Infants','Under 2')}
  <label class="gr pet"><i>${ic('paw',24,1.8)}</i><span><b>Pets</b><small>Bringing your furry friend?</small></span><input type="checkbox" class="sw" aria-label="Bringing a pet"></label>
  ${max?`<p class="gmax">This stay allows up to ${max} guests. Infants don't count.</p>`:''}
  <button type="button" class="btn gdone">${ic('check',18,2.8)}<span></span></button>`;
  const sw=$('.sw',el); sw.checked=!!st.pets;
  function draw(){const tot=guestN(st),cap=max||16;
    $$('[data-row]',el).forEach(r=>{const k=r.dataset.row;$('output',r).textContent=st[k];
      $('[data-g$=":-1"]',r).disabled=k==='ad'?st.ad<=1:st[k]<=0;$('[data-g$=":1"]',r).disabled=k==='inf'?st.inf>=5:tot>=cap});
    $('.gdone span',el).textContent=`Done (${tot} Guest${tot>1?'s':''})`}
  el.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b&&!b.disabled){const[k,v]=b.dataset.g.split(':');st[k]+=+v;draw();onChange?.()}
    if(e.target.closest('.gdone'))onDone?.()});
  sw.addEventListener('change',()=>{st.pets=sw.checked;onChange?.()});
  draw(); return {draw};
}

/* ---------- wishlist + cards ---------- */
let W=new Set(); try{W=new Set(JSON.parse(localStorage.getItem('broopi-wish')||'[]'))}catch(_){}
/* listing status, read from the Broopi admin (this preview keeps it in localStorage).
   Same rules as propStatus() in admin.js: only Published listings have passed verification and are live. */
function adminState(){try{return JSON.parse(localStorage.getItem('broopi-admin')||'{}')||{}}catch(_){return {}}}
function listingStatus(id){const A=adminState(),o=(A.prop||{})[id];if(o&&o.st)return o.st;
  if(id==='garden-room-jakkur')return ((A.onb||{})['ONB-2612-031']||{}).stage==='Approved'?'Published':'In verification';
  return id==='nandi-hills-weekend-home'?'Paused':'Published'}
const isVerified=s=>listingStatus(s.id)==='Published';
/* ---------- payment rules (Broopi Payment, Payout and Invoice Specification) ----------
   Two separate calculations from the owner's listed price:
   customer pays  = listed price + Broopi commission + GST on the stay + GST on the commission
   owner receives = listed price - GST deduction - TDS - Broopi commission
   Rates live in versioned rules that an authorised admin edits (store: broopi-pay). Each booking keeps the rule it was made with.
   All sums are done in paise and rounded once per line. The tax treatment is waiting for approval by Broopi's CA. */
/* client, 18 Dec: the price per day already includes Broopi's 10% commission. Guests pay that price + GST on it (5% or 18%, shown as
   CGST + SGST); the commission is 10% of the price, taken from the owner's earnings (₹1,254 → Broopi ₹125.40, owner ₹1,128.60).
   GST is not deducted again from the owner. TDS stays as in the payment specification until Broopi's CA confirms it. */
const PAY0={tax:[{v:'T1',at:0,thr:7500,lo:5,hi:18,cg:18,og:0,tds:2,sec:'',by:'Broopi payment specification, updated 18 Dec'}],com:[{v:'C1',at:0,rate:10,cust:0,own:1,by:'Broopi, 18 Dec: included in the price per day'}],co:{name:'Broopi Private Limited',addr:'#243/A, 3rd Block, Rajajinagar, Bangalore North, Bengaluru 560010, Karnataka, India',gstin:'29AALCB7195H1Z2',cin:'U52241KA2023PTC175308',email:'support@broopi.in'},ca:{}};
/* rules saved in this browser before 18 Dec still carry the old defaults for T1 and C1 */
const fix0=(L,k)=>L.map(x=>x.v===PAY0[k][0].v&&x.by==='Broopi payment specification'?{...x,...(k==='tax'?{og:0}:{cust:0,own:1})}:x);
let PC=null,PCR=null;
function payCfg(){let r='';try{r=localStorage.getItem('broopi-pay')||''}catch(_){}if(PC&&r===PCR)return PC;let o={};try{o=JSON.parse(r||'{}')||{}}catch(_){}
  PCR=r;return PC={tax:o.tax&&o.tax.length?fix0(o.tax,'tax'):PAY0.tax.map(x=>({...x})),com:o.com&&o.com.length?fix0(o.com,'com'):PAY0.com.map(x=>({...x})),co:{...PAY0.co,...Object.fromEntries(Object.entries(o.co||{}).filter(x=>x[1]))},ca:o.ca||{}}}
const savePay=c=>{try{localStorage.setItem('broopi-pay',JSON.stringify(c))}catch(_){}PC=null};
const ruleAt=(L,ts)=>L.filter(r=>r.at<=ts&&!r.off).sort((a,b)=>a.at-b.at).pop()||L[0];
function payRule(ts=Date.now()){const c=payCfg(),t=ruleAt(c.tax,ts),m=ruleAt(c.com,ts);return {tv:t.v,cv:m.v,thr:t.thr,lo:t.lo,hi:t.hi,cg:t.cg,og:t.og,tds:t.tds,sec:t.sec||'',com:m.rate,cust:m.cust,own:m.own}}
const pz=x=>Math.round(x*100),pct=(p,r)=>Math.round(p*Math.round(r*100)/1e4),add2=(...a)=>Math.round(a.reduce((x,y)=>x+y,0)*100)/100;
/* price a guest sees on cards and the map: listed price + Broopi commission, before GST */
const face=p=>{const r=payRule();return r.cust?(pz(p)+pct(pz(p),r.com))/100:p};
const CLEAN={}; /* no automatic cleaning fee: the owner's listed price covers the stay */
function quote(s,n,o,R=payRule(),units=1){if(!n)return null;
  const base=pz(s.p)*n*units,clean=pz(CLEAN[s.t]||0),list=base+clean,disc=o?Math.min(pct(base,o.pct),pz(o.cap)):0,rate=s.p<=R.thr?R.lo:R.hi,
    com=R.cust?pct(list,R.com):0,cgst=pct(com,R.cg),val=list-disc,gst=pct(val,rate),sub=val+com,
    od=!o?0:o.fund==='Owner'?disc:/50/.test(o.fund||'')?Math.round(disc/2):0,ob=list-od,ogst=R.og?pct(ob,rate):0,otds=pct(ob,R.tds),ocom=R.own?pct(list,R.com):0,r=x=>x/100;
  return {n,units,p:s.p,base:r(base),clean:r(clean),list:r(list),disc:r(disc),com:r(com),sub:r(sub),rate,taxable:r(val),gst:r(gst),cgst:r(cgst),total:r(sub+gst+cgst),offer:o||null,R,
    own:{list:r(list),od:r(od),base:r(ob),gst:r(ogst),tds:r(otds),com:r(ocom),net:r(ob-ogst-otds-ocom)}}}
/* owner's part of a booking; k < 1 when a cancelled stay was only partly refunded */
function ownShare(q,k=1){const f=x=>Math.round(x*100*k)/100,o=q.own,d={list:f(o.list),od:f(o.od),base:f(o.base),gst:f(o.gst),tds:f(o.tds),com:f(o.com)};d.net=add2(d.list,-d.od,-d.gst,-d.tds,-d.com);return d}
const nt=n=>`${n} night${n>1?'s':''}`;
/* [label, amount, kind] rows; every page prints these, so the same booking always shows the same lines */
function payLines(q,o={}){const L=[[`${o.p1||'Property price'}, ${nt(q.n)} × ${inr2(q.p)}${q.units>1?` × ${q.units} units`:''}`,q.base]];
  if(q.clean)L.push(['Cleaning fee',q.clean]);if(q.com)L.push([`${o.fee||'Broopi commission'} (${q.R.com}%)`,q.com]);if(q.disc)L.push([`${o.code||(q.offer||{}).code||'Offer'} discount`,-q.disc,'dc']);
  L.push(['Subtotal before GST',q.sub,'psub'],[`Accommodation GST (${q.rate}%${o.base?` of ${inr2(q.taxable)}`:''})`,q.gst]);if(q.com)L.push([`GST on ${o.fee||'Broopi commission'} (${q.R.cg}%${o.base?` of ${inr2(q.com)}`:''})`,q.cgst]);
  L.push([o.tot||'Total (INR)',q.total,'tot']);return L}
/* short version for the stay page and checkout: one row for each kind of charge, taxes added together */
const taxOf=q=>add2(q.gst,q.cgst);
/* guest view (client, 18 Dec): Broopi's fee is part of the nightly price, and the taxes are one line split equally into
   CGST and SGST (5% = 2.5% + 2.5%, 18% = 9% + 9%). Only the owner and admin dashboards show the commission. Same totals as quote(). */
const stayAmt=q=>add2(q.base,q.com);
function nightLabel(q){const per=(pz(q.p)+(q.com?pct(pz(q.p),q.R.com):0))/100,u=q.units>1?` × ${q.units} units`:'';
  return Math.round(per*100)*q.n*(q.units||1)===pz(stayAmt(q))?`${nt(q.n)} × ${inr2(per)}${u}`:`${nt(q.n)}${u}`}
function gstSplit(q){const G=[];const put=(rate,amt,base)=>{if(!amt)return;const g=G.find(x=>x.rate===rate);if(g){g.amt=add2(g.amt,amt);g.base=add2(g.base,base)}else G.push({rate,amt,base})};
  put(q.rate,q.gst,q.taxable);if(q.com)put(q.R.cg,q.cgst,q.com);
  return G.map(g=>{const c=Math.round(pz(g.amt)/2)/100;return {...g,half:Math.round(g.rate*50)/100,c,s:add2(g.amt,-c)}})}
function guestLines(q,o={}){const L=[[nightLabel(q),stayAmt(q)]];if(q.clean)L.push(['Cleaning fee',q.clean]);if(q.disc)L.push([`${o.code||(q.offer||{}).code||'Offer'} discount`,-q.disc,'dc']);
  L.push(['Taxes',taxOf(q)]);if(o.split)gstSplit(q).forEach(g=>L.push([`CGST ${g.half}%`,g.c,'sb'],[`SGST ${g.half}%`,g.s,'sb']));
  L.push([o.tot||'Total payable (INR)',q.total,'tot']);return L}
const sumLines=(q,o={})=>guestLines(q,o);
function ownLines(q,k=1,o={}){const d=ownShare(q,k),L=[[`Owner-listed price${k===1?`, ${nt(q.n)} × ${inr2(q.p)}`:' (share kept after refund)'}`,d.list]];
  if(d.od)L.push(['Less owner-funded discount',-d.od,'neg']);if(q.R.own)L.push([`Less Broopi commission (${q.R.com}%)`,-d.com,'neg'],['Owner earnings',add2(d.list,-d.od,-d.com),'psub']);
  if(q.R.og)L.push([`Less GST deduction (${q.rate}% of ${inr2(d.base)})`,-d.gst,'neg']);L.push([`Less TDS (${q.R.tds}% of ${inr2(d.base)})`,-d.tds,'neg']);
  (o.adj||[]).forEach(a=>L.push([`Adjustment: ${a.l}`,a.a,a.a<0?'neg':'']));L.push([o.tot||'Net owner payout',add2(d.net,...(o.adj||[]).map(a=>a.a)),'tot']);return L}
const lineHTML=(L,tag='span',tot='tot')=>L.map(([l,a,c])=>`<div${c?` class="${c==='tot'?tot:c}"`:''}><span>${esc(l)}</span><${tag} class="amt">${inr2(a)}</${tag}></div>`).join('');

/* ---------- settlements and refunds (Broopi Admin Payments, Settlements & Refunds Specification) ----------
   Broopi staff enter the real transfers by hand in the admin dashboard. The records live once, in the admin store:
   po = owner payouts by booking, rf = refunds by record number. Owner and guest pages only read them.
   Nothing becomes Paid or Refunded by itself: a calculated payout is a Draft until staff record the transfer. */
const PAYST={Draft:'n','Pending approval':'a',Approved:'b',Processing:'b','Partly paid':'a',Paid:'g',Failed:'r',Reversed:'r','On hold':'a',Pending:'n'};
const RFST={'Not started':'n','Pending approval':'a',Approved:'b',Processing:'b','Partially refunded':'a',Refunded:'g',Failed:'r',Reversed:'r',Rejected:'r','On hold':'a'};
const XFER=['UPI','Bank transfer (NEFT)','Bank transfer (IMPS)','Bank transfer (RTGS)','Other'];
const ownSt=st=>['Draft','Pending approval','Approved'].includes(st)?'Pending':st; /* internal steps stay internal */
const hnum=x=>{let h=0;for(const c of String(x))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)},dOf=x=>new Date(x+'T00:00');
/* h: {net, own (made in this browser, so never sample data), hold, nb (no bank account), fail} */
function payoutOf(id,ci,h={},po){const o=(po||adminState().po||{})[id],due=addDays(ci,1),old=!h.own&&!h.nb&&due<addDays(today,-6);
  const tr=(st,ref)=>({amt:h.net||0,date:iso(due),method:XFER[hnum(id)%3],ref,st}),d={no:'PO-'+String(id).slice(4),due,st:'Draft',why:'',adj:[],pays:[],hist:[],appr:null};
  if(o&&o.pays)Object.assign(d,o);
  else if(o)Object.assign(d,{st:o.st==='Pending'?'Pending approval':o.st,why:o.why||'',pays:o.ref?[{...tr('Paid',o.ref),date:iso(new Date(o.at||due))}]:[],hist:(o.hist||[]).map(x=>({at:x.at,st:x.st==='Pending'?'Pending approval':x.st}))});
  else if(old)Object.assign(d,h.fail?{st:'Failed',why:h.fail,pays:[tr('Failed','')]}:{st:'Paid',sample:1,pays:[tr('Paid',`SAMPLE${String(id).replace(/\D/g,'').slice(0,10)}`)]});
  else if(h.hold)Object.assign(d,{st:'On hold',why:h.hold});
  const l=d.pays[d.pays.length-1]||{};d.net=add2(h.net||0,...d.adj.map(a=>a.a));d.paid=add2(...d.pays.filter(x=>x.st==='Paid').map(x=>x.amt));d.bal=add2(d.net,-d.paid);
  d.ref=l.ref||'';d.method=l.method||'';d.date=l.date||'';d.at=d.paid&&d.date?+dOf(d.date):0;return d}

/* refunds */
const POLICY={100:'Full refund: cancelled before 2 PM the day before check-in',50:'50% refund: cancelled later, but before check-in',0:'No refund: after check-in or no-show'};
const cxAt=b=>b.cancelAt?new Date(b.cancelAt).getTime():Math.max(b.created+6e4,Math.min(b.created+(6+hnum(b.id)%60)*36e5,Date.now()-(5+hnum(b.id)%50)*6e4,b.ci.getTime()-36e5));
const rfNo=(id,n)=>`RF-${String(id).slice(4)}${n>1?'-'+n:''}`;
/* amounts worked out the same way for calculated and saved records. eff = refund that counts in the accounts */
function rfSum(r){r.sent=add2(...r.pays.filter(x=>x.st==='Refunded').map(x=>x.amt));r.init=add2(...r.pays.filter(x=>['Processing','Refunded'].includes(x.st)).map(x=>x.amt));
  r.eff=r.appr.st==='Rejected'||(r.kind!=='Cancellation'&&r.appr.st!=='Approved')?0:r.final;r.left=add2(r.final,-r.sent);r.pct=r.paid?r.eff/r.paid*100:0;
  r.show=['Rejected','On hold'].includes(r.appr.st)?r.appr.st:r.st;r.open=r.eff>0&&r.st!=='Refunded';const l=r.pays[r.pays.length-1]||{};r.ref=l.ref||'';r.at2=l.at||0;r.method=l.method||'';return r}
/* refund record of a cancelled booking. b: {id,total,pct,by,at,reason,sample}. A new cancellation waits for staff to approve and send it */
function refundOf(b,rf){const no=rfNo(b.id),o=(rf||adminState().rf||{})[no],pct=b.pct??100,at=+b.at||Date.now(),amt=Math.round(b.total*pct)/100,done=b.sample&&Date.now()-at>3*864e5;
  const d={no,bk:b.id,kind:'Cancellation',by:{Guest:'Customer',Host:'Owner',You:'Owner',Broopi:'Broopi admin'}[b.by]||'Customer',at,reason:b.reason||'',pol:pct===100&&['Host','You','Broopi'].includes(b.by)?'Full refund: cancelled by the owner or Broopi':POLICY[pct]||`${pct}% refund`,paid:b.total,elig:amt,ded:0,final:amt,
    appr:{st:!amt?'Not needed':done?'Approved':'Pending',by:done&&amt?'Sample record':''},st:!amt?'Not started':done?'Refunded':'Pending approval',why:'',hist:[],pays:done&&amt?[{amt,at:at+864e5,method:'Original payment method',gw:'Payment gateway',ref:`SAMPLE${String(b.id).replace(/\D/g,'').slice(0,8)}R`,st:'Refunded'}]:[]};
  return rfSum({...d,sample:!!done&&!o,...o})}
const otherRefunds=(id,rf)=>Object.values(rf||adminState().rf||{}).filter(r=>r.bk===id&&r.kind!=='Cancellation').map(r=>rfSum({...r}));
const tripRefund=t=>refundOf({id:t.id,total:t.total,pct:t.refundPct||0,by:'Guest',at:new Date(t.cancelAt||t.at||Date.now()).getTime(),reason:t.reason,sample:t.sample||t.refundDone});
/* what the guest reads about a refund: no internal notes, names or proof */
function rfText(r){if(!r.final)return 'No refund under the policy';const a=inr2(r.final),dd=x=>dfull(new Date(x));
  return {Rejected:`Refund not approved${r.appr.why?': '+r.appr.why:''}`,Refunded:`Refund of ${inr2(r.sent)} sent on ${dd(r.at2)}`,Processing:`Refund of ${a} is on its way`,'Partially refunded':`${inr2(r.sent)} of ${a} refunded`,Failed:`Refund of ${a} did not go through. Broopi is sending it again`,Reversed:`Refund of ${a} came back. Broopi is sending it again`,'On hold':`Refund of ${a} is being reviewed`}[r.show]||`Refund of ${a} is pending, 5–7 working days`}

/* booking invoice and owner settlement statement: one layout for guests, owners and admin */
const CO_F=[['name','Legal company name'],['addr','Registered address'],['gstin','GSTIN'],['cin','CIN'],['email','Official email']];
const coMiss=()=>CO_F.filter(([k])=>!payCfg().co[k]).map(x=>x[1]);
function invNo(id){const t=trips(),i=t.findIndex(x=>x.id===id);if(i<0)return '';if(!t[i].inv){const m=Math.max(2000,...t.map(x=>+String(x.inv||'').split('/').pop()||0));t[i].inv=`BRP/26-27/${String(m+1).padStart(6,'0')}`;try{localStorage.setItem('broopi-trips',JSON.stringify(t))}catch(_){}}return t[i].inv}
const dfull=d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
function docHead(title,no,at){const c=payCfg().co,m=coMiss();
  return `${m.length?`<p class="pdraft"><b>Draft.</b> Not yet provided by Broopi: ${m.map(x=>x==='GSTIN'||x==='CIN'?x:x.toLowerCase()).join(', ')}.</p>`:''}<div class="pdh"><div><img src="${c.logo||'img/logo-text.svg?v=58'}" alt="Broopi">${c.name?`<p><b>${esc(c.name)}</b></p>`:''}<p>${[c.addr&&esc(c.addr),c.gstin&&'GSTIN '+esc(c.gstin),c.cin&&'CIN '+esc(c.cin),c.email&&esc(c.email)].filter(Boolean).join('<br>')}</p></div><div class="r"><h3>${title}</h3><p>${no}<br>${dfull(at)}</p></div></div>`}
const docRow=(l,r,b,a,c='')=>`<tr${c?` class="${c}"`:''}><td>${l}</td><td>${r}</td><td class="num">${b}</td><td class="num">${a}</td></tr>`;
const docKV=L=>`<div class="pdk">${L.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
/* d: {no,at,id,ref,method,paid,guest:{n,email,gst},stay,q,ci,co,guests,owner} ; cn: {amt,why,inv} for a credit note */
function invoiceDoc(d,cn){const q=d.q,R=q.R;
  return `<div class="pdoc">${docHead(cn?'Credit note':'Booking invoice',d.no,d.at)}
   ${docKV([['Billed to',`${esc(d.guest.gst?d.guest.gst.co:d.guest.n)}${d.guest.email?`<i>${esc(d.guest.email)}</i>`:''}${d.guest.gst?`<i>GSTIN ${esc(d.guest.gst.no)}</i>`:''}`],['Booking ID',d.id],['Property',`${esc(d.stay.n)}<i>${esc(d.stay.a)}, Bengaluru</i>`],['Stay',`${dfull(d.ci)} to ${dfull(d.co)}<i>${nt(q.n)} · ${esc(d.guests)}</i>`],['Payment reference',`${esc(d.ref||'Not available')}<i>${esc(d.method||'')}</i>`],[cn?'Against invoice':'Payment status',esc(cn?cn.inv:d.paid)]])}
   ${cn?`<table><thead><tr><th>Description</th><th></th><th></th><th class="num">Amount</th></tr></thead><tbody>${docRow(esc(cn.why),'','',inr2(-cn.amt))}${docRow('Total refunded (INR)','','',inr2(-cn.amt),'tot')}</tbody></table>`
   :`<table><thead><tr><th>Description</th><th>Rate</th><th class="num">Taxable value</th><th class="num">Amount</th></tr></thead><tbody>
    ${docRow(`Stay, ${nightLabel(q)}`,'','',inr2(stayAmt(q)))}${q.clean?docRow('Cleaning fee','','',inr2(q.clean)):''}${q.disc?docRow(`Discount ${esc((q.offer||{}).code||'')}`,'','',inr2(-q.disc)):''}
    ${gstSplit(q).map(g=>docRow('CGST',g.half+'%',inr2(g.base),inr2(g.c))+docRow('SGST',g.half+'%',inr2(g.base),inr2(g.s))).join('')}
    ${docRow('Total paid (INR)','','',inr2(q.total),'tot')}</tbody></table>`}
   <p class="pdn">Price rules ${R.tv} / ${R.cv}. SAC/HSN codes, place of supply and whether the owner and Broopi issue separate tax invoices are added after approval by Broopi's chartered accountant.</p></div>`}
/* transfers recorded by Broopi, printed on owner documents */
const xferDoc=L=>L.length?`<table><thead><tr><th>Transfer date</th><th>Method</th><th>Transaction reference</th><th class="num">Amount</th></tr></thead><tbody>${L.map(x=>docRow(dfull(dOf(x.date))+(x.st==='Paid'?'':`<small>${x.st}</small>`),esc(x.method),esc(x.ref||'Not available'),inr2(x.amt)).replace('<td class="num">','<td>')).join('')}</tbody></table>`:'';
/* one transfer that covers several bookings. d: {no,date,method,ref,owner,bank,items:[{id,stay,list,ded,adj,amt}]} */
function batchDoc(d){const t=k=>add2(...d.items.map(x=>x[k]));
  return `<div class="pdoc">${docHead('Batch settlement statement',esc(d.no),dOf(d.date))}${docKV([['Owner',esc(d.owner)],['Bank account',esc(d.bank||'Not added')],['Payment method',esc(d.method)],['Transaction reference',esc(d.ref||'Not available')]])}
   <table class="pcd"><thead><tr><th>Booking</th><th class="num">Listed price</th><th class="num">Deductions</th><th class="num">Adjustments</th><th class="num">Paid</th></tr></thead><tbody>${d.items.map(x=>`<tr><td>${x.id}<small>${esc(x.stay)}</small></td><td class="num" data-l="Listed price">${inr2(x.list)}</td><td class="num" data-l="Deductions">${inr2(x.ded)}</td><td class="num" data-l="Adjustments">${inr2(x.adj)}</td><td class="num" data-l="Paid">${inr2(x.amt)}</td></tr>`).join('')}<tr class="tot"><td>Total (INR)</td><td class="num" data-l="Listed price">${inr2(t('list'))}</td><td class="num" data-l="Deductions">${inr2(t('ded'))}</td><td class="num" data-l="Adjustments">${inr2(t('adj'))}</td><td class="num" data-l="Paid">${inr2(t('amt'))}</td></tr></tbody></table>
   <p class="pdn">For payout transparency. It does not replace a tax invoice or a TDS certificate. The GST and TDS treatment is waiting for approval by Broopi's chartered accountant.</p></div>`}
/* d: {id,stay,owner,q,k,ci,co,p (payoutOf record),bank} */
function statementDoc(d){const q=d.q,R=q.R,s=ownShare(q,d.k),p=d.p;
  return `<div class="pdoc">${docHead('Owner settlement statement','SS-'+String(d.id).slice(4),p.at||p.due)}
   ${docKV([['Owner',esc(d.owner)],['Booking ID',d.id],['Property',`${esc(d.stay.n)}<i>${esc(d.stay.a)}, Bengaluru</i>`],['Stay',`${dfull(d.ci)} to ${dfull(d.co)}<i>${nt(q.n)}</i>`],['Payout status',`${ownSt(p.st)}<i>${p.st==='Paid'?'Paid on '+dfull(p.at||p.due):'Due '+dfull(p.due)}</i>`],['Bank account',esc(d.bank||'Not added')]])}
   <table><thead><tr><th>Description</th><th>Rate</th><th class="num">Base</th><th class="num">Amount</th></tr></thead><tbody>
    ${docRow(d.k<1?'Owner-listed price (share kept after refund)':`Owner-listed price, ${nt(q.n)} × ${inr2(q.p)}`,'','',inr2(s.list))}${s.od?docRow('Less owner-funded discount','','',inr2(-s.od)):''}
    ${R.og?docRow('Less GST deduction',q.rate+'%',inr2(s.base),inr2(-s.gst)):''}${docRow(`Less TDS${R.sec?`, ${esc(R.sec)}`:'<small>Section to be confirmed by the CA</small>'}`,R.tds+'%',inr2(s.base),inr2(-s.tds))}${R.own?docRow('Less Broopi commission',R.com+'%',inr2(s.list),inr2(-s.com)):''}
    ${(p.adj||[]).length?p.adj.map(a=>docRow(`Adjustment: ${esc(a.l)}`,'','',inr2(a.a))).join(''):docRow(`Adjustments and refunds${d.k<1?`<small>Guest was refunded ${Math.round((1-d.k)*100)}%, already reflected above</small>`:''}`,'','',inr2(0))}
    ${docRow('Net payable to owner (INR)','','',inr2(add2(s.net,...(p.adj||[]).map(a=>a.a))),'tot')}</tbody></table>
   ${xferDoc(p.pays.filter(x=>['Paid','Reversed'].includes(x.st)))}
   <p class="pdn">Tax rule ${R.tv}, commission rule ${R.cv}. This statement is for payout transparency. It does not replace a tax invoice or a TDS certificate. The GST and TDS treatment is waiting for approval by Broopi's chartered accountant.</p></div>`}
/* the browser's print window saves the document as a PDF; the title becomes the file name */
function savePDF(name){const t=document.title;document.title=name.replace(/[\\/]/g,'-');addEventListener('afterprint',()=>{document.title=t},{once:true});print()}

/* Listing content is managed only by the Broopi team in the admin dashboard.
   syncStays() applies their edits (admin store: list = edited fields, newst = newly published homes) and the owner's current price. */
const STAYS0=STAYS.map(s=>({...s}));
const photosOf=id=>{try{return JSON.parse(localStorage.getItem('broopi-ph:'+id)||'null')}catch(_){return null}};
/* reviews written by guests after a completed stay (review.html). Private ones go to the host only */
function stayReviews(id){let a={};try{a=JSON.parse(localStorage.getItem('broopi-reviews')||'{}')||{}}catch(_){}
  return Object.entries(a).filter(([,r])=>r&&r.stay===id&&!r.priv&&r.stars).map(([b,r])=>({...r,b})).sort((x,y)=>y.at-x.at)}
/* Razorpay key ID from Broopi. It is the public half and is meant to be in the page; the key secret must never be here */
const RZP={key:'rzp_test_v0qEVktjZpZLxz',src:'https://checkout.razorpay.com/v1/checkout.js'};
function syncStays(){const A=adminState(),L=A.list||{};let OP={};try{OP=(JSON.parse(localStorage.getItem('broopi-owner')||'{}')||{}).price||{}}catch(_){}
  const mk=s0=>{const s={...s0,...(L[s0.id]||{})},ph=photosOf(s0.id);if(ph&&ph.length){s.ph=ph;s.img=ph[0]}
    s.p0=s0.p;s.base=s.p;if(OP[s.id])s.p=OP[s.id].wd;s.gp=face(s.p);
    const rv=stayReviews(s.id);s.sc=s.c||0;s.sr=s.r||0;if(rv.length){s.c=s.sc+rv.length;s.r=(s.sr*s.sc+rv.reduce((t,r)=>t+r.stars,0))/s.c}return s};
  STAYS.length=0;STAYS0.concat(A.newst||[]).forEach(s=>STAYS.push(mk(s)))}
syncStays();
const liveStays=()=>STAYS.filter(isVerified);
/* home page picks: listings the admin marked "Featured on home page"; until any are set, the Broopi Picks. Live listings only. */
function featuredStays(){const F=adminState().feat||{},set=STAYS.filter(s=>F[s.id]);return (set.length?set:STAYS.filter(s=>s.fav)).filter(isVerified)}
const beds=s=>s.b?`${s.b} bedroom${s.b>1?'s':''}`:'Studio';
const title=s=>`${s.kind} in ${s.a}`;
const rnum=s=>String(+s.r.toFixed(2));
const rating=s=>s.c?`${ic('star',14)}<b>${rnum(s)}</b> (${s.c} reviews)`:`${ic('star',14)}<b>New</b>`;
function card(s,n=0){return `<article class="card"><a class="cph" href="listing.html?s=${s.id}" tabindex="-1" aria-hidden="true">${pic(s.img,'')}</a>${s.fav?`<span class="fav">${ic('sparkle',13,2.4)}Broopi Pick</span>`:''}<button class="hrt" type="button" data-w="${s.id}" aria-pressed="${W.has(s.id)}" aria-label="Save ${esc(s.n)} to wishlist">${ic('heart',24,2)}</button>
 <h3><a href="listing.html?s=${s.id}">${esc(title(s))}</a>${isVerified(s)?`<span class="vf" title="Broopi Verified">${ic('shield',15,2.2)}</span>`:''}</h3><p class="cn2">${esc(s.n)}</p>
 <p class="crt">${rating(s)}${n?` <span>·</span> ${n} night${n>1?'s':''}`:''}</p><p class="cpr"><b>${inr(n?s.gp*n:s.gp)}</b> ${n?'total':'night'}</p></article>`}
const wishCb=[];
function setWish(id,on){on?W.add(id):W.delete(id);$$(`[data-w="${id}"]`).forEach(b=>b.setAttribute('aria-pressed',W.has(id)));try{localStorage.setItem('broopi-wish',JSON.stringify([...W]))}catch(_){}wishCb.forEach(f=>f())}
document.addEventListener('click',e=>{const h=e.target.closest('[data-w]');if(!h)return;e.preventDefault();const id=h.dataset.w,s=STAYS.find(x=>x.id===id);
  if(W.has(id)){setWish(id,false);toast('Removed from your wishlist')}else{setWish(id,true);toast(`Saved ${s?s.n:'this stay'} to your wishlist`)}});

/* ---------- user ---------- */
let user=null; try{user=JSON.parse(localStorage.getItem('broopi-user')||'null')}catch(_){}
const LAST='broopi-last';
const saveUser=u=>{if(!u&&user)try{const a=accts(),k=[user.phone,user.email].find(x=>x&&a[x]);k?localStorage.setItem(LAST,k):localStorage.removeItem(LAST)}catch(_){}user=u;try{u?localStorage.setItem('broopi-user',JSON.stringify(u)):localStorage.removeItem('broopi-user')}catch(_){}};
let afterSign=null;

/* ---------- header ---------- */
const NAV=[['allstays','All Stays','home','index.html#stays','all'],['homes','Homes','house','index.html#stays','homes'],['villas','Villas','villa','index.html#stays','villa'],['tour','City tour','pin','tours.html','']];
function headerHTML(o){
  const mid=o.mid!=null?o.mid:o.mini?`<a class="mini" href="index.html" aria-label="Change your search"><span>${ic('house',18,2)}<span id="mW">${esc(o.mini.where)}</span></span><span id="mD">${esc(o.mini.when)}</span><span id="mG">${esc(o.mini.who)}</span><i>${ic('search',18,2.6)}</i></a>`
   :`<nav class="nav" aria-label="Main">${NAV.map(([k,t,i,h,c],j)=>`<a class="nl" href="${h}" ${c&&c!=='exp'?`data-cat="${c}"`:''} ${(o.cur?k===o.cur:j===0)?'aria-current="page"':''}>${ic(i,20,1.9)}<span data-i="${k}">${t}</span></a>`).join('')}</nav>`;
  return `<div class="wrap bar">${logo()}${mid}
   <div class="acts"><a class="lyp" href="list-your-property.html">${ic('plus',18,2.4)}<span data-i="list">List Your Property</span></a>
    <button class="ib" type="button" id="wishBtn" data-pop="wishPop" aria-label="Wishlist" aria-expanded="false">${ic('heart',23,1.9)}<span class="cnt" id="wishCnt" hidden></span></button>
    <button class="ib" type="button" id="bellBtn" data-pop="bellPop" aria-label="Notifications" aria-expanded="false">${ic('bell',23,1.9)}<span class="dot" hidden></span></button>
    ${o.ext?`<button class="sib" type="button" id="signBtn" data-act="login" hidden>${ic('user',18,2.2)}<span data-i="signin">Sign in</span></button>`:''}
    <button class="me" type="button" id="meBtn" data-pop="mePop" aria-label="Account menu" aria-expanded="false"><span class="av" id="meAv"></span>${ic('down',16,2.6)}</button></div></div>
   <div class="pop mpop" id="mePop" data-align="right" hidden></div><div class="pop npop" id="bellPop" data-align="right" hidden></div><div class="pop npop" id="wishPop" data-align="right" hidden></div>`}
function tabsHTML(){const pg=(location.pathname.split('/').pop()||'index.html'),here=/^(index|search)\.html$|^$/.test(pg),cur=f=>pg===f?' aria-current="page"':'';
  const T=(i,t,attrs,extra='')=>`<button type="button" class="tab" ${attrs}>${ic(i,24,1.9)}${extra}<span>${t}</span></button>`;
  return `<nav class="tabs" id="tabs" aria-label="Quick links"><a class="tab" href="index.html"${here?' aria-current="page"':''}>${ic('search',24,2)}<span>Explore</span></a>`
   +T('heart','Wishlists','id="tWish" data-pop="wishPop" aria-label="Wishlists"','<span class="cnt" id="tWishCnt" hidden></span>')
   +`<a class="tab" href="trips.html"${cur('trips.html')}>${ic('bag',24,1.9)}<span>Trips</span></a><a class="tab" href="messages.html"${cur('messages.html')}>${ic('chat',24,1.9)}<span class="cnt" id="tMsgCnt" hidden></span><span>Messages</span></a>`
   +`<button type="button" class="tab" id="tMe" data-pop="mePop" aria-label="Account menu"><span class="tav" id="tAv"></span><span id="tMeL">Profile</span></button></nav>`}
function drawTabs(){const a=$('#tAv');if(!a)return;a.className='tav'+(user?' av':'');a.innerHTML=user?esc(user.first[0].toUpperCase()):ic('user',24,1.9);$('#tMeL').textContent='Profile';$('#tMe').setAttribute('aria-label',user?'Profile and account menu':'Profile: log in or sign up')}
function drawMe(){
  const sb=$('#signBtn');if(sb){sb.hidden=!!user;$('#meBtn').hidden=!user}
  const av=$('#meAv'); av.className='av'+(user?'':' anon'); av.innerHTML=user?(user.photo?`<img src="${user.photo}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover">`:esc(user.first[0].toUpperCase())):ic('user',20,2);
  const L=(i,t,a,b='')=>`<button type="button" class="mi" data-act="${a}">${ic(i,21,1.8)}<span>${t}</span>${b?`<span class="b">${b}</span>`:''}</button>`;
  const lang=`<div class="mlang"><span>${ic('globe',21,1.8)}Language</span><div class="lang" role="group" aria-label="Language"><button type="button" class="lEn" aria-pressed="true">EN</button><button type="button" class="lKn" aria-pressed="false" lang="kn">ಕನ್ನಡ</button></div></div>`;
  const lcard=`<div class="mcard"><b>List your property on BROOPI</b><p>We verify your home in person and help you set up your listing.</p><a class="btn" href="list-your-property.html">List Your Property ${ic('arrow',16,2.4)}</a><svg class="hs" viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="62" cy="80" rx="54" ry="8" fill="#f1d6fb"/><path d="M28 44 62 16l34 28v34H28z" fill="#fff"/><path d="M22 47 62 13l40 34" fill="none" stroke="#9512cf" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><rect x="54" y="56" width="16" height="22" rx="2" fill="#9512cf"/><rect x="36" y="50" width="11" height="10" rx="1.5" fill="#f5c34b"/><rect x="77" y="50" width="11" height="10" rx="1.5" fill="#f5c34b"/><circle cx="16" cy="74" r="9" fill="#4a2c96"/><circle cx="104" cy="72" r="11" fill="#4a2c96"/></svg></div>`;
  $('#mePop').innerHTML=user?
   `<div class="mhi"><span class="av">${esc(user.first[0].toUpperCase())}</span><span><b>Hi, ${esc(user.first)}</b><small>Broopi Verified guest</small></span></div>`+L('heart','Wishlists','wish')+L('bag','Trips','trips','1')+L('chat','Messages','msgs','2')+L('user','Profile','profile')+L('building','Owner dashboard','owner')+'<div class="msep"></div>'+L('bell','Notifications','notes',String(ntfUnread()||''))+L('gear','Account Settings','settings')+lang+L('help','Help Centre','help')+L('shield','About Broopi','about')+L('pin','City tour','tour')+'<div class="msep"></div>'+lcard+'<div class="msep"></div>'+L('users','Refer a Host','refer')+L('gift','Refer a Friend','refer')+'<div class="msep"></div>'+L('logout','Log Out','logout')
   :L('user','<b>Log in or sign up</b>','login')+L('heart','Wishlists','wish')+L('help','Help Centre','help')+L('shield','About Broopi','about')+L('pin','City tour','tour')+'<div class="msep"></div>'+lang+'<div class="msep"></div>'+lcard+L('gift','Refer a Friend','refer');
  drawTabs();applyLang();
}
/* Broopi Support: one chat for the guest, shown in Messages and on the Help page (client, 18 Dec) */
const supWelcome=me=>`Hi ${me}! Welcome to Broopi 👋\nI'm Kavya from guest support. Every home on Broopi is checked in person by our team before it goes live.\nIf anything about a booking, payment or refund is unclear, message us here. We're online 7 AM – 11 PM, every day.`;
function supReply(text,att,bk){const q=String(text||'').toLowerCase(),me=(user||{}).first||'';
  if(!q.trim()&&att&&att.length)return {who:'Kavya',text:`Thanks ${me}, we've got your file${att.length>1?'s':''}. We'll look and reply here shortly.`};
  if(!q.trim()&&bk)return {who:'Kavya',text:`Thanks ${me}, I can see booking ${bk}. What would you like help with?`};
  return {who:'Kavya',text:`Thanks ${me}! ${/refund/.test(q)?'Refunds reach your account 5–7 working days after cancellation. I\'ll check its status with the bank now.':/date|change/.test(q)?'Tell me the new dates and I\'ll check them with the host.':/pay/.test(q)?'If money left your account, it is either confirmed or refunded automatically within 48 hours.':'Someone from the team will reply here shortly.'}`}}
const supOnline=(d=new Date())=>d.getHours()>=7&&d.getHours()<23;
/* guest tickets: stored with the admin dashboard's tickets (broopi-admin.newtk), so the team sees them under Tickets and their replies come back here */
const TK_SLA={Urgent:1,High:4,Medium:24,Low:48};
const adminLS=()=>{try{return JSON.parse(localStorage.getItem('broopi-admin')||'{}')||{}}catch(_){return {}}};
const meName=()=>user?(((user.first||'')+' '+(user.last||'')).trim()||'Guest'):'Guest',meId=()=>user?(user.phone||user.email||meName()):'';
function myTickets(){if(!user)return [];const A=adminLS(),uid=meId(),who=meName();
  return (A.newtk||[]).filter(t=>t.src==='Customer'&&(t.uid?t.uid===uid:t.who===who)).map(t=>{const o=(A.tk||{})[t.id]||{};return {...t,...o,log:(o.log||t.log||[]).filter(l=>!l.internal)}}).sort((a,b)=>b.at-a.at)}
function addTicket({cat,sub,text,bk='',pri='Medium',files=[]}){const A=adminLS(),who=meName(),id='TKT-'+String(Date.now()).slice(-5),now=Date.now();
  A.newtk=A.newtk||[];A.newtk.push({id,src:'Customer',uid:meId(),who,cat,sub,pri,st:'Open',at:now,as:'',bk,log:[{by:who,t:now,text:text+(files.length?`\n📎 ${files.join(', ')}`:'')}]});
  localStorage.setItem('broopi-admin',JSON.stringify(A));return id}
function ticketUpdate(id,fn){const A=adminLS(),base=(A.newtk||[]).find(t=>t.id===id);if(!base)return false;A.tk=A.tk||{};
  const o=A.tk[id];if(o&&o.log)fn(o,base);else{const was=base.st;fn(base,base);if(o&&base.st!==was)o.st=base.st}
  localStorage.setItem('broopi-admin',JSON.stringify(A));return true}
const ticketReply=(id,text)=>ticketUpdate(id,(o,b)=>{o.log.push({by:meName(),t:Date.now(),text});const st=o.st||b.st;if(/^Waiting|Resolved/.test(st))o.st='Open'});
const ticketClose=id=>ticketUpdate(id,o=>{o.log.push({by:meName(),t:Date.now(),text:'Marked as solved by the guest.'});o.st='Resolved'});
/* notifications: built from the guest's own bookings, reviews and profile; read and dismissed state lives in broopi-ntf */
const NTF=()=>{try{return Object.assign({r:{},x:{}},JSON.parse(localStorage.getItem('broopi-ntf')||'{}'))}catch(_){return {r:{},x:{}}}};
function notifs(){if(!user)return [];const S=NTF(),L=[],day=864e5,dd=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
  const push=(id,at,o)=>{if(!S.x[id])L.push({id,at:+new Date(at),un:!S.r[id],...o})};
  myTickets().forEach(t=>{const l=[...t.log].reverse().find(x=>x.by!==t.who);if(l)push('tk-'+t.id+'-'+l.t,l.t,{i:'help',t:`Broopi support replied to ticket ${t.id}: ${esc(t.sub)}.`,h:'help.html?tk='+encodeURIComponent(t.id)})});
  push('welcome',user.since||Date.now(),{i:'shield',t:`Welcome to Broopi, ${esc(user.first)}. Booking updates, host replies and stay reminders show up here.`,h:'index.html'});
  if(user.idk)push('idv',user.idAt||user.since||Date.now(),{i:'check',t:'Your identity is verified. Hosts now see the Identity verified badge on your profile.',h:'me.html'});
  let rv={},ms={},rd={};try{rv=JSON.parse(localStorage.getItem('broopi-reviews')||'{}')}catch(_){}
  try{ms=JSON.parse(localStorage.getItem('broopi-msgs')||'{}')||{};rd=JSON.parse(localStorage.getItem('broopi-read')||'{}')||{}}catch(_){}
  allTrips().forEach(t=>{const bk='trip.html?b='+encodeURIComponent(t.id),s=t.stay,h=hostOf(s).n,img=s.img,ds=`${dd(t.ciD)} – ${dd(t.coD)}`,made=t.at||Date.now();
    const hm=(ms[t.id]||[]).filter(m=>m.from==='them').pop();if(hm)push('msg-'+t.id+'-'+hm.t,hm.t,{img,t:`${esc(h)} sent you a message about ${esc(s.n)}.`,h:`messages.html?t=${encodeURIComponent(t.id)}`,...((rd[t.id]||0)>=hm.t?{un:false}:{})});
    if(t.state==='cancelled'){push('cx-'+t.id,t.cancelAt||made,{img,t:`Your booking at ${esc(s.n)} was cancelled.${t.refundPct?` ${esc(rfText(tripRefund(t)))}.`:''}`,h:bk});return}
    if(t.state==='past'){if(!rv[t.id])push('rv-'+t.id,+t.coD+11*36e5,{img,t:`Review your stay at ${esc(h)}'s place and tell us how it went.`,h:`review.html?b=${encodeURIComponent(t.id)}`});return}
    if(t.status==='Waiting for host'){push('req-'+t.id,made,{img,t:`Your request for ${esc(s.n)} (${ds}) is with ${esc(h)}, who replies within 24 hours.`,h:bk});return}
    if(t.status==='Payment pending'){push('pay-'+t.id,made,{img,t:`Finish paying for ${esc(s.n)} to hold ${ds}.`,h:bk});return}
    push('ok-'+t.id,made,{img,t:`Your stay at ${esc(h)}'s place is confirmed for ${ds}.`,h:bk});
    const lead=(t.ciD-today)/day;if(lead>=0&&lead<=3)push('soon-'+t.id,Math.max(+new Date(made),+t.ciD-3*day),{i:'key',t:`Your stay at ${esc(h)}'s place starts ${t.ciD.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}. Check-in details are on your booking page.`,h:bk})});
  return L.sort((a,b)=>b.at-a.at)}
const ntfDate=at=>{const d=new Date(at),n=Math.round((+today-new Date(d).setHours(0,0,0,0))/864e5);return n===0?'Today':n===1?'Yesterday':d.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})};
const ntfUnread=()=>notifs().filter(n=>n.un).length;
function ntfMark(ids,key='r'){const S=NTF();ids.forEach(id=>S[key][id]=1);try{localStorage.setItem('broopi-ntf',JSON.stringify(S))}catch(_){}drawMe();drawBell()}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-nt]');if(a)ntfMark([a.dataset.nt])});
function drawBell(){
  const L=notifs(),un=L.filter(n=>n.un).length,dt=$('#bellBtn .dot');if(dt)dt.hidden=!un;
  const bb=$('#bellBtn');if(bb)bb.setAttribute('aria-label',un?`Notifications, ${un} unread`:'Notifications');
  $('#bellPop').innerHTML=`<div class="nh"><b>Notifications</b><small>Updates about your bookings, stays and reviews</small></div>`+(user?
   (L.length?L.slice(0,4).map(n=>`<a class="ni${n.un?' un':''}" href="${n.h}" data-nt="${n.id}">${n.img?pic(n.img,''):`<i>${ic(n.i,20)}</i>`}<div><p>${n.t}</p><small>${ic('cal',14)}${ntfDate(n.at)}</small></div></a>`).join(''):`<div class="nempty"><i>${ic('bell',26)}</i><p>You're all caught up.</p></div>`)+`<a class="wall" href="notifications.html">View all notifications ${ic('arrow',16,2.4)}</a>`
   :`<div class="nempty"><i>${ic('bell',26)}</i><p>Log in to see booking updates and messages.</p><button class="btn" type="button" data-act="login">Log in or sign up</button></div>`)}
function drawWish(){
  const l=STAYS.filter(s=>W.has(s.id)),c=$('#wishCnt'); c.hidden=!l.length; c.textContent=l.length; const tc=$('#tWishCnt'); if(tc){tc.hidden=!l.length;tc.textContent=l.length}
  $('#wishPop').innerHTML=`<div class="nh"><b>Wishlist</b><small>Your favourite stays, all in one place</small></div>`+(l.length?l.map(s=>`<a class="wi" href="listing.html?s=${s.id}">${pic(s.img,'')}<span><b>${esc(title(s))}</b><small>${esc(s.n)} · ${inr(s.gp)} night</small></span></a>`).join('')
   :`<div class="nempty"><i>${ic('heart',26)}</i><p>Tap the heart on any stay to save it here.</p></div>`)+`<a class="wall" href="wish.html">View all wishlists ${ic('arrow',16,2.4)}</a>`}
const EN={};let lang='en';
function applyLang(){$$('[data-i]').forEach(el=>{const k=el.dataset.i;if(!(k in EN))EN[k]=el.textContent;el.textContent=(lang==='kn'&&KN[k])||EN[k]});document.documentElement.lang=lang==='kn'?'kn':'en';
  $$('.lEn').forEach(b=>b.setAttribute('aria-pressed',lang!=='kn'));$$('.lKn').forEach(b=>b.setAttribute('aria-pressed',lang==='kn'))}
document.addEventListener('click',e=>{const k=e.target.closest('.lEn')?'en':e.target.closest('.lKn')?'kn':'';if(!k)return;lang=k;applyLang();try{localStorage.setItem('broopi-lang',lang)}catch(_){}});
try{if(localStorage.getItem('broopi-lang')==='kn')lang='kn'}catch(_){}

function initHeader(o={}){
  $('#top').innerHTML=headerHTML(o);
  const hp=document.createElement('div');hp.id='hpops';$$('#top > .pop').forEach(p=>hp.appendChild(p));document.body.appendChild(hp);
  if(!o.noTabs){document.body.insertAdjacentHTML('beforeend',tabsHTML());document.body.classList.add('has-tabs');
    $('#tWish').addEventListener('click',e=>toggleP($('#wishPop'),e.currentTarget));
    $('#tMe').addEventListener('click',e=>toggleP($('#mePop'),e.currentTarget));
    if(!/search\.html$/.test(location.pathname))$('#tabs a.tab[aria-current]')?.addEventListener('click',e=>{e.preventDefault();hideP();scrollTo({top:0,behavior:'smooth'})})}
  const top=$('#top'); addEventListener('scroll',()=>top.classList.toggle('sc',scrollY>4),{passive:true});
  drawMe();drawBell();drawWish();wishCb.push(drawWish);
  $('#meBtn').addEventListener('click',e=>toggleP($('#mePop'),e.currentTarget));
  $('#bellBtn').addEventListener('click',e=>toggleP($('#bellPop'),e.currentTarget));
  $('#wishBtn').addEventListener('click',e=>toggleP($('#wishPop'),e.currentTarget));
  document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;const k=a.dataset.act;hideP();
    if(k==='login')openAuth();else if(k==='logout'){saveUser(null);drawMe();drawBell();toast('You have logged out.')}
    else if(k==='wish')location.href='wish.html';
    else if(k==='notes')location.href='notifications.html';
    else if(k==='help')location.href='help.html';
    else if(k==='about')location.href='about.html';
    else if(k==='tour')location.href='tours.html';
    else if({trips:1,msgs:1,profile:1,settings:1,owner:1}[k])location.href={trips:'trips.html',msgs:'messages.html',profile:'me.html',settings:'profile.html',owner:'owner.html'}[k];
    else toast({trips:'Your trips and booking history open here in the live site.',msgs:'Your chats with hosts and Broopi Support open here.',profile:'Your profile page opens here in the live site.',settings:'Account settings open here in the live site.',help:'The Help Centre opens here in the live site.',refer:'Referrals are not part of this design preview yet.'}[k]||'Coming soon.')});
  $$('a.nl[href="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toast('City tours and experiences are coming soon to Broopi.')}));
  if($('#foot')){$('#foot').innerHTML=footerHTML();if(!/(^|\/)(index\.html)?$/.test(location.pathname))$('#foot').classList.add('fpg')}
  authInit();
}
/* Social accounts: add [icon, name, url] here once Broopi's official profiles exist. Empty = no icons shown. */
const SOCIAL=[];
function footerHTML(){
  const L=(h,t,x='')=>`<li><a href="${h}"${x}>${t}</a></li>`,soon=t=>`<li><span class="fsoon">${t}<small>Coming soon</small></span></li>`;
  const col=(t,items)=>`<div><h4>${t}</h4><ul>${items.join('')}</ul></div>`;
  return `<div class="wrap"><div class="fgd"><div class="fbr">${logo('white')}<p class="lead">Verified stays across Bengaluru. Every listing is checked by our team before it goes live.</p>
  <p class="flab" id="flang">Language</p><div class="lang" role="group" aria-labelledby="flang"><button type="button" class="lEn" aria-pressed="true">English</button><button type="button" class="lKn" aria-pressed="false" lang="kn">ಕನ್ನಡ</button></div>
  ${SOCIAL.length?`<div class="soc">${SOCIAL.map(([k,n,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="Broopi on ${n}">${ic(k,20)}</a>`).join('')}</div>`:''}</div>
  <nav class="fcols" aria-label="Footer">
  ${col('Explore',[L('index.html?cat=all#stays','All stays',' data-cat="all"'),L('index.html?cat=homes#stays','Homes',' data-cat="homes"'),L('index.html?cat=villa#stays','Villas',' data-cat="villa"'),L('index.html#areas','Bengaluru areas'),L('tours.html','City tour'),L('search.html?where=Bengaluru','Search all stays')])}
  ${col('For owners',[L('list-your-property.html','List your property'),L('owner.html','Owner dashboard'),L('list-your-property.html#steps','How onboarding works')])}
  ${col('Support',[L('help.html','Help centre'),L('trips.html','Your trips'),L('messages.html','Message support')])}
  ${col('Company',[L('about.html','About us'),L('company.html','Company details'),L('index.html#how','How Broopi works'),L('login.html?next=admin.html','Broopi staff login')])}
  ${col('Legal',[soon('Terms of use'),soon('Privacy policy'),soon('Cancellation policy'),soon('Grievance redressal')])}
  </nav></div>
  <div class="fb"><span>© 2026 Broopi Private Limited. All rights reserved.</span><span>Design preview: stays, prices and reviews are sample content.</span></div></div>`}

/* ---------- log in / sign up (shared flow: popup + login.html) ---------- */
const G_LOGO='<svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const CC=[['+91','India'],['+971','UAE'],['+1','USA / Canada'],['+44','UK'],['+65','Singapore'],['+61','Australia']];
const DEMO_OTP='123456',MAIL_RX=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const accts=()=>{try{return JSON.parse(localStorage.getItem('broopi-accounts')||'{}')}catch(_){return {}}};
const saveAcct=(keys,u)=>{try{const a=accts();keys.filter(Boolean).forEach(k=>a[k]=u);localStorage.setItem('broopi-accounts',JSON.stringify(a))}catch(_){}};
const phoneKey=(cc,n)=>{const d=String(n).replace(/\D/g,'').replace(cc==='+91'?/^(91|0)(?=\d{10}$)/:/^$/,'');return (cc==='+91'?/^[6-9]\d{9}$/:/^\d{6,12}$/).test(d)?cc+d:null};
const maskPh=k=>{const cc=(CC.find(c=>k.startsWith(c[0]))||['+'])[0],d=k.slice(cc.length);return `${cc} ${d.slice(0,2)}${'•'.repeat(Math.max(2,d.length-4))}${d.slice(-2)}`};
const maskMail=m=>{const [a,d]=m.split('@');return `${a[0]}${'•'.repeat(3)}${a.length>1?a.slice(-1):''}@${d}`},maskKey=k=>k.includes('@')?maskMail(k):maskPh(k);
const lastKey=()=>{try{const k=localStorage.getItem(LAST);return k&&accts()[k]?k:''}catch(_){return ''}};
const DOTS='<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
/* show moving dots on a button while something is being checked */
const wait=(b,ms,f)=>{const h=b.innerHTML;b.style.minWidth=b.offsetWidth+'px';b.disabled=true;b.setAttribute('aria-busy','true');b.innerHTML=DOTS;setTimeout(()=>{b.innerHTML=h;b.disabled=false;b.style.minWidth='';b.removeAttribute('aria-busy');f()},ms)};
const ccSel=(id,lbl)=>`<select ${id?`id="${id}"`:''} aria-label="${lbl}">${CC.map(([c,n])=>`<option value="${c}" title="${n}">${c}</option>`).join('')}</select>`;

function authFlow(root,o={}){
  const otpBoxes=Array.from({length:6},(_,i)=>`<input inputmode="numeric" maxlength="1" aria-label="Digit ${i+1}" autocomplete="${i?'off':'one-time-code'}">`).join('');
  root.innerHTML=`
  <form class="ast awb" data-s="0" novalidate hidden>
   <span class="wav" aria-hidden="true"></span><h3></h3><p class="wkey"></p>
   <p class="wnt">We'll send a one-time code to log you in.</p>
   <button class="btn wide" type="submit">Log in</button><button class="link nty" type="button">Not you?</button>
  </form>
  <form class="ast" data-s="1" novalidate>
   <div class="alogo"><img src="img/logo-icon.svg" alt="" width="56" height="56"></div>
   <h3>Welcome to <span>Broopi</span></h3>
   <p>Log in or create your account in seconds. No password needed.</p>
   <div class="atab" role="tablist" aria-label="Sign in with"><button type="button" role="tab" aria-selected="true" data-m="phone">${ic('phone',18,2)}Mobile</button><button type="button" role="tab" aria-selected="false" data-m="email">${ic('mail',18,2)}Email</button><i aria-hidden="true"></i></div>
   <div class="inp ph">${ccSel('','Country code')}<span class="vs"></span><input class="aPh" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="Mobile number" aria-label="Mobile number" maxlength="16"></div>
   <label class="inp em" hidden>${ic('mail',20,1.8)}<input class="aEm" type="email" autocomplete="email" placeholder="you@example.com" aria-label="Email address"></label>
   <p class="err" role="alert"></p>
   <button class="btn wide" type="submit">Send code ${ic('arrow',18,2.4)}</button>
   <p class="fine">${ic('shield',15,2)}<span>We'll send a one-time code to sign you in. Hosts only see your contact details after you book.</span></p>
   <div class="or"><span>or</span></div><div class="soc2"><button type="button" data-sso="Google">${G_LOGO}Continue with Google</button></div>
  </form>
  <form class="ast" data-s="2" novalidate hidden>
   <div class="aic"></div>
   <h3>Check your <span class="via">phone</span></h3>
   <p class="to">Enter the 6-digit code sent to <b></b> <button type="button" class="link chg">Change</button></p>
   <div class="otp">${otpBoxes}</div>
   <p class="err" role="alert"></p>
   <button class="btn wide" type="submit">Verify code</button>
   <div class="rs"><span class="exp"></span><button type="button" class="rsd" disabled></button></div>
   <p class="demo">${ic('info',15,2.2)}<span>Design preview: use code <b>${DEMO_OTP}</b></span></p>
  </form>
  <form class="ast" data-s="3" novalidate hidden>
   <span class="vchip">${ic('check',14,3)}<span></span> verified</span>
   <h3>Nice to meet <span>you</span></h3><p>A few details to finish creating your account.</p>
   <div class="fr"><div class="fl"><label class="lb"><span>First name <em>*</em></span><input class="aF" autocomplete="given-name" placeholder="As on your ID"></label></div><div class="fl"><label class="lb"><span>Last name <em>*</em></span><input class="aL" autocomplete="family-name" placeholder="As on your ID"></label></div></div>
   <div class="fl"><label class="lb"><span>Date of birth <em>*</em></span><input class="aD" type="date"></label><small>You must be 18 or older to book a stay.</small></div>
   <div class="fl oe"><label class="lb"><span>Email <em>*</em></span><input class="aE" type="email" autocomplete="email" placeholder="you@example.com"></label><small>For booking confirmations and invoices. We'll send a link to verify it.</small></div>
   <div class="fl op" hidden><label class="lb"><span>Mobile number <small>(optional)</small></span><span class="inp ph sm">${ccSel('','Country code')}<span class="vs"></span><input class="aM" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="For booking updates by SMS"></span></label><small>We'll verify it with a code before your first booking.</small></div>
   <label class="upd"><i>${ic('bell',20)}</i><span><b>Deals and new stays</b><small>Occasional offers from Broopi. Turn off any time.</small></span><input type="checkbox" class="sw aU" checked></label>
   <label class="agr"><input type="checkbox" class="aOk"><span>I agree to Broopi's <a href="index.html#faq">Terms of Use</a>, <a href="index.html#faq">Cancellation Policy</a> and <a href="index.html#faq">Privacy Policy</a>.</span></label>
   <p class="err" role="alert"></p>
   <button class="btn wide" type="submit">Create account ${ic('arrow',18,2.4)}</button>
  </form>
  <div class="ast" data-s="4" hidden>
   <div class="okc">${ic('check',40,3)}</div><h3></h3><p class="okp"></p>
   <button class="btn wide okb" type="button">Continue ${ic('arrow',18,2.4)}</button>
  </div>`;
  const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)],S=n=>q(`[data-s="${n}"]`);
  const digits=qa('.otp input');let mode='phone',key='',shown='',left=5,rT,eT,step=1,isNew=false;
  const go=n=>{step=n;qa('.ast').forEach(s=>s.hidden=s.dataset.s!=n);o.onStep&&o.onStep(n);
    setTimeout(()=>{const f=n===0?S(0).querySelector('.btn'):n===1?q(mode==='phone'?'.aPh':'.aEm'):n===2?digits[0]:n===3?q('.aF'):q('.okb');f&&f.focus({preventScroll:true})},40)};
  const setMode=m=>{mode=m;qa('.atab button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));q('.atab').classList.toggle('mail',m==='email');
    q('.ph').hidden=m!=='phone';q('.em').hidden=m!=='email';S(1).querySelector('.err').textContent='';(m==='phone'?q('.aPh'):q('.aEm')).focus()};
  q('.atab').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)setMode(b.dataset.m)});
  const fmtT=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  const stop=()=>{clearInterval(rT);clearInterval(eT)};
  const timers=()=>{stop();let r=30,x=300;const b=q('.rsd'),e=q('.exp');b.disabled=true;b.textContent=`Resend in ${r}s`;e.textContent=`Code expires in ${fmtT(x)}`;e.classList.remove('bad');
    rT=setInterval(()=>{r--;if(r<=0){clearInterval(rT);b.disabled=false;b.textContent='Resend code'}else b.textContent=`Resend in ${r}s`},1000);
    eT=setInterval(()=>{x--;if(x<=0){clearInterval(eT);e.textContent='Code expired';e.classList.add('bad')}else e.textContent=`Code expires in ${fmtT(x)}`},1000)};
  const sendCode=()=>{left=5;digits.forEach(d=>{d.value='';d.disabled=false});q('.otp').classList.remove('bad');S(2).querySelector('.err').textContent='';S(2).querySelector('button[type=submit]').disabled=false;timers()};
  S(1).addEventListener('submit',e=>{e.preventDefault();const er=S(1).querySelector('.err');
    if(mode==='phone'){const cc=q('.ph select').value;key=phoneKey(cc,q('.aPh').value);if(!key){er.textContent=cc==='+91'?'Enter a valid 10-digit Indian mobile number.':'Enter a valid mobile number.';return}shown=maskPh(key)}
    else{const v=q('.aEm').value.trim().toLowerCase();if(!MAIL_RX.test(v)){er.textContent='Enter a valid email address, like name@example.com.';return}key=v;shown=v}
    er.textContent='';toCode()});
  const toCode=()=>{q('.aic').innerHTML=ic(mode==='phone'?'phone':'mail',30,1.9);q('.via').textContent=mode==='phone'?'phone':'inbox';q('.to b').textContent=shown;sendCode();go(2)};
  S(0).addEventListener('submit',e=>{e.preventDefault();key=lastKey();if(!key){go(1);return}mode=key.includes('@')?'email':'phone';shown=maskKey(key);wait(S(0).querySelector('.btn'),650,toCode)});
  q('.nty').addEventListener('click',()=>{try{localStorage.removeItem(LAST)}catch(_){}setMode('phone');go(1)});
  q('.chg').addEventListener('click',()=>{stop();if(mode==='email')setMode('email');go(1)});
  q('.rsd').addEventListener('click',()=>{sendCode();toast(`A new code is on its way to ${shown}.`);digits[0].focus()});
  digits.forEach((d,i)=>{d.addEventListener('input',()=>{d.value=d.value.replace(/\D/g,'').slice(-1);q('.otp').classList.remove('bad');if(d.value&&digits[i+1])digits[i+1].focus();if(digits.every(x=>x.value))S(2).requestSubmit()});
    d.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!d.value&&digits[i-1])digits[i-1].focus()})});
  q('.otp').addEventListener('paste',e=>{const t=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,6);if(!t)return;e.preventDefault();digits.forEach((d,i)=>d.value=t[i]||'');if(t.length===6)S(2).requestSubmit();else digits[t.length].focus()});
  S(2).addEventListener('submit',e=>{e.preventDefault();const er=S(2).querySelector('.err'),code=digits.map(d=>d.value).join('');
    if(q('.exp').classList.contains('bad')){er.textContent='This code has expired. Tap Resend code to get a new one.';return}
    if(left<=0)return;
    if(code.length<6){er.textContent='Enter all 6 digits of the code.';return}
    if(code!==DEMO_OTP){left--;q('.otp').classList.remove('bad');void q('.otp').offsetWidth;q('.otp').classList.add('bad');digits.forEach(d=>d.value='');
      if(left<=0){er.textContent='Too many wrong tries. Request a new code to try again.';digits.forEach(d=>d.disabled=true);S(2).querySelector('button[type=submit]').disabled=true;clearInterval(rT);const b=q('.rsd');b.disabled=false;b.textContent='Resend code'}
      else{er.textContent=`That code isn't right. ${left} ${left>1?'tries':'try'} left.`;digits[0].focus()}return}
    stop();er.textContent='';const acct=accts()[key];
    if(acct){wait(S(2).querySelector('button[type=submit]'),o.quick&&o.quick()?700:0,()=>finish(acct,false));return}
    isNew=true;q('.vchip>span').textContent=shown;q('.oe').hidden=mode==='email';q('.op').hidden=mode!=='email';go(3)});
  S(3).addEventListener('submit',e=>{e.preventDefault();const er=S(3).querySelector('.err'),f=q('.aF').value.trim(),l=q('.aL').value.trim(),d=q('.aD').value;
    const em=mode==='email'?key:q('.aE').value.trim().toLowerCase(),mRaw=q('.aM').value.trim(),mk=mode==='phone'?key:(mRaw?phoneKey(q('.op select').value,mRaw):'');
    qa('[data-s="3"] .fl').forEach(x=>x.classList.remove('bad'));const bad=s=>{q(s).closest('.fl').classList.add('bad');q(s).focus()};
    let msg='';
    if(!f){msg='Please enter your first name.';bad('.aF')}else if(!l){msg='Please enter your last name.';bad('.aL')}
    else if(!d){msg='Please add your date of birth.';bad('.aD')}else if(new Date(d)>addMonths(today,-216)){msg='You must be 18 or older to create an account.';bad('.aD')}
    else if(mode==='phone'&&!MAIL_RX.test(em)){msg='Enter a valid email address.';bad('.aE')}
    else if(mode==='email'&&mRaw&&!mk){msg='Enter a valid mobile number, or leave it empty.';bad('.aM')}
    else if(!q('.aOk').checked)msg='Please agree to the terms to create your account.';
    er.textContent=msg;if(msg)return;
    const u={first:f,last:l,email:em,phone:mk||'',via:mode,offers:q('.aU').checked,since:Date.now()};
    saveAcct([key,mode==='phone'?em:mk],u);finish(u,true)});
  function finish(u,nu){saveUser(u);isNew=nu;const s=S(4);if(o.quick&&o.quick()){step=4;o.onDone&&o.onDone(u,nu);return}
    s.querySelector('h3').innerHTML=nu?`You're all set, <span>${esc(u.first)}</span>!`:`Welcome back, <span>${esc(u.first)}</span>!`;
    s.querySelector('.okp').textContent=nu?'Your Broopi account is ready. Save stays, book and chat with hosts.':`You're logged in${o.nextLabel?`. Taking you back to ${o.nextLabel}.`:'.'}`;
    go(4);if(o.auto!==false)setTimeout(()=>{if(step===4)o.onDone&&o.onDone(u,nu)},nu?1800:1100)}
  q('.okb').addEventListener('click',()=>o.onDone&&o.onDone(user,isNew));
  qa('[data-sso]').forEach(b=>b.addEventListener('click',()=>{toast(`${b.dataset.sso} sign-in connects in the live site. Signed you in for this preview.`);finish({first:'Guest',last:'',email:'',phone:'',via:b.dataset.sso.toLowerCase()},false)}));
  return {reset(){stop();isNew=false;qa('form.ast').forEach(f=>f.reset());qa('.err').forEach(x=>x.textContent='');const k=o.known!==false&&lastKey();if(k){const a=accts()[k];q('.wav').textContent=(a.first||'?')[0].toUpperCase();S(0).querySelector('h3').innerHTML=`Welcome back, <span>${esc(a.first)}</span>`;q('.wkey').innerHTML=ic(k.includes('@')?'mail':'phone',18,1.9)+esc(maskKey(k))}setMode('phone');go(k?0:1)},back(){if(step===2){stop();go(1)}else if(step===3)go(1)},stop,get step(){return step}};
}
/* ---------- property owner accounts ----------
   Owners never sign up. The Broopi team registers them in the admin dashboard, which issues a login ID and a temporary password.
   Preview only: accounts live in this browser. The live system keeps them on the server with salted password hashes. */
const OWN0=[['OWN-1001','Vasant Kamat'],['OWN-1002','Rahul Verma'],['OWN-1003','Meera Pillai'],['OWN-1004','Karthik Gowda'],['OWN-1005','Divya Shenoy'],['OWN-1006','Suresh Hegde'],['OWN-1007','Priya Bhat'],['OWN-1008','Arjun Nair'],['OWN-1009','Ananya Iyer']];
const DEMO_OWN={id:'OWN-1001',pw:'Owner@2026'};
const pwHash=x=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of String(x)){const k=c.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return (4294967296*(2097151&b)+(a>>>0)).toString(36)};
const ownStore=()=>{try{return Object.assign({add:[],ov:{}},JSON.parse(localStorage.getItem('broopi-owners')||'{}'))}catch(_){return {add:[],ov:{}}}};
function owners(){const st=ownStore();
  return OWN0.map(([id,n],i)=>({id,n,st:'Active',at:addDays(today,-230+i*18).getTime(),sample:1,...(i?{}:{phone:'+91 90000 01001',email:'vasant.kamat@example.com',pw:pwHash(DEMO_OWN.pw)})}))
    .concat(st.add).map(o=>({...o,...(st.ov[o.id]||{})}))}
function saveOwner(id,patch){const st=ownStore(),i=st.add.findIndex(o=>o.id===id);if(i>=0)Object.assign(st.add[i],patch);else st.ov[id]={...(st.ov[id]||{}),...patch};try{localStorage.setItem('broopi-owners',JSON.stringify(st));return true}catch(_){return false}}
function addOwner(o){const st=ownStore(),id='OWN-'+(1001+OWN0.length+st.add.length);st.add.push({...o,id});try{localStorage.setItem('broopi-owners',JSON.stringify(st));return id}catch(_){return ''}}
function tempPw(){const C='ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789',r=crypto.getRandomValues(new Uint32Array(10));return [...r].map(x=>C[x%C.length]).join('')}
/* new temporary password: shown once to the admin, valid 72 hours, must be changed at first login */
function issueLogin(id){const pw=tempPw();return saveOwner(id,{pw:pwHash(pw),must:1,exp:Date.now()+72*36e5})?pw:''}
function ownerUser(){let id='';try{id=localStorage.getItem('broopi-owner-user')||''}catch(_){}
  const o=id&&owners().find(x=>x.id===id);if(!o)return null;const [first,...r]=o.n.split(' ');return {...o,first,last:r.join(' ')}}
const ownerOut=()=>{try{localStorage.removeItem('broopi-owner-user')}catch(_){}};
function ownerFlow(root,o={}){
  root.innerHTML=`<form class="ast" data-s="1" novalidate>
   <div class="alogo"><img src="img/logo-icon.svg" alt="" width="56" height="56"></div>
   <h3>Owner <span>login</span></h3><p>Use the login ID and password you received from Broopi.</p>
   <label class="inp">${ic('key',20,1.8)}<input class="oId" autocomplete="username" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="Login ID, e.g. OWN-1001" aria-label="Login ID"></label>
   <label class="inp" style="margin-top:12px">${ic('shield',20,1.8)}<input class="oPw" type="password" autocomplete="current-password" maxlength="64" placeholder="Password" aria-label="Password"></label>
   <p class="err" role="alert"></p>
   <button class="btn wide" type="submit">Log in ${ic('arrow',18,2.4)}</button>
   <p class="fine">${ic('info',15,2)}<span>Forgot your password? Contact the Broopi team. Only Broopi can reset owner logins.</span></p>
   <p class="demo">${ic('info',15,2.2)}<span>Design preview: <b>${DEMO_OWN.id}</b> / <b>${DEMO_OWN.pw}</b></span></p>
  </form>
  <form class="ast" data-s="2" novalidate hidden>
   <div class="aic">${ic('key',30,1.9)}</div><h3>Set your <span>password</span></h3><p>This is your first login. Choose your own password to continue.</p>
   <label class="inp">${ic('shield',20,1.8)}<input class="n1" type="password" autocomplete="new-password" maxlength="64" placeholder="New password" aria-label="New password"></label>
   <label class="inp" style="margin-top:12px">${ic('shield',20,1.8)}<input class="n2" type="password" autocomplete="new-password" maxlength="64" placeholder="Repeat new password" aria-label="Repeat new password"></label>
   <p class="err" role="alert"></p><button class="btn wide" type="submit">Save and continue ${ic('arrow',18,2.4)}</button>
   <p class="fine">${ic('info',15,2)}<span>At least 8 characters, with a letter and a number.</span></p></form>`;
  const q=x=>root.querySelector(x),S=n=>q(`[data-s="${n}"]`);let me=null,left=5;
  const go=n=>{[1,2].forEach(k=>S(k).hidden=k!==n);o.onStep&&o.onStep(n===2?9:n);setTimeout(()=>q(n===1?'.oId':'.n1').focus({preventScroll:true}),40)};
  const done=()=>{try{localStorage.setItem('broopi-owner-user',me.id)}catch(_){}saveOwner(me.id,{seen:Date.now()});o.onDone&&o.onDone(me)};
  S(1).addEventListener('submit',e=>{e.preventDefault();const er=S(1).querySelector('.err'),id=q('.oId').value.trim().toUpperCase(),pw=q('.oPw').value;
    if(!id||!pw){er.textContent='Enter your login ID and password.';return}
    if(left<=0){er.textContent='Too many wrong tries. Contact the Broopi team to reset your login.';return}
    const a=owners().find(x=>x.id===id);
    if(!a||!a.pw||a.pw!==pwHash(pw)){left--;er.textContent=left?'That login ID or password is not right.':'Too many wrong tries. Contact the Broopi team to reset your login.';q('.oPw').value='';return}
    if(a.st!=='Active'){er.textContent='This account is deactivated. Contact the Broopi team.';return}
    if(a.must&&a.exp<Date.now()){er.textContent='This temporary password has expired. Ask the Broopi team for a new one.';return}
    er.textContent='';me=a;if(a.must)go(2);else done()});
  S(2).addEventListener('submit',e=>{e.preventDefault();const er=S(2).querySelector('.err'),m=pwBad(q('.n1').value,q('.n2').value)||(pwHash(q('.n1').value)===me.pw?'Choose a password that is different from the temporary one.':'');er.textContent=m;if(m)return;
    saveOwner(me.id,{pw:pwHash(q('.n1').value),must:0,exp:0});done()});
  return {reset(){root.querySelectorAll('form').forEach(f=>f.reset());go(1)},back(){go(1)},stop(){}}}
const pwBad=(a,b)=>a.length<8||!/[a-z]/i.test(a)||!/\d/.test(a)?'Use at least 8 characters, with a letter and a number.':a!==b?'The two passwords do not match.':'';

let authDlg,authF,quickAuth=false;
function openAuth(){if(!authDlg)return;authF.reset();authDlg.showModal()}
function authInit(){
  document.body.insertAdjacentHTML('beforeend',`<dialog class="auth" id="authDlg" aria-label="Log in or sign up"><div class="ahd"><button class="dx" type="button" id="aBack" aria-label="Back" hidden>${ic('back',20,2.2)}</button><a class="link afull" href="login.html">Open full page</a><button class="dx" type="button" id="aX" aria-label="Close">${ic('x',20,2.2)}</button></div><div id="authRoot"></div></dialog>`);
  authDlg=$('#authDlg');
  authF=authFlow($('#authRoot'),{onStep:n=>{$('#aBack').hidden=n!==2&&n!==3;$('.afull',authDlg).hidden=n!==1||quickAuth},quick:()=>quickAuth,
    onDone:()=>authDlg.close()});
  $('#aBack').addEventListener('click',()=>authF.back());
  $('#aX').addEventListener('click',()=>authDlg.close());authDlg.addEventListener('click',e=>{if(e.target===authDlg)authDlg.close()});
  authDlg.addEventListener('close',()=>{authF.stop();quickAuth=false;if(authF.step===4&&user){drawMe();drawBell();if(afterSign){const f=afterSign;afterSign=null;f()}}else afterSign=null});
  $('.afull',authDlg).addEventListener('click',e=>{e.currentTarget.href='login.html?next='+encodeURIComponent(location.pathname.split('/').pop()+location.search)});
  /* o.quick (checkout): no success screen, the guest goes straight back to what they were doing */
  B.requireSignIn=(cb,o={})=>{if(user){cb();return}afterSign=cb;quickAuth=!!o.quick;openAuth()};
}

/* ---------- pricing, offers, trips (shared by stay page and checkout) ---------- */
const BLOCKED=new Set([12,13,19,20,21,27,28,38,39,45].map(o=>addDays(today,o).getTime()));
const isFree=st=>{for(let d=new Date(st.ci);d<st.co;d=addDays(d,1))if(BLOCKED.has(d.getTime()))return false;return true};
const trips=()=>{try{return JSON.parse(localStorage.getItem('broopi-trips')||'[]')}catch(_){return []}};
/* phone numbers and emails are hidden in chats */
const maskC=t=>String(t||'').replace(/(\+?\d[\d\s-]{8,}\d)/g,'••••••••••').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'••••@••••');
/* only the owner writes as the host: remove host replies that earlier previews made up by themselves (runs once) */
try{if(!localStorage.getItem('broopi-msgs-v')){const st=JSON.parse(localStorage.getItem('broopi-msgs')||'{}'),old=/^(Thanks, got it! 👍|Yes, these dates are booked for you and confirmed|I'm checking the calendar now and will confirm|Let me check the calendar and get back|Prices are set on Broopi, so I can't|Yes, there is one free covered parking slot|Check-in is from 2 PM\. If the previous guest|I'll share the exact pin and directions|Thanks for your message! I'll get back to you shortly)/;
  Object.keys(st).filter(k=>/^BRP-/.test(k)).forEach(k=>{st[k]=st[k].filter(m=>!(m.from==='them'&&old.test(m.text||'')));if(!st[k].length)delete st[k]});localStorage.setItem('broopi-msgs',JSON.stringify(st));localStorage.setItem('broopi-msgs-v','1')}}catch(_){}
function offerFor(code,s,st){const o=OFFERS.find(x=>x.code===String(code||'').trim().toUpperCase()),n=nightsOf(st);
  if(!o)return {err:"That code isn't valid. Check the spelling and try again."};
  if(n<o.min)return {err:`${o.code} needs a stay of at least ${o.min} nights.`};
  if(o.code==='WEEKEND15'&&(!['villa','holiday','farm'].includes(s.t)||![5,6].includes(st.ci.getDay())))return {err:'WEEKEND15 works for Friday or Saturday check-ins at villas, cottages and farm stays.'};
  if(o.code==='STAY7'&&!['apartment','service'].includes(s.t))return {err:'STAY7 works for homes and service apartments.'};
  if(o.code==='FIRSTSTAY'&&trips().length)return {err:'FIRSTSTAY is only for your first Broopi booking.'};
  return {o}}
function gate(el,render,what='this page'){if(user){render();return}
  el.innerHTML=`<div class="gate"><i>${ic('user',30,1.9)}</i><h2>Log in to see ${what}</h2><p>Use your mobile number or email. It takes less than a minute.</p><button type="button" class="btn">Log in or sign up ${ic('arrow',18,2.4)}</button></div>`;
  el.querySelector('.gate .btn').addEventListener('click',()=>B.requireSignIn(()=>{render();drawMe()}))}
/* trips: your bookings plus two sample past trips so the pages are never empty */
function allTrips(){const d=n=>iso(addDays(today,n)),mine=trips().map(t=>({...t}));
  const sm=[{id:'BRP-2611-4821',inv:'BRP/26-27/001002',s:'hebbal-lake-view-2bhk',ci:d(-24),co:d(-21),ad:2,ch:0,inf:0,status:'Confirmed',ref:'pay_8KD2M1QX7Z',method:'UPI · guest@okaxis',at:addDays(today,-40).toISOString(),sample:1},
    {id:'BRP-2610-1937',inv:'BRP/26-27/001001',s:'studio-loft-indiranagar',ci:d(-12),co:d(-10),ad:1,ch:0,inf:0,status:'Cancelled',ref:'pay_3JX9QW2LMA',method:'Card · VISA •••• 4242',at:addDays(today,-30).toISOString(),cancelAt:addDays(today,-20).toISOString(),refundPct:100,reason:'Change of plans',sample:1}];
  return mine.concat(sm).map(t=>{const st=STAYS.find(x=>x.id===t.s)||STAYS[0],ci=new Date(t.ci+'T00:00'),co=new Date(t.co+'T00:00'),n=Math.round((co-ci)/864e5),q=quote({...st,p:t.np||st.p0},n,OFFERS.find(o=>o.code===t.offer)||null,t.rule||payRule(new Date(t.at||Date.now()).getTime()));
    const state=t.status==='Cancelled'?'cancelled':co<today?'past':'up',status=t.status==='Cancelled'?'Cancelled':state==='past'?'Completed':ci<=today?'In stay':t.status;
    return {...t,stay:st,ciD:ci,coD:co,n,q,total:q.total,state,status}})}
const saveTrip=(id,patch)=>{try{const t=trips(),i=t.findIndex(x=>x.id===id);if(i>=0){Object.assign(t[i],patch);localStorage.setItem('broopi-trips',JSON.stringify(t))}}catch(_){}};
/* Stay guide: check-in method, how to get inside, Wi-Fi, house manual, address and caretaker.
   The Broopi team fills it in the admin listing editor (Stay guide tab, also at onboarding). Guests see it on their
   booking page from 24 hours before check-in. Homes without one show clearly labelled sample details in this preview. */
const HOWS=['Smart lock','Key box','Building staff','Caretaker meets you','Host meets you'];
function guideOf(s){const g=s.gd||{},h=s.host||{},hn=hostOf(s).n;
  if(g.inst||g.wn||g.man||g.addr)return {how:g.how||(s.self?'Smart lock':'Caretaker meets you'),inst:g.inst||'',wn:g.wn||'',wp:g.wp||'',man:g.man||'',addr:g.addr||`${s.a}, Bengaluru`,cn:g.cn||hn,ph:(h.ph||'').replace(/\D/g,'').slice(-10),sample:false};
  let x=0;for(const c of s.id)x=(x*31+c.charCodeAt(0))>>>0;const code=String(100000+x%900000),am=s.am||AMEN[s.t].has,tag=s.a.split(/\s+/)[0].replace(/[^A-Za-z]/g,'');
  return {how:s.self?'Smart lock':'Caretaker meets you',sample:true,cn:hn,ph:'',addr:`${s.a}, Bengaluru`,
    inst:s.self?`Go to the main door of the home.\nEnter the door code ${code.split('').join(' ')} on the smart lock and press the tick.\nThe code works from check-in time on your first day until check-out.\nKeys for the rooms are on the hook inside the door.`
      :`${hn} or the caretaker meets you at the gate at check-in time.\nShare your Booking ID and show a government ID for every adult.\nArriving after 9 PM? Send a message in Broopi first so someone is there.`,
    wn:am.includes('Wi-Fi')?`Broopi-${tag}`:'',wp:am.includes('Wi-Fi')?`${tag.slice(0,5).toLowerCase()}@${code.slice(-4)}`:'',
    man:['Please switch off the lights and AC when you go out.','Keep the main door locked at all times.',am.includes('Kitchen')||am.includes('Kitchenette')?'Clean the dishes after cooking, please.':'',am.includes('Power backup')?'Power backup covers the lights, fans and Wi-Fi.':'','Do not flush anything except toilet paper.','Leave the keys or close the door behind you at check-out.'].filter(Boolean).join('\n')}}
const hostOf=s=>{const i=Math.max(0,STAYS.indexOf(s));if(s.own)return {n:(s.host||{}).n||'Broopi host',sh:false,rv:0,r:'New'};return {n:(s.host||{}).n||HOSTS[i%HOSTS.length],sh:!!s.sh,rv:s.c+9+i*3,r:s.c?Math.min(5,s.r+.06).toFixed(1):'5.0'}};

/* dashboards (owner + admin): user menu at top right and bell pop-up */
function dashMenu(wrap,{name,role,items,onOut,extra=''}){const ini=String(name).split(' ').map(x=>x[0]||'').slice(0,2).join('').toUpperCase();
  wrap.innerHTML=`<button type="button" class="ubtn" aria-haspopup="true" aria-expanded="false"><span class="ua2">${esc(ini)}</span><span class="un"><b>${esc(name)}</b><small>${esc(role)}</small></span>${ic('down',16,2.4)}</button><div class="umn" hidden>${extra}${items.map(([h,i,t,d])=>`<a href="${h}"${d?` data-go="${d}"`:''}>${ic(i,18,2)}<span>${esc(t)}</span></a>`).join('')}<button type="button" class="uo">${ic('logout',18,2)}<span>Log out</span></button></div>`;
  const b=wrap.querySelector('.ubtn'),m=wrap.querySelector('.umn'),set=o=>{m.hidden=!o;b.setAttribute('aria-expanded',o)};
  b.addEventListener('click',e=>{e.stopPropagation();set(m.hidden)});
  m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  wrap.querySelector('.uo').addEventListener('click',onOut);
  document.addEventListener('click',e=>{if(!wrap.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){set(false);b.focus()}});
  return {set,role:r=>{wrap.querySelector('.un small').textContent=r}}}
function dashPop(btn,pop,render){btn.setAttribute('aria-haspopup','true');btn.setAttribute('aria-expanded','false');
  const set=o=>{if(o)pop.innerHTML=render();pop.hidden=!o;btn.setAttribute('aria-expanded',o)};
  btn.addEventListener('click',e=>{e.stopPropagation();set(pop.hidden)});
  pop.addEventListener('click',e=>{if(e.target.closest('a,[data-go]'))set(false)});
  document.addEventListener('click',e=>{if(!pop.hidden&&!pop.contains(e.target)&&!btn.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden){set(false);btn.focus()}});
  return set}
/* small pop-up window. Closes with the X, Escape or a click outside; a second one can open on top */
function sheet(title,html,o={}){const d=document.createElement('dialog');d.className='shd '+(o.cls||'');d.setAttribute('aria-label',title);
  d.innerHTML=`<div class="shh"><b>${esc(title)}</b><button class="dx" type="button" data-x aria-label="Close">${ic('x',20,2.2)}</button></div><div class="shb2">${html}</div>`;
  document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});d.addEventListener('close',()=>{d.remove();o.onClose&&o.onClose()});d.showModal();return d}
/* full price breakdown, used by the stay page and checkout */
function priceSheet(q,st,o={}){const L=(a,b,c='',x='')=>`<div class="${c}"${x}><span>${a}</span><b class="amt">${inr2(b)}</b></div>`;
  const d=sheet('Price breakdown',`<div class="pbk">${L(`${nightLabel(q)}<small>${range(st)}</small>`,stayAmt(q))}${q.clean?L('Cleaning fee',q.clean):''}${q.disc?L(`${esc(o.code||q.offer.code)} discount`,-q.disc,'dc'):''}
   ${L('<button type="button" class="txb" aria-expanded="false" title="See what the taxes are">Taxes</button>',taxOf(q),'tx')}${gstSplit(q).map(g=>L(`CGST ${g.half}%`,g.c,'sb',' hidden')+L(`SGST ${g.half}%`,g.s,'sb',' hidden')).join('')}${L('Total payable (INR)',q.total,'tot')}</div>`,{cls:'pbd'});
  const t=$('.txb',d);t.addEventListener('click',()=>{const on=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',on);$$('.sb',d).forEach(x=>x.hidden=!on)});return d}
/* short message at the top of the page: ok closes by itself, bad stays until closed */
/* an old tab, or a page the browser kept, says so when a newer version is online. Asks at most every 5 minutes */
{const mine=+(/[?&]v=(\d+)/.exec(document.currentScript&&document.currentScript.src||'')||[])[1];let last=0;
 const look=async()=>{if(!mine||!/^http/.test(location.protocol)||document.hidden||Date.now()-last<3e5)return;last=Date.now();
  try{const t=await(await fetch('index.html',{cache:'no-cache'})).text(),now=+(/site\.js\?v=(\d+)/.exec(t)||[])[1];
   if(now>mine&&!$('.newv')){const d=document.createElement('div');d.className='newv';d.setAttribute('role','status');d.innerHTML='<span>A newer version of this page is ready.</span><button type="button">Refresh</button>';document.body.appendChild(d);$('button',d).addEventListener('click',()=>location.reload())}}catch(_){}};
 addEventListener('load',()=>setTimeout(look,1200));document.addEventListener('visibilitychange',look);addEventListener('focus',look)}
let ntT;function notice(type,title,text='',act){$$('.ntc').forEach(x=>x.remove());clearTimeout(ntT);const n=document.createElement('div');n.className='ntc '+type;n.setAttribute('role',type==='bad'?'alert':'status');
  n.innerHTML=`<i>${ic(type==='bad'?'info':'check',16,3)}</i><span><b>${esc(title)}</b>${text?`<small>${esc(text)}</small>`:''}${act?`<button type="button" class="link">${esc(act[0])}</button>`:''}</span>${type==='bad'?`<button type="button" class="dx" aria-label="Close">${ic('x',16,2.4)}</button>`:''}`;
  document.body.appendChild(n);const off=()=>{n.classList.add('off');setTimeout(()=>n.remove(),250)};n.querySelector('.dx')?.addEventListener('click',off);n.querySelector('.link')?.addEventListener('click',()=>{off();act[1]()});if(type!=='bad')ntT=setTimeout(off,3800);return n}
/* drag the edge of the dashboard menu to change its width (desktop). The width is remembered in this browser */
function sideDrag(){const sh=$('.osh'),sd=$('#side');if(!sh||!sd||$('.sgrip'))return;
  const K='broopi-side',DEF=240,MIN=216,max=()=>Math.max(DEF,Math.min(380,innerWidth-960)),clamp=w=>Math.round(Math.min(max(),Math.max(MIN,w)));
  let want=DEF,drag=null;try{want=+localStorage.getItem(K)||DEF}catch(_){}
  const g=document.createElement('div');g.className='sgrip';g.tabIndex=0;g.title='Drag to change the menu width. Double-click to reset.';
  g.setAttribute('role','separator');g.setAttribute('aria-orientation','vertical');g.setAttribute('aria-label','Menu width');g.setAttribute('aria-controls','side');g.setAttribute('aria-valuemin',MIN);
  sd.after(g);
  const show=()=>{const w=clamp(want);sh.style.setProperty('--sw',w+'px');sh.classList.toggle('tight',innerWidth-w<1198);g.setAttribute('aria-valuenow',w);g.setAttribute('aria-valuemax',max())},
    keep=()=>{try{want===DEF?localStorage.removeItem(K):localStorage.setItem(K,want)}catch(_){}},
    to=w=>{want=clamp(w);show()},
    end=()=>{if(!drag)return;const m=drag.m;drag=null;document.body.classList.remove('sdrag');if(m)keep()};
  g.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();g.focus({preventScroll:true});g.setPointerCapture(e.pointerId);drag={x:e.clientX,w:clamp(want),m:false};document.body.classList.add('sdrag')});
  g.addEventListener('pointermove',e=>{if(!drag)return;if(e.clientX!==drag.x)drag.m=true;if(drag.m)to(drag.w+e.clientX-drag.x)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(n=>g.addEventListener(n,end));
  g.addEventListener('dblclick',()=>{to(DEF);keep()});
  g.addEventListener('keydown',e=>{const w=clamp(want),n={ArrowLeft:w-10,ArrowRight:w+10,Home:MIN,End:max(),Enter:DEF}[e.key];if(n===undefined)return;e.preventDefault();to(n);keep()});
  addEventListener('resize',show);show()}

window.B={supWelcome,supReply,supOnline,TK_SLA,myTickets,addTicket,ticketReply,ticketClose,nearest,kmText,APOS,maskC,partyRule,stayReviews,RZP,$,$$,esc,inr,inr2,payCfg,savePay,payRule,face,add2,ownShare,payLines,ownLines,lineHTML,sumLines,guestLines,gstSplit,stayAmt,taxOf,sheet,priceSheet,notice,wait,DOTS,PAYST,RFST,XFER,POLICY,ownSt,payoutOf,cxAt,rfNo,rfSum,refundOf,otherRefunds,tripRefund,rfText,batchDoc,dOf,CO_F,coMiss,invNo,invoiceDoc,statementDoc,savePDF,U,pic,ic,logo,dashMenu,dashPop,sideDrag,CATS,TYPES,NEAR,TRENDING,GETAWAYS,AREAS,LOCS,NORTH,STAYS,GAL,AMEN,AM_IC,HOSTS,OFFERS,
 toast,showP,hideP,toggleP,place,Cal,Guests,guestText,guestN,today,addDays,addMonths,iso,fmt,fmtL,range,nightsOf,card,title,rating,rnum,beds,initHeader,applyLang,
 wished:id=>W.has(id),setWish,notifs,ntfMark,ntfDate,listingStatus,isVerified,featuredStays,user:()=>user,setUser:u=>{saveUser(u);drawMe()},gate,allTrips,saveTrip,CLEAN,BLOCKED,isFree,quote,trips,offerFor,hostOf,guideOf,HOWS,openAuth,authFlow,ownerFlow,owners,saveOwner,addOwner,issueLogin,ownerUser,ownerOut,pwHash,pwBad,syncStays,liveStays,photosOf,DEMO_OWN,logOut:()=>saveUser(null)};
}
