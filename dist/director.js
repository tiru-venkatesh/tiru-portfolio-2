(()=>{
 const tunnel=document.querySelector('.tunnel'),tour=document.querySelector('#tour'),end=document.querySelector('footer'),finale=document.createElement('div');
 finale.className='finale';
 finale.append(...[...end.children].slice(0,-1));end.prepend(finale);
 finale.insertAdjacentHTML('afterbegin','<div class="finalOrbit"></div><img class="finalPortrait" src="waves.png" alt="">');
 const rings=Array.from({length:28},()=>tunnel.appendChild(document.createElement('i')));
 const stop=document.createElement('button');stop.id='stop';stop.hidden=true;stop.textContent='Stop tour ×';document.body.append(stop);
 const car=`<div class="road"></div><svg class="ride" viewBox="0 0 520 220" aria-hidden="true"><defs><linearGradient id="bodyPaint" x2="0" y2="1"><stop stop-color="#eafaff"/><stop offset=".16" stop-color="#5093ff"/><stop offset=".55" stop-color="#203d99"/><stop offset="1" stop-color="#090f25"/></linearGradient><linearGradient id="wind" x2=".2" y2="1"><stop stop-color="#495e8e"/><stop offset=".5" stop-color="#170c14"/><stop offset="1" stop-color="#04030b"/></linearGradient></defs>
 <ellipse cx="260" cy="189" rx="240" ry="20" fill="#627bff" opacity=".3"/>
 <g fill="#09070b"><rect x="36" y="98" width="62" height="99" rx="13"/><rect x="422" y="98" width="62" height="99" rx="13"/></g>
 <path d="M25 85L90 67 145 21Q260 4 375 21L430 67 495 85 485 151 428 176H92L35 151Z" fill="url(#bodyPaint)"/>
 <path d="M107 68L151 26Q260 12 369 26L413 68Z" fill="url(#wind)"/>
 <path d="M18 54H502L480 65H40Z M95 61h18v20H95z M407 61h18v20h-18z" fill="#170f14"/>
 <path d="M22 54H498M40 82L105 73H415L480 82" class="rim"/>
 <path d="M32 90L174 94 207 109H313L346 94 488 90 462 131 340 145H180L58 131Z" fill="#10090d"/>
 <path class="lights" d="M43 98L154 101 177 116 65 110ZM477 98L366 101 343 116 455 110Z" fill="#ff3824" stroke="#ffd0ad" stroke-width="3"/>
 <path d="M79 150H441L394 180H126Z" fill="#08070b"/><path d="M150 155L156 183M205 155L207 183M260 155V183M315 155L313 183M370 155L364 183" stroke="#422431" stroke-width="6"/>
 <g fill="#080509" stroke="#bba6a7" stroke-width="4"><circle cx="83" cy="146" r="12"/><circle cx="437" cy="146" r="12"/></g></svg>`;
 new MutationObserver(()=>{const v=artBoard.querySelector('.velocity');if(v&&!v.querySelector('.ride'))v.insertAdjacentHTML('beforeend',car)}).observe(artBoard,{childList:true});
 const toolkit=document.querySelector('#about dl');
 [...toolkit.children].forEach((x,i)=>x.style.transitionDelay=Math.floor(i/2)*.095+'s');
 new IntersectionObserver(([e])=>toolkit.classList.toggle('ready',e.isIntersecting)).observe(toolkit);
 function update(){
 if(reduce.matches)return;
 const p=clamp(-scene.getBoundingClientRect().top/Math.max(1,scene.offsetHeight-h));
 if(p>.36&&p<1)rings.forEach((ring,i)=>{
 const q=(i/28+p*1.75)%1;
 ring.style.cssText='--depth:'+(-2400+q*3070)+';--turn:'+(p*185+q*122)+';--light:'+(Math.sin(q*Math.PI)*.9)
 });
 const f=clamp(1-finale.getBoundingClientRect().top/innerHeight);
 finale.querySelector('img').style.transform='translateY('+((1-f)*44)+'%) scale('+(1.3-.3*f)+')';
 finale.querySelector('h2').style.translate=(f-1)*28+'% 0'
 }
 addEventListener('scroll',update,{passive:true});update();
 for(const block of [...notes,artBoard]){
 const target=()=>block===artBoard?block.querySelector('.visual'):block;
 block.addEventListener('pointermove',e=>{
 if(reduce.matches||e.pointerType!=='mouse')return;
 const r=block.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 target().style.transform='perspective(1100px) rotateY('+x*15+'deg) rotateX('+(-y*13)+'deg)'
 });
 block.onpointerleave=()=>target().style.transform=''
 }
 const lab=document.querySelector('#motion');let inLab=false,stamp=0;
 new IntersectionObserver(([e])=>inLab=e.isIntersecting).observe(lab);
 let tourStart=null,stops=[],tourHeight=0;
 function cancel(){tourStart=null;stop.hidden=true}
 stop.onclick=cancel;
 for(const type of ['wheel','touchstart','pointerdown','keydown','resize'])addEventListener(type,e=>{if(tourStart!==null&&e.target!==stop)cancel()},{passive:true});
 function route(){
 const top=x=>document.querySelector(x).getBoundingClientRect().top+scrollY,limit=document.documentElement.scrollHeight-innerHeight;
 const pin=work.classList.contains('pin'),offset=top('#work');
 stops=[[0,0],[2,0],[5.4,top('#focus')],[7,top('#focus')],[8.4,offset]];
 for(let n=0;n<4;n++)stops.push([9+n*2.1,offset+(pin?(work.offsetHeight-innerHeight)*(n+.5)/4:Math.max(0,stage.offsetHeight-innerHeight)*n/3),n]);
 for(let [second,id] of [[17.7,'karna'],[20,'code'],[22,'notes'],[24.6,'motion'],[27,'about'],[29,'path'],[31,'studio'],[33,'contact']])stops.push([second,Math.min(limit,top('#'+id))]);
 stops.push([35,limit],[36,limit]);tourHeight=limit;
 }
 tour.onclick=()=>{window.scrollTo({top:0,behavior:'instant'});running=true;labelMotion();intro();route();tourStart=performance.now();stop.hidden=false};
 function animate(now){
 if(inLab&&running&&now-stamp>45){phase+=.055;plot();stamp=now}
 if(tourStart!==null){
 let t=Math.max(0,(now-tourStart)/1000);
 if(t>=36){cancel()}else{
 let j=stops.findIndex(v=>v[0]>t);if(j>0){
 let [a,y,i]=stops[j-1],[b,Y]=stops[j],u=clamp((t-a)/(b-a));
 if(!work.classList.contains('pin')&&i!==undefined)show(i);
 window.scrollTo({top:Math.min(tourHeight,y+(Y-y)*u*u*(3-2*u)),behavior:'instant'});
 stop.style.setProperty('--elapsed',100*t/36+'%')
 }}
 }
 requestAnimationFrame(animate)
 }
 requestAnimationFrame(animate)
})();
