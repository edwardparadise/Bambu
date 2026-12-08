/* Mobile-only native card deck. The original desktop retains all source
   sections, footer, menu, normal wheel scrolling and hover effects. */
(()=>{
 const root=document.documentElement,main=document.querySelector('main#main.bambu-home');
 const header=document.querySelector('body>header'),footer=document.querySelector('footer.cinematic-home-footer');
 if(!main||!header||!footer||!root.classList.contains('bambu-original-stack'))return;
 const initial=[...main.querySelectorAll(':scope>section')].filter(s=>s.matches('.relaunch-hero,.cinematic-scene-shell,.why-drawing'));
 if(initial.length!==5)return;
 function init(){
  if(root.classList.contains('deck-ready'))return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  // Do not load a deck, move footer or attach swipe handlers on desktop.
  if(!root.classList.contains('mobile-deck')){
   root.classList.add('desktop-original-ready');applyButtons(initial,footer,false);return;
  }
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
  const anchors=chapters.map((s,i)=>{
   if(!s.id)s.id=ids[i];s.setAttribute('data-original-stack','');s.style.setProperty('--original-layer',String(i+1));
   const a=document.createElement('div');a.className='deck-anchor';a.setAttribute('aria-hidden','true');s.before(a);return a;
  });
  // A titled next-chapter edge follows each complete section, never a floating rail.
  chapters.slice(0,-1).forEach((chapter,i)=>{
   const peek=document.createElement('a');peek.className='bambu-home-peek';peek.href='#'+chapters[i+1].id;peek.textContent=labels[i+1];peek.setAttribute('aria-label','Next chapter: '+labels[i+1]);
   peek.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();go(i+1,true)});chapter.append(peek);
  });
  try{if(!reduce.matches&&!sessionStorage.getItem('bambu-home-peek-seen')){chapters[0].querySelector('.bambu-home-peek')?.classList.add('bambu-pitch-peek-once');sessionStorage.setItem('bambu-home-peek-seen','1')}}catch{}
  // Preload the opening photo of every scene. Other variants retain lazy
  // loading; no full-page reveal gate or arbitrary timeout.
  initial.forEach(s=>{
   const img=s.querySelector('.aud-photos img.on,.cinematic-project img,.why-drawing-art img,.process-background img');
   if(img){img.loading='eager';img.fetchPriority='low';img.decode?.().catch(()=>{})}
  });
  const background=new Image();background.src='/assets/visuals/cult-audience/landlord-lounge.webp';
  let starts=[],head=0,available=0,layoutFrame=0,paintFrame=0,lastEntering=-1,zoomed=false,restoring=false;
  const menu=header.querySelector('details.mobile-nav'),panel=menu?.querySelector('nav');
  if(panel){
   const shortcuts=document.createElement('details');shortcuts.className='deck-menu-sections';
   const title=document.createElement('summary');title.textContent='Explore the homepage';
   const group=document.createElement('div');labels.forEach((label,i)=>{
    const a=document.createElement('a');a.href='#'+ids[i];a.textContent=label;
    a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();menu.open=false;shortcuts.open=false;requestAnimationFrame(()=>go(i,true))});group.append(a);
   });
   shortcuts.append(title,group);const offices=panel.querySelector('.paired-menu-offices');panel.insertBefore(shortcuts,offices||null);
  }
  function paint(){
   paintFrame=0;if(starts.length!==chapters.length)return;
   const y=scrollY+head;
   let entering=-1;
   if(!reduce.matches&&!zoomed){
    for(let i=1;i<starts.length;i++)if(starts[i]>y+5&&starts[i]<y+available-5){entering=i;break}
   }
   if(entering!==lastEntering){
    if(lastEntering>=0){chapters[lastEntering].removeAttribute('data-deck-entering');chapters[lastEntering].style.removeProperty('--deck-reveal')}
    if(entering>=0)chapters[entering].setAttribute('data-deck-entering','');
    lastEntering=entering;
   }
   // Only paint the incoming layer, never translate or re-measure the deck.
   // The same continuous progress is used when scrolling backwards.
   if(entering>=0){
    const progress=Math.max(0,Math.min(1,(y+available-starts[entering])/Math.max(1,available)));
    chapters[entering].style.setProperty('--deck-reveal',(0.90+0.10*(progress*progress*(3-2*progress))).toFixed(3));
   }
  }
  function requestPaint(){if(!paintFrame)paintFrame=requestAnimationFrame(paint)}
  function measure(){
   layoutFrame=0;const vv=window.visualViewport;zoomed=!!vv&&Math.abs(vv.scale-1)>.02;
   root.classList.toggle('deck-zoomed',zoomed);
   if(!zoomed){
    head=Math.round(header.getBoundingClientRect().height);
    const viewport=Math.round(window.innerHeight||root.clientHeight);
    available=Math.max(1,viewport-head);
    root.style.setProperty('--deck-header',head+'px');root.style.setProperty('--deck-viewport',viewport+'px');
   }
   // All reads use non-sticky anchors; do not use a pinned section's top.
   starts=anchors.map(a=>a.getBoundingClientRect().top+scrollY);
   const heights=chapters.map(s=>s.offsetHeight);
   chapters.forEach((s,i)=>{const excess=Math.max(0,heights[i]-available);s.style.setProperty('--deck-excess',excess+'px');anchors[i].style.scrollMarginBottom=Math.max(0,heights[i]-1)+'px'});
   root.classList.toggle('deck-snap',!reduce.matches&&!zoomed);paint();
  }
  function requestMeasure(){if(!layoutFrame)layoutFrame=requestAnimationFrame(measure)}
  function go(i,focus=false){
   if(i<0||i>=chapters.length)return;
   // Resolve the destination fresh, including after a mobile browser's
   // address-bar resize or an expanded disclosure.
   const pos=Math.max(0,anchors[i].getBoundingClientRect().top+scrollY-header.getBoundingClientRect().height);
   window.scrollTo({top:pos,behavior:reduce.matches?'instant':'smooth'});
   if(focus){chapters[i].tabIndex=-1;chapters[i].focus({preventScroll:true})}
  }
  root.classList.add('deck-ready');measure();
  // Native document scroll on the vertical axis. Sideways selection acts
  // only within the existing photo/choice scenes, not browser navigation.
  for(const scene of main.querySelectorAll('[data-home-scene]')){
   const tabs=[...scene.querySelectorAll('[role=tab]')];if(tabs.length<2)continue;
   let start=null;
   scene.addEventListener('touchstart',e=>{
    if(e.touches.length!==1||e.target.closest('button,a,input,select,textarea,dialog')||e.touches[0].clientX<22||e.touches[0].clientX>innerWidth-22){start=null;return}
    const t=e.changedTouches[0];start={x:t.clientX,y:t.clientY,id:t.identifier};
   },{passive:true,capture:true});
   scene.addEventListener('touchcancel',()=>{start=null},{passive:true});
   scene.addEventListener('touchend',e=>{
    if(!start)return;const t=[...e.changedTouches].find(x=>x.identifier===start.id),s=start;start=null;
    if(!t)return;const dx=t.clientX-s.x,dy=t.clientY-s.y;
    if(Math.abs(dx)<65||Math.abs(dx)<1.7*Math.abs(dy))return;
    e.stopPropagation();const i=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');
    const j=Math.max(0,Math.min(tabs.length-1,i+(dx<0?1:-1)));
    if(j!==i){const incoming=scene.querySelector('#'+CSS.escape(tabs[j].getAttribute('aria-controls')));tabs[j].click();
     if(!reduce.matches&&incoming?.animate)incoming.animate([{opacity:0.4,transform:'translateX('+(dx<0?12:-12)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:180,easing:'ease-out'});}
    requestMeasure();
   },{passive:true,capture:true});
   scene.addEventListener('click',e=>{if(e.target.closest('[role=tab]'))requestMeasure()});
  }
  main.querySelector('.bambu-hero-scroll')?.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();go(1,true)},true);
  main.addEventListener('focusin',e=>{
   if(reduce.matches||zoomed)return;const s=e.target.closest('[data-original-stack]'),i=chapters.indexOf(s);
   if(i<0||e.target===s)return;const r=e.target.getBoundingClientRect();
   const x=Math.max(1,Math.min(innerWidth-1,r.left+r.width/2)),y=Math.max(head+1,Math.min(innerHeight-1,r.top+r.height/2));
   if(r.top<head-2||r.bottom>innerHeight+2||!s.contains(document.elementFromPoint(x,y))){
    const relative=r.top-s.getBoundingClientRect().top;
    const pos=Math.max(0,anchors[i].getBoundingClientRect().top+scrollY-head+Math.max(0,relative-available+r.height+12));
    window.scrollTo({top:pos,behavior:'instant'});
   }
  });
  if('ResizeObserver'in window){const observer=new ResizeObserver(requestMeasure);observer.observe(header);chapters.forEach(s=>observer.observe(s))}
  details.addEventListener('toggle',requestMeasure);
  window.addEventListener('scroll',requestPaint,{passive:true});window.addEventListener('resize',requestMeasure,{passive:true});window.visualViewport?.addEventListener('resize',requestMeasure,{passive:true});
  reduce.addEventListener('change',requestMeasure);document.fonts?.ready.then(requestMeasure);
  applyButtons(chapters,footer,true);
  // History entries retain their actual chapter, selected audience/project/
  // stage, and reading offset. Standard links and browser Back still work.
  function snapshot(){
   const y=scrollY+header.getBoundingClientRect().height;
   const flow=anchors.map(a=>a.getBoundingClientRect().top+scrollY);
   let active=0;for(let i=1;i<flow.length;i++)if(flow[i]<=y+5)active=i;
   return {id:chapters[active].id,offset:Math.max(0,Math.round(y-flow[active])),panels:[...main.querySelectorAll('[data-home-scene]')].map(scene=>({scene:scene.dataset.homeScene,id:scene.querySelector('[role=tab][aria-selected=true]')?.id||''})),slider:main.querySelector('[data-bambu-hero-range]')?.value||'100',details:details.open};
  }
  function save(){
   if(restoring)return;
   try{history.replaceState({...history.state,bambuCard:snapshot()},'')}catch{}
  }
  // Shared navigation records a real previous document, not a synthetic
  // global swipe history. Expose only the current card's safe in-page id.
  main.addEventListener('click',e=>{if(e.target.closest('a[href]'))save()},true);
  window.addEventListener('pagehide',save);
  function restore(){
   const nav=performance.getEntriesByType?.('navigation')[0];
   if(nav?.type!=='back_forward'||!history.state?.bambuCard)return false;
   const state=history.state.bambuCard,i=chapters.findIndex(s=>s.id===state.id);if(i<0)return false;
   restoring=true;
   for(const item of state.panels||[]){
    const scene=[...main.querySelectorAll('[data-home-scene]')].find(s=>s.dataset.homeScene===item.scene);
    const tab=scene&&[...scene.querySelectorAll('[role=tab]')].find(t=>t.id===item.id);if(tab&&tab.getAttribute('aria-selected')!=='true')tab.click();
   }
   const range=main.querySelector('[data-bambu-hero-range]');
   if(range&&Number.isFinite(Number(state.slider))){range.value=String(Math.max(0,Math.min(100,Number(state.slider))));range.dispatchEvent(new Event('input',{bubbles:true}))}
   details.open=!!state.details;
   // Wait for restored tab heights and font metrics before resolving the
   // original normal-flow anchor; no scrolling animation on Back.
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const target=Math.max(0,anchors[i].getBoundingClientRect().top+scrollY-header.getBoundingClientRect().height+Math.max(0,Math.min(chapters[i].offsetHeight-1,Number(state.offset)||0)));
    root.style.setProperty('scroll-snap-type','none','important');window.scrollTo({top:target,behavior:'instant'});
    requestAnimationFrame(()=>{root.style.removeProperty('scroll-snap-type');restoring=false;requestMeasure()});
   }));
   return true;
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)requestMeasure()});
  const target=location.hash.slice(1);
  if(!restore()&&target){const i=chapters.findIndex(s=>s.id===target||s.querySelector('[id="'+CSS.escape(target)+'"]'));if(i>=0)requestAnimationFrame(()=>go(i))}

 }
 /* A small, actual button review system. No editing shared route content.
    Default mobile tests only the first card; other cards change only when
    an explicit card/button pair is requested. Desktop default is original. */
 function applyButtons(chapters,footer,mobile){
  const query=new URLSearchParams(location.search),card=query.get('card'),style=query.get('button');
  const kinds=['curve','material','open','dimension','grid','junction','continuous','marker'];
  const keys=['welcome','audience','why','experience','process','contact'];
  const selected=keys.indexOf(card),explicit=selected>=0&&kinds.includes(style);
  if(!mobile&&!explicit)return;
  const arrow='<span class="arch-end" aria-hidden="true"><svg class="arch-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  function enhance(a,kind){
   if(!a||a.classList.contains('bambu-arch-action'))return;
   const clone=a.cloneNode(true);clone.querySelectorAll('[aria-hidden="true"],svg').forEach(e=>e.remove());
   const text=clone.textContent.trim().replace(/\s*[↗→]\s*$/u,'').trim();if(!text)return;
   a.classList.add('bambu-arch-action');a.classList.remove('bambu-visit-link','bambu-visit-cue');a.dataset.archKind=kind;
   const label=document.createElement('span');label.className='arch-label';label.textContent=text;a.replaceChildren(label);a.insertAdjacentHTML('beforeend',arrow);
   if(kind==='marker'){const marker=document.createElement('span');marker.className='arch-marker';marker.setAttribute('aria-hidden','true');marker.innerHTML='<b>B</b><i>01</i>';a.append(marker)}
  }
  root.classList.add('bambu-home-button-review');
  if(mobile||selected===0){
   const hero=chapters[0];enhance(hero.querySelector('.bambu-hero-destination--contact'),explicit&&selected===0?style:'curve');
   enhance(hero.querySelector('.bambu-hero-destination:not(.bambu-hero-destination--contact)'),explicit&&selected===0&&style==='material'?'open':'material');
  }
  if(!explicit||selected===0)return;
  if(selected===1)chapters[1]?.querySelectorAll('.aud-actions a').forEach(a=>enhance(a,a.classList.contains('brief')?style:'open'));
  if(selected===2){
   const target=chapters[2]?.querySelector('.why-drawing-inner');if(target){const a=document.createElement('a');a.href='/case-studies';a.textContent='Our experience';a.className='review-why-action';target.append(a);enhance(a,style)}
  }
  if(selected===3)chapters[3]?.querySelectorAll('.underlink').forEach(a=>enhance(a,style));
  if(selected===4)chapters[4]?.querySelectorAll('.process-chapter>.underlink').forEach(a=>enhance(a,style));
  if(selected===5)enhance(footer.querySelector('.bambu-footer-invite__cta'),style);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
