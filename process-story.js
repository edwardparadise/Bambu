(()=>{'use strict';
 /* Rev12: no autoplay. When selectors exist, visitors control the comparison;
    otherwise display the original frames as ordinary content. */
 document.querySelectorAll('[data-process-reel]').forEach(reel=>{
  const frames=[...reel.querySelectorAll('.process-frame')],buttons=[...reel.querySelectorAll('[data-reel-slide]')],toggle=reel.querySelector('[data-reel-toggle]');
  if(toggle)toggle.hidden=true;
  if(!frames.length)return;
  if(buttons.length!==frames.length){frames.forEach(f=>f.hidden=false);reel.removeAttribute('data-reel-autoplay-only');return;}
  function show(i){frames.forEach((f,j)=>f.hidden=i!==j);buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
  buttons.forEach((b,i)=>b.addEventListener('click',()=>show(i)));reel.classList.add('is-enhanced');show(0);
 });
 const openLinkedPhase=()=>{if(location.hash.startsWith('#phase-')){const detail=document.getElementById(location.hash.slice(1))?.querySelector('details');if(detail)detail.open=true}};
 openLinkedPhase();window.addEventListener('hashchange',openLinkedPhase);
})();
