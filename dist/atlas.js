(()=>{
 const $=s=>document.querySelector(s),root=document.documentElement;
 const append=(s,html,where='beforeend')=>$(s).insertAdjacentHTML(where,html);
 append('.shot nav','<button data-open="ask">Ask Tiru</button><button data-open="recruit">Recruiter</button>');
 append('.shot header .pill','<button id="keys" data-open="find" aria-label="Commands">Ctrl K</button>','beforebegin');
 append('body',`<aside id="dock"><button data-open="find">Menu <kbd>Ctrl K</kbd></button><button data-open="ask">Ask Tiru</button><button data-open="recruit">Recruiter</button></aside>
 <dialog id="hub"><div class="hubTop"><b>TV.</b><button data-open="find">Menu</button><button data-open="ask">Ask Tiru</button><button data-open="recruit">Recruiter</button><button aria-label="Close" id="exitHub">×</button></div><div id="pane"></div></dialog>`);
 const hub=$('#hub'),pane=$('#pane');
 new IntersectionObserver(([v])=>$('#dock').classList.toggle('up',!v.isIntersecting)).observe($('.shot header'));
 const destinations=[['Home','top'],['Projects','work'],['KARNA demo','karna'],['Inside OPAI','platform'],['Open source','code'],['GitHub activity','activity'],['Research notebook','notes'],['Motion lab','motion'],['Tools I use','about'],['Timeline','path'],['Plans for 2027','vision'],['LockInTiru','studio'],['Contact','contact']];
 const pdf='<a class="paperLink" download href="Tiru-Venkatesh.pdf">Download résumé ↓</a>';
 let sound=false,ctx;
 function tick(){
  if(!sound)return;
  try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume();
   const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=470;o.frequency.exponentialRampToValueAtTime(145,ctx.currentTime+.065);g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.09);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.1)
  }catch{sound=false}
 }
 const topics=[
 ['who tiru founder about you name background student education college studying university jntu degree computer science','I’m Tiru Venkatesh, a computer science student at JNTU Narasaraopeta and founder of OPAI. I work on student tools, AI agents and interactive websites.','about'],
 ['opai karna assistant students platform syllabus academics resume lab founder documents product','I founded OPAI to bring coursework, project files and applications together. KARNA helps students ask questions about their documents. Try the sample notice to see how it handles missing dates.','karna'],
 ['stack skills toolkit languages python java typescript backend fastapi supabase r2 tech tools technologies programming','I use Python and FastAPI for AI tools, Supabase and Cloudflare R2 for accounts and files, and JavaScript, TypeScript and CSS for interfaces. I also use Java for algorithms and Jenkins work.','about'],
 ['jenkins regex validation pull request fix bug tests','I submitted Jenkins PR #28413 to validate a list filter before saving changes. The regression tests cover valid updates and keeping the previous settings after an invalid submission.','review'],
 ['kubeflow retry evaluation llm retries','My Kubeflow walkthrough explores retrying an LLM evaluation without counting the same result twice.','code'],
 ['open source contributions github gsoc repositories','I contributed an evaluation walkthrough to Kubeflow and submitted a list view validation fix to Jenkins. My open-source section links to the pull requests.','code'],
 ['projects portfolio websites work velocity cars burger stackd builds built create','My projects include the student platform OPAI, STACK’D for food ordering and VELOCITY for scroll-driven automotive design. Select a project to see how it works.','work'],
 ['contact hire connect reach dm instagram message collaborate','The best way to reach me is @lockintiru on Instagram. Send the problem, the audience and a link to your prototype if you have one.','contact'],
 ['goals future plans year 2027','I want to improve source checking in KARNA, prepare for Google Summer of Code and share reusable creative coding demos.','vision'],
 ['research vision detection AI retrieval model yolo','I’m exploring how to check retrieved passages, diagnose missed detections in video and keep retry logic from distorting model evaluations.','notes']
 ];
 const words=s=>new Set(s.toLowerCase().match(/[a-z0-9]+/g)||[]);
 const docs=topics.map(t=>words(t[0]));
 function answer(q){
  const tokens=words(q);
  const scores=docs.map((d,i)=>[i,[...tokens].reduce((sum,t)=>sum+(d.has(t)?Math.log(11/docs.filter(x=>x.has(t)).length):0),0)]).sort((a,b)=>b[1]-a[1]);
  const [,reply,id]=topics[scores[0][0]],out=$('#reply');
  out.textContent=scores[0][1]?reply:'I don’t have that detail in this portfolio. Try a project name or contact Tiru directly.';
  out.insertAdjacentHTML('beforeend','<a href="#'+(scores[0][1]?id:'contact')+'">Go to section ↗</a>')
 }
 function open(mode){
  if(!hub.open)hub.showModal();
  hub.querySelectorAll('[data-open]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.open===mode));
  if(mode==='recruit'){
   pane.innerHTML=`<small>30-second overview</small><h2>Tiru Venkatesh</h2><p>AI engineer and founder of OPAI. B.Tech CSE student at JNTU Narasaraopeta, India.</p><div class="proofs"><a href="#platform">01　OPAI · Student AI workspace ↗</a><a href="#review">02　Jenkins · Filter validation ↗</a><a href="#code">03　Kubeflow · LLM evaluation ↗</a></div><p>Python · Java · TypeScript · FastAPI · Supabase · YOLOv8</p>${pdf} <a href="#contact">Contact ↗</a>`;
  }else if(mode==='ask'){
   pane.innerHTML=`<small>Local portfolio search</small><h2>Ask Tiru</h2><form><input maxlength="180" required aria-label="Question" placeholder="What did you build at OPAI?"><button>Ask ↗</button></form><div class="prompts"><button>Skills</button><button>Open source</button><button>2027 goals</button></div><p id="reply" aria-live="polite">Ask about my work, tools or background. Answers come from this portfolio.</p>`;
   const input=pane.querySelector('input');input.focus();
   pane.querySelector('form').onsubmit=e=>{e.preventDefault();answer(input.value)};
   pane.querySelectorAll('.prompts button').forEach(b=>b.onclick=()=>{input.value=b.textContent;answer(input.value)})
  }else{
   pane.innerHTML=`<input type="search" aria-label="Find a section" placeholder="Find a section…"><div class="prompts"><button id="mode">${root.classList.contains('day')?'Night':'Day'} theme</button><button id="sound">Sound ${sound?'on':'off'}</button><button id="simple">Lite ${lite?'on':'off'}</button></div><div class="proofs">${destinations.map(([n,id])=>'<a href="#'+id+'">'+n+' ↗</a>').join('')}</div>${pdf}`;
   const input=pane.querySelector('input');input.focus();
   input.oninput=()=>pane.querySelectorAll('.proofs a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(input.value.trim().toLowerCase()));
   input.onkeydown=e=>{if(e.key==='Enter')pane.querySelector('.proofs a:not([hidden])')?.click()};
   $('#mode').onclick=()=>{root.classList.toggle('day');open('find')};
   $('#sound').onclick=()=>{sound=!sound;open('find')};
   $('#simple').onclick=()=>{$('#lite').click();open('find')}
  }
  hub.scrollTop=0
 }
 $('#exitHub').onclick=()=>hub.close();
 document.addEventListener('click',e=>{
  const command=e.target.closest('[data-open]');
  if(command)open(command.dataset.open);
  if(e.target.closest('#hub a'))hub.close();
  if(e.target.closest('a,summary,button'))tick()
 });
 let secret='';
 addEventListener('keydown',e=>{
  if($('#brief').open)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();hub.open?hub.close():open('find');return}
  if(hub.open||e.target.matches('input,textarea')||e.key.length!==1)return;
  secret=(secret+e.key.toLowerCase()).slice(-4);
  if(secret==='tiru'){ $('#palette').click();$('#palette').click();if(running)$('#again').click()}
 });
 append('#activity','<div id="feed"><button>Load public GitHub activity ↗</button><p role="status"></p></div>');
 $('#feed button').onclick=async e=>{
  const b=e.currentTarget,p=$('#feed p');b.disabled=true;p.textContent='Checking GitHub…';
  try{
   const response=await fetch('https://api.github.com/users/tiru-venkatesh/events/public?per_page=50',{credentials:'omit',signal:AbortSignal.timeout(6000)});
   if(!response.ok)throw Error();
   const events=await response.json();p.textContent=events.length?'Latest public events reported by GitHub':'No recent public events returned.';
   for(const ev of events.slice(0,5)){
    const a=document.createElement('a');a.href='https://github.com/'+ev.repo.name;
    a.textContent=ev.created_at.slice(0,10)+'  ·  '+ev.type.replace(/Event$/,'')+'  ·  '+ev.repo.name+' ↗';p.append(a)
   }
  }catch{p.textContent='The feed is unavailable. Use the live GitHub profile above to see recent work.'}
  finally{b.disabled=false;b.textContent='Refresh GitHub activity ↻'}
 };
 const row=$('.choices');
 append('.choices','<button aria-label="Previous project">←</button><button aria-label="Next project">→</button>');
 function move(d){
  show((index+d+projects.length)%projects.length);

 }
 row.lastChild.onclick=()=>move(1);row.lastChild.previousSibling.onclick=()=>move(-1);
 let from;
 artBoard.addEventListener('touchstart',e=>from=e.touches[0],{passive:true});
 artBoard.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-from.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>1.6*Math.abs(t.clientY-from.clientY))move(dx<0?1:-1)},{passive:true});
})();
