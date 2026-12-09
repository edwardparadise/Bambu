'use strict';

// Responsive styles and sliders are linked in the HTML head to avoid late reflow.

// BAMBU navigation v3: identical information architecture across every page.
// Built before event handlers attach, so all groups work on touch and keyboard.
(() => {
  const desktop=document.querySelector('header .desktop-nav');
  const mobile=document.querySelector('header .mobile-nav > nav');
  if(!desktop || !mobile) return;
  // Seven direct destinations. The pages themselves explain their related services.
  document.documentElement.classList.add('bambu-simple-menu','bambu-natural-editorial','bambu-review-four');
  const groups=[
    {id:'about',name:'About us',href:'/about',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'team',name:'Meet the Team',href:'/team',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'experience',name:'Our experience',href:'/case-studies',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'services',name:'Our services',href:'/services',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'cult',name:'Cult Furniture',href:'/furniture-partnership',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'approach',name:'How we work',href:'/approach',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'clients',name:'Who we work with',href:'/who-we-work-with',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'journal',name:'Journal',href:'/journal',desktopClass:'bambu-nav-cases bambu-nav-journal',mobileClass:'bambu-mobile-cases bambu-mobile-journal'},
    {id:'contact',name:'Get in touch',href:'/contact',desktopClass:'nav-contact',mobileClass:'bambu-mobile-contact'}
  ];
  // Editorial text navigation: no decorative image tiles or faux-thumbnail boxes.
  const link=(entry)=>'<a class="bambu-nav-link" href="'+entry[1]+'"><span class="bambu-nav-link__copy"><strong>'+entry[0]+'</strong><small>'+entry[2]+'</small></span><span class="bambu-nav-link__arrow" aria-hidden="true">↗</span></a>';
  const directLink = (item, className) =>
    '<a data-bambu-primary-nav="'+item.id+'" class="'+className+'" href="'+item.href+'">'+item.name+' <span aria-hidden="true">↗</span></a>';
  desktop.innerHTML=groups.map(group=>group.href ? directLink(group, group.desktopClass) :
    '<div class="nav-dropdown bambu-nav-group" data-nav-group="'+group.id+'">'+
    '<button class="nav-group-toggle" type="button" aria-expanded="false" aria-controls="bambu-menu-'+group.id+'">'+
    group.name+' <span aria-hidden="true">⌄</span></button>'+
    '<div class="nav-submenu bambu-nav-panel" id="bambu-menu-'+group.id+'" aria-label="'+group.name+'">'+
    '<div class="bambu-nav-panel__intro"><p class="kicker">BAMBU / '+group.name+'</p><strong>'+group.intro+'</strong></div>'+
    '<div class="bambu-nav-panel__links">'+group.links.map(link).join('')+'</div>'+
    (group.id==='services'?'<a class="bambu-nav-view-all" href="services">Explore all capabilities <span aria-hidden="true">↗</span></a>':'')+
    '</div></div>').join('');
  mobile.innerHTML='<span class="mobile-nav-kicker">BAMBU / EXPLORE</span>'+
    groups.map(group=>group.href ? directLink(group, group.mobileClass) :
    '<details class="mobile-expertise" data-nav-group="'+group.id+'">'+
    '<summary>'+group.name+' <span aria-hidden="true">+</span></summary><div>'+
    (group.id==='services'?'<a href="services">Explore all services</a>':'')+
    group.links.map(entry=>'<a href="'+entry[1]+'">'+entry[0]+'</a>').join('')+
    '</div></details>').join('')+
    '<span class="mobile-nav-footer">GOOD SPACES START WITH A CONVERSATION.</span>';

  const dropdowns=[...desktop.querySelectorAll('.bambu-nav-group')];
  const isDesktop=matchMedia('(min-width:951px)');
  let closeTimer=0;
  let pinnedGroup=null;
  const closeAll=(except=null)=>{
    dropdowns.forEach(group=>{
      if(group===except)return;
      group.classList.remove('is-open');
      const button=group.querySelector('.nav-group-toggle');
      const panel=group.querySelector('.bambu-nav-panel');
      button?.setAttribute('aria-expanded','false');
      if(panel)panel.inert=true;
    });
  };
  const show=group=>{
    if(!isDesktop.matches)return;
    clearTimeout(closeTimer);
    closeAll(group);
    group.classList.add('is-open');
    group.querySelector('.nav-group-toggle')?.setAttribute('aria-expanded','true');
    const panel=group.querySelector('.bambu-nav-panel');
    if(panel)panel.inert=false;
  };
  closeAll();
  dropdowns.forEach(group=>{
    const toggle=group.querySelector('.nav-group-toggle');
    const panel=group.querySelector('.bambu-nav-panel');
    const links=[...panel.querySelectorAll('a')];
    toggle.addEventListener('click',()=>{
      if(pinnedGroup===group){pinnedGroup=null;closeAll();}
      else{pinnedGroup=group;show(group);}
    });
    group.addEventListener('pointerover',event=>{
      if(event.pointerType==='mouse' && pinnedGroup!==group){pinnedGroup=null;show(group);}
    });
    group.addEventListener('pointerleave',()=>{
      if(pinnedGroup!==group)closeTimer=setTimeout(()=>{
        if(!group.contains(document.activeElement))closeAll();
      },220);
    });
    group.addEventListener('focusout',event=>{
      if(!group.contains(event.relatedTarget) && pinnedGroup!==group)closeTimer=setTimeout(()=>closeAll(),160);
    });
    group.addEventListener('keydown',event=>{
      if(event.key==='Escape'){
        pinnedGroup=null;closeAll();toggle.focus();event.stopPropagation();return;
      }
      if(event.key==='ArrowDown'&&!panel.contains(event.target)){
        event.preventDefault();show(group);links[0]?.focus();return;
      }
      if(panel.contains(event.target)&&['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
        event.preventDefault();
        const i=links.indexOf(document.activeElement);
        const next=event.key==='Home'?0:event.key==='End'?links.length-1:
          (i+(event.key==='ArrowDown'?1:-1)+links.length)%links.length;
        links[next]?.focus();
      }
    });
    links.forEach(link=>link.addEventListener('click',()=>{pinnedGroup=null;closeAll();}));
  });
  document.addEventListener('pointerdown',event=>{
    if(!desktop.contains(event.target)){pinnedGroup=null;closeAll();}
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){pinnedGroup=null;closeAll();}
  });
  isDesktop.addEventListener('change',()=>{pinnedGroup=null;closeAll();});

  document.documentElement.classList.add('bambu-navigation-ready');
})();


