# Rev11 — isolated whole-site rollout
7 December 2026. Founder provided a detailed execution brief after the mobile debrief. The supplied homepage reference field was a placeholder; use the latest explicitly identified development branch source at **469235cec54eff1d7dce736ff9dd847da51cccd2** as the frozen reference, not as a claim of final physical-device acceptance.

## Preservation, access and rollback
- Live repository main: **c3da6abf3dbef642cdfa9553bc38f51589ff85b6**, source backup backup/rev09-live-before-rev11-20261207. Cloudflare active deployment b65ce1ce-e04a-491d-bf13-966e1b99ae27, version c49ba4f8-52bb-4517-8ef0-9ee60a32add9 at 100% on read-only verification. Do not deploy or merge.
- Rev10 original preview source 820125f4964fe30a12f1663a38d0012faf9dd814, backup/rev10-founder-before-rev11-20261207.
- Rev11 reference review/rev10-takeover-20261207 at exact frozen SHA above; preserve branch. Candidate review/rev11-sitewide-20261207. Roll back the candidate by reverting its commits or creating a new review branch from the frozen SHA, subject to approval for any destructive operation.
- Cloudflare already has an Access application targeting the BAMBU Worker (both production and previews); do not modify it, DNS, billing, credentials or deployment settings. Use only automatic branch preview. Do not guess a URL: read successful build log. Source GitHub repo visibility is public; it is not a private document vault. No new private assets, content or access settings. No screenshot artefacts of the protected preview in the public GitHub repository; screenshots generated runner-local. Machine-readable checks only.
- Preserve all HTML, metadata, URL paths, Journal templates, downloads, photos, project credits, disclosures and JS functionality. Only append scoped shared CSS and UI-arrow normalisation to existing stylesheet/script; homepage guard and noindex guard. No production release approval.

## Implemented candidate
Commit 683dd5a9e4a3ff5a6d039e2f493d388fa966a1f7. All active inner routes already load shared bambu-rev10.css and site.js. New rules use the approved red, slate, steel, mineral, off-white and Manrope. Existing homepage selectors/source unchanged. No new copy or media. Services: restrained grid and readable labels; audience and guides: shared reading/action treatments; case studies: larger uncropped photos, consistent controls and credits; Journal and privacy: readable article measure; forms: 44px controls, 16px mobile fields, preserve paused submission and copy-only builder; inner mobile: in-flow sticky masthead with measured anchor offset and no floating back-to-top above content. Existing footer return remains. UI glyphs normalised into consistent decorative line vectors; preserve accessible names. These are proposed implementation choices, not visual sign-off. Do not edit homepage to make test green.

## Inventory and checklist
Scope = 46 HTML files, 39 active routes (38 sitemap plus privacy), 4 legacy redirects and 3 noindex archives/drafts. 38 inner public routes inherit the shared system; homepage deliberately frozen. The three existing case studies are anchors on case-studies.html, not additional invented routes. Confirm every row with actual-source CI; source coverage is not a test pass. Paths below are relative to the approved preview origin; archived/draft routes are recorded for verification only and not promoted or linked into public navigation.

| Route | Treatment | Source | Browser |
|---|---|---|---|
| / | Frozen homepage | Preserved | Pending |
| /services | Capabilities grid | Shared + page-specific | Pending |
| /workplace-design | Design | Shared + guide | Pending |
| /commercial-fit-out | Fit-out | Shared + guide | Pending |
| /construction-management | Construction | Shared + guide | Pending |
| /furniture-ff-e | Furniture | Shared + guide | Pending |
| /av-technology | Technology | Shared + guide | Pending |
| /maintenance-aftercare | Aftercare | Shared + guide | Pending |
| /landlord-refurbishment | Cat A/A+ | Shared + guide | Pending |
| /office-refurbishment | Refurbishment | Shared + guide | Pending |
| /office-relocation | Relocation | Shared + guide | Pending |
| /flexible-workspace | Flexible workspace | Shared + guide | Pending |
| /furniture-partnership | Authorised Cult content | Shared audience treatment | Pending |
| /material-innovation | Material selection | Shared | Pending |
| /tenants | Occupiers | Shared audience treatment | Pending |
| /landlords | Landlords | Shared audience treatment | Pending |
| /operators | Operators | Shared audience treatment | Pending |
| /agents | Agents | Shared audience treatment | Pending |
| /approach | Process | Shared | Pending |
| /working-with-bambu | Delivery | Shared + guide | Pending |
| /delivery-network | Team delivery | Shared | Pending |
| /about | Company | Shared | Pending |
| /team | Team | Shared | Pending |
| /case-studies#case-havas | Original Havas evidence | Shared gallery | Pending |
| /case-studies#case-saga | Original Saga evidence/credits | Shared gallery | Pending |
| /case-studies#case-msci | Original MSCI evidence | Shared gallery | Pending |
| /journal | Editorial listing | Shared + editorial | Pending |
| /journal-higher-risk-buildings | Existing HRB article | Shared reading | Pending |
| /journal-introducing-bambu | Existing launch article | Shared reading | Pending |
| /feasibility | Guide | Shared | Pending |
| /licence-to-alter | Guide | Shared | Pending |
| /fit-out-guide | Guide | Shared | Pending |
| /project-budgeting | Guide | Shared | Pending |
| /project-programme | Guide | Shared | Pending |
| /space-brief | Tool | Shared forms | Pending |
| /lease-decision | Tool | Shared forms | Pending |
| /landlord-readiness | Tool | Shared forms | Pending |
| /fitout-readiness | Tool | Shared forms | Pending |
| /project-glossary | Reference | Shared reading | Pending |
| /contact | Paused enquiry + private brief | Shared forms | Pending |
| /privacy | Legal | Shared reading | Pending |
| concept.html, experience.html, our-work.html, materials-lab.html | Existing redirects | Unchanged | Pending |
| brand-review.html, journal-materials-in-use.html, drafts/selected-work-archive-2026.html | Noindex archive/draft | Unchanged; no captures | Pending |

