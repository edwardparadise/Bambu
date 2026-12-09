/* BAMBU private preview studio. Drafts remain on this device until exported.
   This file never publishes, sends messages or changes access permissions. */
(() => {
  'use strict';
  const allowedHost = /^(?:review-[a-z0-9-]+\.edwardparadise\.workers\.dev|localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname);
  if (!allowedHost || new URLSearchParams(location.search).get('review') !== '1' || window.BambuReviewStudio) return;

  const VERSION = 1;
  const REVIEW_ROUND = 'final-20261209';
  const STORAGE_KEY = 'bambu-website-review-v1-' + REVIEW_ROUND;
  const PREVIOUS_STORAGE_KEY = 'bambu-website-review-v1';
  const MAX_FILE = 1800000;
  const MAX_PACK = 9000000;
  const route = normalisePath(location.pathname);
  const entries = new Map();
  const elementEntries = new WeakMap();
  const styleOriginals = new Map();
  const undoStack = [];
  const assets = [
    ['/assets/people/ed-paradise-office-wide-v1.webp', 'Ed Paradise · extended office background'],
    ['/ed-paradise.webp', 'Ed Paradise · original square portrait'],
    ['/assets/process/bambu/materials-workshop-ed-nose-outline.webp', 'Materials workshop · Ed-inspired, subtle nose outlines'],
    ['/assets/process/bambu/materials-workshop-ed-faceless.webp', 'Materials workshop · Ed-inspired, faceless'],
    ['/assets/process/bambu/materials-workshop-colour-option.webp', 'Materials workshop · earlier colour option'],
    ['/assets/process/bambu/materials-selection.webp', 'Materials selection · original pencil'],
    ['/assets/process/bambu/materials-selection-retouched.svg', 'Materials selection · original with colour washes'],
    ['/assets/process/workshop-story-v1.webp', 'Materials workshop · alternative composition'],
    ['/assets/process/site-walk-story-v1.webp', 'Site walk · pencil illustration'],
    ['/assets/process/outline-meeting-hd.webp', 'Meeting · pencil illustration'],
    ['/assets/process/outline-cad-hd.webp', 'Design studio · pencil illustration'],
    ['/assets/r3/furniture.webp', 'Furniture · existing site image'],
    ['/assets/r3/materials.webp', 'Materials · existing site image'],
    ['/assets/projects/havas-glazed-corridor.jpg', 'Havas · glazed meeting-room walkway'],
    ['/assets/visuals/cult-showroom-reference.jpg', 'Cult Furniture · official showroom photograph'],
    ['/assets/visuals/cult-audience/landlord-lounge.webp', 'Footer lounge photograph · Agents'],
    ['/assets/r3/construction.webp', 'Construction · existing site image'],
    ['/assets/r3/aftercare.webp', 'Handover · existing site image']
  ].map(([src, label]) => ({src, label}));
  const excluded = 'script,style,noscript,template,input,textarea,select,option,[contenteditable],#bambu-review-studio,.bambu-palette-review,[data-private-brief],[data-brief-interface]';
  const textSelector = 'h1,h2,h3,h4,h5,h6,p,figcaption,blockquote,a,button,summary,label,legend,li,dt,dd,address,strong,b,em,span';
  const textBlock = 'h1,h2,h3,h4,h5,h6,p,figcaption,blockquote,li,dt,dd,address';
  let recoveryRaw = null;
  let state = readState();
  const previousReview = readPreviousReview();
  let selected = null;
  let picking = false;
  let originalView = false;
  let open = false;
  let scanTimer;
  let saved = recoveryRaw === null;
  let previousFocus = null;
  let searchTerm = '';
  let activeKind = 'all';
  let host, shadow, panel, body, status, count, pickerButton, browserSelect, highlight;

  function normalisePath(path) { const clean = path.replace(/\.html\/?$/, '').replace(/\/$/, ''); return clean === '/index' ? '/' : clean || '/'; }
  function short(value, length = 70) { return String(value || '').replace(/\s+/g, ' ').trim().slice(0, length); }
  function hash(value) { let h = 2166136261; for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619); return (h >>> 0).toString(16).padStart(8, '0'); }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function node(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === 'text') el.textContent = value;
      else if (key === 'class') el.className = value;
      else if (key === 'on') for (const [event, fn] of Object.entries(value)) el.addEventListener(event, fn);
      else if (value !== undefined && value !== null) el.setAttribute(key, String(value));
    }
    for (const child of children) el.append(typeof child === 'string' ? document.createTextNode(child) : child);
    return el;
  }
  function button(label, action, className = '', attrs = {}) {
    return node('button', {type: 'button', class: className, text: label, ...attrs, on: {click: action}});
  }
  function field(label, control, hint) {
    const wrapper = node('label', {class: 'studio-field'}, [node('span', {text: label}), control]);
    if (hint) wrapper.append(node('small', {text: hint}));
    return wrapper;
  }
  function select(options, value, label) {
    const el = node('select', {'aria-label': label});
    options.forEach(([v, text]) => el.append(node('option', {value: v, text})));
    el.value = value;
    return el;
  }
  function notice(message) { if (status) status.textContent = message; }
  function isPageElement(el) { return el instanceof Element && !el.closest(excluded) && !!el.closest('main,header,footer'); }
  function visible(el) {
    if (!el?.isConnected || el.closest('[hidden]')) return false;
    const box = el.getBoundingClientRect();
    const css = getComputedStyle(el);
    return box.width > 1 && box.height > 1 && css.visibility !== 'hidden' && css.display !== 'none';
  }
  function isShared(el) { return el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : null; }
  function selectorFor(el) {
    const pieces = [];
    while (el && el !== document.body) {
      if (el.id && document.querySelectorAll('#' + CSS.escape(el.id)).length === 1) { pieces.unshift('#' + CSS.escape(el.id)); break; }
      const tag = el.localName;
      if (!tag) break;
      const siblings = el.parentElement ? [...el.parentElement.children].filter(x => x.localName === tag) : [];
      pieces.unshift(tag + ':nth-of-type(' + (siblings.indexOf(el) + 1) + ')');
      el = el.parentElement;
    }
    return pieces.join(' > ');
  }
  function textParts(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {acceptNode(text) {
      const parent = text.parentElement;
      const sharedNav = parent?.closest('header nav a[href]');
      const hiddenByAria = parent?.closest('[aria-hidden="true"]') && !parent.closest('.cine-title');
      return text.nodeValue.trim() && parent && !parent.closest(excluded + ',svg,[data-cine-word],.cine-title-a11y') && !hiddenByAria && (visible(parent) || sharedNav) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }});
    const parts = []; let next;
    while ((next = walker.nextNode())) parts.push(next);
    return parts;
  }
  function imageSource(value, allowData = true) {
    if (typeof value !== 'string' || value.length > MAX_FILE * 1.4) return null;
    if (allowData && /^data:image\/(?:png|jpeg|webp|gif|avif);base64,[A-Za-z0-9+/]+=*$/.test(value)) return value;
    try {
      const url = new URL(value, location.href);
      if (url.origin !== location.origin || url.username || url.password || url.hash) return null;
      const path = decodeURIComponent(url.pathname);
      if (path.includes('..') || path.includes('\\') || !/\.(?:png|jpe?g|webp|gif|avif|svg)$/i.test(path)) return null;
      if (!/^\/assets\/[a-z0-9_/. -]+$/i.test(path) && !/^\/[a-z0-9_.-]+\.(?:png|jpe?g|webp|gif|avif|svg)$/i.test(path)) return null;
      return url.pathname + url.search;
    } catch { return null; }
  }
  function originalValue(entry) {
    if (entry.kind === 'sequence') return {words: entry.original.words.slice()};
    if (entry.kind === 'site') return {footer: entry.original.footer};
    if (entry.kind === 'text') return {parts: entry.original.parts.slice()};
    if (entry.kind === 'image' || entry.kind === 'background') return {src: entry.original.src, alt: entry.original.alt || '', fit: 'original', position: 'original'};
    if (entry.kind === 'graphic') return {treatment: 'original', opacity: 'original'};
    return {tone: 'original', spacing: 'original', alignment: 'original', layout: 'original'};
  }
  function validValue(kind, value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    if (kind === 'sequence') return Array.isArray(value.words) && value.words.length >= 1 && value.words.length <= 40 && value.words.every(word => typeof word === 'string' && word.length <= 30 && /^[\p{L}\p{N}][\p{L}\p{N}'’\-]*$/u.test(word)) ? {words: value.words.slice()} : null;
    if (kind === 'site') return ['multi', 'plain', 'none'].includes(value.footer) ? {footer: value.footer} : null;
    if (kind === 'text') {
      if (!Array.isArray(value.parts) || !value.parts.length || value.parts.length > 100 || value.parts.some(x => typeof x !== 'string' || x.length > 10000) || value.parts.join('').length > 40000) return null;
      return {parts: value.parts.slice()};
    }
    if (kind === 'image' || kind === 'background') {
      const src = imageSource(value.src);
      if (!src || typeof value.alt !== 'string' || value.alt.length > 1000 || !['original', 'contain', 'cover'].includes(value.fit) || !['original', 'centre', 'left', 'right', 'top', 'bottom'].includes(value.position)) return null;
      return {src, alt: value.alt, fit: value.fit, position: value.position};
    }
    if (kind === 'graphic') {
      return ['original', 'graphite', 'bronze', 'sage'].includes(value.treatment) && ['original', 'quiet', 'soft'].includes(value.opacity) ? {treatment: value.treatment, opacity: value.opacity} : null;
    }
    if (kind === 'section') {
      return ['original', 'paper', 'white', 'sage', 'ink'].includes(value.tone) && ['original', 'compact', 'roomy'].includes(value.spacing) && ['original', 'left', 'centre'].includes(value.alignment) && ['original', 'single', 'two'].includes(value.layout) ? {tone: value.tone, spacing: value.spacing, alignment: value.alignment, layout: value.layout} : null;
    }
    return null;
  }
  function sanitisePack(input) {
    if (!input || input.site !== 'bambu-website' || input.version !== VERSION || !input.items || typeof input.items !== 'object' || Array.isArray(input.items)) throw new Error('Choose a BAMBU review JSON file (version 1).');
    const pairs = Object.entries(input.items);
    if (pairs.length > 800) throw new Error('This review contains too many items.');
    const clean = {version: VERSION, site: 'bambu-website', round: REVIEW_ROUND, updatedAt: new Date().toISOString(), items: Object.create(null)};
    for (const [key, item] of pairs) {
      if (!item || ['__proto__', 'prototype', 'constructor'].includes(key) || !/^[a-z0-9_/:.%-]{1,900}$/i.test(key) || !['text', 'image', 'background', 'graphic', 'section', 'site', 'sequence'].includes(item.kind) || typeof item.route !== 'string' || !/^\/(?:[a-z0-9_-]+(?:\/[a-z0-9_-]+)*)?$/i.test(item.route) && item.route !== '*') throw new Error('A review item has an invalid page or type.');
      if (!/^[a-f0-9]{8}$/.test(item.fingerprint) || typeof item.label !== 'string' || item.label.length > 200 || typeof item.selector !== 'string' || item.selector.length > 1500) throw new Error('A review item has invalid metadata.');
      const value = validValue(item.kind, item.value);
      if (!value) throw new Error('A review item contains an unsupported value.');
      const options = [];
      for (const option of Array.isArray(item.options) ? item.options.slice(0, 12) : []) {
        const optionValue = validValue(item.kind, option?.value);
        if (!optionValue || typeof option.label !== 'string' || option.label.length > 80) throw new Error('A saved alternative is invalid.');
        options.push({label: option.label, value: optionValue});
      }
      clean.items[key] = {kind: item.kind, route: item.route, selector: item.selector, fingerprint: item.fingerprint, label: item.label, value, options, note: typeof item.note === 'string' ? item.note.slice(0, 6000) : '', decision: item.decision === 'chosen' ? 'chosen' : 'draft', updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt.slice(0, 30) : clean.updatedAt};
    }
    return clean;
  }
  function readState() {
    let raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        if (new Blob([raw]).size > MAX_PACK) throw new Error('Saved review exceeds the portable limit.');
        const parsed = sanitisePack(JSON.parse(raw));
        if (new Blob([JSON.stringify(parsed, null, 2)]).size > MAX_PACK) throw new Error('Saved review exceeds the portable limit.');
        return parsed;
      }
    } catch { if (raw) recoveryRaw = raw; }
    return {version: VERSION, site: 'bambu-website', round: REVIEW_ROUND, updatedAt: new Date().toISOString(), items: {}};
  }
  function readPreviousReview() {
    let raw = null;
    try {
      raw = localStorage.getItem(PREVIOUS_STORAGE_KEY);
      if (!raw) return null;
      if (new Blob([raw]).size > MAX_PACK) throw new Error('Previous review requires recovery.');
      return {raw, pack: sanitisePack(JSON.parse(raw))};
    } catch { return raw ? {raw, pack: null} : null; }
  }
  function persist(message = 'Saved on this device. Export your review to share it.') {
    state.updatedAt = new Date().toISOString();
    if (recoveryRaw !== null) { saved = false; notice('The earlier saved draft could not be opened and is preserved. Export this review, or use the recovery controls under All saved choices.'); renderCounts(); return; }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); saved = true; notice(message); }
    catch { saved = false; notice('This device could not save the draft. Export your review now to keep these changes.'); }
    renderCounts();
  }
  function pushUndo() { undoStack.push(clone(state)); if (undoStack.length > 15) undoStack.shift(); }
  function withinLimits(candidate) {
    if (Object.keys(candidate.items).length > 800 || new Blob([JSON.stringify(candidate, null, 2)]).size > MAX_PACK) {
      notice('This review has reached its portable size limit. Export the current review before starting another set of choices; this change has not replaced your saved draft.');
      return false;
    }
    return true;
  }
  function makeItem(entry) {
    return {kind: entry.kind, route: entry.route, selector: entry.selector, fingerprint: entry.fingerprint, label: entry.label, value: originalValue(entry), options: [], note: '', decision: 'draft', updatedAt: new Date().toISOString()};
  }
  function matchingItem(entry) {
    const item = state.items[entry.key];
    if (!item || item.fingerprint !== entry.fingerprint || item.kind !== entry.kind || item.route !== entry.route) return null;
    if (entry.kind === 'text' && item.value.parts.length !== entry.original.parts.length) return null;
    return item;
  }
  function update(entry, change, message) {
    const item = clone(matchingItem(entry) || makeItem(entry));
    Object.assign(item, change, {updatedAt: new Date().toISOString()});
    if (!validValue(item.kind, item.value)) { notice('That choice could not be applied.'); return; }
    const next = {...state, items: {...state.items, [entry.key]: item}};
    if (!withinLimits(next)) return;
    pushUndo(); state = next;
    originalView = false;
    applyAll(); persist(message); renderEditor(); renderBrowser();
  }
  function register(el, kind, original) {
    const existing = elementEntries.get(el)?.[kind];
    if (existing) return existing;
    const shared = isShared(el);
    const selector = selectorFor(el);
    let locator = selector;
    if (shared && kind === 'text' && el.matches('a[href]')) locator = shared + ':link:' + normalisePath(new URL(el.href).pathname) + new URL(el.href).hash;
    if (shared && kind === 'image') locator = shared + ':image:' + original.src;
    const signature = kind === 'text' ? original.parts.join('\u241f') : kind === 'image' || kind === 'background' ? original.src : kind === 'graphic' ? el.outerHTML.slice(0, 10000) : short(el.querySelector('h1,h2,h3')?.textContent || el.getAttribute('aria-label') || el.className, 150);
    const fingerprint = hash(signature);
    const key = (shared ? 'shared/' + shared : 'page' + route) + '/' + kind + '/' + hash(locator) + '/' + fingerprint;
    const title = kind === 'text' ? short(original.parts.join(' '), 95) : kind === 'image' ? short(el.alt || el.closest('figure')?.querySelector('figcaption')?.textContent || original.src.split('/').pop(), 95) : kind === 'background' ? 'Background · ' + short(el.querySelector('h1,h2,h3')?.textContent || el.className, 70) : kind === 'graphic' ? short(el.getAttribute('aria-label') || el.querySelector('title')?.textContent || 'Graphic illustration', 95) : short(el.querySelector('h1,h2,h3')?.textContent || el.getAttribute('aria-label') || 'Page section', 95);
    let entry = entries.get(key);
    if (entry) entry.elements.push(el);
    else {
      const css = getComputedStyle(el);
      entry = {key, kind, route: shared ? '*' : route, shared, selector, fingerprint, label: title, original, elements: [el], textNodes: new Map(), pictureSources: new Map(), layoutAllowed: kind === 'section' && ['grid', 'flex'].includes(css.display) && [...el.children].filter(x => getComputedStyle(x).position === 'absolute').length === 0};
      entries.set(key, entry);
    }
    if (kind === 'text') entry.textNodes.set(el, original.nodes);
    if (kind === 'image') entry.pictureSources.set(el, [...(el.closest('picture')?.querySelectorAll('source[srcset]') || [])].map(source => ({source, srcset: source.getAttribute('srcset')})));
    const map = elementEntries.get(el) || {}; map[kind] = entry; elementEntries.set(el, map);
    if (kind === 'image' || kind === 'background') addAsset(original.src, short(el.alt || title, 100));
    return entry;
  }
  function addAsset(src, label) { src = imageSource(src, false); if (src && !assets.some(x => x.src === src)) assets.push({src, label: short(label || src.split('/').pop(), 100)}); }
  function scan() {
    registerHeroSequence();
    for (const el of document.querySelectorAll('main,header,footer')) {
      for (const img of el.querySelectorAll('img[src]')) if (isPageElement(img)) {
        const src = imageSource(img.getAttribute('src'), false); if (src) register(img, 'image', {src, alt: img.getAttribute('alt') || '', srcset: img.getAttribute('srcset'), sizes: img.getAttribute('sizes')});
      }
      for (const text of el.querySelectorAll(textSelector)) {
        const sharedNav = text.matches('a[href]') && text.closest('header nav');
        if (!isPageElement(text) || text.closest('[aria-hidden="true"],svg') || !visible(text) && !sharedNav) continue;
        if (text.matches('a,button,em,strong,b,span') && text.parentElement.closest(textBlock + ',a,button,summary,label')) continue;
        if (text.matches('li,blockquote,summary') && text.querySelector('h1,h2,h3,h4,p,li')) continue;
        if (text.matches('span,strong,b,em') && text.querySelector(textSelector)) continue;
        const parts = textParts(text);
        if (parts.length && parts.length <= 100 && parts.map(x => x.nodeValue).join('').length <= 40000) register(text, 'text', {parts: parts.map(x => x.nodeValue), nodes: parts});
      }
      for (const section of el.querySelectorAll('section,article,figure,[data-review-section]')) if (isPageElement(section) && visible(section)) register(section, 'section', {});
      for (const svg of el.querySelectorAll('svg')) if (isPageElement(svg) && visible(svg) && !svg.closest('button,header nav,a.logo')) register(svg, 'graphic', {});
      for (const area of el.querySelectorAll('section,article,figure,[class*="hero"],[class*="invitation"]')) if (isPageElement(area) && visible(area)) {
        const background = getComputedStyle(area).backgroundImage;
        const match = /^url\(["']?(.*?)["']?\)$/.exec(background);
        const src = match && imageSource(match[1], false); if (src) register(area, 'background', {src, alt: ''});
      }
    }
    applyAll(); renderBrowser(); renderCounts();
  }
  function rememberStyle(el, property) {
    let styles = styleOriginals.get(el);
    if (!styles) { styles = new Map(); styleOriginals.set(el, styles); }
    if (!styles.has(property)) styles.set(property, [el.style.getPropertyValue(property), el.style.getPropertyPriority(property)]);
  }
  function setStyle(el, property, value) { rememberStyle(el, property); el.style.setProperty(property, value, 'important'); }
  function restoreStyles() {
    for (const [el, props] of styleOriginals) for (const [property, [value, priority]] of props) value ? el.style.setProperty(property, value, priority) : el.style.removeProperty(property);
  }
  function restoreEntry(entry) {
    for (const el of entry.elements) {
      if (!el.isConnected) continue;
      if (entry.kind === 'text') {
        const parts = entry.textNodes.get(el) || [];
        if (parts.length === entry.original.parts.length) parts.forEach((part, i) => { if (part.nodeValue !== entry.original.parts[i]) part.nodeValue = entry.original.parts[i]; });
      }
      if (entry.kind === 'image') {
        const o = entry.original;
        if (el.getAttribute('src') !== o.src) el.setAttribute('src', o.src);
        if (el.getAttribute('alt') !== o.alt) el.setAttribute('alt', o.alt);
        for (const key of ['srcset', 'sizes']) o[key] === null ? el.removeAttribute(key) : el.setAttribute(key, o[key]);
        for (const record of entry.pictureSources.get(el) || []) record.source.setAttribute('srcset', record.srcset);
      }
      if (entry.kind === 'site') document.documentElement.dataset.footerReview = entry.original.footer;
    }
  }
  function applyEntry(entry, value) {
    for (const el of entry.elements) {
      if (!el.isConnected) continue;
      if (entry.kind === 'text') {
        const parts = entry.textNodes.get(el) || [];
        if (parts.length === value.parts.length) parts.forEach((part, i) => { if (part.nodeValue !== value.parts[i]) part.nodeValue = value.parts[i]; });
      } else if (entry.kind === 'image' || entry.kind === 'background') {
        if (entry.kind === 'image') {
          el.setAttribute('src', value.src); el.setAttribute('alt', value.alt);
          if (value.src !== entry.original.src) { el.removeAttribute('srcset'); el.removeAttribute('sizes'); for (const record of entry.pictureSources.get(el) || []) record.source.removeAttribute('srcset'); }
          if (value.fit !== 'original') setStyle(el, 'object-fit', value.fit);
          if (value.position !== 'original') setStyle(el, 'object-position', {centre: 'center', left: 'left center', right: 'right center', top: 'center top', bottom: 'center bottom'}[value.position]);
        } else {
          if (value.src !== entry.original.src) setStyle(el, 'background-image', 'url(' + JSON.stringify(value.src) + ')');
          if (value.fit !== 'original') setStyle(el, 'background-size', value.fit);
          if (value.position !== 'original') setStyle(el, 'background-position', value.position === 'centre' ? 'center' : value.position);
        }
      } else if (entry.kind === 'site') {
        document.documentElement.dataset.footerReview = value.footer;
      } else if (entry.kind === 'graphic') {
        if (value.treatment !== 'original') setStyle(el, 'filter', {graphite: 'grayscale(1)', bronze: 'grayscale(1) sepia(.55) saturate(.7)', sage: 'grayscale(1) sepia(.25) hue-rotate(35deg) saturate(.7)'}[value.treatment]);
        if (value.opacity !== 'original') setStyle(el, 'opacity', value.opacity === 'quiet' ? '.75' : '.5');
      } else if (entry.kind === 'section') {
        if (value.tone !== 'original') {
          const tones = {paper: ['#F4F3EE', '#34464A'], white: ['#FFFFFF', '#34464A'], sage: ['#E7ECE2', '#34464A'], ink: ['#34464A', '#F4F3EE']};
          setStyle(el, 'background-color', tones[value.tone][0]); setStyle(el, 'color', tones[value.tone][1]);
          for (const copy of el.querySelectorAll('h1,h2,h3,h4,p,li,a,em,strong,figcaption,span')) if (!copy.closest('svg,button,form')) setStyle(copy, 'color', tones[value.tone][1]);
        }
        if (value.spacing !== 'original') { const space = value.spacing === 'compact' ? 'clamp(24px,3vw,48px)' : 'clamp(48px,7vw,112px)'; setStyle(el, 'padding-top', space); setStyle(el, 'padding-bottom', space); }
        if (value.alignment !== 'original') setStyle(el, 'text-align', value.alignment === 'centre' ? 'center' : 'left');
        if (value.layout !== 'original' && entry.layoutAllowed) { setStyle(el, 'display', 'grid'); setStyle(el, 'grid-template-columns', value.layout === 'two' && innerWidth >= 700 ? 'repeat(2,minmax(0,1fr))' : 'minmax(0,1fr)'); setStyle(el, 'gap', 'clamp(16px,3vw,40px)'); }
      }
    }
  }
  function applyAll() {
    restoreStyles();
    for (const entry of entries.values()) if (matchingItem(entry) || originalView) restoreEntry(entry);
    if (!originalView) {
      const list = [...entries.values()].sort((a, b) => (a.kind === 'section' ? -1 : 0) - (b.kind === 'section' ? -1 : 0));
      for (const entry of list) { const item = matchingItem(entry); if (item) applyEntry(entry, item.value); }
    }
    for (const entry of entries.values()) if (entry.kind === 'sequence' && window.BambuHeroWordReview) {
      const words = !originalView && matchingItem(entry) ? matchingItem(entry).value.words : entry.original.words;
      if (JSON.stringify(window.BambuHeroWordReview.getWords()) !== JSON.stringify(words)) window.BambuHeroWordReview.setWords(words);
    }
    window.BambuHeroWordReview?.syncAccessibility?.();
    document.dispatchEvent(new CustomEvent('bambu:review-applied'));
    positionHighlight();
    const compare = shadow?.querySelector('[data-action="compare"]');
    if (compare) { compare.textContent = originalView ? 'Back to my draft' : 'Compare with original'; compare.setAttribute('aria-pressed', String(originalView)); }
  }

  function suggestedOptions(entry) {
    if (entry.kind !== 'text') return [];
    const wording = entry.original.parts.join(' ').replace(/\s+/g, ' ').trim();
    const result = [];
    const add = (label, parts) => { if (parts.length === entry.original.parts.length) result.push({label, value: {parts: parts.map((part, i) => padded(part, entry.original.parts[i]))}}); };
    if (entry.selector.includes('approach-process-editorial-title')) {
      add('Clear & practical', ['A clear route from brief.', 'To a workplace that works.']);
      add('Short & confident', ['Five connected phases.', 'One team alongside you.']);
    } else if (/^The practical decisions, responsibilities and deliverables/.test(wording)) {
      add('Plain English', ['The decisions, people and practical steps that take your project from the first conversation through to handover and completion.']);
      add('More concise', ['A clear plan for every stage, from understanding your brief to completing the finished workplace.']);
    } else if (/^Meet the people behind BAMBU\./.test(wording)) {
      add('Warm & direct', ['Meet the people who will shape and deliver your project. Our directors, construction specialists and furniture partners bring practical experience and a shared understanding of your brief.']);
      add('Concise', ['Design expertise, commercial understanding and hands-on delivery. Meet the directors, construction specialists and furniture partners behind BAMBU.']);
    } else if (route === '/contact' && /^Tell us what you’re planning\./.test(wording)) {
      add('Open invitation', entry.original.parts.length === 2 ? ['Let’s talk about', 'your next workplace.'] : ['Let’s talk about your next workplace.']);
      add('Start with an idea', entry.original.parts.length === 2 ? ['Every project starts', 'with a conversation.'] : ['Every project starts with a conversation.']);
    } else if (/^Tell us about the space, the opportunity/.test(wording)) {
      add('Reassuring', ['A new workplace, a refurbishment or an early idea — tell us what you have in mind. We can help you work out the next step.']);
      add('Concise', ['Share the space, the idea or the question you are working through. You do not need a finished brief to start.']);
    }
    return result;
  }
  function padded(value, original) { return (original.match(/^\s*/)?.[0] || '') + value.trim() + (original.match(/\s*$/)?.[0] || ''); }
  function currentValue(entry) { return clone(matchingItem(entry)?.value || originalValue(entry)); }
  function renderCounts() {
    if (!count) return;
    const items = Object.values(state.items);
    const chosen = items.filter(x => x.decision === 'chosen').length;
    const requests = items.filter(x => x.note.trim()).length;
    count.textContent = items.length + ' saved item' + (items.length === 1 ? '' : 's') + ' · ' + chosen + ' chosen · ' + requests + ' request' + (requests === 1 ? '' : 's');
    const undo = shadow.querySelector('[data-action="undo"]'); if (undo) undo.disabled = !undoStack.length;
    const storage = shadow.querySelector('[data-storage]'); if (storage) storage.textContent = saved ? 'Saved on this device · export to share' : 'Not saved · export to keep your changes';
  }
  function renderBrowser() {
    if (!browserSelect) return;
    const current = selected?.key || '';
    browserSelect.replaceChildren(node('option', {value: '', text: 'Choose an item on this page…'}));
    for (const entry of entries.values()) {
      if (!entry.elements.some(visible) || activeKind !== 'all' && entry.kind !== activeKind || searchTerm && !entry.label.toLowerCase().includes(searchTerm)) continue;
      const marker = matchingItem(entry)?.decision === 'chosen' ? '✓ ' : matchingItem(entry) ? '• ' : '';
      browserSelect.append(node('option', {value: entry.key, text: marker + ({text: 'Wording', image: 'Image', background: 'Background', graphic: 'Graphic', section: 'Section', site: 'Website-wide', sequence: 'Wording sequence'}[entry.kind]) + ' — ' + entry.label}));
    }
    browserSelect.value = current;
  }
  function selectEntry(entry, scroll = false) {
    if (!entry) return;
    selected = entry; setPicking(false); setOpen(true); renderEditor(); renderBrowser();
    if (scroll) entry.elements.find(visible)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center'});
    positionHighlight();
  }
  function optionCards(entry, options) {
    if (!options.length) return null;
    const list = node('div', {class: 'studio-options'});
    for (const option of options) {
      const item = node('div', {class: 'studio-option'});
      item.append(node('strong', {text: option.label}));
      if (entry.kind === 'text') item.append(node('p', {text: option.value.parts.join(' ')}));
      else if (entry.kind === 'image' || entry.kind === 'background') item.append(node('img', {src: option.value.src, alt: '', loading: 'lazy'}));
      else item.append(node('small', {text: Object.values(option.value).filter(x => x !== 'original').join(' · ') || 'Original treatment'}));
      item.append(button('Preview this option', () => update(entry, {value: option.value, decision: 'draft'}, 'Option previewed and saved on this device.')));
      list.append(item);
    }
    return list;
  }
  function renderEditor() {
    if (!body) return;
    body.replaceChildren();
    if (recoveryRaw !== null) body.append(node('div', {class: 'studio-import-choice'}, [node('p', {text: 'An earlier saved draft could not be opened. Its original contents are still preserved on this device.'}), button('Download the earlier saved draft', () => downloadText(recoveryRaw, 'bambu-review-recovery.json')), button('Replace the unreadable saved draft', () => { recoveryRaw = null; persist('The current review has replaced the unreadable saved draft on this device.'); renderEditor(); })]));
    if (!selected) {
      body.append(node('div', {class: 'studio-welcome'}, [node('span', {class: 'studio-eyebrow', text: 'Your final review'}), node('h3', {text: 'One final look.'}), node('p', {text: 'Review the latest website. Select wording, an image, a graphic or a section, compare options and save your final tweaks.'}), button('Select something on the page', () => { setPicking(true); }, 'studio-primary'), node('p', {class: 'studio-help', text: 'New choices are kept in this final review. Export them when you want to continue in our chat or on another device.'})]));
      renderPreviousReview(); renderSavedItems(); return;
    }
    const entry = selected; const item = matchingItem(entry); const value = currentValue(entry);
    body.append(node('div', {class: 'studio-selection-heading'}, [node('span', {class: 'studio-eyebrow', text: ({text: 'Wording', image: 'Image', background: 'Background image', graphic: 'Graphic', section: 'Section design', site: 'Website-wide design', sequence: 'Rotating headline wording'}[entry.kind]) + (entry.shared ? ' · shared ' + entry.shared : '')}), node('h3', {text: entry.label}), node('span', {class: 'studio-decision', text: item?.decision === 'chosen' ? 'Chosen for the next version' : item ? 'Draft choice' : 'Current website'})]));
    let readValue;
    const controls = node('div', {class: 'studio-edit-controls'});
    if (entry.kind === 'sequence') {
      const words = node('textarea', {rows: 9, maxlength: 1250, 'aria-label': 'Homepage rotating words, one per line'}); words.value = value.words.join('\n');
      controls.append(field('One word per line, in the order you want', words, 'Use 1–40 words, up to 30 characters each. The sequence pauses while the studio is open; close the panel to watch it play.'));
      readValue = () => ({words: words.value.split(/\r?\n/).map(word => word.trim()).filter(Boolean)});
    } else if (entry.kind === 'text') {
      const inputs = value.parts.map((part, i) => {
        const input = node('textarea', {rows: Math.max(2, Math.min(6, Math.ceil(part.length / 47))), maxlength: 10000, 'aria-label': value.parts.length === 1 ? 'Edit the wording' : 'Edit text part ' + (i + 1)}); input.value = part.trim();
        controls.append(field(value.parts.length === 1 ? 'Edit the wording' : 'Text part ' + (i + 1), input)); return input;
      });
      if (inputs.length > 1) controls.append(node('p', {class: 'studio-help', text: 'Separate fields preserve the page’s emphasis, line breaks and links. Link destinations stay the same.'}));
      readValue = () => ({parts: inputs.map((input, i) => padded(input.value, entry.original.parts[i]))});
    } else if (entry.kind === 'image' || entry.kind === 'background') {
      controls.append(node('img', {class: 'studio-current-image', src: value.src, alt: 'Current image choice'}));
      const source = select(assets.map(x => [x.src, x.label]), value.src, 'Choose an existing image');
      if (value.src.startsWith('data:')) { source.prepend(node('option', {value: value.src, text: 'Your uploaded image'})); source.value = value.src; }
      controls.append(field('Choose an existing image', source));
      const upload = node('input', {type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif,image/avif', 'aria-label': 'Upload an image for this preview'});
      upload.addEventListener('change', async () => {
        const file = upload.files[0]; if (!file) return;
        if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif'].includes(file.type) || file.size > MAX_FILE) { notice('Choose a PNG, JPG, WebP, GIF or AVIF under 1.8 MB.'); upload.value = ''; return; }
        const reader = new FileReader(); reader.onload = () => {
          const src = imageSource(reader.result); if (!src) { notice('That image format could not be read.'); return; }
          const probe = new Image(); probe.onload = () => update(entry, {value: {...readValue(), src}, decision: 'draft'}, 'Your image is previewed on this device. It will be included in the exported review.'); probe.onerror = () => notice('That file could not be opened as an image.'); probe.src = src;
        }; reader.onerror = () => notice('The image could not be read.'); reader.readAsDataURL(file);
      });
      controls.append(field('Try your own image', upload, 'Up to 1.8 MB. Uploads stay on this device and are included in your exported review.'));
      const fit = select([['original', 'Current fit'], ['contain', 'Show the whole image'], ['cover', 'Fill the image area']], value.fit, 'Image fit');
      const position = select([['original', 'Current position'], ['centre', 'Centre'], ['left', 'Left'], ['right', 'Right'], ['top', 'Top'], ['bottom', 'Bottom']], value.position, 'Image position');
      controls.append(node('div', {class: 'studio-two-fields'}, [field('Fit', fit), field('Position', position)]));
      let alt;
      if (entry.kind === 'image') { alt = node('textarea', {rows: 2, maxlength: 1000, 'aria-label': 'Image description'}); alt.value = value.alt; controls.append(field('Image description', alt, 'Leave empty for a purely decorative illustration.')); }
      readValue = () => ({src: source.value, fit: fit.value, position: position.value, alt: alt?.value || ''});
    } else if (entry.kind === 'site') {
      const footer = select([['multi', 'Multicolour accent line'], ['plain', 'Bronze accent line'], ['none', 'No line']], value.footer, 'Footer accent line');
      controls.append(field('Footer accent line', footer), node('p', {class: 'studio-help', text: 'This choice follows you across every page in the review. Signature Blue remains the approved brand colour.'}));
      readValue = () => ({footer: footer.value});
    } else if (entry.kind === 'graphic') {
      const treatment = select([['original', 'Original colours'], ['graphite', 'Graphite'], ['bronze', 'Muted bronze'], ['sage', 'Muted sage']], value.treatment, 'Graphic treatment');
      const opacity = select([['original', 'Original strength'], ['quiet', 'Quieter · 75%'], ['soft', 'Soft · 50%']], value.opacity, 'Graphic strength');
      controls.append(field('Colour treatment', treatment), field('Strength', opacity), node('p', {class: 'studio-help', text: 'For a different composition, illustration or graphic, describe the alternative below. The original graphic remains available.'}));
      readValue = () => ({treatment: treatment.value, opacity: opacity.value});
    } else {
      const tone = select([['original', 'Current background'], ['paper', 'Warm paper'], ['white', 'Clean white'], ['sage', 'Soft sage'], ['ink', 'Deep slate']], value.tone, 'Section background');
      const spacing = select([['original', 'Current spacing'], ['compact', 'More compact'], ['roomy', 'More breathing room']], value.spacing, 'Section spacing');
      const alignment = select([['original', 'Current alignment'], ['left', 'Left aligned'], ['centre', 'Centred']], value.alignment, 'Text alignment');
      controls.append(field('Background & text', tone), field('Spacing', spacing), field('Text alignment', alignment));
      let layout;
      if (entry.layoutAllowed) { layout = select([['original', 'Current arrangement'], ['single', 'One column'], ['two', 'Two columns on larger screens']], value.layout, 'Section layout'); controls.append(field('Arrangement', layout)); }
      controls.append(node('p', {class: 'studio-help', text: 'These choices apply to this section. Use the request box for a more substantial redesign.'}));
      readValue = () => ({tone: tone.value, spacing: spacing.value, alignment: alignment.value, layout: layout?.value || 'original'});
    }
    body.append(controls);
    body.append(node('div', {class: 'studio-actions'}, [button('Preview & save draft', () => update(entry, {value: readValue(), decision: 'draft'}), 'studio-primary'), button('Choose this', () => update(entry, {value: readValue(), decision: 'chosen'}, 'Chosen for the next version. Export your review to share this decision.'), 'studio-choose')]));
    body.append(button('Use the original', () => update(entry, {value: originalValue(entry), decision: 'draft'}, 'Original restored for this item. Your alternatives and request are kept.'), 'studio-text-button'));
    const alternatives = [...suggestedOptions(entry), ...(item?.options || [])];
    if (alternatives.length) { body.append(node('h4', {text: 'Alternatives to compare'})); body.append(optionCards(entry, alternatives)); }
    const customLabel = node('input', {type: 'text', maxlength: 80, placeholder: 'e.g. My shorter version', 'aria-label': 'Name this alternative'});
    body.append(node('details', {class: 'studio-details'}, [node('summary', {text: 'Keep this as another option'}), field('Option name', customLabel), button('Save as an alternative', () => {
      if (!customLabel.value.trim()) { customLabel.focus(); notice('Give this alternative a short name.'); return; }
      const options = [...(matchingItem(entry)?.options || [])]; if (options.length >= 12) { notice('This item already has 12 saved alternatives. Export them before starting another set.'); return; }
      options.push({label: customLabel.value.trim(), value: readValue()}); update(entry, {options}, 'Alternative saved. You can preview it whenever you like.');
    })]));
    const note = node('textarea', {rows: 4, maxlength: 6000, placeholder: 'e.g. Show me three warmer options; keep the sketch faceless; make this paragraph shorter.', 'aria-label': 'Request more options or describe a change'}); note.value = item?.note || '';
    body.append(node('div', {class: 'studio-request'}, [node('h4', {text: 'Want something different?'}), field('Ask for more options or a specific change', note), button('Save this request', () => update(entry, {note: note.value}, 'Request saved. Copy or export your review and add it to our chat for the next options.')), node('p', {class: 'studio-help', text: 'Requests are saved here. Copy or export the review and add it to our chat so I can prepare the next options.'})]));
  }
  function renderSavedItems() {
    const items = Object.entries(state.items);
    if (!items.length) return;
    body.append(node('h4', {text: 'Your saved review'}));
    const list = node('div', {class: 'studio-saved-list'});
    for (const [key, item] of items.reverse()) {
      const entry = entries.get(key);
      const row = node('div', {class: 'studio-saved-item'}, [node('span', {text: (item.decision === 'chosen' ? '✓ ' : '') + item.label}), node('small', {text: item.route === '*' ? 'Shared across the website' : item.route})]);
      if (entry) row.append(button('Review item', () => selectEntry(entry, true)));
      else if (item.route !== '*' && item.route !== route) row.append(node('a', {href: item.route + '?review=1', text: 'Open page'}));
      else row.append(node('small', {text: 'Not matched on this page. Kept in your export for review.'}));
      list.append(row);
    }
    body.append(list);
  }
  function renderPreviousReview() {
    if (!previousReview) return;
    const total = previousReview.pack ? Object.keys(previousReview.pack.items).length : null;
    const details = node('details', {class: 'studio-details studio-previous-review'}, [
      node('summary', {text: 'Previous review' + (total === null ? ' · recovery copy' : ' · ' + total + ' saved item' + (total === 1 ? '' : 's'))}),
      node('p', {text: previousReview.pack ? 'Your earlier choices and requests are kept here. They do not change this final review.' : 'The earlier review could not be opened. Its original file is preserved and can still be exported.'}),
      button('Export previous review', () => { downloadText(previousReview.raw, 'bambu-website-previous-review.json'); notice('Previous review exported with every saved item. Your final review is unchanged.'); })
    ]);
    details.addEventListener('toggle', () => {
      if (!details.open || !previousReview.pack || details.querySelector('textarea')) return;
      const preview = node('textarea', {rows: 8, readonly: '', 'aria-label': 'Previous review contents'});
      preview.value = briefText(previousReview.pack, 'BAMBU previous website review');
      details.append(field('Earlier choices and requests', preview));
    });
    body.append(details);
  }
  function setOpen(value) {
    open = value; panel.hidden = !value;
    shadow.querySelector('.studio-launcher').hidden = value;
    document.documentElement.classList.toggle('bambu-review-studio-open', value);
    if (window.BambuHeroWordReview) value ? window.BambuHeroWordReview.pause() : window.BambuHeroWordReview.play();
    if (value) { previousFocus = document.activeElement === host ? previousFocus : document.activeElement; renderBrowser(); renderCounts(); }
    else { setPicking(false); highlight.hidden = true; previousFocus?.focus?.(); }
  }
  function setPicking(value) {
    picking = value;
    panel?.classList.toggle('studio-selecting', value);
    pickerButton?.setAttribute('aria-pressed', String(value));
    if (pickerButton) pickerButton.textContent = value ? 'Selecting… press Escape to stop' : 'Select on the page';
    document.documentElement.classList.toggle('bambu-review-studio-picking', value);
    if (value) notice('Click wording, an image or a graphic. Hold Shift to select the containing section.');
    else positionHighlight();
  }
  function findEntry(target, sectionMode) {
    if (!isPageElement(target)) return null;
    if (sectionMode) {
      const section = target.closest('section,article,figure,[data-review-section]');
      return section ? elementEntries.get(section)?.section : null;
    }
    let el = target;
    while (el && el !== document.body) {
      const map = elementEntries.get(el);
      if (map) return map.sequence || map.image || map.graphic || map.text || map.background || map.section;
      el = el.parentElement;
    }
    return null;
  }
  function outline(el) {
    if (!el || !visible(el)) { highlight.hidden = true; return; }
    const box = el.getBoundingClientRect(); highlight.hidden = false;
    Object.assign(highlight.style, {left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px'});
  }
  function positionHighlight() { if (highlight && !picking) open && selected ? outline(selected.elements.find(visible)) : highlight.hidden = true; }
  function downloadReview() {
    const text = JSON.stringify(state, null, 2);
    if (new Blob([text]).size > MAX_PACK) { notice('The review exceeds the portable limit and could not be exported. Your saved draft is unchanged.'); return; }
    downloadText(text, 'bambu-website-final-review-' + new Date().toISOString().slice(0, 10) + '.json');
    notice('Review exported. Add the JSON file to our chat to share choices, wording, images and requests.');
  }
  function downloadText(text, filename) {
    const url = URL.createObjectURL(new Blob([text], {type: 'application/json'}));
    const a = node('a', {href: url, download: filename}); shadow.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function briefText(pack = state, title = 'BAMBU website final review') {
    const lines = [title, 'Draft decisions only. Production deployment requires separate approval.', ''];
    for (const item of Object.values(pack.items)) {
      lines.push((item.decision === 'chosen' ? 'CHOSEN' : 'DRAFT') + ' · ' + item.label, 'Page: ' + (item.route === '*' ? 'Shared website element' : item.route));
      if (item.kind === 'text') lines.push('Wording: ' + item.value.parts.join(' '));
      else if (item.kind === 'sequence') lines.push('Rotating words: ' + item.value.words.join(', '));
      else if (item.kind === 'image' || item.kind === 'background') lines.push('Image: ' + (item.value.src.startsWith('data:') ? 'Uploaded image — included in the JSON export' : item.value.src), 'Fit: ' + item.value.fit + '; position: ' + item.value.position);
      else lines.push('Design: ' + Object.entries(item.value).map(([k, v]) => k + ': ' + v).join('; '));
      if (item.note.trim()) lines.push('REQUEST: ' + item.note.trim());
      if (item.options.length) lines.push('Saved alternatives: ' + item.options.map(x => x.label).join(', '));
      lines.push('');
    }
    if (!Object.keys(pack.items).length) lines.push('No choices saved yet.');
    return lines.join('\n');
  }
  async function copyBrief() {
    const text = briefText();
    try { await navigator.clipboard.writeText(text); notice('Review brief copied. Paste it into our chat to continue. Images travel in the JSON export.'); }
    catch {
      const fallback = node('textarea', {class: 'studio-copy-fallback', rows: 8, readonly: '', 'aria-label': 'Review brief to copy'}); fallback.value = text;
      body.prepend(fallback); fallback.focus(); fallback.select(); notice('Select and copy the review brief below. Images travel in the JSON export.');
    }
  }
  async function importReview(file) {
    if (!file) return;
    if (file.size > MAX_PACK) { notice('Choose a review JSON smaller than 9 MB.'); return; }
    try {
      const incoming = sanitisePack(JSON.parse(await file.text()));
      const conflicts = Object.keys(incoming.items).filter(key => state.items[key] && JSON.stringify(state.items[key]) !== JSON.stringify(incoming.items[key]));
      if (conflicts.length) {
        notice('This file has ' + conflicts.length + ' items that differ from your current draft. Choose how to combine them.');
        const actions = node('div', {class: 'studio-import-choice'}, [node('p', {text: 'Existing choices are preserved until you choose.'}), button('Keep my current choices', () => finishImport(incoming, false, actions)), button('Use imported choices for conflicts', () => finishImport(incoming, true, actions))]); body.prepend(actions);
      } else finishImport(incoming, false);
    } catch (error) { notice(error.message || 'This review could not be imported. Your existing choices are unchanged.'); }
  }
  function finishImport(incoming, replace, actions) {
    const next = {...state, items: replace ? {...state.items, ...incoming.items} : {...incoming.items, ...state.items}};
    if (!withinLimits(next)) return;
    pushUndo();
    state = next;
    actions?.remove(); originalView = false; applyAll(); persist('Review imported. Matching items are previewed; unmatched items are kept for review.'); renderEditor(); renderBrowser();
  }
  function mount() {
    if (host) return;
    host = node('div', {id: 'bambu-review-studio'}); shadow = host.attachShadow({mode: 'open'});
    shadow.append(node('link', {rel: 'stylesheet', href: '/bambu-review-studio.css?v=20261209a'}));
    highlight = node('div', {class: 'studio-highlight', hidden: '', 'aria-hidden': 'true'}); shadow.append(highlight);
    const launcher = button('Preview studio', () => { setOpen(true); shadow.querySelector('.studio-close').focus(); }, 'studio-launcher', {'aria-label': 'Open the BAMBU website preview studio'}); shadow.append(launcher);
    panel = node('aside', {class: 'studio-panel', 'aria-label': 'BAMBU website preview studio', hidden: ''});
    const title = node('div', {class: 'studio-title'}, [node('span', {class: 'studio-eyebrow', text: 'BAMBU / FINAL REVIEW'}), node('h2', {text: 'Preview studio'})]);
    panel.append(node('header', {class: 'studio-header'}, [title, button('×', () => setOpen(false), 'studio-close', {'aria-label': 'Close preview studio'})]));
    count = node('p', {class: 'studio-count'});
    panel.append(node('div', {class: 'studio-context'}, [node('p', {'data-storage': '', text: 'Saved on this device · export to share'}), count]));
    const browser = node('div', {class: 'studio-browser'});
    pickerButton = button('Select on the page', () => setPicking(!picking), 'studio-pick', {'aria-pressed': 'false'}); browser.append(pickerButton);
    const filters = select([['all', 'All page items'], ['text', 'Wording'], ['sequence', 'Rotating words'], ['image', 'Images'], ['background', 'Background images'], ['graphic', 'Graphics'], ['section', 'Sections & layouts'], ['site', 'Website-wide choices']], 'all', 'Filter page items'); filters.addEventListener('change', () => { activeKind = filters.value; renderBrowser(); });
    const search = node('input', {type: 'search', placeholder: 'Find wording or an image…', 'aria-label': 'Search page items'}); search.addEventListener('input', () => { searchTerm = search.value.toLowerCase().trim(); renderBrowser(); });
    browser.append(node('div', {class: 'studio-browser-filters'}, [filters, search]));
    browserSelect = node('select', {'aria-label': 'Choose a page item to review'}); browserSelect.addEventListener('change', () => selectEntry(entries.get(browserSelect.value), true)); browser.append(browserSelect);
    panel.append(browser);
    body = node('div', {class: 'studio-body'}); panel.append(body);
    const actions = node('div', {class: 'studio-toolbar'});
    actions.append(button('Compare with original', () => { originalView = !originalView; applyAll(); notice(originalView ? 'Showing the original website. Your draft is still saved.' : 'Showing your draft choices.'); }, '', {'data-action': 'compare', 'aria-pressed': 'false'}));
    actions.append(button('Undo', () => { if (!undoStack.length) return; state = undoStack.pop(); originalView = false; for (const entry of entries.values()) restoreEntry(entry); applyAll(); persist('Last change undone.'); renderEditor(); renderBrowser(); }, '', {'data-action': 'undo'}));
    actions.append(button('All saved choices', () => { selected = null; setPicking(false); renderEditor(); renderBrowser(); }, ''));
    panel.append(actions);
    const portable = node('div', {class: 'studio-portable'});
    portable.append(button('Export review', downloadReview, 'studio-primary'), button('Copy brief for our chat', copyBrief));
    const importer = node('input', {type: 'file', accept: '.json,application/json', id: 'studio-import', class: 'studio-file-input', 'aria-label': 'Import a saved review'});
    importer.addEventListener('change', () => { importReview(importer.files[0]); importer.value = ''; });
    portable.append(field('Import a saved review', importer)); panel.append(portable);
    status = node('p', {class: 'studio-status', role: 'status', 'aria-live': 'polite', text: 'Choices are drafts. Nothing is published or sent from this studio.'}); panel.append(status);
    shadow.append(panel); document.body.append(host); document.documentElement.classList.add('bambu-review-studio-active');
    const pageStyle = node('style', {text: 'html.bambu-review-studio-picking main,html.bambu-review-studio-picking header,html.bambu-review-studio-picking footer{cursor:crosshair!important}html.bambu-review-studio-active .bambu-palette-review{display:none!important}' }); document.head.append(pageStyle);
    document.addEventListener('pointermove', event => { if (!picking || event.composedPath().includes(host)) return; const entry = findEntry(event.target, event.shiftKey); outline(entry?.elements.find(x => x === event.target || x.contains(event.target)) || entry?.elements.find(visible)); }, {passive: true});
    document.addEventListener('click', event => {
      if (event.composedPath().includes(host)) return;
      if (picking) { const entry = findEntry(event.target, event.shiftKey); event.preventDefault(); event.stopImmediatePropagation(); if (entry) selectEntry(entry); else notice('Try another item, or use the item list to choose a section.'); return; }
      const a = event.target.closest?.('a[href]'); if (!a || a.hasAttribute('download')) return;
      try { const url = new URL(a.href, location.href); if (url.origin === location.origin && !/\.[a-z0-9]+$/i.test(url.pathname.replace(/\.html$/, '')) && !url.pathname.startsWith('/assets/')) { url.searchParams.set('review', '1'); a.href = url.href; } } catch {}
    }, true);
    document.addEventListener('keydown', event => { if (event.key !== 'Escape') return; if (picking) { setPicking(false); pickerButton.focus(); event.preventDefault(); } else if (open && event.composedPath().includes(host)) { setOpen(false); event.preventDefault(); } });
    window.addEventListener('scroll', positionHighlight, {passive: true}); window.addEventListener('resize', () => { applyAll(); renderBrowser(); });
    window.addEventListener('bambu:hero-review-ready', () => { registerHeroSequence(); applyAll(); renderBrowser(); if (open) window.BambuHeroWordReview?.pause(); });
    window.addEventListener('beforeunload', event => { if (!saved && Object.keys(state.items).length) { event.preventDefault(); event.returnValue = ''; } });
    const observer = new MutationObserver(mutations => {
      if (!mutations.some(change => !(change.target === host || host.contains(change.target)))) return;
      clearTimeout(scanTimer); scanTimer = setTimeout(scan, 200);
    }); observer.observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['open', 'hidden']});
    const footerEntry = {key: 'shared/site/footer-line/00000001', kind: 'site', route: '*', shared: null, selector: 'html[data-footer-review]', fingerprint: hash('bambu-footer-line-v1'), label: 'Footer accent line', original: {footer: ['multi', 'plain', 'none'].includes(document.documentElement.dataset.footerReview) ? document.documentElement.dataset.footerReview : 'multi'}, elements: [document.documentElement]};
    entries.set(footerEntry.key, footerEntry);
    scan(); renderEditor(); renderCounts();
    if (recoveryRaw !== null) notice('An earlier draft needs recovery. It is preserved; new changes will stay in memory until you export them or replace that draft.');
    setOpen(true);
  }
  function registerHeroSequence() {
    const api = window.BambuHeroWordReview;
    const el = document.querySelector('[data-cine-word]');
    if (!api || !el || !Array.isArray(api.originalWords) || entries.has('page/sequence/homepage-words/00000001')) return;
    const original = validValue('sequence', {words: api.originalWords});
    if (!original) return;
    const entry = {key: 'page/sequence/homepage-words/00000001', kind: 'sequence', route: '/', shared: null, selector: '[data-cine-word]', fingerprint: hash(original.words.join('|')), label: 'Homepage rotating words', original, elements: [el]};
    entries.set(entry.key, entry);
    elementEntries.set(el, {...(elementEntries.get(el) || {}), sequence: entry});
  }
  window.BambuReviewStudio = Object.freeze({
    version: VERSION,
    round: REVIEW_ROUND,
    open: () => host && setOpen(true),
    registerAssets: items => { if (!Array.isArray(items)) return; items.slice(0, 100).forEach(item => addAsset(item?.src, item?.label)); if (selected) renderEditor(); },
    getReview: () => clone(state),
    getItems: () => [...entries.values()].filter(entry => entry.elements.some(visible)).map(({key, kind, label, route, selector}) => ({key, kind, label, route, selector})),
    refresh: () => host && scan()
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(mount, 350), {once: true}); else setTimeout(mount, 350);
})();
