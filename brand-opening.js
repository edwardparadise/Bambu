'use strict';
(() => {
  const overlay = document.querySelector('.bambu-opening');
  const drawing = overlay?.querySelector('.opening-flight');
  const skip = overlay?.querySelector('.opening-skip');
  const header = document.querySelector('body > header');
  const logo = header?.querySelector('img.unified-wordmark');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!drawing || !skip || !header || !overlay.showModal || reduced.matches || document.hidden || location.hash) return;

  const replay = new URLSearchParams(location.search).get('intro') === '1';
  if (!replay && document.referrer && new URL(document.referrer).origin === location.origin) return;
  try {
    const key = 'bambu-fullscreen-opening-seen';
    if (!replay && sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch { /* A fresh arrival and explicit replay also work without storage. */ }

  const root = document.documentElement;
  const listeners = new AbortController();
  const options = {signal:listeners.signal};
  const previousFocus = document.activeElement;
  let keyboardExit = previousFocus !== document.body && previousFocus?.matches(':focus-visible');
  const background = [...document.body.children].filter(el =>
    el !== overlay && !el.inert && !['SCRIPT','STYLE','LINK','TEMPLATE'].includes(el.tagName));
  const animations = [];
  let travelTimer, finished = false;
  // Set the watchdog before making any part of the page inert.
  const watchdog = setTimeout(finish,3100);
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(watchdog);
    clearTimeout(travelTimer);
    listeners.abort();
    const restoreFocus = overlay.contains(document.activeElement);
    if (overlay.open) overlay.close();
    overlay.hidden = true;
    root.classList.remove('brand-revealing','intro-running');
    background.forEach(el => { el.inert = false; });
    animations.forEach(animation => animation.cancel());
    if (restoreFocus && keyboardExit && !document.hidden && !location.hash) {
      const destination = previousFocus && previousFocus !== document.body && previousFocus.isConnected
        ? previousFocus : document.querySelector('a.skip[href="#main"]');
      destination?.focus({preventScroll:true});
    }
  }
  function animate(el, frames, timing) {
    const animation = el.animate(frames,{fill:'both',...timing});
    animations.push(animation);
    return animation;
  }
  const ease = 'cubic-bezier(.48,0,.22,1)';
  function land() {
    try {
      const box = logo?.getBoundingClientRect();
      const start = drawing.getBoundingClientRect();
      if (box?.width && box.height && box.top >= 0 && start.width && logo.complete && logo.naturalWidth) {
        animate(drawing,[{transform:drawing.style.transform},
          {transform:'translate('+box.left+'px,'+box.top+'px) scale('+box.width/start.width+')'}],
          {duration:510,easing:ease});
        // The genuine A bar travels with the mark and settles into its final slot.
        animate(drawing.querySelector('.opening-a-dash'),[
          {transform:'translate(0)'},{transform:'translate(19px,-7px)',offset:.70},{transform:'translate(0)'}
        ],{duration:540,easing:ease});
        animate(drawing.querySelector('.opening-interiors-bronze path'),[
          {clipPath:'inset(0 0 0 0) fill-box'},
          {clipPath:'inset(0 100% 0 0) fill-box',offset:.40},
          {clipPath:'inset(0 100% 0 0) fill-box',offset:.70},
          {clipPath:'inset(0 0 0 0) fill-box'}
        ],{duration:600,easing:'ease-in-out'});
        animate(overlay,[{opacity:1},{opacity:0}],{delay:595,duration:180,easing:'ease-out'}).finished.then(finish,finish);
      } else {
        animate(overlay,[{opacity:1},{opacity:0}],{duration:180}).finished.then(finish,finish);
      }
    } catch { finish(); }
  }
  try {
    const surface = getComputedStyle(header).backgroundColor;
    if (surface !== 'transparent' && surface !== 'rgba(0, 0, 0, 0)') overlay.style.setProperty('--opening-surface',surface);
    const width = innerWidth*.84;
    drawing.style.width = width+'px';
    drawing.style.transform = 'translate('+((innerWidth-width)/2)+'px,'+((innerHeight-width*155/540)/2)+'px)';
    function dismissOnInput() {
      keyboardExit = false;
      finish();
    }
    overlay.addEventListener('pointerdown',dismissOnInput,{...options,passive:true});
    overlay.addEventListener('wheel',dismissOnInput,{...options,passive:true});
    overlay.addEventListener('touchmove',dismissOnInput,{...options,passive:true});
    skip.addEventListener('click',finish,options);
    window.addEventListener('keydown',e=>{
      if (['Tab','Escape','Enter',' '].includes(e.key)) keyboardExit = true;
      if (e.key==='Escape') { e.preventDefault(); finish(); }
      if (e.key==='Tab') { e.preventDefault(); skip.focus({preventScroll:true}); }
    },options);
    for (const name of ['pagehide','hashchange','orientationchange']) window.addEventListener(name,finish,options);
    window.addEventListener('resize',()=>{ if (Math.abs(innerWidth*.84-width)>1) finish(); },options);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)finish();},options);
    reduced.addEventListener('change',e=>{if(e.matches)finish();},options);
    root.classList.add('brand-revealing','intro-running');
    overlay.hidden = false;
    overlay.showModal();
    background.forEach(el => { el.inert = true; });
    overlay.classList.add('opening-active');
    travelTimer = setTimeout(land,1650);
  } catch { finish(); }
})();