## Acceptance
New workflow Rev11 isolated whole-site review. Independent Chromium 320/390/1440 and WebKit 390/1440 route passes compare exact frozen baseline and candidate, all routes including redirects/archives, local links and static audit, byte-preservation, original home capture comparison, image decode, CTA fit, navigation/focus, reduced motion, layout-shift observations, representative copy-only brief, gallery interactions, readiness tools, and downloads. All failures recorded; do not claim a pass based on a diagnostic comparison. No external non-GET traffic, no real enquiry. Existing general browser/Rev10/Audience suite failures on frozen reference remain open; physical iPhone review remains required. If a page needs a larger layout redesign, treat as separate proposed revision, not silently accepted. Do not publish.

## Verified checkpoint update


### Rev11 whole-site rollout — isolated review, 7 December 2026
Founder instructed to roll out the approved design system without redesigning the homepage, adding content/assets, altering credits, changing access or publishing. Frozen reference 469235cec54eff1d7dce736ff9dd847da51cccd2 (latest mobile refinement; supplied reference placeholder and physical approval not independently confirmed). Production main c3da6abf3dbef642cdfa9553bc38f51589ff85b6; Cloudflare deployment b65ce1ce-e04a-491d-bf13-966e1b99ae27 / version c49ba4f8-52bb-4517-8ef0-9ee60a32add9 at 100%, read-only verified. Existing Rev09/Rev10 backups preserved. Separate branch review/rev11-sitewide-20261207; implementation commit 683dd5a9e4a3ff5a6d039e2f493d388fa966a1f7 appends scoped inner CSS and UI-only arrow normalisation, with homepage/noindex guards. Exact code/test checkpoint 9869c8a32e48b69921ca2998e059a202fcce0e74. GitHub comparison against reference shows only five changed/new files at that checkpoint, no HTML/assets/SEO/downloads/content changes. 46 HTML files = 39 active (38 sitemap + privacy), four redirects, three noindex archives. All 38 active inner routes have source-level shared coverage. Private Cloudflare branch build a11de411-14fb-4a00-bb4e-28288612f478 successfully published the implementation to https://review-rev11-sitewide-20261207-bambu.edwardparadise.workers.dev (immutable preview 0c4d460d-bambu.edwardparadise.workers.dev). Existing Worker-level Access destination covers previews; no access/hosting config changes. Repo itself is public, so do not upload protected-preview screenshots into unrestricted GitHub artifacts; workflow captures active public-route screenshots runner-local only, no capture for drafts. Static-source job 146735291549 in run 47849839494 passed (site audit, syntax and Journal checks). Full route-review matrix still in progress when checked, no final layout or functional pass claimed. Baseline focused suite failure was a mistaken hidden-form assertion: site.js deliberately reveals the local copy-only form; preserve both it and private brief, no live recipient/submission. Other inherited failures include old radius and workbook layout expectations and cross-engine regression. New tests exercise local copy using dummy data, not real enquiries; record full exact-candidate results and actual home pixel comparison before acceptance. No main merge or production deployment. Further visual review/physical iPhone acceptance and private screenshot delivery remain outstanding. See docs/SITEWIDE-ROLLOUT.md for every route and acceptance criteria.
