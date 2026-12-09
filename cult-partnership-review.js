/* Cult setting filters. The founder removed the separate enquiry and shortlist. */
(() => {
  'use strict';
  const page = document.querySelector('main#main.cult-partnership-page');
  if (!page) return;
  const one = selector => page.querySelector(selector);
  const all = selector => [...page.querySelectorAll(selector)];
  const gallery = one('#setting-gallery');
  const context = one('.cult-setting-context');
  const title = one('#setting-title');
  const copy = one('#setting-copy');
  const status = one('#filter-status');
  if (!gallery || !context || !title || !copy || !status) return;
  const filterButtons = all('[data-filter]');
  const panels = all('[data-setting-panel]');
  const cards = all('[data-tags]');
  const settingInfo = {
    all: ['A connected workplace.', 'Explore five workplace settings. Choose a setting or select “View products” to see its furniture and lighting edit, and explore the individual product details.'],
    reception: ['Reception', 'Welcoming seating, occasional tables and lighting, selected around how people arrive, wait and move through your reception.'],
    lounge: ['Lounge', 'Moss green seating, tactile bouclé and warm lighting create a quieter place for conversation and after-work gatherings. Cult’s interior design team can help coordinate furniture, rugs, artwork and accessories.'],
    meeting: ['Meeting room', 'Natural travertine, patterned upholstery and ribbed walnut bring warmth and character to the meeting room. The Abbla table and Hallie chairs create a considered setting for discussion, with PLAANKED wall panels completing the material palette.'],
    breakout: ['Breakout', 'A social hub for coffee, lunch and time away from the desk. Café tables and bar seating sit alongside a shared kitchen, while Bamba modular seating and the Noelle coffee table create a quieter lounge, defined by warm timber joinery.'],
    work: ['Workspaces', 'Sculptural Lois desks, green Moda office chairs and compact brass houseof lamps bring character to the working day. An open layout connects the desk area with a timber-screened lounge, making room for focused work and a change of pace.']
  };

  function showSetting(key) {
    if (!Object.prototype.hasOwnProperty.call(settingInfo, key)) return;
    const overview = key === 'all';
    gallery.classList.toggle('cult-is-overview', overview);
    context.hidden = overview;
    for (const panel of panels) panel.hidden = !overview && panel.dataset.settingPanel !== key;
    let count = 0;
    for (const card of cards) {
      card.hidden = overview || !card.dataset.tags.split(' ').includes(key);
      if (!card.hidden) count += 1;
    }
    for (const button of filterButtons) {
      const active = button.dataset.filter === key;
      button.classList.toggle('cult-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    status.textContent = overview
      ? 'Showing five setting previews. Choose a setting to view its products.'
      : 'Showing ' + count + ' ' + (count === 1 ? 'piece' : 'pieces') + '.';
    [title.textContent, copy.textContent] = settingInfo[key];
  }

  for (const button of filterButtons) {
    button.addEventListener('click', () => showSetting(button.dataset.filter));
  }
  for (const button of all('[data-view-setting]')) {
    button.addEventListener('click', () => {
      const key = button.dataset.viewSetting;
      showSetting(key);
      const panel = panels.find(item => item.dataset.settingPanel === key);
      const heading = panel?.querySelector('h3');
      if (!panel || !heading) return;
      heading.setAttribute('tabindex', '-1');
      heading.focus({preventScroll: true});
      panel.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  }
  showSetting('all');
})();
