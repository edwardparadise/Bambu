'use strict';

// Responsive styles and sliders are linked in the HTML head to avoid late reflow.

// BAMBU navigation v3: identical information architecture across every page.
// Built before event handlers attach, so all groups work on touch and keyboard.
(() => {
  const desktop=document.querySelector('header .desktop-nav');
  const mobile=document.querySelector('header .mobile-nav > nav');
  if(!desktop || !mobile) return;
  // Seven direct destinations. The pages themselves explain their related services.
  document.documentElement.classList.add('bambu-simple-menu');
  const groups=[
    {id:'about',name:'About us',href:'/about',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'experience',name:'Our experience',href:'/case-studies',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'services',name:'Our services',href:'/services',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'approach',name:'How we work',href:'/approach',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
    {id:'clients',name:'Who we work with',href:'/#bambu-approach',desktopClass:'bambu-nav-cases',mobileClass:'bambu-mobile-cases'},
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
    addPrivacyLink(document.querySelector('body>header details.mobile-nav>nav'));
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
  const u=new URL(location.href);
  const detail=u.searchParams.get('detail')==='1'||(u.hash.startsWith('#pitch-source-'));
  const next=mode==='classic'||detail?'cards':'classic';
  u.searchParams.delete('detail');u.searchParams.set('view',next);
  if(u.hash.startsWith('#pitch-')||(next==='cards'&&detail))u.hash='';
  const a=link(next==='classic'?'Classic website':'Card view',u.href);a.dataset.bambuViewToggle=next;
  a.addEventListener('click',()=>{try{localStorage.setItem(preference,next)}catch{}});
  group.append(a);
  const offices=panel.querySelector('.paired-menu-offices');panel.insertBefore(group,offices||null);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(mount),{once:true});else requestAnimationFrame(mount);
 window.addEventListener('pageshow',mount);
})();


/* BAMBU editorial presentation — curated mobile pitch. Desktop and classic
   keep the original source, including technical content, forms and URLs. */
(()=>{
 const root=document.documentElement,main=document.querySelector('main#main');
 if(!main)return;
 const slug=location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/$/,'').split('/').pop()||'index';
 const routes=new Set(['index','tenants','landlords','agents','operators','approach','services','contact','feasibility','licence-to-alter','fit-out-guide','office-refurbishment','office-relocation','workplace-design','commercial-fit-out','construction-management','furniture-ff-e','furniture-partnership','av-technology','maintenance-aftercare','landlord-refurbishment','flexible-workspace','project-budgeting','project-programme','space-brief','lease-decision','landlord-readiness','fitout-readiness','project-glossary','working-with-bambu','material-innovation','about','team','delivery-network','journal','case-studies','journal-higher-risk-buildings','journal-introducing-bambu','privacy']);
 if(!routes.has(slug))return;
 root.classList.add('bambu-editorial-review');
 function enhance(){
  root.dataset.editorialMounted='true';
  for(const a of main.querySelectorAll('a.cta,a.underlink,a.text-link,a.bambu-visit-link')){
   if(a.closest('form,[role=tablist],nav,.bambu-cs-photo-track')||a.hasAttribute('download')||a.querySelector('img,video,input,button'))continue;
   const href=a.getAttribute('href');if(!href||/^(mailto:|tel:|javascript:)/i.test(href))continue;
   let url;try{url=new URL(href,location.href)}catch{continue}if(url.origin!==location.origin)continue;
   a.classList.add('editorial-action');if(a.classList.contains('cta'))a.classList.add('editorial-primary');
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance,{once:true});else enhance();
})();

(()=>{
 const plans={
 "services": [
  {
   "title": "From the first brief to handover.",
   "lead": "Office fit-outs, refurbishments, Cat A+ works and workplace design. One coordinated appointment, with scope and responsibilities agreed from the start.",
   "rows": [
    [
     "Find the right fit",
     "Choose the service that best suits the building, the brief and where you are in the process."
    ]
   ],
   "links": [
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/services.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Workplace design.",
   "lead": "Test the brief before committing to a space. Develop a workplace that suits the people, the building and the commercial requirements.",
   "rows": [
    [
     "Strategy & test fits",
     "Compare layouts, capacity, feasibility and cost."
    ],
    [
     "Concept & technical design",
     "Coordinate materials, furniture, building services and approvals."
    ]
   ],
   "links": [
    [
     "Explore workplace design",
     "/workplace-design"
    ]
   ],
   "source": "Workplace Design",
   "art": null
  },
  {
   "title": "Office fit-out & refurbishment.",
   "lead": "Deliver the agreed design through a coordinated programme, including work in occupied buildings.",
   "rows": [
    [
     "Fit-out",
     "Cat B works, specialist trades, procurement and construction."
    ],
    [
     "Refurbishment",
     "Plan upgrades and reconfiguration around the way the workplace operates."
    ]
   ],
   "links": [
    [
     "Explore fit-out delivery",
     "/commercial-fit-out"
    ],
    [
     "Occupied office refurbishment",
     "/office-refurbishment"
    ]
   ],
   "source": "Office Fit-Out & Refurbishment",
   "art": null
  },
  {
   "title": "Landlord & Cat A+ works.",
   "lead": "Prepare existing office space for the next letting. Compare essential repairs, Cat A, Cat A+ and targeted improvements.",
   "rows": [
    [
     "Investment",
     "Prioritise works against condition, cost and the intended occupier."
    ],
    [
     "Letting proposition",
     "Coordinate layouts, specifications and the programme with the agent."
    ]
   ],
   "links": [
    [
     "Explore landlord works",
     "/landlord-refurbishment"
    ]
   ],
   "source": "Landlord & Cat A+ Works",
   "art": null
  },
  {
   "title": "Furniture & finishes.",
   "lead": "Select furniture, finishes and joinery around the workplace, its technical requirements and the agreed budget.",
   "rows": [
    [
     "Work settings",
     "Task seating, desks, meeting rooms and breakout spaces."
    ],
    [
     "Coordination",
     "Review samples, power, data, installation access and procurement."
    ]
   ],
   "links": [
    [
     "Explore furniture & finishes",
     "/furniture-ff-e"
    ],
    [
     "Materials & specification",
     "/material-innovation"
    ]
   ],
   "source": "Furniture & finishes",
   "art": null
  },
  {
   "title": "Design and delivery, connected.",
   "lead": "Agree the scope, cost reporting, programme and specialist responsibilities before work begins.",
   "rows": [
    [
     "Construction management",
     "Defined packages, interfaces and accountable coordination."
    ],
    [
     "AV & technology",
     "Meeting-room systems and workplace infrastructure."
    ],
    [
     "Aftercare",
     "Commissioning, handover and ongoing support."
    ]
   ],
   "links": [
    [
     "Construction management",
     "/construction-management"
    ],
    [
     "AV & technology",
     "/av-technology"
    ],
    [
     "Maintenance & aftercare",
     "/maintenance-aftercare"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Design and delivery, connected.",
   "art": null
  }
 ],
 "approach": [
  {
   "title": "Think freely. Build intelligently.",
   "lead": "We test design, cost, approvals and buildability together before the key decisions are fixed.",
   "rows": [
    [
     "One accountable conversation",
     "People, design, commercial decisions and construction inform the same brief."
    ]
   ],
   "links": [
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/approach.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Understand & plan.",
   "lead": "Agree how your people work and what the building allows. Compare layouts, building suitability, budget and programme before committing.",
   "rows": [
    [
     "Understand",
     "Agree the brief, decision owners and what the workplace must achieve."
    ],
    [
     "Plan",
     "Check feasibility, lease milestones, services, approvals and cost."
    ]
   ],
   "links": [
    [
     "Feasibility & test fits",
     "/feasibility"
    ],
    [
     "Project budgeting",
     "/project-budgeting"
    ]
   ],
   "source": "Five connected phases. One accountable conversation.",
   "art": null
  },
  {
   "title": "Design & coordinate.",
   "lead": "Develop a concept that works for the people using the space and for the realities of the building.",
   "rows": [
    [
     "Design",
     "Coordinate the layout, materials, furniture and technical services."
    ],
    [
     "Early clarity",
     "Review approvals, procurement and buildability while decisions can still change."
    ]
   ],
   "links": [
    [
     "Workplace design",
     "/workplace-design"
    ],
    [
     "Materials & specification",
     "/material-innovation"
    ],
    [
     "Licence to Alter",
     "/licence-to-alter"
    ]
   ],
   "source": "Design",
   "art": null
  },
  {
   "title": "Deliver & support.",
   "lead": "Coordinate procurement, construction, cost and quality, with a clear plan for opening and the life of the workplace afterwards.",
   "rows": [
    [
     "Deliver",
     "Agree scope, specialist responsibilities, reporting and change control."
    ],
    [
     "Support",
     "Plan commissioning, handover, defects and future adaptations."
    ]
   ],
   "links": [
    [
     "Construction management",
     "/construction-management"
    ],
    [
     "Delivery network",
     "/delivery-network"
    ],
    [
     "Project programme",
     "/project-programme"
    ]
   ],
   "source": "Deliver",
   "art": {
    "src": "/assets/visuals/bambu-site-coordination-plain-hd.webp",
    "alt": "Site coordination in a workplace under construction",
    "caption": "Illustrative site coordination image",
    "kind": "photo"
   }
  },
  {
   "title": "A clearer way forward.",
   "lead": "Whether you are comparing options or preparing to start on site, establish the next decision and the information needed to make it.",
   "rows": [
    [
     "Practical guidance",
     "Understand budgets, programme, landlord approvals and the steps from first look to first day."
    ]
   ],
   "links": [
    [
     "Fit-out planning guide",
     "/fit-out-guide"
    ],
    [
     "Working with BAMBU",
     "/working-with-bambu"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "A clearer route from idea to delivery.",
   "art": null
  }
 ],
 "tenants": [
  {
   "title": "Let's get to know how you work.",
   "lead": "Stay, move or refurbish with a clear understanding of the options. Bring layout, cost, approvals and delivery into one practical plan.",
   "rows": [
    [
     "Start with your people",
     "How you meet, focus and collaborate shapes the workplace brief."
    ]
   ],
   "links": [
    [
     "Start an occupier brief",
     "/space-brief"
    ],
    [
     "Discuss your workplace",
     "/contact?type=Office%20refurbishment"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/visuals/cult-audience/occupier-office.webp",
    "alt": "Contemporary workplace setting",
    "caption": "Furniture imagery: Cult Furniture",
    "kind": "photo"
   }
  },
  {
   "title": "Find the right space.",
   "lead": "Compare staying, moving and refurbishing before making a commitment.",
   "rows": [
    [
     "People & space",
     "Headcount, working patterns, meeting demand and accessibility."
    ],
    [
     "Feasibility",
     "Test layouts, building services, cost, lease dates and approvals."
    ]
   ],
   "links": [
    [
     "Workplace design",
     "/workplace-design"
    ],
    [
     "Lease decision",
     "/lease-decision"
    ],
    [
     "Office feasibility",
     "/feasibility"
    ]
   ],
   "source": "Start with the space you need, and the building you have.",
   "art": null
  },
  {
   "title": "Resolve the technical detail.",
   "lead": "Bring the building systems and the workplace design into the same conversation.",
   "rows": [
    [
     "Digital & environmental",
     "Fibre, networks, AV, cooling, fresh air and lighting."
    ],
    [
     "Approvals & safety",
     "Landlord consent, building control, fire safety, testing and commissioning."
    ],
    [
     "Standards",
     "Coordinate relevant assessment targets with specialist assessors."
    ]
   ],
   "links": [
    [
     "AV & technology",
     "/av-technology"
    ],
    [
     "Licence to Alter",
     "/licence-to-alter"
    ]
   ],
   "source": "The details that keep your project moving.",
   "art": null
  },
  {
   "title": "From brief to opening day.",
   "lead": "Coordinate design, procurement, specialist trades, cost, programme and the handover.",
   "rows": [
    [
     "A practical plan",
     "Resolve constraints before fixing scope and programme."
    ],
    [
     "An agreed next step",
     "A building walk and an initial discussion can help identify what is needed."
    ]
   ],
   "links": [
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ],
    [
     "Fit-out planning guide",
     "/fit-out-guide"
    ],
    [
     "Discuss your workplace",
     "/contact?type=Office%20refurbishment"
    ]
   ],
   "source": "Let's review your workplace.",
   "art": null
  }
 ],
 "landlords": [
  {
   "title": "Prepare your asset for its next occupier.",
   "lead": "Prioritise investment against the condition of the floor, the intended occupier and the letting strategy.",
   "rows": [
    [
     "Compare the options",
     "Essential repairs, Cat A, Cat A+ and targeted refurbishment."
    ]
   ],
   "links": [
    [
     "Start a landlord brief",
     "/landlord-readiness"
    ],
    [
     "Discuss your property",
     "/contact?type=Landlord%20refurbishment"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/visuals/cult-audience/landlord-lounge.webp",
    "alt": "Contemporary commercial lounge setting",
    "caption": "Furniture imagery: Cult Furniture",
    "kind": "photo"
   }
  },
  {
   "title": "Know where investment will matter.",
   "lead": "Understand the building before committing to a specification or programme.",
   "rows": [
    [
     "Review the asset",
     "Existing services, equipment condition, lease obligations identified by advisers and survey needs."
    ],
    [
     "Set the budget",
     "Agree priorities, cost range and target occupiers."
    ],
    [
     "Choose the works",
     "Compare essential works and optional upgrades, with approvals and lead times."
    ]
   ],
   "links": [
    [
     "Explore landlord refurbishment",
     "/landlord-refurbishment"
    ],
    [
     "Feasibility",
     "/feasibility"
    ]
   ],
   "source": "Know where investment will make a difference.",
   "art": null
  },
  {
   "title": "Coordinate the building and the brief.",
   "lead": "Bring the technical assessment, design and commercial decisions together.",
   "rows": [
    [
     "Building condition",
     "Assess equipment and available records; consider reuse and upgrades with specialists."
    ],
    [
     "Design & services",
     "Layouts, finishes, lighting, connectivity and technical interfaces."
    ],
    [
     "Approvals & delivery",
     "Agree scope, access, Licence to Alter, procurement and handover."
    ]
   ],
   "links": [
    [
     "Licence to Alter",
     "/licence-to-alter"
    ],
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ]
   ],
   "source": "Seven services. One clearer letting proposition.",
   "art": null
  },
  {
   "title": "Give the market clarity.",
   "lead": "Give agents and occupiers credible plans, specifications and an indicative programme rather than commitments that have not been agreed.",
   "rows": [
    [
     "Plans & visuals",
     "Test fits and clearly labelled visual material."
    ],
    [
     "Cost options",
     "Essential works, targeted enhancements and optional upgrades."
    ],
    [
     "Delivery plan",
     "Agreed scope, approval assumptions and indicative milestones."
    ]
   ],
   "links": [
    [
     "Support for agents",
     "/agents"
    ],
    [
     "Landlord readiness",
     "/landlord-readiness"
    ],
    [
     "Discuss your property",
     "/contact?type=Landlord%20refurbishment"
    ]
   ],
   "source": "A clearer letting package.",
   "art": null
  }
 ],
 "agents": [
  {
   "title": "Show a prospect how the space could work.",
   "lead": "Give prospective occupiers a clearer basis for comparing buildings. Test the brief against the floorplate and clarify the landlord's offer.",
   "rows": [
    [
     "What fits?",
     "Headcount, desks, meeting rooms, circulation and the team's working pattern."
    ]
   ],
   "links": [
    [
     "Start an agent brief",
     "/contact?role=agent#project-brief"
    ],
    [
     "Workplace design",
     "/workplace-design"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/visuals/cult-audience/agent-meeting.webp",
    "alt": "Meeting setting in a commercial interior",
    "caption": "Furniture imagery: Cult Furniture",
    "kind": "photo"
   }
  },
  {
   "title": "Give the viewing a working brief.",
   "lead": "Put the occupier's requirements alongside the landlord's proposed works.",
   "rows": [
    [
     "Who provides what?",
     "Record what is included, what needs pricing and who can confirm it."
    ],
    [
     "What will it take?",
     "Use an annotated plan, indicative costs and a programme; identify access, services and approval assumptions."
    ]
   ],
   "links": [
    [
     "Landlord works",
     "/landlords"
    ],
    [
     "Fit-out feasibility",
     "/feasibility"
    ],
    [
     "Discuss a property or brief",
     "/contact?role=agent#project-brief"
    ]
   ],
   "source": "Give the viewing a working brief.",
   "art": null
  }
 ],
 "operators": [
  {
   "title": "Make the workplace work commercially.",
   "lead": "Assess potential sites before lease commitment. Match capacity, amenities, services and capital costs to the operating model.",
   "rows": [
    [
     "Live centres",
     "Plan works around members and ongoing operations."
    ]
   ],
   "links": [
    [
     "Discuss a potential site",
     "/contact?type=Flexible%20workspace"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/visuals/cult-audience/operator-cafe.webp",
    "alt": "Shared amenity setting in a workspace",
    "caption": "Furniture imagery: Cult Furniture",
    "kind": "photo"
   }
  },
  {
   "title": "Test the operating model.",
   "lead": "Compare the floorplate, intended desk mix and shared spaces against the commercial assumptions.",
   "rows": [
    [
     "Private offices & amenities",
     "Test usable capacity, circulation, meeting rooms, kitchens and lounges."
    ],
    [
     "Building services",
     "Review mechanical and electrical condition, power, connectivity and cooling with specialists."
    ]
   ],
   "links": [
    [
     "Flexible workspace",
     "/flexible-workspace"
    ],
    [
     "Explore feasibility",
     "/feasibility"
    ]
   ],
   "source": "Does the floorplate support the operating model?",
   "art": null
  },
  {
   "title": "From acquisition to opening.",
   "lead": "Work with the landlord, agent and operator to clarify what the proposed site will require.",
   "rows": [
    [
     "Lease & scope",
     "Review landlord works, approval assumptions and programme implications with advisers."
    ],
    [
     "Design & build",
     "Coordinate the agreed scheme, procurement, fit-out and handover around the operating plan."
    ]
   ],
   "links": [
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ],
    [
     "Project programme",
     "/project-programme"
    ]
   ],
   "source": "From capacity assumptions to a workable delivery plan.",
   "art": null
  },
  {
   "title": "Compare the proposition.",
   "lead": "More private offices or more shared amenity? Compare capacity, costs, member experience and opening programme against the actual building.",
   "rows": [
    [
     "A considered investment",
     "Review maintenance, durability and the ability to adapt over time."
    ]
   ],
   "links": [
    [
     "Explore operator experience",
     "/case-studies#experience-operators"
    ],
    [
     "Discuss a potential site",
     "/contact?type=Flexible%20workspace"
    ]
   ],
   "source": "Compare the operating model.",
   "art": null
  }
 ],
 "workplace-design": [
  {
   "title": "What are you planning?",
   "lead": "Compare the options before committing to a space. Set the brief around the people, the building and the commercial requirements.",
   "rows": [
    [
     "Occupiers & landlords",
     "Staying, moving, refurbishing or preparing a fitted suite."
    ],
    [
     "Agents & operators",
     "Test capacity, indicative budgets, suite mix and amenities."
    ]
   ],
   "links": [
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/strategy-design-sketch.webp",
    "alt": "",
    "caption": "Illustrative BAMBU design study",
    "kind": "sketch"
   }
  },
  {
   "title": "Brief & feasibility.",
   "lead": "Establish what the workplace must achieve, then test the options.",
   "rows": [
    [
     "People & commercial brief",
     "Headcount, attendance, accessibility, budget, lease dates and decision owners."
    ],
    [
     "Building suitability",
     "Test fits, power, ventilation, survey needs, approvals and programme."
    ],
    [
     "Output",
     "An agreed brief, options appraisal, outline costs and programme."
    ]
   ],
   "links": [
    [
     "Feasibility & test fits",
     "/feasibility"
    ],
    [
     "Space brief",
     "/space-brief"
    ]
   ],
   "source": "Agree what the workplace needs to do",
   "art": null
  },
  {
   "title": "Concept & coordination.",
   "lead": "Develop the look and feel and coordinate the technical requirements before design sign-off.",
   "rows": [
    [
     "Concept",
     "Layouts, materials, furniture, cost and accessibility."
    ],
    [
     "Specialists",
     "Lighting, ventilation, power, data, AV, acoustics, fire systems and access control."
    ],
    [
     "Output",
     "Agreed concept and coordinated design package, with approvals and changes tracked."
    ]
   ],
   "links": [
    [
     "Materials & specification",
     "/material-innovation"
    ],
    [
     "AV & technology",
     "/av-technology"
    ]
   ],
   "source": "Agree the concept and coordinate the design",
   "art": null
  },
  {
   "title": "Ready to start on site.",
   "lead": "Align approvals, procurement and mobilisation with a credible programme.",
   "rows": [
    [
     "Permissions & orders",
     "Landlord and statutory routes, lead times and agreed release dates."
    ],
    [
     "Site readiness",
     "Access, insurance, protection, phasing and construction arrangements."
    ],
    [
     "Output",
     "Pre-start programme, procurement schedule and clear decision owners."
    ]
   ],
   "links": [
    [
     "Licence to Alter",
     "/licence-to-alter"
    ],
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Clear the conditions for starting on site",
   "art": null
  }
 ],
 "commercial-fit-out": [
  {
   "title": "Built around the way you work.",
   "lead": "Coordinate design, trades, building services and furniture under an agreed scope, cost and programme.",
   "rows": [
    [
     "The opening day",
     "Work backwards from occupation, allowing for commissioning, cleaning and move-in."
    ]
   ],
   "links": [
    [
     "Discuss a fit-out",
     "/contact?type=Commercial%20fit-out"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/commercial-fit-out.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Agree the lead-in.",
   "lead": "Set the brief, scope, budget and opening date before fixing the site start.",
   "rows": [
    [
     "Pre-start",
     "Surveys, approvals, access, responsibilities and commercial baseline."
    ],
    [
     "Procurement",
     "Release coordinated joinery, glazing, furniture, lighting and equipment against lead times."
    ]
   ],
   "links": [
    [
     "Project programme",
     "/project-programme"
    ],
    [
     "Project budgeting",
     "/project-budgeting"
    ]
   ],
   "source": "Agree the lead-in",
   "art": null
  },
  {
   "title": "Build in a coordinated sequence.",
   "lead": "Set the site up properly, then coordinate specialist trades and interfaces against the agreed programme.",
   "rows": [
    [
     "Mobilisation",
     "Access, protection, welfare, logistics and existing building condition."
    ],
    [
     "Delivery",
     "Trade sequence, concealed works inspections, progress reports, cost and quality."
    ],
    [
     "Change",
     "Record variations, forecast cost and programme impacts."
    ]
   ],
   "links": [
    [
     "Construction management",
     "/construction-management"
    ]
   ],
   "source": "Build in a coordinated sequence",
   "art": null
  },
  {
   "title": "Finish, test and open.",
   "lead": "Coordinate furniture, AV, IT and the move-in plan alongside progressive snagging and inspection.",
   "rows": [
    [
     "Quality & readiness",
     "Close out defects, coordinate systems and check room readiness."
    ],
    [
     "Handover",
     "Commissioning records, certificates, manuals, warranties, training and aftercare."
    ]
   ],
   "links": [
    [
     "Furniture & finishes",
     "/furniture-ff-e"
    ],
    [
     "Maintenance & aftercare",
     "/maintenance-aftercare"
    ]
   ],
   "source": "Commission, hand over and open",
   "art": null
  },
  {
   "title": "Clear scope. Clear accountability.",
   "lead": "Agree the appointment, procurement route and contractual responsibilities before delivery.",
   "rows": [
    [
     "Delivery route",
     "Design and build or defined construction management packages, with agreed reporting and change control."
    ]
   ],
   "links": [
    [
     "Our experience",
     "/case-studies"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Clear scope. Clear accountability.",
   "art": null
  }
 ],
 "construction-management": [
  {
   "title": "One programme. Many moving parts.",
   "lead": "Define specialist packages, responsibilities and programme interfaces before work starts.",
   "rows": [
    [
     "The appointment",
     "Construction management is distinct from a single design-and-build contract. Agree responsibilities and contractual risk."
    ]
   ],
   "links": [
    [
     "Discuss construction management",
     "/contact?type=Office%20fit-out"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/construction-management.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Plan & coordinate.",
   "lead": "Build a programme around actual dependencies and make the interfaces visible.",
   "rows": [
    [
     "Package planning",
     "Define scopes, exclusions, decision owners, procurement and milestones."
    ],
    [
     "Site coordination",
     "Resolve trade junctions, access, deliveries, safety and inspections."
    ]
   ],
   "links": [
    [
     "Delivery network",
     "/delivery-network"
    ],
    [
     "Project programme",
     "/project-programme"
    ]
   ],
   "source": "Plan the work",
   "art": null
  },
  {
   "title": "Control change. Close out properly.",
   "lead": "Record scope changes, cost and programme impacts before revised instructions are acted on.",
   "rows": [
    [
     "Commercial reporting",
     "Track quotations, variations, approved instructions and forecast exposure."
    ],
    [
     "Completion",
     "Coordinate inspections, commissioning, records, warranties and commercial close-out."
    ]
   ],
   "links": [
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ],
    [
     "Working with BAMBU",
     "/working-with-bambu"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Track change",
   "art": null
  }
 ],
 "furniture-ff-e": [
  {
   "title": "Furniture that makes the workplace.",
   "lead": "Select, coordinate and install task seating, desks, collaborative furniture and bespoke joinery to suit the workplace.",
   "rows": [
    [
     "Work settings",
     "Consider individual work, meetings, storage, focus and breakout spaces."
    ]
   ],
   "links": [
    [
     "Discuss furniture & FF&E",
     "/contact?type=Furniture%20and%20FF%26E"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/furniture-materials.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Beautiful furniture. Properly specified.",
   "lead": "Review how the furniture will be used and how it performs, not just how it looks.",
   "rows": [
    [
     "Performance",
     "Ergonomics, durability, cleaning, fire requirements and warranties."
    ],
    [
     "Selection",
     "Dimensions, finishes, samples, cost, availability and lead times."
    ]
   ],
   "links": [
    [
     "Materials & specification",
     "/material-innovation"
    ]
   ],
   "source": "Review specifications",
   "art": null
  },
  {
   "title": "Coordinate, install and hand over.",
   "lead": "Integrate furniture with power, data, lighting, circulation and construction before releasing orders.",
   "rows": [
    [
     "Interfaces",
     "Clearances, door swings, floor boxes, lifts and delivery access."
    ],
    [
     "Installation",
     "Delivery slots, assembly, protection, damage checks, care information and inventory."
    ]
   ],
   "links": [
    [
     "AV & technology",
     "/av-technology"
    ],
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Coordinate the interfaces",
   "art": null
  }
 ],
 "av-technology": [
  {
   "title": "Technology that belongs in the room.",
   "lead": "Plan conferencing, displays, sound, controls and connectivity alongside the architecture.",
   "rows": [
    [
     "User experience",
     "Start with how rooms are booked and used, hybrid meetings, visibility and simple controls."
    ]
   ],
   "links": [
    [
     "Discuss workplace AV",
     "/contact?type=AV%20and%20workplace%20technology"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/av-meeting-room.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Make the infrastructure work.",
   "lead": "Coordinate connectivity, cabling, comms spaces, power and Wi-Fi with the appropriate specialists.",
   "rows": [
    [
     "Building interfaces",
     "Ceiling space, acoustic conditions, lighting, cooling and containment."
    ],
    [
     "Integrated design",
     "Displays, cameras, microphones, speakers and controls aligned with sightlines, furniture and room layouts."
    ]
   ],
   "links": [
    [
     "Workplace design",
     "/workplace-design"
    ],
    [
     "Furniture & finishes",
     "/furniture-ff-e"
    ]
   ],
   "source": "Check the infrastructure",
   "art": null
  },
  {
   "title": "Test before handover.",
   "lead": "Agree integrated testing, user training and handover records with the client and specialist teams.",
   "rows": [
    [
     "Room readiness",
     "Calls, content sharing, audio, camera views, booking, network and control interfaces."
    ],
    [
     "User support",
     "Quick-start guidance, support contacts and outstanding issue tracking."
    ]
   ],
   "links": [
    [
     "Our experience",
     "/case-studies#case-havas"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Test before handover",
   "art": null
  }
 ],
 "landlord-refurbishment": [
  {
   "title": "Spend where the next occupier will notice.",
   "lead": "Compare essential repairs, Cat A and Cat A+ works against the target occupier and letting strategy.",
   "rows": [
    [
     "Assess the asset",
     "Condition information, existing services, market requirements and constraints."
    ]
   ],
   "links": [
    [
     "Discuss landlord works",
     "/contact?type=Landlord%20refurbishment"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/landlord-refurbishment.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Invest where it matters.",
   "lead": "Distinguish essential work from market-facing improvements and optional enhancements.",
   "rows": [
    [
     "Essential works",
     "Defects, required repairs and services needing further assessment."
    ],
    [
     "Targeted upgrade",
     "Finishes, lighting or services justified by the brief."
    ],
    [
     "Cat A+",
     "An agreed fitted-office proposition, tested against budget and letting priorities."
    ]
   ],
   "links": [
    [
     "Landlord readiness",
     "/landlord-readiness"
    ],
    [
     "Project budgeting",
     "/project-budgeting"
    ]
   ],
   "source": "Compare investment options",
   "art": null
  },
  {
   "title": "Coordinate the design and letting proposition.",
   "lead": "Develop layouts, finishes, lighting and technical proposals around the agreed strategy.",
   "rows": [
    [
     "Delivery readiness",
     "Specification, procurement, approvals, phasing and existing services."
    ],
    [
     "Agent information",
     "Indicative plans, sample finishes, clearly labelled visuals and scope assumptions."
    ]
   ],
   "links": [
    [
     "Support for agents",
     "/agents"
    ],
    [
     "Landlord services",
     "/landlords"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Support marketing",
   "art": null
  }
 ],
 "working-with-bambu": [
  {
   "title": "A practical relationship from day one.",
   "lead": "Agree the point of contact, scope, reporting and change-control arrangements from the start.",
   "rows": [
    [
     "Know the building",
     "Test the floorplate, services, lease and practical constraints."
    ],
    [
     "Set the budget",
     "Agree scope, allowances, priorities and unknowns."
    ]
   ],
   "links": [
    [
     "Feasibility",
     "/feasibility"
    ],
    [
     "Project budgeting",
     "/project-budgeting"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/working-with-bambu.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Resolve the detail. Bring it to life.",
   "lead": "Develop the coordinated design and plan the approvals and procurement before delivering the fit-out.",
   "rows": [
    [
     "Design & approvals",
     "Layout, finishes, services, landlord submissions and technical reviews."
    ],
    [
     "Delivery & aftercare",
     "Specialist trades, programme, quality, commissioning, documents and support."
    ]
   ],
   "links": [
    [
     "Workplace design",
     "/workplace-design"
    ],
    [
     "Licence to Alter",
     "/licence-to-alter"
    ],
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ],
    [
     "Maintenance & aftercare",
     "/maintenance-aftercare"
    ]
   ],
   "source": "From first look to first day.",
   "art": null
  },
  {
   "title": "Know where decisions stand.",
   "lead": "Every appointment is different. Agree responsibilities, deliverables and reporting format at the outset.",
   "rows": [
    [
     "Progress",
     "Milestones, upcoming decisions and programme risks."
    ],
    [
     "Commercial",
     "Scope, allowances, variations and forecast cost."
    ],
    [
     "Quality",
     "Inspections, issues, commissioning and handover records."
    ]
   ],
   "links": [
    [
     "Project programme",
     "/project-programme"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Know where decisions stand.",
   "art": null
  }
 ],
 "delivery-network": [
  {
   "title": "Specialists where they matter.",
   "lead": "One coordinated plan, with the specialist team selected around the agreed scope.",
   "rows": [
    [
     "Select for capability",
     "Technical experience, resources, programme fit, insurance and relevant competence."
    ]
   ],
   "links": [
    [
     "Discuss your project",
     "/contact?type=Office%20fit-out"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/delivery-network.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Coordinate the interfaces.",
   "lead": "The glazed partition, ceiling, joinery and AV package all need to work together.",
   "rows": [
    [
     "Defined scope",
     "Select mechanical, electrical, partitions, glazing, furniture, flooring and other packages to suit the project."
    ],
    [
     "Clear accountability",
     "Agree contractual responsibilities, design information, sequence, approvals and change control."
    ]
   ],
   "links": [
    [
     "Construction management",
     "/construction-management"
    ],
    [
     "Project programme",
     "/project-programme"
    ]
   ],
   "source": "Interfaces are where projects succeed or fail.",
   "art": null
  },
  {
   "title": "Quality that can be checked.",
   "lead": "Coordinate specifications, samples, inspections and commissioning where relevant, with an organised handover.",
   "rows": [
    [
     "A network that can evolve",
     "Consider suitable new products and specialist techniques against technical evidence, installation methods and long-term support."
    ]
   ],
   "links": [
    [
     "Materials & specification",
     "/material-innovation"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Quality that can be checked.",
   "art": null
  }
 ],
 "material-innovation": [
  {
   "title": "Finishes with a purpose.",
   "lead": "A palette shaped around the character, performance, cost, maintenance and installation requirements of the workplace.",
   "rows": [
    [
     "Set priorities",
     "Consider what can be retained or reused before specifying new materials."
    ]
   ],
   "links": [
    [
     "Discuss a specification",
     "/contact?type=Office%20fit-out"
    ]
   ],
   "source": "",
   "art": {
    "src": "/assets/studies/pencil-heroes/material-innovation.webp",
    "alt": "",
    "caption": "Illustrative BAMBU study",
    "kind": "sketch"
   }
  },
  {
   "title": "Specify with evidence.",
   "lead": "Compare physical samples and technical data, not just images.",
   "rows": [
    [
     "Materials",
     "Colour, texture, cleaning, durability, lead times and compatibility."
    ],
    [
     "Coordination",
     "Refine the palette around lighting, furniture, installation and procurement."
    ],
    [
     "Long-term use",
     "Consider repairability, maintenance and retaining what works."
    ]
   ],
   "links": [
    [
     "Furniture & finishes",
     "/furniture-ff-e"
    ],
    [
     "Workplace design",
     "/workplace-design"
    ]
   ],
   "source": "From your brief to a considered specification.",
   "art": null
  },
  {
   "title": "Better spaces. Measurable intentions.",
   "lead": "Agree relevant assessment targets with the client, landlord and assessors; ratings depend on independent assessment.",
   "rows": [
    [
     "Fit-out & wellbeing",
     "SKA, BREEAM, WELL and Fitwel, where relevant."
    ],
    [
     "Connectivity",
     "WiredScore where the building and brief call for it."
    ],
    [
     "Technical options",
     "Compare lighting, glazing films and acoustic products against their evidence and suitability."
    ]
   ],
   "links": [
    [
     "Commercial fit-out",
     "/commercial-fit-out"
    ],
    [
     "Get in touch",
     "/contact"
    ]
   ],
   "source": "Which standard fits the brief?",
   "art": null
  }
 ]
};
 const root=document.documentElement,main=document.querySelector('main#main'),header=document.querySelector('body>header');
 if(!main||!header)return;
 const slug=location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/$/,'').split('/').pop()||'index';
 const plan=plans[slug];if(!plan)return;
 const touch=matchMedia('(max-width:700px), (max-width:950px) and (pointer:coarse)');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const url=new URL(location.href);
 let preference='cards';try{preference=localStorage.getItem('bambu-mobile-view-v1')||preference}catch{}
 if(['classic','cards'].includes(url.searchParams.get('view')))preference=url.searchParams.get('view');
 const source=[...main.children],headings=[...main.querySelectorAll('h1,h2,h3')];
 const clean=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'').trim();
 const targets=plan.map((entry,i)=>{
   const needle=clean(entry.source||'');
   const node=needle?headings.find(h=>clean(h.textContent)===needle)||headings.find(h=>clean(h.textContent).includes(needle)):main.querySelector('h1');
   const target=node||main.querySelector('h1')||source[0]||main;
   if(!target.id)target.id='pitch-source-'+slug+'-'+(i+1);
   return target;
 });
 const hash=()=>{try{return decodeURIComponent(location.hash.slice(1))}catch{return ''}};
 function fullDetail(){
  const h=hash();
  return url.searchParams.get('detail')==='1'||preference==='classic'||(h&&!h.startsWith('pitch-'+slug+'-')&&url.searchParams.get('view')!=='cards'&&!!document.getElementById(h));
 }
 const oldStates=source.map(node=>({node,hidden:node.hidden,inert:node.inert}));
 const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
 const deck=make('div','bambu-pitch');deck.setAttribute('aria-label','Concise mobile website');deck.hidden=true;
 const cards=[],anchors=[];
 function id(i){return 'pitch-'+slug+'-'+(i+1)}
 function detailHref(i){
  const u=new URL(location.href);u.searchParams.delete('view');u.searchParams.set('detail','1');u.hash=targets[i].id;return u.pathname+u.search+u.hash;
 }
 function addLink(label,href,cls){const a=make('a',cls,label);a.href=href;return a}
 plan.forEach((entry,i)=>{
  const anchor=make('span','bambu-pitch-anchor');anchor.id=id(i);anchor.setAttribute('aria-hidden','true');anchors.push(anchor);deck.append(anchor);
  const card=make('section','bambu-pitch-card');card.dataset.pitchCard='';card.dataset.pitchIndex=String(i);card.style.setProperty('--pitch-layer',String(i));
  if(i===plan.length-1)card.dataset.pitchLast='';
  if(entry.art)card.dataset.pitchArt=entry.art.kind;
  const content=make('div','bambu-pitch-content');const h=make(i?'h2':'h1','bambu-pitch-title',entry.title);h.id=id(i)+'-title';h.tabIndex=-1;card.setAttribute('aria-labelledby',h.id);content.append(h);
  const lead=make('p','bambu-pitch-lead',entry.lead);content.append(lead);
  if(entry.art){const f=make('figure','bambu-pitch-figure');const img=make('img');img.dataset.pitchSrc=entry.art.src;img.alt=entry.art.alt;img.loading=i?'lazy':'eager';img.decoding='async';if(!i)img.fetchPriority='high';f.append(img,make('figcaption','',entry.art.caption));content.append(f)}
  if(entry.rows.length){const dl=make('dl','bambu-pitch-points');entry.rows.forEach(([t,d])=>{const row=make('div','bambu-pitch-point');row.append(make('dt','',t),make('dd','',d));dl.append(row)});content.append(dl)}
  const actions=make('div','bambu-pitch-actions');
  entry.links.forEach(([label,href])=>actions.append(addLink(label,href,href.startsWith('/contact')?'bambu-pitch-contact':'bambu-pitch-link')));
  actions.append(addLink('Read the full detail',detailHref(i),'bambu-pitch-detail'));
  content.append(actions);card.append(content);
  if(i+1<plan.length){
   const peek=addLink(plan[i+1].title,'#'+id(i+1),'bambu-pitch-peek');peek.setAttribute('aria-label','Next chapter: '+plan[i+1].title);card.append(peek);
  }
  cards.push(card);deck.append(card);
 });
 let active=false,frame=0,position=0,offset=0,initial=true,restoring=false;
 let lastWidth=innerWidth,scrollFrame=0,known={index:0,offset:0};
 function head(){return Math.round(header.getBoundingClientRect().height)}
 function anchorY(i){return anchors[i].getBoundingClientRect().top+scrollY}
 function current(){
  const y=scrollY+head()+10;let i=0;
  for(let j=1;j<anchors.length;j++){if(anchorY(j)<=y)i=j;else break}
  return i;
 }
 function sourcePosition(){
  const y=scrollY+head()+10;let i=0;
  targets.forEach((t,j)=>{if(t.getBoundingClientRect().top+scrollY<=y)i=j});
  return i;
 }
 function remember(){
  if(!active||restoring)return;
  const i=current();position=i;offset=Math.max(0,Math.round(scrollY+head()-anchorY(i)));known={index:i,offset};
  try{history.replaceState({...history.state,bambuPitch:{slug,index:i,offset}},'')}catch{}
 }
 function go(i,focus=false,extra=0){
  if(!active||!anchors[i])return;
  const top=Math.max(0,anchorY(i)-head()+Math.max(0,Math.min(cards[i].offsetHeight-1,extra)));
  known={index:i,offset:Math.max(0,Math.round(extra))};
  window.scrollTo({top,behavior:reduced.matches||!focus?'instant':'smooth'});
  if(focus)cards[i].querySelector('.bambu-pitch-title')?.focus({preventScroll:true});
 }
 function measure(){
  frame=0;if(!active)return;
  const h=head(),available=Math.max(1,innerHeight-h);
  root.style.setProperty('--pitch-header',h+'px');
  root.style.setProperty('--pitch-available',available+'px');
  const zoom=window.visualViewport&&Math.abs(window.visualViewport.scale-1)>.02;
  root.classList.toggle('bambu-pitch-zoomed',!!zoom);
  cards.forEach(card=>card.toggleAttribute('data-pitch-fits',!zoom&&card.offsetHeight<=available+1));
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(measure)}
 function sync(){
  const wanted=touch.matches&&!fullDetail();
  if(wanted===active&&!initial){schedule();return}
  const first=initial;initial=false;
  if(active){position=known.index;offset=known.offset}
  else if(!first){position=sourcePosition();offset=0}
  active=wanted;
  root.classList.toggle('bambu-pitch-ready',active);
  if(active){
   if(!deck.isConnected)main.prepend(deck);
   deck.querySelectorAll('img[data-pitch-src]').forEach(img=>{if(!img.getAttribute('src'))img.src=img.dataset.pitchSrc});
  }else deck.remove();
  deck.hidden=!active;deck.inert=!active;
  for(const state of oldStates){state.node.hidden=active||state.hidden;state.node.inert=active||state.inert;state.node.toggleAttribute('data-pitch-source-hidden',active)}
  if(active){
   measure();
   const state=history.state?.bambuPitch;
   const back=performance.getEntriesByType?.('navigation')[0]?.type==='back_forward';
   const hashIndex=anchors.findIndex(a=>a.id===hash());
   if(first&&hashIndex>=0){position=hashIndex;offset=0}
   else if(first&&back&&state?.slug===slug){position=Math.max(0,Math.min(cards.length-1,state.index||0));offset=state.offset||0}
   if(!first||hashIndex>=0||(back&&state?.slug===slug)){
    restoring=true;requestAnimationFrame(()=>{measure();go(position,false,offset);restoring=false});
   }
   try{const key='bambu-pitch-intro-'+slug;if(!reduced.matches&&!sessionStorage.getItem(key)){cards[0].querySelector('.bambu-pitch-peek')?.classList.add('bambu-pitch-peek-once');sessionStorage.setItem(key,'1')}}catch{}
  }else if(!first&&targets[position])requestAnimationFrame(()=>targets[position].scrollIntoView({block:'start',behavior:'instant'}));
  else if(first&&fullDetail()&&hash()){const target=document.getElementById(hash());if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}))}
 }
 deck.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  if(a.matches('.bambu-pitch-peek')){
   event.preventDefault();const i=anchors.findIndex(x=>x.id===a.hash.slice(1));if(i<0)return;
   try{history.pushState({...history.state,bambuPitch:{slug,index:i,offset:0}},'',a.hash)}catch{}
   go(i,true);return;
  }
  remember();
 });
 deck.addEventListener('focusin',event=>{
  if(!active||reduced.matches||event.target.matches('.bambu-pitch-title'))return;
  const card=event.target.closest('.bambu-pitch-card');if(!card)return;
  const rect=event.target.getBoundingClientRect(),x=Math.max(1,Math.min(innerWidth-1,rect.left+rect.width/2)),y=Math.max(head()+1,Math.min(innerHeight-1,rect.top+rect.height/2));
  if(rect.top<head()||rect.bottom>innerHeight||!card.contains(document.elementFromPoint(x,y)))go(Number(card.dataset.pitchIndex),false,Math.max(0,rect.top-card.getBoundingClientRect().top-(innerHeight-head())+rect.height+12));
 });
 window.addEventListener('pagehide',remember);
 window.addEventListener('pageshow',e=>{if(e.persisted)schedule()});
 window.addEventListener('popstate',()=>{if(active){const i=anchors.findIndex(a=>a.id===hash());if(i>=0)go(i)}});
 touch.addEventListener('change',sync);
 window.addEventListener('scroll',()=>{
  if(!active||restoring||scrollFrame)return;
  scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;if(!active||restoring||innerWidth!==lastWidth)return;const i=current();known={index:i,offset:Math.max(0,Math.round(scrollY+head()-anchorY(i)))}});
 },{passive:true});
 window.addEventListener('resize',()=>{
  const changed=innerWidth!==lastWidth;lastWidth=innerWidth;
  if(!changed||!active){schedule();return}
  const saved={...known};restoring=true;
  requestAnimationFrame(()=>{if(active){measure();go(saved.index,false,saved.offset)}restoring=false});
 },{passive:true});window.visualViewport?.addEventListener('resize',schedule,{passive:true});
 if('ResizeObserver'in window){const ro=new ResizeObserver(schedule);cards.forEach(c=>ro.observe(c));ro.observe(header)}
 document.fonts?.ready.then(schedule);
 sync();
})();
