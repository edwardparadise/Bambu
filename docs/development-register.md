# BAMBU Interiors website development register

## 2 December 2026 · Website navigation, story and team

- Owner: BAMBU Work. Branch: `codex/story-team-navigation-review`. Base: `c47cac6bda97b26a31fe6a2d771a1f83dc8f0365`.
- Scope: Marketing navigation, logo compatibility, Our Story, Meet the Team, launch Journal and London and Ashford locations. PR #24 handles enquiry routing and PR #25 handles repository continuity. The production Worker and repository main branch are outside this review.
- Develop from the verified production source. The previous draft preview and sign-in gate were rolled back. Keep this new proposal private pending release approval.

### Review checkpoint

- About us now opens Our Story and Meet the Team. The requested menu order is shared by desktop and phone, with Journal in the singular and Home reachable through the wordmark. Every existing site file remains in the repository. The homepage hero, copy, illustration and animation code were preserved.
- The header's former 86 rem width cap caused a large left inset at desktop widths from 1440 px. The masthead now follows the site gutter, with the approved vector wordmark declared in the markup. The browser tab icon has vector and 32 px PNG sources. The live SVG returned HTTP 200. The exact reason one Chrome browser displayed a different tab icon could not be reproduced.
- Our Story and the launch article describe Ed and Nico joining forces, project cost clarity and the Marco Building delivery team. The team page includes Ed, Nico, Robert, Glen and Fiaz, with the furniture consultant and designer slots left unnamed until confirmed. Unconfirmed portraits and titles are left empty. The approved address context identifies Wandsworth Road for London and Unit 8 for the Ashford workshop.
- Passed the Journal generator, static site audit and targeted browser review. Tested Chromium, Firefox and WebKit across 14 layout profiles from 360 to 1920 CSS pixels, including touch and keyboard paths. Separately exercised the Sketch, CAD and CGI controls in all three engines. The full legacy suite still blocks at its existing homepage intro-skip click. No physical-device cross-check was performed.
- Production was verified on its original Cloudflare deployment before review. The branch is local and the source patch is private. No production deployment, site access settings or email settings changed. Release requires Ed’s approval.

## 2 December 2026 · Approved production update

- Ed authorised publication after revising Our Story, Team, Journal and the location presentation. The original About section layout, moving artwork, Four Principles and Approach link are retained. Contact page content and enquiry flow match the previous live layout. Both addresses appear in the shared footer.
- Companies House confirms 28 March 2022 incorporation and the change from The Paradise Projects Ltd to BAMBU Interiors Limited on 26 November 2026. The website distinguishes the company incorporation from the brand launch in 2026. Team photos use sketches until headshots are supplied.
- Production release target: the existing `bambu` marketing Worker. Preserve its existing route and access settings. Prior deployment `074072d5-8a75-470f-9e27-2053261c0928` uses version `829ad56a-1a0a-4adf-a321-614fc1adb69d` at 100%. To roll back, redeploy that exact version at 100% and verify both marketing domains.
- Verification before release: Journal generator, static site audit and JavaScript parsing passed. Focused navigation, responsive masthead, Team hover/touch/keyboard, Contact and article checks passed across Chromium, WebKit and Firefox at 14 viewport profiles. The legacy suite has a recorded baseline failure on the original homepage intro skip interaction.
- Published source commit `053f9dc3cb92d2c867e89ba6a90c9d06737a43b5` to `main` and switched the marketing Worker to deployment `313ddd16-9e94-4aba-b22a-8ab14a53a740`, version `bc7b9da8-0a00-4567-b2c4-f7ab18e5ba0d`, at 100%. Verified 19 public routes and assets byte-for-byte on each domain (`bambuinteriors.co.uk` and `www.bambuinteriors.co.uk`). The homepage content, Contact form, higher-risk buildings article body and About rolling artwork match the prior release. The marketing website remains publicly accessible.

## 2 December 2026 · Compact footer and team updates

- Scope: put London and Ashford side by side, compress the shared footer, restore Ed's existing portrait on the Team page, label Fiaz as Founder of Cult Furniture, and credit the directors collectively on Our Experience. Previous-role attribution stays in place.
- Production before the change: Cloudflare deployment `7e6f5eee-6648-4f8c-9660-38b9538a7a2b`, version `4b94aa1c-4735-42fd-b1f2-eeefca2dfd90`. Main was `b205c7dd95fd416b4d731eaa6631746f8eca3fbe`. Compared 123 live HTML, CSS, JavaScript and XML files against that source before proceeding. Rollback is to redeploy that version at 100%.
- Verified desktop and mobile in Chromium at 320, 390, 768, 1024, 1440 and 1920 px. About footer reduced from 629 to 253 px at 1440 px and from 632 to 345 px at 390 px. The addresses remain side by side at every tested width. Portrait, hover and tap, Experience wording and static audit checks passed.
- Published source `9228dd2d8c55ea81048f64a24eaaff97e5a98be6` to production deployment `71d43a4a-6c21-4d9b-9635-f0a6452b54d2`, Worker version `925311ae-da37-4b6e-886a-be79575960b8`, at 100%. Verified 11 routes and assets on each of the root and www domains, including the shared CSS, portrait, Team, Experience and preserved Journal pages.

## 2 December 2026 · Team heading capitalisation

- Ed requested the Construction Management title case on Meet the Team. The one-line change is in source commit `4a4a941f016f0985a2dbfcc57a8da38d4d09a8f3`.
- The static site audit passed. Compared 123 baseline HTML, CSS, JavaScript and XML files with the repository source. The new version matched the expected Team page and homepage in preview. The Team page, homepage, Journal index and Contact page matched their expected source on both live hostnames.
- The live marketing Worker deployment is `e2d77823-0109-414e-8bfd-6c924264570f` with version `a04678b8-c5bd-4fab-8f33-e628471c429e` at 100%. To roll back, deploy prior version `818c8f4b-32c2-450f-98a5-4237dff90efb` at 100% and revert the source commit. Access and email settings were untouched.

