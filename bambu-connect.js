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
    nativeMenu.classList.add('bambu-cross-current');
    nativeMenu.querySelectorAll('.mobile-nav-kicker,.mobile-nav-footer').forEach(label => label.remove());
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
    panel?.querySelectorAll(':scope > a, :scope > .mobile-expertise').forEach((entry,i) => {
      const row = entry.matches('a') ? entry : entry.querySelector(':scope > summary');
      if (!row) return;
      row.setAttribute('data-cross-row','');
      row.style.setProperty('min-height',entry.matches('.bambu-mobile-contact')?'56px':'var(--paired-tile-min,clamp(102px,30vw,132px))','important');
      if (!entry.matches('.bambu-mobile-contact')) row.setAttribute('data-paired-index',String(i+1).padStart(2,'0'));
      row.style.setProperty('font-size','clamp(.88rem,3.85vw,1.125rem)','important');
      row.style.setProperty('font-weight','700','important');
      row.style.setProperty('letter-spacing','.015em','important');
      row.style.setProperty('text-transform','uppercase','important');
      entry.setAttribute('data-cross-enter','');
      entry.style.setProperty('--cross-delay', (180 + Math.floor(i / 2) * 65) + 'ms');
      entry.style.setProperty('--cross-side', i % 2 ? '42px' : '-42px');
    });
    // Repeat the existing office addresses, without modifying the footer or enquiry routing.
    if (panel && !panel.querySelector('.paired-menu-offices')) {
      const offices = document.createElement('div');
      offices.className = 'paired-menu-offices';
      offices.setAttribute('aria-label','BAMBU office contact details');
      const source = document.querySelector('footer.site-footer .bambu-office-address');
      const address = source && source.querySelectorAll('strong').length === 2
        ? source.cloneNode(true) : document.createElement('address');
      if (!address.childElementCount) address.innerHTML = '<div><strong>London</strong>Unit 2G Union Court<br>20-22 Union Road<br>London SW4 6JP</div><div><strong>Ashford</strong>Unit 8 Tavis House Business Centre<br>Hall Avenue, Orbital Park<br>Ashford, Kent TN24 0YY</div>';
      address.className = 'paired-menu-addresses';
      const email = document.createElement('p');
      email.className = 'paired-menu-email';
      email.innerHTML = '<strong>hello@bambuinteriors.co.uk</strong>';
      offices.append(address,email);
      panel.append(offices);
    }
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
      if (event.type === 'pointerover' && (event.pointerType !== 'mouse' || tile.contains(event.relatedTarget))) return;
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
        {offset:.86,opacity:1},{strokeDashoffset:'-100',opacity:0}],{duration:340,easing:'linear'});
      sweep.onfinish = clearSweep;
    }
    panel?.addEventListener('focusin',traceTile);
    panel?.addEventListener('pointerdown',traceTile,{passive:true});
    panel?.addEventListener('click',traceTile);
    panel?.addEventListener('pointerover',traceTile,{passive:true});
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
/* Match the cool charcoal of the How can we help you panel. */
html body > header,html body > header::before{background-color:#222729!important;background-image:none!important}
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
@media(max-width:950px){
  html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav{
    background:#222729!important;gap:8px!important;justify-content:flex-start!important;
    padding-inline:clamp(14px,4.62vw,34px)!important;overflow-x:hidden!important;
    padding-bottom:max(20px,env(safe-area-inset-bottom))!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav > :is(.mobile-expertise,a){
    flex:0 0 auto!important;box-sizing:border-box!important;margin:0!important;min-height:0!important;
    border:0!important;border-radius:11px!important;padding:0!important;box-shadow:none!important;
    background:transparent!important;transform:none;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav :is(a[data-cross-row],.mobile-expertise > summary[data-cross-row]){
    display:flex!important;position:relative!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;
    width:100%!important;box-sizing:border-box!important;padding:10px 14px!important;
    border:1px solid #455a60!important;border-radius:11px!important;min-height:51px!important;height:auto!important;
    background:#273236!important;background-image:none!important;color:#f7f4ed!important;
    text-decoration:none!important;text-transform:none!important;text-shadow:none!important;box-shadow:none!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav :is(a[data-cross-row],.mobile-expertise > summary[data-cross-row])::before,
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav :is(a[data-cross-row],.mobile-expertise > summary[data-cross-row])::after{
    content:none!important;display:none!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav a.bambu-mobile-contact[data-cross-row]{
    background:#24373c!important;border-color:#497684!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav :is(a[data-cross-row],summary[data-cross-row]) > span{
    display:inline-grid!important;place-items:center!important;color:#00b9eb!important;
    width:18px!important;min-width:18px!important;margin:0 0 0 auto!important;font-size:19px!important;
    font-weight:580!important;line-height:1!important;transform:none!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav .mobile-expertise > div{
    margin:5px 0 2px!important;padding:4px 12px!important;border:1px solid #455a60!important;border-radius:10px!important;background:#242e31!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav .mobile-expertise > div a{
    min-height:44px!important;padding:10px 4px!important;color:#f7f4ed!important;border-bottom:1px solid #455a60!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav .mobile-expertise > div a:last-child{border-bottom:none!important}
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav .preview-nav-outline{display:none!important}
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav .menu-tile-light{
    display:block!important;position:absolute!important;pointer-events:none!important;z-index:3;
    inset:-1px!important;width:calc(100% + 2px)!important;height:calc(100% + 2px)!important;max-width:none!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav .menu-tile-light path{
    fill:none;stroke:#00b9eb;stroke-width:1.65;stroke-linecap:round;stroke-dasharray:18 82;opacity:0;vector-effect:non-scaling-stroke;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav [data-cross-row]:focus-visible{
    outline:2px solid #00b9eb!important;outline-offset:2px!important;
  }
  html.bambu-navigation-ready body > header .masthead .bambu-cross-current > summary .bambu-menu-glyph path{stroke-linecap:round!important}
  @media(prefers-reduced-motion:no-preference){
    html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > summary .bambu-menu-glyph{
      animation:bambu-cross-close .20s cubic-bezier(.2,.72,.28,1) both;
    }
    html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav > [data-cross-enter]{
      animation:bambu-cross-row .24s cubic-bezier(.18,.75,.25,1) both;animation-delay:var(--cross-delay,185ms);
    }
    html.bambu-navigation-ready body > header .masthead .bambu-cross-current[open] > nav > [data-cross-enter]:focus-within{animation:none}
    @keyframes bambu-cross-close{from{translate:8px 0}to{translate:-4px 0}}
    @keyframes bambu-cross-row{from{translate:var(--cross-side,-25px) 0;opacity:.2}to{translate:0 0;opacity:1}}
  }
}

/* Restore a fixed branded masthead inside the docked overlay. The native
   details/summary remains the single menu control; no cloned interactive links.
   A dedicated top band reserves space and stays visible while the menu scrolls. */
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav{
  --bambu-open-band:calc(76px + env(safe-area-inset-top,0px));
  background:#191D1F!important;
  padding-top:calc(var(--bambu-open-band) + 12px)!important;
  scroll-padding-top:calc(var(--bambu-open-band) + 12px)!important;
  isolation:isolate;
}
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav::before{
  content:""!important;display:block!important;visibility:visible!important;opacity:1!important;
  position:fixed!important;inset:0 0 auto 0!important;box-sizing:border-box!important;
  width:100%!important;max-width:none!important;height:var(--bambu-open-band)!important;
  min-height:var(--bambu-open-band)!important;margin:0!important;padding:0!important;
  background:#191D1F url("/assets/brand/bambu-a1-primary.svg") no-repeat!important;
  background-size:clamp(135px,39vw,180px) auto!important;
  background-position:left max(16px,env(safe-area-inset-left,0px)) bottom 14px!important;
  border-bottom:1px solid #ffffff24!important;pointer-events:none!important;z-index:15!important;
}
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary,
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary:is(:hover,:active,:focus-visible){
  background:transparent!important;border:0!important;border-radius:4px!important;
  width:52px!important;height:52px!important;min-height:52px!important;max-height:52px!important;
  box-shadow:none!important;z-index:120!important;
}
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary svg.bambu-menu-glyph{width:27px!important;height:27px!important}
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > [data-cross-enter]{min-width:0!important}
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary,
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary:is(:hover,:active,:focus-visible){border:0!important;box-shadow:none!important;background:transparent!important;}
}

/* Keep the docked native menu above page-specific stacking contexts. */
html.bambu-menu-docked.bambu-navigation-ready body > header{position:relative!important;z-index:1300!important;isolation:isolate}
html.bambu-menu-docked.bambu-navigation-ready body > header > .masthead{z-index:1301!important}
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current{z-index:1302!important}
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav{z-index:1303!important}
html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary{z-index:1304!important}

/* Paired Split — menu review Rev 02. Preserve native disclosure and links. */
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:max-content!important;align-content:start!important;align-items:stretch!important;gap:12px!important;background:#222729!important;padding-top:clamp(14px,5vw,24px)!important}
 html.bambu-navigation-ready.bambu-menu-docked body > header .masthead details.bambu-cross-current[open] > nav{padding-top:calc(var(--bambu-open-band) + 20px)!important;background:#222729!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > .mobile-expertise[open],html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > a.bambu-mobile-contact{grid-column:1/-1!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > [data-cross-enter]{min-width:0!important;max-width:none!important;width:100%!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav :is(a[data-cross-row][data-paired-index],.mobile-expertise > summary[data-cross-row][data-paired-index]){display:flex!important;align-items:flex-end!important;justify-content:flex-start!important;padding:42px 12px 15px!important;line-height:1.25!important;white-space:normal!important;border-radius:12px!important;font-size:clamp(.93rem,3.9vw,1.12rem)!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav :is(a[data-cross-row][data-paired-index],.mobile-expertise > summary[data-cross-row][data-paired-index])::before{content:attr(data-paired-index)!important;display:block!important;position:absolute!important;left:12px!important;top:12px!important;color:#D1B481!important;font-size:10px!important;font-weight:650!important;line-height:1!important;width:auto!important;height:auto!important;background:none!important;transform:none!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav :is(a[data-cross-row][data-paired-index],.mobile-expertise > summary[data-cross-row][data-paired-index]) > span{position:absolute!important;top:10px!important;right:12px!important;margin:0!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > a.bambu-mobile-contact{margin-top:clamp(8px,4vw,20px)!important;background:#123b45!important;border-color:#497684!important;border-radius:12px!important;min-height:56px!important;padding:12px 14px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current > summary svg.bambu-menu-glyph path{stroke-linecap:round!important}
 html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary:is([aria-expanded],:hover,:active,:focus-visible){z-index:1400!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > a.bambu-mobile-contact[data-cross-row]{background:#123b45!important;border-color:#497684!important}
 @media(prefers-reduced-motion:no-preference){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current > summary svg.bambu-menu-glyph path{transition:transform .15s cubic-bezier(.2,.7,.25,1),opacity .1s ease!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary svg.bambu-menu-glyph{animation:paired-close .15s ease-out both!important;translate:none!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > [data-cross-enter]{animation:paired-enter .25s cubic-bezier(.18,.75,.25,1) both!important;animation-delay:var(--cross-delay,180ms)!important;translate:none!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > a.bambu-mobile-contact{--cross-side:0px!important;--cross-delay:375ms!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > [data-cross-enter]:focus-within{animation:none!important}
 @keyframes paired-close{from{opacity:.65;scale:.84}to{opacity:1;scale:1}}
 @keyframes paired-enter{from{transform:translateX(var(--cross-side,0px));opacity:0}to{transform:translateX(0);opacity:1}}
 }
 @media(prefers-reduced-motion:reduce){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary svg.bambu-menu-glyph,html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > [data-cross-enter]{animation:none!important;transform:none!important;opacity:1!important}
 }
}
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) > [data-cross-enter] > summary[data-paired-index],
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) > a[data-paired-index]{--paired-tile-min:76px;padding:30px 12px 12px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) > .mobile-expertise[open] > summary[data-paired-index]{--paired-tile-min:60px;padding:14px 36px!important;align-items:center!important;border-color:#65838B!important;background:#29373A!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > .mobile-expertise[open] > summary[data-paired-index]::before{top:50%!important;transform:translateY(-50%)!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > .mobile-expertise[open] > summary[data-paired-index] > span{top:50%!important;transform:translateY(-50%)!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise:nth-child(odd)[open]) > a[data-paired-index="06"],
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > [data-cross-enter]:has(+ .mobile-expertise:nth-child(even)[open]){grid-column:1/-1!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > .mobile-expertise[open] > div{width:100%!important;box-sizing:border-box!important;margin:8px 0 0!important;padding:4px 16px!important;border-radius:10px!important;background:#191D1F!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > .mobile-expertise[open] > div a{font-size:.95rem!important;min-height:44px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]){gap:8px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) > a.bambu-mobile-contact{margin-top:4px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) > .mobile-expertise[open] > summary[data-paired-index] > span{top:50%!important;bottom:auto!important;transform:translateY(-50%)!important;margin:0!important}
}

/* Align the actual X stroke, preserving a generous native hit area. */
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary{translate:var(--paired-close-shift,0px) 0!important}
 html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav::before{background-position:left max(clamp(14px,4.62vw,34px),env(safe-area-inset-left,0px)) bottom 14px!important}
}

/* Paired Split Rev 04 — align the grid, establish the uppercase navigation
   hierarchy, and use the space below Contact for existing office details. */
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav{--paired-section-gap:clamp(24px,7.2vw,32px);--paired-row-gap:12px;gap:var(--paired-row-gap)!important;padding-top:var(--paired-section-gap)!important}
 html.bambu-navigation-ready:not(.bambu-menu-docked) body > header .masthead details.bambu-cross-current[open] > nav{padding-top:var(--paired-section-gap)!important}
 html.bambu-navigation-ready.bambu-menu-docked body > header .masthead details.bambu-cross-current[open] > nav{padding-top:calc(var(--bambu-open-band) + var(--paired-section-gap))!important;scroll-padding-top:calc(var(--bambu-open-band) + 8px)!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]){--paired-row-gap:8px;--paired-section-gap:16px;gap:var(--paired-row-gap)!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > a.bambu-mobile-contact,
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) > a.bambu-mobile-contact{margin-top:calc(var(--paired-section-gap) - var(--paired-row-gap))!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav :is(a[data-cross-row][data-paired-index],.mobile-expertise > summary[data-cross-row][data-paired-index])::before{font-size:clamp(14px,4.1vw,18px)!important;line-height:1.1!important;font-weight:700!important;letter-spacing:.015em!important;color:#D1B481!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav :is(a[data-cross-row],summary[data-cross-row]){text-transform:uppercase!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > summary svg.bambu-menu-glyph{translate:var(--paired-glyph-shift,0px) 0!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav > .paired-menu-offices{grid-column:1/-1!important;display:block!important;box-sizing:border-box!important;min-width:0!important;width:100%!important;padding:18px 0 0!important;margin:calc(var(--paired-section-gap) - var(--paired-row-gap)) 0 0!important;border:0!important;border-top:1px solid #b89b6840!important;background:transparent!important;color:#f7f4ed!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-addresses{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;margin:0!important;padding:0!important;color:#f7f4ed!important;font-style:normal!important;font-size:clamp(.75rem,3.35vw,.875rem)!important;line-height:1.55!important;text-align:left!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-addresses > div{min-width:0!important;margin:0!important;padding:0!important;white-space:normal!important;overflow-wrap:break-word!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-addresses strong{display:block!important;color:#D1B481!important;font-size:clamp(.88rem,3.8vw,1rem)!important;font-weight:700!important;letter-spacing:.015em!important;line-height:1.3!important;margin:0 0 7px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-email{display:block!important;margin:18px 0 0!important;padding:0!important;color:#f7f4ed!important;font-size:clamp(.79rem,3.5vw,.94rem)!important;font-weight:600!important;line-height:1.4!important;overflow-wrap:anywhere!important;text-align:left!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) .paired-menu-addresses strong{margin-bottom:5px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] > nav:has(> .mobile-expertise[open]) > .paired-menu-offices{padding-top:14px!important}
}
@media(min-width:951px){.paired-menu-offices{display:none!important}}


/* Rev05: stable control centre, precise expanded labels and submenu feedback. */
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open])){border:0!important;box-shadow:none!important;background-image:none!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))::before,html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))::after,html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary::before,html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary::after{content:none!important;display:none!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary{translate:var(--paired-close-shift,0px) 0!important;box-shadow:none!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary svg.bambu-menu-glyph,html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary svg.bambu-menu-glyph{width:30px!important;height:30px!important;translate:var(--paired-glyph-shift,0px) 0!important;animation:none!important;scale:1!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary svg.bambu-menu-glyph path{stroke-linecap:round!important}
 html.bambu-navigation-ready:not(.bambu-menu-docked) body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary{border:0!important;width:48px!important;height:48px!important;min-width:48px!important;max-width:48px!important;min-height:48px!important;max-height:48px!important}
 html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary{width:52px!important;height:52px!important;min-width:52px!important;max-width:52px!important;min-height:52px!important;max-height:52px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav,html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav{width:100%!important;max-width:100%!important;scrollbar-width:none!important;scrollbar-gutter:auto!important;overflow-y:auto!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav::-webkit-scrollbar{display:none!important;width:0!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:has(> .mobile-expertise[open]) > .mobile-expertise[open] > summary[data-paired-index]{padding:14px 50px 14px 58px!important;align-items:center!important;justify-content:flex-start!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:has(> .mobile-expertise[open]) > .mobile-expertise[open] > summary[data-paired-index]::before{left:14px!important;top:50%!important;bottom:auto!important;transform:translateY(-50%)!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:has(> .mobile-expertise[open]) > .mobile-expertise[open] > summary[data-paired-index] > span{position:absolute!important;right:15px!important;top:0!important;bottom:0!important;height:20px!important;line-height:20px!important;align-self:center!important;transform:none!important;translate:none!important;margin:auto 0!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav > .mobile-expertise[open] > div a{position:relative!important;text-decoration:none!important;isolation:isolate;padding-inline:6px!important;transition:background-color .18s ease,color .18s ease!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav > .mobile-expertise[open] > div a::after{content:""!important;display:block!important;position:absolute!important;left:4px!important;right:4px!important;bottom:0!important;top:auto!important;height:2px!important;width:auto!important;pointer-events:none!important;background:#00B9EB!important;opacity:1!important;transform:scaleX(0)!important;transform-origin:left center!important;transition:transform .22s ease!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav > .mobile-expertise[open] > div a:is(:hover,:focus,:active,[aria-current="page"],.is-current){color:#70DDFA!important;background:#25353A!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav > .mobile-expertise[open] > div a:is(:hover,:focus,:active,[aria-current="page"],.is-current)::after{transform:scaleX(1)!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav > .mobile-expertise[open] > div a:focus-visible{outline:2px solid #00B9EB!important;outline-offset:2px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-email{font-weight:500!important;line-height:1.5!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-email span,html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-email strong{display:block!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-email strong{color:#D1B481!important;font-weight:700!important;margin-top:3px!important}
}
@media(prefers-reduced-motion:reduce){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav > .mobile-expertise[open] > div a,html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav > .mobile-expertise[open] > div a::after{transition:none!important}
}

/* Rev06: a safe inset for the whole floating control takes priority over
   alignment of the painted X with the tile edge. Both glyphs share one
   stationary, centred touch target. Preserve native masthead position. */
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary,
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary svg.bambu-menu-glyph,
 html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary,
 html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open]))>summary svg.bambu-menu-glyph{
   translate:none!important;
 }
 html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current:is([open],:not([open])){
   right:max(clamp(20px,4.62vw,34px),calc(env(safe-area-inset-right,0px) + 16px))!important;
   width:52px!important;
 }
}

/* Rev07: compact by available viewport height, not by reducing legibility.
   Keep the expanded accordion freely scrollable, including at text zoom. */
@media(max-width:950px){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-addresses strong{text-transform:uppercase!important;letter-spacing:.065em!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-email{margin:12px 0 0!important;line-height:1.45!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-email strong{margin:0!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-offices a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important;font:inherit!important;border:0!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open] .paired-menu-offices a[href^="mailto:"]{color:#D1B481!important;text-decoration:none!important;font:inherit!important}
}
@media(max-width:600px) and (orientation:portrait){
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:not(:has(> .mobile-expertise[open])){
   --paired-fit-header:var(--bambu-header-height,76px);
   --paired-fit-tile:clamp(78px,calc((100dvh - var(--paired-fit-header) - 310px)/3),112px);
   --paired-section-gap:clamp(14px,2.5dvh,20px);
   --paired-row-gap:10px;
   gap:var(--paired-row-gap)!important;
   padding-bottom:max(14px,env(safe-area-inset-bottom))!important;
 }
 html.bambu-menu-docked.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:not(:has(> .mobile-expertise[open])){--paired-fit-header:var(--bambu-open-band,76px)}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:not(:has(> .mobile-expertise[open])) :is(a[data-cross-row][data-paired-index],.mobile-expertise > summary[data-cross-row][data-paired-index]){
   --paired-tile-min:var(--paired-fit-tile);padding:34px 12px 12px!important;
 }
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:not(:has(> .mobile-expertise[open])) > .paired-menu-offices{padding-top:13px!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:not(:has(> .mobile-expertise[open])) .paired-menu-addresses{line-height:1.45!important}
 html.bambu-navigation-ready body > header .masthead details.bambu-cross-current[open]>nav:not(:has(> .mobile-expertise[open])) .paired-menu-addresses strong{margin-bottom:5px!important}
}
`;document.head.append(style)})();
