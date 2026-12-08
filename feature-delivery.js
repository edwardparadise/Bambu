/* Private mirror: compare occupied phases and review aftercare records locally. */
(() => {
  'use strict';
  const sequence = document.querySelector('[data-delivery-sequence]');
  if (sequence && !document.documentElement.classList.contains('bambu-editorial-deck')) {
    const tabs = [...sequence.querySelectorAll('[data-phase-tab]')];
    const panels = [...sequence.querySelectorAll('[data-phase-panel]')];
    function select(i,focus=false) {
      tabs.forEach((tab,n)=>{
        tab.setAttribute('aria-selected',String(i===n));
        tab.tabIndex=i===n?0:-1;
        panels[n].hidden=i!==n;
      });
      if(focus)tabs[i].focus();
    }
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',()=>select(i));
      tab.addEventListener('keydown',event=>{
        const keys={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
        if(!Object.hasOwn(keys,event.key))return;
        event.preventDefault();select(keys[event.key],true);
      });
    });
    function stageFromHash(){
      const i=panels.findIndex(panel=>'#'+panel.id===location.hash);
      if(i>=0)select(i);
      return i;
    }
    if(stageFromHash()<0)select(0);
    window.addEventListener('hashchange',stageFromHash);
    sequence.querySelector('[data-phase-controls]').hidden=false;
  }

  const root=document.querySelector('[data-delivery-checklist]');
  if(!root)return;
  const items=[...root.querySelectorAll('[data-handover-item]')];
  const groups=[...root.querySelectorAll('.bd-check-group')];
  const count=root.querySelector('[data-handover-count]');
  const remaining=root.querySelector('[data-show-remaining]');
  const reset=root.querySelector('[data-handover-reset]');
  const key='bambu.private.handover.reviewed.1';
  try {
    const saved=JSON.parse(sessionStorage.getItem(key)||'[]');
    if(Array.isArray(saved))items.forEach(box=>{box.checked=saved.includes(box.dataset.handoverItem);});
  } catch {}
  function refresh(){
    const reviewed=items.filter(box=>box.checked);
    count.textContent=reviewed.length+' of '+items.length+' reviewed';
    items.forEach(box=>{box.closest('label').hidden=remaining.checked && box.checked;});
    groups.forEach(group=>{group.hidden=remaining.checked && !group.querySelector('label:not([hidden])');});
    root.querySelector('[data-handover-empty]').hidden=!(reviewed.length===items.length && remaining.checked);
    reset.disabled=reviewed.length===0 && !remaining.checked;
    try { sessionStorage.setItem(key,JSON.stringify(reviewed.map(box=>box.dataset.handoverItem))); } catch {}
  }
  root.addEventListener('change',event=>{
    if(event.target===remaining){refresh();return;}
    if(!items.includes(event.target))return;
    const index=items.indexOf(event.target);
    refresh();
    if(remaining.checked && event.target.checked){
      const next=[...items.slice(index+1),...items.slice(0,index)].find(box=>!box.checked);
      (next||remaining).focus();
    }
  });
  reset.addEventListener('click',()=>{
    items.forEach(box=>{box.checked=false;});
    remaining.checked=false;refresh();items[0].focus();
  });
  refresh();
  root.querySelector('[data-check-controls]').hidden=false;
})();
