# BAMBU Interiors

## Current checkpoint — Review 09 prepared for verification

Ed's latest addition continues the authorised final-update deployment sequence. Review 09 restores inline “30 years” to the surrounding dark text, uses exact Signature Blue `#29AAE1` for the large plus, refreshes the already-correct canonical logos and replaces the older raster favicon fallback. The remaining active About principle panel now uses Signature Blue with dark text. Intentionally darker readable links remain `#28566A`.

The footer hamburger remains, while its inherited full-width header pseudo-element is removed. The mobile menu has a sticky, single-line, tap-to-email address above its existing scrolling links and office details. All nine primary links and keyboard closing/focus behaviour remain. The new regression checks actual email text/target containment and occlusion at the top and bottom of menu scrolling, plus a short 844 × 390 landscape viewport.

Local Journal/static checks, JavaScript parsing, diff validation and all 22 Studio tests pass. Exact-candidate CI is pending: expected 138 checks in each browser engine, 405 cross-engine checks and the existing 12-case audience gate. Actual hosted acceptance and production promotion are still pending. Do not describe Review 09 as live until recorded. Continue from repository `b8f52ad600944561cc185c69f75aac91dc388738`, with Review 08 application `234b7dc2da761398b363cea2dc85ae332d6fca05` still serving production. See `docs/reviews/2026-12-09-founder-review-09.md` for request, asset provenance and scope.

Main stays public; protected previews, Space, stable `final-20261209` Studio storage and saved choices are unchanged. The inherited strict CI byte-comparison limitation for provider-added HTML analytics is recorded in the Review 08 release evidence; retain exact acceptance and report it separately from browser results.

## Previous release checkpoint — Review 08

Review 08 is deployed and the main website remains public at https://bambuinteriors.co.uk/ without sign-in. Ed's latest authorised addition corrects Who we work with: Occupiers uses the current footer lounge, Agents a distinct existing lift lobby, and the Landlords/Operators photographs remain. All four small legacy captions are removed. Fine-pointer hover and keyboard focus gently enlarge/brighten each image within its fixed frame; reduced-motion visitors retain still photographs.

Exact application `234b7dc2da761398b363cea2dc85ae332d6fca05` is merged through PR #65. Production build `fa37d8e9-17a9-42a6-bf95-cefd2bd56881` succeeded at 19:37:24.982 Bangkok on 9 December 2026. Deployment `89819f69-42f2-4b42-9531-c9d67350b4cc` routes 100% to version `b9eb557d-7481-40b8-8fcd-09bdfa4d38f6`. Exact-candidate CI passes 22 Studio tests, 137 Chromium checks, 137 WebKit checks and 405 cross-engine route/profile checks; actual preview and production visuals are verified.

See [Review 08 release evidence](docs/RELEASE-REVIEW08-20261209.md), [the request and asset mapping](docs/reviews/2026-12-09-founder-review-08.md) and [current handover](docs/HANDOVER.md). Main remains public; Preview Studio, the base Worker hostname and Space remain protected. Stable final-review storage and all original assets are preserved. Earlier approved changes, including the Approach cards, Journal/Contact refinements and Ed's wide portrait, remain. Later unsupplied choices remain drafts and further production work requires the relevant approval. All 654 public files match the current application anonymously; both changed files also match www. The separate post-main CI byte comparison fails on provider-augmented HTML; three diagnostic samples contain an extra Cloudflare analytics block. This known checker limitation and the distinct successful full anonymous comparison are recorded explicitly in the release evidence.

## Publish a Journal entry

Add an entry to editorial/posts.json with a unique permanent slug, publication date (YYYY-MM-DD), category, title, summary and section pairs containing a heading and a paragraph. Set published to false for drafts; drafts remain out of the Journal index, RSS feed and sitemap. Optional lead, closing and image fields preserve the approved illustrated article layout. Use Business news for company announcements. Use the date on which the entry will be published.

The Journal page template lives at `editorial/journal.html.template`. A post marked `handcrafted` keeps its standalone HTML and uses the matching `editorial/<slug>-card.html.template` on the Journal index. The higher-risk buildings guide uses this option.

