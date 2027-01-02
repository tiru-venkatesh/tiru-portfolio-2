(()=>{
 const portrait=document.querySelector('.camera img.portrait');
 const layer=(cl,markup)=>'<div class="portrait fx '+cl+'" aria-hidden="true">'+markup+'</div>';
 const svg=content=>'<svg viewBox="0 0 1122 1402" fill="none" stroke-linecap="round">'+content+'</svg>';
 const ribbon=(curve,width,id)=>'<path d="'+curve+'" stroke="url(#'+id+')" stroke-width="'+width+'"/><path class="traveller" d="'+curve+'" pathLength="100" stroke="#fff5d5" stroke-width="'+(width*.7)+'"/>';
 const gradient=id=>'<defs><linearGradient id="'+id+'" x1="0%" x2="100%"><stop stop-color="#ff8b58" stop-opacity="0"/><stop offset=".19" stop-color="#ff9558"/><stop offset=".4" stop-color="#fff4c5"/><stop offset=".79" stop-color="#ff9262"/><stop offset="1" stop-color="#f33724" stop-opacity="0"/></linearGradient></defs>';
 const back='M-106 934 C-258 745 1106 249 1202 455 C1250 560 1053 704 892 754';
 const front='M-106 934 C-48 1156 1110 755 1202 505';
 portrait.insertAdjacentHTML('beforebegin',layer('shadowInk','')+layer('afterInk','')+layer('track rear',svg(gradient('threadB')+ribbon(back,6,'threadB')+'<path d="M-132 897Q160 575 950 416" stroke="url(#threadB)" stroke-width="2"/>')));
 portrait.insertAdjacentHTML('afterend',layer('track fore',svg(gradient('threadF')+ribbon(front,5,'threadF')+
 '<path d="M-98 958 C17 1148 1144 742 1204 494 M-119 929 C-9 1128 1039 762 1196 532" stroke="url(#threadF)" stroke-width="1.6"/>'+
 '<path class="speedInk" d="M-161 1061Q121 1061 563 916 M678 872Q1093 696 1233 487" stroke="url(#threadF)" stroke-width="3"/>'))+layer('burn','<span class="flashBand"></span>'));
})();
