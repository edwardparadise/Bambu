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

/* Keep the existing automatic/interactive reveal; expose its controls only
   during the introduction, hover, keyboard focus or an explicitly pinned tap. */
document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('main.bambu-home > [data-bambu-hero-interactive]'),panel=hero?.querySelector('#design-reveal'),toggle=hero?.querySelector('.home-connect-toggle');
 if(!hero||!panel||!toggle)return;
 const stage=panel.querySelector('[data-hero-stage-label]'),readout=toggle.querySelector('[data-connect-stage]');
 const hover=matchMedia('(hover:hover) and (pointer:fine)');
 let pinned=location.hash==='#design-reveal',over=false,timer=0,drag=false;
 const set=open=>{hero.dataset.connectOpen=String(open);toggle.setAttribute('aria-expanded',String(open));panel.inert=!open;};
 const shouldOpen=()=>pinned||over||drag||panel.contains(document.activeElement)||(!hero.dataset.revealSettled||hero.dataset.revealSettled!=='true');
 const reconcile=()=>{clearTimeout(timer);if(shouldOpen())set(true);else timer=setTimeout(()=>{if(!shouldOpen())set(false)},160);};
 const enter=()=>{if(hover.matches){over=true;reconcile()}};
 const leave=()=>{over=false;reconcile()};
 for(const el of [panel,toggle]){el.addEventListener('pointerenter',enter);el.addEventListener('pointerleave',leave)}
 toggle.addEventListener('focus',()=>{if(toggle.matches(':focus-visible')){pinned=true;reconcile()}});
 toggle.addEventListener('click',()=>{pinned=!pinned;over=hover.matches&&toggle.matches(':hover');if(!pinned){over=false;set(false)}else set(true)});
 panel.addEventListener('focusin',()=>set(true));panel.addEventListener('focusout',()=>requestAnimationFrame(reconcile));
 panel.addEventListener('pointerdown',()=>{drag=true;set(true)});
 for(const event of ['pointerup','pointercancel','touchend','touchcancel'])window.addEventListener(event,()=>{drag=false;reconcile()},{passive:true});
 hero.addEventListener('bambu:reveal-settled',reconcile);
 hero.addEventListener('keydown',e=>{if(e.key==='Escape'&&hero.dataset.connectOpen==='true'){pinned=false;over=false;drag=false;toggle.focus({preventScroll:true});pinned=false;set(false)}});
 window.addEventListener('hashchange',()=>{if(location.hash==='#design-reveal'){pinned=true;set(true)}});
 if(stage&&readout){const sync=()=>readout.textContent=stage.textContent;new MutationObserver(sync).observe(stage,{childList:true,characterData:true,subtree:true});sync()}
 set(true);reconcile();
});
