/* Source pages: Furniture & FF&E, Materials & Sustainability, Landlord Refurbishment and Project Glossary. */
(() => {
  'use strict';

  const materials = [
    {
      id: 'upholstery', name: 'Upholstery',
      use: 'For a meeting bench, review seat comfort, seams and the adjoining acoustic lining. Ask for the tested performance of the complete acoustic assembly.',
      care: 'Check the cleaning method and wear data against daily use. Ask how a damaged seat pad would be removed or recovered.',
      order: 'Review a physical sample beside the timber and flooring. Confirm the selected colour, lead time and relevant fire-performance evidence with the supplier.'
    },
    {
      id: 'timber', name: 'Timber finish',
      use: 'Review grain direction, edge shape and the junction between a worktop, cable hatch and screen. Check that a chair can tuck under the finished edge.',
      care: 'Agree the surface finish and cleaning instructions. Ask how the exposed edges of a shared table can be repaired.',
      order: 'Compare a finished sample with the adjoining joinery. Confirm edging, hardware and delivery access before the order is released.'
    },
    {
      id: 'metal', name: 'Metal finish',
      use: 'Check the sheen of a table frame or handle under the intended lighting. Study fixings and clearances at the point where the metal meets another material.',
      care: 'Check recommended cleaning products and review how fingerprints and scuffs look on a handled sample.',
      order: 'Agree the finish on a physical sample and retain it for comparison at installation. Record the finish reference with the supplier quotation.'
    }
  ];

  const scopes = [
    {
      id: 'cat-a', name: 'Cat A', heading: 'Landlord base provision',
      description: 'Agree the base level of office finishes and building services for handover.',
      layers: [
        ['Building', 'Record the existing condition and which services the landlord will retain, repair or upgrade.'],
        ['Interior', 'Set out the floor, wall and ceiling finishes included in the base specification.'],
        ['Handover', 'Identify what the incoming occupier must add and where their works connect to the building.']
      ]
    },
    {
      id: 'cat-a-plus', name: 'Cat A+', heading: 'Landlord-led fitted space',
      description: 'Develop a fitted proposition around the people and businesses the landlord wants to attract.',
      layers: [
        ['Building', 'Test the proposed fitted layout against the existing lighting, ventilation and power.'],
        ['Interior', 'Decide which partitions, shared amenities, desks and other furniture belong in the letting offer.'],
        ['Handover', 'Give the agent a clear schedule of inclusions. Mark which elements an occupier can adapt.']
      ]
    },
    {
      id: 'cat-b', name: 'Cat B', heading: 'Occupier-specific fit-out',
      description: 'Develop the fit-out around a named occupier’s work patterns, technology and agreed brief.',
      layers: [
        ['Building', 'Agree the landlord and occupier interfaces, approvals and responsibilities before procurement.'],
        ['Interior', 'Coordinate the occupier’s meeting rooms, finishes, furniture, power, data and AV against the plan.'],
        ['Handover', 'Record what belongs to each party, what information the occupier receives and any lease obligations.']
      ]
    }
  ];

  function movePanel(main, panel, id, targetLabel) {
    panel.id = id;
    const stage = main.querySelector('#bambu-next-section');
    if (!stage || !stage.parentElement) return;
    stage.before(panel);
    const entry = main.querySelector('a[href="#bambu-next-section"]');
    if (entry) {
      entry.href = '#' + id;
      entry.replaceChildren(document.createTextNode(targetLabel + ' '));
      const arrow = document.createElement('span');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↓';
      entry.append(arrow);
    }
  }

  function installMaterials(main, section) {
    const contact = section.querySelector('a[href]');
    section.className = 'bambu-scope-feature';
    section.setAttribute('aria-labelledby', 'material-decision-title');
    section.innerHTML = '<div class="scope-heading"><p class="kicker">Furniture / finish selection</p><h2 id="material-decision-title">Compare the finish samples.</h2><p>Open a sample to see what to check for desks, meeting rooms and breakout seating.</p></div>' +
      '<div class="material-workbench"><figure class="material-sheet"><div class="material-stack" aria-hidden="true"><i data-swatch="metal"></i><i data-swatch="timber"></i><i data-swatch="upholstery"></i></div><figcaption>Illustrative finish samples</figcaption></figure><div class="material-options"></div></div>';
    const group = section.querySelector('.material-options');
    for (const [index, material] of materials.entries()) {
      const details = document.createElement('details');
      details.dataset.material = material.id;
      details.name = 'bambu-finish-sample';
      const summary = document.createElement('summary');
      summary.innerHTML = '<i aria-hidden="true" data-swatch="' + material.id + '"></i><span>' + material.name + '</span><b aria-hidden="true"></b>';
      details.append(summary);
      const list = document.createElement('dl');
      for (const [term, value] of [['Use', material.use], ['Care', material.care], ['Ordering', material.order]]) {
        const title = document.createElement('dt');
        const body = document.createElement('dd');
        title.textContent = term;
        body.textContent = value;
        list.append(title, body);
      }
      details.append(list);
      group.append(details);
      details.open = index === 0;
      details.addEventListener('toggle', () => {
        if (!details.open) return;
        for (const item of group.children) {
          if (item !== details) item.open = false;
        }
        section.dataset.activeMaterial = material.id;
      });
    }
    section.dataset.activeMaterial = 'upholstery';
    if (contact) section.append(contact);
    movePanel(main, section, 'material-decision-stack', 'Compare finish samples');
  }

  function installScopes(main, section) {
    const contact = section.querySelector('a[href]');
    section.className = 'bambu-scope-feature';
    section.setAttribute('aria-labelledby', 'landlord-scope-title');
    section.innerHTML = '<div class="scope-heading"><p class="kicker">Landlord refurbishment / scope</p><h2 id="landlord-scope-title">What goes into the letting offer?</h2><p>Compare three fit-out briefs. The building, lease and agreement determine the actual scope.</p></div>' +
      '<div class="scope-selector" role="group" aria-label="Choose fit-out scope"></div><div data-scope-result role="region" aria-live="polite" aria-atomic="true"><div class="scope-result-heading"><h3></h3><p></p></div><dl class="scope-layers"></dl></div>';
    const group = section.querySelector('.scope-selector');
    const result = section.querySelector('[data-scope-result]');
    const list = result.querySelector('dl');
    let active = 0;
    function select(index, focus) {
      active = index;
      const scope = scopes[index];
      section.dataset.activeScope = scope.id;
      for (const [i, button] of Array.from(group.children).entries()) button.setAttribute('aria-pressed', String(i === index));
      result.querySelector('h3').textContent = scope.heading;
      result.querySelector('p').textContent = scope.description;
      list.replaceChildren();
      for (const [term, value] of scope.layers) {
        const row = document.createElement('div');
        const title = document.createElement('dt');
        const body = document.createElement('dd');
        title.textContent = term;
        body.textContent = value;
        row.append(title, body);
        list.append(row);
      }
      if (focus) group.children[index].focus();
    }
    for (const [index, scope] of scopes.entries()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.scopeOption = scope.id;
      button.textContent = scope.name;
      button.addEventListener('click', () => select(index, false));
      group.append(button);
    }
    group.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const count = scopes.length;
      const focused = Array.from(group.children).indexOf(event.target);
      if (focused < 0) return;
      const next = { ArrowLeft: (focused + count - 1) % count, ArrowRight: (focused + 1) % count, Home: 0, End: count - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next, true);
    });
    select(active, false);
    if (contact) section.append(contact);
    movePanel(main, section, 'landlord-scope-compare', 'Compare fit-out scopes');
  }

  function start() {
    const main = document.querySelector('main[data-study="furniture-ff-e"], main[data-study="landlord-refurbishment"]');
    const panel = main && main.querySelector('section.bambu-audit-panel');
    if (!panel) return;
    if (main.dataset.study === 'furniture-ff-e') installMaterials(main, panel);
    else installScopes(main, panel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
