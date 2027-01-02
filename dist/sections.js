const put=(id,html)=>document.querySelector(id).insertAdjacentHTML('beforebegin',html);
put('#code',`<section id="karna" class="bleed violet"><div><small>Inside OPAI</small><h2>Ask KARNA.</h2><p>When is the lab report due? Pick a question and compare KARNA’s answer with the original notice.</p><em>Demo with preset answers</em></div>
<div class="notepad"><em>Course notice / Sample</em><h3>Computer vision lab</h3><p>Submit a two-page report and your notebook by Friday at 5 PM. Include one missed detection and explain what caused it.</p><div class="asks"><button>What’s due?</button><button>When?</button><button>Plan my work</button></div><div class="answer" aria-live="polite"></div></div></section>`);
put('#about',`<section id="notes"><small>AI systems</small><h2>Research notes<span>.</span></h2><div class="sheets">
<article><em>Retrieval</em><h3>Conflicting notices</h3><p>Two versions of a notice give different deadlines. Can the assistant find the newer one and quote the line that matters?</p></article>
<article><em>Computer vision</em><h3>Missing frames</h3><p>When a car disappears for three frames, did it leave the scene or did the detector lose it?</p></article>
<article><em>Model evaluation</em><h3>Different answers</h3><p>A model can return a different answer after a timeout. How much does the score change if we keep both attempts?</p></article></div></section>
<section class="bleed lab" id="motion"><small>Motion lab</small><h2>Build a waveform.</h2><canvas id="signal" aria-label="Interactive waveform controlled by the sliders below"></canvas><div class="mix"><label>Frequency <output></output><input type="range" min="1" max="12" value="4"></label><label>Amplitude <output></output><input type="range" min="0" max="100" value="74"></label><label>Twist <output></output><input type="range" min="0" max="100" value="52"></label><button id="restore">Reset</button></div></section>`);
put('footer',`<section id="path"><small>Recent work</small><div class="split"><h2>Timeline<span>.</span></h2><div class="history"><div><em>November 2026</em><h3>Building OPAI</h3><p>I planned the first two releases with the OPAI team and mapped out how to store each student’s files.</p></div><div><em>December 2026</em><h3>OPAI went live</h3><p>I published OPAI, contributed to Kubeflow and started sharing motion studies on Instagram.</p></div><div><em>January 2027</em><h3>My Jenkins patch</h3><p>I submitted a fix for list filters and added regression tests for invalid input.</p></div></div></div></section>
<section id="studio" class="bleed orange"><small>Motion studies / Instagram</small><h2>@lockintiru</h2><div class="row"><p>I post short breakdowns of the animations I build, from packing a burger to moving a camera through a car window.</p><a class="pill" href="https://www.instagram.com/lockintiru/">Visit Instagram</a></div></section>`);
const answers=['A two-page report and your notebook. Include a missed detection and explain its cause.','Friday at 5 PM. The notice doesn’t specify a calendar date.','Pick a missed detection, review the frames around it, write up the cause, then submit the report and notebook together.'];
const asks=[...document.querySelectorAll('.asks button')];
asks.forEach((b,i)=>b.onclick=()=>{asks.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelector('.answer').textContent=answers[i]});asks[0].click();
const wave=document.querySelector('#signal'),pen=wave.getContext('2d'),inputs=[...document.querySelectorAll('.mix input')];
let phase=0;function plot(){
 const [freq,amp,twist]=inputs.map(x=>{if(x.previousElementSibling.value!==x.value)x.previousElementSibling.value=x.value;return +x.value});
 const scale=Math.min(devicePixelRatio,1.2),W=wave.clientWidth,H=wave.clientHeight;
 if(wave.width!==Math.floor(W*scale)||wave.height!==Math.floor(H*scale)){wave.width=W*scale;wave.height=H*scale}pen.setTransform(scale,0,0,scale,0,0);pen.clearRect(0,0,W,H);
 for(let n=0;n<34;n++){
 let u=n/33;pen.beginPath();pen.strokeStyle='hsla('+(tint-9+u*29)+',95%,73%,.68)';
 for(let x=0;x<=W;x+=6){
 let a=x/W;pen.lineTo(x,H*(.5+.11*(u-.5)+amp*.004*Math.sin(Math.PI*a)*Math.sin(a*freq*6.28+phase+twist*.095*u*Math.cos(a*5-phase*.28))))}
 pen.stroke()}
}
plot();inputs.forEach(x=>x.oninput=plot);document.querySelector('#restore').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);plot()};new ResizeObserver(plot).observe(wave);
