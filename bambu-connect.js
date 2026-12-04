'use strict';
(() => {
  const header = document.querySelector('body > header');
  if (!header) return;
  const root = document.documentElement;
  const menuWordmark = header.querySelector('img.unified-wordmark');
  const measureHeader = () => {
    root.style.setProperty('--bambu-header-height', header.offsetHeight + 'px');
    const width = menuWordmark?.getBoundingClientRect().width;
    if (width) root.style.setProperty('--bambu-menu-stroke', (width * 11 / 540).toFixed(2) + 'px');
  };
  measureHeader();
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measureHeader);
    observer.observe(header);
    if (menuWordmark) observer.observe(menuWordmark);
  }

  // One quiet square and circular construction line behind the wordmark.
  if (!header.querySelector('.bambu-header-geometry')) {
    const geometry = document.createElement('span');
    geometry.className = 'bambu-header-geometry';
    geometry.setAttribute('aria-hidden', 'true');
    header.append(geometry);
  }


  // A small architectural back-to-top control replaces the tall page tracker.
  // It only appears once the visitor has moved meaningfully down the page.
  if (!header.id) header.id = 'bambu-page-top';
  const position = document.createElement('a');
  position.className = 'page-position';
  position.href = '#bambu-page-top';
  position.title = 'Back to top';
  position.setAttribute('aria-label', 'Back to top');
  position.innerHTML = '<svg class="bambu-utility-icon" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" style="display:block;width:26px;height:26px;flex:none;pointer-events:none;overflow:visible" fill="none" stroke="#B89B68" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 26V6M7 15l9-9 9 9"/></svg>';
  position.hidden = true;
  document.body.append(position);

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  position.addEventListener('click', event => {
    event.preventDefault();
    scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });

  // Dock this single native <details> hamburger at the top-right after the
  // masthead leaves view. Its existing navigation panel opens over the page:
  // neither the masthead nor the visitor's scroll position is ever moved.
  const nativeMenu = header.querySelector('.mobile-nav');
  if (nativeMenu) {
    nativeMenu.querySelectorAll('.mobile-nav-kicker').forEach(kicker => kicker.remove());
    const summary=nativeMenu.querySelector('summary');
    if(summary){
      summary.innerHTML = '<svg class="bambu-utility-icon bambu-menu-glyph" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" fill="none" stroke="#00B9EB" stroke-width="2" stroke-linecap="round"><path d="M6 9H26"/><path d="M6 16H26"/><path d="M6 23H26"/></svg>';
      const renderIcon = () => {
        summary.setAttribute('aria-label',nativeMenu.open?'Close menu':'Open menu');
      };
      renderIcon();nativeMenu.addEventListener('toggle',renderIcon);
    }

    // Trace the four actual corner radii of a top-level menu tile.
    const panel = nativeMenu.querySelector('nav');
    const ns = 'http://www.w3.org/2000/svg';
    const light = document.createElementNS(ns,'svg');
    const line = document.createElementNS(ns,'path');
    light.setAttribute('class','menu-tile-light');
    light.setAttribute('aria-hidden','true');
    light.setAttribute('focusable','false');
    line.setAttribute('pathLength','100');
    light.append(line);
    let sweep;
    function clearSweep() {
      sweep?.cancel();
      sweep = null;
      light.remove();
    }
    function traceTile(event) {
      const tile = event.target.closest('.mobile-expertise > summary, .mobile-nav > nav > a');
      if (!tile || !nativeMenu.open || reducedMotion.matches || !line.animate) return;
      if (event.type === 'focusin' && !tile.matches(':focus-visible')) return;
      if (light.parentNode === tile && sweep?.playState === 'running') return;
      clearSweep();
      const style = getComputedStyle(tile);
      const {width,height} = tile.getBoundingClientRect();
      const edge = parseFloat(style.borderTopWidth) / 2;
      const [tl,tr,br,bl] = ['TopLeft','TopRight','BottomRight','BottomLeft'].map(corner =>
        Math.max(0,parseFloat(style['border' + corner + 'Radius']) - edge));
      const right = width - edge, bottom = height - edge;
      const arc = r => 'a' + r + ' ' + r + ' 0 0 1 ';
      line.setAttribute('d', [
        'M', edge+tl, edge, 'H', right-tr, arc(tr), tr, tr,
        'V', bottom-br, arc(br), -br, br, 'H', edge+bl, arc(bl), -bl, -bl,
        'V', edge+tl, arc(tl), tl, -tl, 'Z'
      ].join(' '));
      light.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
      tile.append(light);
      sweep = line.animate([{strokeDashoffset:'0',opacity:0},{offset:.12,opacity:1},
        {offset:.86,opacity:1},{strokeDashoffset:'-100',opacity:0}],{duration:420,easing:'linear'});
      sweep.onfinish = clearSweep;
    }
    panel?.addEventListener('focusin',traceTile);
    panel?.addEventListener('click',traceTile);
    nativeMenu.addEventListener('toggle', () => { if (!nativeMenu.open) clearSweep(); });
    reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) clearSweep(); });

    let queued = false;
    let routeVisible = false;
    const update = () => {
      queued = false;
      root.classList.toggle('bambu-menu-docked', header.getBoundingClientRect().bottom <= -6);
      // On the connected-route diagrams the back-to-top button obscured the
      // final legend label; leave this space clear while the route is visible.
      position.hidden = scrollY < 260 || nativeMenu.open || routeVisible;
    };
    const requestUpdate = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    nativeMenu.addEventListener('toggle', requestUpdate);
    addEventListener('scroll', requestUpdate, { passive:true });
    addEventListener('resize', requestUpdate, { passive:true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(requestUpdate, {threshold:0}).observe(header);
    }
    requestUpdate();
    const route=document.querySelector('.occupier-route,.approach-process');
    if(route && 'IntersectionObserver' in window){
      new IntersectionObserver(entries=>{
        routeVisible=entries.some(entry=>entry.isIntersecting);
        requestUpdate();
      },{threshold:0.03}).observe(route);
    }
  }

  // Dock the same arrow into the footer rather than cover legal links.
  // It stays a single accessible control and retains its back-to-top action.
  const footer = document.querySelector('footer.site-footer');
  const footerBottom = footer?.querySelector('.footer-bottom');
  if (footer && footerBottom && 'IntersectionObserver' in window) {
    // Reserve a consistent space so the page never jumps as the arrow docks.
    const slot = document.createElement('span');
    slot.className = 'bambu-footer-arrow-slot';
    slot.setAttribute('aria-hidden','true');
    footerBottom.appendChild(slot);
    let docked = false;
    const observer = new IntersectionObserver(entries => {
      const visible = entries[0]?.isIntersecting;
      if (visible === docked) return;
      docked = visible;
      if (visible) {
        slot.remove();
        footerBottom.appendChild(position);
        position.classList.add('is-in-footer');
      } else {
        document.body.appendChild(position);
        position.classList.remove('is-in-footer');
        footerBottom.appendChild(slot);
      }
    }, {threshold:0.01});
    observer.observe(footer);
  }
})();