Run `python3 editorial/publish.py` from the repository. Open journal.html and follow the article link. Commit the editorial data, generated Journal index, article pages, journal.xml RSS feed and sitemap.xml together. For a withdrawal, remove the entry and its generated article file in the same commit. After deployment, check the index, article permalink and feed on the public URL.

## Quality gate before release

The current release workflow is `.github/workflows/site-quality.yml`. Run `python3 editorial/publish.py --check` and `python3 tools/audit_site.py` from the repository root, check browser JavaScript syntax and run `node --test tools/test_review_studio.cjs` with jsdom 26.1.0 available through `NODE_PATH`. Fix reported source errors before publishing. The released candidate passes the Journal/static gates, all 22 Studio tests, Chromium and WebKit at 137/137 each and 405 route/profile checks. The separate path-filtered audience workflow retains its earlier 12-case acceptance; exact runs and scope are recorded in `docs/TESTING.md`.

The workflow runs `tools/test_editorial_sitewide.py` in Chromium and WebKit for the current approved site, including **390, 768 and 1440 px** layouts and focused smaller-width checks. Approach card regression checks cover **320, 390, 768, 1024, 1440 and 1920 px**, measuring text inside individual cards as well as page overflow. `tools/test_cross_engine.py` adds public-route smoke checks across Chromium, WebKit and Firefox, mobile/tablet/desktop sizes and reduced-motion settings. Tests cover navigation, images, overflow, the design viewer and local enquiry preparation. Keep physical-device evidence separate from emulated viewports.

The independent `.github/workflows/audience-hybrid.yml` pull-request workflow also remains active. It retains the Chromium/WebKit audience checks at five widths, aligned with the current approved imagery, copy, keyboard operation, destinations and no-JavaScript fallback.

On production pushes, `tools/check_deployment.py` compares served public files with the exact checkout after the preceding gates pass. The current workflow stores browser review evidence for seven days, encrypting the screenshots. A commit to `main`, a passing test or a build response alone is not proof of the correct public deployment: verify the Worker version and actual served files.

Review 07 pre-release run `48298084357` passes all applicable source/browser jobs for the exact released tree. Its automatic post-main repeat `48298959288` passes all source/browser jobs; the full-file comparison is still running at this checkpoint. Current status and the successful anonymous changed-file comparison are recorded in the release log. Main remains public under Review 06's explicit public-sharing approval. Preview/Space access remains protected.

## Editorial principles

BAMBU is an independent London commercial interiors business. Maintain useful, specific guidance about feasibility, landlord approvals, design coordination, budgets, materials and delivery. Preserve the architectural visual language and deliberate whitespace, but do not remove substantive educational explanations just to shorten a page. Avoid invented client work, case studies, testimonials or claims of BAMBU-delivered projects from previous employment. Preserve the approved founder and team accounts on Home, About and Team, and the Directors' career-experience introduction above the Case Studies organisation logos. Follow the latest accepted review wording while retaining truthful image descriptions and repository provenance for work from previous roles. Use British English and accurate link labels.

Earlier scripts such as `tools/test_navigation_review.py` and `tools/test_layouts.py` retain checks for previous design revisions. Use the current workflow above as the release gate; retain historical tests for their documented scope rather than interpreting obsolete layout assertions as current approval criteria. Local execution of the current browser scripts requires the pinned Playwright/browser dependencies used by that workflow, with evidence output outside the checkout.

## Visual design sign-off

Use [the unlisted visual direction review](brand-review.html) to inspect the current logo variants, original architectural illustrations, the same-space Sketch → Model → CGI sequence, the conceptual workplace plan and supporting material/product reference imagery in one place. This URL has a `noindex,nofollow` directive and is deliberately absent from the public navigation and sitemap. Option 02 is a proposal, not an approved rebrand. The existing header identity is unchanged.

The concept floorplate is an illustrative communication asset, not a measured layout or evidence of completed BAMBU work. Do not publish client-specific project claims or previous-employer case studies without verified permission and attribution.

## Terracotta pencil wallpapers (19 November 2026)

