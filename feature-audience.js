/* Progressive enhancement: without script, all four audience routes remain readable. */
(() => {
  'use strict';
  const root=document.getElementById('audience-hybrid');
  if(!root)return;
  const list=root.querySelector('[role=tablist]');
  const tabs=Array.from(list.querySelectorAll('[role=tab]'));
  const panels=tabs.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
  if(tabs.length!==4||panels.some(panel=>!panel||!root.contains(panel)))return;
  panels.forEach((panel,i)=>{panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tabs[i].id);panel.tabIndex=0;});
  const select=(i,focus=false)=>{
    tabs.forEach((tab,j)=>{tab.setAttribute('aria-selected',String(i===j));tab.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;});
    if(focus)tabs[i].focus();
  };
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(i));tab.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
    if(next===undefined)return;event.preventDefault();select(next,true);
  });});
  select(0);list.hidden=false;
})();
