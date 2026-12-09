/* Focused DOM integration tests for the optional BAMBU review studio.
 * Run: NODE_PATH=/path/to/node_modules node --test tools/test_review_studio.cjs
 * Requires jsdom 26+. These tests do not constitute rendered/browser acceptance.
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = () => fs.readFileSync(path.join(ROOT, 'bambu-review-studio.js'), 'utf8');
const HERO_SOURCE = () => fs.readFileSync(path.join(ROOT, 'hero-cinematic-trial.js'), 'utf8');
const fixture = `<!doctype html><html lang="en-GB"><head><title>Studio test</title></head><body>
<header><nav aria-label="Main navigation"><a data-bambu-primary-nav href="/about">About us</a><a data-bambu-primary-nav href="/contact">Get in touch</a></nav>
<details class="mobile-nav"><summary>Menu</summary><nav><a data-bambu-primary-nav href="/about">About us</a><a data-bambu-primary-nav href="/contact">Get in touch</a></nav></details></header>
<main id="main" class="approach-redesign"><section id="approach-process" class="bambu-practical-process"><div class="bambu-phase-heading"><div class="bambu-phase-headline"><h1 id="approach-process-editorial-title">Five connected phases.<br><em>One accountable conversation.</em></h1></div>
<figure class="bambu-phase-art" aria-hidden="true"><img src="/assets/process/bambu/materials-workshop-ed-faceless.webp" alt="" width="1448" height="1086"></figure>
<p class="bambu-phase-lead">The practical decisions, responsibilities and deliverables from the first conversation to handover and aftercare.</p></div>
<p id="linked-copy">Start with <em>clarity</em> and <a href="/contact">talk to us</a> today.</p>
<p hidden id="hidden-copy">Hidden source must remain untouched.</p>
</section><section id="second-section"><h2>Useful decisions</h2><p>Another piece of wording.</p></section></main>
<footer class="site-footer"><a href="/contact">Get in touch</a><p>Commercial interior design and fit-out, London and across the UK.</p></footer>
</body></html>`;
const heroFixture = `<!doctype html><html class="bambu-cinematic-trial" lang="en-GB"><head><title>Homepage test</title></head><body><header><a href="/about">About us</a></header><main id="main" class="bambu-home"><section class="paper-welcome"><h1 id="home-title"><span class="cine-paper-title" style="display:none">Together, we create spaces that are purposeful.</span><span class="cine-title" aria-hidden="true">We design and build workplaces with <span data-cine-word>character</span>.</span><span class="cine-title-a11y">We design and build workplaces with character.</span></h1><p>We’re workplace designers and creative builders.</p></section></main><footer><a href="/contact">Get in touch</a></footer></body></html>`;

async function boot({ url = 'http://localhost/approach?review=1', html = fixture, storage = {}, repeat = false, hero = false } = {}) {
  const faults = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', error => faults.push(error));
  const dom = new JSDOM(html, { url, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole });
  const { window } = dom;
  const heroTimers = new Map();
  let timerId = 1000000;
  if (hero) {
    const nativeSet = window.setTimeout.bind(window);
    const nativeClear = window.clearTimeout.bind(window);
    window.setTimeout = (fn, ms, ...args) => {
      if (ms !== 3500 && ms !== 165) return nativeSet(fn, ms, ...args);
      const id = ++timerId; heroTimers.set(id, {fn: () => fn(...args), ms}); return id;
    };
    window.clearTimeout = id => { if (!heroTimers.delete(id)) nativeClear(id); };
  }
  window.CSS = { escape: value => String(value).replace(/[^a-zA-Z0-9_-]/g, char => '\\' + char) };
  window.matchMedia = query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  window.HTMLElement.prototype.scrollIntoView = function () {};
  window.HTMLElement.prototype.getBoundingClientRect = function () {
    const hidden = this.closest('[hidden]');
    return { x: 0, y: 0, top: 0, left: 0, right: hidden ? 0 : 500, bottom: hidden ? 0 : 100, width: hidden ? 0 : 500, height: hidden ? 0 : 100, toJSON() { return this; } };
  };
  window.HTMLElement.prototype.getClientRects = function () { return this.closest('[hidden]') ? [] : [this.getBoundingClientRect()]; };
  window.ResizeObserver = class { observe() {} disconnect() {} unobserve() {} };
  window.IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} };
  const blobs = [];
  const downloads = [];
  window.URL.createObjectURL = blob => { blobs.push(blob); return 'blob:http://localhost/test-' + blobs.length; };
  window.URL.revokeObjectURL = () => {};
  window.HTMLAnchorElement.prototype.click = function () {
    if (this.download) downloads.push(this.download);
    else window.HTMLElement.prototype.click.call(this);
  };
  const clipboard = [];
  Object.defineProperty(window.navigator, 'clipboard', { value: { writeText: async value => { clipboard.push(value); } } });
  window.confirm = () => true;
  const alerts = [];
  window.alert = value => alerts.push(String(value));
  for (const [key, value] of Object.entries(storage)) window.localStorage.setItem(key, value);
  if (hero) window.eval(HERO_SOURCE());
  window.eval(SOURCE());
  if (repeat) window.eval(SOURCE());
  await tick(440);
  return { dom, window, document: window.document, faults, blobs, downloads, clipboard, alerts, heroTimers,
    runHeroTimer(ms) { const timer = [...heroTimers].find(([, value]) => value.ms === ms); assert.ok(timer, 'Expected hero timer: ' + ms); heroTimers.delete(timer[0]); timer[1].fn(); },
    close: () => window.close() };
}

function tick(ms = 15) { return new Promise(resolve => setTimeout(resolve, ms)); }
function storageOf(window) { return Object.fromEntries(Array.from({ length: window.localStorage.length }, (_, i) => window.localStorage.key(i)).map(key => [key, window.localStorage.getItem(key)])); }
function plain(value) { return JSON.parse(JSON.stringify(value)); }
function blobText(window, blob) { return new Promise((resolve, reject) => { const reader = new window.FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsText(blob); }); }
function attributesOf(element) { return Object.fromEntries([...element.attributes].filter(attr => attr.name !== 'style' || attr.value).map(attr => [attr.name, attr.value])); }
function control(scope, label, type = 'button') {
  const found = [...scope.querySelectorAll(type)].find(el => (el.getAttribute('aria-label') || el.textContent || '').trim() === label);
  assert.ok(found, 'Expected control: ' + label);
  return found;
}
function setValue(window, element, value) {
  assert.ok(element, 'Expected input');
  element.value = value;
  element.dispatchEvent(new window.Event('input', { bubbles: true }));
  element.dispatchEvent(new window.Event('change', { bubbles: true }));
}

function studio(page) {
  const host = page.document.querySelector('#bambu-review-studio');
  assert.ok(host, 'Studio mounted');
  assert.ok(host.shadowRoot, 'Studio has isolated controls');
  return host.shadowRoot;
}
function choose(page, predicate) {
  const entry = page.window.BambuReviewStudio.getItems().find(predicate);
  assert.ok(entry, 'Expected review item');
  const input = studio(page).querySelector('[aria-label="Choose a page item to review"]');
  setValue(page.window, input, entry.key);
  return entry;
}
function review(page) { return plain(page.window.BambuReviewStudio.getReview()); }
function save(page, chosen = false) { control(studio(page), chosen ? 'Choose this' : 'Preview & save draft').click(); }
async function importPack(page, pack) {
  const input = studio(page).querySelector('#studio-import');
  const raw = typeof pack === 'string' ? pack : JSON.stringify(pack);
  Object.defineProperty(input, 'files', {configurable: true, value: [{size: raw.length, text: async () => raw}]});
  input.dispatchEvent(new page.window.Event('change', {bubbles: true}));
  await tick(25);
}
function stateItem(page, kind = 'text') {
  const entry = choose(page, e => e.kind === kind && (kind !== 'text' || e.selector === '#linked-copy'));
  save(page);
  return {entry, pack: review(page)};
}

test('studio requires an explicitly enabled preview host; production drafts are inert', async () => {
  for (const url of ['https://bambuinteriors.co.uk/approach?review=1', 'https://space.bambuinteriors.co.uk/?review=1', 'https://review-foo.edwardparadise.workers.dev.evil.example/?review=1', 'http://localhost/approach', 'http://localhost/approach?review=0']) {
    const page = await boot({url});
    try {
      assert.equal(page.window.BambuReviewStudio, undefined, url);
      assert.equal(page.document.querySelector('#bambu-review-studio'), null, url);
    } finally { page.close(); }
  }
  const page = await boot({url: 'https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev/approach?review=1', repeat: true});
  try {
    assert.equal(page.document.querySelectorAll('#bambu-review-studio').length, 1);
    assert.ok(page.window.BambuReviewStudio.getItems().length > 10);
    assert.deepEqual(page.faults, []);
  } finally { page.close(); }
});

test('the final round isolates earlier decisions and exports every archived item without rewriting them', async () => {
  const seed = await boot();
  let legacy;
  try {
    const {entry, pack} = stateItem(seed);
    pack.items[entry.key].value.parts[0] = 'Earlier choice that must not auto-apply ';
    pack.items[entry.key].note = 'Keep this earlier request.';
    pack.items[entry.key].decision = 'chosen';
    for (let i = 0; i < 80; i++) pack.items['page/retired/text/archive' + i + '/12345678'] = {
      kind: 'text', route: '/retired', selector: '#retired-' + i, fingerprint: '12345678', label: 'Unmatched earlier item ' + i,
      value: {parts: ['Archived wording ' + i]}, options: [], note: 'Earlier request ' + i, decision: 'draft', updatedAt: '2026-12-09T09:00:00Z'
    };
    delete pack.round;
    legacy = JSON.stringify(pack);
  } finally { seed.close(); }
  const page = await boot({storage: {'bambu-website-review-v1': legacy}});
  let stored;
  try {
    assert.equal(page.window.BambuReviewStudio.round, 'final-20261209');
    assert.equal(Object.keys(review(page).items).length, 0);
    assert.equal(page.document.querySelector('#linked-copy').textContent, 'Start with clarity and talk to us today.');
    assert.match(studio(page).querySelector('.studio-count').textContent, /^0 saved items/);
    assert.match(studio(page).querySelector('.studio-previous-review summary').textContent, /81 saved items/);
    assert.equal(page.window.localStorage.getItem('bambu-website-review-v1'), legacy);
    assert.equal(page.window.localStorage.getItem('bambu-website-review-v1-final-20261209'), null);
    const previous = studio(page).querySelector('.studio-previous-review');
    previous.open = true;
    await tick();
    const previousContents = previous.querySelector('[aria-label="Previous review contents"]');
    assert.ok(previousContents.readOnly);
    assert.match(previousContents.value, /Earlier choice that must not auto-apply/);
    assert.match(previousContents.value, /Earlier request 79/);
    control(studio(page), 'Export previous review').click();
    assert.equal(await blobText(page.window, page.blobs[0]), legacy, 'Archive exports exact original bytes, including unmatched entries');
    assert.equal(page.downloads[0], 'bambu-website-previous-review.json');
    assert.equal(Object.keys(review(page).items).length, 0);
    choose(page, e => e.kind === 'text' && e.selector === '#linked-copy');
    setValue(page.window, studio(page).querySelector('[aria-label="Edit text part 1"]'), 'My final wording');
    save(page, true);
    assert.equal(page.window.localStorage.getItem('bambu-website-review-v1'), legacy);
    assert.equal(Object.keys(JSON.parse(page.window.localStorage.getItem('bambu-website-review-v1-final-20261209')).items).length, 1);
    control(studio(page), 'Export review').click();
    assert.match(page.downloads[1], /^bambu-website-final-review-/);
    const currentExport = JSON.parse(await blobText(page.window, page.blobs[1]));
    assert.equal(currentExport.round, 'final-20261209');
    assert.equal(Object.keys(currentExport.items).length, 1);
    stored = storageOf(page.window);
  } finally { page.close(); }
  const reloaded = await boot({storage: stored});
  try {
    assert.match(reloaded.document.querySelector('#linked-copy').textContent, /^My final wording/);
    assert.equal(Object.keys(review(reloaded).items).length, 1);
    assert.equal(reloaded.window.localStorage.getItem('bambu-website-review-v1'), legacy);
  } finally { reloaded.close(); }
});

test('an unreadable previous review remains downloadable without blocking final-round saving', async () => {
  const raw = '{"site":"bambu-website","items":BROKEN';
  const page = await boot({storage: {'bambu-website-review-v1': raw}});
  try {
    assert.match(studio(page).querySelector('.studio-previous-review').textContent, /original file is preserved/);
    control(studio(page), 'Export previous review').click();
    assert.equal(await blobText(page.window, page.blobs[0]), raw);
    stateItem(page);
    assert.equal(Object.keys(review(page).items).length, 1);
    assert.ok(page.window.localStorage.getItem('bambu-website-review-v1-final-20261209'));
    assert.equal(page.window.localStorage.getItem('bambu-website-review-v1'), raw);
    assert.match(studio(page).querySelector('[data-storage]').textContent, /^Saved/);
  } finally { page.close(); }
});

test('legacy version-one exports import explicitly into the final round and cannot rename it', async () => {
  const seed = await boot();
  let pack;
  try { pack = stateItem(seed).pack; delete pack.round; }
  finally { seed.close(); }
  const page = await boot();
  try {
    await importPack(page, pack);
    assert.equal(review(page).version, 1);
    assert.equal(review(page).round, 'final-20261209');
    assert.equal(Object.keys(review(page).items).length, 1);
    const incoming = plain(pack); incoming.round = 'untrusted-other-round';
    await importPack(page, incoming);
    assert.equal(review(page).round, 'final-20261209');
    assert.equal(page.window.localStorage.getItem('bambu-website-review-v1'), null);
  } finally { page.close(); }
});

test('text editing preserves inline emphasis and links; original comparison, undo and reload work', async () => {
  const page = await boot();
  let stored;
  try {
    const entry = choose(page, e => e.kind === 'text' && e.selector === '#linked-copy');
    const before = page.document.querySelector('#linked-copy').innerHTML;
    const inputs = [...studio(page).querySelectorAll('.studio-edit-controls textarea')];
    assert.equal(inputs.length, 5);
    ['Plan with', 'confidence', 'and', 'speak to BAMBU', 'whenever you are ready.'].forEach((value, i) => setValue(page.window, inputs[i], value));
    save(page, true);
    const element = page.document.querySelector('#linked-copy');
    assert.equal(element.querySelector('em').textContent, 'confidence');
    assert.equal(element.querySelector('a').textContent, 'speak to BAMBU');
    assert.equal(element.querySelector('a').getAttribute('href'), '/contact');
    assert.equal(review(page).items[entry.key].decision, 'chosen');
    const changed = element.innerHTML;
    control(studio(page), 'Compare with original').click();
    assert.equal(element.innerHTML, before);
    control(studio(page), 'Back to my draft').click();
    assert.equal(element.innerHTML, changed);
    stored = storageOf(page.window);
    control(studio(page), 'Undo').click();
    assert.equal(element.innerHTML, before);
    assert.equal(Object.keys(review(page).items).length, 0);
  } finally { page.close(); }
  const restored = await boot({storage: stored});
  try {
    assert.equal(restored.document.querySelector('#linked-copy em').textContent, 'confidence');
    assert.equal(restored.document.querySelector('#linked-copy a').getAttribute('href'), '/contact');
  } finally { restored.close(); }
});

test('empty text parts can be restored and HTML-like wording remains inert text', async () => {
  const page = await boot();
  try {
    choose(page, e => e.kind === 'text' && e.selector === '#linked-copy');
    const original = page.document.querySelector('#linked-copy').innerHTML;
    let fields = [...studio(page).querySelectorAll('.studio-edit-controls textarea')];
    setValue(page.window, fields[1], '');
    setValue(page.window, fields[3], '<img src=x onerror="alert(1)">');
    save(page);
    assert.equal(page.document.querySelector('#linked-copy em').textContent, '');
    assert.equal(page.document.querySelector('#linked-copy img'), null);
    assert.equal(page.document.querySelector('#linked-copy a').textContent, '<img src=x onerror="alert(1)">');
    control(studio(page), 'Use the original').click();
    assert.equal(page.document.querySelector('#linked-copy').innerHTML, original);
    assert.deepEqual(page.alerts, []);
  } finally { page.close(); }
});

test('shared navigation edits persist across routes and desktop/mobile copies', async () => {
  const page = await boot();
  let stored;
  try {
    const entry = choose(page, e => e.kind === 'text' && e.route === '*' && e.label === 'About us');
    setValue(page.window, studio(page).querySelector('[aria-label="Edit the wording"]'), 'About BAMBU');
    save(page);
    assert.equal(review(page).items[entry.key].route, '*');
    assert.deepEqual([...page.document.querySelectorAll('header a[href="/about"]')].map(el => el.textContent), ['About BAMBU', 'About BAMBU']);
    stored = storageOf(page.window);
  } finally { page.close(); }
  const next = await boot({url: 'http://localhost/team?review=1', storage: stored});
  try {
    assert.deepEqual([...next.document.querySelectorAll('header a[href="/about"]')].map(el => el.textContent), ['About BAMBU', 'About BAMBU']);
  } finally { next.close(); }
});

test('decorative images are selectable; swapping restores srcset and picture sources', async () => {
  const html = fixture.replace('<img src="/assets/process/bambu/materials-workshop-ed-faceless.webp" alt="" width="1448" height="1086">', '<picture><source srcset="/assets/original-large.webp" media="(min-width:700px)"><img src="/assets/process/bambu/materials-workshop-ed-faceless.webp" srcset="/assets/original-small.webp 400w, /assets/original-large.webp 1000w" sizes="50vw" alt="" width="1448" height="1086"></picture>');
  const page = await boot({html});
  try {
    choose(page, e => e.kind === 'image');
    const image = page.document.querySelector('main img');
    const before = attributesOf(image);
    const source = page.document.querySelector('picture source');
    const sourceBefore = attributesOf(source);
    setValue(page.window, studio(page).querySelector('[aria-label="Choose an existing image"]'), '/assets/process/bambu/materials-selection.webp');
    setValue(page.window, studio(page).querySelector('[aria-label="Image fit"]'), 'contain');
    save(page);
    assert.equal(image.getAttribute('src'), '/assets/process/bambu/materials-selection.webp');
    assert.equal(image.getAttribute('srcset'), null);
    assert.ok(!source.getAttribute('srcset'), 'Picture sources must not override the selected preview');
    control(studio(page), 'Use the original').click();
    assert.deepEqual(attributesOf(image), before);
    assert.deepEqual(attributesOf(source), sourceBefore);
  } finally { page.close(); }
});

test('stale source wording is never overwritten by an older saved draft', async () => {
  const page = await boot();
  let stored;
  try {
    choose(page, e => e.kind === 'text' && e.selector === '#linked-copy');
    setValue(page.window, studio(page).querySelector('[aria-label="Edit text part 1"]'), 'Old reviewed introduction');
    save(page);
    stored = storageOf(page.window);
  } finally { page.close(); }
  const newer = await boot({html: fixture.replace('Start with <em>clarity</em>', 'The newly approved <em>direction</em>'), storage: stored});
  try {
    assert.equal(newer.document.querySelector('#linked-copy').textContent, 'The newly approved direction and talk to us today.');
    assert.equal(Object.keys(review(newer).items).length, 1, 'Unmatched decision remains exportable');
    assert.match(studio(newer).textContent, /Not matched on this page/);
  } finally { newer.close(); }
});

test('malformed or unsafe imported values leave current drafts unchanged', async () => {
  const page = await boot();
  try {
    const {entry, pack} = stateItem(page, 'image');
    const before = review(page);
    const mutations = [
      raw => { raw.items[entry.key].value.src = 'javascript:alert(1)'; },
      raw => { raw.items[entry.key].value.src = 'https://evil.example/photo.webp'; },
      raw => { raw.items[entry.key].value.src = '//evil.example/photo.webp'; },
      raw => { raw.items[entry.key].value.src = 'data:image/svg+xml;base64,PHN2Zy8+'; },
      raw => { raw.items[entry.key].value.src = '/assets/%2e%2e/private/photo.webp'; },
      raw => { raw.items[entry.key].value.fit = 'url(https://evil.example)'; },
      raw => { raw.items[entry.key].kind = 'script'; },
      raw => { raw.items[entry.key].route = 'https://evil.example'; },
      raw => { raw.items[entry.key].fingerprint = 'wrong'; }
    ];
    for (const mutate of mutations) {
      const incoming = plain(pack); mutate(incoming); await importPack(page, incoming);
      assert.deepEqual(review(page), before);
    }
    await importPack(page, '{"site":');
    assert.deepEqual(review(page), before);
    assert.equal(page.document.querySelector('main img').getAttribute('src'), '/assets/process/bambu/materials-workshop-ed-faceless.webp');
    assert.deepEqual(page.alerts, []);
  } finally { page.close(); }
});

test('requests and alternatives are retained, copied and exported without sending', async () => {
  const page = await boot();
  try {
    const entry = choose(page, e => e.kind === 'text' && e.selector === '#approach-process-editorial-title');
    assert.ok(studio(page).querySelectorAll('.studio-option').length >= 2, 'Prepared wording choices exist');
    control(studio(page), 'Preview this option').click();
    setValue(page.window, studio(page).querySelector('[aria-label="Name this alternative"]'), 'My preferred direction');
    control(studio(page), 'Save as an alternative').click();
    setValue(page.window, studio(page).querySelector('[aria-label="Request more options or describe a change"]'), 'Please prepare three warmer versions. Keep all faces blank.');
    control(studio(page), 'Save this request').click();
    assert.equal(review(page).items[entry.key].options.length, 1);
    assert.match(review(page).items[entry.key].note, /three warmer/);
    control(studio(page), 'Copy brief for our chat').click();
    await tick();
    assert.equal(page.clipboard.length, 1);
    assert.match(page.clipboard[0], /REQUEST: Please prepare three warmer/);
    assert.match(page.clipboard[0], /Production deployment requires separate approval/);
    control(studio(page), 'Export review').click();
    assert.equal(page.blobs.length, 1);
    assert.match(studio(page).querySelector('[role="status"]').textContent, /Add the JSON file to our chat/);
  } finally { page.close(); }
});

test('import conflicts preserve existing choices until the user selects a resolution', async () => {
  const page = await boot();
  try {
    const {entry, pack} = stateItem(page);
    const incoming = plain(pack);
    incoming.items[entry.key].value.parts[0] = 'Imported version ';
    await importPack(page, incoming);
    assert.equal(page.document.querySelector('#linked-copy').textContent, 'Start with clarity and talk to us today.');
    control(studio(page), 'Keep my current choices').click();
    assert.equal(page.document.querySelector('#linked-copy').textContent, 'Start with clarity and talk to us today.');
    await importPack(page, incoming);
    control(studio(page), 'Use imported choices for conflicts').click();
    assert.match(page.document.querySelector('#linked-copy').textContent, /^Imported version/);
  } finally { page.close(); }
});

test('raster upload bytes survive export/import; unsupported and oversized files are rejected', async () => {
  const page = await boot();
  let exported;
  const pixel = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+cG3cAAAAASUVORK5CYII=';
  try {
    const entry = choose(page, e => e.kind === 'image');
    const upload = studio(page).querySelector('[aria-label="Upload an image for this preview"]');
    for (const file of [{type: 'image/svg+xml', size: 40}, {type: 'image/png', size: 1800001}]) {
      Object.defineProperty(upload, 'files', {configurable: true, value: [file]});
      upload.dispatchEvent(new page.window.Event('change', {bubbles: true}));
      assert.equal(Object.keys(review(page).items).length, 0);
      assert.match(studio(page).querySelector('[role="status"]').textContent, /under 1.8 MB/);
    }
    // jsdom has no image decoder. Simulate its success callback, while exercising
    // real File/FileReader bytes, validation, draft persistence and JSON transfer.
    page.window.Image = class { set src(value) { this.value = value; setTimeout(() => this.onload(), 0); } };
    const file = new page.window.File([Buffer.from(pixel, 'base64')], 'test-pixel.png', {type: 'image/png'});
    Object.defineProperty(upload, 'files', {configurable: true, value: [file]});
    upload.dispatchEvent(new page.window.Event('change', {bubbles: true}));
    await tick(70);
    exported = review(page);
    assert.equal(exported.items[entry.key].value.src, 'data:image/png;base64,' + pixel);
    assert.equal(page.document.querySelector('main img').src, 'data:image/png;base64,' + pixel);
    assert.match(studio(page).querySelector('[role="status"]').textContent, /included in the exported review/);
  } finally { page.close(); }
  const next = await boot();
  try {
    await importPack(next, exported);
    assert.equal(next.document.querySelector('main img').src, 'data:image/png;base64,' + pixel);
    assert.equal(Object.keys(review(next).items).length, 1);
  } finally { next.close(); }
});

test('storage failure is reported and the in-memory review remains exportable', async () => {
  const page = await boot();
  try {
    choose(page, e => e.kind === 'text' && e.selector === '#linked-copy');
    Object.defineProperty(page.window.Storage.prototype, 'setItem', {configurable: true, value() { throw new page.window.DOMException('Quota exceeded', 'QuotaExceededError'); }});
    setValue(page.window, studio(page).querySelector('[aria-label="Edit text part 1"]'), 'Keep this despite full storage');
    save(page);
    assert.equal(Object.keys(review(page).items).length, 1);
    assert.match(studio(page).querySelector('[data-storage]').textContent, /Not saved/);
    assert.match(studio(page).querySelector('[role="status"]').textContent, /could not save/);
    control(studio(page), 'Export review').click();
    assert.equal(page.blobs.length, 1);
  } finally { page.close(); }
});

test('section treatments restore original inline values and leave other sections intact', async () => {
  const page = await boot({html: fixture.replace('<section id="second-section">', '<section id="second-section" style="background-color:rgb(250,250,250);padding-top:12px">')});
  try {
    choose(page, e => e.kind === 'section' && e.selector === '#second-section');
    const section = page.document.querySelector('#second-section');
    const original = section.getAttribute('style');
    const untouched = page.document.querySelector('#approach-process').getAttribute('style');
    setValue(page.window, studio(page).querySelector('[aria-label="Section background"]'), 'ink');
    setValue(page.window, studio(page).querySelector('[aria-label="Section spacing"]'), 'roomy');
    save(page);
    assert.equal(section.style.backgroundColor, 'rgb(52, 70, 74)');
    assert.equal(section.querySelector('p').style.color, 'rgb(244, 243, 238)');
    assert.equal(page.document.querySelector('#approach-process').getAttribute('style'), untouched);
    control(studio(page), 'Use the original').click();
    assert.equal(section.style.backgroundColor, 'rgb(250, 250, 250)');
    assert.equal(section.style.paddingTop, '12px');
    assert.equal(section.querySelector('p').style.color, '');
  } finally { page.close(); }
});

test('footer choice is compared, undone and persisted across review pages', async () => {
  const page = await boot();
  let stored;
  try {
    choose(page, e => e.kind === 'site' && e.label === 'Footer accent line');
    setValue(page.window, studio(page).querySelector('[aria-label="Footer accent line"]'), 'none');
    save(page, true);
    assert.equal(page.document.documentElement.dataset.footerReview, 'none');
    control(studio(page), 'Compare with original').click();
    assert.equal(page.document.documentElement.dataset.footerReview, 'multi');
    control(studio(page), 'Back to my draft').click();
    assert.equal(page.document.documentElement.dataset.footerReview, 'none');
    stored = storageOf(page.window);
    control(studio(page), 'Undo').click();
    assert.equal(page.document.documentElement.dataset.footerReview, 'multi');
  } finally { page.close(); }
  const next = await boot({url: 'http://localhost/team?review=1', storage: stored});
  try { assert.equal(next.document.documentElement.dataset.footerReview, 'none'); }
  finally { next.close(); }
});

test('reserved prototype keys in imported packs are rejected without changing the draft', async () => {
  const page = await boot();
  try {
    const {entry, pack} = stateItem(page);
    const before = review(page);
    for (const reserved of ['__proto__', 'constructor', 'prototype']) {
      const incoming = plain(pack);
      incoming.items = Object.create(null);
      incoming.items[reserved] = pack.items[entry.key];
      await importPack(page, incoming);
      assert.deepEqual(review(page), before, 'Rejected key: ' + reserved);
      assert.equal(Object.prototype.polluted, undefined);
    }
  } finally { page.close(); }
});

test('an oversized merged import is rejected atomically and leaves the previous review intact', async () => {
  const page = await boot();
  try {
    const makePack = offset => {
      const pack = {version: 1, site: 'bambu-website', items: {}};
      for (let i = 0; i < 8; i++) pack.items['page/unvisited/image/test' + (i + offset) + '/12345678'] = {
        kind: 'image', route: '/unvisited', selector: '#image-' + (i + offset), fingerprint: '12345678', label: 'Portable image ' + (i + offset),
        value: {src: 'data:image/png;base64,' + 'A'.repeat(600000), alt: '', fit: 'original', position: 'original'}, options: [], note: '', decision: 'draft'
      };
      return pack;
    };
    await importPack(page, makePack(0));
    const before = review(page);
    assert.equal(Object.keys(before.items).length, 8, 'First bounded pack imported');
    const storedBefore = storageOf(page.window);
    await importPack(page, makePack(8));
    assert.deepEqual(review(page), before, 'Over-limit merge must not partially apply');
    assert.deepEqual(storageOf(page.window), storedBefore, 'Previous persistent draft remains unchanged');
    assert.match(studio(page).querySelector('[role="status"]').textContent, /large|limit|9 MB|smaller/i);
  } finally { page.close(); }
});

test('editing a form label keeps form controls and user-entered values intact', async () => {
  const html = fixture.replace('</main>', '<section id="contact-form"><form><label for="contact-name">Your name</label><input id="contact-name" name="name" value="Ed"><label for="contact-note">Your project</label><textarea id="contact-note" name="note">My original note</textarea><button type="submit">Send enquiry</button></form></section></main>');
  const page = await boot({html});
  try {
    choose(page, e => e.kind === 'text' && e.label === 'Your name');
    setValue(page.window, studio(page).querySelector('[aria-label="Edit the wording"]'), 'Full name');
    save(page);
    assert.equal(page.document.querySelector('label[for="contact-name"]').textContent, 'Full name');
    assert.equal(page.document.querySelector('#contact-name').value, 'Ed');
    assert.equal(page.document.querySelector('#contact-note').value, 'My original note');
    assert.equal(page.document.querySelector('button[type="submit"]').type, 'submit');
    assert.ok(!page.window.BambuReviewStudio.getItems().some(e => e.label === 'My original note'), 'User form contents excluded');
  } finally { page.close(); }
});

test('actual production hero keeps its approved twenty-word cycle without a review API', async () => {
  const page = await boot({url: 'https://bambuinteriors.co.uk/', html: heroFixture, hero: true});
  try {
    assert.equal(page.window.BambuHeroWordReview, undefined);
    assert.equal(page.window.BambuReviewStudio, undefined);
    const expected = ['character', 'clarity', 'ambition', 'purpose', 'detail', 'style', 'warmth', 'identity', 'impact', 'craft', 'balance', 'energy', 'intent', 'confidence', 'care', 'vision', 'precision', 'quality', 'distinction', 'imagination'];
    const word = page.document.querySelector('[data-cine-word]');
    const seen = [];
    for (let i = 0; i < 20; i++) {
      seen.push(word.textContent);
      page.runHeroTimer(3500);
      assert.ok(word.classList.contains('cine-fading'));
      page.runHeroTimer(165);
    }
    assert.deepEqual(seen, expected);
    assert.equal(word.textContent, 'character');
    assert.equal(word.classList.contains('cine-fading'), false);
    assert.deepEqual(page.faults, []);
  } finally { page.close(); }
});

test('homepage word review pauses the ticker, edits visible and accessible wording, then resumes its chosen cycle', async () => {
  const page = await boot({url: 'http://localhost/?review=1', html: heroFixture, hero: true});
  let stored, exported;
  try {
    assert.equal(page.heroTimers.size, 0, 'Ticker pauses while studio is open');
    const entry = choose(page, e => e.kind === 'sequence');
    setValue(page.window, studio(page).querySelector('[aria-label="Homepage rotating words, one per line"]'), 'warmth\nclarity\ncraft');
    save(page, true);
    assert.deepEqual(plain(page.window.BambuHeroWordReview.getWords()), ['warmth', 'clarity', 'craft']);
    assert.equal(page.document.querySelector('[data-cine-word]').textContent, 'warmth');
    assert.equal(page.document.querySelector('.cine-title-a11y').textContent, 'We design and build workplaces with warmth.');
    assert.equal(page.heroTimers.size, 0);
    control(studio(page), 'Compare with original').click();
    assert.equal(page.document.querySelector('[data-cine-word]').textContent, 'character');
    control(studio(page), 'Back to my draft').click();
    assert.equal(page.document.querySelector('[data-cine-word]').textContent, 'warmth');
    choose(page, e => e.kind === 'text' && e.selector === '#home-title');
    const prefixFields = [...studio(page).querySelectorAll('.studio-edit-controls textarea')];
    assert.equal(prefixFields.length, 2, 'Only visible static prefix and punctuation are edited');
    setValue(page.window, prefixFields[0], 'We shape workplaces with');
    save(page);
    assert.equal(page.document.querySelector('.cine-title-a11y').textContent, 'We shape workplaces with warmth.');
    assert.equal(page.document.querySelector('.cine-paper-title').textContent, 'Together, we create spaces that are purposeful.');
    stored = storageOf(page.window); exported = review(page);
    control(studio(page), 'Close preview studio').click();
    await tick();
    page.runHeroTimer(3500); page.runHeroTimer(165);
    assert.equal(page.document.querySelector('[data-cine-word]').textContent, 'clarity');
    assert.equal(page.document.querySelector('.cine-title-a11y').textContent, 'We shape workplaces with clarity.');
    page.window.BambuReviewStudio.open();
    await tick();
    assert.equal(page.heroTimers.size, 0);
    choose(page, e => e.kind === 'sequence');
    control(studio(page), 'Use the original').click();
    assert.equal(page.document.querySelector('[data-cine-word]').textContent, 'character');
    control(studio(page), 'Undo').click();
    assert.deepEqual(plain(page.window.BambuHeroWordReview.getWords()), ['warmth', 'clarity', 'craft']);
  } finally { page.close(); }
  const loaded = await boot({url: 'http://localhost/?review=1', html: heroFixture, hero: true, storage: stored});
  try {
    assert.deepEqual(plain(loaded.window.BambuHeroWordReview.getWords()), ['warmth', 'clarity', 'craft']);
    assert.equal(loaded.document.querySelector('.cine-title-a11y').textContent, 'We shape workplaces with warmth.');
  } finally { loaded.close(); }
  const imported = await boot({url: 'http://localhost/?review=1', html: heroFixture, hero: true});
  try {
    await importPack(imported, exported);
    assert.deepEqual(plain(imported.window.BambuHeroWordReview.getWords()), ['warmth', 'clarity', 'craft']);
    assert.equal(imported.document.querySelector('.cine-title-a11y').textContent, 'We shape workplaces with warmth.');
  } finally { imported.close(); }
});

test('invalid homepage word lists never alter the current valid cycle or review', async () => {
  const page = await boot({url: 'http://localhost/?review=1', html: heroFixture, hero: true});
  try {
    const entry = choose(page, e => e.kind === 'sequence');
    setValue(page.window, studio(page).querySelector('[aria-label="Homepage rotating words, one per line"]'), 'warmth\ncraft');
    save(page);
    const before = review(page);
    for (const words of [[], ['two words'], ['x'.repeat(31)], Array(41).fill('word'), ['<script>'], ['x\ny']]) {
      assert.equal(page.window.BambuHeroWordReview.setWords(words), false);
      assert.deepEqual(plain(page.window.BambuHeroWordReview.getWords()), ['warmth', 'craft']);
      const incoming = plain(before); incoming.items[entry.key].value.words = words;
      await importPack(page, incoming);
      assert.deepEqual(review(page), before);
    }
    setValue(page.window, studio(page).querySelector('[aria-label="Homepage rotating words, one per line"]'), 'not a single word');
    save(page);
    assert.deepEqual(review(page), before);
    assert.deepEqual(plain(page.window.BambuHeroWordReview.getWords()), ['warmth', 'craft']);
  } finally { page.close(); }
});