The homepage uses the approved colour-changing vector sketch. Secondary pages use transparent terracotta architectural perspective drawings as subtle backgrounds on warm white and stone sections. About retains a darker linework overlay rather than a blank black hero. Card padding is standardised. Experience uses a full-width outline-sketch sequence, while Operators retains its image-backed introduction; no fictional completed works or measured test fits are implied. The numbered mobile navigation indexes are hidden in CSS and removed from the document by site.js.

## Focused navigation and design studies (22 November 2026)

The primary navigation focuses on what BAMBU does, experience, people and contact. The Journal remains in the footer. Materials Lab is intentionally unlisted and marked noindex while the imagery is reviewed. Do not republish generic or AI-generated product images as installed manufacturer examples; obtain reproduction permission, confirm product attribution and label manufacturer work honestly before relaunching this section.

The homepage and Experience page have horizontally scrollable study galleries. They use existing illustrative assets, never imply BAMBU completed the pictured concepts, and must work with swipe, trackpad, keyboard, reduced motion, visible arrow controls and no page-level horizontal overflow. Maintain the site's simple enquiry email-draft and copy flow until a secure, privacy-reviewed server-side submission endpoint has been configured and tested; never expose Pipedrive credentials to client-side code.


### Public brand and experience policy (November 2026)

BAMBU Interiors launched as an independent brand in 2026. The legal entity may
have an earlier incorporation date; **never present that date as the brand's
trading history**. The founder has more than 15 years of earlier professional
experience, which must remain clearly distinct from BAMBU's own contracts.

There is no public BAMBU project portfolio yet. Do not invent case studies,
outcomes, testimonials, project statistics or client endorsements. Do not use
former employers' client names or logos as a BAMBU client list. If examples are
shown, label unbuilt renders and reference photography accurately as concepts
or design references. Reserved credentials belong in a separately authorised
private presentation, not on the public site.

The homepage's "Who we work with" section refers to **audience categories**,
not a list of customers. The 2026 launch context belongs on About and the
launch Journal article; do not force apologetic new-business copy onto every
service page. Company-number and legal-entity disclosures must be verified
after the planned name change, never guessed.


## Four-client-capability website (23 November 2026)

The first-level Services menu and homepage present four **client-readable**
capabilities: Workplace Design; Office Fit-Out & Refurbishment; Landlord &
Cat A+ Works; and Furniture & Technology. These lead to actual service pages.
Construction management, occupied refurbishment and AV remain accessible
on the Services page and through contextual links. The founder withdrew the
Maintenance & aftercare service on 9 December 2026; ordinary handover and
agreed completion responsibilities remain. Do not hide
technical content or replace the existing sketches and interactive processes.

Audience pages address occupiers, landlords and flexible operators directly.
Lead with the client problem, not a list of internal workstreams. Restrict
duplicated generic planning-resource panels on core service pages; keep their
technical notes and the shared, contextual footer links.

The contact page uses a concise email-draft route with optional details. **Do
not describe this as website submission or promise a received lead**. Direct
submission requires an authorised outbound email service or a secure backend
and a confirmed notification destination, with anti-spam, privacy and delivery
tests. Cloudflare Email Sending access was not authorised during this pass.
Avoid exposing any third-party mail or CRM API credentials in browser code.


## BAMBU organic blue system (23 November 2026)

