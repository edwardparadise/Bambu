'use strict';
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 for(const gallery of document.querySelectorAll('[data-project-gallery]')){
  const tabs=[...gallery.querySelectorAll('[data-project-tab]')],panels=[...gallery.querySelectorAll('[data-project-panel]')],tablist=gallery.querySelector('.bambu-project-tabs');
  if(!tablist||tabs.length!==panels.length||!tabs.length)continue;
  const key=gallery.dataset.projectGallery;let selected=0;
  const states=panels.map(panel=>{
   const rail=panel.querySelector('[data-project-photo-rail]'),photos=[...rail.querySelectorAll('.bambu-project-photo')],thumbs=[...panel.querySelectorAll('[data-project-photo]')];
   let index=0;
   function update(i){index=Math.max(0,Math.min(photos.length-1,i));thumbs.forEach((b,j)=>b.setAttribute('aria-current',String(j===index)))}
   function go(i,instant=false){update(i);rail.scrollTo({left:index*rail.clientWidth,behavior:instant||reduced.matches?'instant':'smooth'})}
   rail.addEventListener('scroll',()=>{if(rail.clientWidth)update(Math.round(rail.scrollLeft/rail.clientWidth))},{passive:true});
   rail.addEventListener('keydown',e=>{if(e.target!==rail||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();go(e.key==='Home'?0:e.key==='End'?photos.length-1:index+(e.key==='ArrowRight'?1:-1))});
   thumbs.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
   if('ResizeObserver'in window)new ResizeObserver(()=>{if(rail.clientWidth)go(index,true)}).observe(rail);
   panel.querySelector('.bambu-project-thumbs').hidden=false;
   return {go,get index(){return index}};
  });
  function choose(i,focus=false){selected=Math.max(0,Math.min(tabs.length-1,i));tabs.forEach((tab,j)=>{tab.setAttribute('aria-selected',String(j===selected));tab.tabIndex=j===selected?0:-1;panels[j].hidden=j!==selected;panels[j].inert=j!==selected});const p=panels[selected];requestAnimationFrame(()=>states[selected].go(states[selected].index,true));if(focus)tabs[selected].focus({preventScroll:true});return p}
  tabs.forEach((tab,i)=>{panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',tab.id);tab.addEventListener('click',()=>choose(i));tab.addEventListener('keydown',e=>{const n={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(n!==undefined){e.preventDefault();choose(n,true)}})});
  function deep(){const n=panels.findIndex(p=>'#'+p.id===location.hash);if(n>=0){const p=choose(n);requestAnimationFrame(()=>{if(location.hash==='#'+p.id)p.scrollIntoView({block:'start',behavior:'instant'})});return true}return false}
  const save=()=>{try{history.replaceState({...history.state,bambuProjectGalleries:{...history.state?.bambuProjectGalleries,[key]:{selected,photos:states.map(s=>s.index)}}},'')}catch{}};
  window.addEventListener('pagehide',save);window.addEventListener('hashchange',deep);
  const nav=performance.getEntriesByType?.('navigation')[0],previous=history.state?.bambuProjectGalleries?.[key];
  if(nav?.type==='back_forward'&&previous){states.forEach((s,i)=>s.go(previous.photos?.[i]||0,true));choose(previous.selected||0)}
  else if(!deep())choose(0);
  tablist.hidden=false;gallery.dataset.projectReady='true';
 }
 document.querySelectorAll('.bambu-cs-client-logo img').forEach(img=>{const fallback=()=>{img.closest('li')?.classList.add('is-unavailable');img.nextElementSibling?.removeAttribute('aria-hidden');img.setAttribute('aria-hidden','true')};img.addEventListener('error',fallback,{once:true});if(img.complete&&!img.naturalWidth)fallback()});
})();
