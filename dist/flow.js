(()=>{
 const paths=Array.from({length:12},(_,i)=>{
  const y=145+i*9;
  return '<path d="M-100 '+y+' C160 '+(290-i*9)+' 245 '+(-115+i*16)+' 540 '+(160+i*4)+' S890 '+(400-i*21)+' 1110 '+(76+i*10)+'"/>'
 }).join('');
 camera.insertAdjacentHTML('afterbegin','<div class="currents" aria-hidden="true"><svg viewBox="0 0 1000 340" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".85">'+paths+'</svg></div>');
 new IntersectionObserver(([entry])=>shot.classList.toggle('resting',!entry.isIntersecting)).observe(shot);
 if(reduce.matches)return;
 for(const title of document.querySelectorAll('main h2')){
  if(title.closest('#studio'))continue;
  const label=title.textContent.replace(/\s+/g,' ').trim();
  title.setAttribute('aria-label',label);
  let i=0;
  for(const node of [...title.childNodes]){
   if(node.nodeType!==Node.TEXT_NODE)continue;
   const fragment=document.createDocumentFragment();
   for(const part of node.data.split(/(\s+)/)){
    if(!part)continue;
    if(!part.trim()){fragment.append(part);continue}
    const word=document.createElement('span');
    word.className='syllable';
    word.textContent=part;
    word.style.setProperty('--beat',Math.min(5,i++)*2.5+'%');
    fragment.append(word)
   }
   node.replaceWith(fragment)
  }
  const dot=title.lastElementChild;
  if(dot?.textContent==='.'&&dot.previousElementSibling?.classList.contains('syllable'))dot.previousElementSibling.append(dot);

 }
})();
