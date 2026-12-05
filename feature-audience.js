/* Blend A. Four genuine photographs crossfade behind the complete section.
   Without JS, the original audience content and route links remain readable. */
(() => {
  'use strict';
  const root=document.getElementById('audience-hybrid');
  if(!root)return;
  const list=root.querySelector('[role=tablist]');
  const tabs=Array.from(list.querySelectorAll('[role=tab]'));
  const panels=tabs.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
  const photos=panels.map(panel=>panel&&root.querySelector('[data-audience-photo="'+panel.dataset.audiencePanel+'"]'));
  if(tabs.length!==4||panels.some(panel=>!panel||!root.contains(panel))||photos.some(photo=>!photo))return;
  let active=0;
  panels.forEach((panel,i)=>{panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tabs[i].id);panel.tabIndex=0;});
  const select=(i,focus=false,animate=true)=>{
    active=i;
    tabs.forEach((tab,j)=>{tab.setAttribute('aria-selected',String(i===j));tab.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;panels[j].inert=i!==j;photos[j].classList.toggle('is-active',i===j);});
    if(focus)tabs[i].focus();
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&panels[i].animate)panels[i].animate([{opacity:.5},{opacity:1}],{duration:250,easing:'ease-out'});
  };
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i));tab.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
    if(next===undefined)return;event.preventDefault();select(next,true);
  });});
  let x=0,y=0;
  panels.forEach(panel=>{panel.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY;},{passive:true});
    panel.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>75&&Math.abs(dx)>1.7*Math.abs(dy))select((active+(dx<0?1:3))%4);},{passive:true});});
  select(0,false,false);root.dataset.audienceEnhanced='true';list.hidden=false;
})();