## 2 December 2026 · Team portrait and Story design review

- Branch `codex/team-portrait-design` starts from `e4588931c6239a884e314cf40674f2f1f2a4e83b`. Scope is the Team opening and profile cards plus the Our Story partnership panel. The homepage and shared navigation are outside this change.
- The Team opening uses the existing BAMBU workspace sketch, warm paper and terracotta. It overrides the shared phone-height minimum on Team only. Ed’s original square portrait is displayed square in an asymmetric frame. Founder descriptions are visible, and the other roles keep hover, tap and keyboard interaction. Portraits still to be supplied use BAMBU drawings.
- The partnership panel uses a warm paper background and curves. Dark green stays as a Team role accent. The separate People & Delivery section on Our Story retains its existing dark teal.
- Passed the static audit and diff check. Inspected desktop and 320 px and 390 px frame layouts in Chromium. Verified portrait loading, keyboard open and Escape close, and click open and close at phone width. The 390 px review showed the portrait starting 439 px from the top of the page. The design is prepared for private review before production approval.

- Ed approved publication. Source commit `268012d4cd8fea0c8c9c78cb229c3e855c1d1417` was advanced to `main` and released to the marketing Worker as deployment `c903c96d-6d82-4281-9d5f-5113d12f8e65`, version `af3c6d08-bf3c-4903-92e1-a8e5adb41c89`, at 100 percent.
- Checked the previous live release against the repository, then byte-compared the new preview and both production hostnames for eight routes and assets, including Team, Our Story, the revised stylesheet, both images, the homepage, Journal and Contact. All checks matched.
- Rollback: redeploy the previous Worker version `fd03710d-3aa6-4931-b56b-676273700ce1` at 100 percent and revert the redesign source commit.

## 2 December 2026 · Mobile navigation and homepage typography review

- Branch `codex/mobile-menu-home-polish` is based on production source `aff3fb4`. It makes mobile menu card spacing uniform, keeps one submenu open, clears closed-menu state and removes the persistent touch highlight. Current-page indicators and keyboard focus remain available.
- A short rotation cues the phone menu after the homepage introduction, once per tab session. It respects reduced motion. The homepage now shows 30+ years with the original supporting line. The service cards start at the same height, place Workplace Design on two lines and omit the grid’s top rule.
- Normalised long dashes in public page copy and the Journal source. The main 1,500-10,000 sq ft phrase stays together. Companies House confirms 14007611 is registered to BAMBU Interiors Limited, formerly The Paradise Projects Ltd.
- Static site audit, Journal generation and JavaScript behavior checks passed. The interactive visual preview timed out, so the revised layouts are awaiting browser review. Microsoft’s directory query did not return the proposed hello mailbox. Keep existing enquiry routing until receipt at the shared inbox is confirmed.

### 3 December 2026 · Production release

- Ed approved publishing the menu, homepage and typography updates. Source commit `0e95bbedf118a3955074e6a58f33a8e089df9dd5` was published from `main`. Cloudflare deployment `2d272b10-7340-479a-9ebc-2586b3d7229d` serves Worker version `6bc4dec8-d727-4675-89f2-b3616dd61200` at 100 percent. Rollback target is prior version `d289597b-fea4-4e06-bd47-d09bae19bf51`.
- Chromium checked menu hierarchy, uniform spacing, card alignment, responsive layout and the homepage cue at widths from 320 to 1440 px. Compared 48 candidate assets and 11 live routes and assets on each production hostname against source.
- The proposed shared mailbox cutover remains in `codex/hello-enquiry-ready`, pending confirmation that the mailbox can receive mail. Current enquiry routing remains active.

## 3 December 2026 · Our Story opening and graphite artwork

- Ed approved publication of the Our Story revision. It promotes the existing “Built together. Big on what matters.” heading and fit-out paragraph. The studio and builder quote, 2017 partnership, company history, offices, principles and approach remain on the page.
- One new illustrative meeting-room pencil sketch uses the same full-width background treatment as Services and How we work. The separate illustration panels proposed in the private draft were omitted. The production change is confined to the About page and its new artwork and styles.
- Static audit and Journal generation passed. Chromium checked the opening, copy, artwork layering, links and width at 320, 390, 768, 1024 and 1440 px.
- Publish through the existing Cloudflare build on GitHub `main`. The verified production baseline is source `93fa5a5124e9414ab32300d8e806caafe3534604`, deployment `8cf71d56-6959-4625-a16d-635d37647939`, Worker version `550a8f12-0a06-4fb5-94f9-274eb7e3c926`. To roll back, revert the release commit on `main` and confirm Cloudflare builds the revert. If immediate restoration is required, redeploy the previous Worker version at 100 percent while the revert builds.

### Single opening statement follow-up

- The graphite release is live from source `4d84101490853f2c1b5a3e6110997a4fba0ef160`, Cloudflare deployment `c3839749-176a-4a76-bca6-03c69cab1ca6`, Worker version `030653bf-6813-4829-aaa6-29f0cba05a04`.
- Draft branch `codex/about-single-opening` removes the second headline block. The original opening and its paragraph now lead directly into the 2017 partnership story, with the in-house capabilities and Team link incorporated there. Existing section anchors are preserved.
- Static audit and Chromium layout checks passed at 320, 390, 768, 1024 and 1440 px. Ed approved publication of the follow-up through the existing Cloudflare build. The graphite release above is the rollback target.
- The supplied reference screenshots guided a further draft refinement. About follows the Occupiers and Delivery Network opening rhythm with the shared bottom wayfinding, lighter headline typography and a full-height illustrated opening. The cue links to the partnership, which now contains the experience and team links. Chromium confirmed that the cue fits and scrolls to the partnership at the same five widths.