// Close the mobile menu after selecting a destination or tapping outside it.
const mobileNav = document.querySelector('.mobile-nav');
if (mobileNav) {
  const summary = mobileNav.querySelector('summary');
  const syncMenuLabel = () => {
    if (!summary) return;
    summary.setAttribute('aria-label', mobileNav.open ? 'Close menu' : 'Open menu');
    summary.setAttribute('aria-expanded', String(mobileNav.open));
  };
  // Do not draw the keyboard focus ring around Home after an ordinary touch.
  // Only move focus into the menu when it was opened with a keyboard.
  let openedWithKeyboard = false;
  summary?.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') openedWithKeyboard = true;
  });
  summary?.addEventListener('pointerdown', () => { openedWithKeyboard = false; });
  mobileNav.addEventListener('toggle', () => {
    syncMenuLabel();
    if (mobileNav.open && openedWithKeyboard) {
      mobileNav.querySelector('nav :is(summary, a)')?.focus({ preventScroll: true });
    }
    openedWithKeyboard = false;
  });
  mobileNav.addEventListener('keydown', event => {
    if (!mobileNav.open || event.key !== 'Tab') return;
    const focusable = [...mobileNav.querySelectorAll('summary, a[href], button:not([disabled])')]
      .filter(element => element.getClientRects().length);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });
  // Do not close the mobile details menu before cross-page navigation.
  // Closing it while Safari is still displaying the old page causes a jump
  // towards the summary control before the next document appears.
  mobileNav.querySelectorAll('nav a[href]').forEach(link => link.addEventListener('click', () => {
    const next = new URL(link.href, location.href);
    const current = new URL(location.href);
    if (next.pathname === current.pathname && next.search === current.search && next.hash) mobileNav.open = false;
  }));
  addEventListener('pagehide', () => { mobileNav.open = false; });
  document.addEventListener('pointerdown', event => { if (mobileNav.open && !mobileNav.contains(event.target)) mobileNav.open = false; });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && mobileNav.open) { mobileNav.open = false; summary?.focus(); } });
  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 951px)').matches && mobileNav.open) mobileNav.open = false;
  }, { passive: true });
  syncMenuLabel();
}

// Compose a project enquiry locally. No backend, tracking or form submission.
const enquiry = document.getElementById('project-enquiry');
if (enquiry) {
  // Audience CTAs may preselect a project category, but never transmit form data.
  const projectType = new URLSearchParams(location.search).get('type');
  try{const notes=sessionStorage.getItem('bambu-planning-enquiry');if(notes){const brief=enquiry.querySelector('textarea[name="brief"]');if(brief&&!brief.value)brief.value=notes;sessionStorage.removeItem('bambu-planning-enquiry');}}catch(_){}
  const typeSelect = enquiry.querySelector('select[name="type"]');
  if (projectType && typeSelect && Array.from(typeSelect.options).some(option => option.value === projectType)) {
    typeSelect.value = projectType;
    if(projectType)typeSelect.closest('details')?.setAttribute('open','');
  }
  const choices=[...enquiry.querySelectorAll('[data-project-choice]')];
  const syncChoices=()=>choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.projectChoice===typeSelect?.value)));
  choices.forEach(b=>b.addEventListener('click',()=>{if(typeSelect){typeSelect.value=typeSelect.value===b.dataset.projectChoice?'':b.dataset.projectChoice;syncChoices();}}));
  typeSelect?.addEventListener('change',syncChoices);syncChoices();
  const enquiryDetails = () => {
    const values = new FormData(enquiry);
    const get = key => String(values.get(key) || '').trim();
    const subject = 'BAMBU project enquiry' + (get('location') ? ': ' + get('location') : '');
    const body = [
      'Hello BAMBU,', '', 'I would like to discuss a project.', '',
      'Name: ' + get('name'), 'Email: ' + get('email'),
      'Project type: ' + (get('type') || 'To be discussed'),
      'Location: ' + (get('location') || 'To be confirmed'),
      'Approximate floor area: ' + (get('area') || 'To be confirmed'),
      'Target programme: ' + (get('programme') || 'To be discussed'),
      'Indicative budget: ' + (get('budget') || 'Not yet established'),
      'Project stage: ' + (get('stage') || 'To be discussed'), '',
      'Project brief:', get('brief') || 'To be discussed', '', 'Kind regards,', get('name')
    ].join('\n');
    return { subject, body };
  };
  const recipient = document.querySelector('[data-direct-enquiry]')?.getAttribute('href');
  const help = document.getElementById('enquiry-help');
  const fallback = document.getElementById('enquiry-copy-fallback');
  const copyText = document.getElementById('enquiry-copy-text');

  enquiry.addEventListener('submit', event => {
    event.preventDefault();
    if (!enquiry.reportValidity()) return;
    const { subject, body } = enquiryDetails();
    if (!recipient) { help.textContent = 'Online enquiries are temporarily paused. You can copy the details below.'; return; }
    const draft = document.createElement('a');
    draft.href = recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    help.textContent = 'If a draft does not open, choose Copy enquiry and paste it into webmail.';
    enquiry.append(draft);
    draft.click();
    draft.remove();
  });

  document.getElementById('copy-enquiry').addEventListener('click', async () => {
    if (!enquiry.reportValidity()) return;
    const { subject, body } = enquiryDetails();
    const message = (recipient ? 'To: ' + recipient.slice('mailto:'.length) + '\n' : '') + 'Subject: ' + subject + '\n\n' + body;
    try {
      await navigator.clipboard.writeText(message);
      fallback.hidden = true;
      help.textContent = recipient ? 'Enquiry copied, including the recipient, subject and message.' : 'Enquiry details copied. Nothing has been sent.';
    } catch {
      copyText.value = message;
      fallback.hidden = false;
      help.textContent = 'Automatic copying is unavailable. Copy the selected enquiry text below.';
      copyText.focus();
      copyText.select();
    }
  });
  enquiry.hidden = false;
}

// Retain useful legacy footer links without reintroducing a second Experience menu.
(() => {
  // The unpublished Materials Lab is not a public navigation destination.
  document.querySelectorAll('.site-footer a[href="materials-lab"]').forEach(link=>link.remove());
  document.querySelectorAll('.site-footer a[href="approach"]').forEach(link=>{
    if(link.textContent.trim()==='Expertise')link.textContent='How we work';
  });
})();

// Keep the copyright year current without relying on a server.
document.querySelectorAll('[data-year]').forEach(node => { node.textContent = String(new Date().getFullYear()); });

// Company registration details shown in the shared footer.
document.querySelectorAll('.site-footer .footer-bottom').forEach(footer => {
  if (footer.querySelector('.bambu-company-registration')) return;
  const copyright = footer.querySelector('[data-year]')?.parentElement;
  const legal = document.createElement('small');
  legal.className = 'bambu-company-registration';
  legal.textContent = 'BAMBU Interiors Limited. Company no. 14007611.';
  legal.style.cssText = 'display:block;margin-top:.4rem;font-size:.8rem;line-height:1.5;overflow-wrap:anywhere';
  if (copyright) copyright.append(legal); else footer.prepend(legal);
});

const pageName = location.pathname.split('/').filter(Boolean).pop() || 'index';
const pageSlug = pageName.replace(/\.html$/, '');
document.querySelectorAll('header nav a[href]').forEach(link => {
  const slug = new URL(link.href).pathname.replace(/^\/|\.html$/g, '') || 'index';
  if (slug === pageSlug) link.setAttribute('aria-current', 'page');
  else if (slug === 'journal' && pageSlug.startsWith('journal-')) { link.setAttribute('aria-current', 'location'); link.classList.add('is-current'); }
});

