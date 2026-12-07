(()=>{'use strict';
const main=document.querySelector('main#main.bambu-home');if(!main)return;
const sections=[main.querySelector('.relaunch-hero'),main.querySelector('#bambu-approach'),main.querySelector('.why-drawing'),main.querySelector('[aria-labelledby="home-experience-title"]'),main.querySelector('#home-process-entry'),main.querySelector('.relaunch-utility')];
if(sections.some(s=>!s))return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let target=null,settle=0,late=0,anchor=null;
const viewport=()=>window.visualViewport&&Math.abs(window.visualViewport.scale-1)<.01?window.visualViewport.height:window.innerHeight;
const top=i=>i===0?0:Math.round(sections[i].getBoundingClientRect().top+scrollY);
function align(i,behavior){window.scrollTo({top:top(i),behavior});}
function restoreAnchor(){if(anchor!==null){document.documentElement.style.overflowAnchor=anchor;anchor=null}}
function finish(){clearTimeout(settle);if(target===null)return;const i=target;target=null;align(i,'instant');clearTimeout(late);late=setTimeout(()=>{align(i,'instant');restoreAnchor()},100)}
function schedule(){if(target!==null){clearTimeout(settle);settle=setTimeout(finish,180)}}
function cancel(){target=null;clearTimeout(settle);clearTimeout(late);restoreAnchor()}
function go(i,focus=true){const el=sections[i];if(!el)return;cancel();anchor=document.documentElement.style.overflowAnchor;document.documentElement.style.overflowAnchor='none';target=i;if(focus){el.setAttribute('tabindex','-1');el.focus({preventScroll:true})}align(i,reduce.matches?'instant':'smooth');schedule()}
function button(i,up){const b=document.createElement('button');b.type='button';b.className='chapter-nav-button';b.dataset.chapterTarget=String(i);b.dataset.chapterDirection=up?'up':'down';b.setAttribute('aria-label',(up?'Previous':'Next')+' homepage section: '+(sections[i].querySelector('h1,h2')?.textContent.trim()||'Opening'));b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(up?'M12 21V3M5 10l7-7 7 7':'M12 3v18M5 14l7 7 7-7')+'"/></svg>';b.addEventListener('click',()=>go(i));return b}
for(const i of [1,2,3,4]){const host=i===1?sections[i].querySelector('.audience'):i===2?sections[i]:sections[i].querySelector(i===3?'.work-fullbleed':'.process-fullbleed');const pair=document.createElement('div');pair.className='chapter-nav-pair';pair.setAttribute('role','group');pair.setAttribute('aria-label','Homepage section navigation');pair.append(button(i-1,true),button(i+1,false));host.append(pair)}
// Same original opening arrow and appearance; use the shared correction path.
main.querySelector('.bambu-hero-scroll')?.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();go(1)},true);
function measure(){
 const root=document.documentElement,vv=window.visualViewport;
 const zoomed=!!vv&&Math.abs(vv.scale-1)>.02;
 root.classList.toggle('bambu-chapter-zoomed',zoomed);
 // Do not resize every chapter to the pinched visual viewport.
 if(zoomed)return;
 const h=Math.round(viewport());
 const offset=Math.max(0,sections[0].getBoundingClientRect().top+window.scrollY);
 if(h>0&&root.style.getPropertyValue('--chapter-vh')!==h+'px')root.style.setProperty('--chapter-vh',h+'px');
 const px=Math.round(offset*100)/100+'px';
 if(root.style.getPropertyValue('--chapter-opening-offset')!==px)root.style.setProperty('--chapter-opening-offset',px);
 schedule()
}
// Native CSS scroll snapping owns all touch and wheel momentum. No gesture-induced scrollTo.
sections.slice(1).forEach(s=>s.classList.add('bambu-snap-chapter'));
document.documentElement.classList.add('bambu-native-chapters');
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('wheel',cancel,{passive:true,capture:true});
window.addEventListener('touchstart',cancel,{passive:true,capture:true});
window.addEventListener('resize',measure,{passive:true});window.visualViewport?.addEventListener('resize',measure,{passive:true});
for(const e of ['pointerdown','keydown'])window.addEventListener(e,cancel,{passive:true,capture:true});
if('ResizeObserver' in window){const header=document.querySelector('body>header');if(header)new ResizeObserver(measure).observe(header)}
if(document.fonts)document.fonts.ready.then(measure);window.addEventListener('load',measure,{once:true});measure();
})();
