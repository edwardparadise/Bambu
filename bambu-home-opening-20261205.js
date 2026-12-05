'use strict';
// Homepage-only sample of the continuation mark; leave the approved mobile menu intact.
document.addEventListener('DOMContentLoaded',()=>{
 if(!document.querySelector('main.bambu-home'))return;
 document.querySelectorAll('main span[aria-hidden="true"],footer span[aria-hidden="true"]').forEach(el=>{
   if(el.textContent.trim()==='↗'){
     el.innerHTML='<svg class="bambu-forward-sign" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="13.5" cy="8" r="1.5" fill="currentColor"/></svg>';
   }
 });
});

/* Connect: automatic intro, transient pointer/focus opening and explicit
   pin/close are separate states. Explicit closing wins until a new action. */
document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('main.bambu-home > [data-bambu-hero-interactive]'),panel=hero?.querySelector('#design-reveal'),toggle=hero?.querySelector('.home-connect-toggle');
 if(!hero||!panel||!toggle)return;
 const stage=panel.querySelector('[data-hero-stage-label]'),readout=toggle.querySelector('[data-connect-stage]');
 const hover=matchMedia('(hover:hover) and (pointer:fine)');
 let pinned=location.hash==='#design-reveal',over=false,timer=0,drag=false,dismissed=false,keyboardFocus=false;
 const set=open=>{hero.dataset.connectOpen=String(open);toggle.setAttribute('aria-expanded',String(open));panel.inert=!open;};
 const shouldOpen=()=>!dismissed&&(pinned||over||drag||keyboardFocus||panel.contains(document.activeElement)||hero.dataset.revealSettled!=='true');
 const reconcile=()=>{clearTimeout(timer);if(shouldOpen())set(true);else timer=setTimeout(()=>{if(!shouldOpen())set(false)},160);};
 const move=e=>{
   if(hover.matches&&e.pointerType==='mouse'&&!dismissed){over=true;reconcile()}
 };
 const leave=e=>{
   if(panel.contains(e.relatedTarget)||toggle.contains(e.relatedTarget))return;
   over=false;dismissed=false;reconcile();
 };
 for(const el of [panel,toggle]){el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave)}
 toggle.addEventListener('focus',()=>{if(toggle.matches(':focus-visible')&&!dismissed){keyboardFocus=true;reconcile()}});
 toggle.addEventListener('blur',()=>{keyboardFocus=false;requestAnimationFrame(reconcile)});
 toggle.addEventListener('click',e=>{
   if(pinned){pinned=false;over=false;drag=false;keyboardFocus=false;dismissed=true;clearTimeout(timer);set(false)}
   else{dismissed=false;pinned=true;set(true);if(e.detail===0)panel.querySelector('[data-bambu-hero-stage]')?.focus({preventScroll:true})}
 });
 panel.addEventListener('focusin',()=>{if(!dismissed)set(true)});
 panel.addEventListener('focusout',()=>requestAnimationFrame(reconcile));
 panel.addEventListener('pointerdown',()=>{dismissed=false;drag=true;set(true)});
 for(const event of ['pointerup','pointercancel','touchend','touchcancel'])window.addEventListener(event,()=>{if(drag){drag=false;reconcile()}},{passive:true});
 hero.addEventListener('bambu:reveal-settled',reconcile);
 hero.addEventListener('keydown',e=>{if(e.key==='Escape'&&hero.dataset.connectOpen==='true'&&!document.querySelector('#design-study-modal[open]')){e.preventDefault();pinned=false;over=false;drag=false;keyboardFocus=false;dismissed=true;clearTimeout(timer);toggle.focus({preventScroll:true});set(false)}});
 window.addEventListener('hashchange',()=>{if(location.hash==='#design-reveal'){dismissed=false;pinned=true;set(true)}});
 if(stage&&readout){const sync=()=>readout.textContent=stage.textContent;new MutationObserver(sync).observe(stage,{childList:true,characterData:true,subtree:true});sync()}
 set(true);reconcile();
});
