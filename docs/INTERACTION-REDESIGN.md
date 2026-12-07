# Revision 12 — interaction redesign
7 December 2026. Founder requested Prompt 2, continue existing branch and private preview, preserve approved content/assets/brand, no production release or access changes.

## Verified checkpoints and references
- Production repository main: c3da6abf3dbef642cdfa9553bc38f51589ff85b6; known Cloudflare production deployment b65ce1ce-e04a-491d-bf13-966e1b99ae27, version c49ba4f8-52bb-4517-8ef0-9ee60a32add9. Keep Rev09/Rev10 backup branches.
- Exact pre-interaction rollback: 1ac596955746a1cf0ff5a538fd128d0d67026967, branch review/rev11-sitewide-20261207. Existing preview https://review-rev11-sitewide-20261207-bambu.edwardparadise.workers.dev. All work on that same branch. Revert the interaction commits (or create an isolated review from rollback SHA with approval); never force-push or merge main.
- Recovered prior conversation excerpts/decisions: integrated Get in touch/experience/design study/B reveal bar; cinematic work 3C, audience 2B, Why Option 10, process 4B, photographic footer 5D. Keep slider, minimise controls, avoid thick bronze/grey controls, preserve existing wordmark and current red/steel system. Full original Design Homepage Sections transcript and screenshots were not retrievable. Use the latest verified source and founder's subsequent mobile feedback instead. Coda Workspace /what-we-do reviewed as image-led service story reference, no Coda content/code/assets copied.
- Prompt 1 source acceptance: run 47849839494 passed static and both WebKit full-route profiles; three Chromium profiles failed legacy redirect observations (materials-lab, experience); desktop also reported one additional candidate failure. Matched homepage chapter pixel comparisons were identical in all five profiles. Do not claim complete release acceptance of Prompt 1.

## Changes in this pass
- c3ef84ce76de8f4827a52307dd4af90cc4f09746: service and project markup, existing photograph controller, home chapter and reveal controllers. Eight service cards use already present imagery from Approach and service pages, with descriptive interface labels to distinguish concept/reference imagery. Four original capability cards and specialist links remain. No media file added or substituted outside authorised existing assets. New local anchor index, gallery selector and counter. No new project claims.
- 3f1d75eebc89b1f506e1511da752f297c24792a1: service rail and shared interaction styles, project document flow, process stages, ordered editorial lists, click-based service tabs. Retain all five stage texts and anchor targets.
- 8520dca5ea09e63d4cc53493400c6a936383de1c: remove timed/hover selection and blocking intro by default, keep explicit ?intro=1 replay; remove floating contact and back-to-top overlays, retain masthead/footer navigation. Homepage reveal uses existing B, sketch/CAD/CGI and study modal; no automatic demo or rotating headline. Approved initial word/copy unchanged. Natural vertical page movement, no desktop wheel controller. Existing enquiry destination/copy-only behavior unchanged.
- 8da30fca1c4d1e2c1dc22a51e1f65bc9ad274908: acceptance workflow, source preservation checks, cache-version-only changes in index.html, static audit verifies four primary cards and eight service destinations. Historical Prompt 1 workflow pinned to its code checkpoint; not rerun on each interaction commit.

## Route-by-route disposition
All paths relative to the existing protected preview. "Shared" means navigation/control changes or existing relevant shared controller, not an individual page redesign. All 46 HTML files inventoried by prior review; all-route browser matrix must verify each. Preserve archives and redirects rather than promote them.

| Route | Retained / changed interaction | Removed or reduced |
|---|---|---|
| / | Existing hero, direct audience tabs, B reveal, study, project photos, process selection, footer contact | Autoplay demo, timed headline rotation, default intro overlay, chapter arrows and wheel settling |
| /services | 8 image-led cards, next-card peek, direct selectors, keyboard and native scroll; existing links and specialist descriptions | Four-icon-only grid as sole presentation |
| /case-studies | Three individually visible project sections, direct anchors, existing photo galleries, expandable views, back-to-index links | Outer carousel, forced viewport fitting, duplicate project toolbar |
| /case-studies#case-havas | Existing photography and attribution; direct anchor, individual gallery | Outer project navigation |
| /case-studies#case-saga | Existing reference imagery/credits; direct anchor, individual gallery | Outer project navigation |
| /case-studies#case-msci | Existing photography/credits; direct anchor, individual gallery | Outer project navigation |
| /approach | Readable five-phase sequence, preserved stage anchors/details, direct index | Auto-tour, hover selection, horizontal paging, redundant duplicate mobile narrative |
| /tenants | Direct five-stage index; technical topics visible in grid; existing occupier brief | Auto-tour, duplicated sliders |
| /operators | Ordered workstreams, direct stage links, existing operator brief | Workstream carousel and competing station controller |
| /landlords | Existing asset roadmap and native disclosures, landlord brief | Floating controls over content |
| /agents | Existing viewing-support cards, agent brief independent of landlords | Floating controls over content |
| /workplace-design | Existing explicit stage selection and content | Hover-driven stage change |
| /commercial-fit-out | Existing service-stage interaction and resource links | Hover-driven stage change where shared controller applies |
| /construction-management | Existing service-stage interaction and resource links | Hover-driven stage change where shared controller applies |
| /furniture-ff-e | Existing stages and specification route | Hover-driven stage change where shared controller applies |
| /av-technology | Existing stages and specification route | Hover-driven stage change where shared controller applies |
| /landlord-refurbishment | Existing stages and relevant links | Hover-driven stage change where shared controller applies |
| /maintenance-aftercare | Existing service content and useful controls | Shared floating controls |
| /office-refurbishment | Existing service content and useful controls | Shared floating controls |
| /office-relocation | Existing guide links | Shared floating controls |
| /flexible-workspace | Existing guide and options links | Shared floating controls |
| /furniture-partnership | Existing partner content, direct product links | Shared floating controls; no new supplier content |
| /material-innovation | Existing specification and material controls | Shared floating controls |
| /about | Existing company principles visible as reading grid | Company-principles carousel |
| /team | Retain existing team content/roles | Shared floating controls |
| /delivery-network | Existing delivery principles visible as reading grid | Delivery-principles carousel |
| /working-with-bambu | Existing delivery phase and checklist controls | Shared floating controls |
| /feasibility | Retain guide and links | Shared floating controls |
| /licence-to-alter | Retain guide and links | Shared floating controls |
| /fit-out-guide | Retain guide and links | Shared floating controls |
| /project-budgeting | Retain guide and links | Shared floating controls |
| /project-programme | Retain guide and links | Shared floating controls |
| /space-brief | Retain local copy and download tool | Shared floating controls |
| /lease-decision | Retain local tool | Shared floating controls |
| /landlord-readiness | Retain local checklist | Shared floating controls |
| /fitout-readiness | Retain local checklist | Shared floating controls |
| /project-glossary | Retain reading layout | Shared floating controls |
| /journal | Retain article links and approved editorial layout | Shared floating controls |
| /journal-higher-risk-buildings | Retain article and sources | Shared floating controls |
| /journal-introducing-bambu | Retain article | Shared floating controls |
| /contact | Retain original copy-only enquiry and role-prefilled private brief | Shared floating duplicate contact action |
| /privacy | Retain legal text and cookie choices | Shared floating controls |
| concept.html, experience.html, our-work.html, materials-lab.html | Existing alias redirects, unchanged | None |
| brand-review.html, journal-materials-in-use.html, drafts/selected-work-archive-2026.html | Noindex archive/draft, unchanged | None |

