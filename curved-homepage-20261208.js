'use strict';
(() => {
 const root=document.querySelector('[data-bambu-hero-interactive]');
 if(!root)return;
 const range=root.querySelector('[data-bambu-hero-range]'), thumb=root.querySelector('[data-bambu-hero-thumb]'), stageLabel=root.querySelector('[data-hero-stage-label]'), buttons=[...root.querySelectorAll('[data-bambu-hero-stage]')], wrap=range?.closest('.bambu-hero-range-wrap'), hit=wrap?.querySelector('[data-bambu-hero-hit]');
 if(!range||!thumb||!stageLabel||!hit||buttons.length!==3)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const labels=['Sketch','CAD study','CGI'];
 const logo=document.querySelector('header img.unified-wordmark');
 // The standalone SVG spans 86 design units; the header master spans 540.
 let iconSize=32;
 function measureIcon(){const w=logo?.getBoundingClientRect().width;iconSize=Math.max(26,Math.min(34,w>0?w*86/540:30));wrap.style.setProperty('--bambu-b-size',iconSize.toFixed(3)+'px');}
 let revealSettled=false;
 function settleReveal(){if(revealSettled)return;revealSettled=true;root.dataset.revealSettled='true';root.dispatchEvent(new Event('bambu:reveal-settled'));}
 let value=100, demoFrame=0, demoTimer=0, interrupted=false, touch=null, pointerId=null, lastStage=-1;
 function draw(next=value){
  value=Math.min(100,Math.max(0,Number(next)||0));
  root.style.setProperty('--hero-sketch',Math.max(0,1-value/50).toFixed(4));
  root.style.setProperty('--hero-cad',(value<=50?value/50:Math.max(0,2-value/50)).toFixed(4));
  root.style.setProperty('--hero-position',value.toFixed(2));
  const half=iconSize/2;
  const center='calc('+value.toFixed(2)+'% + '+(half-iconSize*value/100).toFixed(3)+'px)';
  wrap.style.setProperty('--bambu-b-center',center);
  thumb.style.left=center;
  // Restore the original full revolution over the slider travel. The icon
  // is upright at both endpoints; the rail stays masked behind its rotation.
  const angle=reduced.matches?0:value*3.6;
  const radians=angle*Math.PI/180;
  const extent=half*(Math.abs(Math.cos(radians))+Math.abs(Math.sin(radians)));
  const width=wrap.clientWidth;
  const available=Math.min(half+(width-iconSize)*value/100,half+(width-iconSize)*(100-value)/100);
  const scale=width>iconSize?Math.min(1,available/extent):1;
  thumb.style.setProperty('--bambu-b-rotation',angle.toFixed(1)+'deg');
  thumb.style.setProperty('--bambu-b-scale',scale.toFixed(4));
  wrap.style.setProperty('--bambu-b-gap-left',(extent*scale+1).toFixed(2)+'px');
  wrap.style.setProperty('--bambu-b-gap-right',(extent*scale+1).toFixed(2)+'px');
  range.value=String(Math.round(value));
  const s=value<25?0:value<75?1:2;
  if(s!==lastStage){
   lastStage=s;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(s===i)));
   stageLabel.textContent=['01 / SKETCH','02 / CAD','03 / CGI'][s];const name=root.querySelector('[data-flow-stage-name]');if(name)name.textContent=['Sketch','CAD','CGI'][s];
   range.setAttribute('aria-valuetext',labels[s]);root.dataset.currentVisual=['sketch','cad','cgi'][s];
  }
 }
 function stop(){
  interrupted=true;clearTimeout(demoTimer);cancelAnimationFrame(demoFrame);demoFrame=0;settleReveal();
 }
 function select(x){stop();draw(x);}
 function fromX(x){const box=hit.getBoundingClientRect();if(box.width>iconSize)draw((x-box.left-iconSize/2)*100/(box.width-iconSize));}
 function release(){touch=null;pointerId=null;wrap.classList.remove('is-dragging');}
 // Let a phone scroll vertically over the track. Only a horizontal
 // gesture (or a deliberate tap) changes the comparison.
 hit.addEventListener('touchstart',e=>{
  if(touch||e.touches.length!==1||!e.changedTouches.length){release();return;}
  const t=e.changedTouches[0];touch={id:t.identifier,x:t.clientX,y:t.clientY,axis:null};
 },{passive:true});
 hit.addEventListener('touchmove',e=>{
  if(!touch)return;
  const t=[...e.changedTouches].find(t=>t.identifier===touch.id);if(!t)return;
  if(!touch.axis){
   const dx=Math.abs(t.clientX-touch.x),dy=Math.abs(t.clientY-touch.y);
   if(Math.max(dx,dy)<7)return;
   if(dx<=dy*1.25){touch.axis='vertical';return;}
   // Safari can have already handed a diagonal gesture to page scroll.
   if(!e.cancelable){touch.axis='vertical';return;}
   touch.axis='horizontal';stop();wrap.classList.add('is-dragging');
  }
  if(touch.axis!=='horizontal')return;
  if(e.cancelable)e.preventDefault();fromX(t.clientX);
 },{passive:false});
 for(const kind of ['touchend','touchcancel'])hit.addEventListener(kind,e=>{
  if(!touch)return;
  const t=[...e.changedTouches].find(t=>t.identifier===touch.id);if(!t)return;
  if(kind==='touchend'&&(touch.axis==='horizontal'||(!touch.axis&&Math.hypot(t.clientX-touch.x,t.clientY-touch.y)<7))){
   if(e.cancelable)e.preventDefault();stop();fromX(t.clientX);
  }
  release();
 },{passive:false});
 hit.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'||!e.isPrimary||e.button!==0)return;
  e.preventDefault();stop();pointerId=e.pointerId;wrap.classList.add('is-dragging');
  try{hit.setPointerCapture(e.pointerId);}catch{}fromX(e.clientX);
 });
 window.addEventListener('pointermove',e=>{if(pointerId===e.pointerId&&pointerId!==null){e.preventDefault();fromX(e.clientX);}},{passive:false});
 for(const kind of ['pointerup','pointercancel'])window.addEventListener(kind,e=>{if(pointerId!==null&&pointerId===e.pointerId){if(kind==='pointerup')fromX(e.clientX);release();}});
 hit.addEventListener('lostpointercapture',e=>{if(pointerId===e.pointerId)release();});
 range.addEventListener('focus',stop);range.addEventListener('input',()=>select(range.value));
 buttons.forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.bambuHeroStage))));
 measureIcon();draw(100);
 const resize=()=>{measureIcon();draw(value);};
 if(logo&&typeof ResizeObserver==='function'){const ro=new ResizeObserver(resize);ro.observe(logo);}
 window.addEventListener('resize',resize,{passive:true});
 // Keep the user-controlled original comparison. No autoplay in this design.
 settleReveal();
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
 window.addEventListener('pagehide',release,{once:true});
})();

