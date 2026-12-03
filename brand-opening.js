'use strict';
(() => {
  const lockup = document.querySelector('header .header-lockup');
  const image = lockup?.querySelector('img.unified-wordmark');
  const template = document.querySelector('#opening-lockup');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!image || !template || !Element.prototype.animate || location.hash) return;

  async function introduce() {
    const key = 'bambu-dash-handoff-seen';
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
      if (reduced.matches || document.hidden) return;
      await image.decode();
    } catch { return; }
    if (reduced.matches || document.hidden || !image.currentSrc.includes('/bambu-a1-primary.svg')) return;
    const box = image.getBoundingClientRect();
    if (box.width < 90 || !box.height || Math.abs(box.width / box.height - 540/155) > .05) return;
    const mark = template.content.firstElementChild.cloneNode(true);
    const [letters, dash, subline] = mark.children;
    lockup.style.position = 'relative';
    const slot = lockup.getBoundingClientRect();
    Object.assign(mark.style, {left:(box.left-slot.left)+'px',top:(box.top-slot.top)+'px',
      width:box.width+'px',height:box.height+'px',visibility:'hidden'});
    mark.style.setProperty('max-width','none','important');
    mark.style.setProperty('width',box.width+'px','important');
    lockup.append(mark);
    // The live lockup can include a positioned border. Align the painted boxes, not its padding edge.
    const painted = mark.getBoundingClientRect();
    mark.style.left = (parseFloat(mark.style.left) + box.left - painted.left) + 'px';
    mark.style.top = (parseFloat(mark.style.top) + box.top - painted.top) + 'px';
    // Measure the A bar in the opening pose and at rest, in the standing mark's own coordinate system.
    const destination = dash.getBoundingClientRect();
    const scale = mark.getScreenCTM()?.a;
    if (!scale || !destination.width) { mark.remove(); return; }
    mark.style.transform = 'translateX('+Math.min(14,box.width*.065)+'px)';
    const origin = dash.getBoundingClientRect();
    mark.style.transform = '';
    const dx = (origin.left-destination.left)/scale;
    const start = 'translateX('+dx+'px)';
    const still = 'translateX(0)';
    const ease = 'cubic-bezier(.22,.68,.26,1)';
    const animations = [];
    const originalOpacity = image.style.opacity;
    const cleanup = () => {
      image.style.opacity = originalOpacity;
      mark.remove();
      for (const animation of animations) animation.cancel();
      reduced.removeEventListener('change',cleanup);
      window.removeEventListener('resize',cleanup);
      window.removeEventListener('pagehide',cleanup);
    };
    try {
      animations.push(letters.animate([{transform:start},{transform:still}], {duration:170,easing:ease,fill:'both'}));
      animations.push(dash.animate([{transform:start},{transform:'translate('+dx*.7+'px,-8px)',offset:.42},{transform:still}],
        {duration:310,easing:ease,fill:'both'}));
      animations.push(subline.animate([{clipPath:'inset(0 100% 0 0) fill-box'},{clipPath:'inset(0 0% 0 0) fill-box'}],
        {delay:245,duration:145,easing:'ease-out',fill:'both'}));
      // Both representations contain the identical artwork. The real image continues to size the header.
      mark.style.visibility = 'visible';
      image.style.opacity = '0';
      reduced.addEventListener('change',cleanup,{once:true});
      window.addEventListener('resize',cleanup,{once:true});
      window.addEventListener('pagehide',cleanup,{once:true});
      Promise.all(animations.map(a=>a.finished)).then(cleanup,cleanup);
    } catch { cleanup(); }
  }
  introduce();
})();
