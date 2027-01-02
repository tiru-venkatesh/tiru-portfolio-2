const work=document.querySelector('#work'),stage=document.createElement('div'),paper=document.querySelector('.paper h2');
let index=0,auto=null;
stage.className='stage';stage.append(...work.children);work.append(stage);
const artBoard=stage.querySelector('article');
function decorate(){
 const visual=artBoard.querySelector('.visual');
 if(index===1)visual.innerHTML='<div class="burger">'+['crown','salad','tomato','cheese','patty','base'].map((x,i)=>'<div class="'+x+'" style="--i:'+i+'"></div>').join('')+'</div><strong>STACK’D</strong>';
 if(index===2)visual.insertAdjacentHTML('beforeend','<div class="wheel"></div>');
 if(index===3)visual.querySelectorAll('b').forEach((x,i)=>x.style.animationDelay=-i*.12+'s');
}
function show(i){
 if(i===index)return;
 index=i;selectProject(i);decorate();
 if(running&&!reduce.matches)artBoard.animate([{opacity:.35,transform:'perspective(900px) rotateX(-8deg) translateY(24px)'},{opacity:1,transform:'none'}],{duration:560,easing:'cubic-bezier(.18,.79,.23,1)'})
}
const pinned=()=>!reduce.matches&&innerWidth>850&&innerHeight>700&&stage.offsetHeight<=innerHeight+1;
function fit(){work.classList.remove('pin');if(pinned()){work.classList.add("pin");if(stage.offsetHeight>innerHeight+1)work.classList.remove("pin")}}
buttons.forEach((b,i)=>b.onclick=()=>{
 show(i);
 if(work.classList.contains('pin')){
 auto=i;window.scrollTo({top:scrollY+work.getBoundingClientRect().top+innerHeight*(i+.5)*.72,behavior:'instant'});requestAnimationFrame(()=>auto=null)
 }
});
const historyBlock=document.querySelector('.history'),studio=document.querySelector('.orange h2'),notes=document.querySelectorAll('.sheets article');
function sync(){
 if(reduce.matches)return;
 let H=innerHeight;
 let pr=paper.getBoundingClientRect(),read=clamp((H*.96-pr.top)/(H*.4+pr.height*.45));
 paper.style.setProperty('--read',read*125+'%');
 if(work.classList.contains('pin')&&auto===null){
 let t=clamp(-work.getBoundingClientRect().top/(work.offsetHeight-H));show(Math.min(3,Math.floor(t*4)));
 stage.style.setProperty('--track',t*100+'%')
 }
 notes.forEach((n,i)=>{let a=clamp((n.getBoundingClientRect().top-H*.38)/(H*.65));n.style.rotate=(i-1)*a*11+'deg'});
 historyBlock.style.setProperty('--lineProgress',clamp((H*.62-historyBlock.getBoundingClientRect().top)/historyBlock.offsetHeight)*100+'%');
 studio.style.transform='translateX('+clamp((studio.parentElement.getBoundingClientRect().top-H*.36)/H)*40+'%)';
}
fit();sync();window.addEventListener('resize',()=>{fit();sync()});window.addEventListener('scroll',sync,{passive:true});
reduce.addEventListener('change',()=>location.reload());