(() => {
  const word = document.querySelector('[data-home-character]');
  if (!word) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const words = ['purposeful', 'inspiring', 'welcoming', 'flexible', 'connected', 'distinctive', 'considered', 'balanced', 'productive', 'timeless'];
  let index = 0;
  let interval;
  let fade;
  const hero=word.closest('[data-bambu-hero-interactive]');
  let ready=!hero||hero.dataset.revealSettled==='true';
  if(!ready)hero.addEventListener('bambu:reveal-settled',()=>{ready=true;updateRotation();},{once:true});
  function updateRotation() {
    window.clearInterval(interval);
    window.clearTimeout(fade);
    word.classList.remove('is-fading');
    if (motion.matches) {
      index = 0;
      word.textContent = words[index];
      return;
    }
    if (document.hidden || !ready) return;
    interval = window.setInterval(() => {
      word.classList.add('is-fading');
      fade = window.setTimeout(() => {
        index = (index + 1) % words.length;
        word.textContent = words[index];
        word.classList.remove('is-fading');
      }, 200);
    }, 4200);
  }
  motion.addEventListener('change', updateRotation);
  document.addEventListener('visibilitychange', updateRotation);
  updateRotation();
})();

/* Native page flow. Direct tabs retain their existing destinations without JS.
   No pinned sections, autoplay carousel or pointer/touch interception outside
   the original comparison control. */