## 3 December 2026 · Enquiry-only release

- Ed approved the enquiry fix. The current site typography and existing Team and Experience pages remain in place. The contact form provides an email draft, a full copy option, selectable text on clipboard failure and a direct email route without JavaScript. The footer was checked byte-for-byte.
- Desktop and iPhone-width Chromium checks passed using dummy details, including clipboard denial and unavailable mail app behaviour. No email was sent. Static site and Journal checks passed.
- Rollback is a revert to the previous release, source `e45abd0d6bfb6e004a72c4d682884b0024e2c88a` and Cloudflare Worker version `2c935f76-662a-485d-b2fe-6c99962ec364`.


## 5 December 2026 · Paired Split menu Rev 03

Founder approved paired tiles, close mark, full-width expanded category and contact button, and requested alignment of the X with tile edge; `Deploy` is approval to update the existing private website after release checks. Isolate approved menu from PR #31's unapproved page/content edits. Local Chromium Rev 03 menu checks passed at 320, 390, 430, 768 and 844 CSS px, top and docked, including X alignment, all four submenus and Escape/scroll restoration. Exact isolated candidate CI and live physical-device checks outstanding. Preserve Cloudflare Access and existing production rollback version. No other design or content changes.


### Paired Split menu — Rev 04 review

Founder requested actual X stroke aligned to the paired tile edge, larger bronze numbers, uppercase menu tiles, matched header-to-grid and final-row-to-contact spacing, and existing London/Ashford footer addresses in white with bronze headings plus the requested future hello mailbox. Display hello@bambuinteriors.co.uk as plain text only; no change to existing mail routing, no email sent, no claim that this mailbox is operational. Preserve main baa86852b956e5991ea099fb5384e0cdb696e065 and Cloudflare private access; review branch only. Use existing native menu, original route targets and keyboard/motion behaviour. Add focused Chromium/WebKit regression and browser capture workflow. Exact candidate acceptance and cache-key reconciliation pending; no deployment until founder says deploy. No changes to broader PR #31, SPACE or other website pages.


### 5 December 2026 · Menu Rev04 deployed; homepage Opening Rev01 (review only)

Cloudflare build f0915df3-1a50-49f4-a604-b32d9e65f434 succeeded for main 8c475f9106c8cc084c3ef47d293149769a5f4c07; deployment 0e3e9e3b-5548-4f40-933b-a2736b5bf9ca serves Worker 0957c888-fae7-42fc-ad94-2a4691f2753a at 100%. Prior Worker 3988e742 is rollback. Access unchanged. Runtime passed all 20 focused menu profiles and cross-engine; legacy punctuation failure unchanged. Founder instructed separate homepage work after deployment. Review branch `review/home-opening-20261205`: keep original CGI/reveal, Manrope and existing content; change opening story to Welcome to BAMBU / workplace designers and creative builders / Together, we create spaces that are [adjective]; retain exact three-part statement and London/UK line. Grid places CTA strip at end of hero in normal flow with arrow-only scroll control that clears bar; remove duplicate desktop header contact on home only, keep mobile contact and other pages' contact. Apply uppercase top navigation and CTA labels, sentence-case rotating hero. Trial horizontal line-and-dot continuation mark for homepage content (not changed approved mobile menu or other pages); future sitewide icon inventory and staged migration to consistent shared SVG, preserve arrows for genuine directional actions, keep accessible names and link destinations. Original image labelled illustrative; no new synthetic art. Local inline Chromium captures at seven widths passed geometry, reveal stage 0/100, scroll-off and no persistent anchor; sandbox about:blank URL errors prevent full integration acceptance. Real source-server Chromium/WebKit acceptance added. Physical device review and exact source CI outstanding. No deployment until founder approves. Keep broader PR31 isolated; no changes to SPACE, access or mailbox.


### 5 December 2026 · Menu Rev05 and London contact correction — review

Founder supplied replacement London website address: Unit 2G Union Court, 20-22 Union Road, London SW4 6JP. Update public-facing website HTML footers, contact page, Journal template and menu fallback; do not change legal/registered-office records, mail routing or company documents. Ashford unchanged. Menu refinements: keep hamburger/X centre fixed on shared edge, remove inherited summary decoration, separate enlarged number from expanded label, centre minus, submenu cyan underline/hover/focus/current-page, contact wording with existing future hello address as display text only. Hide overlay scrollbar without disabling scrolling to maintain fixed geometry; keyboard/touch acceptance required. Keep existing opening copy and original CGI/controls unchanged pending founder selection of five design concepts. No public access or hosting changes; separate review branch, no deployment. Prior main 6c551e071738c524bfd0dc217a01e029607ee955 / Worker 73e62994-9cbb-402f-a5a8-b5217259f854. Existing broader PR31 remains isolated. CI pending; cache version reconciliation before approved release.


### Connect opening control — approved direction
Founder approved integrated Connect concept and instructed deployment, then full website PDF for offline markup. Preserve original homepage reveal; compact inset bar grows into aligned reveal panel on desktop hover or tap/keyboard; no explanatory paragraph, retain illustrative identification and full-study button. Reserve reveal row to prevent movement during interaction; reduced-motion, touch, keyboard, active drag and deep-link paths preserved. No changes to hero text, case studies, public access or routing. Candidate test required before production; no claim of deployment until Cloudflare confirmed.


### Connect and Menu Rev05 release follow-up

