'use strict';

// Responsive styles and sliders are linked in the HTML head to avoid late reflow.

// BAMBU navigation v3: identical information architecture across every page.
// Built before event handlers attach, so all groups work on touch and keyboard.
(() => {
  const desktop=document.querySelector('header .desktop-nav');
  const mobile=document.querySelector('header .mobile-nav > nav');
  if(!desktop || !mobile) return;
  const groups=[
    {id:'about',name:'About us',intro:'The people and partnership behind BAMBU.',links:[
      ['Our Story','about','The BAMBU brand and the experience behind it.'],
      ['Meet the Team','team','The people behind the work.']]},
    {id:'experience',name:'Our experience',href:'case-studies',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'services',name:'Our services',intro:'Six connected capabilities, from first brief through to handover.',links:[
      ['Strategy & Design','workplace-design','Briefs, test fits and technical design.','practice-scope.svg'],
      ['Commercial Fit-Out','commercial-fit-out','New workplaces and upgrades to existing offices.','delivery-trades.svg'],
      ['Construction Management','construction-management','Commercial control and accountable coordination.','practice-coordinate.svg'],
      ['Furniture & Finishes','furniture-ff-e','Workstations, breakout furniture and FF&E.','practice-scope.svg'],
      ['AV & Technology','av-technology','Connected meeting rooms and integrated systems.','tech-network-av.svg'],
      ['Aftercare','maintenance-aftercare','Support beyond practical completion.','practice-specialists.svg'],
      ['Furniture Partnership','furniture-partnership','Meet our furniture partner.']]},
    {id:'approach',name:'How we work',intro:'Understand the brief, make the decisions, deliver the detail.',links:[
      ['Our Approach','approach','Five connected stages from brief to handover.','practice-coordinate.svg'],
      ['Materials & Specification','material-innovation','Character, performance and product evidence.','tech-environment.svg'],
      ['Delivery Network','delivery-network','The right specialist team for the project.','practice-specialists.svg'],
      ['Feasibility & Test Fits','feasibility','Compare layouts and building options.'],
      ['Fit-Out Guide','fit-out-guide','Understand the steps before committing.'],
      ['Budgeting','project-budgeting','Understand the allowances that shape the budget.'],
      ['Programme','project-programme','See how design, approvals and construction fit together.'],
      ['Licence to Alter','licence-to-alter','Understand landlord approvals.']]},
    {id:'clients',name:'Who we work with',intro:'A more considered response to every property and brief.',links:[
      ['Occupiers','tenants','Workplaces built around people.','practice-scope.svg'],
      ['Workspace Operators','operators','Flexible office spaces that work commercially.','operator-capacity.svg'],
      ['Landlords','landlords','Refurbish and reposition space for its next occupier.','operator-landlord-meeting.svg'],
      ['Agents','agents','Test fits, scope and viewing support for prospects.','practice-scope.svg']]},
    {id:'journal',name:'Journal',href:'/journal',desktopClass:'bambu-nav-cases bambu-nav-journal',mobileClass:'bambu-mobile-cases bambu-mobile-journal'},
    {id:'contact',name:'Get in touch',href:'contact',desktopClass:'nav-contact',mobileClass:'bambu-mobile-contact'}
  ];
  // Editorial text navigation: no decorative image tiles or faux-thumbnail boxes.
  const link=(entry)=>'<a class="bambu-nav-link" href="'+entry[1]+'"><span class="bambu-nav-link__copy"><strong>'+entry[0]+'</strong><small>'+entry[2]+'</small></span><span class="bambu-nav-link__arrow" aria-hidden="true">↗</span></a>';
  const directLink = (item, className) =>
    '<a class="'+className+'" href="'+item.href+'">'+item.name+' <span aria-hidden="true">↗</span></a>';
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
  clients:['tenants','landlords','agents','operators','flexible-workspace','office-relocation'],
  services:['services','workplace-design','commercial-fit-out','landlord-refurbishment','office-refurbishment','construction-management','furniture-ff-e','av-technology','maintenance-aftercare'],
  approach:['approach','material-innovation','delivery-network','feasibility','licence-to-alter','project-budgeting','project-programme','space-brief','fit-out-guide'],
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

// BAMBU analytics: explicit UK visitor consent before loading Google Analytics 4.
// GA4 is never requested until the visitor actively accepts optional analytics.
(() => {
  const key = 'bambu-analytics-consent-v1';
  const measurementId = 'G-KR7H49KVEQ';
  let banner = null;
  let loaded = false;

  function preference() {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function remember(value) {
    try { window.localStorage.setItem(key, value); } catch (_) {}
  }
  function enableAnalytics() {
    if (loaded || document.querySelector('script[data-bambu-analytics]')) return;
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
  function closeBanner() {
    if (banner) banner.remove();
    banner = null;
  }
  function choose(value) {
    const previous = preference();
    remember(value);
    closeBanner();
    if (value === 'accepted') enableAnalytics();
    // Reload to stop the previously loaded tracking library on withdrawal.
    if (value === 'rejected' && (previous === 'accepted' || loaded)) window.location.reload();
  }
  function showChoices() {
    if (banner) return;
    banner = document.createElement('section');
    banner.className = 'bambu-analytics-consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Optional analytics cookies');
    banner.innerHTML = '<div class="bambu-consent-copy"><strong>Cookie choices</strong>' +
      '<p>Optional analytics help us improve the website. ' +
      '<a href="privacy">Privacy &amp; cookies</a>.</p></div>' +
      '<div class="bambu-consent-actions"><button type="button" data-consent="rejected">Reject optional</button>' +
      '<button type="button" data-consent="accepted">Accept analytics</button></div>';
    banner.addEventListener('click', event => {
      const button = event.target.closest('[data-consent]');
      if (button) choose(button.dataset.consent);
    });
    if (matchMedia('(max-width:600px)').matches) { const main=document.querySelector('main'); if(main) main.before(banner); else document.body.prepend(banner); } else document.body.appendChild(banner);
  }
  function addFooterControl() {
    const foot = document.querySelector('.site-footer .footer-bottom');
    if (!foot || foot.querySelector('.bambu-cookie-settings')) return;
    const link = document.createElement('a');
    link.href = '#cookie-choices';
    link.className = 'bambu-cookie-settings';
    link.textContent = 'Cookie choices';
    link.addEventListener('click', event => {
      event.preventDefault();
      showChoices();
    });
    const legal = foot.querySelector('.bambu-company-registration');
    if (legal) legal.appendChild(link);
    else foot.appendChild(link);
  }
  function addStyle() {
    if (document.getElementById('bambu-consent-style')) return;
    const style = document.createElement('style');
    style.id = 'bambu-consent-style';
    style.textContent = [
      '.bambu-analytics-consent{position:fixed;z-index:2147483640;bottom:14px;left:auto;right:14px;width:min(560px,calc(100% - 28px));max-width:none;margin:0;background:#f5f3ee;color:#212124;border:1px solid #b9b2a7;border-radius:8px;box-shadow:0 5px 22px #0003;padding:12px 14px;display:flex;gap:14px;align-items:center;justify-content:space-between;box-sizing:border-box;font:12px/1.4 system-ui,-apple-system,sans-serif}',
      '.bambu-analytics-consent strong{font-weight:700;letter-spacing:.01em}',
      '.bambu-analytics-consent p{margin:3px 0 0;max-width:290px}',
      '.bambu-analytics-consent a{color:#194d81;text-decoration:underline}',
      '.bambu-consent-actions{display:flex;gap:6px;flex-direction:row;flex-shrink:0}',
      '.bambu-consent-actions button{cursor:pointer;border:1px solid #545254;border-radius:99px;background:transparent;color:#212124;min-height:44px;padding:7px 10px;font:600 11px/1.3 system-ui,-apple-system,sans-serif;white-space:nowrap}',
      '.bambu-consent-actions button[data-consent="accepted"]{background:transparent;color:#212124;border-color:#545254}',
      '.bambu-consent-actions button:focus-visible,.bambu-analytics-consent a:focus-visible{outline:3px solid #ec9d54;outline-offset:2px}',
      '.site-footer .footer-bottom .bambu-cookie-settings{margin-left:12px}',
      '@media(max-width:600px){.bambu-analytics-consent{position:relative;bottom:auto;left:auto;right:auto;width:100%;display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;padding:6px 12px;border-radius:0;border:0;border-bottom:1px solid #b9b2a7;box-shadow:none;font-size:11px}.bambu-consent-copy{flex:1 1 100%}.bambu-consent-copy strong{display:inline}.bambu-consent-copy p{display:inline;margin-left:5px;max-width:none}.bambu-consent-actions{flex:1 1 100%;margin-top:0}.bambu-consent-actions button{flex:1;min-height:44px;padding:4px 8px}}'
    ].join('');
    document.head.appendChild(style);
  }
  function init() {
    addStyle();
    addFooterControl();
    const choice = preference();
    if (choice === 'accepted') enableAnalytics();
    else if (choice !== 'rejected') showChoices();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();


/* Sitewide compact footer invitation.
   Preserve educational page content. Consolidate only repeated sales CTAs
   so that visitors see one consistent next step, in the footer itself. */
(() => {
  const footer = document.querySelector('footer.site-footer');
  if (!footer || footer.querySelector('.bambu-footer-invite')) return;

  const slug = (location.pathname.split('/').filter(Boolean).pop() || 'index').split('.html')[0];
  const onContact = slug === 'contact';
  const variations = {"index":["slate","START HERE / BAMBU","Let’s talk about","your workplace.","If you're weighing up a building, a move or a refurbishment, we'd be happy to talk it through.","Start a conversation"],"about":["terracotta","ABOUT BAMBU / WHAT'S NEXT","Built together.","Big on what matters.","From a small refresh to a complete fit-out, tell us what your space could become.","Talk to BAMBU"],"our-work":["steel","EXPERIENCE / YOUR PROJECT","Experience behind the work.","Ambition for what's next.","Tell us about your space, your goals and what good delivery would mean for you.","Discuss your project"],"tenants":["teal","FOR OCCUPIERS / LET'S TALK","Keep business moving.","We'll coordinate the fit-out.","Let's visit your space and discuss refurbishment or relocation.","Plan a workplace visit"],"landlords":["bronze","FOR PROPERTY OWNERS / THE NEXT LETTING","Make the next letting","count.","Explore test fits, targeted Cat A works and considered refurbishment.","Discuss your building"],"operators":["steel","FOR OPERATORS / THE NEXT WORKSPACE","A viable operating model.","A credible delivery plan.","Capacity, character and practical delivery for your next flexible workspace.","Discuss a potential site"],"approach":["terracotta","FROM IDEA TO DELIVERY","A clearer route","from idea to delivery.","From early feasibility to delivery, let's connect the decisions.","Start a conversation"],"contact":["teal","BAMBU / START HERE","Good projects start","with a conversation.","Tell us about your building, scope or programme. A short discussion is enough.","Email BAMBU"],"commercial-fit-out":["terracotta","FIT-OUT / NEXT STEPS","From the first brief","to the final detail.","Discuss Cat A, Cat B, refurbishment or technically demanding interior works.","Discuss your fit-out"],"workplace-design":["teal","DESIGN / BRING THE BRIEF","A considered design.","A workplace that works.","Let's explore the people, floorplate and priorities behind your brief.","Discuss workplace design"],"construction-management":["steel","DELIVERY / ONE TEAM","Many moving parts.","One coordinated plan.","Discuss the site, scope and programme and how specialists can work together.","Discuss the build"],"furniture-ff-e":["sage","FURNITURE / FINISHING TOUCHES","Character in the details.","Confidence in delivery.","Explore furniture, finishes and lead times within the wider fit-out.","Discuss FF&E"],"av-technology":["steel","TECHNOLOGY / WORKING DAY","Technology that works.","From day one.","Bring AV, data and meeting-room requirements into the design conversation.","Discuss technology"],"maintenance-aftercare":["sage","AFTERCARE / LONG TERM","Built for today.","Supported for tomorrow.","Tell us about the ongoing care or changes your space needs.","Discuss aftercare"],"material-innovation":["bronze","MATERIALS / BETTER CHOICES","Thoughtful specification.","Built to last.","Explore appropriate materials and technical products for your project.","Discuss materials"],"delivery-network":["steel","DELIVERY NETWORK / NEXT STEPS","The right specialists.","Working as one team.","Discuss the expertise your building and programme need.","Start a conversation"],"feasibility":["bronze","FEASIBILITY / FIRST CONVERSATION","Before you commit,","explore what's possible.","A quick review of the building and brief can reveal better options.","Discuss feasibility"],"licence-to-alter":["terracotta","APPROVALS / START EARLY","Plan the approvals.","Protect the programme.","Talk through landlord requirements and technical submissions.","Discuss approvals"],"project-budgeting":["bronze","BUDGET / COMMERCIAL CLARITY","Better decisions","start with a clear budget.","Let's discuss scope and the assumptions that affect the costs.","Discuss your budget"],"journal":["terracotta","IDEAS / INTO PRACTICE","An idea worth exploring?","Let's bring it to life.","Share the brief, building or question you're working through.","Start a conversation"]};
  const closing = document.querySelector('main .relaunch-final, main .about-outro, main .exp-next, main .approach-outro, main .operator-last-word, main .about-end, main .end-cta');
  const page = variations[slug];
  footer.dataset.bambuTone = page?.[0] || 'slate';
  const invitation = document.createElement('div');
  invitation.className = 'bambu-footer-invite';
  invitation.setAttribute('aria-labelledby', 'bambu-footer-invite-title');
  invitation.innerHTML = '<div class="bambu-footer-invite__inner wrap"><div class="bambu-footer-invite__headline"><p class="bambu-footer-invite__kicker"></p><h2 id="bambu-footer-invite-title"><span class="bambu-footer-invite__first"></span> <span class="bambu-footer-invite__accent"></span></h2><p class="bambu-footer-invite__description"></p></div><div class="bambu-footer-invite__actions"><a class="bambu-footer-invite__cta"><span></span><span aria-hidden="true">↗</span></a></div></div>';
  invitation.querySelector('.bambu-footer-invite__kicker').textContent = page?.[1] || closing?.querySelector('.kicker')?.textContent.trim() || 'BAMBU / START A CONVERSATION';
  invitation.querySelector('.bambu-footer-invite__first').textContent = page?.[2] || closing?.querySelector('h2')?.textContent.trim() || "Let's make something worth building.";
  const accent = invitation.querySelector('.bambu-footer-invite__accent');
  accent.textContent = page?.[3] || '';
  if (!accent.textContent) accent.hidden = true;
  invitation.querySelector('.bambu-footer-invite__description').textContent = page?.[4] || closing?.querySelector('p:not(.kicker)')?.textContent.trim() || 'Tell us about your space and what you want to achieve.';
  const action = invitation.querySelector('.bambu-footer-invite__cta');
  action.href = onContact ? '#project-enquiry' : (closing?.querySelector('a.cta')?.getAttribute('href') || 'contact');
  const audienceActions={tenants:['Discuss your workplace','Office refurbishment'],landlords:['Discuss your property','Landlord refurbishment'],operators:['Discuss a potential site','Flexible workspace']};
  const audience=audienceActions[slug];
  if(audience){action.href='contact?type='+encodeURIComponent(audience[1]);}
  action.firstElementChild.textContent = onContact ? 'Email BAMBU' : audience?.[0] || 'Get in touch';
  footer.insertBefore(invitation, footer.firstChild);
  // A single strong concluding invitation, not a second sales block after an explicit project invitation.
  const lastPanel=document.querySelector('main .bambu-audit-panel:last-child');
  if(lastPanel){const link=lastPanel.querySelector(':scope > a');if(link&&new URL(link.href).pathname === '/contact'){link.remove();if(!lastPanel.querySelector('.bambu-audit-grid,.bambu-audit-programme,details')&&/NEXT STEP|YOUR BRIEF/.test(lastPanel.querySelector('.kicker')?.textContent||''))lastPanel.remove();}}
  if(onContact){invitation.hidden=true;}
  // Shared footer: unframed invitation and a three-pulse arrow cue on every page.
  action.classList.add('bambu-visit-link');
  const circle=action.lastElementChild;
  const arrow=document.createElement('i');
  arrow.className='bambu-visit-arrow';
  arrow.textContent=circle.textContent;
  circle.replaceChildren(arrow);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const pulse=()=>action.classList.add('bambu-visit-cue');
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting)){pulse();observer.disconnect();}
      },{threshold:.6});
      observer.observe(action);
    }else pulse();
  }

  // Remove only standalone, recurring contact panels. Leave project notes,
  // educational diagrams, resources and decision-making frameworks intact.
  const repeatSelectors = [
    'main .relaunch-final',
    'main .about-outro',
    'main .exp-next',
    'main .approach-outro',
    'main .operator-last-word',
    'main .about-end',
    'main .end-cta'
  ];
  document.querySelectorAll(repeatSelectors.join(',')).forEach(section => section.remove());
  document.querySelectorAll('main section.editorial-panel').forEach(section => {
    const title = (section.querySelector('h2,h3')?.textContent || '').trim();
    if (/^(discuss your brief|start a conversation|have a particular material in mind\?|discuss a project)$/i.test(title)) {
      section.remove();
    }
  });

  // A deliberate two- or three-link footer, tailored to the current page.
  // The invitation above is the main contact action, not another long menu.
  const pageLinks = {
    index: [['Our services','services'],['About us','about'],['Journal','/journal']],
    about: [['Meet the Team','team'],['How we work','approach'],['Who we work with','/#bambu-approach']],
    team: [['Our Story','about'],['Our experience','case-studies']],
    tenants: [['Workplace design','workplace-design'],['Feasibility','feasibility']],
    landlords: [['Building feasibility','feasibility'],['Licence to Alter','licence-to-alter']],
    operators: [['Commercial fit-out','commercial-fit-out'],['FF&E','furniture-ff-e']],
    contact: [['Our services','services'],['How we work','approach']],
    approach: [['For occupiers','tenants'],['For landlords','landlords']],
    'material-innovation': [['Workplace design','workplace-design'],['Contact BAMBU','contact']],
    journal: [['Our services','services'],['About us','about']]
  };
  const brandLine=footer.querySelector('.footer-brand p');
  if (brandLine) brandLine.textContent='Commercial interiors. London and across the UK.';
  const links = pageLinks[slug] || [['About us','about'],['How we work','approach']];
  const footerColumns = footer.querySelector('.footer-top');
  if (footerColumns) {
    footerColumns.querySelectorAll(':scope > div:not(.footer-brand)').forEach(column => column.remove());
    const curated = document.createElement('div');
    curated.className = 'bambu-footer-curated';
    curated.setAttribute('aria-label','More from BAMBU');
    links.forEach(([label, href]) => {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      curated.append(link);
    });
    footerColumns.append(curated);
  }
  footer.querySelector('.footer-bottom > a[href="#main"]')?.remove();
  if (onContact) invitation.remove();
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
    ['main.bambu-company-page .bambu-company-principles', ['CLIENT', 'DESIGN', 'COST', 'DELIVERY']],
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
  const principles=document.querySelector('main.bambu-company-page .bambu-company-principles__heading');
  if(principles && !principles.querySelector('.bambu-slider-cue')){
    const p=document.createElement('p');
    p.className='bambu-slider-cue';
    p.textContent='Explore the four principles using the arrows.';
    principles.append(p);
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


/* BAMBU mobile navigation pilot — shared preference and contextual return.
   Existing menus, routes, desktop layouts and consent code are untouched.
   Real same-tab, same-origin link navigation only; ordinary Back still works. */
(()=>{
 const mobile=matchMedia('(max-width:700px), (max-width:950px) and (pointer:coarse)');
 if(!mobile.matches)return;
 const preference='bambu-mobile-view-v1',pending='bambu-navigation-origin-v1';
 const valid=(u)=>{try{const x=new URL(u,location.href);return x.origin===location.origin&&/^https?:$/.test(x.protocol)?x:null}catch{return null}};
 const pathKey=u=>u.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/$/,'')||'/';
 const requested=new URLSearchParams(location.search).get('view');
 let mode='cards';try{if(requested==='cards'||requested==='classic')localStorage.setItem(preference,requested);mode=localStorage.getItem(preference)||mode}catch{if(requested==='classic')mode=requested}
 let back=null;
 try{
  const saved=JSON.parse(sessionStorage.getItem(pending)||'null');
  const current=valid(location.href),to=valid(saved?.to),from=valid(saved?.from),ref=valid(document.referrer);
  if(saved&&to&&from&&ref&&current&&Date.now()-saved.time<120000&&pathKey(to)===pathKey(current)&&pathKey(from)===pathKey(ref)&&pathKey(from)!==pathKey(current)){
   history.replaceState({...history.state,bambuPrevious:{from:from.href,label:String(saved.label||'previous page').slice(0,90)}},'');
   sessionStorage.removeItem(pending);
  }
  const prior=history.state?.bambuPrevious;
  if(prior&&valid(prior.from)&&pathKey(valid(prior.from))!==pathKey(current))back=prior;
 }catch{}
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  const a=e.target.closest('a[href]');if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self')||a.closest('.bambu-view-tools'))return;
  const dest=valid(a.href),current=valid(location.href);if(!dest||!current||pathKey(dest)===pathKey(current)||/\.(pdf|zip|png|webp|jpg|jpeg|svg)$/i.test(dest.pathname))return;
  let label=document.querySelector('main h1')?.textContent.trim()||'previous page';
  if(document.documentElement.classList.contains('deck-ready')){
   const head=document.querySelector('body>header')?.getBoundingClientRect().bottom||0;
   const chapters=[...document.querySelectorAll('main.bambu-home>section[data-original-stack]')];
   const anchor=[...document.querySelectorAll('.deck-anchor')];
   let i=0;for(let j=1;j<anchor.length;j++)if(anchor[j].getBoundingClientRect().top<=head+5)i=j;
   const scene=chapters[i];if(scene?.id){current.hash=scene.id;label=['Welcome','Who we work with','Why BAMBU','Our experience','How we work','Contact'][i]||label}
  }
  try{sessionStorage.setItem(pending,JSON.stringify({from:current.href,to:dest.href,label,time:Date.now()}))}catch{}
 },{capture:true});
 function mount(){
  const menu=document.querySelector('body>header details.mobile-nav'),panel=menu?.querySelector('nav');
  if(!panel||panel.querySelector('.bambu-view-tools'))return;
  const group=document.createElement('div');group.className='bambu-view-tools';
  group.setAttribute('aria-label','Website view and return navigation');
  Object.assign(group.style,{gridColumn:'1/-1',display:'grid',gap:'4px',padding:'8px 0',borderTop:'1px solid #ffffff24',color:'#F4F3EE'});
  const link=(label,href)=>{
   const a=document.createElement('a');a.textContent=label;a.href=href;
   Object.assign(a.style,{display:'flex',alignItems:'center',minHeight:'44px',padding:'8px 4px',fontSize:'0.85rem',fontWeight:'600',lineHeight:'1.4',color:'#F4F3EE',textDecoration:'none'});
   return a;
  };
  if(back){
   const a=link('Back to '+back.label,back.from);a.dataset.bambuReturn='';
   a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;if(history.length>1){e.preventDefault();history.back()}});
   group.append(a);
  }
  const next=mode==='classic'?'cards':'classic',u=new URL(location.href);u.searchParams.set('view',next);
  const a=link(next==='classic'?'Use classic website':'Use card view',u.href);a.dataset.bambuViewToggle=next;
  a.addEventListener('click',()=>{try{localStorage.setItem(preference,next)}catch{}});
  group.append(a);
  const offices=panel.querySelector('.paired-menu-offices');panel.insertBefore(group,offices||null);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(mount),{once:true});else requestAnimationFrame(mount);
 window.addEventListener('pageshow',mount);
})();


