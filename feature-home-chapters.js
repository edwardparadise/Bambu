(()=>{'use strict';
const main=document.querySelector('main#main.bambu-home');if(!main)return;
const sections=[main.querySelector('.relaunch-hero'),main.querySelector('#bambu-approach'),main.querySelector('.why-drawing'),main.querySelector('[aria-labelledby="home-experience-title"]'),main.querySelector('#home-process-entry'),document.querySelector('footer.cinematic-home-footer')];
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
 // Ensure the last chapter has a reachable top even when its natural content is shorter than the viewport. Keep the restored footer's intrinsic content and spacing; only add charcoal background if needed.
 const footer=document.querySelector('footer.cinematic-home-footer');
 if(footer){const distance=footer.getBoundingClientRect().top-sections[5].getBoundingClientRect().top;const min=Math.max(0,Math.ceil(h-distance))+'px';if(footer.style.getPropertyValue('min-height')!==min)footer.style.setProperty('min-height',min,'important')}
 schedule()
}
// Native CSS scroll snapping owns all touch and wheel momentum. No gesture-induced scrollTo.
sections.slice(1).forEach(s=>s.classList.add('bambu-snap-chapter'));
document.documentElement.classList.add('bambu-native-chapters');
// Fine-pointer desktops retain a wheel-only settling controller; mobile touch is always native.
const desktop=matchMedia('(min-width:951px) and (hover:hover) and (pointer:fine)');
let wheelGesture=null,wheelTimer=0;
function clearWheel(){wheelGesture=null;clearTimeout(wheelTimer)}
function wheelAllowed(el){if(!desktop.matches||!(el instanceof Element)||document.documentElement.classList.contains('bambu-chapter-zoomed')||document.querySelector('dialog[open],details.mobile-nav[open],details.bambu-cross-current[open]'))return false;if(el.closest('input,textarea,select,[contenteditable],dialog,[role=dialog],.bambu-hero-range-wrap,.study-viewport'))return false;for(let p=el;p&&p!==document.body;p=p.parentElement){const st=getComputedStyle(p);if(/auto|scroll/.test(st.overflowY)&&p.scrollHeight>p.clientHeight+3)return false}return true}
function settleWheel(){const g=wheelGesture;clearWheel();if(!g||g.amount<32)return;let i=0;for(let j=1;j<sections.length;j++)if(g.start>=top(j)-3)i=j;const h=viewport();const candidateEnd=i===5?document.documentElement.scrollHeight:top(i+1);
 // A wheel event can arrive after the browser has already moved a few pixels. For viewport-sized chapters choose the closest boundary instead of the preceding one.
 if(candidateEnd-top(i)<=h+6&&i<sections.length-1&&Math.abs(g.start-top(i+1))<Math.abs(g.start-top(i)))i++;
 const start=top(i),end=i===5?document.documentElement.scrollHeight:top(i+1);
 if(end-start>h+6){if(g.dir>0&&scrollY+h<end-12)return;if(g.dir<0&&scrollY>start+12)return}
 const next=Math.max(0,Math.min(sections.length-1,i+g.dir));if(next!==i)go(next,false);else if(end-start<=h+6)go(i,false)
}
function scheduleWheel(){if(wheelGesture){clearTimeout(wheelTimer);wheelTimer=setTimeout(settleWheel,180)}}
window.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY||!wheelAllowed(e.target)){clearWheel();return}const dir=Math.sign(e.deltaY);if(!wheelGesture||wheelGesture.dir!==dir)wheelGesture={start:scrollY,dir,amount:0};wheelGesture.amount+=Math.abs(e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?viewport():1);scheduleWheel()},{passive:true});
window.addEventListener('scroll',()=>{schedule();scheduleWheel()},{passive:true});
for(const event of ['pointerdown','touchstart','keydown'])window.addEventListener(event,clearWheel,{passive:true,capture:true});
desktop.addEventListener('change',clearWheel);
window.addEventListener('wheel',cancel,{passive:true,capture:true});
window.addEventListener('touchstart',cancel,{passive:true,capture:true});
window.addEventListener('resize',measure,{passive:true});window.visualViewport?.addEventListener('resize',measure,{passive:true});
for(const e of ['pointerdown','keydown'])window.addEventListener(e,cancel,{passive:true,capture:true});
if('ResizeObserver' in window){const header=document.querySelector('body>header');if(header)new ResizeObserver(measure).observe(header)}
if(document.fonts)document.fonts.ready.then(measure);window.addEventListener('load',measure,{once:true});measure();
})();
