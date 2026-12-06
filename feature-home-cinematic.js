(()=>{'use strict';
const main=document.querySelector('main#main.bambu-home');if(!main)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let runningTrace=null;
function traceControl(target){if(!target||reduced.matches||!target.animate)return;runningTrace?.remove();const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),line=document.createElementNS(ns,'path'),b=target.getBoundingClientRect(),st=getComputedStyle(target),w=b.width,h=b.height,edge=1;
const [tl,tr,br,bl]=['TopLeft','TopRight','BottomRight','BottomLeft'].map(k=>Math.max(0,Math.min((Math.min(w,h)-2)/2,parseFloat(st['border'+k+'Radius'])||0)));
const R=w-edge,B=h-edge,arc=(r,x,y)=>r?'A '+r+' '+r+' 0 0 1 '+x+' '+y:'L '+x+' '+y;
line.setAttribute('d',['M',edge+tl,edge,'H',R-tr,arc(tr,R,edge+tr),'V',B-br,arc(br,R-br,B),'H',edge+bl,arc(bl,edge,B-bl),'V',edge+tl,arc(tl,edge+tl,edge),'Z'].join(' '));line.setAttribute('pathLength','100');svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('class','brand-trace');svg.setAttribute('aria-hidden','true');svg.append(line);target.append(svg);runningTrace=svg;
const anim=line.animate([{strokeDashoffset:'0',opacity:0},{offset:.12,opacity:1},{offset:.86,opacity:1},{strokeDashoffset:'-100',opacity:0}],{duration:460,easing:'linear'});anim.onfinish=()=>{svg.remove();if(runningTrace===svg)runningTrace=null};}

for(const root of main.querySelectorAll('[data-home-scene]')){
 const list=root.querySelector('[role=tablist]');if(!list)continue;
 const tabs=[...list.querySelectorAll('[role=tab]')],panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls'))),photos=[...root.querySelectorAll('.aud-photos img')];if(!tabs.length||panels.some(p=>!p||!root.contains(p)))continue;
 let active=0;const progress=root.querySelector('[data-process-progress]'),prev=root.querySelector('[data-step="-1"]'),next=root.querySelector('[data-step="1"]');
 panels.forEach((p,i)=>{p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',tabs[i].id);p.tabIndex=0});
 function select(i,focus=false,animate=true){if(i<0||i>=tabs.length)return;active=i;tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;panels[j].inert=i!==j;});photos.forEach((p,j)=>{p.classList.toggle('on',i===j);p.classList.toggle('is-active',i===j)});if(progress){progress.style.setProperty('--progress',((i+1)/tabs.length*100)+'%');prev.disabled=i===0;next.disabled=i===tabs.length-1}if(focus)tabs[i].focus();if(animate){traceControl(tabs[i]);if(!reduced.matches&&panels[i].animate)panels[i].animate([{opacity:.65},{opacity:1}],{duration:250,easing:'ease-out'})}}
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(i));t.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let n={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];if(n!==undefined){e.preventDefault();select(n,true)}})});
 prev?.addEventListener('click',()=>select(active-1));next?.addEventListener('click',()=>select(active+1));
 let x=0,y=0;panels.forEach(p=>{p.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY},{passive:true});p.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>75&&Math.abs(dx)>1.7*Math.abs(dy))select((active+(dx<0?1:tabs.length-1))%tabs.length)},{passive:true})});
 root.dataset.enhanced='true';select(0,false,false);list.hidden=false;const pn=root.querySelector('.process-nav');if(pn)pn.hidden=false;
}
const range=main.querySelector('[data-bambu-hero-range]'),label=main.querySelector('[data-integrated-reveal-label]'),hero=main.querySelector('[data-bambu-hero-interactive]');
if(range&&label&&hero){const sync=()=>{const v=+range.value;label.textContent=v<25?'Sketch':v<75?'CAD':'CGI'};range.addEventListener('input',sync);new MutationObserver(sync).observe(range,{attributes:true,attributeFilter:['aria-valuetext']});sync()}
function bindTrace(){document.querySelectorAll('main.bambu-home .bambu-hero-destinations>a,main.bambu-home .integrated-study button,main.bambu-home [data-home-scene] .aud-actions a,main.bambu-home [data-home-scene] .feature-overlay .underlink,footer.cinematic-home-footer .bambu-footer-invite__cta').forEach(t=>{if(t.dataset.traceBound)return;t.dataset.traceBound='true';t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')traceControl(t)});t.addEventListener('focusin',()=>{if(t.matches(':focus-visible'))traceControl(t)});t.addEventListener('pointerdown',()=>traceControl(t))})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindTrace,{once:true});else bindTrace();
})();