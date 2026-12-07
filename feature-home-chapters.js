(()=>{'use strict';
const main=document.querySelector('main#main.bambu-home');if(!main)return;
const sections=[main.querySelector('.relaunch-hero'),main.querySelector('#bambu-approach'),main.querySelector('.why-drawing'),main.querySelector('[aria-labelledby="home-experience-title"]'),main.querySelector('#home-process-entry'),main.querySelector('.relaunch-utility')];
if(sections.some(s=>!s))return;
const footer=document.querySelector('footer.cinematic-home-footer'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let target=null,settle=0,late=0,gesture=null,gestureTimer=0,touch=null,anchor=null;
const viewport=()=>window.visualViewport&&Math.abs(window.visualViewport.scale-1)<.01?window.visualViewport.height:window.innerHeight;
const top=i=>i===0?0:Math.round(sections[i].getBoundingClientRect().top+scrollY);
const end=i=>i===5?document.documentElement.scrollHeight:top(i+1);
function align(i,behavior){window.scrollTo({top:top(i),behavior});}
function restoreAnchor(){if(anchor!==null){document.documentElement.style.overflowAnchor=anchor;anchor=null}}
function finish(){clearTimeout(settle);if(target===null)return;const i=target;target=null;align(i,'instant');clearTimeout(late);late=setTimeout(()=>{align(i,'instant');restoreAnchor()},100)}
function schedule(){if(target!==null){clearTimeout(settle);settle=setTimeout(finish,180)}}
function cancel(){target=null;clearTimeout(settle);clearTimeout(late);restoreAnchor()}
function clearGesture(){gesture=null;clearTimeout(gestureTimer)}
function go(i,focus=true){const el=sections[i];if(!el)return;clearGesture();cancel();anchor=document.documentElement.style.overflowAnchor;document.documentElement.style.overflowAnchor='none';target=i;if(focus){el.setAttribute('tabindex','-1');el.focus({preventScroll:true})}align(i,reduce.matches?'instant':'smooth');schedule()}
function button(i,up){const b=document.createElement('button');b.type='button';b.className='chapter-nav-button';b.dataset.chapterTarget=String(i);b.dataset.chapterDirection=up?'up':'down';b.setAttribute('aria-label',(up?'Previous':'Next')+' homepage section: '+(sections[i].querySelector('h1,h2')?.textContent.trim()||'Opening'));b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(up?'M12 21V3M5 10l7-7 7 7':'M12 3v18M5 14l7 7 7-7')+'"/></svg>';b.addEventListener('click',()=>go(i));return b}
for(const i of [1,2,3,4]){const host=i===1?sections[i].querySelector('.audience'):i===2?sections[i]:sections[i].querySelector(i===3?'.work-fullbleed':'.process-fullbleed');const pair=document.createElement('div');pair.className='chapter-nav-pair';pair.setAttribute('role','group');pair.setAttribute('aria-label','Homepage section navigation');pair.append(button(i-1,true),button(i+1,false));host.append(pair)}
// Same original opening arrow and appearance; use the shared correction path.
main.querySelector('.bambu-hero-scroll')?.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();go(1)},true);
function measure(){const h=Math.floor(viewport());if(h>0)document.documentElement.style.setProperty('--chapter-vh',h+'px');if(footer){const last=sections[5],final=main.querySelector('.relaunch-final');const extra=final?final.getBoundingClientRect().height:0;footer.style.setProperty('min-height',Math.max(0,h-last.getBoundingClientRect().height-extra)+'px','important')}schedule()}
function allowed(el){if(window.visualViewport&&Math.abs(window.visualViewport.scale-1)>.02)return false;if(document.querySelector('dialog[open],details.mobile-nav[open],details.bambu-cross-current[open]'))return false;if(!(el instanceof Element))return false;if(el.closest('input,textarea,select,[contenteditable],dialog,[role=dialog],.bambu-hero-range-wrap,.study-viewport'))return false;for(let p=el;p&&p!==document.body;p=p.parentElement){const st=getComputedStyle(p);if(/auto|scroll/.test(st.overflowY)&&p.scrollHeight>p.clientHeight+3)return false}return true}
function current(y){let i=0;for(let j=1;j<sections.length;j++)if(y>=top(j)-3)i=j;return i}
function startGesture(el,dir){if(!allowed(el))return false;cancel();if(!gesture)gesture={start:scrollY,dir,amount:0};if(dir&&gesture.dir!==dir){gesture={start:scrollY,dir,amount:0}}return true}
function finishGesture(){const g=gesture;clearGesture();if(!g||!g.dir)return;const moved=scrollY-g.start;if(Math.abs(moved)<12&&g.amount<32)return;const i=current(g.start),h=viewport(),boundary=end(i),start=top(i);
 // Content taller than the viewport remains naturally scrollable.
 if(boundary-start>h+6){if(g.dir>0&&scrollY+h<boundary-12)return;if(g.dir<0&&scrollY>start+12)return}
 if(g.dir<0&&g.start>start+12&&boundary-start<=h+6){go(i,false);return}
 const j=Math.max(0,Math.min(sections.length-1,i+g.dir));if(j!==i)go(j,false);else if(boundary-start<=h+6)go(i,false)}
function scheduleGesture(){if(gesture&&!touch){clearTimeout(gestureTimer);gestureTimer=setTimeout(finishGesture,160)}}
window.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;const d=Math.sign(e.deltaY);if(startGesture(e.target,d)){gesture.amount+=Math.abs(e.deltaY);scheduleGesture()}},{passive:true});
window.addEventListener('touchstart',e=>{clearGesture();cancel();if(e.touches.length!==1||!allowed(e.target)){touch=null;return}const t=e.touches[0];touch={x:t.clientX,y:t.clientY,start:scrollY,el:e.target}},{passive:true});
window.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0],g=touch;touch=null;const dy=g.y-t.clientY,dx=g.x-t.clientX;if(Math.abs(dy)>24&&Math.abs(dy)>Math.abs(dx)*1.3&&allowed(g.el)){gesture={start:g.start,dir:Math.sign(dy),amount:Math.abs(dy)};scheduleGesture()}},{passive:true});
window.addEventListener('touchcancel',()=>{touch=null;clearGesture()},{passive:true});
window.addEventListener('scroll',()=>{schedule();scheduleGesture()},{passive:true});
window.addEventListener('resize',measure,{passive:true});window.visualViewport?.addEventListener('resize',measure,{passive:true});
for(const e of ['pointerdown','keydown'])window.addEventListener(e,()=>{cancel();clearGesture()},{passive:true,capture:true});
if(document.fonts)document.fonts.ready.then(measure);window.addEventListener('load',measure,{once:true});measure();
})();