(()=>{
 const root=document.documentElement,main=document.querySelector('main.flow-home');
 if(!main)return;
 for(const nav of main.querySelectorAll('[data-flow-tabs]')){
  const tabs=[...nav.querySelectorAll('[data-flow-target]')],panels=tabs.map(a=>document.getElementById(a.dataset.flowTarget));
  if(!tabs.length||panels.some(p=>!p))continue;
  nav.setAttribute('role','tablist');
  function select(i,focus=false){
   tabs.forEach((a,j)=>{const active=i===j;a.setAttribute('aria-selected',String(active));a.tabIndex=active?0:-1;panels[j].hidden=!active;panels[j].inert=!active});
   if(focus)tabs[i].focus({preventScroll:true});
  }
  tabs.forEach((a,i)=>{
   a.setAttribute('role','tab');a.setAttribute('aria-controls',panels[i].id);
   panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',a.id);panels[i].tabIndex=0;
   a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();select(i)});
   a.addEventListener('keydown',e=>{
    const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
    if(next!==undefined){e.preventDefault();select(next,true)}
   })
  });
  select(0);
 }
 const footer=document.querySelector('footer.flow-footer');
 if(document.documentElement.classList.contains('flow-premium-review')){
  const description=footer?.querySelector('.bambu-footer-invite__description');
  if(description)description.textContent='Start a conversation about your next project.';
 }
 const action=footer?.querySelector('.bambu-footer-invite__cta');
 if(action){
  action.classList.remove('bambu-visit-link','bambu-visit-cue');
  action.classList.add('flow-action','flow-primary');
  const label=action.firstElementChild?.textContent||'Get in touch';
  const span=document.createElement('span');span.textContent=label;
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
  svg.setAttribute('class','flow-arrow');svg.setAttribute('viewBox','0 0 20 20');svg.setAttribute('width','20');svg.setAttribute('height','20');svg.setAttribute('fill','none');svg.setAttribute('aria-hidden','true');
  path.setAttribute('d','M3 10h13m-5-5 5 5-5 5');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.6');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');svg.append(path);action.replaceChildren(span,svg);
 }
 const header=document.querySelector('body>header');
 const measure=()=>{const h=header?.getBoundingClientRect().height;if(h>0)root.style.setProperty('--flow-head',Math.ceil(h)+'px')};
 measure();if(header&&'ResizeObserver'in window)new ResizeObserver(measure).observe(header);
})();

/* Section-marker alternative is decorative. Keep the original action text
   and accessible name, including in the footer. */
(()=>{
 const root=document.documentElement;
 if(!root.classList.contains('bambu-flow-review')||root.dataset.flowButtons!=='marker')return;
 document.querySelectorAll('main.flow-home .flow-action,footer.flow-footer .flow-action').forEach(a=>{
  if(a.querySelector('.flow-detail-marker'))return;
  const mark=document.createElement('span');mark.className='flow-detail-marker';mark.setAttribute('aria-hidden','true');
  mark.append(document.createTextNode('B'));
  const index=document.createElement('i');index.textContent=a.classList.contains('flow-primary')?'02':'01';mark.append(index);a.append(mark);
 });
})();

/* The reference's five symbols are direct, optional disclosures.
   No default open reading panel, no autoplay. With JS disabled, links
   still lead to the original approach page. */
(()=>{
 const main=document.querySelector('html.flow-reference-match main.flow-home');if(!main)return;
 const nav=main.querySelector('.reference-stage-links'),reading=main.querySelector('.reference-stage-reading');
 if(!nav||!reading)return;
 const links=[...nav.querySelectorAll('[data-reference-stage]')],panels=links.map(a=>document.getElementById(a.dataset.referenceStage));
 if(links.length!==5||panels.some(p=>!p))return;
 let selected=-1;
 const select=i=>{
  selected=i===selected?-1:i;reading.hidden=selected<0;
  links.forEach((a,j)=>{a.setAttribute('aria-expanded',String(j===selected));panels[j].hidden=j!==selected;panels[j].inert=j!==selected});
 };
 links.forEach((a,i)=>{
  a.setAttribute('role','button');a.setAttribute('aria-expanded','false');a.setAttribute('aria-controls',panels[i].id);
  a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();select(i)});
  a.addEventListener('keydown',e=>{
   if(e.key===' '){e.preventDefault();select(i);return}
   const k={ArrowLeft:(i+4)%5,ArrowRight:(i+1)%5,Home:0,End:4}[e.key];
   if(k!==undefined){e.preventDefault();links[k].focus()}
  });
 });
 panels.forEach(p=>{p.hidden=true;p.inert=true});reading.hidden=true;
})();