/* One independent icon treatment, loaded by the shared utility script. */
(()=>{const style=document.createElement('style');style.textContent=`
html body > header .mobile-nav > summary > svg.bambu-utility-icon,html body .page-position > svg.bambu-utility-icon{display:block!important;visibility:visible!important;opacity:1!important;width:26px!important;height:26px!important;position:relative!important;inset:auto!important;transform:none!important;z-index:5!important;stroke:#B89B68!important;fill:none!important}
html body > header .mobile-nav > summary > svg.bambu-utility-icon path,html body .page-position > svg.bambu-utility-icon path{display:block!important;visibility:visible!important;opacity:1!important;stroke:#B89B68!important;fill:none!important;stroke-width:2!important}
html.bambu-menu-docked body > header .mobile-nav > summary,html body a.page-position:not([hidden]),html body footer.site-footer .footer-bottom a.page-position.is-in-footer:not([hidden]){display:grid!important;place-items:center!important;box-sizing:border-box!important;border:1px solid #B89B68!important;border-radius:27%!important;background:#202123!important;box-shadow:none!important;outline:none!important;padding:0!important}
html body a.page-position::before,html body a.page-position::after,html body > header .mobile-nav > summary::before,html body > header .mobile-nav > summary::after{content:none!important;display:none!important}
html body a.page-position:focus-visible,html body > header .mobile-nav > summary:focus-visible{outline:2px solid #00B9EB!important;outline-offset:3px!important}

html body > header .masthead details.mobile-nav > summary:focus-visible{outline:2px solid #00B9EB!important;outline-offset:3px!important}
html body > header .masthead .mobile-nav-kicker{display:none!important}

/* Put the first link directly below the header; leave room for the floating X. */
html.bambu-navigation-ready:not(.bambu-menu-docked) body > header .masthead details.mobile-nav[open] > nav{
  padding-top:6px!important;
}
html.bambu-navigation-ready.bambu-menu-docked body > header .masthead details.mobile-nav[open] > nav{
  padding-top:calc(66px + env(safe-area-inset-top,0px))!important;
}

/* Square hit area while letting the existing header graphic show through. */
html.bambu-navigation-ready:not(.bambu-menu-docked) body > header .masthead details.mobile-nav:is([open],:not([open])) > summary,
html.bambu-navigation-ready:not(.bambu-menu-docked) body > header .masthead details.mobile-nav:is([open],:not([open])) > summary:is(:hover,:active,:focus-visible){
  display:grid!important;place-items:center!important;box-sizing:border-box!important;
  flex:0 0 48px!important;width:48px!important;height:48px!important;min-width:48px!important;min-height:48px!important;
  max-width:48px!important;max-height:48px!important;padding:0!important;
  border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;
}
/* Same charcoal base as the footer, without the warmer header gradient. */
html body > header,html body > header::before{background-color:#242223!important;background-image:none!important}
html body > header .masthead details.mobile-nav > summary svg.bambu-menu-glyph{width:30px!important;height:30px!important;overflow:visible!important;pointer-events:none!important}
html body > header .masthead details.mobile-nav > summary svg.bambu-menu-glyph path{
  stroke:#00B9EB!important;stroke-width:var(--bambu-menu-stroke,4px)!important;vector-effect:non-scaling-stroke;transform-origin:16px 16px;
  transition:transform .23s cubic-bezier(.2,.7,.25,1),opacity .15s ease;
}
html body > header .masthead details.mobile-nav[open] > summary svg.bambu-menu-glyph path:nth-child(1){transform:rotate(45deg) translateY(7px)}
html body > header .masthead details.mobile-nav[open] > summary svg.bambu-menu-glyph path:nth-child(2){opacity:0!important;transform:scaleX(.3)}
html body > header .masthead details.mobile-nav[open] > summary svg.bambu-menu-glyph path:nth-child(3){transform:rotate(-45deg) translateY(-7px)}
@media(prefers-reduced-motion:reduce){
  html body > header .masthead details.mobile-nav > summary svg.bambu-menu-glyph path{transition:none}
}
html.bambu-navigation-ready:not(.bambu-menu-docked) body > header .masthead details.mobile-nav > summary:focus-visible{outline:2px solid #00B9EB!important;outline-offset:1px!important}
`;document.head.append(style)})();
