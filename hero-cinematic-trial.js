'use strict';
(()=>{
 const r=document.documentElement,hero=document.querySelector('main.bambu-home>.paper-welcome');
 if(!hero||!r.classList.contains('bambu-cinematic-trial'))return;
 const word=hero.querySelector('[data-cine-word]'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let introTimer;
 const finishIntro=()=>{clearTimeout(introTimer);r.classList.remove('bambu-cine-arrival');};
 if(r.classList.contains('bambu-cine-arrival')){
  try{sessionStorage.setItem('bambu-cinematic-intro-v1','1')}catch{}
  introTimer=setTimeout(finishIntro,1820);
  addEventListener('keydown',finishIntro,{once:true});addEventListener('pointerdown',finishIntro,{once:true,passive:true});
  addEventListener('pagehide',finishIntro,{once:true});addEventListener('hashchange',finishIntro,{once:true});
 }
 // One short, optional visual sequence; never alter the accessible heading.
 const variants=[['character','#BFE8F3'],['clarity','#E5B0AC'],['ambition','#E3C483'],['character','#BFE8F3']];
 let i=0,timer,fade,stopped=false;
 function stop(){stopped=true;clearTimeout(timer);clearTimeout(fade);if(word){word.classList.remove('cine-fading');word.textContent=variants[0][0];word.style.setProperty('--cine-word-colour',variants[0][1]);}}
 function next(){if(stopped||reduced.matches||document.hidden||!word||i===variants.length-1)return;word.classList.add('cine-fading');fade=setTimeout(()=>{if(stopped)return;i++;word.textContent=variants[i][0];word.style.setProperty('--cine-word-colour',variants[i][1]);word.classList.remove('cine-fading');if(i<variants.length-1)timer=setTimeout(next,3200)},165)}
 if(!reduced.matches&&word){timer=setTimeout(next,3800);hero.addEventListener('focusin',stop,{once:true});hero.addEventListener('pointerdown',stop,{once:true,passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});reduced.addEventListener('change',e=>{if(e.matches){finishIntro();stop()}})}
})();
