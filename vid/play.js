/* One place that keeps every video playing. A video that stops loading (weak signal) is loaded again from where it stopped.
   vplay.want(video, true|false): play or pause. The video gets data-st = play | wait | pause, and fires "vst" when it changes. */
(()=>{const S=new Map(),phone=()=>getComputedStyle(document.documentElement).getPropertyValue('--w').trim()==='390px';
const st=(v,k)=>{if(v.dataset.st!==k){v.dataset.st=k;v.dispatchEvent(new Event('vst'))}};
const url=v=>v.dataset.vm&&phone()?v.dataset.vm:v.dataset.vs;
const get=v=>{let s=S.get(v);if(s)return s;s={want:false,at:0,t:0,moved:0,net:0,n:0,next:0,no:false};S.set(v,s);
 v.addEventListener('progress',()=>s.net=performance.now());
 v.addEventListener('timeupdate',()=>{if(!v.seeking&&v.readyState>1&&v.currentTime)s.at=v.currentTime});
 v.addEventListener('error',()=>{s.net=-1e9});
 return s};
const load=v=>{const s=get(v);if(v.getAttribute('src')||!url(v))return s;if(v.dataset.vp)v.poster=v.dataset.vp;s.net=performance.now();v.src=url(v);return s};
const play=(v,s)=>{const p=v.play();if(p)p.then(()=>s.no=false,e=>{if(e.name==='NotAllowedError'){s.no=true;st(v,'pause')}})};
/* reload from the last position */
const again=(v,s,n)=>{const at=s.at,src=v.getAttribute('src').replace(/[?&]rt=\d+$/,'');s.n++;s.net=n;s.next=n+Math.min(20000,1500*2**s.n);v.src=src+'?rt='+Date.now();if(at>.3)v.addEventListener('loadedmetadata',()=>{v.currentTime=at},{once:true});play(v,s)};
const want=(v,on)=>{const s=load(v),n=performance.now();if(on){if(!s.want){s.moved=n;s.net=n}s.want=true;s.no=false;v.preload='auto';if(v.error)again(v,s,n);else play(v,s);if(v.dataset.st!=='play')st(v,'wait')}else{s.want=false;v.pause();st(v,'pause')}};
const seek=(v,t)=>{const s=load(v);s.at=t;if(v.readyState)v.currentTime=t;else v.addEventListener('loadedmetadata',()=>{v.currentTime=s.at},{once:true});want(v,true)};
setInterval(()=>{if(document.hidden)return;const n=performance.now();S.forEach((s,v)=>{if(!s.want||s.no)return;
 if(v.currentTime!==s.t&&!v.paused&&v.readyState>1){s.t=v.currentTime;s.moved=n;s.n=0;s.next=0;st(v,'play');return}
 if(n-s.moved<700)return;st(v,'wait');
 if(v.paused&&!v.error&&v.readyState>1){play(v,s);return}
 /* no new data for 6 s, or an error: load it again, waiting longer each time */
 if(n>s.next&&(v.error||n-Math.max(s.net,s.moved)>6000))again(v,s,n)})},400);
const wake=()=>{if(document.hidden)return;S.forEach((s,v)=>{if(s.want){s.n=0;s.next=0;s.no=false;s.moved=performance.now();if(!v.error)play(v,s)}})};
addEventListener('online',wake);addEventListener('visibilitychange',wake);
window.vplay={want,seek,load};
/* case videos: fetch the header when close, download and play only on screen. All of them together are about 20 MB */
const A=document.querySelectorAll('video[data-vs][autoplay]'),near=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&load(e.target)),{rootMargin:'60% 0px'}),on=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting||S.get(e.target)?.want)want(e.target,e.isIntersecting)}),{threshold:.05});
A.forEach(v=>{near.observe(v);on.observe(v)})})();
