
'use strict';
// The submission is intentionally composed locally in a mail client;
// BAMBU's public website has no form-processing backend.
(() => {
  const form = document.getElementById('material-suggestion');
  if (!form) return;
  const status = document.getElementById('ml-submission-status');
  const copy = document.getElementById('ml-copy');
  const address = null;
  const details = () => {
    const values = new FormData(form);
    const get = k => String(values.get(k) || '').trim();
    const subject = 'Materials Lab product suggestion' + (get('product') ? ': ' + get('product') : '');
    const body = [
      'Hello BAMBU Materials Lab,', '',
      'I would like to suggest a workplace product for editorial consideration.', '',
      'Name: ' + get('name'),
      'Email: ' + get('email'),
      'I am a: ' + get('role'),
      'Product or system: ' + get('product'),
      'Manufacturer / brand: ' + (get('manufacturer') || 'Not specified'),
      'Product category: ' + (get('category') || 'Not specified'),
      'Public information / product URL: ' + (get('url') || 'Not provided'),
      'Why this is worth reviewing:', get('reason') || 'Not provided', '',
      'I understand editorial coverage is independent and not guaranteed.', '',
      'Kind regards,', get('name')
    ].join('\n');
    return { subject, body };
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const {subject,body}=details();
    if(!address){if(status)status.textContent='Suggestions cannot be sent from this page at the moment. You can still copy your notes.';return;}
    if(status) status.textContent = 'Your email app should open with the information prepared. Please review and send the email; the website has not submitted it.';
    window.location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  copy?.addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const {subject,body}=details();
    const message = (address ? 'To: ' + address + '\n' : '') + 'Subject: ' + subject + '\n\n' + body;
    try {
      await navigator.clipboard.writeText(message);
      if(status) status.textContent = address ? 'Copied. You can paste your suggestion into an email.' : 'Copied. Nothing has been sent.';
    } catch {
      if(status) status.textContent = 'Your browser could not copy the text automatically.';
    }
  });
})();


// Progressive enhancement: category filters and illustrative switchable-glazing preview.
(() => {
  const grid = document.getElementById('ml-product-grid');
  const buttons = Array.from(document.querySelectorAll('[data-ml-filter]'));
  const status = document.getElementById('ml-product-count');
  if (grid && buttons.length) {
    const cards = Array.from(grid.querySelectorAll('.ml-product-card'));
    buttons.forEach(button => button.addEventListener('click', () => {
      const selected = button.getAttribute('data-ml-filter');
      let shown = 0;
      cards.forEach(card => {
        const match = selected === 'all' || card.getAttribute('data-category') === selected;
        card.hidden = !match;
        if (match) shown += 1;
      });
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      if (status) status.textContent = 'Showing ' + shown + ' product ' + (shown === 1 ? 'idea' : 'ideas');
    }));
  }

  const toggle = document.getElementById('ml-privacy-button');
  const pane = document.getElementById('ml-demo-window');
  const tag = document.getElementById('ml-demo-tag');
  if (toggle && pane) {
    toggle.addEventListener('click', () => {
      const privateMode = pane.getAttribute('data-private') !== 'true';
      pane.setAttribute('data-private', String(privateMode));
      toggle.setAttribute('aria-pressed', String(privateMode));
      toggle.innerHTML = (privateMode ? 'Return to clear glass' : 'Turn privacy on') + ' <span aria-hidden="true">↗</span>';
      if (tag) tag.textContent = privateMode ? 'PRIVATE / FOCUS' : 'CLEAR / COLLABORATE';
    });
  }
})();
