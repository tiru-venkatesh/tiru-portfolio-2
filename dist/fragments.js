(()=>{
 const $=s=>document.querySelector(s);
 const canvas=document.createElement('canvas');canvas.id='shards';canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext('2d');if(!ctx)return;
 document.body.append(canvas);
 photo.insertAdjacentHTML('afterend',`<svg viewBox="0 0 1122 1402" class="portrait faceMotion" aria-hidden="true">
 <g class="lid"><path fill="#c77e50" d="M517 197Q562 182 596 216Q551 223 517 197"/><path d="M515 197Q550 213 594 214Q550 221 515 197" fill="#2b140f"/></g>
 <g class="lid"><path fill="#a45733" d="M642 222Q663 210 690 240L687 245Q654 236 642 222"/><path fill="#190f09" d="M642 222Q663 235 692 239Q677 246 642 222"/></g>
 <path class="strand" fill="#492c22" d="M422 123Q295 79 265 144Q290 86 422 123"/>
 <path class="strand" fill="#cc4524" d="M711 117Q813 167 763 242Q805 168 711 117"/>
 <path class="fold" fill="#ff6341" opacity=".45" d="M783 652Q880 635 921 718Q876 644 783 652"/>
 </svg>`);
 const face=$('.faceMotion'),last=$('.finalPortrait');
 const letters=[...shot.querySelectorAll('.initial path')];
 shot.addEventListener('pointermove',e=>{
  if(!running||reduce.matches||e.pointerType!=='mouse')return;
  const x=e.clientX/innerWidth;
  letters.forEach((p,i)=>{const a=Math.exp(-50*(x-(i+.5)/4)**2);p.style.transform='scale('+(1+.028*a)+','+(1-.07*a)+') skewX('+((e.clientY/innerHeight-.4)*8*a)+'deg)'})
 },{passive:true});
 shot.addEventListener('pointerleave',()=>letters.forEach(p=>p.style.transform=''));
 let previous=-1,frame=0,active=false,zoom=1;
 const refresh=()=>{if(!frame)frame=requestAnimationFrame(render)};
 function reset(){
  if(active){photo.style.opacity=face.style.opacity=last.style.opacity='';canvas.hidden=true;active=false}
 }
 canvas.hidden=true;
 function render(){
  frame=0;
  if(!running||reduce.matches||!photo.naturalWidth||shot.querySelector('.premiere')){reset();previous=-1;photo.style.clipPath=face.style.clipPath="";for(const key of ["--cut","--exitP","--flare"])camera.style.removeProperty(key);return}
  const W=innerWidth,H=innerHeight,compact=W<760;
  const rim=last.parentElement.getBoundingClientRect();
  const closing=rim.top<H&&rim.bottom>0;
  const p=clamp((scrollY-10)/(H*.69));
  if(p!==previous){
   previous=p;
   const front=108-144*p;
   for(const el of [photo,face]){
    el.style.clipPath=p?'polygon(0 0,100% 0,100% '+front+'%,0 '+(front+29)+'%)':'';
   }
   camera.style.setProperty('--cut',front+'%');
   camera.style.setProperty('--exitP',p);
   camera.style.setProperty('--flare',Math.min(1,p*10,(1-p)*7));
  }
  if(!closing){reset();return}
  const t=clamp((H-rim.top)/Math.min(H*.62,rim.height*.85));
  if(t<=0||t>=1){reset();return}
  const start=last.getBoundingClientRect();
  active=true;canvas.hidden=false;zoom=Math.min(devicePixelRatio,compact?1.3:1.15);
  if(canvas.width!==Math.round(W*zoom)||canvas.height!==Math.round(H*zoom)){
   canvas.width=Math.round(W*zoom);canvas.height=Math.round(H*zoom)
  }
  ctx.setTransform(zoom,0,0,zoom,0,0);ctx.clearRect(0,0,W,H);
  ctx.save();
  if(closing){
   ctx.beginPath();
   ctx.arc(rim.left+rim.width/2,rim.top+rim.height/2,Math.max(0,rim.width/2-3),0,Math.PI*2);
   ctx.clip();
  }
  const scatter=1-t;
  const reveal=clamp(scatter*16);
  last.style.opacity=1-reveal;
  const cols=compact?10:18,rows=Math.ceil(cols*1.25);
  const sw=photo.naturalWidth/cols,sh=photo.naturalHeight/rows;
  const dw=start.width/cols,dh=start.height/rows;
  const u=clamp(scatter*2.7);
  const fade=reveal*clamp(t*4);
  for(let i=0;i<cols*rows;i++){
   const x=i%cols,j=Math.floor(i/cols),r=(i*137.508)%100/100;
   const a=clamp(u*1.52-r*.52);
   const mix=a;
   const edge=(x<cols/2?1:-1);
   const px=(start.left+(x+.5)*dw)*(1-a)+(edge===1?W*r*.065:W*(1-r*.065))*a;
   const py=(start.top+(j+.5)*dh)*(1-a)+H*(.5+.48*Math.sin(r*34+j*53+t*3))*a;
   const size=(1-a)+mix*(.07+.14*r);
   ctx.globalAlpha=fade*(1-.62*mix);
   ctx.save();ctx.translate(px,py);ctx.rotate(mix*(r-.5)*5);
   const width=dw*size,height=dh*size;
   ctx.drawImage(photo,x*sw,j*sh,sw,sh,-width/2,-height/2,width+.55,height+.55);
   ctx.restore()
  }
  ctx.restore()
 }
 for(const ev of ['scroll','resize'])addEventListener(ev,refresh,{passive:true});
 photo.addEventListener('load',refresh);
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 new MutationObserver(refresh).observe(shot,{childList:true});
 reduce.addEventListener('change',refresh);refresh();
})();
(()=>{
 const visible=new Set(),io=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting?visible.add(e.target):visible.delete(e.target)));
 document.querySelectorAll('.ribbon').forEach(el=>io.observe(el));
 let prev=scrollY,at=performance.now(),id;
 addEventListener('scroll',()=>{
  const now=performance.now(),speed=(scrollY-prev)/Math.max(10,now-at);at=now;prev=scrollY;
  if(!running||reduce.matches||!visible.size)return;
  const words=[...document.querySelectorAll('.ribbon span')];
  words.forEach(w=>w.style.transform='skewX('+Math.max(-14,Math.min(14,-speed*3))+'deg)');
  clearTimeout(id);id=setTimeout(()=>words.forEach(w=>w.style.transform=''),115)
 },{passive:true})
})();
