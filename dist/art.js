const clock=()=>document.querySelector('#time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
clock();setInterval(clock,10000);
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),clamp=v=>Math.min(1,Math.max(0,v));
const shot=document.querySelector('.shot'),scene=shot.parentElement,photo=shot.querySelector('img'),camera=shot.querySelector('.camera'),play=document.querySelector('#play');
const layers=[...shot.querySelectorAll('canvas')].map(c=>c.getContext('2d'));
let w,h,px=0,py=0,tx=0,ty=0,running=!reduce.matches,startTime=performance.now(),lastTime=0,clockTime=0,z=0,onScreen=true;
function resizeShot(){
 w=shot.clientWidth;h=shot.clientHeight;
 let lensX=photo.offsetLeft,lensY=photo.offsetTop+photo.offsetHeight*.36;
 shot.style.setProperty('--lensX',lensX+'px');shot.style.setProperty('--lensY',lensY+'px');
 let ratio=Math.min(devicePixelRatio,1.65);
 for(const ctx of layers){ctx.canvas.width=w*ratio;ctx.canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)}
 if(!running)drawOrbit(clockTime*.001,1)
}
new ResizeObserver(resizeShot).observe(shot);photo.addEventListener("load",resizeShot);
new IntersectionObserver(x=>onScreen=x[0].isIntersecting).observe(shot);
shot.onpointermove=e=>{tx=e.clientX/w-.5;ty=e.clientY/h-.5};shot.onpointerleave=()=>tx=ty=0;
function intro(){
 startTime=performance.now();
 shot.querySelectorAll('h1 span').forEach((b,i)=>b.animate([{opacity:0,translate:'0 45%',rotate:'9deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:950,delay:i*92,easing:'cubic-bezier(.16,.85,.23,1)',fill:'backwards'}));
 photo.animate([{opacity:0,scale:1.48,filter:'blur(14px)'},{opacity:1,scale:1,filter:'none'}],{duration:1260,easing:'cubic-bezier(.18,.78,.19,1)',fill:'backwards'});
 shot.querySelector('.caption').animate([{opacity:0,translate:'0 38px'},{opacity:1,translate:'0 0'}],{duration:660,delay:630,easing:'ease-out',fill:'backwards'})
}
function labelMotion(){play.textContent=running?'Ⅱ':'▷';play.setAttribute('aria-label',running?'Pause motion':'Play motion')}
play.onclick=()=>{running=!running;if(!running){shot.getAnimations({subtree:true}).forEach(a=>a.cancel());drawOrbit(clockTime*.001,1)}labelMotion()};document.querySelector('#again').onclick=()=>{running=true;labelMotion();intro()};
if(running)intro();labelMotion();
let shape=0,tint=9,meshCache=[];
const {sin,cos,PI,hypot}=Math;
function mesh(kind){
 if(meshCache[kind])return meshCache[kind];
 let vertices=[],faces=[],N=64,M=32;
 for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
 let a=i*2*PI/N,b=(j/M-.5)*PI,x=cos(a)*cos(b),y=sin(b),z=sin(a)*cos(b);
 if(kind===0){
 const length=(Math.abs(x)**8+Math.abs(y)**8+Math.abs(z)**8);
 let k=.29+.77*length;vertices.push([k*x,k*y,k*z])
 }else if(kind===1){
 const v=b*2,q=.29+.075*sin(5*a+2*v),r=.69+q*cos(v);
 vertices.push([r*cos(a),r*sin(a),q*sin(v)+.22*sin(3*a)])
 }else{
 let k=.66+.28*cos(6*a+2*b)*cos(b)**2+.07*sin(5*b);
 vertices.push([k*x,k*y,k*z])
 }
 }
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){
 let A=j*N+i,B=j*N+(i+1)%N;
 faces.push([A,B,B+N,A+N])
 }
 return meshCache[kind]={vertices,faces}
}
function chrome(ctx,kind,X,Y,R,t,hue){
 const {vertices,faces}=mesh(kind),a=.39*t+px*.86,b=.49+.36*sin(t*.65)+py*.7,c=.43+t*.14;
 const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cc=cos(c),sc=sin(c);
 let P=vertices.map(([x,y,z])=>{
 let u=x*ca+z*sa,v=z*ca-x*sa,l=y*cb-v*sb;
 return [u*cc-l*sc,u*sc+l*cc,y*sb+v*cb]
 });
 const visible=[];
 for(const f of faces){
 let [A,B,C,D]=f.map(i=>P[i]),u=C[0]-A[0],v=C[1]-A[1],w=C[2]-A[2],l=D[0]-B[0],m=D[1]-B[1],n=D[2]-B[2];
 let nx=v*n-w*m,ny=w*l-u*n,nz=u*m-v*l;
 if(kind!==1){nx=-nx;ny=-ny;nz=-nz}
 if(nz<.000001)continue;
 let norm=hypot(nx,ny,nz);nx/=norm;ny/=norm;nz/=norm;
 const band=2*nz*(ny+.24*nx),shine=Math.exp(-((band+.52)**2)*48)+.8*Math.exp(-((band-.6)**2)*135);
 const light=Math.min(99,12+32*(1-nz)+26*(1+sin(7*band+2*nx))*.5+60*shine+35*Math.pow(Math.abs(nx),7));
 visible.push([(A[2]+C[2])/2,A,B,C,D,light])
 }
 visible.sort((a,b)=>a[0]-b[0]);ctx.save();ctx.translate(X,Y);ctx.scale(R,R);ctx.lineJoin='round';ctx.lineWidth=.85/R;
 for(let [,A,B,C,D,L] of visible){
 ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.lineTo(C[0],C[1]);ctx.lineTo(D[0],D[1]);ctx.closePath();
 ctx.strokeStyle=ctx.fillStyle='hsl('+hue+' '+(L>78?48:82)+'% '+L+'%)';ctx.fill();ctx.stroke()
 }
 ctx.restore()
}
let prevDraw=-100;
function drawOrbit(t,portion){
 if(t-prevDraw<.032&&portion===1&&running)return;prevDraw=t;
 for(const ctx of layers)ctx.clearRect(0,0,w,h);
 if(!w||!h)return;
 const r=Math.min(w*.048,h*.071)*(.3+.7*portion),phone=w<=760||w<h*.91;
 layers[1].globalAlpha=portion;
 chrome(layers[1],shape,w*(phone?.855:.772)+px*r*.35,h*(phone?.42:.525)+sin(t)*r*.12,r,t,tint);
 chrome(layers[1],(shape+1)%3,w*(phone?.134:.23)-px*r*.23,h*(phone?.35:.50)+cos(t)*r*.11,r*.61,-t+2,tint+12);
 layers[1].globalAlpha=1
}
function sceneScroll(){
 let p=reduce.matches?0:clamp(-scene.getBoundingClientRect().top/Math.max(1,scene.offsetHeight-h));z=p*p*(3-2*p);
 shot.style.setProperty('--z',z);shot.style.setProperty('--travel',p);
 shot.style.setProperty('--fade',clamp((p-.38)/.17)*clamp((1-p)/.1));shot.style.setProperty('--exit',clamp(p*2.6));shot.style.setProperty('--iris',clamp((p-.78)/.22)**2);document.documentElement.style.setProperty('--reveal',clamp((p-.76)/.24)**2);shot.classList.toggle('gone',p>.39)
}
addEventListener('scroll',sceneScroll,{passive:true});addEventListener('resize',sceneScroll);resizeShot();sceneScroll();
function frame(t){
 if(onScreen&&running){
 clockTime+=Math.min(45,t-lastTime);px+=(tx-px)*.08;py+=(ty-py)*.08;
 for(let [n,v] of Object.entries({dx:px*24*(1-z),dy:py*12*(1-z),bx:-px*45,by:-py*26}))camera.style.setProperty('--'+n,v+'px');
 drawOrbit(clockTime*.001,1-(1-clamp((t-startTime-250)/1300))**3)
 }
 lastTime=t;requestAnimationFrame(frame)
}
drawOrbit(0,running?0:1);requestAnimationFrame(frame)
