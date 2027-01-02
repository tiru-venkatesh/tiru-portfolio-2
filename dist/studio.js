(()=>{
 const palettes=[['Vermilion',9],['Orchid',284],['Cobalt',227]],models=['Nova','Twisted torus','Bloom'];
 const palette=document.querySelector('#palette'),model=document.querySelector('#model'),root=document.documentElement;
 let choice=0;
 const label=document.createElement('span');label.className='choiceName';label.setAttribute('role','status');palette.parentElement.prepend(label);
 function refresh(){
 tint=palettes[choice][1];
 root.style.setProperty('--h',tint);
 label.textContent=palettes[choice][0]+' / '+models[shape];
 prevDraw=-100;drawOrbit(clockTime*.001,1);plot();
 if(!reduce.matches)layers[1].canvas.animate([{scale:'.88',opacity:.15},{scale:'1',opacity:1}],{duration:430,easing:'ease-out'})
 }
 palette.onclick=()=>{choice=(choice+1)%3;refresh()};
 model.onclick=()=>{shape=(shape+1)%3;refresh()};
 label.textContent='Vermilion / Nova';
 const board=document.querySelector('#work article');
 let panel,active=false,stamp=0;
 const observer=new IntersectionObserver(([e])=>active=e.isIntersecting);
 observer.observe(board);
 function display(){
 const v=board.querySelector('.opai,.archive');panel=null;if(!v)return;
 panel=document.createElement('canvas');panel.className='sculpt';v.prepend(panel);paint(0)
 }
 function paint(t){
 if(!panel)return;
 let s=Math.round(Math.min(750,panel.clientWidth*1.5));if(s<1)return;
 if(panel.width!==s)panel.width=panel.height=s;
 const ctx=panel.getContext('2d');ctx.clearRect(0,0,s,s);
 chrome(ctx,index===0?2:1,s/2,s/2,s*.49,t,index===0?tint+16:tint)
 }
 function loop(t){
 if(panel&&active&&running&&t-stamp>42){paint(t*.001);stamp=t}
 requestAnimationFrame(loop)
 }
 new MutationObserver(display).observe(board,{childList:true});display();requestAnimationFrame(loop);
 addEventListener('resize',()=>paint(stamp*.001))
})();
