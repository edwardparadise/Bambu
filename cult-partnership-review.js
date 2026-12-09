/* Cult partnership interactions stay inside this page. No enquiry is transmitted. */
(() => {
  'use strict';
  const page = document.querySelector('main#main.cult-partnership-page');
  if (!page) return;
  const one = selector => page.querySelector(selector);
  const all = selector => [...page.querySelectorAll(selector)];
  const briefForm = one('#brief-form');
  const previewSubmit = briefForm?.querySelector('button[type="submit"]');
  if (!briefForm || !previewSubmit) return;
  previewSubmit.disabled = true;
  const chosen = new Set();
  const shortlist = one('#shortlist');
  const shortlistItems = one('#shortlist-items');
  const productButtons = all('[data-product]');
  const filterButtons = all('[data-filter]');
  const settingInfo = {
  "all": [
    "A connected workplace.",
    "Explore five workplace settings. Choose a setting or select “View products” to see its furniture and lighting edit, then add your favourites to your brief.",
    "Multiple spaces",
    "Discuss your workplace furniture"
  ],
  "reception": [
    "Reception",
    "Welcoming seating, occasional tables and lighting, selected around how people arrive, wait and move through your reception.",
    "Reception",
    "Discuss your reception"
  ],
  "lounge": [
    "Lounge",
    "Moss green seating, tactile bouclé and warm lighting create a quieter place for conversation and after-work gatherings. Cult’s interior design team can help coordinate furniture, rugs, artwork and accessories.",
    "Lounge",
    "Discuss your lounge"
  ],
  "meeting": [
    "Meeting room",
    "Natural travertine, patterned upholstery and ribbed walnut bring warmth and character to the meeting room. The Abbla table and Hallie chairs create a considered setting for discussion, with PLAANKED wall panels completing the material palette.",
    "Meeting room",
    "Discuss your meeting room"
  ],
  "breakout": [
    "Breakout",
    "A social hub for coffee, lunch and time away from the desk. Café tables and bar seating sit alongside a shared kitchen, while Bamba modular seating and the Noelle coffee table create a quieter lounge, defined by warm timber joinery.",
    "Breakout",
    "Discuss your breakout"
  ],
  "work": [
    "Workspaces",
    "Sculptural Lois desks, green Moda office chairs and compact brass houseof lamps bring character to the working day. An open layout connects the desk area with a timber-screened lounge, making room for focused work and a change of pace.",
    "Workspaces",
    "Discuss your workspaces"
  ]
};

  function drawShortlist() {
    shortlistItems.replaceChildren();
    for (const name of chosen) {
      const item = document.createElement('li');
      item.append(document.createTextNode(name));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + name + ' from your enquiry');
      remove.addEventListener('click', () => { chosen.delete(name); drawShortlist(); });
      item.append(remove);
      shortlistItems.append(item);
    }
    shortlist.hidden = chosen.size === 0;
    for (const button of productButtons) {
      const selected = chosen.has(button.dataset.product);
      button.setAttribute('aria-pressed', String(selected));
      button.textContent = selected ? 'Added ✓' : 'Add to brief +';
    }
  }

  for (const button of productButtons) {
    button.addEventListener('click', () => {
      const name = button.dataset.product;
      if (chosen.has(name)) chosen.delete(name); else chosen.add(name);
      drawShortlist();
    });
  }

  function showSetting(key) {
    if (!Object.prototype.hasOwnProperty.call(settingInfo, key)) return;
    const overview = key === 'all';
    one('#setting-gallery').classList.toggle('cult-is-overview', overview);
    one('.cult-setting-context').hidden = overview;
    for (const panel of all('[data-setting-panel]')) {
      panel.hidden = !overview && panel.dataset.settingPanel !== key;
    }
    let count = 0;
    for (const card of all('[data-tags]')) {
      card.hidden = overview || !card.dataset.tags.split(' ').includes(key);
      if (!card.hidden) count += 1;
    }
    for (const button of filterButtons) {
      const active = button.dataset.filter === key;
      button.classList.toggle('cult-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    one('#filter-status').textContent = overview
      ? 'Showing five setting previews. Choose a setting to view its products.'
      : 'Showing ' + count + ' ' + (count === 1 ? 'piece' : 'pieces') + '.';
    const info = settingInfo[key];
    one('#setting-title').textContent = info[0];
    one('#setting-copy').textContent = info[1];
    one('#setting-enquiry').dataset.setting = info[2];
    one('#setting-enquiry').textContent = info[3];
  }

  for (const button of filterButtons) {
    button.addEventListener('click', () => showSetting(button.dataset.filter));
  }
  for (const button of all('[data-view-setting]')) {
    button.addEventListener('click', () => {
      const key = button.dataset.viewSetting;
      showSetting(key);
      const panel = all('[data-setting-panel]').find(item => item.dataset.settingPanel === key);
      if (!panel) return;
      const heading = panel.querySelector('h3');
      heading.setAttribute('tabindex', '-1');
      heading.focus({preventScroll: true});
      panel.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  }

  for (const link of all('[data-setting]')) {
    link.addEventListener('click', () => {
      one('#space').value = link.dataset.setting;
      one('#project-details').open = true;
    });
  }
  one('[data-appointment]').addEventListener('click', () => {
    const message = one('#message');
    if (!message.value) message.value = 'I would like to arrange a Cult showroom appointment to discuss my project.';
  });
  one('[data-design-brief]').addEventListener('click', () => {
    const message = one('#message');
    if (!message.value) message.value = 'I would like to discuss Cult’s interior design service, starting with a free 30-minute consultation and the options for space planning or full specification design.';
  });

  briefForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!briefForm.reportValidity()) return;
    const fields = [
      ['Name', '#name'], ['Work email', '#email'], ['Company', '#company'],
      ['Project location', '#location'], ['Workplace setting', '#space'],
      ['Indicative furniture budget', '#budget'], ['Required date', '#date'],
      ['Approximate quantities', '#quantities']
    ];
    const lines = ['YOUR ENQUIRY PREVIEW', 'This brief has not been sent or saved.', ''];
    for (const [label, selector] of fields) {
      const value = one(selector).value.trim();
      if (value) lines.push(label + ': ' + value);
    }
    lines.push('', 'Project brief', one('#message').value.trim());
    if (chosen.size) lines.push('', 'Furniture shortlist', ...[...chosen].map(name => '• ' + name));
    const status = one('#form-status');
    status.textContent = lines.join('\n');
    status.hidden = false;
  });

  // The existing source image is assembled lazily; no product asset is replaced here.
  (()=>{const img=document.querySelector('[data-large-lamp]');if(img){let started=false;const load=async()=>{if(started)return;started=true;try{const parts=await Promise.all(Array.from({length:8},(_,i)=>fetch('/assets/cult-partnership/lamp-'+(i+1)+'.bin').then(r=>{if(!r.ok)throw Error('Image part unavailable');return r.arrayBuffer()})));const url=URL.createObjectURL(new Blob(parts,{type:'image/png'}));img.addEventListener('load',()=>URL.revokeObjectURL(url),{once:true});img.src=url}catch(e){img.alt='houseof cordless table lamp — image unavailable; view product for details';}};if('IntersectionObserver'in window){const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){o.disconnect();load()}},{rootMargin:'200px'});o.observe(img)}else load()}})();
  // The local preview becomes available only after all handlers are installed.
  previewSubmit.disabled = false;
})();
