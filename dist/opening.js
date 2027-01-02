function curtain(animate,pieces){
 const cover=document.createElement('div');
 cover.className='premiere';
 cover.setAttribute('aria-hidden','true');
 cover.innerHTML='<div></div><div></div><svg viewBox="0 0 310 130" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="4"><path pathLength="1" d="M9 48Q-2 33 71 25T201 12 M109 15C88 41 42 126 60 112L122 55 Q82 110 143 61 L133 81Q155 46 167 52Q146 80 189 55Q155 108 219 54 Q191 100 243 72 M128 39l3 -4 M28 117Q126 78 299 86"/></svg>';
 shot.append(cover);pieces.push(cover);
 animate(cover.lastChild.firstChild,[{strokeDasharray:'1',strokeDashoffset:1},{strokeDasharray:'1',strokeDashoffset:0}],660,0,'ease-in-out');
 animate(cover.lastChild,[{opacity:1},{opacity:0}],220,580);
 [...cover.children].slice(0,2).forEach((p,i)=>animate(p,[{transform:'none'},{transform:'translateX('+(i?101:-101)+'%)'}],580,565,'cubic-bezier(.76,0,.21,1)'));
}
let ink;
function sketch(animate,pieces,delay){
 if(!ink){
  const el=document.createElement('canvas');el.width=420;el.height=525;
  const ctx=el.getContext('2d');if(!ctx)return;
  ctx.drawImage(photo,0,0,420,525);
  const pixels=ctx.getImageData(0,0,420,525),data=pixels.data;
  for(let j=0;j<data.length-1680;j+=4){
   const edge=Math.abs(data[j+1]-data[j+5])+Math.abs(data[j+1]-data[j+1681])+Math.abs(data[j+3]-data[j+7])+Math.abs(data[j+3]-data[j+1683]);
   data[j]=255;data[j+1]=216;data[j+2]=183;data[j+3]=Math.min(255,edge*2.8);
  }
  ctx.putImageData(pixels,0,0);ink=el;ink.className='portrait drawing';ink.setAttribute('aria-hidden','true');
 }
 photo.after(ink);pieces.push(ink);
 animate(ink,[{clipPath:'inset(0 0 100% 0)',opacity:1},{clipPath:'inset(0 0 0% 0)',opacity:1,offset:.46},{clipPath:'inset(0 0 0% 0)',opacity:0}],970,delay,'ease-in-out');
 const shade=photo.cloneNode(false);shade.alt='';shade.style.filter='brightness(0)';
 photo.before(shade);pieces.push(shade);
 animate(shade,[{opacity:0},{opacity:.91,offset:.4},{opacity:0}],930,delay+240,'linear');
}
