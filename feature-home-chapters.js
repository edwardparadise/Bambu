(()=>{'use strict';
const main=document.querySelector('main#main.bambu-home');if(!main)return;
const sections=[main.querySelector('.relaunch-hero'),main.querySelector('#bambu-approach'),main.querySelector('.why-drawing'),main.querySelector('[aria-labelledby="home-experience-title"]'),main.querySelector('#home-process-entry'),main.querySelector('.relaunch-utility')];
if(sections.some(s=>!s))return;
const footer=document.querySelector('footer.cinematic-home-footer');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let target=null,settle=0;
function align(el,behavior){window.scrollTo({top:Math.round(el.getBoundingClientRect().top+window.scrollY),behavior});}
function finish(){clearTimeout(settle);if(!target)return;const el=target;target=null;align(el,'instant');}
function schedule(){if(target){clearTimeout(settle);settle=setTimeout(finish,180);}}
function cancel(){target=null;clearTimeout(settle);}
function go(i){const el=sections[i];if(!el)return;cancel();target=el;el.setAttribute('tabindex','-1');el.focus({preventScroll:true});align(el,reduce.matches?'instant':'smooth');schedule();}
function button(i,up){const b=document.createElement('button');b.type='button';b.className='chapter-nav-button';b.dataset.chapterTarget=String(i);b.setAttribute('aria-label',(up?'Previous':'Next')+' homepage section: '+(sections[i].querySelector('h1,h2')?.textContent.trim()||'Opening'));b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(up?'M12 21V3M5 10l7-7 7 7':'M12 3v18M5 14l7 7 7-7')+'"/></svg>';b.addEventListener('click',()=>go(i));return b;}
for(const panel of sections[1].querySelectorAll('.aud-panel')){const links=[...panel.querySelectorAll('.aud-actions>a')];links.forEach((a,j)=>{const row=document.createElement('div');row.className='chapter-action-row';a.before(row);row.append(a,button(j===0?0:2,j===0));});}
for(const i of [2,3,4]){const host=i===2?sections[i]:sections[i].querySelector(i===3?'.work-fullbleed':'.process-fullbleed');const pair=document.createElement('div');pair.className='chapter-nav-pair';pair.setAttribute('role','group');pair.setAttribute('aria-label','Homepage section navigation');pair.append(button(i-1,true),button(i+1,false));host.append(pair);}
function measure(){const vv=window.visualViewport;const h=Math.floor(vv&&Math.abs(vv.scale-1)<.01?vv.height:window.innerHeight);if(h>0)document.documentElement.style.setProperty('--chapter-vh',h+'px');if(footer){const last=sections[5];const final=main.querySelector('.relaunch-final');const extra=final?final.getBoundingClientRect().height:0;footer.style.setProperty('min-height',Math.max(0,h-last.getBoundingClientRect().height-extra)+'px','important');}schedule();}
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',measure,{passive:true});window.visualViewport?.addEventListener('resize',measure,{passive:true});for(const e of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(e,cancel,{passive:true,capture:true});
if(document.fonts)document.fonts.ready.then(measure);window.addEventListener('load',measure,{once:true});measure();
})();
