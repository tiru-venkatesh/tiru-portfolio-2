const projects=[
['opai','OPAI','Student platform · Founder','I brought coursework, résumés and internship applications into one workspace. Students can ask KARNA questions about their documents and use Resume Lab to prepare applications.','I built the backend with FastAPI, used Supabase for sign-in and stored student files in Cloudflare R2.','Visit OPAI','https://opai.live'],
['stack','STACK’D','Food ordering · Interaction design','I designed a menu that changes colour as diners switch dishes. A virtual kitchen then shows the items being packed before the customer receives a pickup token.','The cart, checkout and kitchen view follow the same order through each step.','Explore the source','https://github.com/tiru-venkatesh/bunforge-tb'],
['velocity','VELOCITY','Automotive · 3D concept','I designed a scroll-driven supercar showcase. The camera moves from the headlights to the wheels and through the driver’s window as the instrument cluster comes to life.','Changing the paint colour sends one car down the road and brings the next into view.','See my motion work','https://www.instagram.com/lockintiru/'],
['archive','TV.','Personal site · Creative development','My first 3D portfolio opens with a portrait reveal. As visitors scroll, the model rotates and a constellation of tools appears.','I linked the text highlights and camera movement to scroll position so visitors can reverse the sequence at their own pace.','Open Portfolio V1','https://portfolio-1-tb.vercel.app/']
];
const buttons=[...document.querySelectorAll('.choices button')];
function selectProject(index){
 const [style,title,meta,intro,tech,label,url]=projects[index];
 buttons.forEach((el,i)=>el.setAttribute('aria-pressed',index===i));
 document.querySelector("#work article").innerHTML='<div class="visual '+style+'" aria-hidden="true">'+Array.from({length:style==='stack'?9:31},(_,n)=>'<b style="--n:'+n+'"></b>').join('')+'<strong>'+title+'</strong></div><div id="description"><em>'+meta+'</em><h3>'+buttons[index].innerText+'</h3><p>'+intro+'</p><p>'+tech+'</p><a href="'+url+'">'+label+'</a></div>'
}
buttons.forEach((el,i)=>el.onclick=()=>selectProject(i));document.querySelector("#work article").setAttribute('aria-live','polite');selectProject(0)