Founder explicitly requested fixing both blockers and deployment. Run 47501037930: static, cross-engine, targeted navigation passed; focused submenu focus and initial desktop reveal collapse failed; legacy suite progressed past corrected address punctuation to pre-existing missing image dimensions on case-studies. Keep existing content untouched. Refine submenu focus treatment and separate transient pointer/keyboard reveal from explicit pin/close. Add hover-away, close stability, keyboard/Escape checks and expanded-state browser capture. Candidate testing and menu cache version refresh required. No new security, mailbox or hosting configuration changes; prior Worker 73e62994 retained as rollback. Alternative combined-control visual concepts are for review only, not additional deploy scope.


### Menu Rev06 — safe floating control inset (review only)

Founder supplied live iPhone screenshot showing docked hamburger almost flush with right screen edge, and explicitly withdrew X-to-tile edge alignment requirement. Baseline main c396e276b34a65eaa2128bb59c42da2cad4d769e / Worker 7077f481-7f3a-4165-9a2e-c065de38612c. Remove runtime painted-edge alignment and use safe CSS inset for complete 52px docked control (minimum 20px, safe-area-aware). Keep centred hamburger-to-X in both states; no positional movement on opening. Retain menu content, addresses, submenu feedback, current Connect reveal, and private login. Replace obsolete painted-edge test with explicit closed/open hit-target inset, centre, no clipping and no movement assertions; retain existing layout, submenu and interaction checks. Browser screenshots and tests pending. Separate review branch; no deployment until explicit approval. Cache keys must be refreshed before release.


### Opening Continuous Rail — review after Menu Rev06

Founder supplied real iPhone markup IMG_5914 showing expanded Connect panel consuming too much height. Approved Rev06 menu deploy separately; further opening review removes the duplicate expansion control and visible stage labels, embeds the original B range in the opening-only CTA bar, retains keyboard range values and all original images/demo, and presents a compact Design study action above the rail 800ms after the demo or manual interaction settles. Existing study modal retains truthful illustrative context. Desktop single row, mobile two rows. No new artwork, no contact routing or Access changes. Source-server acceptance covers bar height, slider containment, mouse/touch/keyboard stage values, delayed study action and modal, and opening scroll-off. Review only pending visual and browser acceptance. Base 6a4689c1eaf7b2dc2b9943db48771a216e4ef955.


### 5 December 2026 · Cinematic audience hybrid — isolated candidate

Founder approved the interactive audience concept and requested deployment. Source baseline 399c033657bcf7f76d760f5cc34b42eb06a7eb88; previous confirmed Cloudflare deployment 622a94c0-85e7-46e1-9c98-cb5d0c0cec80. Scope only homepage audiences, original palette and all four audience routes, no numbers. Added progressive four-tab selector, angled image composition, responsive panel and individual brief routes; no-JS fallback shows all panels. Existing authorised site pencil assets are temporary review placeholders, not the requested cinematic furniture photography. No new imagery or supplier rights assumed. Retain approved existing menu and CGI rail. Static and browser acceptance updated for the new selector; tests and final authorised photography remain required before merging or deployment. No production changes. See issue #30.


### 5 December 2026 · Blend A cinematic audience section — approved release candidate

Founder approved Blend A and directed deployment, removing all decorative cyan pictograms and requiring varied, non-merged Cult furniture in office/commercial settings. Baseline main 7b43a7e8ce38ff476192bba94ec523d8c3a3bb84 / deployed Worker eed9ed41-ba13-4430-a495-ed0e6e69c070. Implemented full-bleed continuous photograph behind the existing section title, original intro, rounded directly selectable four-audience control, editorial copy and individual links, image crossfade and keyboard/swipe navigation. No duplicated images, numbering, sketches, disclaimer or decorative section icons. Images are original Cult website photographs, visually inspected, resized by supplier CDN and encoded locally to WebP without compositing or alteration of furniture geometry. User confirmed permission for Cult imagery; no claim of BAMBU-completed projects. Asset register: occupier-office.webp (Cult careers London office, office_image_4044b33d-1052-4fc9-bd00-b05301835c63.webp); landlord-lounge.webp (Cult careers showroom, showroom_2577f657-70cc-46ea-a356-806ef9fe88d1.webp); operator-cafe.webp (Cult Trade About, trade-about-us-mobile-banner.webp; green commercial café seating); agent-meeting.webp (Cult Trade contract chairs, TRADE-CHAIRS-SUB-MOBILE_LRG_15dc00b3-39be-44e8-9702-3c91916241bf.webp; neutral seating/table setting). The latter three are commercial/office-adjacent reference settings, not asserted to be actual offices. Keep existing logo, menu, CGI rail, all audiences, enquiry and private Access; no site-wide icon migration in this scoped release. Dedicated Chromium/WebKit acceptance with screenshots at 390/1440 and all five viewport widths before deployment. Existing case-study dimension failure separately outstanding. No production release until verified.


### 5 December 2026 · Havas / Cult photography — approved private preview A

Founder explicitly selected A over the sketch alternative and authorised live deployment in this chat. Source baseline 1f191fc69a4e2984f053c700fe90821d7b3f3ff8, production e7e63849-15b6-4b62-8d75-0f6df9aef8ed at 100%. Approved private reference Worker 75028056-d506-4463-872a-f9e7a265134b (/photos). Integrate only the audience section, preserving existing masthead, logo, menu, CGI slider, other homepage sections, enquiry and private Access. Reuse exact existing Havas meeting room 10.02 and glazed corridor assets for occupiers and landlords with subtle linked director's experience attribution; Cult commercial café for operators and Cult showroom lounge for agents. Preserve preview A composition, image exposure, mobile spacing, rounded selector and content overlay. No generated imagery, pictograms, duplicate photographs, sketch substitution or new assets. Dedicated Chromium/WebKit acceptance, including exact source mapping, before merging; previous case-study dimension failure remains unrelated. Preserve rollback baseline. No production deployment verified at candidate creation.


