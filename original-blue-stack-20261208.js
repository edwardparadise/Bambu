/* Original blue card deck. Native document scroll, no wheel or touch
   interception on the vertical axis. Positions derive from independent
   flow anchors, not transformed section bounding boxes or sticky offsets. */
(()=>{
 const root=document.documentElement,main=document.querySelector('main#main.bambu-home');
 const header=document.querySelector('body>header'),footer=document.querySelector('footer.cinematic-home-footer');
 if(!main||!header||!footer||!root.classList.contains('bambu-original-stack'))return;
 const initial=[...main.querySelectorAll(':scope>section')].filter(s=>s.matches('.relaunch-hero,.cinematic-scene-shell,.why-drawing'));
 if(initial.length!==5)return;
 function init(){
  if(root.classList.contains('deck-ready'))return;
  const invite=footer.querySelector('.bambu-footer-invite'),top=footer.querySelector('.footer-top'),bottom=footer.querySelector('.footer-bottom');
  if(!invite||!top||!bottom)return; // fail open: original contact/footer remain
  const utility=main.querySelector('.relaunch-utility'),download=utility?.querySelector('a[download]');
  const section=document.createElement('section');section.className='deck-contact';section.id='contact-bambu';
  section.setAttribute('aria-labelledby','bambu-footer-invite-title');
  const info=document.createElement('div');info.className='deck-contact-info';
  const email=document.createElement('a');email.className='deck-contact-email';email.href='mailto:hello@bambuinteriors.co.uk';email.textContent='hello@bambuinteriors.co.uk';info.append(email);
  const addresses=top.querySelector('.bambu-office-address');if(addresses)info.append(addresses);
  const details=document.createElement('details');details.className='deck-contact-details';
  const summary=document.createElement('summary');summary.innerHTML='Company details, privacy &amp; resources <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke-width="1.5"/></svg>';
  details.append(summary);
  if(download){download.className='deck-workbook';download.replaceChildren(document.createTextNode('Download the workplace workbook (PDF)'));details.append(download)}
  details.append(top,bottom);footer.append(info,details);section.append(footer);main.append(section);
  utility?.remove();main.querySelector('.relaunch-final')?.remove();
  const contact=invite.querySelector('.bambu-footer-invite__cta');
  if(contact){
   contact.href='/contact';contact.classList.remove('bambu-visit-link','bambu-visit-cue');
   const label=document.createElement('span');label.textContent='Get in touch';
   const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
   svg.setAttribute('class','deck-contact-arrow');svg.setAttribute('viewBox','0 0 20 20');svg.setAttribute('aria-hidden','true');
   path.setAttribute('d','M3 10h13m-5-5 5 5-5 5');path.setAttribute('stroke-width','1.5');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);contact.replaceChildren(label,svg);
  }
  const chapters=[...initial,section],labels=['Welcome','Who we work with','Why BAMBU','Our experience','How we work','Contact'];
  const ids=['home-welcome','bambu-approach','why-bambu','home-experience','home-process-entry','contact-bambu'];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const nav=document.createElement('div');nav.className='deck-navigation';nav.setAttribute('role','navigation');nav.setAttribute('aria-label','Homepage cards');
  nav.innerHTML='<button type="button" data-deck-prev aria-label="Previous card"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 12l6-6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg></button><label><select aria-label="Jump to a homepage card"></select><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke-width="1.5"/></svg></label><button type="button" data-deck-next aria-label="Next card"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 8 6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
  const picker=nav.querySelector('select'),prev=nav.querySelector('[data-deck-prev]'),next=nav.querySelector('[data-deck-next]');
  labels.forEach((label,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=String(i+1).padStart(2,'0')+' / '+String(labels.length).padStart(2,'0')+' · '+label;picker.append(o)});
  header.append(nav);
  const anchors=chapters.map((s,i)=>{
   if(!s.id)s.id=ids[i];s.setAttribute('data-original-stack','');s.style.setProperty('--original-layer',String(i+1));
   const a=document.createElement('div');a.className='deck-anchor';a.setAttribute('aria-hidden','true');s.before(a);return a;
  });
  let starts=[],heights=[],head=0,vh=0,available=0,index=0,layoutFrame=0,paintFrame=0,zoomed=false;
  function select(i){if(i<0||i>=chapters.length)return;index=i;if(document.activeElement!==picker)picker.value=String(i);prev.disabled=i===0;next.disabled=i===chapters.length-1}
  function paint(){
   paintFrame=0;if(starts.length!==chapters.length)return;
   const y=scrollY+head;
   let active=0;
   for(let i=1;i<starts.length;i++)if(starts[i]<=y+4)active=i;
   // No transform or hidden layers when reduced motion or pinch zoom is on.
   const animated=!reduce.matches&&!zoomed;
   for(let i=0;i<chapters.length;i++){
    const s=chapters[i],end=i+1<starts.length?starts[i+1]:Infinity;
    // A tall card scrolls normally to its bottom before remaining behind
    // the next. The prior layer is hidden only once its successor covers it.
    const lift=animated&&i<chapters.length-1?Math.max(0,Math.min(y-starts[i]-Math.max(0,heights[i]-available),end-starts[i]+available)):0;
    s.style.setProperty('--deck-lift',Math.round(lift*100)/100+'px');
    const covered=animated&&y>=end-1;
    s.toggleAttribute('data-deck-covered',covered);
    s.toggleAttribute('data-deck-entering',animated&&i>active&&starts[i]>y+4&&starts[i]<y+available-4);
    s.inert=covered;
   }
   select(active);
  }
  function requestPaint(){if(!paintFrame)paintFrame=requestAnimationFrame(paint)}
  function measure(){
   layoutFrame=0;const vv=window.visualViewport;zoomed=!!vv&&Math.abs(vv.scale-1)>.02;
   root.classList.toggle('deck-zoomed',zoomed);
   if(!zoomed){
    head=Math.round(header.getBoundingClientRect().height);
    vh=Math.round(window.innerHeight||root.clientHeight);
    available=Math.max(1,vh-head);
    root.style.setProperty('--deck-header',head+'px');root.style.setProperty('--deck-viewport',vh+'px');
   }
   starts=anchors.map(a=>a.getBoundingClientRect().top+scrollY);
   heights=chapters.map(s=>s.offsetHeight);
   anchors.forEach((a,i)=>a.style.scrollMarginBottom=Math.max(0,heights[i]-1)+'px');
   root.classList.toggle('deck-tall',heights.some(h=>h>available+4));
   root.classList.toggle('deck-snap',!reduce.matches&&!zoomed);
   paint();
  }
  function requestMeasure(){if(!layoutFrame)layoutFrame=requestAnimationFrame(measure)}
  function go(i,focus=false){
   i=Math.max(0,Math.min(chapters.length-1,i));if(starts.length!==chapters.length)measure();
   const y=Math.max(0,starts[i]-head);
   window.scrollTo({top:y,behavior:reduce.matches?'instant':'smooth'});
   if(focus){chapters[i].tabIndex=-1;chapters[i].focus({preventScroll:true})}
  }
  root.classList.add('deck-ready');measure();
  picker.addEventListener('change',()=>go(Number(picker.value)));
  prev.addEventListener('click',()=>go(index-1));next.addEventListener('click',()=>go(index+1));
  picker.addEventListener('blur',()=>{picker.value=String(index)});
  // Preserve original direct tabs and allow sideways gestures anywhere on
  // the non-control surface, never on the CGI range or a link.
  for(const scene of main.querySelectorAll('[data-home-scene]')){
   const tabs=[...scene.querySelectorAll('[role=tab]')];if(tabs.length<2)continue;
   let start=null;
   scene.addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('button,a,input,select,textarea,dialog')){start=null;return}const t=e.changedTouches[0];start={x:t.clientX,y:t.clientY,id:t.identifier}},{passive:true,capture:true});
   scene.addEventListener('touchcancel',()=>{start=null},{passive:true});
   scene.addEventListener('touchend',e=>{
    if(!start)return;const t=[...e.changedTouches].find(x=>x.identifier===start.id),s=start;start=null;
    if(!t)return;const dx=t.clientX-s.x,dy=t.clientY-s.y;if(Math.abs(dx)<65||Math.abs(dx)<1.7*Math.abs(dy))return;
    e.stopPropagation();const i=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');const j=Math.max(0,Math.min(tabs.length-1,i+(dx<0?1:-1)));tabs[j].click();requestMeasure();
   },{passive:true,capture:true});
   scene.addEventListener('click',e=>{if(e.target.closest('[role=tab]'))requestMeasure()});
  }
  main.querySelector('.bambu-hero-scroll')?.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();go(1,true)},true);
  main.addEventListener('focusin',e=>{
   if(reduce.matches||zoomed)return;const s=e.target.closest('[data-original-stack]'),i=chapters.indexOf(s);if(i<0)return;
   const r=e.target.getBoundingClientRect();
   if(r.top<head-2||r.bottom>innerHeight+2){const pos=Math.max(0,starts[i]-head+Math.max(0,r.top-s.getBoundingClientRect().top-available+Math.min(available,r.height)+12));window.scrollTo({top:pos,behavior:'instant'});requestPaint()}
  });
  if('ResizeObserver'in window){const observer=new ResizeObserver(requestMeasure);observer.observe(header);chapters.forEach(s=>observer.observe(s))}
  details.addEventListener('toggle',requestMeasure);
  window.addEventListener('scroll',requestPaint,{passive:true});window.addEventListener('resize',requestMeasure,{passive:true});window.visualViewport?.addEventListener('resize',requestMeasure,{passive:true});
  reduce.addEventListener('change',requestMeasure);document.fonts?.ready.then(requestMeasure);window.addEventListener('load',requestMeasure,{once:true});
  const target=location.hash.slice(1);if(target){const i=chapters.findIndex(s=>s.id===target||s.querySelector('[id="'+CSS.escape(target)+'"]'));if(i>=0)requestAnimationFrame(()=>go(i))}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
