/* Load after the current site's scripts. Runs only on Home and Approach. */
(() => {
  'use strict';
  const stages = [
    {name:'Understand',id:'phase-discover',resource:'space-brief',action:'Prepare the workplace brief',output:'A workplace brief with agreed priorities and the building constraints to investigate.'},
    {name:'Plan',id:'phase-evaluate',resource:'feasibility',action:'Explore feasibility and test fits',output:'An appraisal of the options, with outline costs, timing and risks for each.'},
    {name:'Design',id:'phase-develop',resource:'workplace-design',action:'Explore workplace design',output:'An agreed design package and specification, with the most time-sensitive orders identified.'},
    {name:'Deliver',id:'phase-realise',resource:'fitout-readiness',action:'Check readiness for site',output:'Progress and cost reports, inspection records and a plan for handover.'},
    {name:'Support',id:'phase-continue',resource:'maintenance-aftercare',action:'Explore handover and aftercare',output:'The handover records, an agreed aftercare contact and priorities for future changes.'}
  ];
  function pathTo(slug) {
    // Follow the preview's own link convention, including local .html and directory bundles.
    const pattern=/\/approach(?:\.html|\/index\.html|\/)?$/;
    const samples = Array.from(document.querySelectorAll('header nav a[href],footer a[href]'));
    const sample = samples.find(a=>a.origin===location.origin && pattern.test(a.pathname));
    if (sample) {
      const url=new URL(sample.href);
      url.pathname=url.pathname.replace(/\/approach(?=(?:\.html|\/index\.html|\/)?$)/,'/'+slug);
      url.hash=''; url.search='';
      return url.href;
    }
    return new URL(slug+(location.protocol==='file:'?'.html':''),document.baseURI).href;
  }
  function keyStage(event,index) {
    if (event.altKey||event.metaKey||event.ctrlKey||event.shiftKey) return null;
    const indexes={Home:0,End:4,ArrowLeft:(index+4)%5,ArrowRight:(index+1)%5};
    return Object.hasOwn(indexes,event.key)?indexes[event.key]:null;
  }
  function mountHome() {
    const main=document.querySelector('main.bambu-home');
    const services=main?.querySelector('#our-services');
    if (!services||document.getElementById('home-process-entry')) return;
    const section=document.createElement('section');
    section.id='home-process-entry';
    section.setAttribute('aria-labelledby','home-process-heading');
    const approach=pathTo('approach');
    section.innerHTML='<div class="home-process-heading"><h3 id="home-process-heading"><a data-home-process-start>From first brief to aftercare <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></a></h3><p>The five stages of a workplace fit-out.</p></div><svg data-home-process-tracks aria-hidden="true" viewBox="0 0 1500 230" preserveAspectRatio="none"><path class="hp-line-people" d="M0 106 H150 C230 106 290 93 375 93 H450 C560 93 620 118 750 116 C860 116 935 76 1050 75 C1150 75 1230 66 1350 70 H1500"/><path class="hp-line-design" d="M0 43 H150 C280 43 332 102 450 102 C565 102 635 101 750 101 C880 101 940 135 1050 138 C1190 138 1230 164 1350 164 H1500"/><path class="hp-line-delivery" d="M0 184 H150 C275 184 340 115 450 114 C580 114 635 113 750 114 C870 114 950 151 1050 150 C1170 150 1240 146 1350 145 H1500"/><path class="hp-line-construction" d="M600 194 H675 C735 194 790 165 850 165 H990 C1018 165 1025 162 1050 162 C1165 162 1250 78 1350 78 H1500"/><svg data-home-process-dot x="150" y="106" width="18" height="18" overflow="visible" viewBox="-9 -9 18 18"><circle cx="0" cy="0" r="5"/></svg></svg><div class="bambu-phase-tabs" role="group" aria-label="Choose a project phase"></div><div class="home-process-result"><div aria-live="polite" aria-atomic="true"><b>What you get</b><p data-home-process-output></p></div><a data-home-process-link></a></div>';
    section.querySelector('[data-home-process-start]').href=approach+'#approach-process';
    const group=section.querySelector('[role=group]');
    const buttons=stages.map((stage,i)=>{
      const button=document.createElement('button'); button.type='button';
      button.dataset.homeProcessStage=stage.name.toLowerCase();
      button.setAttribute('aria-label',stage.name);
      button.innerHTML='<span aria-hidden="true">0'+(i+1)+'</span>'+stage.name;
      group.append(button); return button;
    });
    const thread = section.querySelector('.hp-line-people');
    const travelled = thread.cloneNode(false);
    travelled.classList.add('hp-travelled');
    thread.after(travelled);
    let selected=0;
    function select(index,focus=false) {
      travelled.style.clipPath = 'inset(-50% ' + (90 - 20 * index) + '% -50% -1%)';
      selected=index;
      const stage=stages[index];
      section.dataset.activeStage=stage.name.toLowerCase();
      const dot=section.querySelector('[data-home-process-dot]');
      dot.setAttribute('x',String(150+300*index));dot.setAttribute('y',String([106,93,116,75,70][index]));
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
      section.querySelector('[data-home-process-output]').textContent=stage.output;
      const link=section.querySelector('[data-home-process-link]');
      link.href=approach+'#'+stage.id;
      link.textContent='Explore '+stage.name+' →';
      if(focus)buttons[index].focus();
    }
    buttons.forEach((b,i)=>{
      b.addEventListener('click',()=>select(i));
      b.addEventListener('keydown',e=>{const n=keyStage(e,i);if(n!==null){e.preventDefault();select(n,true);}});
    });
    let start,swiped=false;
    section.addEventListener('pointerdown',e=>{
      start=e.isPrimary&&e.pointerType==='touch'?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
      swiped=false;
    });
    section.addEventListener('pointercancel',()=>{start=null;});
    section.addEventListener('pointerup',e=>{
      if(!start||start.id!==e.pointerId)return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y; start=null;
      if(Math.abs(dx)>48 && Math.abs(dx)>1.6*Math.abs(dy)) {
        swiped=true; select(Math.max(0,Math.min(4,selected+(dx<0?1:-1))));
        setTimeout(()=>{swiped=false;},0);
      }
    });
    section.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopPropagation();}},true);
    const hero=main.querySelector('[data-bambu-hero-interactive]');
    if(hero) hero.after(section); else services.prepend(section);
    select(0);
  }
  function mountApproach() {
    const section=document.querySelector('main.approach-redesign #approach-process');
    if (!section||section.dataset.phaseSupplement==='ready')return;
    const group=section.querySelector('.bambu-phase-tabs');
    const rail=section.querySelector('#approach-phases-rail');
    const stations=Array.from(rail?.querySelectorAll('.tube-stations>li')||[]);
    const tabs=Array.from(group?.querySelectorAll('[data-phase-index]')||[]);
    if(stations.length!==5||tabs.length!==5)return;
    section.dataset.phaseSupplement='ready';
    stations.forEach((station,index)=>{
      const stage=stages[index];
      const box=station.querySelector('.bambu-route-output');
      if(!box)return;
      const a=document.createElement('a');
      a.href=pathTo(stage.resource);a.textContent=stage.action+' →';
      a.dataset.processResource=stage.resource;
      box.append(a);
      tabs[index].setAttribute('aria-controls',station.id);
    });
    // Delegate selection to process-horizontal.js, the controller for native scroll, touring,
    // hover, arrows, counter and reduced motion. Its arrow keys previously only moved focus.
    group.addEventListener('keydown',e=>{
      const index=tabs.indexOf(e.target.closest('button'));
      if(index<0)return;
      const next=keyStage(e,index);
      if(next===null)return;
      e.preventDefault();e.stopPropagation();
      tabs[next].focus({preventScroll:true});
      tabs[next].click();
    },true);
    function restoreStageLink() {
      const index=stages.findIndex(stage=>'#'+stage.id===location.hash);
      if(index<0)return;
      // Let layout and native fragment handling settle before aligning the existing rail.
      requestAnimationFrame(()=>{
        if(location.hash!=='#'+stages[index].id)return;
        tabs[index].click();
        rail.scrollTo({left:rail.clientWidth*index,behavior:'instant'});
        section.scrollIntoView({block:'start',behavior:'instant'});
      });
    }
    window.addEventListener('hashchange',restoreStageLink);
    window.addEventListener('pageshow',event=>{if(!event.persisted)restoreStageLink();});
    restoreStageLink();
  }
  function mount(){mountHome();mountApproach();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
