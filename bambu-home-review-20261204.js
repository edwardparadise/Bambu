
document.addEventListener('DOMContentLoaded', () => {

 const word=document.querySelector('[data-home-character]');
 if(word){const tones=['color-mix(in srgb,var(--bambu-terracotta,#AF4F39) 72%,#f7f5ef)','var(--bambu-blue,#00B9EB)','color-mix(in srgb,var(--bambu-sage,#527E68) 57%,#f7f5ef)','color-mix(in srgb,var(--bambu-steel,#4A6E87) 50%,#f7f5ef)','var(--bambu-bronze,#B89B68)','var(--bambu-sand,#D6CBBB)'];const words=['character','life','warmth','purpose','light','clarity','texture','energy','balance','flexibility'];const colour=()=>word.style.setProperty('--preview-word-tone',tones[Math.max(0,words.indexOf(word.textContent.trim()))%tones.length]);new MutationObserver(colour).observe(word,{characterData:true,childList:true,subtree:true});colour();}
 const ns='http://www.w3.org/2000/svg';
 function redraw(el){const svg=el.querySelector(':scope > .preview-nav-outline');const w=el.clientWidth,h=el.clientHeight;if(!svg||w<4||h<4)return;svg.setAttribute('viewBox','0 0 '+w+' '+h);const st=getComputedStyle(el), radius=(p)=>Math.min(Math.max(1,parseFloat(st[p])||1),w/2-1,h/2-1);const [tl,tr,br,bl]=['borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius'].map(radius);const r=w-1,b=h-1;
 svg.firstElementChild.setAttribute('d',`M 1 ${b-bl} V ${1+tl} Q 1 1 ${1+tl} 1 H ${r-tr} Q ${r} 1 ${r} ${1+tr} V ${b-br} Q ${r} ${b} ${r-br} ${b} H ${1+bl} Q 1 ${b} 1 ${b-bl} Z`);
 }
 const observer=new ResizeObserver(entries=>entries.forEach(e=>redraw(e.target)));
 for(const el of document.querySelectorAll('header .bambu-nav-panel a, header .mobile-nav nav a, header .mobile-nav nav summary')){el.classList.add('preview-nav-tile');const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','preview-nav-outline');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');const path=document.createElementNS(ns,'path');path.setAttribute('pathLength','1');svg.append(path);el.append(svg);observer.observe(el);redraw(el);
 if(el.closest('.mobile-nav nav')){
   let expire;
   el.addEventListener('pointerdown',e=>{
     if(e.pointerType==='mouse'&&e.button!==0)return;
     clearTimeout(expire);el.removeAttribute('data-blue-trace');
     requestAnimationFrame(()=>{el.setAttribute('data-blue-trace','');expire=setTimeout(()=>el.removeAttribute('data-blue-trace'),650);});
   },{passive:true});
   el.addEventListener('pointercancel',()=>{clearTimeout(expire);el.removeAttribute('data-blue-trace');});
 }
 }
});


document.addEventListener('DOMContentLoaded', () => {
 const zone=document.getElementById('home-process-entry');
 if(zone){
 const deck=document.createElement('div');deck.className='review-process';
 const stages=[
 ['Understand','Agree the workplace brief, priorities and building constraints.'],
 ['Plan','Compare layouts, outline costs, timing and risks before committing.'],
 ['Design','Agree the design and specification, and identify the items that need ordering early.'],
 ['Deliver','Track site progress, costs and inspections through to handover.'],
 ['Support','Hand over the project records and agree who to contact for aftercare.']
 ];
 deck.innerHTML='<p class="review-process-instruction">Swipe or drag to move through the five stages. You can also use the arrows.</p><div class="review-process-rail" tabindex="0" role="region" aria-label="Five project stages">'+stages.map(([a,b],i)=>'<article class="review-process-card" aria-label="Stage '+(i+1)+' of five"><h4>'+a+'</h4><p>'+b+'</p></article>').join('')+'</div><div class="review-process-controls"><button type="button" aria-label="Previous stage">←</button><output aria-live="polite">1 / 5</output><button type="button" aria-label="Next stage">→</button></div>';
 zone.querySelector('.home-process-result').before(deck);
 const rail=deck.querySelector('.review-process-rail'), cards=[...rail.children];
 const tabs=[...zone.querySelectorAll('.bambu-phase-tabs button')];
 const [prev,next]=deck.querySelectorAll('button'), out=deck.querySelector('output');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');let i=0,last=-1,frame=0,start=null;
 const left=n=>cards[n].offsetLeft-cards[0].offsetLeft;
 const clamp=n=>Math.min(cards.length-1,Math.max(0,n));
 const paint=n=>{i=n;prev.disabled=n===0;next.disabled=n===cards.length-1;if(last!==n){last=n;out.textContent=(n+1)+' / '+cards.length;if(tabs[n]&&tabs[n].getAttribute('aria-pressed')!=='true')tabs[n].click();}};
 let syncing=false;
 function go(n,instant=false){n=clamp(n);syncing=true;paint(n);syncing=false;rail.scrollTo({left:left(n),behavior:instant||reduce.matches?'instant':'smooth'});}
 function nearest(){return cards.reduce((best,_,k)=>Math.abs(left(k)-rail.scrollLeft)<Math.abs(left(best)-rail.scrollLeft)?k:best,0);}
 rail.addEventListener('scroll',()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;syncing=true;paint(nearest());syncing=false;});},{passive:true});
 tabs.forEach((b,n)=>{b.addEventListener('click',()=>{if(!syncing&&n!==i)go(n);});b.addEventListener('keydown',e=>{const target={ArrowLeft:clamp(n-1),ArrowRight:clamp(n+1),Home:0,End:4}[e.key];if(target!==undefined)requestAnimationFrame(()=>go(target));});});
 prev.addEventListener('click',()=>go(i-1));next.addEventListener('click',()=>go(i+1));
 rail.addEventListener('keydown',e=>{const n={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:4}[e.key];if(n!==undefined){e.preventDefault();go(n);}});
 rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;start={x:e.clientX,left:rail.scrollLeft,stage:i};rail.classList.add('dragging');rail.setPointerCapture(e.pointerId);});
 rail.addEventListener('pointermove',e=>{if(start)rail.scrollLeft=start.left+start.x-e.clientX;});
 function end(e,cancelled=false){if(!start)return;const dx=e.clientX-start.x,n=cancelled?nearest():Math.abs(dx)>44?start.stage+(dx<0?1:-1):start.stage;start=null;rail.classList.remove('dragging');go(n);}
 rail.addEventListener('pointerup',end);rail.addEventListener('pointercancel',e=>end(e,true));
 paint(0);
 }
});


