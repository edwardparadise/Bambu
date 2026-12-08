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


/* The only carousel is native horizontal overflow. Selection buttons are
   fragment links without JS, and scroll only their own rail with JS. */
(()=>{
 const root=document.documentElement,main=document.querySelector('main.card-home');if(!main)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 for(const group of main.querySelectorAll('[data-card-group]')){
  const rail=group.querySelector('.card-rail'),items=[...rail.querySelectorAll(':scope>[data-card-item]')],links=[...group.querySelectorAll('[data-card-select]')];
  if(items.length!==links.length||!items.length)continue;
  let selected=0,pinned=null,timer=0,frame=0;
  const inset=()=>rail.getBoundingClientRect().left+parseFloat(getComputedStyle(rail).paddingLeft||'0');
  const limit=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
  const position=i=>Math.max(0,Math.min(limit(),rail.scrollLeft+items[i].getBoundingClientRect().left-inset()));
  const nearest=()=>rail.scrollLeft>=limit()-2&&limit()>2?items.length-1:items.reduce((best,el,i)=>Math.abs(el.getBoundingClientRect().left-inset())<Math.abs(items[best].getBoundingClientRect().left-inset())?i:best,0);
  function sync(i){selected=i;links.forEach((a,j)=>j===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
  function go(i){i=Math.max(0,Math.min(items.length-1,i));pinned=i;sync(i);rail.scrollTo({left:position(i),behavior:reduced.matches?'auto':'smooth'});clearTimeout(timer);timer=setTimeout(()=>{pinned=null},450)}
  function manual(){pinned=null;clearTimeout(timer)}
  rail.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(pinned===null)sync(nearest())})},{passive:true});
  rail.addEventListener('pointerdown',manual,{passive:true});rail.addEventListener('wheel',manual,{passive:true});
  links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();go(i)}));
  rail.addEventListener('keydown',e=>{if(e.target!==rail||e.altKey||e.ctrlKey||e.metaKey)return;const i={ArrowLeft:selected-1,ArrowRight:selected+1,Home:0,End:items.length-1}[e.key];if(i!==undefined){e.preventDefault();go(i)}});
  if('ResizeObserver'in window)new ResizeObserver(()=>{if(pinned===null)sync(nearest())}).observe(rail);
  sync(nearest());const initial=items.findIndex(el=>'#'+el.id===location.hash);if(initial>=0)requestAnimationFrame(()=>go(initial));
 }
 const header=document.querySelector('body>header');const measure=()=>{const h=header?.getBoundingClientRect().height;if(h>0)root.style.setProperty('--card-header',Math.ceil(h)+'px')};
 measure();if(header&&'ResizeObserver'in window)new ResizeObserver(measure).observe(header);
})();


/* Allow tall content to scroll naturally. No custom wheel or touch handlers. */
(()=>{
 const root=document.documentElement;
 if(!root.classList.contains('bambu-stacked-review'))return;
 const chapters=[...document.querySelectorAll('main.card-home>.stack-chapter')];
 const header=document.querySelector('body>header');
 let frame=0;
 function measure(){
  frame=0;
  const height=(window.innerHeight||document.documentElement.clientHeight)-(header?.getBoundingClientRect().height||0);
  chapters.forEach(c=>c.toggleAttribute('data-tall',c.firstElementChild.getBoundingClientRect().height>height+4));
  root.classList.add('stack-ready');
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(measure)}
 if('ResizeObserver' in window){const observer=new ResizeObserver(schedule);chapters.forEach(c=>observer.observe(c.firstElementChild));if(header)observer.observe(header)}
 window.addEventListener('resize',schedule,{passive:true});document.fonts?.ready.then(schedule);schedule();
})();