// Highlight the relevant navigation family, without making the parent a false link.
const routeGroups={
  clients:['who-we-work-with','tenants','landlords','agents','operators','flexible-workspace','office-relocation'],
  services:['services','furniture-partnership','workplace-design','commercial-fit-out','landlord-refurbishment','office-refurbishment','construction-management','furniture-ff-e','av-technology','maintenance-aftercare'],
  approach:['approach','material-innovation','feasibility','licence-to-alter','project-budgeting','project-programme','space-brief','fit-out-guide'],
  about:['about','team']
};
Object.entries(routeGroups).forEach(([group,pages])=>{
  if(!pages.includes(pageSlug))return;
  document.querySelectorAll('[data-nav-group="'+group+'"] > .nav-group-toggle').forEach(button=>button.classList.add('is-current'));
  document.querySelectorAll('.mobile-expertise[data-nav-group="'+group+'"] > summary').forEach(summary=>summary.classList.add('is-current'));
});

// Measure the actual header rather than assuming a fixed phone or tablet height.
const siteHeader = document.querySelector('body > header');
if (siteHeader && mobileNav) {
  const syncHeaderHeight = () => {
    const bottom = Math.max(0, Math.round(siteHeader.getBoundingClientRect().bottom));
    document.documentElement.style.setProperty('--bambu-menu-top', bottom + 'px');
  };
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight, { passive:true });
  mobileNav.addEventListener('toggle', syncHeaderHeight);
}


// A sticky header should never obscure the destination of an in-page link.
const focusHashTarget = () => {
  if (!location.hash) return;
  const id = decodeURIComponent(location.hash.slice(1));
  const target = document.getElementById(id);
  if (target && !target.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) {
    target.setAttribute('tabindex', '-1');
  }
};
window.addEventListener('hashchange', focusHashTarget);
focusHashTarget();

// Native lazy loading is supported in current browsers. Ensure imagery below
// the opening viewport is not fetched eagerly when markup lacks an explicit hint.
document.querySelectorAll('main img:not([loading])').forEach(img => {
  const top = img.getBoundingClientRect().top;
  if (top > window.innerHeight * 1.5) img.loading = 'lazy';
  img.decoding = 'async';
});

// Remove purely decorative mobile page indexes from the DOM and screenreader order.
document.querySelectorAll('.mobile-nav > nav > a > small, .mobile-nav .mobile-expertise > summary > small').forEach(index => index.remove());
document.querySelectorAll('.mobile-nav .mobile-expertise > summary > span').forEach(icon => icon.setAttribute('aria-hidden','true'));

// R2: consistent workspace operator language throughout shared navigation.
document.querySelectorAll('a[href="operators"]').forEach(link=>{const text=link.textContent.trim();if(text==='Flexible workspace'||text==='For operators'||text==='Operators')link.textContent='Workspace operators'});


// BAMBU navigation interaction refinement: clearer destinations and touch feedback.
(() => {
  const menu = document.querySelector('body > header .mobile-nav');
  if (!menu) return;
  const kicker = menu.querySelector('.mobile-nav-kicker');
  const footer = menu.querySelector('.mobile-nav-footer');
  if (kicker) kicker.textContent = 'EXPLORE BAMBU';
  if (footer) footer.textContent = 'GOOD SPACES START WITH A CONVERSATION.';

  const sections = [...menu.querySelectorAll('.mobile-expertise')];
  sections.forEach(group=>{
    const toggle=group.querySelector('summary');
    const glyph=toggle?.querySelector('span');
    const name=toggle?.textContent.trim().replace(/[+−]$/,'').trim()||'section';
    const sync=()=>{
      if(glyph)glyph.textContent=group.open?'−':'+';
      toggle?.setAttribute('aria-expanded',String(group.open));
      toggle?.setAttribute('aria-label',(group.open?'Collapse ':'Expand ')+name);
    };
    toggle.addEventListener('click', () => {
      if (!group.open) sections.forEach(other => { if (other !== group) other.open = false; });
    });
    group.addEventListener('toggle',sync);
    sync();
  });

  menu.addEventListener('toggle', () => {
    if (menu.open) {
      menu.querySelector('nav').scrollTop = 0;
      document.documentElement.classList.remove('bambu-menu-intro-cue');
    } else {
      sections.forEach(section => { section.open = false; });
    }
  });
})();

// BAMBU analytics: explicit optional consent on the Privacy & cookies page.
// No automatic prompt; no Google request before a stored, affirmative choice.
(() => {
  const key = 'bambu-analytics-consent-v1';
  const measurementId = 'G-KR7H49KVEQ';
  const disableKey = 'ga-disable-' + measurementId;
  let loaded = false;
  function preference() {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function remember(value) {
    try { window.localStorage.setItem(key, value); } catch (_) {}
  }
  function clearAnalyticsCookies() {
    const names = document.cookie.split(';').map(s => s.trim().split('=')[0])
      .filter(name => /^_ga(?:_[A-Za-z0-9]+)?$|^_gid$|^_gat(?:_[A-Za-z0-9_-]+)?$/.test(name));
    const host = location.hostname.split('.');
    const domains = ['', ...host.slice(0, -1).map((_, i) => host.slice(i).join('.'))];
    for (const name of names) for (const domain of domains) {
      try { document.cookie = name + '=; Max-Age=0; Path=/' + (domain ? '; Domain=' + domain : '') + (location.protocol === 'https:' ? '; Secure' : ''); } catch (_) {}
    }
  }
  function updateControls() {
    const status = document.querySelector('[data-analytics-status]');
    if (status) status.textContent = preference() === 'accepted'
      ? 'Optional analytics are enabled.' : 'Optional analytics are off.';
  }
  function enableAnalytics() {
    if (preference() !== 'accepted' || loaded || document.querySelector('script[data-bambu-analytics]')) return;
    window[disableKey] = false;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { send_page_view: true });
    const script = document.createElement('script');
    script.async = true;
    script.dataset.bambuAnalytics = 'true';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }
  function disableAnalytics(reload = true) {
    window[disableKey] = true;
    clearAnalyticsCookies();
    const script = document.querySelector('script[data-bambu-analytics]');
    if (script) script.remove();
    // Unload an already-executed library rather than merely removing its tag.
    if (reload && (loaded || script)) window.location.reload();
  }
  function choose(value) {
    if (value !== 'accepted' && value !== 'rejected') return;
    if (value === 'rejected') window[disableKey] = true;
    remember(value);
    updateControls();
    if (value === 'accepted') enableAnalytics();
    else disableAnalytics();
  }
  function addPrivacyLink(container) {
    if (!container || container.querySelector('a[href="privacy"],a[href="/privacy"],a[href="/privacy#cookie-choices"],.bambu-cookie-settings')) return;
    const link = document.createElement('a');
    link.href = '/privacy#cookie-choices';
    link.className = 'bambu-cookie-settings';
    link.textContent = 'Privacy & cookies';
    container.appendChild(link);
  }
  function syncPreference() {
    if (preference() === 'accepted') enableAnalytics();
    else disableAnalytics();
    updateControls();
  }
  function init() {
    addPrivacyLink(document.querySelector('.site-footer .footer-bottom'));
    // Cookie preferences remain in the common footer, not the menu.
    document.querySelectorAll('[data-analytics-choice]').forEach(button => {
      button.addEventListener('click', () => choose(button.dataset.analyticsChoice));
    });
    syncPreference();
  }
  // Fail closed before the optional script is created, including storage errors.
  window[disableKey] = preference() !== 'accepted';
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) syncPreference(); });
  window.addEventListener('pageshow', event => { if (event.persisted) syncPreference(); });
})();


