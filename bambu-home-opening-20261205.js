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

/* Reveal stays continuously available. Show Design study only after the
   automatic demonstration or a completed interaction has settled. */
document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('main.bambu-home > [data-bambu-hero-interactive]'),panel=hero?.querySelector('#design-reveal');
 const track=panel?.querySelector('.bambu-hero-range-wrap'),range=panel?.querySelector('[data-bambu-hero-range]'),study=panel?.querySelector('[data-study-open]');
 if(!hero||!panel||!track||!range||!study)return;
 let timer=0,active=false;
 const hide=()=>{clearTimeout(timer);if(!study.matches(':focus'))panel.dataset.studyReady='false'};
 const settle=()=>{clearTimeout(timer);if(!active)timer=setTimeout(()=>{if(!active)panel.dataset.studyReady='true'},800)};
 const begin=()=>{active=true;hide()};
 const end=()=>{if(active){active=false;settle()}};
 for(const type of ['pointerdown','touchstart'])track.addEventListener(type,begin,{passive:true});
 for(const type of ['pointerup','pointercancel','touchend','touchcancel'])window.addEventListener(type,end,{passive:true});
 range.addEventListener('input',()=>{hide();settle()});
 hero.addEventListener('bambu:reveal-settled',settle);
 if(hero.dataset.revealSettled==='true')settle();
});
