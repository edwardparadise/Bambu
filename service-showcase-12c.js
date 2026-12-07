'use strict';
/* Native touch/trackpad scrolling first. A directional touch-end fallback is
   only used if the browser did not move the rail. Never trap vertical scroll. */
(()=>{
 const rail=document.querySelector('#service-showcase[data-native-service-rail]');
 if(!rail)return;
 const cards=[...rail.querySelectorAll(':scope > a.interaction-service-card')];
 const links=[...document.querySelectorAll('.service-showcase-index a')];
 const controls=document.querySelector('.service-showcase-controls');
 if(cards.length!==8||links.length!==8||!controls)return;
 const prev=controls.querySelector('[data-service-prev]'),next=controls.querySelector('[data-service-next]'),count=controls.querySelector('[data-service-position]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let selected=0,requested=null,frame=0,settle=0,touch=null,mouse=null,ignoreClickUntil=0;
 const max=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
 const position=i=>Math.max(0,Math.min(max(),rail.scrollLeft+cards[i].getBoundingClientRect().left-rail.getBoundingClientRect().left-rail.clientLeft));
 const closest=()=>{
  if(max()>2&&rail.scrollLeft>=max()-2)return cards.length-1;
  return cards.reduce((best,c,i)=>Math.abs(position(i)-rail.scrollLeft)<Math.abs(position(best)-rail.scrollLeft)?i:best,0);
 };
 function sync(i){
  selected=i;
  count.textContent=String(i+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
  links.forEach((a,j)=>j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  prev.disabled=i===0;next.disabled=i===cards.length-1;
 }
 function go(i){
  i=Math.max(0,Math.min(cards.length-1,i));requested=i;sync(i);
  rail.scrollTo({left:position(i),behavior:reduced.matches?'instant':'smooth'});
  clearTimeout(settle);settle=setTimeout(()=>{requested=null;},450);
 }
 function onScroll(){
  if(frame)return;frame=requestAnimationFrame(()=>{frame=0;if(requested===null)sync(closest());});
 }
 function manual(){requested=null;clearTimeout(settle);}
 prev.onclick=()=>go(selected-1);next.onclick=()=>go(selected+1);
 links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();go(i)}));
 rail.addEventListener('scroll',onScroll,{passive:true});
 rail.addEventListener('wheel',manual,{passive:true});
 rail.addEventListener('keydown',e=>{
  if(e.target!==rail||e.altKey||e.ctrlKey||e.metaKey)return;
  const i={ArrowLeft:selected-1,ArrowRight:selected+1,Home:0,End:cards.length-1}[e.key];
  if(i!==undefined){e.preventDefault();go(i)}
 });
 rail.addEventListener('touchstart',e=>{
  manual();if(e.touches.length!==1){touch=null;return}
  const t=e.touches[0];touch={id:t.identifier,x:t.clientX,y:t.clientY,left:rail.scrollLeft,index:closest()};
 },{passive:true});
 rail.addEventListener('touchcancel',()=>{touch=null},{passive:true});
 rail.addEventListener('touchend',e=>{
  const start=touch;touch=null;if(!start)return;
  const t=[...e.changedTouches].find(t=>t.identifier===start.id);if(!t)return;
  const dx=t.clientX-start.x,dy=t.clientY-start.y;
  if(Math.abs(dx)<40||Math.abs(dx)<1.6*Math.abs(dy))return;
  ignoreClickUntil=performance.now()+350;
  // Native iOS/Android momentum is preserved. Fallback only for a confirmed
  // horizontal swipe with no native displacement (e.g. an embedded webview).
  requestAnimationFrame(()=>{
   if(Math.abs(rail.scrollLeft-start.left)<8)go(start.index+(dx<0?1:-1));
  });
 },{passive:true});
 rail.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  manual();mouse={id:e.pointerId,x:e.clientX,y:e.clientY,left:rail.scrollLeft,moved:false};
 });
 rail.addEventListener('pointermove',e=>{
  if(!mouse||mouse.id!==e.pointerId)return;
  const dx=e.clientX-mouse.x,dy=e.clientY-mouse.y;
  if(!mouse.moved&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)*1.4){
   mouse.moved=true;rail.dataset.dragging='true';try{rail.setPointerCapture(e.pointerId)}catch{}
  }
  if(mouse.moved){e.preventDefault();rail.scrollLeft=mouse.left-dx}
 });
 function finishMouse(e){
  if(!mouse||mouse.id!==e.pointerId)return;const moved=mouse.moved;mouse=null;delete rail.dataset.dragging;
  if(moved){ignoreClickUntil=performance.now()+350;sync(closest())}
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(name,finishMouse);
 rail.addEventListener('pointerleave',()=>{if(mouse&&!mouse.moved)mouse=null});
 rail.addEventListener('dragstart',e=>e.preventDefault());
 rail.addEventListener('click',e=>{if(performance.now()<ignoreClickUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
 if('ResizeObserver'in window)new ResizeObserver(onScroll).observe(rail);
 controls.hidden=false;sync(0);
 const initial=cards.findIndex(c=>'#'+c.id===location.hash);
 if(initial>=0)requestAnimationFrame(()=>go(initial));
 rail.dataset.serviceReady='12c';
})();
