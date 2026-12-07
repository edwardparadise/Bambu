'use strict';
// Homepage-only sample of the continuation mark; leave the approved mobile menu intact.
document.addEventListener('DOMContentLoaded',()=>{
 if(!document.querySelector('main.bambu-home'))return;
 document.querySelectorAll('main span[aria-hidden="true"],footer span[aria-hidden="true"]').forEach(el=>{
   if(el.textContent.trim()==='↗'&&!el.closest('[data-home-scene]')){
     el.innerHTML='<svg class="bambu-forward-sign" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="13.5" cy="8" r="1.5" fill="currentColor"/></svg>';
   }
 });
});

/* Keep the study available at rest, including on initial arrival.
   Only hide it during an active drag; no delayed demo. */
document.addEventListener('DOMContentLoaded',()=>{
 const panel=document.querySelector('main.bambu-home #design-reveal');
 const track=panel?.querySelector('.bambu-hero-range-wrap'),study=panel?.querySelector('[data-study-open]')||document.querySelector('main.bambu-home [data-study-open]');
 if(!panel||!track||!study)return;
 const ready=()=>{panel.dataset.studyReady='true';study.hidden=false;};
 const begin=()=>{if(!study.matches(':focus'))panel.dataset.studyReady='false';};
 for(const type of ['pointerdown','touchstart'])track.addEventListener(type,begin,{passive:true});
 for(const type of ['pointerup','pointercancel','touchend','touchcancel'])window.addEventListener(type,ready,{passive:true});
 ready();
});
