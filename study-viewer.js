(() => {
  "use strict";
  const modal = document.querySelector("#design-study-modal");
  const launcher = document.querySelector("[data-study-open]");
  const hero = document.querySelector("[data-bambu-hero-interactive]");
  if (!modal || typeof modal.showModal !== "function" || !launcher || !hero) return;
  const find = (selector) => modal.querySelector(selector);
  const all = (selector) => Array.from(modal.querySelectorAll(selector));
  const plate = find(".study-viewport");
  const mount = find(".study-mount");
  const picture = find(".study-art");
  const notesSwitch = find("[data-study-notes]");
  const zoomSwitch = find("[data-study-zoom]");
  const stages = all("[data-study-stage]");
  const noteButtons = all("[data-study-note], [data-study-pin]");
  const notes = ["reception", "glazing", "table"];
  // Positions are fractions of the uncropped 3:2 original for each stage.
  const sheets = {
    sketch: {
      title: "Shape and movement", medium: "Sketch · line drawing",
      src: "/assets/studies/line-study.svg",
      alt: "Sketch of a curved reception desk to the left, a framed meeting room behind and a long shared table to the right.",
      caption: "Follow the curved counter into the room. The open strip of floor leads past reception to a meeting space beyond.",
      pins: [[.225,.706], [.577,.342], [.720,.536]],
      captions: [
        "The light top sweeps around the corner. Repeated vertical strokes describe the curved face and distinguish the desk from the floor.",
        "A rectangle sits inside the wider view. Its upright lines frame the meeting room at the end of the approach.",
        "The long tabletop recedes towards the glazed room. Chair outlines establish where people would sit along its edge."
      ]
    },
    cad: {
      title: "Edges and alignments", medium: "CAD study · vector drawing",
      src: "/assets/studies/cad-interior.svg",
      alt: "Dark coordination drawing of the same workplace perspective, with pale linework on the counter, glazed meeting room and table.",
      caption: "Pale lines pick out the meeting-room frame and furniture edges. Read the joins and the route between the two counters.",
      pins: [[.225,.706], [.577,.342], [.720,.536]],
      captions: [
        "The top, fluted face and inset base appear as separate outlines. Compare their edges where the curved desk meets the walkway.",
        "The vertical frames meet a continuous horizontal head. Follow that line across the rear wall and compare it with the glazing beside it.",
        "The near corner locates the tabletop above its support. Chair backs mark the occupied side of the route through the room."
      ]
    },
    cgi: {
      title: "Light and finish", medium: "Illustrative CGI · 1536 × 1024",
      src: "/assets/visuals/bambu-hero-1536.webp",
      alt: "Illustrative workplace interior with a fluted timber reception counter, black-framed glazed room and shared timber table beside tall windows.",
      caption: "Window light falls across the shared table. The ribbed timber counter, pale worktop and dark glazing frame give the same lines material and depth.",
      pins: [[.226,.718], [.572,.336], [.724,.537]],
      captions: [
        "At the corner, light catches the pale top and the ribs below it. A recessed metallic plinth traces the curve at floor level.",
        "Dark mullions outline the meeting room beyond the coffee counter. The transparent panels keep the table and pendant behind them in view.",
        "The lamps sit along the centre of the shared table. Power inserts are visible in the timber top, with chairs arranged along either side."
      ]
    }
  };
  let stage = "cgi", selected = "reception", showNotes = false, zoomed = false;
  let anchor = [.5, .5];
  let drag = null;

  function position() {
    const x = anchor[0] * mount.offsetWidth - plate.clientWidth / 2;
    const y = anchor[1] * mount.offsetHeight - plate.clientHeight / 2;
    plate.scrollTo({ left: x, top: y, behavior: "instant" });
  }
  function layout() {
    if (!modal.open || !plate.clientWidth) return;
    const fitWidth = Math.min(plate.clientWidth, plate.clientHeight * 1.5);
    // Optical detail is capped at one source pixel per device pixel in the CGI.
    // The two line drawings remain vectors and can be inspected more closely.
    const actualWidth = stage === "cgi" ? 1536 / Math.max(1, window.devicePixelRatio || 1) : Math.max(1200, fitWidth * 2.2);
    const detailAvailable = actualWidth > fitWidth + 12;
    zoomSwitch.disabled = !detailAvailable;
    if (!detailAvailable) zoomed = false;
    const width = zoomed ? actualWidth : fitWidth;
    mount.style.width = width + "px";
    plate.dataset.zoomed = String(zoomed);
    zoomSwitch.setAttribute("aria-pressed", String(zoomed));
    find("[data-zoom-label]").textContent = zoomed ? "Fit image" : detailAvailable ? "Detail view" : "Full source view";
    position();
  }
  function highlight(scrollToNote = false) {
    const current = sheets[stage];
    find(".study-markers").hidden = !showNotes;
    find("#study-note-details").hidden = !showNotes;
    notesSwitch.setAttribute("aria-pressed", String(showNotes));
    noteButtons.forEach((button) => {
      const key = button.dataset.studyNote || button.dataset.studyPin;
      button.setAttribute("aria-pressed", String(key === selected));
      if (button.hasAttribute("data-study-pin")) {
        const [x, y] = current.pins[notes.indexOf(key)];
        button.style.left = x * 100 + "%";
        button.style.top = y * 100 + "%";
      }
    });
    find("[data-study-observation]").textContent = current.captions[notes.indexOf(selected)];
    if (showNotes && scrollToNote) {
      anchor = current.pins[notes.indexOf(selected)];
      if (zoomed) position();
    }
  }
  function changeStage(key) {
    if (!Object.hasOwn(sheets, key)) return;
    stage = key;
    const current = sheets[stage];
    modal.dataset.stage = stage;
    picture.alt = current.alt;
    picture.width = stage === 'cgi' ? 1536 : 768;
    picture.height = stage === 'cgi' ? 1024 : 512;
    picture.src = current.src;
    find("[data-study-heading]").textContent = current.title;
    find("[data-study-description]").textContent = current.caption;
    find("[data-study-medium]").textContent = current.medium;
    stages.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.studyStage === stage)));
    highlight(true);
    layout();
  }

  launcher.hidden = false;
  launcher.addEventListener("click", () => {
    const active = hero.dataset.currentVisual || "cgi";
    // Interrupt the original short demonstration through its existing focus handler.
    // This does not snap a half-dragged rail to a stage or replace its listeners.
    hero.querySelector("[data-bambu-hero-range]")?.focus({ preventScroll: true });
    showNotes = false;
    zoomed = false;
    selected = "reception";
    anchor = [.5, .5];
    modal.showModal();
    document.documentElement.classList.add("v7-study-open");
    changeStage(active);
    modal.scrollTop = 0;
    find("[data-study-close]").focus({ preventScroll: true });
  });
  find("[data-study-close]").addEventListener("click", () => modal.close());
  modal.addEventListener("close", () => {
    document.documentElement.classList.remove("v7-study-open");
    launcher.focus({ preventScroll: true });
  });
  stages.forEach((button, index) => {
    button.addEventListener("click", () => changeStage(button.dataset.studyStage));
    button.addEventListener("keydown", (event) => {
      const next = { ArrowLeft: (index + 2) % 3, ArrowRight: (index + 1) % 3, Home: 0, End: 2 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      stages[next].focus();
      changeStage(stages[next].dataset.studyStage);
    });
  });
  notesSwitch.addEventListener("click", () => { showNotes = !showNotes; highlight(true); });
  noteButtons.forEach((button) => button.addEventListener("click", () => {
    selected = button.dataset.studyNote || button.dataset.studyPin;
    highlight(true);
  }));
  zoomSwitch.addEventListener("click", () => {
    zoomed = !zoomed;
    anchor = showNotes ? sheets[stage].pins[notes.indexOf(selected)] : [.5, .5];
    layout();
  });
  // Touch, mousewheel and keyboard use native overflow scrolling. Mouse users
  // may also drag the enlarged artwork without dragging a marker or the page.
  plate.addEventListener("pointerdown", (event) => {
    if (!zoomed || event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("button")) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: plate.scrollLeft, top: plate.scrollTop };
    plate.setPointerCapture(event.pointerId);
    plate.dataset.dragging = "true";
    plate.focus({ preventScroll: true });
    event.preventDefault();
  });
  plate.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    plate.scrollTo(drag.left - (event.clientX - drag.x), drag.top - (event.clientY - drag.y));
  });
  plate.addEventListener("lostpointercapture", () => { drag = null; delete plate.dataset.dragging; });
  if ("ResizeObserver" in window) new ResizeObserver(layout).observe(plate);
  window.addEventListener("resize", layout, { passive: true });
})();
