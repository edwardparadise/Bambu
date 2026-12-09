'use strict';
(() => {
  const root = document.documentElement;
  const hero = document.querySelector('main.bambu-home > .paper-welcome');
  if (!hero || !root.classList.contains('bambu-cinematic-trial')) return;
  const word = hero.querySelector('[data-cine-word]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!word) return;

  const colours = ['#D4B77D', '#B7C9AA', '#E5B0AC', '#E6DFD0', '#9ED5E8'];
  const originalWords = Object.freeze([
    'character', 'clarity', 'ambition', 'purpose', 'detail',
    'style', 'warmth', 'identity', 'impact', 'craft',
    'balance', 'energy', 'intent', 'confidence', 'care',
    'vision', 'precision', 'quality', 'distinction', 'imagination'
  ]);
  let words = [...originalWords];
  let index = 0;
  let timer;
  let fade;
  let manualPause = false;
  let reviewPlayback = false;
  const reviewAllowed = (/^review-[a-z0-9-]+\.edwardparadise\.workers\.dev$/i.test(location.hostname) || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) && new URLSearchParams(location.search).get('review') === '1';

  function syncAccessibility() {
    if (!reviewAllowed) return;
    const accessible = hero.querySelector('.cine-title-a11y');
    const visible = hero.querySelector('.cine-title');
    if (accessible && visible) {
      const next = visible.textContent.replace(/\s+/g, ' ').trim();
      if (accessible.textContent !== next) accessible.textContent = next;
    }
  }

  function paint() {
    word.textContent = words[index];
    word.style.setProperty('--cine-word-colour', colours[index % colours.length]);
    word.classList.remove('cine-fading');
    syncAccessibility();
  }

  function pause() {
    clearTimeout(timer);
    clearTimeout(fade);
    word.classList.remove('cine-fading');
  }

  function schedule() {
    pause();
    const studioOpen = reviewAllowed && root.classList.contains('bambu-review-studio-open');
    if (reduced.matches || document.hidden || words.length < 2 || manualPause || (studioOpen && !reviewPlayback)) return;
    timer = setTimeout(() => {
      word.classList.add('cine-fading');
      fade = setTimeout(() => {
        index = (index + 1) % words.length;
        paint();
        schedule();
      }, 165);
    }, 3500);
  }

  if (reviewAllowed) {
    window.BambuHeroWordReview = Object.freeze({
      originalWords,
      getWords: () => [...words],
      syncAccessibility,
      setWords: values => {
        if (!Array.isArray(values) || values.length < 1 || values.length > 40 || values.some(value => typeof value !== 'string' || value.length > 30 || !/^[\p{L}\p{N}][\p{L}\p{N}'’-]*$/u.test(value))) return false;
        const unchanged = values.length === words.length && values.every((value, i) => value === words[i]);
        if (unchanged) return true;
        words = [...values];
        index = 0;
        reviewPlayback = false;
        paint();
        schedule();
        return true;
      },
      pause: () => { manualPause = true; pause(); },
      play: () => { manualPause = false; reviewPlayback = true; schedule(); }
    });
    let wasOpen = root.classList.contains('bambu-review-studio-open');
    new MutationObserver(() => {
      const nowOpen = root.classList.contains('bambu-review-studio-open');
      if (wasOpen === nowOpen) return;
      wasOpen = nowOpen;
      reviewPlayback = false;
      manualPause = false;
      schedule();
    }).observe(root, {attributes: true, attributeFilter: ['class']});
    window.dispatchEvent(new Event('bambu:hero-review-ready'));
  }

  paint();
  schedule();
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => {
    if (reduced.matches) { pause(); index = 0; paint(); }
    else schedule();
  });
})();