/* BAMBU — editorial site-wide review. 8 December 2026.
   The website remains ordinary, addressable HTML. Only source-verified
   storytelling groups become vertical cards on touch-size displays. */
(()=>{
 const root=document.documentElement,main=document.querySelector('main#main');
 if(!main)return;
 const slug=location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/$/,'').split('/').pop()||'index';
 const routes=new Set(['index','tenants','landlords','agents','operators','approach','services','contact','feasibility','licence-to-alter','fit-out-guide','office-refurbishment','office-relocation','workplace-design','commercial-fit-out','construction-management','furniture-ff-e','furniture-partnership','av-technology','maintenance-aftercare','landlord-refurbishment','flexible-workspace','project-budgeting','project-programme','space-brief','lease-decision','landlord-readiness','fitout-readiness','project-glossary','working-with-bambu','material-innovation','about','team','delivery-network','journal','case-studies','journal-higher-risk-buildings','journal-introducing-bambu']);
 if(!routes.has(slug))return;
 root.classList.add('bambu-editorial-review');
 const utility=new Set(['contact','space-brief','lease-decision','landlord-readiness','fitout-readiness','project-glossary','journal-higher-risk-buildings','journal-introducing-bambu']);
 const small=matchMedia('(max-width:700px), (max-width:950px) and (pointer:coarse)');
 let mode='cards';try{mode=localStorage.getItem('bambu-mobile-view-v1')||mode}catch{}
 const request=new URLSearchParams(location.search).get('view');
 if(request==='cards'||request==='classic')mode=request;
 const deck=small.matches&&mode!=='classic'&&slug!=='index'&&!utility.has(slug);
 if(deck)root.classList.add('bambu-editorial-deck');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const selectors=[
  '.services-grid.bambu-four-capability-grid > a.service-tile',
  '.tube-stations > li',
  '.strategy-panels > article.strategy-stage',
  '.asset-roadmap > li',
  '.operator-roadmap > li',
  '.bambu-journey-steps > li',
  'article.guide-step',
  '[data-delivery-sequence] [data-phase-panel]',
  '.bambu-company-principles__grid > article',
  'main[data-study="delivery-network"] .about-articles > article'
 ];
 const routeLabels={
  services:'Discuss your workplace project',
  approach:'Start with a conversation',
  'workplace-design':'Explore your space',
  'case-studies':'Put that experience to work',
  tenants:'Discuss your next workplace',
  landlords:'Discuss your building',
  operators:'Discuss your workspace',
  agents:'Discuss a property or brief'
 };
 function enhance(){
  if(root.dataset.editorialMounted)return;root.dataset.editorialMounted='true';
  // Only decorative arrow glyphs are replaced; link text, attributes,
  // interactive controls, form actions and media remain the originals.
  for(const a of main.querySelectorAll('a.cta,a.underlink,a.text-link,a.bambu-visit-link')){
   if(a.closest('form,[role=tablist],nav,.bambu-cs-photo-track')||a.hasAttribute('download')||a.querySelector('img,video,input,button'))continue;
   const href=a.getAttribute('href');if(!href||/^(mailto:|tel:|javascript:)/i.test(href))continue;
   let url;try{url=new URL(href,location.href)}catch{continue}if(url.origin!==location.origin)continue;
   a.classList.add('editorial-action');
   if(a.classList.contains('cta'))a.classList.add('editorial-primary');
   for(const glyph of a.querySelectorAll('[aria-hidden=true]')){
    if(/^[↗→]$/.test(glyph.textContent.trim()))glyph.textContent='→';
   }
  }
  if(!deck)return;
  const header=document.querySelector('body>header');
  const groupItems=new Map();
  for(const selector of selectors){
   for(const node of main.querySelectorAll(selector)){
    if(node.closest('form,.faq-section,.bambu-cs-photo-track,[data-delivery-checklist]'))continue;
    const parent=node.parentElement;
    if(!groupItems.has(parent))groupItems.set(parent,new Set());
    groupItems.get(parent).add(node);
   }
  }
  const nested=new Set(),containers=new Set();
  for(const [parent,set] of groupItems){
   if(set.size<2)continue;
   parent.classList.add('editorial-sequence');
   for(let e=parent;e&&e!==main;e=e.parentElement){e.classList.add('editorial-story-container');containers.add(e)}
   const items=[...set];
   for(const item of items){
    item.hidden=false;item.inert=false;item.removeAttribute('data-inactive');item.removeAttribute('aria-hidden');
    if(item.getAttribute('role')==='tabpanel'){item.removeAttribute('role');item.removeAttribute('aria-labelledby')}
    if(item.getAttribute('tabindex')==='0')item.removeAttribute('tabindex');
    nested.add(item);
   }
  }
  // A page's existing hero, explanation, gallery or next-step section is
  // a card. Group wrappers keep their headings with the following sequence.
  // Do not create empty cards or split unrelated small proof points.
  const direct=[...main.children].filter(e=>e.matches('section,article,aside')&&!e.hidden&&!e.matches('.relaunch-final')&&e.querySelector('h1,h2,h3'));
  const cards=new Set(nested);
  direct.forEach(e=>{
   if(![...nested].some(n=>e.contains(n))&&!e.closest('form'))cards.add(e);
  });
  // Existing page CTA(s) and the original legal footer are retained. A
  // single final invitation is enough: use the existing last CTA if
  // present, otherwise give the original footer invitation card treatment.
  const footer=document.querySelector('body>footer.site-footer');
  const last=direct[direct.length-1];
  const isContact=a=>{try{return /\/contact(?:\.html)?\/?$/.test(new URL(a.href).pathname)}catch{return false}};
  const close=last&&[...last.querySelectorAll('a[href]')].some(isContact)&&!containers.has(last)?last:null;
  if(close)close.classList.add('editorial-closing');
  if(footer){
   footer.classList.add('editorial-route-footer');
   const invite=footer.querySelector('.bambu-footer-invite');
   const top=footer.querySelector('.footer-top'),bottom=footer.querySelector('.footer-bottom');
   if(close&&invite)invite.hidden=true;
   else if(invite){
    invite.classList.add('editorial-footer-invitation');
    const head=invite.querySelector('h2');
    // Use a contextual heading only where an existing generic invite is
    // serving as the last card; retain original description and link.
    if(head&&routeLabels[slug])head.textContent=routeLabels[slug]+'.';
   }
   if(top&&bottom){
    const info=document.createElement('details');info.className='editorial-footer-info';
    const summary=document.createElement('summary');summary.textContent='Company information, offices and privacy';
    info.append(summary);footer.append(info);info.append(top,bottom);
   }
  }
  const ordered=[...main.querySelectorAll('section,article,aside,li,a.service-tile,div[data-phase-panel]')].filter(e=>cards.has(e));
  let counter=0;
  for(const card of ordered){
   if(!card.id){let id='story-'+slug+'-'+(++counter);while(document.getElementById(id))id+='-card';card.id=id}
   card.classList.add('editorial-story-card');card.setAttribute('data-editorial-card','');
   // Service tiles and technical chapters use paper; existing photographic
   // compositions and original opening treatments are preserved.
   if(nested.has(card))card.classList.add('editorial-step-card');
  }
  // Keep independent native flow anchors for real deep links, return
  // restoration and snap positions. No duplicate IDs or DOM cloning.
  const anchors=ordered.map((card,i)=>{
   const a=document.createElement('span');a.className='editorial-flow-anchor';a.setAttribute('aria-hidden','true');card.before(a);
   card.style.setProperty('--editorial-layer',String(i+2));
   return a;
  });
  const allTop=[...main.children].filter(e=>!e.classList.contains('editorial-flow-anchor'));
  allTop.forEach((e,i)=>{if(e.classList.contains('editorial-story-container')||e.classList.contains('editorial-story-card'))e.style.setProperty('--editorial-chapter-layer',String(i+2))});
  // Existing phase labels remain explicit navigation, now to the actual
  // vertical stages. No autoplay or competing horizontal controller.
  for(const rail of main.querySelectorAll('.tube-stations')){
   const list=[...rail.children].filter(e=>e.classList.contains('editorial-story-card'));
   if(!list.length)continue;
   const section=rail.closest('section');
   const tabs=[...section.querySelectorAll('[data-phase-index]')];
   tabs.forEach((b,i)=>{
    if(!list[i])return;
    b.removeAttribute('aria-pressed');b.setAttribute('aria-controls',list[i].id);
    b.addEventListener('click',()=>go(list[i],true));
   });
  }
  let frame=0,headerHeight=0,viewport=0;
  function measure(){
   frame=0;headerHeight=Math.round(header?.getBoundingClientRect().height||0);viewport=Math.round(innerHeight);
   const available=Math.max(1,viewport-headerHeight);
   root.style.setProperty('--editorial-header',headerHeight+'px');root.style.setProperty('--editorial-viewport',viewport+'px');
   ordered.forEach(card=>card.style.setProperty('--editorial-excess',Math.max(0,card.offsetHeight-available)+'px'));
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(measure)}
  function go(card,focus=false,offset=0){
   const i=ordered.indexOf(card);if(i<0)return;
   const y=anchors[i].getBoundingClientRect().top+scrollY-(header?.getBoundingClientRect().height||0)+offset;
   window.scrollTo({top:Math.max(0,y),behavior:reduce.matches?'instant':'smooth'});
   if(focus&&!card.matches('a[href]')){card.tabIndex=-1;card.focus({preventScroll:true})}
  }
  function active(){
   const h=header?.getBoundingClientRect().bottom||0;
   let i=0;for(let j=1;j<anchors.length;j++)if(anchors[j].getBoundingClientRect().top<=h+8)i=j;
   return i;
  }
  // Each page has a small selector in the existing menu, not extra
  // persistent chrome. Use the original section titles.
  const menu=header?.querySelector('details.mobile-nav'),panel=menu?.querySelector('nav');
  if(panel&&ordered.length>1){
   const index=document.createElement('details');index.className='editorial-page-index';
   const title=document.createElement('summary');title.textContent='Explore this page';index.append(title);
   const select=document.createElement('select');select.setAttribute('aria-label','Jump to a section');
   const placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='Choose a section';select.append(placeholder);
   ordered.forEach(card=>{
    const name=card.querySelector('h1,h2,h3,.bambu-route-summary strong,.bambu-route-kicker')?.textContent.trim()||card.getAttribute('aria-label')||card.id;
    const o=document.createElement('option');o.value=card.id;o.textContent=name.slice(0,110);select.append(o);
   });
   index.append(select);select.addEventListener('change',()=>{
    const card=ordered.find(c=>c.id===select.value);if(!card)return;
    menu.open=false;index.open=false;select.value='';requestAnimationFrame(()=>go(card,true));
   });
   panel.insertBefore(index,panel.querySelector('.bambu-view-tools,.paired-menu-offices')||null);
  }
  // Preserve exact case/project gallery position and vertical card on Back.
  const rails=[...main.querySelectorAll('.bambu-cs-rail,.bambu-cs-photo-track,.bambu-pager-rail,.bambu-rhythm-rail,#occupier-tech-rail')].filter(r=>!r.classList.contains('editorial-sequence'));
  function save(){
   if(!ordered.length)return;
   const i=active(),h=header?.getBoundingClientRect().bottom||0;
   const state={id:ordered[i].id,offset:Math.max(0,Math.round(h-anchors[i].getBoundingClientRect().top)),rails:rails.map(r=>Math.round(r.scrollLeft))};
   try{history.replaceState({...history.state,bambuEditorialState:state},'')}catch{}
  }
  main.addEventListener('click',e=>{if(e.target.closest('a[href]'))save()},true);
  window.addEventListener('pagehide',save);
  if('ResizeObserver'in window){const observer=new ResizeObserver(schedule);ordered.forEach(c=>observer.observe(c));if(header)observer.observe(header)}
  window.addEventListener('resize',schedule,{passive:true});window.visualViewport?.addEventListener('resize',schedule,{passive:true});
  document.fonts?.ready.then(schedule);
  main.addEventListener('focusin',e=>{
   const card=e.target.closest('.editorial-story-card');if(!card||e.target===card||reduce.matches)return;
   const r=e.target.getBoundingClientRect(),x=Math.max(1,Math.min(innerWidth-1,r.left+r.width/2)),y=Math.max(headerHeight+1,Math.min(innerHeight-1,r.top+r.height/2));
   if(r.top<headerHeight-2||r.bottom>innerHeight+2||!card.contains(document.elementFromPoint(x,y))){
    const i=ordered.indexOf(card);if(i>=0)window.scrollTo({top:Math.max(0,anchors[i].getBoundingClientRect().top+scrollY-headerHeight+Math.max(0,r.top-card.getBoundingClientRect().top-(viewport-headerHeight)+r.height+12)),behavior:'instant'});
   }
  });
  root.classList.add('editorial-deck-ready');measure();
  const nav=performance.getEntriesByType?.('navigation')[0],state=history.state?.bambuEditorialState;
  if(nav?.type==='back_forward'&&state){
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    rails.forEach((r,i)=>{if(Number.isFinite(state.rails?.[i]))r.scrollLeft=state.rails[i]});
    const card=ordered.find(c=>c.id===state.id);
    if(card){const i=ordered.indexOf(card);window.scrollTo({top:Math.max(0,anchors[i].getBoundingClientRect().top+scrollY-headerHeight+Math.max(0,Math.min(card.offsetHeight-1,Number(state.offset)||0))),behavior:'instant'})}
   }));
  }else if(location.hash){
   const id=decodeURIComponent(location.hash.slice(1)),target=document.getElementById(id),card=target?.closest('.editorial-story-card');
   if(card&&target===card)requestAnimationFrame(()=>go(card));
  }
  // The card layout is designed for the initial viewport. Changing
  // across the touch/desktop breakpoint is a clean mode reload with
  // the current content anchor, not a partially transformed layout.
  // Do not reload during small visual-viewport or browser toolbar changes.
  small.addEventListener('change',e=>{
   if(e.matches||!ordered.length)return;
   save();const u=new URL(location.href);u.hash=ordered[active()]?.id||'';location.replace(u.href);
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(enhance),{once:true});else requestAnimationFrame(enhance);
})();
