const clock=()=>document.querySelector('#time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
clock();setInterval(clock,10000);
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),clamp=v=>Math.min(1,Math.max(0,v));
const shot=document.querySelector('.shot'),scene=shot.parentElement,photo=shot.querySelector('img'),camera=shot.querySelector('.camera'),play=document.querySelector('#play');
let lite=false;try{const pref=localStorage.getItem("lightMotion");if(pref)lite=pref==="yes"}catch{}
let running=!lite&&!reduce.matches,tint=344,z=0,h=0,w=0,lastProgress=-1;
function resizeShot(){w=shot.clientWidth;h=shot.clientHeight;lastProgress=-1}
resizeShot();new ResizeObserver(resizeShot).observe(shot);
let targetX=0,targetY=0,xPos=0,yPos=0,pointerFrame=0;
function shift(){
 pointerFrame=0;
 const settled=Math.abs(targetX-xPos)+Math.abs(targetY-yPos)<.002;
 xPos=settled?targetX:xPos+(targetX-xPos)*.18;
 yPos=settled?targetY:yPos+(targetY-yPos)*.18;
 for(const [name,value] of [['dx',xPos*19],['dy',yPos*10],['bx',xPos*36],['by',yPos*22]])
 camera.style.setProperty('--'+name,value.toFixed(2)+'px');
 if(!settled&&running)pointerFrame=requestAnimationFrame(shift)
}
function targetPoint(x,y){
 targetX=x;targetY=y;
 if(!pointerFrame)pointerFrame=requestAnimationFrame(shift)
}
shot.onpointermove=e=>{
 if(running&&e.pointerType==='mouse'&&z<.5&&w&&h)targetPoint(e.clientX/w-.5,e.clientY/h-.5)
};
shot.onpointerleave=()=>targetPoint(0,0);
let releaseIntro=()=>{};
function intro(){
 releaseIntro();
 if(reduce.matches||!running||!shot.animate)return;
 const effects=[], pieces=[],abort=new AbortController();
 const animate=(node,frames,duration,delay=0,easing='cubic-bezier(.2,.75,.2,1)')=>{
  const a=node.animate(frames,{duration,delay,easing,fill:'both'});
  effects.push(a);return a
 };
 const finish=()=>{
  abort.abort();
  effects.forEach(a=>a.cancel());
  pieces.forEach(node=>node.remove());
 };
 releaseIntro=finish;
 for(const type of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(type,finish,{signal:abort.signal,passive:true});
 curtain(animate,pieces);
 window.addEventListener('scroll',()=>{if(scrollY>2)finish()},{passive:true,signal:abort.signal});
 const word=shot.querySelector('h1 span');
 animate(word,[{transform:'translateY(42%) scale(.53)'},{transform:'translateY(42%) scale(.53)',offset:.33},{transform:'none'}],1140,650,'cubic-bezier(.65,0,.2,1)');
 word.querySelectorAll('.initial path').forEach((path,i)=>{
  animate(path,[
   {stroke:'currentColor',strokeWidth:3,strokeDasharray:'1',strokeDashoffset:1,fillOpacity:0},
   {stroke:'currentColor',strokeWidth:3,strokeDasharray:'1',strokeDashoffset:0,fillOpacity:0,offset:.61},
   {stroke:'currentColor',strokeWidth:0,strokeDasharray:'1',strokeDashoffset:0,fillOpacity:1}
  ],720,630+i*65,'ease-in-out')
 });
 [shot.querySelector('header'),shot.querySelector('.caption')].forEach((el,i)=>animate(el,[{opacity:0,translate:'0 '+(i?24:-18)+'px'},{opacity:1,translate:'0 0'}],510,1440+i*210));
 const hold=animate(photo,[{opacity:0},{opacity:0}],3600);
 const assemble=()=>{
  if(abort.signal.aborted||!photo.naturalWidth)return;
  const delay=Math.max(0,1170-(hold.currentTime||0));
  try{sketch(animate,pieces,delay)}catch{}
  const join=animate(photo,[
   {clipPath:'polygon(0 0,100% 0,100% -30%,0 0%)',opacity:.12},
   {clipPath:'polygon(0 0,100% 0,100% 28%,0 58%)',opacity:1,offset:.45},
   {clipPath:'polygon(0 0,100% 0,100% 101%,0 131%)',opacity:1}
  ],940,delay+385,'cubic-bezier(.43,0,.18,1)');
  const slash=camera.querySelector('.flashBand');
  if(slash)animate(slash,[{translate:'0 -40%',opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.64},{translate:'0 110%',opacity:0}],940,delay+385,'cubic-bezier(.43,0,.18,1)');
  hold.cancel();
  join.onfinish=finish
 };
 if(photo.complete)assemble();
 else photo.addEventListener('load',assemble,{once:true,signal:abort.signal});
 hold.onfinish=finish
}
function labelMotion(){document.documentElement.classList.toggle('paused',!running);play.textContent=running?'Ⅱ':'▷';play.setAttribute('aria-label',running?'Pause motion':'Play motion')}
play.onclick=()=>{if(reduce.matches)return;if(lite){document.querySelector('#lite').click();return}running=!running;if(!running){shot.getAnimations({subtree:true}).filter(a=>!a.animationName).forEach(a=>a.cancel());targetPoint(0,0)}labelMotion()};document.querySelector('#again').onclick=()=>{if(!lite){window.scrollTo({top:0,behavior:'instant'});running=true;labelMotion();intro()}};
if(running&&!scrollY&&(!location.hash||location.hash==="#top"))intro();labelMotion();
