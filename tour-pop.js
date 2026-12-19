/* City tour popup on the homepage (client, 19 Dec): opens once per visit (browser session), leads to tours.html */
(()=>{
if(!window.B)return;
const K='broopi-tour-pop',CUP=n=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h12v4.5A5.5 5.5 0 0 1 10.5 19h-1A5.5 5.5 0 0 1 4 13.5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c0 1.2.9 1.4.9 2.6M12 3.5c0 1.2.9 1.4.9 2.6"/></svg>`,ic=(k,n,w)=>k==='cup'?CUP(n):B.ic(k,n,w);
try{if(sessionStorage.getItem(K)||/[?&]notour\b/.test(location.search))return}catch(_){}
const css=`
.tpu{position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:20px}
.tpu-bg{position:absolute;inset:0;background:rgba(22,6,48,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .35s}
.tpu.on .tpu-bg{opacity:1}
.tpu-c{position:relative;width:min(900px,100%);display:grid;grid-template-columns:1fr 1fr;border-radius:30px;overflow:hidden;background:#fff;box-shadow:0 50px 100px -40px rgba(20,0,50,.75);
 transform:perspective(1400px) rotateX(16deg) translateY(50px) scale(.93);opacity:0;transition:transform .7s cubic-bezier(.2,.9,.25,1.08),opacity .45s;transform-origin:50% 100%}
.tpu.on .tpu-c{transform:none;opacity:1}
.tpu.off .tpu-c{transform:perspective(1400px) rotateX(-8deg) translateY(30px) scale(.95);opacity:0;transition-duration:.3s}
.tpu.off .tpu-bg{opacity:0}
.tpu-3d{position:relative;min-height:460px;background:radial-gradient(120% 90% at 20% 10%,#7c22c4 0%,#4a1a8c 45%,#22093f 100%);perspective:1000px;overflow:hidden}
.tpu-3d::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 80% 85%,rgba(246,198,255,.28),transparent 45%),radial-gradient(circle at 15% 80%,rgba(255,255,255,.1),transparent 40%)}
.tpu-st{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(calc(12deg + var(--ry,0deg))) rotateY(calc(-14deg + var(--rx,0deg)));transition:transform .25s ease-out}
.tpu-pc{position:absolute;width:46%;background:#fff;border-radius:16px;padding:7px 7px 9px;box-shadow:0 26px 40px -18px rgba(0,0,0,.6);transform-style:preserve-3d;opacity:0;transition:opacity .5s,transform .9s cubic-bezier(.2,.9,.25,1.1)}
.tpu-pc img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:11px}
.tpu-pc b{display:block;font-size:13px;color:#1e1446;margin:7px 3px 0;line-height:1.2}
.tpu-pc small{display:block;font-size:11px;color:#6b6580;margin:1px 3px 0}
.tpu-pc i{position:absolute;top:-10px;right:-10px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#b213ec,#7a1fc9);color:#fff;box-shadow:0 8px 16px -8px rgba(60,10,120,.8)}
.tpu-pc:nth-child(1){left:6%;top:8%;--t:translateZ(10px) rotateZ(-7deg)}
.tpu-pc:nth-child(2){left:50%;top:5%;--t:translateZ(50px) rotateZ(6deg)}
.tpu-pc:nth-child(3){left:8%;top:48%;--t:translateZ(70px) rotateZ(4deg)}
.tpu-pc:nth-child(4){left:48%;top:50%;--t:translateZ(110px) rotateZ(-5deg)}
.tpu-pc{transform:var(--t) translateZ(-260px) translateY(40px)}
.tpu.on .tpu-pc{opacity:1;transform:var(--t)}
.tpu.on .tpu-pc:nth-child(1){transition-delay:.15s}.tpu.on .tpu-pc:nth-child(2){transition-delay:.25s}.tpu.on .tpu-pc:nth-child(3){transition-delay:.35s}.tpu.on .tpu-pc:nth-child(4){transition-delay:.45s}
.tpu-pc>div{animation:tpuF 5s ease-in-out infinite}
.tpu-pc:nth-child(2)>div{animation-delay:-1.2s}.tpu-pc:nth-child(3)>div{animation-delay:-2.5s}.tpu-pc:nth-child(4)>div{animation-delay:-3.7s}
@keyframes tpuF{50%{transform:translateY(-8px)}}
.tpu-pin{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);color:#fff;font-size:12.5px;font-weight:600;white-space:nowrap;backdrop-filter:blur(6px)}
.tpu-t{padding:38px 36px 30px;display:flex;flex-direction:column}
.tpu-k{display:inline-flex;align-items:center;gap:7px;align-self:flex-start;padding:6px 12px;border-radius:999px;background:#f6e6fd;color:#9512cf;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.tpu-t h2{font-size:clamp(28px,3.2vw,38px);line-height:1.04;letter-spacing:-.03em;color:#1e1446;margin:14px 0 10px}
.tpu-t h2 em{display:block;font-family:Caveat,cursive;font-style:normal;font-size:1.12em;letter-spacing:0;background:linear-gradient(135deg,#b213ec,#7a1fc9 55%,#4a2c96);-webkit-background-clip:text;background-clip:text;color:transparent;margin-top:2px}
.tpu-t p{margin:0;color:#6b6580;font-size:15px;line-height:1.55}
.tpu-ch{display:flex;flex-wrap:wrap;gap:7px;margin:18px 0 22px}
.tpu-ch a{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid #ecc9f7;background:#fcf5ff;color:#3b3355;font-size:13px;font-weight:600;text-decoration:none;transition:background .2s,border-color .2s}
.tpu-ch a:hover{background:#f6e6fd;border-color:#9512cf}
.tpu-ch svg{color:#9512cf}
.tpu-b{display:flex;gap:10px;margin-top:auto}
.tpu-b .btn{flex:1;justify-content:center;min-height:50px;padding:0 16px}
.tpu-b .btn svg{flex:none}
.tpu-l{align-self:center;margin-top:12px;border:0;background:none;font:inherit;font-size:13.5px;font-weight:600;color:#6b6580;cursor:pointer;padding:6px 10px;border-radius:8px}
.tpu-l:hover{color:#1e1446;background:#fcf5ff}
.tpu-x{position:absolute;top:14px;right:14px;z-index:3;width:38px;height:38px;border-radius:50%;border:0;background:#fff;color:#1e1446;display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 18px -8px rgba(30,10,60,.5)}
.tpu-x:hover{background:#f6e6fd}
.tpu-cr{position:absolute;left:12px;top:12px;font-size:10.5px;color:rgba(255,255,255,.7);text-decoration:none}
.tpu-cr:hover{color:#fff;text-decoration:underline}
@media(max-width:760px){
 .tpu{padding:0;place-items:end center}
 .tpu-c{grid-template-columns:1fr;border-radius:24px 24px 0 0;max-height:92vh;overflow-y:auto;transform:translateY(100%);transform-origin:50% 100%}
 .tpu.off .tpu-c{transform:translateY(100%)}
 .tpu-3d{min-height:0;height:220px}
 .tpu-pc{width:34%;padding:5px 5px 7px;border-radius:12px}
 .tpu-pc img{border-radius:8px}
 .tpu-pc b{font-size:11px;margin-top:5px}.tpu-pc small{display:none}
 .tpu-pc i{width:24px;height:24px;top:-7px;right:-7px}
 .tpu-pc:nth-child(1){left:5%;top:12%}.tpu-pc:nth-child(2){left:33%;top:6%}.tpu-pc:nth-child(3){left:61%;top:12%}.tpu-pc:nth-child(4){left:33%;top:46%;display:none}
 .tpu-pin{bottom:12px;font-size:11.5px;padding:6px 11px}
 .tpu-t{padding:20px 18px calc(16px + env(safe-area-inset-bottom))}
 .tpu-k{font-size:11px;padding:5px 10px}
 .tpu-t h2{font-size:27px;margin:10px 0 6px}
 .tpu-t p{font-size:13.5px}
 .tpu-ch{gap:6px;margin:12px 0 16px}
 .tpu-ch a{font-size:12px;padding:6px 10px}
 .tpu-b .btn{min-height:46px;font-size:14.5px}
 .tpu-l{margin-top:6px;font-size:13px}
 .tpu-x{width:34px;height:34px;top:10px;right:10px}
}
@media(prefers-reduced-motion:reduce){.tpu-c,.tpu-pc,.tpu-bg,.tpu-st{transition:none!important}.tpu-pc>div{animation:none}}`;
const PC=[['vidhana','Vidhana Soudha','Famous places','building'],['chaat','VV Puram Food Street','Street food','grill'],['brahmins','Filter coffee','Coffee places','cup'],['nandi','Nandi Hills','Sunrise treks','mountain']];
const CH=[['famous','Famous places','building'],['food','Food streets','grill'],['coffee','Coffee','cup'],['treks','Treks','mountain'],['adventure','Adventure','tent'],['daytrip','1-day trips','car']];
let el,last,tries=0;
const busy=()=>document.querySelector('#hpops .pop:not([hidden]),.modal:not([hidden]),.sheet.open,dialog[open]')||document.activeElement&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
function open(){
  if(busy()){if(++tries<4)setTimeout(open,4000);return}
  try{sessionStorage.setItem(K,'1')}catch(_){}
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  el=document.createElement('div');el.className='tpu';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','tpuT');
  el.innerHTML=`<div class="tpu-bg" data-x></div><div class="tpu-c">
   <button type="button" class="tpu-x" data-x aria-label="Close">${ic('x',18,2.6)}</button>
   <div class="tpu-3d"><a class="tpu-cr" href="tours.html#credits">Photo credits</a><div class="tpu-st" aria-hidden="true">${PC.map(([k,b,s,i])=>`<div class="tpu-pc"><div><img src="img/tour/${k}.jpg" alt=""><b>${b}</b><small>${s}</small></div><i>${ic(i,14,2.4)}</i></div>`).join('')}</div>
    <span class="tpu-pin">${ic('pin',14,2.4)}Bengaluru and 1-day trips nearby</span></div>
   <div class="tpu-t"><span class="tpu-k">${ic('sparkle',13,2.4)}New · Broopi City Tour</span>
    <h2 id="tpuT">Explore Bengaluru <em>like a local</em></h2>
    <p>Famous places, food streets like VV Puram, filter coffee, sunrise treks, adventure and one-day trips, with a day planner for your stay.</p>
    <div class="tpu-ch">${CH.map(([k,t,i])=>`<a href="tours.html#${k}">${ic(i,14,2.3)}${t}</a>`).join('')}</div>
    <div class="tpu-b"><a class="btn" href="tours.html" id="tpuGo">${ic('pin',18,2.4)}Start the city tour</a><a class="btn ghost" href="tours.html#plan">${ic('sparkle',18,2.3)}Plan my day</a></div>
    <button type="button" class="tpu-l" data-x>Maybe later</button></div></div>`;
  document.body.appendChild(el);last=document.activeElement;document.documentElement.style.overflow='hidden';
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));
  setTimeout(()=>{const g=el.querySelector('#tpuGo');g&&g.focus({preventScroll:true})},350);
  el.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close()});
  document.addEventListener('keydown',key);
  const c=el.querySelector('.tpu-3d'),s=el.querySelector('.tpu-st');
  if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();s.style.setProperty('--rx',((e.clientX-r.left)/r.width-.5)*16+'deg');s.style.setProperty('--ry',-((e.clientY-r.top)/r.height-.5)*12+'deg')});
    c.addEventListener('pointerleave',()=>{s.style.setProperty('--rx','0deg');s.style.setProperty('--ry','0deg')})}
}
function key(e){if(!el)return;if(e.key==='Escape'){e.preventDefault();close()}
  else if(e.key==='Tab'){const f=[...el.querySelectorAll('a[href],button')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
function close(){if(!el)return;const x=el;el=null;document.removeEventListener('keydown',key);x.classList.remove('on');x.classList.add('off');document.documentElement.style.overflow='';
  setTimeout(()=>x.remove(),matchMedia('(prefers-reduced-motion:reduce)').matches?0:320);if(last&&last.focus)last.focus({preventScroll:true})}
const go=()=>setTimeout(open,1400);
document.readyState==='complete'?go():addEventListener('load',go,{once:true});
})();
