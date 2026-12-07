'use strict';
/* Rev12: ordered, fully readable journey. Existing stage IDs, output copy and
   resource destinations are preserved. No timers, hover selection or rail. */
(()=>{
 for(const controls of document.querySelectorAll('[data-process-controls]')){
  const rail=document.getElementById(controls.dataset.processControls);
  if(!rail||rail.classList.contains('bambu-journey-flow'))continue;
  const section=controls.closest('section'),stations=[...rail.querySelectorAll('.tube-stations>li')];
  const group=section?.querySelector('.bambu-phase-tabs');
  const tabs=[...(group?.querySelectorAll('[data-phase-index]')||[])];
  if(stations.length!==5||tabs.length!==5)continue;
  const nav=document.createElement('nav');nav.className='bambu-journey-index';nav.setAttribute('aria-label','Jump to a project phase');
  stations.forEach((station,i)=>{
   station.id=station.id||rail.id+'-stage-'+(i+1);
   const a=document.createElement('a');a.href='#'+station.id;a.textContent=tabs[i].textContent.trim().replace(/^0\d/,'$& / ');nav.append(a);
  });
  rail.classList.add('bambu-journey-flow');rail.removeAttribute('tabindex');rail.removeAttribute('role');rail.removeAttribute('aria-label');
  section.classList.add('bambu-journey-replaced');
  group.hidden=true;controls.hidden=true;
  rail.before(nav);
 }
})();