### 6 December 2026 · Full-screen audience refinement

Founder authorised revision of the live Havas/Cult section after reviewing physical iPhone capture. Baseline main ecd841e8d73c9d872eed6238f3fc0fa403fe496d, deployed Worker 7eaa1e33-c29b-4867-b13d-529098f8cffb. Keep same four photos, content, routes, logo, menu, CGI rail and private access. Mobile section minimum 100svh, grows naturally for longer text and smaller screens; lower heading, larger clear photographic interval, lower selector/content. Use exact existing style.css charcoal #1F1F21, limestone #F4F3EE, bronze #B89B68 and steel #243236 (not Architectural Bronze alternate palette); active pill bronze with charcoal text, inactive ivory on charcoal, bronze kicker, focus and link accents. Remove both Havas director-experience links and rephrase homepage/case-study introductory references; keep a single clear previous-role context in experience copy to avoid misrepresenting prior projects. No change to images or other brand accents outside scope. Tests now assert exact colour, mobile minimum height and spacing, no attribution labels across source HTML, and previous image/interaction assertions. Candidate only until dedicated tests and deployment verified.


### 6 December 2026 · Homepage scene continuity / stable audience alignment

Founder likes the deployed photographic section but reports a disjointed transition from the opening hero and different Agents text height. Baseline d73401c036d44dbafcdeb8e04fb380bbb31b0c4c, Worker 0b0a6236-7535-4386-8af2-ca814d2b14eb. Candidate joins the two photographs with a short complementary charcoal gradient and closer shared horizontal margins; no graphic, added navigation, imagery or changes to the opening slider or menu. All audience panels share an overlapping grid with the longest content reserving height; modern engines align heading, kicker, body and actions via subgrid. Inactive panels remain hidden, inert and noninteractive; no-JS fallback remains readable; fade-only content animation. Add regression checks for invariant section, selector and content row positions. Existing open menu PR #39 remains separate. Private development candidate only, no production change pending founder approval of this refinement.


### 6 December 2026 · Continuity clarification (Rev02)

Founder clarified the issue is two different visual identities, not merely the seam. Use opening hero as the reference: sentence-case Manrope heading, same font weight/tracking/scale and body hierarchy, same side gutters, asymmetric rounded-corner control rail, uppercase action labels and retained original bronze selection. Keep exact current section title, copy, Havas/Cult imagery and brand colour values. Shared audience geometry retained from Rev01 (all ten focused checks passed before this revision). No opening hero redesign, no new motifs or photography. Rev02 remains isolated for visual and browser review, not production-authorised.


### 6 December 2026 · Why BAMBU — Editorial manifesto

Founder requested five options; private review v676 (d2409614-9373-44f3-9f0d-a08cead580eb), and then authorised the recommended Option 1 for live release. Baseline main 0461a4cad309306d557805ce8777a6686828771a, production Worker 68ceb3f5-3543-4de5-aa3b-f33ca41539db at 100%. Implement exact preview 1 composition: warm limestone background, Manrope sentence-case “The right work, done properly.” lead, bronze short rule and three original proof statements arranged as an editorial ledger (two columns desktop, stacked mobile). No new imagery, icons, animation or content claims. Keep current homepage order, header, audience selector, design reveal, navigation, and private Access. Preserve old proof-strip class and heading anchor; scoped stylesheet only. Focused Chromium/WebKit acceptance now checks the new section content, background, responsive layout, width and overflow alongside existing audience regression checks. Production verification pending at candidate creation. Existing unrelated case-study image dimensions failure remains outstanding.


### 6 December 2026 · Why BAMBU drawing-board release

Founder approved option 10 Rev02 (review commit f2c9a22c253c9b9fd9ff026c8e6075d47e5ceedc) with a mobile-only limestone edge fade and explicitly requested live deployment. Baseline main 33e04a19cc7c3bc75f78c070ccbfa4c1456cbd36; active Worker 8a1b3516-7500-4c8a-8d03-4b9a246689a6. Integrate only selected option, not the five-option review branch. Preserve exact copy, typography, existing operators sketch, desktop artwork extending across right 67% (65% tablet) and full section height. Mobile preserves image crop/layout and uses subtle gradient overlay (strongest left, softer bottom, very light top, minimal right, no blur). Test original artwork dimensions, geometry, responsive layout, fade, existing audience behaviour and no overflow. Preserve access, menu, CGI, and all other homepage sections. Existing unrelated case-study dimension issue outstanding. Candidate pending verification.


### 6 December 2026 · Approved six-section cinematic homepage production integration

Founder explicitly approved all six designs including Rev06 Why BAMBU mobile-only refinement and authorised live deployment. Review checkpoint cd92684e97459b827e6fa9ad5a59cc12290c0438; production baseline 3fd82b475ac7be02893ffd18166d525da5d50e40, Worker 735e9c3f-22a5-4959-b09f-36ca629d26a5. Integrate selected sections only, not review branch. Retain production hero B range, sketch/CAD/CGI controller and actual study viewer; all three actions within rail. Four audience states, copy at top, controls at bottom, shared geometry and real original images; three-project cinematic selector (Havas/Saga/MSCI, Saga building reference labelled), remove previous-role wording from homepage only per founder; five process states, actual existing illustrative hero CGI, controls and progress. Why BAMBU desktop unchanged; mobile 30+ proof, larger faded artwork, no bronze rules. Footer uses existing shared site.js invitation, registration, cookie and menu address mechanisms with scoped homepage styling. Existing workbook, other pages, navigation, routes, private access unchanged. No invented project photos or petrol background. Actual review code scoped into production; release checks required, legacy case-study image dimension issue known. No deployment verified at candidate creation.


