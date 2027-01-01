const put=(id,html)=>document.querySelector(id).insertAdjacentHTML('beforebegin',html);
put('#work',`<section class="paper bleed" id="focus"><small>What I work on</small><h2>I build <a href="#karna">AI assistants</a>, contribute to <a href="#code">open source</a> and make <a href="#motion">interfaces move</a>.</h2></section>`);
put('#code',`<section id="karna" class="bleed violet"><div><small>Inside OPAI</small><h2>Ask KARNA.</h2><p>How does a student turn a course notice into a plan? Try a question against this sample notice and compare the answer with the source.</p><em>Interactive example · Preset answers</em></div>
<div class="notepad"><em>Course notice / Sample</em><h3>Computer vision lab</h3><p>Submit a two-page report and your notebook by Friday at 5 PM. Include one missed detection and explain what caused it.</p><div class="asks"><button>What’s due?</button><button>When?</button><button>Plan my work</button></div><div class="answer" aria-live="polite"></div></div></section>`);
put('#about',`<section id="notes"><small>Research notebook</small><h2>Questions I’m exploring<span>.</span></h2><div class="sheets">
<article><em>Retrieval</em><h3>Which passage answers the question?</h3><p>I’m interested in what happens when two versions of a notice disagree. A useful assistant should identify the newer source and show the line it relied on.</p></article>
<article><em>Computer vision</em><h3>What did the detector miss?</h3><p>In video, a moving object can vanish from a detector’s output for a few frames. I’m exploring how tracking across frames can help distinguish a miss from an exit.</p></article>
<article><em>Model evaluation</em><h3>Did a retry change the score?</h3><p>When a request times out, a second attempt may produce a different answer. I want to see how a report changes when every attempt stays visible.</p></article></div></section>
<section class="bleed lab" id="motion"><small>Motion lab</small><h2>Shape the signal.</h2><canvas id="signal" aria-label="Interactive waveform controlled by the sliders below"></canvas><div class="mix"><label>Frequency <output></output><input type="range" min="1" max="12" value="4"></label><label>Amplitude <output></output><input type="range" min="0" max="100" value="74"></label><label>Twist <output></output><input type="range" min="0" max="100" value="52"></label><button id="restore">Reset</button></div></section>`);
put('footer',`<section id="path"><small>Milestones</small><div class="split"><h2>My path<span>.</span></h2><div class="history"><div><em>November 2026</em><h3>Building OPAI</h3><p>I worked with contributors to plan the first two phases and studied how databases could support a student workspace.</p></div><div><em>December 2026</em><h3>Launch and open source</h3><p>OPAI went live. I contributed to Kubeflow, started sharing web experiments as @lockintiru and crossed 100 solved LeetCode problems.</p></div><div><em>January 2027</em><h3>Working on Jenkins</h3><p>I submitted a fix for list view validation and started the year preparing for Google Summer of Code.</p></div></div></div></section>
<section id="studio" class="bleed orange"><small>Creative development on Instagram</small><h2>@lockintiru</h2><div class="row"><p>I share short demos of the details behind my sites, from a changing menu to a camera moving through a car window.</p><a class="pill" href="https://www.instagram.com/lockintiru/">Visit Instagram</a></div></section>`);
const answers=['A two-page report and your notebook. Include a missed detection and explain its cause.','Friday at 5 PM. The notice doesn’t specify a calendar date.','Pick a missed detection, review the frames around it, write up the cause, then submit the report and notebook together.'];
const asks=[...document.querySelectorAll('.asks button')];
asks.forEach((b,i)=>b.onclick=()=>{asks.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelector('.answer').textContent=answers[i]});asks[0].click();
const wave=document.querySelector('#signal'),pen=wave.getContext('2d'),inputs=[...document.querySelectorAll('.mix input')];
let phase=0;function plot(){
 const [freq,amp,twist]=inputs.map(x=>{x.previousElementSibling.value=x.value;return +x.value});
 const scale=Math.min(devicePixelRatio,2),W=wave.clientWidth,H=wave.clientHeight;
 if(wave.width!==Math.floor(W*scale)||wave.height!==Math.floor(H*scale)){wave.width=W*scale;wave.height=H*scale}pen.setTransform(scale,0,0,scale,0,0);pen.clearRect(0,0,W,H);
 for(let n=0;n<66;n++){
 let u=n/65;pen.beginPath();pen.strokeStyle='hsla('+(tint-24+u*68)+',95%,73%,.68)';
 for(let x=0;x<=W;x+=2){
 let a=x/W;pen.lineTo(x,H*(.5+.11*(u-.5)+amp*.004*Math.sin(Math.PI*a)*Math.sin(a*freq*6.28+phase+twist*.095*u*Math.cos(a*5-phase*.28))))}
 pen.stroke()}
}
inputs.forEach(x=>x.oninput=plot);document.querySelector('#restore').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);plot()};new ResizeObserver(plot).observe(wave);
const reveal=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('shown');reveal.unobserve(item.target)}}));
document.querySelectorAll('section h2,.sheets article,.history>div').forEach(x=>{x.classList.add('enter');reveal.observe(x)});