/* Restore the approved photographic invitation, with one compact footer across every route. */
(()=>{
 const footer=document.querySelector('footer.site-footer');if(!footer)return;
 const slug=(location.pathname.split('/').filter(Boolean).pop()||'index').replace(/\.html$/,'');
 const top=footer.querySelector('.footer-top'),bottom=footer.querySelector('.footer-bottom'),brand=top?.querySelector('.footer-brand');
 if(!top||!bottom||!brand)return;
 footer.classList.remove('cinematic-home-footer','bambu-consistent-footer');footer.classList.add('bambu-photo-footer');
 footer.querySelector('.bambu-footer-invite')?.remove();
 const invite=document.createElement('div');invite.className='bambu-photo-invitation';
 const inner=document.createElement('div');inner.className='bambu-photo-invitation-copy';
 const logo=brand.querySelector('img');if(logo){logo.classList.add('bambu-footer-wordmark');inner.append(logo)}
 const h=document.createElement('h2');h.textContent='Let’s talk about your workplace.';inner.append(h);
 const a=document.createElement('a');a.className='bambu-photo-contact';a.href=slug==='contact'?'#project-enquiry':'/contact';a.innerHTML='Get in touch <span aria-hidden="true">—›</span>';inner.append(a);invite.append(inner);footer.prepend(invite);
 brand.querySelector('p')?.remove();
 top.querySelectorAll(':scope>div:not(.footer-brand)').forEach(e=>e.remove());
 const links=document.createElement('nav');links.className='bambu-photo-footer-links';links.setAttribute('aria-label','More from BAMBU');
 links.innerHTML='<a href="/services">Our services</a><a href="/about">About us</a><a href="/team">Meet the Team</a><a href="/furniture-partnership">Cult Furniture</a><a href="/who-we-work-with">Who we work with</a><a href="/journal">Journal</a><a class="bambu-photo-email" href="mailto:hello@bambuinteriors.co.uk">hello@bambuinteriors.co.uk</a>';
 top.append(links);
 const back=bottom.querySelector('a[href="#main"]');if(back){back.className='bambu-photo-back';back.setAttribute('aria-label','Back to top');back.href='#bambu-page-top';back.innerHTML='<svg viewBox="0 0 32 32" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 25V7m-9 9 9-9 9 9"/></svg>';back.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})})}
 const consent=bottom.querySelector('.bambu-cookie-settings');if(consent)consent.textContent='Privacy & cookies';
 document.querySelectorAll('main .relaunch-final,main .about-outro,main .exp-next,main .approach-outro,main .operator-last-word,main .about-end,main .end-cta').forEach(e=>{e.hidden=true;e.classList.add('bambu-redundant-invite')});
 // Audited repetitive marketing invitations: the photographic footer is
 // the single generic contact invitation. Preserve contextual links, forms,
 // tools and technical panels with their substantive information.
 const redundantTitles=new Set(["discuss your brief","let's review your workplace","put your workbook to work"]);
 for(const panel of document.querySelectorAll('main section.editorial-panel,main section.bambu-audit-panel')){
  const title=panel.querySelector('h2')?.textContent.trim().toLowerCase().replace(/[.!?]+$/,'').replace(/’/g,"'");
  const directContact=[...panel.querySelectorAll(':scope>a[href]')].filter(a=>{const u=new URL(a.href,location.href);return u.origin===location.origin&&/^\/contact(?:\.html)?\/?$/.test(u.pathname)});
  if(redundantTitles.has(title)&&directContact.length===1&&!panel.querySelector('form,input,textarea,select,table,dl,article,details,figure')){
   panel.remove();continue;
  }
  if(panel.classList.contains('bambu-audit-panel'))for(const link of directContact){
   const label=link.textContent.trim().toLowerCase().replace(/[↗→›]/g,'').trim();
   if(label==='get in touch'||label==='discuss your programme')link.remove();
  }
 }
})();
 
// Keep the tab's interface colour aligned with BAMBU warm graphite.
(() => {
 const theme=document.querySelector('meta[name="theme-color"]');
 if(theme) theme.content='#202123';
})();

/* BAMBU 2026 illustration edit: retain original pencil sketches, then quietly
   extend the relevant page sequences. No logos or identity changes. */
(() => {
  const page=(location.pathname.split('/').pop()||'/').replace(/\.html$/,'');
  const sequences={
    'tenants':[
      'assets/studies/bambu-unique/tenants-study-03.svg',
      'assets/process/bambu/materials-selection.webp',
      'assets/studies/bambu-unique/tenants-phasing.svg'
    ],
    'landlords':[
      'assets/studies/bambu-unique/landlords-study-02.svg',
      'assets/studies/bambu-unique/landlords-study-03.svg',
      'assets/studies/bambu-unique/landlords-cad.svg'
    ],
    'operators':[
      'assets/studies/bambu-unique/operators-study-03.svg',
      'assets/studies/bambu-unique/operators-study-04.svg',
      'assets/studies/bambu-unique/operators-study-05.svg'
    ],
    'approach':[
      'assets/studies/bambu-unique/approach-study-03.svg',
      'assets/studies/bambu-unique/approach-study-04.svg',
      'assets/studies/bambu-unique/approach-coordination.svg'
    ],
    'material-innovation':[
      'assets/studies/bambu-unique/material-innovation-study-03.svg',
      'assets/studies/bambu-unique/material-palette-a.svg',
      'assets/studies/bambu-unique/material-palette-b.svg'
    ],
    'delivery-network':[
      'assets/studies/bambu-unique/delivery-network-study-03.svg',
      'assets/process/bambu/finished-workplace.webp',
      'assets/studies/bambu-unique/delivery-interface.svg'
    ],
    'contact':[
      'assets/studies/bambu-unique/contact-study-01.svg',
      'assets/studies/bambu-unique/contact-study-02.svg',
      'assets/studies/bambu-unique/contact-study-03.svg',
      'assets/studies/bambu-unique/contact-meeting-room.svg',
      'assets/studies/bambu-unique/contact-reception.svg'
    ]
  };
  const extra=sequences[page];
  if(!extra)return;
  const main=document.querySelector('main#main');
  const frame=page==='contact'?
    main?.querySelector('.bambu-contact-drawing'):
    main?.querySelector('section.expertise-opening .expertise-scene.sketch-story');
  if(!frame || frame.querySelectorAll('img').length < 1)return;
  const existing=new Set([...frame.querySelectorAll('img')].map(x=>x.getAttribute('src')));
  extra.forEach((src) => {
    if(existing.has(src))return;
    const img=document.createElement('img');
    img.src=src; img.alt=''; img.decoding='async'; img.loading='lazy';
    img.width=src.endsWith('.webp')?1448:1440;
    img.height=src.endsWith('.webp')?1086:900;
    img.setAttribute('data-bambu-additional-sketch','');
    img.addEventListener('error',()=>{
      img.remove();
      // If a new file cannot be loaded, keep the original three-frame artwork
      // rather than spending time on a blank transition.
      frame.classList.remove('bambu-sketch-six');
      frame.querySelectorAll('img').forEach(x=>x.style.removeProperty('--bambu-sketch-index'));
    },{once:true});
    frame.append(img);existing.add(src);
  });
  const items=[...frame.querySelectorAll('img')];
  if(items.length!==6)return;
  items.forEach((img,i)=>{
    img.style.setProperty('--bambu-sketch-index',String(i));
    img.setAttribute('aria-hidden','true');
  });
  frame.classList.add('bambu-sketch-six');
  frame.setAttribute('data-bambu-sketch-count',String(items.length));
})();