Integration check: static audit, opening (16 browser profiles) and paired menu passed. First audience acceptance detected legacy arrow replacement on the newly approved arrow links; scope the legacy transformation away from cinematic scene wrappers, retaining the exact preview arrow style. Re-run dedicated checks before release.

Reduced-motion integration: specific tab transition rules overrode the generic reduced-motion reset; explicitly disable them on the approved selectors. Re-run exact candidate browser acceptance.

Audience geometry regression on 320px: hidden panels were block rather than subgrid participants, causing text row shifts. Apply identical subgrid sizing to active and hidden panels and retain normal no-JS layout.

Integrated screenshot review: all ten dedicated Chromium/WebKit profiles passed at ea817eef. Real footer capture revealed a legacy high-specificity beige invitation rule and logo positioning inside the address wrapper; correct the cascade and mount the same logo in the invitation before the headline, with a non-wrapping ivory CTA and existing functional cookie/legal controls. Recheck actual screenshots and integrated regression before release.


### 7 December 2026 · Rev07 chapter navigation candidate
Founder requires actual browser PNGs, not AI mockups. Preserve Rev06 and opening; cyan border / bronze full arrows, separate hit areas inside audience action bars, paired right-hand arrows on Why/work/process, remove visible horizontal process controls, compact workbook + footer. No new header, copy, imagery or deployment. Existing photo resolution blocker retained (originals required). Isolated review branch from ff40472; candidate only, no visual or runtime acceptance claimed. New Playwright capture/check uses existing audience acceptance workflow. Related issue #50. Existing footer return-to-top retained as requested. Short/zoomed screens may grow naturally; exact physical iPhone alignment remains to be verified.


### 7 December 2026 · Rev08 final navigation and bronze rail
Founder approved production subject to usual checks. Replace inset audience arrows with consistent independent controls; mobile down only, desktop up/down, white arrow on charcoal and blue border including limestone. Keep original hero arrow and B icon; change only slider line to bronze. Add native-scroll settling on deliberate vertical wheel/swipe, preserving oversized content, form/dialog/slider input and reduced motion. Shared alignment correction now also handles first arrow; prior Rev07 browser failure was Chromium first transition off by 6–13px. No deployment or test pass claimed at candidate creation. Genuine higher-resolution photography still pending original assets. Physical iPhone touch/chrome verification remains necessary. Existing unrelated site-wide case image failure retained.


### 7 December 2026 · Genuine project photograph quality and release test correction
Visual comparison verified three matching existing project images with larger source dimensions: Havas 10.02 756×1000 → 900×1200; Havas glazed corridor 761×1000 → 880×1120; MSCI breakout 900×697 → 1194×925. Use these actual existing files in homepage and case studies; existing lower-resolution assets retained. No synthetic upscale or different project substituted. MSCI private office already 1800×1350; retain as secondary gallery shot. Havas 10.04 and Saga exact higher-resolution originals still unavailable; keep approved photos and require authorised master files. Case study image HTML dimensions corrected from verified source dimensions including EIT logo; earlier static-layout failure caused by missing dimensions. Rev08 first transition now observed within 1px in 390×744 Chromium/WebKit; workflow stopped on unsupported mouse.wheel in mobile WebKit. Preserve wheel checks on supported profiles and exercise mobile WebKit settling with simulated touch/native-scroll sequence; physical iPhone swipe still unverified. Release candidate not deployed; run checks against exact new commit.


### 7 December 2026 · Release acceptance follow-up
Exact candidate ba29667 passed chapter acceptance (eight Chromium/WebKit viewport profiles, including wheel settling and mobile WebKit simulated touch), all ten audience/project/process regression profiles, opening and paired-menu checks. General layout suite moved beyond the corrected case-study image dimensions and stopped on obsolete concept redirect assertion: source concept.html already redirects to workplace-design.html, not homepage reveal. Correct test to assert existing actual destination and main element. Docked-menu test sampled programmatic scroll during the approved startup reset (y=0); wait beyond the documented 360ms reset before sampling, matching existing reload check. No production behaviour modified in this test-only follow-up. Rerun all checks; do not claim deployment until live verification. Founder confirmed release approval and requested autonomous corrections within scope.


### 7 December 2026 · Rev09 founder physical iPhone feedback
Rev08 was deployed as 93ba09f / Worker 98bf16db-9289-4463-b605-fc870b013f82 at 100%. Founder reports swipe reversals/glitches on physical iPhone, despite simulated browser acceptance, and dislikes compressed footer. Restore exact Rev06 photographic footer styling; reduce only workbook whitespace and allow natural overflow if necessary. Remove custom directional touch/wheel repositioning, use native CSS proximity snap with explicit arrow alignment; disable snap for menu/dialog/zoom. Preserve all image upgrades, opening bronze rail/blue B and agreed responsive arrow visibility. Founder floated unboxed pulsing arrows for discussion; do not implement until approved. Candidate only; physical iPhone testing still outstanding, no production cutover until verified. Scope to homepage. Record remaining Cult image dimension issue separately.


### Rev09b — opening viewport regression
Founder screenshot after returning to top with iPhone toolbar collapsed shows next section entering the opening view. Existing opening CSS uses 100svh (small viewport), whereas later chapters use measured visual viewport. Override the opening minimum height with current measured viewport minus its actual document offset (header and any pre-hero flow), without changing content, typography, rail, or image; preserve natural growth for short/large-text views. Skip measurement during pinch zoom, remeasure on viewport/header changes. Add 390/430px browser viewport resize/return-to-top regressions for both Chromium and WebKit. Browser resize approximates browser chrome changes; physical Safari toolbar/swipe still needs confirmation. Retain Rev09 native proximity snapping and restored footer; do not deploy until checks and approval. No arrow styling change.


