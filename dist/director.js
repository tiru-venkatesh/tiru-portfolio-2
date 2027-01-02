(()=>{
 const tour=document.querySelector('#tour'),end=document.querySelector('footer'),finale=document.createElement('div');
 finale.className='finale';
 finale.append(...[...end.children].slice(0,-1));end.prepend(finale);
 finale.insertAdjacentHTML('afterbegin','<div class="finalOrbit"><img class="finalPortrait" src="character.png" alt=""></div>');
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
 new MutationObserver(()=>{const v=artBoard.querySelector(':scope > .velocity');if(v&&!v.querySelector('.ride'))v.insertAdjacentHTML('beforeend',car)}).observe(artBoard,{childList:true});
 let timer;
 function cancel(){clearTimeout(timer);stop.hidden=true}
 stop.onclick=cancel;
 for(const type of ['wheel','touchstart','pointerdown','keydown','resize'])addEventListener(type,e=>{if(e.target!==stop)cancel()},{passive:true});
 tour.onclick=()=>{
  cancel();running=!lite&&!reduce.matches;labelMotion();stop.hidden=false;intro();
  const route=['top','work','work','work','work','karna','platform','civic','code','activity','review','notes','bench','motion','craft','about','path','vision','studio','questions','contact'];
  function visit(i){
   if(i===route.length){cancel();return}
   const id=route[i];
   if(id==='work')show(i-1);
   document.getElementById(id).scrollIntoView({behavior:!running?'instant':'smooth',block:'start'});
   stop.style.setProperty('--elapsed',(i+1)*100/route.length+'%');
   timer=setTimeout(()=>visit(i+1),id==='work'?2700:3400)
  }
  visit(0)
 }
})();
