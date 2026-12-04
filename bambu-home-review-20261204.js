
document.addEventListener('DOMContentLoaded', () => {

 const word=document.querySelector('[data-home-character]');
 if(word){const tones=['var(--bambu-bronze,#B89B68)','color-mix(in srgb,var(--bambu-terracotta,#AF4F39) 72%,#f7f5ef)','color-mix(in srgb,var(--bambu-sage,#527E68) 57%,#f7f5ef)','color-mix(in srgb,var(--bambu-steel,#4A6E87) 50%,#f7f5ef)','var(--bambu-sand,#D6CBBB)'];const words=['character','life','warmth','purpose','light','clarity','texture','energy','balance','flexibility'];const colour=()=>word.style.setProperty('--preview-word-tone',tones[Math.max(0,words.indexOf(word.textContent.trim()))%tones.length]);new MutationObserver(colour).observe(word,{characterData:true,childList:true,subtree:true});colour();}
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