### Rev09 release verification
First run 47767330957 confirmed Chromium 390 section landings within 1px but stopped on the scroll-snap computed-style assertion. CSS serializes the default proximity value as `y` in some engines; accept either `y` or `y proximity` and log active modal/menu/root state if disabled. Do not relax the actual wheel and section geometry checks. Existing unrelated Cult remote image dimensions failure persists. Founder explicitly authorised live release once verified.


### Rev09c — desktop wheel and mobile native scrolling separated
Run 47768906852 completed all eight geometry profiles, both mobile browser resize/return checks, all arrow landings and Chromium wheel checks; only WebKit desktop native wheel failed to advance from Why BAMBU (next section remained 900px below). Keep native CSS proximity snapping on touch/mobile; restore the previously tested wheel-only settling approach for fine-pointer desktop, with no touch repositioning. Disable native snap on that desktop media query to avoid competing scroll mechanisms. Retest both directions and existing menus/sliders. No footer changes beyond Rev09 restoration. At 390×744 the restored footer + workbook can exceed viewport by roughly 100px; preserve the requested design and allow natural scrolling rather than clip content. Physical iPhone swipes remain unverified.


### Rev09d — reverse wheel boundary and workbook whitespace
Run 47769440766 passed mobile viewport resize/arrow/native destination checks and WebKit desktop wheel; Chromium desktop upward wheel overshot by one chapter. Resolve the initial chapter from the closest boundary for standard-height chapters because native wheel movement can precede event sampling; preserve ordinary scrolling within oversized content. Also tighten only the workbook panel margins and padding, not the restored photographic footer, to reduce overflow. Keep the exact previous artwork, footer layout and all copy. Repeat focused checks without weakening the wheel assertions. No physical iPhone test claimed.


### Rev09e — final chapter reachability
Run 47769975483 passed both-direction desktop wheel, mobile native/resize checks and all earlier chapter landings. Only 430×800 final chapter was shorter than the viewport (56.98px Chromium / 46px WebKit), so max scroll prevented exact top alignment. Set minimum footer height to the viewport remainder only, preserving restored footer content sizes and all approved spacing; naturally longer content is not compressed. Retest exact final chapter landing and all other checks. No physical iPhone test claimed.


### Rev10 final founder approval — 7 December 2026
Founder approved recommended original wordmark geometry, thicker INTERIORS (3.3), two-colour charcoal/red light and off-white/red dark, #AA4850, and requested live release. Start isolated implementation from Rev09; preserve current site until full acceptance. #58. New master vectors created in branch; not deployed. Existing physical iPhone navigation remains release gate; prior #54–57 reviews are capture-only.

Rev10 actual-source homepage and case study candidate: port reviewed CSS and gallery/lifecycle controls into explicit source files. Existing original imagery, source text and menus preserved. New icon and slider B. Remaining shared pages, palette migration, visual acceptance and physical iPhone navigation outstanding. No deployment.

Rev10 candidate source updated on 41 non-redirect public pages, shared palette and revised imagery/lifecycle controls. Actual-source focused browser capture/acceptance added (Chromium/WebKit), old intentional brand colour assertions updated; existing layout/gesture and menu tests remain gates. Site-wide remaining legacy tokens and full service motifs require visual review. Candidate not deployed. No physical iPhone confirmation.


Rev10b: prior actual-source focused tests passed eight profiles; static audit and opening acceptance passed. Broader chapter tests identified mobile work chapter ~100–135px too tall. Compact inherited gallery margins, heading and control spacing with viewport-aware photo height, retaining natural growth for short screens and 44px controls. Correct legacy cyan submenu hover and update active logo filename assertions, retaining historical review and all geometry checks. Candidate requires rerun; physical iPhone remains unverified. No deployment.


Rev10c: Rev10b focused actual-source test, static audit, menu and opening passed. General regression reached archived noindex brand-review.html, where original logo intentionally remains. Make that route-specific expectation explicit without loosening active-page assertion. Source-derived dimensions added to all ten existing gallery photographs; defer photo dialog insertion until a real image is set, so no empty image is present on load. Preserve native touch behaviour, accessibility and all existing checks. Full regression and physical iPhone confirmation remain outstanding; no production deployment.


Rev10d — Rev10b chapter suite completed. All section landings, reverse arrows, viewport resize and wheel samples passed; only initial work chapter height failed by 14–22px across 390×744 and 430×800 Chromium/WebKit. Reduce the viewport-aware gallery frame allowance by 28px, maintaining natural minimum height, image contain and 44px controls. General regression still needs retest following archived-brand assertion and gallery intrinsic dimension fixes. Rev10b static, opening, paired menu, docked menu and cross-engine responsive suites passed. Coda Workspace public homepage checked; physical swipe behaviour cannot be inferred from markup. No deployment; founder physical iPhone gate remains.

Rev10e diagnostic: corrected archive logo expectation allowed full browser audit to reach pre-existing furniture-ff-e remote Cult contract sofa image ratio mismatch. Add actual natural/currentSrc diagnostic and a read-only fetch of the already approved public asset variants in the existing acceptance workflow. No image substitution, local copies or new supplier data. Retain strict image ratio assertion and correct only against measured dimensions. No deployment.


Rev10f: actual public Cult asset measurement from CI run 47822394833: width=1600 and width=1200 variants both return 1008×800, width=800 variant returns 800×635. Replace erroneous 1600×1100 HTML dimensions and duplicate oversized srcset descriptors with truthful 1008×800 and 800w/1008w. Same approved external image and attribution; no new photography. Rev10e focused eight-profile tests passed. Full general and chapter regression require exact new candidate. No production deployment.


