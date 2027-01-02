(()=>{
 const band=(id,theme,text)=>{
  const el=document.createElement('div');
  el.className='ribbon bleed '+theme;
  el.setAttribute('aria-hidden','true');
  const track=document.createElement('div');
  for(let i=0;i<5;i++){
   const span=document.createElement('span');
   span.innerHTML=text;
   track.append(span)
  }
  el.append(track);
  document.getElementById(id).before(el)
 };
 band('work','builds','TIRU <b>BUILDS</b> ↘');
 band('notes','fields','Computer vision <b>/</b> AI agents <b>/</b> Open source <b>/</b> ');
})();
