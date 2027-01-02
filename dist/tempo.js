(()=>{
 const group=(s,el=document)=>Array.from(el.querySelectorAll(s));
 const waveA=document.querySelector('.currents svg');
 const waveB=waveA.cloneNode(false);
 group('path',waveA).slice(6).forEach(p=>waveB.append(p));
 waveA.after(waveB);
 if(reduce.matches)return;
 const active=new Map();
 const easing='cubic-bezier(.17,.78,.22,1)';
 function glide(el,frames,ms=540,delay=0){
  if(!running||!el)return;
  active.get(el)?.cancel();
  const a=el.animate(frames,{duration:ms,delay,easing,fill:'backwards'});
  active.set(el,a);
  a.onfinish=a.oncancel=()=>{if(active.get(el)===a)active.delete(el)}
 }
 function rise(el,i=0){
  glide(el,[{translate:'0 18px',opacity:.65},{translate:'0 0',opacity:1}],490,i*55)
 }
 function arrival(){
  group('header .logo,header nav a,header .pill').forEach(rise);
  group('.bio small,.bio h2,.bio .hot,.story p,#tour').forEach((el,i)=>rise(el,i+9));
  glide(waveA.parentElement,[{scale:'1 .32',opacity:.16},{scale:'1 1',opacity:.47}],1150)
 }
 arrival();
 for(const id of ['again','tour'])document.getElementById(id).addEventListener('click',arrival);
 play.addEventListener('click',()=>{if(!running)active.forEach(a=>a.cancel())});

 new MutationObserver(()=>{

  group('#description>*').forEach(rise)
 }).observe(artBoard,{childList:true});
 for(const [selector,children] of [['.ticket','em,blockquote,h3,p'],['#experiment',':scope > div'],['.answer',null]]){
  const box=document.querySelector(selector);
  new MutationObserver(()=>{
   if(children)group(children,box).forEach(rise);
   else glide(box,[{translate:'12px 0',opacity:.6},{translate:'0 0',opacity:1}],340)
  }).observe(box,{childList:true})
 }
 group('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)rise(d.querySelector('.split,p'))}));
 group('.switch button,.asks button,.choices button,.mix button,#palette').forEach(b=>b.addEventListener('click',()=>glide(b,[{scale:'.94'},{scale:'1.04'},{scale:'1'}],310)));
 const cards=group('.columns:not(#experiment)>div,.sheets article,#about dt,#about dd,.history>div,.mix label,.jump a,.stackline>*');
 cards.forEach(el=>el.style.setProperty('--delay',Math.min(5,[...el.parentElement.children].indexOf(el))*3+'%'));
 const seen=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(!e.isIntersecting){active.get(e.target)?.cancel();continue}
   if(!running)continue;
   const el=e.target;
   if(el.matches('.notepad,.proof,.ticket'))glide(el,[{rotate:'1.5deg',translate:'0 18px'},{rotate:'0deg',translate:'0 0'}],650);
   else if(el.matches('.finalPortrait'))glide(el,[{scale:'.93',opacity:.78},{scale:1,opacity:1}],800);
   else rise(el)
  }
 },{threshold:.08});
 group('.notepad,.proof,.ticket,.finalPortrait,.finale .row,#studio .row,#about p,.choices,.mix button').forEach(el=>seen.observe(el));
 if(!CSS.supports('animation-timeline:view()'))cards.forEach(el=>seen.observe(el))
})();
