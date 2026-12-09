/* Preview on plus hover/focus; click or tap pins the requested profile open. */
(() => {
  'use strict';
  const page = document.querySelector('#main.team-page');
  if (!page) return;
  const disclosures = [];

  page.querySelectorAll('.team-profile').forEach(profile => {
    const button = profile.querySelector('.team-role-toggle');
    const description = profile.querySelector('.team-role-description');
    if (!button || !description || button.dataset.roleReady ||
        button.getAttribute('aria-controls') !== description.id) return;
    button.dataset.roleReady = 'true';
    const icon = button.querySelector('.team-role-toggle-icon');
    let pinned = false;
    let pointerPreview = false;
    let focusPreview = false;
    let dismissed = false;

    const render = () => {
      const expanded = pinned || (!dismissed && (pointerPreview || focusPreview));
      description.hidden = !expanded;
      button.setAttribute('aria-expanded', String(expanded));
      if (icon) icon.textContent = expanded ? '−' : '+';
    };
    const hasMouseHover = event => event.pointerType === 'mouse' &&
      typeof window.matchMedia === 'function' && window.matchMedia('(any-hover: hover)').matches;

    button.addEventListener('pointerenter', event => {
      if (!hasMouseHover(event)) return;
      pointerPreview = true;
      dismissed = false;
      render();
    });
    button.addEventListener('pointerleave', event => {
      if (event.relatedTarget && profile.contains(event.relatedTarget)) return;
      pointerPreview = false;
      render();
    });
    // Keep the preview readable while crossing the gap from the plus to its text.
    profile.addEventListener('pointerleave', () => {
      pointerPreview = false;
      render();
    });
    button.addEventListener('focus', () => {
      focusPreview = true;
      dismissed = false;
      render();
    });
    button.addEventListener('blur', () => {
      focusPreview = false;
      render();
    });
    button.addEventListener('click', () => {
      pinned = !pinned;
      dismissed = !pinned;
      render();
    });

    disclosures.push(() => {
      if (description.hidden) return false;
      pinned = false;
      pointerPreview = false;
      dismissed = true;
      render();
      return true;
    });
    render();
    button.hidden = false;
  });

  // Escape also dismisses pointer previews when keyboard focus is elsewhere.
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    let closed = false;
    disclosures.forEach(close => { closed = close() || closed; });
    if (closed) event.preventDefault();
  });
})();
