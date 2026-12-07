(()=>{'use strict';
const main=document.querySelector('main#main.bambu-home');if(!main)return;
const hero=main.querySelector('.relaunch-hero');if(!hero)return;
const root=document.documentElement;
function measure(){
 const vv=window.visualViewport;
 if(vv&&Math.abs(vv.scale-1)>.02)return;
 const h=Math.round(vv?.height||innerHeight);
 const offset=Math.max(0,hero.getBoundingClientRect().top+scrollY);
 if(h>0&&root.style.getPropertyValue('--chapter-vh')!==h+'px')root.style.setProperty('--chapter-vh',h+'px');
 const px=Math.round(offset*100)/100+'px';
 if(root.style.getPropertyValue('--chapter-opening-offset')!==px)root.style.setProperty('--chapter-opening-offset',px);
 const footer=document.querySelector('footer.cinematic-home-footer');if(footer&&h>0&&footer.style.getPropertyValue('min-height')!==h+'px')footer.style.setProperty('min-height',h+'px','important');
}
root.classList.remove('bambu-native-chapters');
window.addEventListener('resize',measure,{passive:true});
window.visualViewport?.addEventListener('resize',measure,{passive:true});
if('ResizeObserver'in window){const header=document.querySelector('body>header');if(header)new ResizeObserver(measure).observe(header)}
document.fonts?.ready.then(measure);window.addEventListener('load',measure,{once:true});measure();
})();