Approved visual direction: electric BAMBU Blue (#00B9EB) as a selective,
playful counterpoint to charcoal, bronze, ivory and technical architectural
linework. Three original transparent vector studies in assets/brand:
bambu-organic-ribbon.svg, bambu-organic-contours.svg, bambu-organic-fold.svg.
They are **decorative design assets**, never project images or photographs.
Site-wide styling: bambu-organic.css; optional DOM decorations:
bambu-organic.js. All visible pages include both in the document head.

Use the sculptural forms selectively, primarily in the homepage, capabilities,
About, Approach, contact, audience technical sections and footer. Keep content
legible, navigation controls unobstructed and the hero within the standard
phone opening height. Blue works best as a distinctive call-to-action accent,
an organic counterpoint to grids and small hover/focus details. Never fill
every section with blobs, and never substitute these shapes for architectural
sketches. No animation for reduced-motion users; decorative visuals should
remain off the accessibility tree and ignore pointer events.

## BAMBU organic direction refined (23 November 2026)
Client feedback favours the folded sculptural blue edge shown on Services, not squiggles, ribbons or contour overlays on architectural sketches. The current bambu-organic.js only places folded shapes at the edges of the Services, About, homepage capability and Contact panels, with small folded details on capability cards. Footer CTA is a restrained bronze-outline/translucent link with a small blue arrow disc, not a large cyan rectangle. Retain the original illustration artworks and avoid reintroducing worm-like overlays. The previous ribbon/contours SVGs remain archived in the repository but are no longer rendered.


## Controlled expressive card geometry (23 November 2026)

The organic design is expressed **in the edges of text and capability cards**, not by adding separate blobs to sketches. The final `bambu-organic.css` layer gives homepage capabilities, Services tiles, audience links and selected About, Occupier, Operator, Landlord and Approach cards an alternating asymmetric corner: a stronger curved fold at one corner and a smaller counter-curve at the opposite corner. Quiet blue surface washes, edge trims and focus/hover treatments reinforce the approved #00B9EB without flooding the layout or replacing bronze and the four existing workstream colours. Linked galleries, technical artwork, the hero, typography and navigation retain their existing composition. Mobile corners scale down and reduced-motion preferences remain respected.

## Editorial rhythm improvements (23 November 2026)

Following mobile review, the site now uses distinct interactions where useful instead of forcing every section into an identical stack of cards. `bambu-rhythm.js` and `bambu-rhythm.css` are currently loaded by Approach, Materials & Specification and Commercial Fit-Out. Approach services use a labelled image-led horizontal gallery with previous/next arrows, snap points and keyboard access. Materials uses a focused three-stage selector, an expandable standards list that preserves official source links, and a horizontally browseable four-part responsibility section. Commercial Fit-Out presents its eight-stage construction programme one step at a time, with all original copy retained. JavaScript failure leaves the source HTML available; reduced-motion preferences remain respected.

The dated Approach service-gallery office photographs were replaced with more aspirational openly licensed illustrative reference images. The Commercial Fit-Out hero supporting image is also an illustrative workplace concept, explicitly not a BAMBU delivery. Do not describe any of these reference images as BAMBU-built projects. Do not repurpose competitor project photographs without permission. Keep the site’s architectural and commercial information readable and avoid creating more sliders simply for visual movement. A full visual QA is still required at mobile/tablet/desktop sizes before calling the deployed result verified.


## Furniture, AV and service-page visual openings (23 November 2026)

The Furniture & FF&E, AV & Workplace Technology, Workplace Design and Commercial Fit-Out pages now use `bambu-service-visuals.css` with dedicated editorial split-layout heroes rather than technical SVG drawings beneath the hero typography. Mobile puts short copy above a relevant, full-width photographic reference in the opening viewport. Each reference is explicitly labelled as illustrative rather than a BAMBU project.

Furniture prominently shows contemporary office task seating, collaborative lounges and coordinated FF&E. AV leads with a meeting-room installation that visibly includes a large screen and follows with conferencing and systems-integration examples. Both pages use responsive image-led galleries with touch scrolling and accessible arrows via `bambu-service-visuals.js`. They cross-link to one another. Workplace Design moves the illustrative floorplate to its dedicated study section below the photographic hero; Commercial Fit-Out keeps its eight-stage process navigator and avoids duplicating the same photo in a second figure.

Preserve the approved logo, charcoal, bronze and #00B9EB accent, existing guides and enquiry routes. Keep external Unsplash images labelled as illustrative references and verify their free-use license; brand/manufacturer names in a photograph do not imply endorsement. Responsive tests should include compact mobile (390px), tablet (768px) and desktop (1440px), checking menu, gallery arrows, content and photo crop. Cloudflare Browser Rendering was used for mobile checks on Furniture, AV and Workplace; a later additional screenshot request reached a provider rate limit. Keep deploy checks separate from GitHub commit verification.
