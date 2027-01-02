(()=>{
 if(reduce.matches)return;
 const all=s=>[...document.querySelectorAll(s)],ease='cubic-bezier(.17,.84,.24,1)',active=new Set();
 function move(el,from,delay=0,duration=700){
  if(!running||!el)return;
  const to=from.clipPath?{clipPath:from.clipPath.startsWith('circle')?'circle(75% at 50% 50%)':'inset(0 0 0 0)'}:{};const a=el.animate([from,to],{duration,delay,easing:ease,fill:'backwards'});
  active.add(a);a.onfinish=a.oncancel=()=>active.delete(a)
 }
 const lift=(el,i=0)=>move(el,{translate:'0 30px',opacity:0},i*62);
 function entrance(){
  all('header nav a,.bio>* , .story>*').forEach((el,i)=>move(el,{translate:'0 24px',opacity:0},i*68+300));
  move(photo,{clipPath:'inset(100% 0 0 0)'},100,1100)
 }
 entrance();document.querySelector('#again').addEventListener('click',entrance);
 const bar=document.createElement('div');bar.className='readout';document.body.append(bar);
 function track(){bar.style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
 addEventListener('scroll',track,{passive:true});addEventListener('resize',track);track();
 const watch=new IntersectionObserver(entries=>entries.forEach(({target:e,isIntersecting:inside})=>{
  if(!inside||!running)return;
  if(e.matches('.notepad,.finalPortrait,#signal'))move(e,{clipPath:'inset(0 100% 0 0)',opacity:.3},0,970);
  else if(e.matches('small'))move(e,{translate:'-30px 0',opacity:0});
  else if(e.matches('.history>div,.mix,.finale .row,.choices'))[...e.children].forEach(lift);
  else if(e.matches('h2'))move(e,{clipPath:'inset(0 0 100% 0)'},30,840);
  else lift(e)
 }),{threshold:.12});
 all('main small,main h2,.notepad,.mix,#signal,.choices,.history>div,#about p,#code details,.finalPortrait,.finale .row,#studio .row').forEach(e=>watch.observe(e));
 function project(){
  move(artBoard.querySelector('.visual'),{clipPath:'circle(0% at 50% 50%)'},0,810);
  all('#description>*').forEach(lift)
 }
 new MutationObserver(project).observe(artBoard,{childList:true});
 all('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)[...d.children].slice(1).forEach(lift)}));
 asks.forEach(b=>b.addEventListener('click',()=>move(document.querySelector('.answer'),{opacity:.1,translate:'12px 0'},0,380)));
 const magnetic=all('.shot .hot,header .pill,#tour,.finale a');
 magnetic.forEach(el=>{
  el.addEventListener('pointermove',e=>{
   if(!running||e.pointerType!=='mouse')return;
   const b=el.getBoundingClientRect();
   el.style.translate=(e.clientX-b.left-b.width/2)*.16+'px '+(e.clientY-b.top-b.height/2)*.24+'px'
  });
  el.onpointerleave=()=>el.style.translate=''
 });
 function state(){
  document.documentElement.classList.toggle('paused',!running);
  if(!running){active.forEach(a=>a.cancel());magnetic.forEach(el=>el.style.translate='')}
 }
 for(const e of [play,document.querySelector('#again'),document.querySelector('#tour')])e.addEventListener('click',state)
})();
