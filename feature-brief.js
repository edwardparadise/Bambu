/* Private Contact enhancement. This module has no form, transport or saved data. */
(() => {
  'use strict';
  const root = document.querySelector('[data-private-brief]');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = 'true';
  const config = {
    occupier: {name:'Occupier', question:'What does your team need to decide?', choices:['Compare renewing the lease with moving','Fit out a new office','Refurbish while occupied'], next:'Agree the headcount and lease decision date. Test what the existing services can support and how much disruption the business can carry.'},
    landlord: {name:'Landlord', question:'What are you considering for the next letting?', choices:['Refresh an existing floor','Compare Cat A and Cat A+','Prepare a fitted suite'], next:'Separate base-build obligations from letting enhancements. Establish which works the landlord will fund and what the agent needs for viewings.'},
    agent: {name:'Agent', question:'What does your client need to know?', choices:['Compare shortlisted buildings','Check what fits on a floor','Clarify the landlord’s offer'], next:'Compare usable capacity, landlord works and access dates on the same basis. Identify the assumptions that need written confirmation before heads of terms.'},
    operator: {name:'Flexible workspace operator', question:'What are you testing for the centre?', choices:['Assess a potential site','Rebalance the suite mix','Plan works around members'], next:'Test suite mix and shared amenities against member demand. Identify which works need vacant space and how access to trading suites can be maintained.'}
  };
  const label = key => root.querySelector('[data-brief-'+key+']');
  const status = label('status');
  const wording = label('wording');
  const fields = [...root.querySelectorAll('.private-brief-fields [name]')];
  const labels = {name:'Name',email:'Email',type:'Project type',location:'Location',brief:'Project notes',area:'Approximate floor area',programme:'Timing',budget:'Indicative budget',stage:'Project stage'};
  const decisions = Object.create(null);
  const drafts = Object.create(null);
  let role = '';
  let step = 'role';
  let copyRequest = 0;

  function currentDraft(){
    if (!drafts[role]) drafts[role] = {edited:null,basis:''};
    return drafts[role];
  }
  function summary(){
    const lines = ['BAMBU Interiors · Workplace brief','','Perspective: '+config[role].name,'Decision: '+decisions[role]];
    fields.forEach(input => { if (input.value.trim() && labels[input.name]) lines.push(labels[input.name]+': '+input.value.trim()); });
    lines.push('','First discussion',config[role].next);
    return lines.join('\n');
  }
  function showChoices(){
    label('role-label').textContent = config[role].name+' · Project decision';
    label('question').textContent = config[role].question;
    const target = label('options');
    target.querySelectorAll('label').forEach(node => node.remove());
    config[role].choices.forEach(choice => {
      const wrapper = document.createElement('label');
      const radio = document.createElement('input');
      radio.type='radio'; radio.name='private-decision'; radio.value=choice;
      radio.checked=decisions[role]===choice;
      wrapper.append(radio,document.createTextNode(choice));
      target.append(wrapper);
    });
  }
  function show(next, focus = true){
    ++copyRequest;
    status.textContent = '';
    if (next==='decision') showChoices();
    if (next==='review'){
      const generated = summary(), draft = currentDraft();
      wording.value = draft.edited === null ? generated : draft.edited;
      label('merge').hidden = draft.edited === null || draft.basis === generated;
    }
    step=next;
    let active;
    root.querySelectorAll('[data-brief-step]').forEach(panel => {
      panel.hidden = panel.dataset.briefStep !== step;
      if (!panel.hidden) active=panel;
    });
    if (focus) active.querySelector('h3').focus();
  }
  function syncType(){
    const input = fields.find(el=>el.name==='type');
    root.querySelectorAll('[data-project-choice]').forEach(chip=>chip.setAttribute('aria-pressed',String(chip.dataset.projectChoice===input?.value)));
  }
  root.addEventListener('change', event => {
    const el = event.target;
    if (el.name==='private-role') role=el.value;
    if (el.name==='private-decision') decisions[role]=el.value;
    if (el.name==='type') syncType();
  });
  wording.addEventListener('input',()=>{
    ++copyRequest;
    const draft=currentDraft();
    if (draft.edited===null) draft.basis=summary();
    draft.edited=wording.value; status.textContent='';
  });
  function confirmCopy(){
    const tick = document.createElement('span');
    tick.className = 'brief-copy-tick';
    tick.setAttribute('aria-hidden','true');
    status.replaceChildren(tick, document.createTextNode('Brief copied.'));
  }
  async function copy(){
    if (!wording.value.trim()) {status.textContent='Add some wording to copy.';wording.focus();return;}
    const request = ++copyRequest;
    try {
      await navigator.clipboard.writeText(wording.value);
      if (request===copyRequest) confirmCopy();
    } catch {
      if (request!==copyRequest) return;
      wording.focus(); wording.select(); wording.setSelectionRange(0,wording.value.length);
      let copied=false;
      try {copied=document.execCommand('copy');} catch {}
      if (copied) confirmCopy();
      else status.textContent='Your brief is selected. Use Copy in the selection menu, or press Ctrl+C or Command+C.';
    }
  }
  root.addEventListener('click',event=>{
    const button=event.target.closest('button'); if (!button) return;
    if (button.hasAttribute('data-project-choice')){
      const type=fields.find(el=>el.name==='type');
      if (type){type.value=type.value===button.dataset.projectChoice?'':button.dataset.projectChoice;syncType();}
    } else if (button===label('next')){
      if (!Object.hasOwn(config,role)){status.textContent='Choose your role to continue.';root.querySelector('[name="private-role"]').focus();return;}
      show('decision');
    } else if (button===label('review')){
      if (!decisions[role]){status.textContent='Choose the decision you want to explore.';root.querySelector('[name="private-decision"]').focus();return;}
      show('review');
    } else if (button===label('edit')) show('decision');
    else if (button===label('roles')) show('role');
    else if (button===label('copy')) copy();
    else if (button===label('rebuild')){
      currentDraft().edited=null; show('review'); wording.focus();
    }
  });
  const params = new URLSearchParams(location.search);
  const initial = params.get('role');
  if (Object.hasOwn(config,initial)){
    role=initial;root.querySelector('[name="private-role"][value="'+initial+'"]').checked=true;
  }
  label('interface').hidden=false;
  show(role?'decision':'role',false);
})();
