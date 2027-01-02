(()=>{
const before=(target,html)=>document.getElementById(target).insertAdjacentHTML('beforebegin',html);
before('code',`
<section id="platform" class="journal">
<small>Student workspace</small><h2>Inside OPAI<span>.</span></h2>
<div class="columns">
<div><em>01 / Academics</em><h3>Check a deadline</h3><p>KARNA reads the lab notice alongside the syllabus. The notice says Friday but leaves out the date. That’s worth checking before you plan your week.</p></div>
<div><em>02 / Resume Lab</em><h3>Write a project entry</h3><p>Start with “Built a vision model.” Then add what it tracked, where you tested it and one failure you investigated.</p></div>
<div><em>03 / Applications</em><h3>Track an application</h3><p>Keep the résumé version, project report and next step together for each internship.</p></div>
</div>
<div class="stackline"><b>Under the hood</b><span>FastAPI · requests</span><span>Supabase · accounts and records</span><span>Cloudflare R2 · documents</span><a href="https://opai.live">Open OPAI ↗</a></div>
</section>
<section class="journal bleed light" id="civic"><small>CivicIQ / Interactive prototype</small>
<h2>Routing city reports</h2>
<div class="duo"><div><p>I built CivicIQ to route local issues to city teams. Pick a report to see who gets it and how urgently they need to respond.</p><div class="switch" id="reports"></div><em>Illustrative cases · No live submissions</em></div>
<div class="ticket" aria-live="polite"></div></div></section>`);
const cases=[
['Water leak','A pipe burst outside the school gate. Water is flowing across the road.','Water supply','High','A broken main needs a repair crew. The school entrance also gives the crew a specific landmark.'],
['Streetlight','The lamp beside bus stop 14 has been dark for two nights.','Street lighting','Routine','The stop number identifies the lamp. Check nearby reports to avoid dispatching two crews for the same outage.'],
['Blocked drain','Rainwater is rising at the underpass and covering the first traffic lane.','Stormwater drainage','Urgent','A blocked drain has become a road hazard. The location and rising water also warrant a traffic team review.']
];
function switches(id,items,draw){
 const wrap=document.getElementById(id);
 const group=items.map(([title],i)=>{
  const b=document.createElement('button');b.textContent=title;
  b.onclick=()=>{group.forEach(x=>x.setAttribute('aria-pressed',x===b));draw(items[i],i)};
  wrap.append(b);return b
 });group[0].click()
}
switches('reports',cases,([title,message,team,priority,reason],i)=>{
 document.querySelector('.ticket').innerHTML='<em>Sample report 0'+(i+1)+' / '+priority+'</em><blockquote>“'+message+'”</blockquote><h3>↳ '+team+'</h3><p>'+reason+'</p>'
});
before('notes',`<section id="review" class="journal bleed rust">
<small>Jenkins · PR #28413</small><h2>Saving a job filter safely.</h2>
<div class="duo"><div><p>A user replaces a working filter with an invalid one. Jenkins could return a server error and lose the original filter.</p><p>My patch validates the new expression first. If it fails, Jenkins shows an error and keeps the last working filter.</p><a href="https://github.com/jenkinsci/jenkins/pull/28413">Read the proposed change ↗</a></div>
<div class="proof"><em>Regression test / Expected behaviour</em>
<div>Saved filter <code>valid.*</code></div><div>Attempted edit <code>*invalid</code></div><div>Form response <b>Validation error</b></div><div>Filter after failure <code>valid.*</code></div><p>All 19 tests passed locally on Windows with JDK 21.</p></div></div></section>`);
before('motion',`<section id="bench" class="journal bleed light"><small>Experiments</small><h2>Testing AI failures.</h2>
<div id="experiments" class="switch"></div><div class="columns" id="experiment" aria-live="polite"></div></section>`);
switches('experiments',[
['Retrieval','Two notices give different submission dates. Both contain the course name and the same assignment title.','Compare a keyword match with a second pass that checks publication dates and the document each passage came from.','Can the answer cite the latest notice? If neither notice is dated, the model should flag the conflict.'],
['Video tracking','A vehicle passes behind a bus. When it reappears, the tracker assigns it a new ID and counts it twice.','Replay the same clip at different frame rates. Mark the last visible frame and the first frame after the obstruction.','Compare identity changes and duplicate counts alongside detection accuracy. A correct bounding box can still carry the wrong ID.'],
['LLM retries','An evaluation request times out. A second attempt succeeds, but the first response arrives late.','Give each example a stable ID and record attempts separately. Re-run the batch with one delayed response.','The final score should count each example once. Keep the attempt history so a reviewer can explain how the score was calculated.'],
['Desktop agents','A desktop assistant clicks a button just as a pop-up moves the window underneath it.','Capture the screen before the action and check that the intended control still exists. Compare the resulting screen with the expected state.','Did the intended change happen? If the state is uncertain, stop and request a fresh observation before acting again.']
],([title,...parts])=>{
 document.getElementById('experiment').innerHTML=parts.map((p,i)=>'<div><em>0'+(i+1)+'</em><h3>'+['Failure case','Test plan','What to measure'][i]+'</h3><p>'+p+'</p></div>').join('')
});
before('about',`<section class="journal" id="craft"><small>Design decisions</small><h2>How I built it<span>.</span></h2>
<div class="columns"><div><em>STACK’D / Checkout</em><h3>Keeping orders in sync</h3><p>Remove a burger before checkout and it should never appear in the packing animation. I use that case to check the cart and kitchen together.</p><a href="https://github.com/tiru-venkatesh/bunforge-tb">Browse the code ↗</a></div>
<div><em>VELOCITY / Camera</em><h3>Switching cars</h3><p>I kept the camera still while the cars swap places. Spinning wheels show speed, and the fixed angle makes the paint colours easy to compare.</p><a href="https://www.instagram.com/lockintiru/">See the reels ↗</a></div>
<div><em>This website / Performance</em><h3>Reducing animation lag</h3><p>I removed the 3D objects around my name. The waveform only moves while it’s on screen. Lite mode skips the portrait effects.</p><a href="#motion">Try the waveform ↑</a></div></div></section>`);
before('contact',`<section class="journal" id="questions"><small>FAQ</small><h2>Working with me<span>.</span></h2>
<details open><summary>What projects interest you?</summary><p>I like building tools for students, document search, computer vision assistants and interactive websites.</p></details>
<details><summary>Where can I read your code?</summary><p>My <a href="https://github.com/tiru-venkatesh">GitHub profile</a> has repositories and activity. For a focused example, start with the <a href="#review">Jenkins test case</a> and compare it with the proposed patch.</p></details>
<details><summary>What should I send you?</summary><p>Tell me who uses the product and where they get stuck. A short recording with private details removed helps.</p></details></section>`);
document.querySelector('#motion h2').insertAdjacentHTML('afterend','<p class="guide">Adjust the sliders to change the number, height and spacing of the waves.</p>');

})();
