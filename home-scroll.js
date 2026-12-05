'use strict';
/* The homepage has one deliberate scroll destination, with no layout shift. */
(() => {
 const cue=document.querySelector('.bambu-home .bambu-wayfinding__link');
 if(!cue)return;
 const target=document.querySelector(cue.getAttribute('href'));
 if(!target)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 cue.addEventListener('click',event=>{
   event.preventDefault();
   target.setAttribute('tabindex','-1');
   window.scrollTo({top:Math.ceil(target.getBoundingClientRect().top+window.scrollY),behavior:reduce.matches?'instant':'smooth'});
   target.focus({preventScroll:true});
 });
})();
