(()=>{
 const palettes=[['Royal Burgundy',344],['Orchid',284],['Cobalt',227]];
 const palette=document.querySelector('#palette');
 let choice=0;
 palette.onclick=()=>{
  choice=(choice+1)%palettes.length;
  tint=palettes[choice][1];
  document.documentElement.style.setProperty('--h',tint);
  palette.title='Change palette ('+palettes[choice][0]+')';
  plot()
 };
 const visibility=new IntersectionObserver(entries=>{
  for(const e of entries)e.target.classList.toggle('out-of-view',!e.isIntersecting)
 });
 for(const el of document.querySelectorAll('#work article,.finale'))visibility.observe(el)
})();
