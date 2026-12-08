(()=>{'use strict';
const main=document.querySelector('main#main.bambu-home');if(!main)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
for(const root of main.querySelectorAll('[data-paper-gallery]')){
 const list=root.querySelector('[role=tablist]');if(!list)continue;
 const tabs=[...list.querySelectorAll('[role=tab]')],panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls'))),photos=[...root.querySelectorAll('.paper-audience-photos img')];
 if(!tabs.length||panels.some(p=>!p||!root.contains(p)))continue;
 let active=0;
 function select(i,focus=false,animate=false){
  if(i<0||i>=tabs.length)return;active=i;
  tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;panels[j].inert=i!==j;});
  photos.forEach((p,j)=>{p.hidden=i!==j;p.classList.toggle('on',i===j)});
  if(focus)tabs[i].focus({preventScroll:true});
  if(animate&&!reduced.matches)panels[i].animate?.([{opacity:.78},{opacity:1}],{duration:170,easing:'ease-out'});
 }
 panels.forEach((p,i)=>{p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',tabs[i].id);p.tabIndex=0});
 tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>select(i,false,true));
  t.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const n={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(n!==undefined){e.preventDefault();select(n,true,true)}});
 });
 let touch=null;
 const swipeHosts=[...panels,...root.querySelectorAll('.paper-audience-photos')];
 swipeHosts.forEach(p=>{
  p.addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('a,button,input')){touch=null;return}const t=e.changedTouches[0];if(t.clientX<22||t.clientX>innerWidth-22){touch=null;return}touch={x:t.clientX,y:t.clientY,id:t.identifier}},{passive:true});
  p.addEventListener('touchcancel',()=>{touch=null},{passive:true});
  p.addEventListener('touchend',e=>{const t=touch&&[...e.changedTouches].find(x=>x.identifier===touch.id),s=touch;touch=null;if(!t||!s)return;const dx=t.clientX-s.x,dy=t.clientY-s.y;if(Math.abs(dx)>70&&Math.abs(dx)>1.7*Math.abs(dy))select(Math.max(0,Math.min(tabs.length-1,active+(dx<0?1:-1))),false,true)},{passive:true});
 });
 const key=root.dataset.paperGallery;
 const save=()=>{try{history.replaceState({...history.state,bambuPaperGalleries:{...history.state?.bambuPaperGalleries,[key]:active}},'')}catch{}};
 root.addEventListener('click',e=>{if(e.target.closest('a[href]'))save()},true);window.addEventListener('pagehide',save);
 const nav=performance.getEntriesByType?.('navigation')[0],saved=history.state?.bambuPaperGalleries?.[key];
 select(nav?.type==='back_forward'&&Number.isInteger(saved)?saved:0);
 list.hidden=false;root.dataset.paperEnhanced='true';
}
const range=main.querySelector('[data-bambu-hero-range]'),label=main.querySelector('[data-integrated-reveal-label]');
if(range&&label){const sync=()=>{const v=+range.value;label.textContent=v<25?'Sketch':v<75?'CAD':'CGI'};range.addEventListener('input',sync);new MutationObserver(sync).observe(range,{attributes:true,attributeFilter:['aria-valuetext']});sync()}
function footer(){const foot=document.querySelector('footer.cinematic-home-footer'),logo=foot?.querySelector('.footer-brand img'),invite=foot?.querySelector('.bambu-footer-invite__inner');if(logo&&invite&&!foot.hasAttribute('data-cinematic-footer-ready')){const copy=logo.cloneNode(true);copy.className='cinematic-footer-logo';copy.removeAttribute('loading');invite.prepend(copy);foot.setAttribute('data-cinematic-footer-ready','')}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',footer,{once:true});else footer();
})();
