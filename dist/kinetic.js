(()=>{
 const root=document.documentElement;
 const all=s=>[...document.querySelectorAll(s)];
 const light=navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2||innerWidth<700;
 const enabled=()=>running&&!reduce.matches&&!document.hidden;
 const animations=new Set();
 function motion(el,frames,duration,delay=0){
  if(!el||!enabled()||!el.animate)return;
  const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.16,.8,.21,1)',fill:'backwards'});
  animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a)
 }
 const panelObserver=new IntersectionObserver(entries=>{
  for(const {target:el,isIntersecting} of entries){
   el.classList.toggle('performing',isIntersecting);
   if(!isIntersecting||!enabled())continue;
   if(el.matches('.proof')){
    [...el.querySelectorAll(':scope > div,p')].forEach((line,i)=>motion(line,[
     {opacity:.12,translate:'0 16px',clipPath:'inset(0 85% 0 0)'},
     {opacity:1,translate:'0 0',clipPath:'inset(0)'}],710,180+i*145))
   }else if(el.matches('.yearGrid')){
    el.querySelectorAll('.halfYear div:not(.tone0)').forEach(cell=>{
     const col=parseInt(cell.style.gridColumn),row=parseInt(cell.style.gridRow);
     motion(cell,[{scale:'.45',opacity:.3},{scale:'1.21',opacity:1,offset:.58},{scale:'1',opacity:1}],600,250+col*21+row*23)
    })
   }else if(el.matches('.editions a')){
    motion(el.querySelector('strong'),[{translate:'-15% 0',opacity:.2,clipPath:'inset(0 90% 0 0)'},{translate:'0 0',opacity:1,clipPath:'inset(0)'}],980)
   }else if(el.matches('.mix')){
    [...el.querySelectorAll('label')].forEach((node,i)=>motion(node,[{scale:'.82',opacity:.35},{scale:1,opacity:1}],650,130*i))
   }else if(el.matches('dl')){
    [...el.querySelectorAll('dt,dd')].forEach((node,i)=>motion(node,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],720,70*i))
   }else if(el.matches('.finale')){
    [...el.querySelectorAll('.row>*')].forEach((node,i)=>motion(node,[{translate:'0 36px',opacity:.15},{translate:'0 0',opacity:1}],660,260+110*i))
   }
  }
 },{threshold:.1});
 all('.proof,.yearGrid,.editions a,.mix,#about dl,.finale,.ribbon,.ticket,.opstep,.history').forEach(el=>panelObserver.observe(el));
 for(const selector of ['.ticket','.opstep','.answer','#experiment']){
  const box=document.querySelector(selector);
  new MutationObserver(()=>{
   motion(box,[{clipPath:'inset(0 85% 0 0 round 10px)'},{clipPath:'inset(0 0% 0 0 round 0px)'}],490)
  }).observe(box,{childList:true})
 }
 all('main details').forEach(el=>el.addEventListener('toggle',()=>{
  if(el.open)motion(el.querySelector(':scope > p,:scope > .split'),[{opacity:.2,translate:'0 -12px'},{opacity:1,translate:'0 0'}],590)
 }));
 if(matchMedia('(pointer:fine)').matches&&!light){
  all('#notes article,.editions a,#work article').forEach(el=>{
   const layer=()=>el.matches('#work article')?el.querySelector('.visual'):el;
   let frame=0;
   el.addEventListener('pointermove',e=>{
    if(frame||!enabled())return;
    frame=requestAnimationFrame(()=>{
     frame=0;
     const node=layer(),r=node.getBoundingClientRect();
     const x=clamp((e.clientX-r.left)/r.width)-.5,y=clamp((e.clientY-r.top)/r.height)-.5;
     node.style.rotate=(-y)+' '+x+' 0 '+(Math.hypot(x,y)*8)+'deg';
     node.style.scale='1.018'
    })
   },{passive:true});
   el.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);frame=0;layer().style.rotate=layer().style.scale=''})
  })
 }
 const marked=new WeakSet();
 function enter(el){
  if(!enabled())return;
  if(el.matches('h2')){
   const words=[...el.querySelectorAll('.syllable')];
   (words.length?words:[el]).forEach((word,i)=>motion(word,[
    {transform:'perspective(650px) translateY(.74em) rotateX(-66deg)',opacity:.16},
    {transform:'perspective(650px) translateY(0) rotateX(0)',opacity:1}
   ],900,i*95));
  }else if(el.matches('.tally')){
   motion(el,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],1450)
  }else if(el.matches('.columns,.sheets,.history,.stackline')){
   [...el.children].forEach((node,i)=>motion(node,[{translate:'0 58px',opacity:.3},{translate:'0 0',opacity:1}],850,i*105))
  }else if(el.matches('.stage article')){
   motion(el.querySelector('.visual'),[{clipPath:'inset(10% 38% round 90px)',scale:'.81'},{clipPath:'inset(0 round 16px)',scale:'1'}],1050);
   motion(el.querySelector('#description'),[{translate:'12% 0',opacity:.25},{translate:'0 0',opacity:1}],970,90)
  }else if(el.matches('.ticket,.notepad,.proof,.sample')){
   motion(el,[{transform:'perspective(850px) rotateY(-23deg) translateX(10%)',opacity:.4},{transform:'perspective(850px) rotateY(0deg) translateX(0%)',opacity:1}],960)
  }else{
   motion(el,[{translate:'-28px 0',opacity:.3},{translate:'0 0',opacity:1}],680)
  }
 }
 const reveal=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(!e.isIntersecting){marked.delete(e.target);continue}
   if(marked.has(e.target))continue;
   marked.add(e.target);enter(e.target)
  }
 },{rootMargin:'0px 0px -7% 0px'});
 all('main h2,.stage article,.columns,.sheets,.history,.stackline,.notepad,.ticket,.proof,.sample,main section small,main #questions details').forEach(el=>reveal.observe(el));
 function drawProject(){
  const visual=artBoard.querySelector('.visual');
  if(!visual.matches('.opai,.archive'))return;
  const petals=light?22:42;
  const loops=Array.from({length:petals},(_,i)=>{
   const a=i*360/petals,t=a*Math.PI/180;
   return '<ellipse cx="0" cy="'+(-126+22*Math.sin(t*3))+'" rx="'+(55+24*Math.cos(t*3))+'" ry="'+(91+16*Math.sin(t*3))+'" transform="rotate('+a+')" opacity="'+(.58+.36*Math.cos(t*3))+'"/>'
  }).join('');
  visual.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" class="iris" viewBox="-280 -280 560 560" fill="none" stroke="currentColor" stroke-width="1.5"><g>'+loops+'</g><g transform="scale(.87) rotate(9)" opacity=".48">'+loops+'</g></svg>');
  motion(visual.querySelector(':scope > strong'),[{opacity:.3,scale:'.6'},{opacity:1,scale:'1'}],850,200)
 }
 drawProject();new MutationObserver(drawProject).observe(artBoard,{childList:true});
 let timer=0,onScreen=false;
 function runWave(){
  clearInterval(timer);timer=0;
  if(onScreen&&enabled()){
   timer=setInterval(()=>{phase+=light ? .095 : .07;plot()},light?66:42)
  }
 }
 new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;runWave()}).observe(wave);
 function sync(){
  if(!enabled())animations.forEach(a=>a.cancel());
  runWave()
 }
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',()=>{if(reduce.matches)releaseIntro();running=!lite&&!reduce.matches;labelMotion();play.disabled=reduce.matches;document.querySelector('#again').disabled=reduce.matches||lite;sync()});
 document.addEventListener('visibilitychange',sync);
})();
