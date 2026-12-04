
document.addEventListener('DOMContentLoaded', () => {

 const word=document.querySelector('[data-home-character]');
 if(word){const tones=['var(--bambu-bronze,#B89B68)','color-mix(in srgb,var(--bambu-terracotta,#AF4F39) 72%,#f7f5ef)','color-mix(in srgb,var(--bambu-sage,#527E68) 57%,#f7f5ef)','color-mix(in srgb,var(--bambu-steel,#4A6E87) 50%,#f7f5ef)','var(--bambu-sand,#D6CBBB)'];const words=['character','life','warmth','purpose','light','clarity','texture','energy','balance','flexibility'];const colour=()=>word.style.setProperty('--preview-word-tone',tones[Math.max(0,words.indexOf(word.textContent.trim()))%tones.length]);new MutationObserver(colour).observe(word,{characterData:true,childList:true,subtree:true});colour();}
 const ns='http://www.w3.org/2000/svg';
 function redraw(el){const svg=el.querySelector(':scope > .preview-nav-outline');const w=el.clientWidth,h=el.clientHeight;if(!svg||w<4||h<4)return;svg.setAttribute('viewBox','0 0 '+w+' '+h);const st=getComputedStyle(el), radius=(p)=>Math.min(Math.max(1,parseFloat(st[p])||1),w/2-1,h/2-1);const [tl,tr,br,bl]=['borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius'].map(radius);const r=w-1,b=h-1;
 svg.querySelector('path').setAttribute('d',`M 1 ${b-bl} V ${1+tl} Q 1 1 ${1+tl} 1 H ${r-tr} Q ${r} 1 ${r} ${1+tr} V ${b-br} Q ${r} ${b} ${r-br} ${b} H ${1+bl} Q 1 ${b} 1 ${b-bl} Z`);
 }
 const observer=new ResizeObserver(entries=>entries.forEach(e=>redraw(e.target)));
 let paletteTraceId=0;
 function addTracePalette(svg){
  const gradient=document.createElementNS(ns,'linearGradient');
  gradient.id='bambu-menu-trace-'+(++paletteTraceId);
  gradient.setAttribute('x1','0%');gradient.setAttribute('y1','15%');
  gradient.setAttribute('x2','100%');gradient.setAttribute('y2','85%');
  for(const [offset,tone] of [['0%','blue'],['33%','red'],['67%','bronze'],['100%','green']]){
   const stop=document.createElementNS(ns,'stop');stop.setAttribute('offset',offset);
   stop.style.stopColor='var(--bambu-trace-'+tone+')';gradient.append(stop);
  }
  const defs=document.createElementNS(ns,'defs');defs.append(gradient);svg.append(defs);
  svg.style.setProperty('--bambu-trace-stroke','url(#'+gradient.id+')');
 }
 for(const el of document.querySelectorAll('header .bambu-nav-panel a, header .mobile-nav nav a, header .mobile-nav nav summary')){el.classList.add('preview-nav-tile');const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','preview-nav-outline');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');addTracePalette(svg);const path=document.createElementNS(ns,'path');path.setAttribute('pathLength','1');svg.append(path);el.append(svg);observer.observe(el);redraw(el);
 if(el.closest('.mobile-nav nav')){
   let expire;
   el.addEventListener('pointerdown',e=>{
     if(e.pointerType==='mouse'&&e.button!==0)return;
     clearTimeout(expire);
     if(!path.hasAttribute('d'))redraw(el);
     el.setAttribute('data-blue-trace','');
     expire=setTimeout(()=>el.removeAttribute('data-blue-trace'),280);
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
  const btn=document.createElement('a');
  btn.className='bambu-review-sticky-contact';btn.href='/contact#project-enquiry';btn.hidden=true;
  btn.innerHTML='<img src="/assets/brand/bambu-b-blue.svg?v=20261202identity" alt="" width="22" height="22"><span>Get in touch</span>';
  document.body.append(btn);
  const footer=document.querySelector('footer.site-footer');
  let frame=0;
  const sync=()=>{
   const bounds=arrow.getBoundingClientRect(), f=footer?.getBoundingClientRect();
   const footerShowing=f&&f.top<innerHeight-1&&f.bottom>0;
   let hide=arrow.hidden||arrow.classList.contains('is-in-footer')||footerShowing||!bounds.width||getComputedStyle(arrow).visibility==='hidden';
   if(!hide){
    const width=Math.max(126,Math.round(bounds.width*2.18));
    btn.style.setProperty('--review-contact-width',width+'px');
    btn.style.setProperty('--review-contact-height',Math.max(44,bounds.height)+'px');
    const gap=8, min=8, max=innerWidth-width-8;
    const right=bounds.right+gap, left=bounds.left-width-gap;
    let x=right<=max?right:left>=min?left:null;
    hide=x===null;
    if(!hide){
     const bottom=Math.max(8,innerHeight-bounds.bottom);
     btn.style.setProperty('--review-contact-left',x+'px');
     btn.style.setProperty('--review-contact-bottom',bottom+'px');
    }
   }
   if(hide&&document.activeElement===btn&&arrow.isConnected&&!arrow.hidden)arrow.focus({preventScroll:true});
   btn.hidden=!!hide;
  };
  const request=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;sync();});};
  new MutationObserver(request).observe(arrow,{attributes:true,attributeFilter:['class','hidden','style']});
  if(footer&&'IntersectionObserver'in window)new IntersectionObserver(request).observe(footer);
  addEventListener('scroll',request,{passive:true});addEventListener('resize',request);addEventListener('pageshow',request);
  request();
 };
 requestAnimationFrame(mount);
});

document.addEventListener('DOMContentLoaded',()=>{
 const module=document.querySelector('.bambu-process-story');
 if(!module)return;
 const rail=module.querySelector('.storyboard-rail'), controls=module.querySelector('.sb-controls');
 const cards=[...rail.children], [prev,next]=controls.querySelectorAll('button'), out=controls.querySelector('output');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const nearest=()=>rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-3&&rail.scrollLeft>0?cards.length-1:cards.reduce((best,card,i)=>Math.abs(card.offsetLeft-cards[0].offsetLeft-rail.scrollLeft)<Math.abs(cards[best].offsetLeft-cards[0].offsetLeft-rail.scrollLeft)?i:best,0);
 let scheduled=0;
 function update(){scheduled=0;const i=nearest(), t=(i+1)+' / '+cards.length;prev.disabled=i===0;next.disabled=i===cards.length-1;if(out.textContent!==t)out.textContent=t;}
 function go(delta){const i=Math.max(0,Math.min(cards.length-1,nearest()+delta));rail.scrollTo({left:cards[i].offsetLeft-cards[0].offsetLeft,behavior:reduce.matches?'instant':'smooth'});}
 prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
 rail.addEventListener('scroll',()=>{if(!scheduled)scheduled=requestAnimationFrame(update);},{passive:true});
 controls.hidden=false;update();
});
