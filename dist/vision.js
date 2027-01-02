(()=>{
 const one=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)];
 const add=(s,html,where='beforeend')=>one(s).insertAdjacentHTML(where,html);

 add('#review',`<section id="activity" class="journal bleed light"><small>GitHub activity / Annual snapshot</small><h2>1,105 contributions in the last year</h2>
 <figure class="yearGrid">
 <div class="tally" role="img" aria-label="GitHub contribution calendar from January through December. Activity is most concentrated in October."></div>
 <div class="scaleKey">Less <b></b><b></b><b></b><b></b><b></b> More</div></figure>
 <div class="row"><a class="pill" href="https://github.com/tiru-venkatesh">View GitHub profile ↗</a></div></section>`,'beforebegin');
 // Intensity bands sampled from the supplied calendar, Sunday through Saturday.
 const levels=["00000100000010002011000001012120000001022230100120101","00000001000010011010000000001000000101111210110111001","00000000000010001120000000000010000110133210010040001","00001000000000001100000000000140011210421111010010001","00001400000000000100000000000100011100240101000010011","00000100000000001011300000011301110200041200000110011","00000401000000000110000100000200101202133101200210011"];
 const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
 const offsets=[0,4,8,13,17,22,26,30,35,39,43,48];
 function calendar(){
  const halves=matchMedia('(max-width:720px)').matches?[[0,26],[26,53]]:[[0,53]];
  one('.tally').innerHTML=halves.map(([start,end])=>{
   let cells='';
   offsets.forEach((x,i)=>{if(x>=start&&x<end)cells+='<span style="grid-column:'+ (x-start+2)+' / span 3;grid-row:1">'+months[i]+'</span>'});
   levels.forEach((row,i)=>{
    cells+='<span style="grid-column:1;grid-row:'+(i+2)+'">'+(['','Mon','','Wed','','Fri',''][i])+'</span>';
    for(let x=start;x<end;x++)cells+='<div class="tone'+row[x]+'" style="grid-column:'+(x-start+2)+';grid-row:'+(i+2)+'"></div>'
   });
   return '<div class="halfYear" style="--weeks:'+(end-start)+'">'+cells+'</div>'
  }).join('')
 }
 calendar();matchMedia('(max-width:720px)').addEventListener('change',calendar);
 add('#studio',`<section id="vision" class="journal"><small>Next up</small><h2>Plans for 2027.</h2><div class="columns"><div><em>01 / KARNA</em><h3>Check every deadline</h3><p>Test KARNA on incomplete course notices. When a date is missing, it should quote the source and flag the gap.</p></div><div><em>02 / Open source</em><h3>Prepare for GSoC</h3><p>Write small fixes with tests that another contributor can run on a clean checkout.</p></div><div><em>03 / Creative coding</em><h3>Share the source</h3><p>Pair each @lockintiru demo with a code sample that viewers can edit and run.</p></div></div></section>`,'beforebegin');
 add('#about .split>div','<p>Outside college, I train at the gym and edit short videos about my projects.</p>','beforeend');
 const tabs=(target,labels,update)=>{
  const row=document.createElement('div');row.className='modes';
  labels.forEach((label,i)=>{
   const b=document.createElement('button');b.textContent=label;row.append(b);
   b.onclick=()=>{[...row.children].forEach(el=>el.setAttribute('aria-pressed',el===b));update(i)}
  });target.before(row);row.firstChild.click()
 };
 const panel=one('#platform .columns');
 add('#platform .columns','<div class="opstep" aria-live="polite"></div>','beforebegin');
 const op=one('.opstep');
 tabs(op,['Academics','Resume Lab','Applications'],i=>{
  op.innerHTML='<div>'+panel.children[i].innerHTML+'</div><div class="sample"><em>Example / 0'+(i+1)+'</em><p>'+['“Submit by Friday.”<br>Which Friday? Check the original notice with your instructor.','Computer vision project<br>Tracked vehicles in video and reviewed missed detections in low light.','Research internship<br>Résumé v2 · Draft saved<br>Next step — attach the project report.'][i]+'</p></div>';
  if(running)op.animate([{opacity:.6,translate:'0 12px'},{}],350)
 });panel.remove();
 const milestones=['#platform','#code','#review'];
 many('.history>div').forEach((el,i)=>{
  const d=document.createElement('details');d.open=i===2;
  const s=document.createElement('summary');s.append(el.querySelector('h3'));d.append(s,el.querySelector('p'));
  d.insertAdjacentHTML('beforeend','<a href="'+milestones[i]+'">'+['Explore OPAI','See contributions','Read the case study'][i]+' ↗</a>');el.append(d)
 });
 add('#studio',`<div class="editions">${[1,2,3].map((i,j)=>`<a href="#work" data-project="${i}"><em>0${i} / ${['Order flow','Camera study','Personal identity'][j]}</em><strong>${projects[i][1]}</strong><span>View project ↗</span></a>`).join('')}</div>`);
 many('[data-project]').forEach(a=>a.onclick=()=>show(+a.dataset.project));
 add('.finale .row','<button id="draft">Draft a message ↗</button>');
 add('body','<dialog id="brief"><form method="dialog"><button class="close" aria-label="Close">×</button><h3>Start a conversation</h3><label>What are you building?<textarea required rows="4" placeholder="I’m working on…"></textarea></label><button type="button" id="copyBrief">Copy message</button> <a href="https://www.instagram.com/lockintiru/" target="_blank" rel="noopener">Open Instagram ↗</a><p role="status">Paste your message into a DM to @lockintiru.</p></form></dialog>');
 const dialog=one('#brief'),msg=one('#brief textarea');
 one('#draft').onclick=()=>dialog.showModal();
 one('#copyBrief').onclick=async()=>{
  if(!msg.reportValidity())return;
  try{await navigator.clipboard.writeText(msg.value);one('#brief p').textContent='Copied. Paste it into your Instagram DM.'}
  catch{msg.select();one('#brief p').textContent='Text selected. Use Copy, then paste into Instagram.'}
 };
 add('.control','<button id="lite" title="Performance mode" aria-label="Performance mode">Lite</button>');
 const toggle=one('#lite');
 function sync(){
  toggle.setAttribute('aria-pressed',lite);
  document.documentElement.classList.toggle('lite',lite);
  one('#again').disabled=lite||reduce.matches;play.disabled=reduce.matches;
  toggle.textContent=lite?'Lite on':'Lite';
  if(lite){releaseIntro();targetPoint(0,0)}
 }
 toggle.onclick=()=>{lite=!lite;running=!lite&&!reduce.matches;labelMotion();sync();try{localStorage.setItem('lightMotion',lite?'yes':'no')}catch{}};
 sync();
 add('.camera','<div class="spot"></div>','afterbegin');
 add('body','<div id="ring" aria-hidden="true"></div><div id="wipe" aria-hidden="true"></div>');
 const ring=one('#ring');
 if(matchMedia('(pointer:fine)').matches&&!reduce.matches){
  let magnet,rect;
  document.addEventListener('pointermove',e=>{
   const b=running&&e.target.closest('.pill,#tour');
   if(b!==magnet){if(magnet)magnet.style.translate='';magnet=b;if(b)rect=b.getBoundingClientRect()}
   if(!running||e.pointerType!=='mouse'){ring.hidden=true;return}
   ring.hidden=false;
   ring.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';
   ring.classList.toggle('near',!!e.target.closest('a,button,summary'));
   if(b)b.style.translate=((e.clientX-rect.left-rect.width/2)*.09)+'px '+((e.clientY-rect.top-rect.height/2)*.17)+'px'
  },{passive:true});
  document.addEventListener('pointerleave',()=>ring.hidden=true)
 }
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(link&&running&&!reduce.matches&&!e.ctrlKey&&!e.metaKey)one('#wipe').animate([{transform:'translateY(100%)'},{transform:'translateY(0)',offset:.42},{transform:'translateY(-100%)'}],{duration:580,easing:'ease-in-out'})
 });
})();