'use strict';
/* BAMBU illustration and annotation refinement.
   Labels are visual drafting marks only, never substitute for the page copy. */
(() => {
  const zones = [
    ['main.r2-operators .operator-intelligence', ['MEMBER', 'LAYOUT', 'SERVICES', 'OPERATIONS']],
    ['main.innovation-page .r2-responsibility', ['REUSE', 'MATERIALS', 'PEOPLE', 'OPERATION']],
    ['main.r2-tenants .occupier-tech', ['BRIEF', 'TECHNOLOGY', 'APPROVALS', 'HANDOVER']],
    ['main[data-study="delivery-network"] .bambu-editorial-journey', ['SCOPE', 'SPECIALISTS', 'COORDINATION', 'DELIVERY']]
  ];
  for(const [selector, words] of zones){
    const section=document.querySelector(selector);
    if(!section || section.querySelector('.bambu-studio-annotations'))continue;
    const notes=document.createElement('div');
    notes.className='bambu-studio-annotations';
    notes.setAttribute('aria-hidden','true');
    words.forEach(label=>{
      const span=document.createElement('span'),dot=document.createElement('i');
      dot.setAttribute('aria-hidden','true');
      span.append(dot,document.createTextNode(label));
      notes.append(span);
    });
    section.append(notes);
  }
})();

/* Equal top-level mobile menu typography, regardless of link type or active state. */
(() => {
 const nav=document.querySelector('body > header .mobile-nav > nav');
 if(!nav)return;
 nav.querySelectorAll(':scope > a, :scope > .mobile-expertise > summary').forEach(row=>{
 const rules={'font-family':'inherit','font-size':'clamp(1.2rem, 5vw, 1.65rem)','font-weight':'560','line-height':'1.2','letter-spacing':'-.025em','text-size-adjust':'100%','-webkit-text-size-adjust':'100%','min-height':'72px','box-sizing':'border-box'};
 Object.entries(rules).forEach(([property,value])=>row.style.setProperty(property,value,'important'));
 });
})();

// Mouse hover previews a role. Activation pins it for touch and keyboard.
document.querySelectorAll('.team-detail').forEach(detail => {
  const summary = detail.querySelector('summary');
  let pinned = false;
  detail.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && matchMedia('(any-hover: hover)').matches) detail.open = true;
  });
  detail.addEventListener('pointerleave', () => {
    if (!pinned) detail.open = false;
  });
  summary.addEventListener('click', event => {
    event.preventDefault();
    pinned = !pinned;
    detail.open = pinned;
  });
  detail.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !detail.open) return;
    pinned = false;
    detail.open = false;
    summary.focus();
  });
});

// Keep personal addresses out of the rendered site; enquiries use the contact form.
document.querySelectorAll('a[href^="mailto:"]:not([data-direct-enquiry])').forEach(a=>{if(/(?:ed|joe)@bambuinteriors\.co\.uk/i.test(a.getAttribute('href'))){a.href='/contact#project-enquiry';a.textContent='Start an enquiry';}});


/* Natural editorial review: retain one original document per URL.
   No generated card DOM, duplicate marketing copy or global swipe capture. */
