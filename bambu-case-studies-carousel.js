'use strict';
/* Rev12: each project is an ordinary document section. Only photographs pan. */
(()=>{const cards=[...document.querySelectorAll('article.bambu-cs-card')];if(!cards.length)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const behavior=()=>reduced.matches?'auto':'smooth';
 cards.forEach(card=>{
  const track=card.querySelector('[data-photo-track]'),photos=[...track.querySelectorAll('[data-photo-index]')],thumbs=[...card.querySelectorAll('[data-photo-thumb]')],back=card.querySelector('[data-photo-prev]'),forward=card.querySelector('[data-photo-next]'),counter=card.querySelector('[data-photo-count]');
  if(photos.length<2)return;
  let index=0;
  function show(i){index=i;counter.textContent=(i+1)+' / '+photos.length;thumbs.forEach((b,n)=>b.setAttribute('aria-current',String(i===n)));back.disabled=i===0;forward.disabled=i===photos.length-1;}
  function go(i){i=Math.max(0,Math.min(photos.length-1,i));track.scrollTo({left:i*track.clientWidth,behavior:behavior()});show(i);}
  function stepPhoto(direction) {
    const glyph = (direction > 0 ? forward : back).firstElementChild;
    if (!reduced.matches && glyph?.animate) {
      glyph.getAnimations().forEach(animation => animation.cancel());
      glyph.animate([{translate:'0'}, {translate:(direction * 5) + 'px'}, {translate:'0'}],
        {duration:190, easing:'ease-out'});
    }
    go(index + direction);
  }
  for (const [button, direction] of [[back,-1],[forward,1]]) {
    const glyph = document.createElement('span');
    glyph.textContent = button.textContent;
    glyph.setAttribute('aria-hidden','true');
    button.replaceChildren(glyph);
    button.addEventListener('click',()=>stepPhoto(direction));
  }
  thumbs.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
  track.addEventListener('scroll',()=>show(Math.max(0,Math.min(photos.length-1,Math.round(track.scrollLeft/Math.max(1,track.clientWidth))))),{passive:true});
  track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepPhoto(e.key==='ArrowRight'?1:-1);}});
  window.addEventListener('resize',()=>track.scrollTo({left:index*track.clientWidth,behavior:'instant'}),{passive:true});
  show(0);
 });
})();

/* A text fallback is displayed only if a genuine sourced mark cannot load. */
document.querySelectorAll('.bambu-cs-client-logo img').forEach(img=>{
 const fallback=()=>{img.closest('li')?.classList.add('is-unavailable');img.nextElementSibling?.removeAttribute('aria-hidden');img.setAttribute('aria-hidden','true');};
 img.addEventListener('error',fallback,{once:true});
 if(img.complete&&!img.naturalWidth)fallback();
});
