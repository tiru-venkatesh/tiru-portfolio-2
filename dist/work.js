const projects=[
['opai','OPAI','Student platform · Founder','I built OPAI so students can ask KARNA about a course file, turn a project into a résumé entry and track applications.','FastAPI handles requests, Supabase manages sign-in and Cloudflare R2 stores files.','Visit OPAI','https://opai.live'],
['stack','STACK’D','Food ordering · Interaction design','I designed a food ordering site that lets diners watch their order go from cart to kitchen.','Change a dish and the menu changes colour. After checkout, the kitchen packs each item and displays a pickup number.','Explore the source','https://github.com/tiru-venkatesh/bunforge-tb'],
['velocity','VELOCITY','Automotive · 3D concept','Scroll from the headlights of a supercar into the driver’s seat. The dashboard lights up as the camera enters the cabin.','I turned the colour selector into a driving sequence. One car accelerates away and the next takes its place.','See my motion work','https://www.instagram.com/lockintiru/'],
['archive','TV.','Personal site · Creative development','My first portfolio paired a portrait reveal with a rotating 3D character and a map of my tools.','I tied the camera and captions to the scroll position so visitors could rewind any scene.','Open Portfolio V1','https://portfolio-1-tb.vercel.app/']
];
const buttons=[...document.querySelectorAll('.choices button')];
function selectProject(index){
 const [style,title,meta,intro,tech,label,url]=projects[index];
 buttons.forEach((el,i)=>el.setAttribute('aria-pressed',index===i));
 document.querySelector("#work article").innerHTML='<div class="visual '+style+'" aria-hidden="true">'+Array.from({length:style==='velocity'?16:0},(_,n)=>'<b style="--n:'+n+'"></b>').join('')+'<strong>'+title+'</strong></div><div id="description"><em>'+meta+'</em><h3>'+buttons[index].innerText+'</h3><p>'+intro+'</p><p>'+tech+'</p><a href="'+url+'">'+label+'</a></div>'
}
buttons.forEach((el,i)=>el.onclick=()=>selectProject(i));document.querySelector("#work article").setAttribute('aria-live','polite');selectProject(0)