const previewFooter=document.querySelector('body>footer.site-footer');
if(previewFooter&&!previewFooter.querySelector('.bambu-footer-glint')){const line=document.createElement('span');line.className='bambu-footer-glint';line.setAttribute('aria-hidden','true');previewFooter.prepend(line);}
if(previewFooter&&'IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const firstFooterVisit=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){previewFooter.dataset.previewGlint='played';firstFooterVisit.disconnect();}
  },{threshold:.3});firstFooterVisit.observe(previewFooter);
}


document.addEventListener('DOMContentLoaded',()=>{
 const matchFooterType=()=>{
  const footer=document.querySelector('body>footer.site-footer');
  const cookie=footer?.querySelector('.footer-bottom .bambu-cookie-settings');
  const address=footer?.querySelector('.bambu-office-address > div')||footer?.querySelector('.bambu-office-address');
  if(!footer||!cookie||!address)return;
  const type=getComputedStyle(address);
  for(const [key,value] of Object.entries({font:type.fontFamily,size:type.fontSize,weight:type.fontWeight,line:type.lineHeight,spacing:type.letterSpacing,color:type.color})){
   footer.style.setProperty('--review-address-'+key,value);
  }
 };
 requestAnimationFrame(matchFooterType);
 addEventListener('resize',matchFooterType,{passive:true});
 const mount=()=>{
  const arrow=document.querySelector('.page-position');
  if(!arrow||document.querySelector('.bambu-review-sticky-contact'))return;
  const button=document.createElement('a');button.className='bambu-review-sticky-contact';button.href='/contact';button.hidden=true;
  button.innerHTML='<img src="/assets/brand/bambu-b-blue.svg?v=20261202identity" alt="" width="22" height="22" aria-hidden="true"><span>Get in touch</span><svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13 13 3M4 3h9v9"/></svg>';
  document.body.append(button);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const footer=document.querySelector('footer.site-footer');
  let frame=0,nudge=0,cueTimer=0;
  const cue=()=>{if(button.hidden||motion.matches)return;button.classList.remove('review-contact-cue');clearTimeout(cueTimer);requestAnimationFrame(()=>{if(!button.hidden){button.classList.add('review-contact-cue');cueTimer=setTimeout(()=>button.classList.remove('review-contact-cue'),600);}});};
  const sync=()=>{
   const bounds=arrow.getBoundingClientRect(),f=footer?.getBoundingClientRect();
   const footerShowing=f&&f.top<innerHeight-1&&f.bottom>0;
   let hide=arrow.hidden||arrow.classList.contains('is-in-footer')||footerShowing||!bounds.width||getComputedStyle(arrow).visibility==='hidden';
   if(!hide){
    const width=Math.max(94,Math.round(bounds.width*2.18));
    button.style.setProperty('--review-contact-width',width+'px');
    button.style.setProperty('--review-contact-height',Math.max(44,bounds.height)+'px');
    const gap=8, min=8, max=innerWidth-width-8;
    const right=bounds.right+gap, left=bounds.left-width-gap;
    if(right<=max)button.style.setProperty('--review-contact-left',right+'px');
    else if(left>=min)button.style.setProperty('--review-contact-left',left+'px');
    else hide=true;
    button.style.setProperty('--review-contact-bottom',Math.max(8,innerHeight-bounds.bottom)+'px');
   }
   const wasHidden=button.hidden;
   if(hide&&document.activeElement===button&&arrow.isConnected&&!arrow.hidden)arrow.focus({preventScroll:true});
   button.hidden=!!hide;
   if(!hide&&wasHidden){cue();clearTimeout(nudge);if(!motion.matches)nudge=setTimeout(cue,14000);}
   if(hide){clearTimeout(nudge);button.classList.remove('review-contact-cue');}
  };
  const request=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;sync();});};
  new MutationObserver(request).observe(arrow,{attributes:true,attributeFilter:['class','hidden','style']});
  if(footer&&'IntersectionObserver'in window)new IntersectionObserver(request).observe(footer);
  addEventListener('scroll',request,{passive:true});addEventListener('resize',request);addEventListener('pageshow',request);motion.addEventListener('change',request);
  request();
 };
 requestAnimationFrame(mount);
});