Rev10g: the chapter height suite advanced to the independent audience layout assertion, which detected varying heading/body baselines at 320px while changing audience tabs. Restore shared four-row subgrid sizing for all four panels (including hidden inert panels) instead of weakening the coordinate assertion; match panel padding on mobile and retain the intended desktop split, mobile cinematic composition, and no-JS fallback. Retest. No production deployment.

Rev10h: general audit progressed beyond corrected Cult sofa image to an independently verified partnership sketch ratio mismatch (declared 540×360, actual 380×337). Correct dimensions without changing asset, copy or co-brand design. Add read-only comprehensive page image probe to report all remaining dimensions at 360 and 1440, in parallel with strict existing acceptance rather than bypassing failures. No deployment.

Rev10i: broad browser audit now reaches homepage after both furniture image fixes. Legacy 55–153px editorial intro gutter is incompatible with approved cinematic opening (existing source clamp(18px,4vh,42px)); measured 29.59375px at 740px height exactly agrees with 4vh. Assert that existing source-derived responsive padding for homepage only, preserving no-overlap checks and all other page thresholds. No visual/source layout changes. Retest exact candidate; no deployment.

Rev10j: exact Rev10i passed static, dedicated eight-profile interactions, audience/chapter, opening, menu, docked navigation and cross-engine tests. Full general check exposed a pre-existing src-less closed design study modal and missing homepage intrinsic metadata. Initialize study viewer to the same existing CGI (lazy, 1536×1024); synchronize dimensions on switching to vector views. Add eight homepage image dimensions measured in actual browser probe, no replacement assets or layout change intended. Strict decode/dimension checks retained. Exact new candidate requires retest; production Rev09 preserved and physical iPhone gate outstanding.

Rev10k: general audit passed homepage image decode and dimensions and progressed through all 360px routes to workplace-design. Its source uses a nested .strategy-jump, not a shared wayfinding strip. Check the actual visible link, target, gutters and copy overlap rather than force a different layout. Also align the existing opening animation with the approved final wordmark (off-white, #AA4850 A dash and thicker INTERIORS), maintaining original vectors and animation. Retest exact candidate. No deployment yet.

Rev10l: Rev10k static and dedicated eight-profile interactions passed; broad regression cleared all 360px page checks and encountered an obsolete direct services submenu route for landlord-refurbishment. Verified current six-discipline menu in site.js and actual services capability card. Test all seven real service menu destinations and separately click the landlord/Cat A+ card through Services, retaining actual route verification. No navigation content or UI changes. Full exact-candidate regression and physical iPhone acceptance pending; do not deploy until release gates clear.

Rev10m: Rev10l passed seven of eight CI jobs; general browser runner failed before executing because a JavaScript replacement string expanded Python's regex end-anchor into the file suffix. Restore the verified Rev10k test source and reapply only the intended menu route assertion via callback, preserving all other tests. No production source changes. Rerun exact candidate. Physical iPhone remains unverified.

Rev10n: Rev10m fixed test syntax and passed all 360px route widths, images, and navigation, then reached legacy removed .relaunch-actions CTA assertion. Verify actual current hero contact, experience and chapter links and approved red CTA instead. Add Python compile check and diagnostic-only independent comparison of existing regression functions at 360/1440 against exact Rev09 baseline; collect every failure rather than stop at the first. This is not a substitute for acceptance, and no production merge or deployment. Cloudflare read-only verification confirms worker bambu still Rev09 version c49ba4f8-52bb-4517-8ef0-9ee60a32add9, deployment b65ce1ce-e04a-491d-bf13-966e1b99ae27, and branch preview automatic build fails because current Wrangler preview command requires a previews config block. No preview/hosting/security settings changed. Main branch triggers automatic wrangler deploy; do not merge until release gate is met.


### 7 December 2026 · Rev11 refinement candidate
Founder agreed to critical brand review and requested substantive implementation. Isolated takeover branch from Rev10 preview, not main. Retained approved wordmark, red, steel/slate and Manrope, existing photos, client routes, CGI reveal, stages and enquiry submission pause. Implemented shared 4px CTA geometry, red primary and transparent secondary homepage actions, calmer cards, focus treatment and reduced mobile process ornament; sharpened copy on homepage, services, About, case studies, contact and Cult partnership (34 targeted text/route edits). Fixed contact wayfinding destination from hidden form to existing private brief. Added home gallery modal next/previous controls, keyboard browsing, focus return, lazy gallery image loading and focused browser assertions. No new project claims, photos, payment or access changes. Exact copy, geometry and decorative reductions are candidate choices for founder visual review. Existing attribution retained; Cult master fidelity remains separate. Full inherited regression, new focused CI and physical iPhone acceptance remain outstanding; no production deployment. See docs/REV11-REFINEMENT.md and docs/HANDOVER.md.


### Rev11 mobile debrief — founder iPhone screenshot and external feedback
Founder reports CTA fit and ugly emoji arrows; agrees mobile involves too much clicking and workbook should follow contact in footer. Replaced homepage diagonal Unicode CTA glyphs with horizontal SVG line arrows, reduced secondary audience CTA to text link on mobile, ensured flexible full-width actions and reserved space for menu at heading. Removed repeated mobile chapter arrow boxes and native proximity snapping; retain desktop chapter controls and opening scroll cue. Relocated workbook to footer curated links, contact invitation first; final chapter now targets footer. Existing link destinations, project images, logo/palette, enquiry pause, legal and cookie controls retained. Updated browser acceptance for free mobile scroll, CTA fit, footer workbook and new section target; physical iPhone review and full CI outstanding. Automatic branch preview only, no main merge or security change. Further mobile simplification (audience/process/gallery interaction) remains to review; no untested release claim.
