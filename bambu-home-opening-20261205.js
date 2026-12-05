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
