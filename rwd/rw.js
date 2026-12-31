(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* breakpoint resizer */
const X=document.getElementById('rwx');if(X){const $=q=>X.querySelector(q),A=q=>[...X.querySelectorAll(q)],st=$('.rws'),f=$('.rwf'),h=$('.rwd'),r=$('.rwr'),n=$('.rwn b'),MN=360,MX=1600;let w=1440,b=-1,raf=0,touched=false;
const pos=v=>v<=480?(v-MN)/(480-MN)*24:v<1024?24+(v-480)/(1024-480)*34:58+(v-1024)/(MX-1024)*42,inv=p=>p<=24?MN+p/24*(480-MN):p<58?480+(p-24)/34*(1024-480):1024+(p-58)/42*(MX-1024);
/* desktop frame: slices of the 1440 design, laid out for the current width */
const Q=$('.rwq'),el={},bx=(n,cls,l,t,wd,ht)=>{const e=el[n]||(el[n]=Q.appendChild(document.createElement('i')));e.className=cls;const o=wd>0;e.style.display=o?'':'none';if(o)e.style.cssText=`left:${l}px;top:${t}px;width:${wd}px;height:${ht}px;`;return e},
sl=(n,sx,sy,sw,sh,l,wd=sw,k=1)=>{const e=bx(n,'s',l,sy,wd,sh);if(wd>0){e.style.backgroundSize=1440*k+'px 1080px';e.style.backgroundPosition=`${-sx*k}px ${-sy}px`}},
snap=(a,v)=>a.reduce((m,x)=>x<=v?x:m,a[0]),
desk=()=>{const C=Math.min(w,1440),s=C-1440,R=C-286,mk=C>=1280;Q.style.width=C+'px';
bx('h','p',0,0,C,48);sl('h1',0,0,snap([125,230,315,402,497,620,697,768,870],C-490),48,0);sl('h2',950,0,490,48,C-490);
bx('t','p',2,51,R-2,56);sl('t1',10,51,snap([310,425,504,586,660,802,905],R)-10,56,10);
bx('m','p',2,110,mk?301:0,692);sl('m1',2,110,mk?301:0,692,2);
const l=mk?306:2,cw=860+s-l;bx('c','p',l,110,cw,692);sl('c1',312,112,snap([408,455,490,520,550,587,617,650,682,822],cw+300)-312,34,l+6);sl('c2',316,146,snap([500,560,630,708,782,858],cw+306)-316,52,l+10);
sl('c3',306,198,552,547,l,cw-2,Math.max(1,(cw-2)/552));const wd=cw>=470;sl('c4',312,748,225,50,l+6);sl('c5',wd?605:745,748,wd?245:105,50,l+cw-(wd?255:115));
bx('b','p',863+s,110,291,692);sl('b1',863,110,289,692,863+s);
bx('p','p',2,806,R-2,238);sl('p1',4,808,snap([215,258,365,455,533,590],R-200)-4,40,4);sl('p2',950,808,190,40,R-200);sl('p3',4,848,R-24,194,4);
bx('f','p',1157+s,51,281,704);sl('f1',1157,51,281,704,1157+s);bx('g','p',1157+s,758,281,240);sl('g1',1157,758,281,240,1157+s);
bx('z','p',0,1044,C,36);sl('z1',0,1046,120,34,0);sl('z2',1010,1046,430,34,C-430)};
/* virtual screen height and scale for a width: taller screens for wider devices, always filling the stage */
const geo=v=>{const S=st.clientWidth,H=st.clientHeight;if(innerWidth<760){const k=Math.min(S/v,.94);return [k,Math.min(H/k,v>=1024?1080:v>480?Math.max(1024,v*1.33):v*2.16)]}const t=v<=480?860:v>=1024?1080:860+(v-480)/544*220,k=Math.min(H/t,(S-40)/v);return [k,t]};
const draw=()=>{const S=st.clientWidth,H=st.clientHeight,[k,vh]=geo(w);f.style.width=w+'px';f.style.height=vh+'px';f.style.transform=`translate(${-w*k/2}px,${Math.max(0,(H-vh*k)/2)}px) scale(${k})`;h.style.left=S/2+w*k/2+'px';n.textContent=Math.round(w);r.value=pos(w);r.setAttribute('aria-valuetext',Math.round(w)+' px');
 const q=w>=1024?2:w>480?1:0;if(q===2)desk();if(q!==b){const first=b<0;b=q;X.dataset.b=q;A('.rwb li button').forEach((e,i)=>e.setAttribute('aria-pressed',i===q));A('.rwb .tr i').forEach((e,i)=>e.classList.toggle('on',i===q));if(!first){f.classList.remove('hit');void f.offsetWidth;f.classList.add('hit');clearTimeout(f.t);f.t=setTimeout(()=>f.classList.remove('hit'),520)}}};
const set=v=>{w=Math.max(MN,Math.min(MX,v));draw()};
const go=(v,ms=900,then)=>{cancelAnimationFrame(raf);const a=pos(w),z=pos(v),t0=performance.now();if(calm){set(v);return then&&then()}const s=t=>{const p=Math.min(1,(t-t0)/ms),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;set(p<1?inv(a+(z-a)*e):v);if(p<1)raf=requestAnimationFrame(s);else then&&then()};raf=requestAnimationFrame(s)};
const own=()=>{touched=true;cancelAnimationFrame(raf)};
r.addEventListener('input',()=>{own();set(inv(+r.value))});r.addEventListener('pointerdown',own);
A('.rwb li button').forEach((e,i)=>e.addEventListener('click',()=>{own();go([390,768,1440][i])}));
let d=null;h.addEventListener('pointerdown',e=>{own();h.setPointerCapture(e.pointerId);d={x:e.clientX,p:w*geo(w)[0]};h.classList.add('on')});h.addEventListener('pointermove',e=>{if(!d)return;const z=st.getBoundingClientRect().width/st.offsetWidth||1,g=d.p+(e.clientX-d.x)*2/z;let lo=MN,hi=MX;for(let i=0;i<18;i++){const m=(lo+hi)/2;m*geo(m)[0]<g?lo=m:hi=m}set(lo)});['pointerup','pointercancel'].forEach(t=>h.addEventListener(t,()=>{d=null;h.classList.remove('on')}));
new ResizeObserver(draw).observe(st);draw();
if(!calm){const io=new IntersectionObserver(l=>{if(!l.some(x=>x.isIntersecting))return;io.disconnect();const step=(v,wait,nx)=>setTimeout(()=>{if(!touched)go(v,1500,nx)},wait);step(768,700,()=>step(390,900,()=>step(1440,1100)))},{threshold:.6});io.observe(st)}}
/* AI workflow */
const W=document.getElementById('wfx');if(W){const A=q=>[...W.querySelectorAll(q)],L=W.querySelector('.wfl'),P=A('.wfl path'),B=A('.wfl li button'),D=A('.wfd>div');let cur=0,tm=0,len=[];
const lay=()=>{const R=L.getBoundingClientRect(),z=R.width/L.offsetWidth||1,p=B.map(b=>{const q=b.getBoundingClientRect();return [(q.left-R.left+q.width/2)/z,(q.top-R.top+q.height/2)/z]});if(!R.width)return;const v=innerWidth<760;let s=`M${p[0]}`;len=[0];for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,e]=p[i];s+=v?`C${a} ${(b+e)/2} ${c} ${(b+e)/2} ${c} ${e}`:`C${(a+c)/2} ${b} ${(a+c)/2} ${e} ${c} ${e}`;P[0].setAttribute('d',s);len.push(P[0].getTotalLength())}P[1].setAttribute('d',s);P[1].style.strokeDasharray=len.at(-1)+10;off()};
const off=()=>{P[1].style.strokeDashoffset=len.at(-1)+10-len[cur]};
const pick=i=>{cur=i;B.forEach((b,n)=>{b.setAttribute('aria-pressed',n===i);b.classList.toggle('dn3',n<i)});D.forEach((e,n)=>e.classList.toggle('on',n===i));off()};
B.forEach((b,i)=>b.addEventListener('click',()=>{clearTimeout(tm);tm=-1;pick(i)}));
new ResizeObserver(lay).observe(L);B.forEach(b=>new ResizeObserver(lay).observe(b));lay();pick(0);
if(!calm){const io=new IntersectionObserver(l=>{if(!l.some(x=>x.isIntersecting))return;io.disconnect();const nx=()=>{if(tm===-1||cur>=4)return;tm=setTimeout(()=>{if(tm===-1)return;pick(cur+1);nx()},2200)};nx()},{threshold:.6});io.observe(L)}}})();
