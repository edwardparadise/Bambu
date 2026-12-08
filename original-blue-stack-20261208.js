/* Full-screen original homepage. Native scrolling is the only vertical
   gesture controller. The DOM and original visual selectors are unchanged. */
(()=>{
 const root=document.documentElement,main=document.querySelector('main#main.bambu-home');
 if(!main||!root.classList.contains('bambu-original-stack'))return;
 const header=document.querySelector('body>header'),footer=document.querySelector('footer.cinematic-home-footer');
 const chapters=[...main.querySelectorAll(':scope>section')].filter(s=>s.matches('.relaunch-hero,.cinematic-scene-shell,.why-drawing'));
 if(chapters.length!==5)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 chapters.forEach((s,i)=>{s.setAttribute('data-original-stack','');s.style.setProperty('--original-layer',String(i+1))});
 let frame=0;
 function measure(){
  frame=0;
  const vv=window.visualViewport;
  const zoomed=!!vv&&Math.abs(vv.scale-1)>.02;
  root.classList.toggle('bambu-chapter-zoomed',zoomed);
  if(zoomed)return;
  const h=Math.round(vv?.height||window.innerHeight);
  const offset=Math.max(0,main.getBoundingClientRect().top+scrollY);
  if(h>0){root.style.setProperty('--stack-vh',h+'px');root.style.setProperty('--chapter-vh',h+'px')}
  root.style.setProperty('--chapter-opening-offset',offset+'px');
  chapters.forEach((s,i)=>s.toggleAttribute('data-stack-tall',s.getBoundingClientRect().height>(i===0?Math.max(0,h-offset):h)+4));
  root.classList.add('original-stack-ready');
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(measure)}
 if('ResizeObserver'in window){const observer=new ResizeObserver(schedule);chapters.forEach(s=>observer.observe(s));if(header)observer.observe(header)}
 window.addEventListener('resize',schedule,{passive:true});
 window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 document.fonts?.ready.then(schedule);window.addEventListener('load',schedule,{once:true});
 // Direct original tab controls retain focus/keyboard semantics. Broaden
 // horizontal swipes to the whole scene, not only the small text panel.
 // The original handler remains responsible for tab state and photographs.
 for(const scene of main.querySelectorAll('[data-home-scene]')){
  const tabs=[...scene.querySelectorAll('[role=tab]')];if(tabs.length<2)continue;
  let start=null;
  scene.addEventListener('touchstart',e=>{
   if(e.touches.length!==1||e.target.closest('button,a,input,select,textarea,dialog')){start=null;return}
   const t=e.changedTouches[0];start={x:t.clientX,y:t.clientY,id:t.identifier};
  },{passive:true,capture:true});
  scene.addEventListener('touchcancel',()=>{start=null},{passive:true});
  scene.addEventListener('touchend',e=>{
   if(!start)return;const t=[...e.changedTouches].find(x=>x.identifier===start.id),s=start;start=null;
   if(!t)return;const dx=t.clientX-s.x,dy=t.clientY-s.y;
   if(Math.abs(dx)<75||Math.abs(dx)<1.7*Math.abs(dy))return;
   // Suppress the original panel-local duplicate handler for this gesture.
   e.stopPropagation();
   const i=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');
   const next=(Math.max(i,0)+(dx<0?1:tabs.length-1))%tabs.length;
   tabs[next].click();
  },{passive:true,capture:true});
 }
 // The original opening arrow still links to the next section. Use its
 // flow position, rather than a sticky card's current screen coordinates.
 function flowTop(s){
  const prior=chapters.slice(0,chapters.indexOf(s));
  return Math.max(0,main.getBoundingClientRect().top+scrollY+prior.reduce((height,node)=>height+node.getBoundingClientRect().height,0));
 }
 function go(s,focus=false){
  const pos=flowTop(s);
  window.scrollTo({top:pos,behavior:reduce.matches?'instant':'smooth'});
  if(focus){s.setAttribute('tabindex','-1');s.focus({preventScroll:true})}
 }
 main.querySelector('.bambu-hero-scroll')?.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();go(chapters[1],true)},true);
 // No invisible covered focus targets: when Tab moves to a card under
 // another one, reveal that card at its original scroll position.
 main.addEventListener('focusin',e=>{
  const s=e.target.closest('[data-original-stack]');
  if(!s||reduce.matches)return;
  const r=e.target.getBoundingClientRect(),x=Math.max(1,Math.min(innerWidth-1,r.left+r.width/2)),y=Math.max(1,Math.min(innerHeight-1,r.top+r.height/2));
  if(r.top<0||r.bottom>innerHeight||!s.contains(document.elementFromPoint(x,y))){
   window.scrollTo({top:flowTop(s),behavior:'instant'});
  }
 });
 schedule();
})();
