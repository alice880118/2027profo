/* Pobbi case page: film chapters, playable phone, wordmark, decision demos */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
if(!$('#v-pobbi'))return;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seen=(el,f,m='0px')=>new IntersectionObserver(e=>f(e[e.length-1].isIntersecting),{rootMargin:m,threshold:.01}).observe(el);
const press=(list,b)=>list.forEach(x=>x.setAttribute('aria-pressed',x===b));
/* film */
{const w=$('.pbv'),v=$('video',w),ch=$$('.pbch button'),T=[0,6,17,26,40];let held=calm;
const play=()=>{v.preload='auto';v.play().catch(()=>{})},tog=()=>{if(v.paused){held=false;play()}else{held=true;v.pause()}};
v.onclick=tog;$('button',w).onclick=tog;v.onplay=()=>w.classList.add('on');v.onpause=()=>w.classList.remove('on');
const tick=()=>{const t=v.currentTime;ch.forEach((b,i)=>{b.style.setProperty('--p',Math.max(0,Math.min(1,(t-T[i])/(T[i+1]-T[i]))));b.setAttribute('aria-current',t>=T[i]&&t<T[i+1])});if(!v.paused)requestAnimationFrame(tick)};
v.addEventListener('play',tick);v.addEventListener('seeked',tick);
ch.forEach((b,i)=>b.onclick=()=>{held=false;const go=()=>{v.currentTime=T[i]+.05;play()};v.readyState?go():(v.addEventListener('loadedmetadata',go,{once:true}),v.preload='auto',v.load())});
new IntersectionObserver(e=>{e[0].isIntersecting?held||play():v.pause()},{threshold:.35}).observe(v)}
/* phone */
{const s=$('.pbs'),f=$('iframe',s),sh=$('.sh',s),bs=$$('.pbt button'),ns=$$('.pbnt [data-n]');let ready=false,q=null,wheel=0;
const load=u=>{ready=false;f.src=u};
seen(s,on=>{if(on&&!f.src)load(f.dataset.src);if(!on)s.classList.remove('live')},'500px');
new IntersectionObserver(e=>{if(!e[0].isIntersecting)s.classList.remove('live')}).observe(s);
const send=k=>ready?f.contentWindow.postMessage({pobbi:k},location.origin):(q=k);
addEventListener('message',e=>{if(e.source!==f.contentWindow||e.origin!==location.origin||!e.data.pobbiReady)return;ready=true;if(q){const k=q;q=null;setTimeout(()=>send(k),2600)}});
/* the page keeps scrolling over the phone until the pointer really moves on it */
addEventListener('wheel',()=>wheel=performance.now(),{passive:true,capture:true});
sh.onclick=()=>s.classList.add('live','used');let mv=0;sh.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(performance.now()-wheel<350){mv=0;return}if(++mv>1){s.classList.add('live');mv=0}});
s.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')s.classList.remove('live')});
bs.forEach((b,i)=>b.onclick=()=>{const k=b.dataset.k;press(bs,b);s.classList.add('used');ns.forEach((n,j)=>n.hidden=j!==i+1);const st=f.dataset.src;
if(k==='start'){load(st+'?reset=1&'+Date.now());return}if(!f.src||f.src.includes('reset')){q=k;load(st+'?'+Date.now())}else send(k);
if(innerWidth<760)s.scrollIntoView({block:'center',behavior:'smooth'})})}
/* wordmark: grows from one stroke each time it comes into view, or on replay */
{const w=$('.pbw'),b=$('.pbwb',w);let t=0,on=false;const run=()=>{clearTimeout(t);w.classList.remove('go','done');w.classList.add('rdy');void w.offsetWidth;w.classList.add('go');t=setTimeout(()=>{w.classList.remove('rdy','go');w.classList.add('done')},4300)};
$('.pbf button',w).onclick=run;if(!calm){w.classList.add('rdy');new IntersectionObserver(e=>{const r=e[e.length-1].intersectionRatio;if(r>.6&&!on){on=true;run()}else if(r===0&&on){on=false;clearTimeout(t);w.classList.remove('go','done');w.classList.add('rdy')}},{threshold:[0,.61]}).observe(b)}}
$$('.pbpal button').forEach(b=>b.onclick=()=>{const s=$('span',b),t=s.dataset.t||(s.dataset.t=s.textContent);try{navigator.clipboard.writeText(t).then(()=>{s.textContent='Copied';setTimeout(()=>s.textContent=t,1100)},()=>{})}catch(_){}});
/* 1 paste */
{const p=$('.pbp'),run=()=>{p.classList.add('wait');void p.offsetWidth;setTimeout(()=>p.classList.remove('wait'),450)};$('.u button',p).onclick=run;if(!calm)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();run()}},{threshold:.6}).observe(p)}
/* 2 color: same distance formula as the app */
{const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},dist=(a,b)=>{const[r,g,l]=rgb(a),[x,y,z]=rgb(b),m=(r+x)/2;return Math.sqrt((2+m/256)*(r-x)**2+4*(g-y)**2+(2+(255-m)/256)*(l-z)**2)};
const c=$('.pbc'),bs=$$('.sw button',c),im=$$('.gr img',c);const go=b=>{press(bs,b);im.forEach(i=>i.classList.toggle('no',!i.dataset.p.split(',').some(x=>dist(x,b.dataset.c)<115)))};bs.forEach(b=>b.onclick=()=>go(b));go(bs[0])}
/* 3 reading date */
{const r=$('.pbr'),bs=$$('.wk button',r),rm=$('.rm',r),d=$('.rm em',r),F=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];bs.forEach((b,i)=>b.onclick=()=>{press(bs,b);d.textContent=F[i];rm.classList.remove('up');void rm.offsetWidth;rm.classList.add('up')})}
/* 4 backup */
{const l=$('.pbl'),b=$('.x',l);b.onclick=()=>{const o=l.classList.toggle('out');b.textContent=o?'Import backup':'Export backup'}}
})();