## Acceptance
Exact candidate CI run 47855160320. Static job 146754023307 passed; 320x568 Chromium focused job 146754023856 passed 9/9 pages, including CDP-emulated horizontal touch both directions, free vertical scrolling, service open/back, project open/close/focus, gallery controls, audience routes, private brief and copy-only form (fictional data). Full route/profile and other focused jobs pending when first recorded. No real enquiries or production API calls. Actual source capture generated runner-local; no private screenshot upload to public repository. Physical iPhone remains untested. Browser pixel differences now intentional for changed interaction controls; homepage content and markup guard allows only cache-version strings. Do not weaken legacy redirect or broad acceptance failures; diagnose independently. No production publish, merge or access changes.


### Rev12b corrective checkpoint
Exact candidate 3c6764a9077116a135a34884c2f86f589cd5dea5. First Rev12 run 47855160320: static passed; all three focused Chromium profiles (320, 390 and 1440) passed 9/9 including CDP mobile horizontal gestures, explicit controls, gallery, contact, open/back and scrolling. WebKit mobile failure reports explicitly say mouse.wheel unsupported; WebKit desktop flagged two vertical scroll checks (home and service rail), which are not waived. Chromium full-route reports showed 46 routes examined, inherited redirect execution-context races on experience/materials-lab, and additional desktop layout shifts on Approach and Occupiers. Rev12b renders both journeys and occupier topic grid in initial source markup rather than dynamically converting them, restores prior home docked masthead/footer minimum height to preserve composition, and adds geometric collision guard for closed/unfocused homepage menu over reveal/study. Tests now wait for legacy redirects before evaluating, use programmatic native scrolling only for unsupported mobile WebKit wheel with explicit limitation, and retain strict desktop wheel checks with diagnostic deltas. New acceptance run 47856606029 pending at checkpoint; no final pass or physical iPhone verification claimed. Prior exact preview build e8d540c0-0f3d-4141-97b0-5c8d6e6ab720 successfully published source 8da30fca1c4d1e2c1dc22a51e1f65bc9ad274908 at existing preview URL; Rev12b build 908da366-3b71-4f48-b5e7-fe918aeb5b9c queued at check. Production unchanged. No access changes. Before release verify actual browser results and physical iPhone; no deployment without DEPLOY.


### Revision 12C — founder-reported service showcase not visibly changed / not swiping
Founder reported that the previous preview did not look different and did not slide. Source and Cloudflare confirm the Rev12B preview was built, but physical iPhone behaviour and actual on-device cache/route are unverified. The previous service rail remained below a substantial legacy hero and selector list and reused competing legacy grid styles. Rev12C retains the same eight approved destinations and existing illustrative/reference imagery, removes the old four-capability grid class from the showcase, moves direct selectors below the rail, shortens the services opening, and uses image-first charcoal cards with a visible next-card peek, 44px controls and explicit swipe cue. Dedicated versioned stylesheet/controller avoid stale shared cache; legacy controller is bypassed for the new native rail. Native bidirectional scrolling is primary; a touch-end fallback only fires for a confirmed horizontal gesture with no native displacement. Mouse drag and keyboard selection supported, accidental click after drag suppressed; vertical page scroll not intercepted. Existing service copy, specialist links, homepage, enquiry and live production untouched. Test source checks actual computed dark card colour, native scroll overflow, first-image visibility on mobile and existing bidirectional interactions. Retain previous rollback 1ac596955746a1cf0ff5a538fd128d0d67026967; immediate pre-fix rollback 518fdc32a3b059b7c5cc9fd0ea2cda10042fc841. Exact preview build and new browser acceptance must be verified; do not claim physical iPhone success. No merge to main or access change.
