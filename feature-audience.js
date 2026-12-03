/* One brief link follows the native Home audience carousel. */
(() => {
  'use strict';
  const rail=document.getElementById('audience-bambu-rail');
  const brief=document.querySelector('[data-audience-brief]');
  if (!rail||!brief) return;
  const entries = {
    tenants:['occupier','Start an occupier brief'],
    landlords:['landlord','Start a landlord brief'],
    operators:['operator','Start an operator brief'],
    agents:['agent','Start an agent brief']
  };
  const cards=Array.from(rail.querySelectorAll(':scope > a[data-bambu-slide]'));
  const cardRole=card=>card.hasAttribute("data-agent-path")?entries.agents:entries[new URL(card.href).pathname.replace(/\/index\.html$/,'').replace(/\.html$/,'').split('/').filter(Boolean).pop()];
  if(cards.length!==4 || cards.some(card=>!cardRole(card)))return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const destination = new URL(brief.href);
  const update=index=>{
    const [role,label]=cardRole(cards[index]);
    if(brief.dataset.audienceBrief===role)return;
    destination.searchParams.set('role',role);
    brief.href=destination.href;brief.textContent=label+' ↗';brief.dataset.audienceBrief=role;
  };
  const distances=()=>{
    const first=cards[0].getBoundingClientRect().left;
    return cards.map(card=>card.getBoundingClientRect().left-first);
  };
  const closest=()=>{
    if(rail.scrollWidth-rail.clientWidth>2&&rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2)return cards.length-1;
    const offsets=distances();let best=0;
    for(let i=1;i<offsets.length;i++)if(Math.abs(offsets[i]-rail.scrollLeft)<Math.abs(offsets[best]-rail.scrollLeft))best=i;
    return best;
  };
  const sync=()=>update(closest());
  let queued=false;
  const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync();});};
  rail.addEventListener('scroll',schedule,{passive:true});
  rail.addEventListener('scrollend',sync);
  window.addEventListener('resize',schedule);
  window.addEventListener('pageshow',schedule);
  rail.addEventListener('focusin',e=>{const i=cards.indexOf(e.target);if(i>=0) update(i);});
  rail.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const focused=cards.indexOf(e.target),i=focused<0?closest():focused;
    const destinations={Home:0,End:3,ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(3,i+1)};
    if(!Object.hasOwn(destinations,e.key))return;
    e.preventDefault();const j=destinations[e.key];
    cards[j].focus({preventScroll:true});
    rail.scrollTo({left:distances()[j],behavior:reduced.matches?'instant':'smooth'});update(j);
  });
  schedule();
})();