(()=>{
 const root=document.documentElement;
 root.classList.add('bambu-natural-editorial');
 function mount(){
  root.dataset.editorialMounted='true';
  for(const a of document.querySelectorAll('main a[href]')){const u=new URL(a.href,location.href);if(u.origin===location.origin&&/^\/delivery-network(?:\.html)?\/?$/.test(u.pathname)){a.href='/approach';if(/delivery network/i.test(a.textContent))a.textContent='How we work';}}
  const menu=document.querySelector('header details.mobile-nav');
  if(menu){
   const samePage=menu.querySelector('a[data-bambu-primary-nav="clients"]');
   samePage?.addEventListener('click',()=>{const u=new URL(samePage.href);if(u.pathname===location.pathname)menu.open=false});
  }
  // Retain original meaningful headings and links, not an alternate mobile site.
  const home=document.querySelector('main#main.bambu-home');
  if(home){
   const range=home.querySelector('[data-bambu-hero-range]');
   range?.addEventListener('pointerdown',()=>root.classList.add('bambu-reveal-touched'),{passive:true});
  }
  // The original image and original copy are re-composed, never cloned.
  // Apply to actual sketch-bearing openings only; Cult remains excluded.
  const main=document.querySelector('main#main:not(.bambu-home)');
  if(main){
   const opening=main.querySelector(':scope>section:first-of-type');
   const oldArt=opening?.querySelector(':scope > .bambu-pencil-scene,:scope > .strategy-sketch,:scope > .team-opening-study,:scope > .pa-art,:scope > .journal-opening-art');
   const originalImage=oldArt?.matches('img')?oldArt:oldArt?.querySelector('img');
   if(opening&&oldArt&&originalImage&&/(pencil-heroes|strategy-design-sketch|meeting-room-graphite|brand-colour-sketch|process\/bambu\/|process\/outline-|process\/rough-|process\/site-walk-story)/.test(originalImage.getAttribute('src')||'')){
    const copy=document.createElement('div');copy.className='bambu-paper-copy';
    const art=oldArt.matches('img')?document.createElement('div'):oldArt;
    if(oldArt.matches('img')){oldArt.before(art);art.append(oldArt)}
    art.classList.remove('bambu-pencil-scene','team-opening-study','pa-art','journal-opening-art');
    originalImage.classList.remove('strategy-sketch');
    art.classList.add('bambu-paper-art');
    // Keep the old image/figure and meaningful IDs. Move original top-level
    // text nodes into one readable measure. Navigation stays after the art.
    [...opening.children].filter(e=>e!==art&&!e.matches('.bambu-wayfinding,a.pa-next')).forEach(e=>copy.append(e));
    opening.prepend(copy);
    opening.classList.add('bambu-paper-opening');
    const w=Number(originalImage.getAttribute('width'))||0,h=Number(originalImage.getAttribute('height'))||1;
    opening.dataset.paperArt=w/h>1.75?'panorama':'vignette';
    const slug=(location.pathname.split('/').filter(Boolean).pop()||'index').replace(/\.html$/,'');
    const accent={
     about:['Big on what matters.','red'],services:['to handover.','red'],approach:['Build intelligently.','red'],
     tenants:['how you work.','slate'],landlords:['next occupier.','bronze'],agents:['how the space could work.','slate'],operators:['work commercially.','sage'],
     'workplace-design':['planning?','red'],feasibility:['the space will take.','bronze'],'licence-to-alter':['part of the plan.','red'],
     'fit-out-guide':['a better build.','red'],'office-refurbishment':['existing workplace.','red'],'office-relocation':['your move.','slate'],
     'construction-management':['Many moving parts.','slate'],'maintenance-aftercare':['opening day.','sage'],
     'landlord-refurbishment':['next occupier will notice.','bronze'],'flexible-workspace':['not a business plan.','sage'],
     'project-budgeting':['behind the number.','bronze'],'project-programme':['site team arrives.','slate'],
     'space-brief':['a project brief.','red'],'lease-decision':['the right move?','slate'],'landlord-readiness':['for the market.','bronze'],
     'fitout-readiness':['before work starts.','slate'],'project-glossary':['language of fit-out.','bronze'],
     'working-with-bambu':['from day one.','red'],'material-innovation':['A palette shaped around you.','sage'],
     team:['Team.','red'],'delivery-network':['One coordinated plan.','slate'],contact:['what you’re planning.','red'],
     'furniture-partnership':['considered together.','red'],journal:['from the studio.','bronze']
    }[slug];
    if(accent){
     opening.dataset.paperAccent=accent[1];
     const heading=copy.querySelector('h1');
     if(heading){
      const fragment=Array.from(heading.querySelectorAll('span,em')).find(x=>x.textContent.trim()===accent[0]);
      if(fragment)fragment.classList.add('bambu-heading-accent');
      else if(heading.textContent.trim().endsWith(accent[0])&&!heading.querySelector('a')){
       const value=heading.textContent.trim(),prefix=value.slice(0,-accent[0].length);
       const span=document.createElement('span');span.className='bambu-heading-accent';span.textContent=accent[0];
       heading.replaceChildren(document.createTextNode(prefix),span);
      }
     }
    }
    // Match Why BAMBU: the title, drawing and supporting copy sit on one
    // continuous paper composition. Mobile and tablet art follows the title,
    // with the explanatory text below rather than above a boxed illustration.
    const heading=copy.querySelector('h1'),kicker=copy.querySelector('.kicker,.journal-label');
    if(heading){
     const headline=document.createElement('div');headline.className='bambu-sketch-headline';
     if(kicker)headline.append(kicker);headline.append(heading);
     const body=document.createElement('div');body.className='bambu-sketch-body';
     [...copy.children].forEach(e=>body.append(e));copy.append(headline,body);
     opening.classList.add('bambu-why-composition');
    }
   }
  }
  // Straightforward mobile reading of the actual five-stage route, without
  // disclosing hidden copies or generating new page-height cards.
  const reading=matchMedia('(max-width:700px)');
  const rails=[...document.querySelectorAll('#approach-phases-rail,#occupier-phases-rail')];
  for(const rail of rails){
   const section=rail.closest('section');if(!section)continue;
   const update=()=>{section.classList.toggle('bambu-reading-route',reading.matches)};
   update();reading.addEventListener('change',update);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();



/* Approved Signature Blue; fixed discipline design and preview-only footer comparison. */
(()=>{
const style=document.createElement('style');style.textContent="/* Editorial palette review and focused team/menu refinements */\nhtml.bambu-review-four body #main.team-page>section.team-opening{display:block!important;min-height:0!important;height:auto!important;max-height:none!important;padding:clamp(2.25rem,5vw,5.5rem) var(--bambu-content-gutter,5vw) clamp(1.9rem,4vw,3.7rem)!important;background:#F4F3EE!important}\nhtml.bambu-review-four body #main.team-page .team-opening-copy{max-width:76ch!important;width:100%!important}\nhtml.bambu-review-four body #main.team-page .team-opening-copy>p:not(.kicker){max-width:68ch!important;margin:0 0 .9rem!important;color:#34464A!important;line-height:1.55!important}\nhtml.bambu-review-four body #main.team-page .team-opening-copy>p:last-child{margin-bottom:0!important}\nhtml.bambu-review-four body #main.team-page .team-opening h1 em{color:#AA4850!important}\nhtml.bambu-review-four body>header :is(.desktop-nav,.mobile-nav nav) a[data-bambu-primary-nav]{transition:color .2s ease,text-decoration-color .2s ease,text-shadow .2s ease!important}\nhtml.bambu-review-four body>header .desktop-nav>a[data-bambu-primary-nav]:not(.nav-contact):is(:hover,:focus-visible,[aria-current=\"page\"]){color:#D4B77D!important}\nhtml.bambu-review-four body>header .masthead details.mobile-nav[open]>nav>a[data-bambu-primary-nav]:not(.bambu-mobile-contact):is(:hover,:focus-visible,[aria-current=\"page\"]){color:#80613A!important}\nhtml.bambu-review-four body>header a[data-bambu-primary-nav]:focus-visible{outline:2px solid #B89B68!important;outline-offset:3px}\nhtml.bambu-review-four body>header :is(.desktop-nav,.mobile-nav nav) a[data-bambu-primary-nav]:not(.nav-contact):not(.bambu-mobile-contact){text-decoration:underline!important;text-decoration-color:transparent!important;text-decoration-thickness:1px!important;text-underline-offset:.35em!important}\nhtml.bambu-review-four body>header :is(.desktop-nav,.mobile-nav nav) a[data-bambu-primary-nav]:not(.nav-contact):not(.bambu-mobile-contact):is(:hover,:focus-visible,[aria-current=\"page\"]){text-decoration-color:#B89B68!important;text-shadow:0 0 .35px currentColor,.35px 0 currentColor!important}\nhtml.bambu-review-four body>header a[data-bambu-primary-nav][aria-current=\"page\"]{text-decoration:underline!important;text-decoration-thickness:1px!important;text-underline-offset:.35em!important}\nhtml[data-bambu-palette] body>header .desktop-nav>a.nav-contact[data-bambu-primary-nav]{color:var(--palette-logo-dark)!important}\nhtml[data-bambu-palette] body>header .masthead details.mobile-nav[open]>nav>a.bambu-mobile-contact{color:var(--palette-action)!important}\nhtml[data-bambu-palette] body .bambu-opening .opening-wordmark .opening-letter>path:not(.opening-a-dash){stroke:var(--palette-logo-dark)!important}\nhtml[data-bambu-palette] body .bambu-opening .opening-wordmark .opening-a-dash,html[data-bambu-palette] body .bambu-opening .opening-wordmark .opening-interiors-bronze path{stroke:var(--palette-bronze)!important}\n.bambu-palette-review{position:fixed;z-index:10000;right:max(.65rem,env(safe-area-inset-right));bottom:max(.65rem,env(safe-area-inset-bottom));width:max-content;max-width:calc(100vw - 1.3rem);padding:.55rem .75rem;border:1px solid #b89b68;border-radius:.5rem;background:#202123;color:#f4f3ee;font:600 .78rem/1.4 system-ui,sans-serif;box-shadow:0 2px 12px #0002}\n.bambu-palette-review summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:#f4f3ee}\n.bambu-palette-review[open]{width:min(15rem,calc(100vw - 1.3rem))}\n.bambu-palette-review label{display:block;margin:.5rem 0;color:#f4f3ee}\n.bambu-palette-review select,.bambu-palette-review button{display:block;width:100%;min-height:44px;padding:.35rem .5rem;margin:.35rem 0 0;border:1px solid #b89b68;background:#f4f3ee;color:#202123;border-radius:.25rem;font:inherit}\n.bambu-palette-review :focus-visible{outline:2px solid #B89B68;outline-offset:3px}\n@media(prefers-reduced-motion:reduce){html.bambu-review-four body>header :is(.desktop-nav,.mobile-nav nav) a[data-bambu-primary-nav]{transition:none!important}}";style.textContent+='\nhtml[data-bambu-signature] body .bambu-opening .opening-wordmark .opening-letter>path:not(.opening-a-dash){stroke:var(--signature-logo)!important}\nhtml[data-bambu-signature] .bambu-palette-review summary{color:#f4f3ee!important}';style.textContent+="\n/* 9 December: focused editorial screenshot review. */\nhtml.bambu-review-four body #main.team-page>section.team-opening.team-opening-restored{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;align-items:center!important;gap:clamp(1.5rem,4vw,4.5rem)!important;padding:clamp(2.25rem,5vw,5rem) var(--bambu-content-gutter,5vw)!important;height:auto!important;min-height:0!important;max-height:none!important;background:#F4F3EE!important}\nhtml.bambu-review-four body #main.team-page .team-opening-restored .team-opening-copy{max-width:none!important;width:auto!important}\nhtml.bambu-review-four body #main.team-page .team-review-sketch{margin:0!important;position:relative!important;overflow:hidden!important;aspect-ratio:1.5!important;min-width:0!important;background:#F4F3EE!important}\nhtml.bambu-review-four body #main.team-page .team-review-sketch img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;transform:scale(1.26)!important;object-position:center!important;mix-blend-mode:multiply!important;filter:contrast(1.15) saturate(1.14)!important;opacity:1!important}\nhtml.bambu-review-four body main#main.bambu-audience-page>.bambu-audience-intro{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;align-items:center!important;gap:clamp(14px,3vw,46px)!important;min-height:0!important;height:auto!important;max-height:none!important;padding-bottom:clamp(24px,4vw,55px)!important}\n.bambu-audience-intro-copy p:last-child{max-width:62ch;font-size:1.1rem;line-height:1.6}\nhtml.bambu-review-four body main#main.bambu-audience-page .audience-site-sketch{margin:0!important;overflow:hidden!important;aspect-ratio:1.55!important;background:#F4F3EE!important}\nhtml.bambu-review-four body main#main.bambu-audience-page .audience-site-sketch img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:75% center!important;transform:scale(1.08)!important;transform-origin:right center!important;filter:contrast(1.12) saturate(1.15)!important;mix-blend-mode:multiply!important}\n@media(max-width:750px){\nhtml.bambu-review-four body #main.team-page>section.team-opening.team-opening-restored,html.bambu-review-four body main#main.bambu-audience-page>.bambu-audience-intro{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}\nhtml.bambu-review-four body #main.team-page .team-review-sketch{grid-row:2!important;aspect-ratio:1.7!important}\nhtml.bambu-review-four body main#main.bambu-audience-page .audience-site-sketch{aspect-ratio:1.55!important}\n}\nhtml.bambu-review-four body main#main.bambu-home>section.relaunch-utility>div{border-left:0!important;border-inline-start:0!important;padding-left:0!important;padding-inline-start:0!important;margin-left:0!important;margin-inline-start:0!important}\nhtml.bambu-review-four body main#main.bambu-home>section.relaunch-utility>div::before{content:none!important;display:none!important}\nhtml.bambu-review-four body main#main.approach-redesign .approach-service-grid>a>b{font-size:1.1rem!important}\nhtml.bambu-review-four body main#main.approach-redesign .bambu-interchange-inputs li.bambu-track-people{--discipline:#547487;--bambu-track:#547487}\nhtml.bambu-review-four body main#main.approach-redesign .bambu-interchange-inputs li:is(:hover,.is-active){background:#F3EFE6!important;color:#202123!important;box-shadow:inset 0 0 0 1px var(--discipline,#B89B68)!important}\nhtml.bambu-review-four body main#main.approach-redesign .bambu-interchange-inputs li:is(:hover,.is-active) :is(span,strong){color:#202123!important}\nhtml.bambu-review-four body main#main.approach-redesign .bambu-interchange-inputs li button:focus-visible{outline:2px solid #80613A!important;outline-offset:-4px}\nhtml.bambu-review-four[data-discipline-review=\"2\"] body main#main.approach-redesign .bambu-interchange-inputs li{background:#F4F3EE!important;border:0!important;border-top:2px solid var(--discipline,#B89B68)!important;border-radius:0!important}\nhtml.bambu-review-four[data-discipline-review=\"2\"] body main#main.approach-redesign .bambu-interchange-inputs li:is(:hover,.is-active){background:#E8E5DD!important;box-shadow:none!important}\nhtml.bambu-review-four[data-discipline-review=\"3\"] body main#main.approach-redesign .bambu-interchange-inputs li{background:#E8E5DD!important;border:1px solid #D4C9B7!important;border-radius:3px 18px 3px 3px!important}\nhtml.bambu-review-four[data-discipline-review=\"3\"] body main#main.approach-redesign .bambu-interchange-inputs li:is(:hover,.is-active){background:#DCD2C0!important;box-shadow:inset 0 0 0 2px #B89B68!important}\nhtml.bambu-review-four[data-discipline-review=\"4\"] body main#main.approach-redesign .bambu-interchange-inputs li{background:transparent!important;border:0!important;border-bottom:1px solid #BDB5A9!important;border-radius:0!important}\nhtml.bambu-review-four[data-discipline-review=\"4\"] body main#main.approach-redesign .bambu-interchange-inputs li:is(:hover,.is-active){background:#F4F3EE!important;box-shadow:inset 0 -2px 0 #B89B68!important}\nhtml.bambu-review-four[data-discipline-review=\"5\"] body main#main.approach-redesign .bambu-interchange-inputs li{background:#F4F3EE!important;border:1px solid #D4C9B7!important;border-radius:3px 18px 3px 3px!important}\nhtml.bambu-review-four[data-discipline-review=\"5\"] body main#main.approach-redesign .bambu-interchange-inputs li:is(:hover,.is-active){background:#34464A!important;box-shadow:none!important}\nhtml.bambu-review-four[data-discipline-review=\"5\"] body main#main.approach-redesign .bambu-interchange-inputs li:is(:hover,.is-active) :is(span,strong){color:#F4F3EE!important}\nhtml.bambu-review-four body>footer.site-footer.bambu-photo-footer{border-top:0!important}\nhtml.bambu-review-four body>footer.site-footer.bambu-photo-footer>.bambu-photo-invitation{border-top:0!important}\nhtml.bambu-review-four body>footer.site-footer.bambu-photo-footer>.bambu-photo-invitation::before{content:\"\"!important;display:block!important;position:absolute!important;inset:0 0 auto!important;width:100%!important;height:3px!important;background:linear-gradient(90deg,#29AAE1 0 25%,#AA4850 25% 50%,#B89B68 50% 75%,#567965 75%)!important;z-index:2!important;pointer-events:none!important}\nhtml.bambu-review-four[data-footer-review=\"plain\"] body>footer.site-footer.bambu-photo-footer>.bambu-photo-invitation::before{background:#B89B68!important}\n.bambu-footer-review-samples{display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:.4rem}.bambu-footer-review-samples button{padding:0 .3rem .25rem!important;font-size:.72rem!important}.bambu-footer-review-samples button span{display:block;height:4px;margin:.3rem 0}.bambu-footer-review-samples button:first-child span{background:linear-gradient(90deg,#29AAE1 0 25%,#AA4850 25% 50%,#B89B68 50% 75%,#567965 75%)}.bambu-footer-review-samples button:last-child span{background:#B89B68}.bambu-footer-review-samples button[aria-pressed=\"true\"]{outline:2px solid #B89B68;outline-offset:2px}\nhtml body .bambu-palette-review{z-index:2147483000!important;display:block!important;visibility:visible!important;opacity:1!important;max-height:calc(100dvh - 1.5rem);overflow:auto!important}\nhtml body .bambu-palette-review summary{color:#F4F3EE!important;cursor:pointer!important}\nhtml body .bambu-palette-review label{color:#F4F3EE!important}\n";
style.textContent+="\n:root{--signature-logo:#29AAE1;--bambu-signature-blue:#29AAE1;--bambu-link-blue:#28566A;--palette-logo-dark:#29AAE1;--palette-action:#28566A;--palette-word-blue:#B7C9AA;--palette-bronze:#B89B68}\nhtml.bambu-review-four[data-footer-review=\"none\"] body>footer.site-footer.bambu-photo-footer>.bambu-photo-invitation::before{display:none!important;content:none!important}\nhtml.bambu-review-four[data-footer-review=\"none\"] body>footer.site-footer{border-top:0!important}\n.bambu-footer-review-samples{grid-template-columns:repeat(3,minmax(0,1fr))}.bambu-footer-review-samples button[data-footer-option=\"none\"] span{background:transparent!important}\n.bambu-footer-review-samples button[data-footer-option=\"plain\"] span{background:#B89B68!important}\nhtml.bambu-review-four body main#main.approach-redesign .bambu-interchange-inputs li.bambu-track-people{--discipline:#547487;--bambu-track:#547487}\nhtml body .bambu-opening .opening-wordmark .opening-letter>path:not(.opening-a-dash){stroke:#29AAE1!important}\nhtml body .bambu-hero-slider-b img{filter:none!important}\n";

document.head.append(style);
const root=document.documentElement;
root.dataset.bambuSignature='signature2';
root.dataset.disciplineReview='1';
const colorMap={"00b9eb":"29AAE1","00b8e6":"29AAE1","00b8e8":"29AAE1","00b7eb":"29AAE1","4bb3d9":"29AAE1","4db2d7":"29AAE1","4eb3d9":"29AAE1","50b4db":"29AAE1","66defc":"29AAE1","0088b4":"28566A","80ddf4":"29AAE1","70d8f1":"29AAE1","00c2f2":"29AAE1","00bce9":"29AAE1","006e8d":"28566A","006d87":"28566A","006d8a":"28566A","006f8c":"28566A","006f8e":"28566A","006f8b":"28566A","00718e":"28566A","006b87":"28566A","006c88":"28566A","007895":"28566A","bfe8f3":"B7C9AA"};
const nearBlue=new Set(['29aae1',...Object.keys(colorMap).filter(k=>colorMap[k]==='29AAE1')]);
const convert=(v,prop,sel='')=>{
 if(!v)return v;
 const dark=/(?:header|footer|masthead|nav-panel|paper-welcome|hero|dark|opening|study-shell)/i.test(sel);
 const transform=(h,a='')=>{h=h.toLowerCase();let t=colorMap[h]||h;if(prop==='color'&&nearBlue.has(h)&&!dark)t='28566A';return '#'+t+a};
 return v.replace(/#([0-9a-f]{6})([0-9a-f]{2})?\b/gi,(m,h,a)=>colorMap[h.toLowerCase()]||((prop==='color')&&nearBlue.has(h.toLowerCase()))?transform(h,a||''):m)
 .replace(/rgba?\(\s*(\d+)\s*[, ]+\s*(\d+)\s*[, ]+\s*(\d+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/gi,(m,r,g,b,a)=>{const h=[r,g,b].map(x=>Math.min(255,+x).toString(16).padStart(2,'0')).join('');if(!colorMap[h]&&!(prop==='color'&&nearBlue.has(h)))return m;const t=transform(h).slice(1);const rgb=[0,2,4].map(i=>parseInt(t.slice(i,i+2),16)).join(', ');return a===undefined?'rgb('+rgb+')':'rgba('+rgb+', '+a+')'});
};
function visit(rules){for(const rule of rules){try{if(rule.style)for(const prop of Array.from(rule.style)){const a=rule.style.getPropertyValue(prop),b=convert(a,prop,rule.selectorText||'');if(a!==b)rule.style.setProperty(prop,b,rule.style.getPropertyPriority(prop))}if(rule.cssRules)visit(rule.cssRules)}catch{}}}
function sync(){for(const sheet of document.styleSheets){try{visit(sheet.cssRules)}catch{}}for(const e of document.querySelectorAll('[style],svg [fill],svg [stroke]')){if(e.style)for(const prop of Array.from(e.style)){const a=e.style.getPropertyValue(prop),b=convert(a,prop,e.closest('header,footer,.paper-welcome,.bambu-opening')?'hero':'');if(a!==b)e.style.setProperty(prop,b,e.style.getPropertyPriority(prop))}for(const p of ['fill','stroke'])if(e.hasAttribute(p)){const a=e.getAttribute(p),b=convert(a,p);if(a!==b)e.setAttribute(p,b)}}}
sync();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync,{once:true});if(document.readyState!=='complete')window.addEventListener('load',sync,{once:true});
const norm=p=>p.replace(/\.html$/,'').replace(/\/$/,'')||'/';
document.querySelectorAll('header a[data-bambu-primary-nav]').forEach(a=>{if(norm(new URL(a.href).pathname)===norm(location.pathname))a.setAttribute('aria-current','page')});
const allowed=/^review-[a-z0-9-]+\.edwardparadise\.workers\.dev$/i.test(location.hostname)||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
let choice='multi';if(allowed){try{choice=sessionStorage.getItem('bambu-footer-review')||'multi'}catch{}choice=new URLSearchParams(location.search).get('footer')||choice}
if(!['multi','plain','none'].includes(choice))choice='multi';root.dataset.footerReview=choice;
if(allowed){const panel=document.createElement('details');panel.className='bambu-palette-review';panel.innerHTML='<summary>Footer review</summary><p style="font-size:.75rem;margin:0 0 .4rem">Signature Blue approved · #29AAE1</p><div class="bambu-footer-review-samples"></div>';const samples=panel.querySelector('.bambu-footer-review-samples');for(const [value,title] of [['multi','Multicolour'],['plain','Bronze only'],['none','No line']]){const b=document.createElement('button');b.type='button';b.dataset.footerOption=value;const span=document.createElement('span');span.setAttribute('aria-hidden','true');b.append(span,document.createTextNode(title));b.setAttribute('aria-pressed',String(value===choice));b.addEventListener('click',()=>{root.dataset.footerReview=value;for(const x of samples.children)x.setAttribute('aria-pressed',String(x.dataset.footerOption===value));try{sessionStorage.setItem('bambu-footer-review',value)}catch{}});samples.append(b)}document.body.append(panel)}
})();


/* Founder preview studio: draft controls are never loaded on production. */
(() => {
  const allowed = /^review-[a-z0-9-]+\.edwardparadise\.workers\.dev$/i.test(location.hostname) || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!allowed || new URLSearchParams(location.search).get('review') !== '1') return;
  const mountStudio = () => {
    if (document.querySelector('script[data-bambu-review-studio]')) return;
    const script = document.createElement('script');
    script.src = '/bambu-review-studio.js?v=20261209a';
    script.dataset.bambuReviewStudio = 'true';
    document.head.append(script);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountStudio, { once: true });
  else mountStudio();
})();
