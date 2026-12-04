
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
 const section=document.querySelector('.bambu-client-help');
 if(!section)return;
 const rail=section.querySelector('.help-viewport'), hint=section.querySelector('.help-scroll-hint');
 const cards=[...section.querySelectorAll('.help-scene')], motion=matchMedia('(prefers-reduced-motion: reduce)');
 const tabRail=section.querySelector('.help-stage-tabs'), tabs=[...tabRail.querySelectorAll('button')];
 let frame=0, drag=null, active=-1;
 tabRail.hidden=false;
 tabs.forEach((t,i)=>t.addEventListener('click',()=>go(i*rail.clientWidth)));
 const pos=()=>rail.scrollLeft, max=()=>Math.max(1,rail.scrollWidth-rail.clientWidth);
 const stops=()=>[...new Set([0,...cards.map(c=>Math.min(max(),c.offsetLeft-cards[0].offsetLeft)),max()])].sort((a,b)=>a-b);
 function sync(){frame=0;
  const index=Math.max(0,Math.min(tabs.length-1,Math.round(pos()/Math.max(1,rail.clientWidth))));
  section.style.setProperty('--help-shift',Math.min(1,Math.max(0,pos()/max()))*400+'%');
  if(active===index)return;active=index;
  tabs.forEach((t,i)=>{if(i===index)t.setAttribute('aria-current','step');else t.removeAttribute('aria-current');});
  const t=tabs[index], desired=t.offsetLeft+t.offsetWidth/2-tabRail.clientWidth/2;
  if(tabRail.scrollWidth>tabRail.clientWidth)tabRail.scrollTo({left:Math.max(0,desired),behavior:motion.matches?'instant':'smooth'});
 }
 function go(left){rail.scrollTo({left,behavior:motion.matches?'instant':'smooth'});}
 rail.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(sync);},{passive:true});
 rail.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const s=stops();let to=0;
  if(e.key==='End')to=max();
  if(e.key==='ArrowRight')to=s.find(x=>x>pos()+4)??max();
  if(e.key==='ArrowLeft')to=[...s].reverse().find(x=>x<pos()-4)??0;
  e.preventDefault();go(to);
 });
 rail.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)drag={id:e.pointerId,x:e.clientX,left:pos(),moved:false};});
 rail.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;
  if(!drag.moved&&Math.abs(e.clientX-drag.x)>6){drag.moved=true;rail.setPointerCapture(e.pointerId);rail.classList.add('help-dragging');}
  if(drag.moved)rail.scrollLeft=drag.left+drag.x-e.clientX;
 });
 function finish(){if(!drag)return;const moved=drag.moved;drag=null;if(moved){
  const p=pos(),dest=stops().reduce((a,b)=>Math.abs(a-p)<Math.abs(b-p)?a:b);
  rail.classList.remove('help-dragging');go(dest);
 }}
 rail.addEventListener('pointerup',finish);rail.addEventListener('pointercancel',finish);rail.addEventListener('lostpointercapture',finish);
 rail.addEventListener('pointerleave',()=>{if(drag&&!drag.moved)drag=null;});
 const observe=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){hint.classList.add('help-cue');observe.disconnect();}},{threshold:0.35});
 observe.observe(section);sync();
});
