const work=document.querySelector('#work'),stage=document.createElement('div');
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
 const old=artBoard.querySelector('.visual'),dir=i>index?1:-1;
 const leaving=running&&!reduce.matches&&old?old.cloneNode(true):null;
 index=i;selectProject(i);decorate();
 const fresh=artBoard.querySelector('.visual');
 if(leaving&&fresh){
  leaving.querySelectorAll('.leaving').forEach(el=>el.remove());leaving.classList.add('leaving');fresh.append(leaving);
  const slide=leaving.animate([{transform:'translateX(0)'},{transform:'translateX('+(-dir*104)+'%)'}],{duration:620,easing:'cubic-bezier(.65,0,.19,1)',fill:'both'});
  slide.onfinish=slide.oncancel=()=>leaving.remove()
 }
}
buttons.forEach((b,i)=>b.onclick=()=>show(i));
