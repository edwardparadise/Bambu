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


# Original blue Rev09 — full-screen card selection review

8 December 2026. Founder approved the full-screen card browsing method, then requested that it be applied to the original website. Start from the exact restored original source df3857fd9eaeb9ae8508c0f8fbf39d021f352582 (deployed original source c3da6abf3dbef642cdfa9553bc38f51589ff85b6). Preserve all original sections, order, copy, imagery, logo, menu, styles, audience/project/process tabs, links, comparison/study and shared runtime. No changes to other routes or production/access. New branch review/original-blue-stack-20261208.

The previous stack prototype at 55bc13a21089267530306bf6a08a12228f8fe256 passed ordinary interaction checks but failed true overlap geometry: the outgoing card moved away rather than staying beneath the next one. Correct with direct sticky siblings in the existing main containing block, progressive layer order, and native snapping. Do not wrap scenes and break original direct-child selectors. Disable old desktop wheel settling and injected oversized chapter arrows by replacing only the homepage controller; retain the original opening arrow and tab navigation. Extend original swipe selection to the entire scene, no duplicate swipe. Tall content and reduced motion remain naturally scrollable. Remove only arrow-reserved mobile spacing. Keep original footer/workbook. No new button family or palette is introduced. Browser acceptance and physical iPhone review pending. No production deployment without DEPLOY.


## Rev3 — proper cards, permanent navigation and contact card
8 December 2026. Founder requested a more realistic card interaction, correction of unintended overlap, a Contact card in place of the traditional footer, and a way to navigate the rest of the site. Exact rollback 06a0f8fadd941101773dfb5ffb088e8524a9935c; prior CI 48055767038 failed mobile: audience brief link intercepted the audience tab, and WebKit opening boundaries failed. Desktop overlap passed. Replace sticky-geometry calculations with native document scroll and measured non-transformed anchors. Six cards use real outgoing layer and rising incoming layer; subtle edge/shadow during transition, hide fully covered cards and disable their focus/pointer interactions. Native snap with proximity fallback for taller content, ordinary flow for reduced motion/zoom. Keep original site menu fixed in masthead and add small accessible card picker plus previous/next chevrons in separate 44px control row. Audience selectors/actions placed in separate flow rows. Preserve original source and styles for all inner pages, original project/audience routes and CGI study. Contact card uses existing invitation, approved lounge photo, original email and office addresses; preserve legal/cookie links and workbook in expandable resources. Shared runtime untouched, no production or access change. Test actual overlap, selector geometry, direct card navigation, menu, contact details, modal, gestures and case navigation at 320/390/1440. Physical iPhone test and design approval remain outstanding.


## Rev4 — mobile-only deck and guided button review, 8 December 2026
Founder reported delayed opening splash, first-swipe lag/white flashes, clunky motion and disliked numbered header bar, changed header colour and side bronze line. Asked to preserve original desktop with conventional scrolling/hover, explore site-wide horizontal navigation and review buttons card by card. Base a9f08b5c6f7410813c7fd90df9cbcf95c2ee224d; CI 48070055575 failed overlap/scroll destination checks at mobile widths and desktop. Replace scroll-driven translations with native sticky siblings, dark prepaint backing, eager first-photo decoding, viewport/header measurements on resize only, proximity snap and a normal reduced-motion/zoom fallback. Mobile-only (narrow screens or touch tablets); desktop source layout/footers/hover intact with no deck or forced chapter snapping. Remove deferred full-screen intro from homepage; keep original logo, manual CGI and desktop reveal demo, no automatic mobile demo. Remove extra numbered navigation, decorative header construction line, and contact side rule; sticky original charcoal masthead; plain homepage shortcuts inside existing menu. Keep Contact card on mobile only. Retain prior original sources and unchanged inner pages. Default mobile previews restrained Concept-to-reality primary and Material-detail secondary on opening only. Explicit ?card=welcome|audience|why|experience|process|contact&button=curve|material|open|dimension|grid|junction|continuous|marker applies original reference-derived candidate styles to the chosen scene, including desktop only if explicit. Why experience link added only for its button review. No site-wide rollout until founder selection. Site-wide horizontal exploration proposed as an explicit navigator of actual route groups rather than global swipe interception. No production or access changes. Physical iPhone and subjective smoothness remain unverified. Check new viewport and interactions on both engines and preserve earlier exact revision.


## Rev5 — founder's app-like navigation specification and first implementation
8 December 2026. Previous exact build aee40b17dbe59fad723d483a2d5b27f6ee256d93; CI 48073661489 confirmed both engines passed mobile overlap/selector/contact/CGI checks before a too-specific test for href='/services'. Actual existing mobile group includes relative href='services' ("Explore all services"). Chromium desktop and all three welcome review variants passed; WebKit desktop wheel assertion failed. Preserve original desktop layout and navigation, use real mouse position and test native wheel movement. New incoming mobile card edge is subtly rounded with a restrained blue outline and 90–100% opacity as it covers the previous card; the same progress is used in reverse, with native sticky geometry and no per-frame repositioning. Reduced motion stays fully opaque. Add explicit remembered classic/cards mobile preference, initial choice before paint; append-only shared menu enhancement provides mode toggle and a contextual previous-document link. Normal same-origin same-tab links, browser history and per-entry card state (scene, panel choices, slider, scroll offset) support returning without losing position. No forced route swipe, no interception of system edge/back gestures. Home is the only converted page currently; original inner pages and desktop layouts retained. User requested sitewide rollout after homepage review: keep one shared header/page selector; left/right only related choices, vertical movement available from every choice; one meaningful roadmap stage per card, no duplicate or filler chapters, bespoke relevant final action card per route, preserve actual URLs and content, normal desktop. Pilot How we work before whole-site rollout, after approval of homepage interaction/button direction. No production/access changes. Physical iPhone and subjective smoothness not yet verified. Test both engines, mode preference, true return navigation, original services route and button alternatives.


# BAMBU editorial site-wide review — 8 December 2026
Base 36bc6cb72e9e67de5f639a58f64e3956ae7dc3b6; new isolated branch review/editorial-sitewide-20261208. Founder approved the mobile card direction and asked for a site-wide adaptation of actual infographic/storytelling content plus a more luxurious editorial palette. All 38 active sitemap routes were inspected at source level (homepage + 37 inner routes). Retain original copy, evidence, photos, wordmark, contact/office information, navigation, classic view, actual URLs and previous branches. No new claims, external imagery, production release or access changes.
## Visual language
Keep original blue logo/signature; warm limestone and natural stone on editorial/technical surfaces, slate for primary actions, fine bronze rules and muted highlights. Paper-coloured menu and dropdowns instead of electric blue outlines/dark technology styling. Preserve original desktop structure/hover; quieter inline links rather than large action blocks. Additive stylesheet at end of style.css; source pages unchanged.
## Mobile adaptation map
- Services: four existing service tiles individually, not duplicated; keep specialist links and existing audit/closing section.
- Approach and Occupiers: actual five-stage roadmap stations vertically; existing phase labels direct to real stages. Preserve detailed disclosures.
- Workplace design and service process routes: each existing strategy-stage; no hidden tab state on mobile; original desktop/classic tabs.
- Operators and Landlords: existing roadmap list items. Existing editorial journey steps when present, including delivery network/material specification.
- Guides (feasibility, licence, fit-out, relocation, budgeting, programme, flexible workspace): actual guide-step articles; keep FAQs and reference content intact.
- Company, team, agents, furniture partnership and journal landing: meaningful existing sections; no extra filler cards. Case studies: native horizontal project/photo rails preserved inside a vertical chapter.
- Contact, space brief, lease decision, landlord/fit-out readiness, project glossary and full Journal articles: theme only; preserve interactive tools/forms and long-form reading. Home keeps Rev5 native deck. No automatic global left/right route gesture.
## Interaction and compatibility
Mobile view preference retained; explicit classic view is available. Direct source-backed cards, native scroll/proximity snap, independent anchors, sticky layering, rounded edge/fine bronze outline. Tall content remains readable. Existing menu gains per-page selector; save existing card and gallery scroll offsets in history when following links. Original control scripts are guarded only in mobile card mode; aftercare checklist remains active. Existing last contact CTA used where present; otherwise context-specific original footer invitation becomes closing card; footer company/legal preserved in a disclosure.
## Scope and acceptance
Shared site.js additive adapter, style.css additive editorial rules, targeted guards in strategy-design.js, process-horizontal.js, feature-process.js, bambu-refined-sliders.js, feature-delivery.js, bambu-rhythm.js. All source page HTML unchanged. Native viewport test matrix includes all sitemap routes at 390/1440 and services overlap at 320/390/768, classic view, content count, existing galleries, menu and page errors. Fold/unfold continuity and physical devices still require verification; current mode selected at initial viewport, resizing out of touch range reloads at a content anchor. Desktop WebKit wheel issue from Rev5 remains outstanding until separately resolved. Private preview only; final visual and production approval outstanding.


## 8 December 2026 — Return to natural editorial presentation
Founder rejected sitewide decks and titled next-card previews. See [Natural editorial direction](NATURAL-EDITORIAL-20261208.md). Exact rollback: a8c7a55f72548de7994e93ecaae6c85fe97b4872. Original Rev09 main remains unchanged. New review candidate requires acceptance; no production approval.


## 8 December 2026 — Editorial 03
Retain paper-led site; practical process, consistent footer, Team/Cult discovery, original gallery assets and sketch-led openings. See [Natural editorial direction](NATURAL-EDITORIAL-20261208.md). Rollback `586dee17c388ac0803aebe70168c526be9d9bdda`; latest candidate on editorial review branch only. Await confirmed project facts and visual/device acceptance. No production approval.


## 9 December 2026 (Bangkok) — Editorial 04 screenshot corrections
Implement founder's screenshot review. Dedicated audience page, explicit Team/Cult links, original photographic footer, footer-aware sticky masthead, full-frame galleries and SAGA naming, image-led Services, One team first on Approach and blended workshop introduction, Why BAMBU paper composition across sketch openings. See [Natural editorial direction](NATURAL-EDITORIAL-20261208.md). Exact pre-change rollback `a525e8f230c5661150a14909457941ed16137d91`. Review branch only; pending new browser acceptance and visual review. No live deployment or access changes.


## 9 December 2026 — Editorial 05
Founder asked for isolated cinematic hero trial, coloured word and arrival logo, concise About and principles, image-led services red/yellow/green/blue, five phases first, removal of repetitive links and separate delivery-network archive. Hero comparison preserved via query switch; all other changes separate. Baseline `f5a43a735c71d95b428c836c0b8e5016d0e70de1`; isolated hero `67b47c9cd17e9e96cc1c25f8d562594c363e3aa8`. Original Cult source recovered as text, actual embedded media retrieval blocked; exact page restoration not complete. See natural editorial register. No live deployment or access changes.


## 9 December 2026 — cinematic logo flight restoration

Isolated source candidate on `fix/editorial-logo-flight-20261209` from `b2065ae602befddf8b59db123e32d67014d13b77`. See [logo flight restoration](CINEMATIC-LOGO-FLIGHT-20261209.md). Browser/device acceptance and preview integration pending; production untouched.


## 9 December 2026 — Palette and Team source candidate

Five private review palettes, menu hover/focus and compact Team opening in `review/palette-team-implementation-20261209`, based on original cinematic logo-flight candidate `07f5479658a6e6236da5b707a5090af704668712`. See [implementation and QA](PALETTE-TEAM-IMPLEMENTATION-20261209.md). Original How we work raster sketch remains unchanged pending retouch. Browser and hosted preview checks pending; no deployment.


## Signature Blue comparison — 9 December 2026
Founder requested five closer, more memorable blue alternatives around #29AAE1. Logo-only comparison intentionally keeps original site colours, bronze, charcoal, content and photographs constant. Selector: 01 — Blue Current #13A9DE; 02 — Signature Blue #29AAE1; 03 — Studio Blue #2DA4DA; 04 — Cobalt Sky #309BD4; 05 — Atelier Blue #439FD4. Existing five full palettes and original control retained. New choices use matching header/footer SVGs, favicon and opening SVG stroke; no geometry changes. Entry query ?hero=cinematic&palette=signature2&intro=1. JavaScript syntax parsed; device and rendered checks outstanding. No production deployment or access changes. Previous workshop sketch retouch remains outstanding.


## 9 December 2026 — selector regression and founder screenshot amendments
Fixed previous runtime regression: signatureShades and isSignature definitions had been accidentally inserted in navigation closure before themes was defined, preventing the shared script from running. Moved definitions into palette closure; original #00B9EB is first in selector. Default review host enables controls, with explicit exit. Existing five full schemes and five signature logo shades retained. Added five four-discipline treatments with no solid bright blue and live side-by-side strip samples plus footer toggle. Current default: restrained edge cards, multicolour footer strip sitewide for review. Restored original Team opening sketch in larger compact composition; site-walk art added to audience introduction; both existing raster assets contrast/saturation enhanced but not selectively recoloured. Occupiers use existing Havas meeting room (also appears in project gallery); Agents use approved MSCI workplace lounge (flooring project attribution; stripey chair already used for Landlords and shared footer). Existing unbranded site-coordination image used for About and Approach, construction card arrow straight. About headings and personal copy revised; inaccurate workshop reception image removed pending genuine workshop asset. Workbook left rule removed via shared CSS. Previous live layout and image assets preserved for rollback at f0a2a715890e9235d93367d3c8b0dcbe9c0acb4a.

Outstanding: precise sketch edits (How we work requested pendant/table plan differs from current workshop-study raster which has no pendant; locate original intended image and edit with user-authorised image workflow; selectively colour team/site-walk illustrations). Original Cult source HTML recovered from Library, 39,545,134 bytes; raw materialisation denied, embedded images cannot be recovered exactly. SharePoint Marketing and Brand/Website and SEO contained only hosting guide; OneDrive folder browsing rejected. No like-for-like replacement yet. Uploaded joinery photograph depicts completed installation rather than workshop; no fabricated workshop claim. Find authorised workshop image; do not reuse social content without permission. Existing audience choices provisional visual approval. Physical device and browser runtime acceptance outstanding. No production deployment or access changes.


## 2026-12-09 — Signature Blue approval and Cult source recovery
See [SIGNATURE-CULT-20261209.md](SIGNATURE-CULT-20261209.md). Preview only; source checks passed, browser/mobile QA pending.


## 9 December 2026 — Founder completion audit
Isolated branch `review/founder-completion-audit-20261209` from `ac08100f5941777e7fab458f5ef0ccbcb5a0be91`: compact directors-first Team page, original Cult portraits/descriptions, 20-word continuous homepage rotation and stable bronze menu hover. Source checks passed; artwork target mismatch and browser/preview acceptance remain open. See [completion audit and handover](FOUNDER-COMPLETION-AUDIT-20261209.md). No production deployment or access changes. Reconcile with active website review work before merging.


## 9 December 2026 — How we work artwork source retouch
Matching original recovered at `assets/process/bambu/materials-selection.webp`. Reversible original-preserving composite `materials-selection-retouched.svg` implements sage chairs, bronze pendant and tabletop plan removal; Approach opening uses it. Source checks passed, rendered QA and preview integration outstanding; original artwork and other routes preserved. Commits `769eab27b1bc03e9d9b563bb69aa8467d6c9b0e6`, `2d24f7d1aaa9ae3e549662d8dd85bf3fca01a13d`. See founder completion audit. No deployment or access changes.


## 9 December 2026 — interactive founder review studio and faceless Ed sketch

**Scope:** latest founder request extends the preview-and-select workflow to wording, imagery, graphics and layout, with personal content edits and requests for further alternatives. Separate branch `review/founder-completion-audit-20261209`, starting from verified head `d86e257a51bd8b6020f8774ce96863b90f2d5ab7`; no conflicting newer branch implementation found.

**Implemented:** preview-only Studio loaded by `site.js` with `?review=1` on existing permitted preview hosts/local development only; isolated UI, item picker/search, safe text parts, existing/local image choices, image fit and descriptions, graphic and section treatments, footer options, named alternatives, saved requests, original comparison/undo, chosen states, local persistence and versioned JSON export/import. Dedicated homepage word-list editor avoids animation overwrites while preserving production defaults. Local persistence is not cross-device synchronisation; requests are copied/exported to the development conversation, not sent automatically. No publishing endpoint, credentials or paid service introduced.

**Artwork:** built-in image edit of the liked coloured meeting scene using the labelled `ed-paradise.webp` portrait. Left figure's hair/head/beard outline now follows the reference; all faces remain blank. New `materials-workshop-ed-faceless.webp` (1448 × 1086, 341,482 bytes) is the Approach preview default. Previous coloured option (415,726 bytes), original raster and historical SVG retouch retained. Full prompt/provenance in `docs/ARTWORK-MATERIALS-20261209.md`.

**Verification:** 19 focused DOM integration checks pass, including imports/size/prototype/URL validation, persistence, safe text, shared elements, form labels, image portability/source restoration, footer state and actual homepage ticker behaviour. Syntax and asset existence checks pass. Journal/static release audit failures are identical on clean baseline and working tree, with evidence recorded in `docs/TESTING.md`. A read-only code audit found no remaining injection/permission blocker. Actual founder preview URL independently verified by Cloudflare API and browser; unauthenticated access reaches the existing email-code Access sign-in page. No access policy change or credential submission. Authenticated rendered/device acceptance is still pending.

**Continuity:** added `AGENTS.md`, architecture, decisions, handover, roadmap, testing, artwork provenance and preview-studio usage records. Next: persist exact tested source, build only the existing protected founder preview, record build/version evidence, then complete authenticated visual interaction review. Production remains subject to founder approval and unresolved release gates.

### Verified protected preview deployment

Application commit `2cae0086c5264f6a657e6e570045d67f25d62e78` was created from exact tested tree `2a87a41e9edc54c5ab3c842353ff560f62e4eb3e`, then the founder branch was fast-forwarded with an expected-head lease. Existing Cloudflare preview build `60edadcd-24ff-48ee-a489-42e4fe8d1ff8` succeeded for that exact commit using `npx wrangler preview`. Deployment `aacd4b86-32ac-4e89-ade2-bbe9ec7444ac`, tag `2cae008`, was verified through the API at 12:11:23 Bangkok on 9 December; build completed 12:11:26. Canonical protected preview is `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev`; start at `/approach?review=1`. No production or Access change. Authenticated rendered acceptance remains pending at the existing email-code sign-in; no visual/device result claimed. Handover now records the exact deployed checkpoint and next action.

### Authenticated desktop review completed

The founder subsequently completed the existing secure email-code sign-in. The actual deployed Approach page and homepage were inspected in the cloud browser, including screenshots. Studio selection, split-heading edits, original comparison, undo, image choice controls, saved requests and chosen states worked. The new faceless Ed-inspired artwork decoded at its original 1448 × 1086 dimensions; all three face areas remain blank. Real page navigation retained review mode, and the homepage sequence editor displayed the twenty original words. All temporary QA edits, choices and requests were undone; the final Approach review reports zero saved items, chosen items and requests, with Studio open for the founder.

This supersedes the preceding sign-in/desktop blocker only. Mobile/touch, physical-phone, cross-engine, browser file-transfer and wider founder-completion acceptance remain open, as do the pre-existing release gates. `HANDOVER.md`, `TESTING.md`, `ROADMAP.md` and the review guide now record this exact state. Application deployment is unchanged at `2cae008`; this milestone updates documentation only. No production deployment, access change or message to another person.

## 9 December 2026 — first submitted Studio review

Received the founder's twenty-entry copied review against source `5891b59ade1f5f1926189c5c3987160b2ade4064`. Saved the complete brief and mapping in `docs/reviews/2026-12-09-founder-review-01.md`. Seventeen entries contain actionable edits/requests; two all-original section entries and the unchanged Occupiers heading need no source design change.

Applied Occupiers/Landlords/Agents copy, Workspace Operators capitalisation and eight audience brief/detail link labels. Homepage images now use materials for Occupiers, furniture for Operators and the exact active footer lounge photograph for Agents; the latter explicit request supersedes the interim cata image in the brief. Expanded the Havas account with the supplied scope and working-hours details, correcting spelling/punctuation and dividing it into three readable paragraphs. Preserved all hrefs and existing experience attribution.

The new `materials-workshop-ed-nose-outline.webp` adds a delicate nose contour to each of the three otherwise blank faces, as the founder now requests. Original fully faceless and earlier images remain. The new asset is 1448 × 1086 / 314,398 bytes; image-generation provenance is in `docs/ARTWORK-MATERIALS-20261209.md`. Studio catalogue includes the latest illustration and the footer photo, and cache versions on the two changed pages/loader were refreshed.

Nineteen existing Studio checks passed, along with JavaScript syntax, whitespace, fourteen catalogue asset paths and unchanged homepage link destinations. A separate read-only audit confirmed old browser drafts remain exportable without overriding changed source fingerprints; no clearing or migration was introduced. Source layout permits the longer Havas copy without fixed-height clipping. Next: commit exact checked source, build only the existing protected preview and verify its rendered result. Production, access and paid-service configuration unchanged.

### Review 01 deployed and verified

Application commit `54e8c00eb92a3a8c6d61017a683c496817a54bb3` matches checked tree `3197f641d699dcdd7adbebdb8829083ace71b98f` and new image blob `59695644b5f0de660998c0375f531e5faf6eba99`. Expected-head branch update succeeded. Existing preview build `bc86529f-80d2-495a-9a89-c8bd1dbfe749` completed successfully from that exact source. Deployment `4c9b4682-fefa-49aa-9f5a-eea43d8b6c36`, tag `54e8c00`, was verified at 13:43:02 Bangkok on 9 December; build completed at 13:43:04.

Actual authenticated desktop screenshots confirmed the revised Approach illustration, all three replacement audience images, requested copy/capitalisation and readable complete Havas text. All changed images decoded successfully; Havas panel/content heights matched at 557 px with visible overflow. Internal navigation retained Studio mode. No saved review was cleared and no QA draft was introduced. Updated handover, testing, roadmap and preserved submitted review reflect this checkpoint. Mobile/touch, cross-engine, physical-phone, real file-transfer, broader founder completion and existing release gates remain open. No production or security/access changes.

## 9 December 2026 — expanded Studio review 02

Received a cumulative 32-entry review against source `9cbf49decd17760dceb40180b9e019769491c779`, deployed application `54e8c00`. The twenty prior entries are already incorporated; the twelve additions are preserved in `docs/reviews/2026-12-09-founder-review-02.md`. Eleven require changes and the Feasibility phrase is already correct. No original assets or saved review data were cleared.

Updated the homepage start-up introduction, SAGA and MSCI scope/delivery accounts (three readable paragraphs each), Havas and MSCI location labels, and four process text fields. Removed the explicitly empty SAGA photo paragraph while keeping truthful image descriptions and detailed experience-page context. Historical 6 December approval corroborates the homepage-only previous-role wording decision; no claim of BAMBU-originated contracts or new project-image provenance is established.

Enlarged the existing homepage workshop illustration using a 40/60 desktop grid and right-centred cover crop, retaining the 3:2 frame and original raster. Removed the stacked image's 280 px cap; this alone does not enlarge narrow-phone layouts that were already under the cap. Refreshed the homepage stylesheet query. All 41 links, 34 image references/descriptions/dimensions, ten thumbnail labels, Review 01 audience markup and Havas prose remain intact; unique IDs and tab relationships pass. Whitespace checks pass. No interactive code changed or new test files added. Next: commit the checked source, deploy only the existing protected preview, then inspect the actual crop and longer project panels. Production and access settings remain unchanged.

### Review 02 deployed and verified

Application commit `1370618266903159727a2b144443ef6aebe21a77` matches checked tree `2c04bb6a9379abc268008e0132b4f4e5a914cfb5`; expected-head branch update succeeded. Existing preview build `28f9c24b-8a7a-481f-b411-13bff30b2ec3` succeeded for that exact commit. Deployment `66c3e3d8-1dd7-422c-883f-febbe4916218`, tag `1370618`, was created at 14:27:01 Bangkok on 9 December 2026; build completed at 14:27:04. No production, access or paid-service changes.

Authenticated desktop screenshots confirmed the new project introduction, complete three-paragraph SAGA/MSCI accounts, their preserved images, supplied locations, enlarged workshop illustration and revised process/aftercare wording. Project panel/content heights match at approximately 557 px with visible overflow, and page width matches the 1348 px viewport. Process frame increased from 566.19 × 377.45 px to 679.42 × 452.94 px (20% wider and taller); all three figures and material samples remain visible. The original image decoded at 1672 × 941. Studio opens, lists the new content and retains Export review. No QA choices were saved or existing drafts cleared. The current handover now records the exact deployed checkpoint; mobile, cross-engine, physical-device, file-transfer and wider release gates remain open.


## 9 December 2026 — submitted review 03

- Continue from clean verified branch `review/founder-completion-audit-20261209`, checkpoint `15ac8951691b3d19d4349d048bd00b01632cb7e2`; deployed Review 02 application `1370618266903159727a2b144443ef6aebe21a77`.
- Preserve all 77 submitted entries in `docs/reviews/2026-12-09-founder-review-03-submitted.txt`; implement the 45-entry delta according to its companion mapping. Parallel source ownership was split between Team, Approach/Journal, project/Cult, and root integration, with no concurrent edits to the same feature.
- Apply the latest explicit service withdrawal across active pages; retain ordinary handover/completion. Add exact old-route redirects. Source history and assets remain recoverable.
- Integrate About, Team, Services, project accounts, audience imagery, compact Approach sections, shared Cult shell/Studio and Journal wording. Add official Cult showroom photo with source/dimensions/hash recorded.
- Studio’s 19 integration tests pass. Journal template/source reconciliation resolves the prior generation mismatch. Protected-preview deployment and rendered acceptance will be appended after exact-tree verification. No production, security, access or paid-service changes.

### Review 03 deployed and verified

The exact 77-entry submission and implemented 45-entry delta are saved on the founder review branch. First application `86c5a58b55334045e7f537d4962e7b2db3ebef2a` (tree `a49ca71c31648d446257926205db35ee82d1c074`) deployed successfully through build `febf6c73-c78b-4e55-878b-f203f948a627`, deployment `66a11107-e70a-4a5c-b1ec-4695a6860f39`. Actual desktop inspection identified one inherited homepage emphasis rule; the final narrow correction is application `531e58ea3521961d19502f6cde4c94594f85fe20`, tree `1c36b9d72cde61dd52aa92999e669c81675ca2eb`.

Final build `36cf8624-8341-48af-b290-518c90674639` succeeded for that exact source. Deployment `0909d7b0-90a8-401c-be2b-b3d0018f6e67`, tag `531e58e`, was created at 16:11:33 Bangkok on 9 December 2026; build finished at 16:11:36. Live computed styles confirm the new homepage query and compact inline emphasis. Expected-head branch updates preserved the review history. This final verification record is a documentation-only follow-up, not another application deployment.

Focused desktop checks pass for Team controls, About/Approach layouts, image loading/crops, project descriptions/locations, audience choices, Journal copy and all three retired-service route destinations. Cult's shared shell and Studio, filters, shortlist, setting prefill and local-only preview worked. No outgoing enquiry, QA Studio choice or storage reset occurred. Source checks cover 43 changed HTML pages; 19 Studio tests pass. Static-audit errors fell from 54 to 51, with zero introduced errors; Journal generation and both missing Cult shell resources are resolved. Full details are in `TESTING.md` and the Review 03 mapping.

Next: continue founder review from the same canonical protected host. Device/touch, cross-engine, actual browser file transfer, 51 baseline release issues and the oversized Cult asset remain tracked. Production, security, Access and paid-service configuration are unchanged.

## 9 December 2026 — submitted review 04

Continued from clean verified checkpoint `187db745c89ff1f621fbeb334fff14cc8283dd31`, deployed application `531e58e`. The new upload contains 81 entries; the first 77 exactly repeat Review 03. Preserve the complete bytes and apply only four additions: Directors' experience introduction on Case Studies, matching About opening typography, exact black DESIGN & CONSTRUCTION kicker and the supplied Nico account with light grammar corrections. Source ownership was split between Case Studies and About/integration without overlapping edits.

Actual pre-change browser comparison identified About's smaller scale and constrained width, not a different font. Match Services' existing type settings and widen only the About desktop title area. Source comparison preserves 61 links and 67 images across both pages; IDs/ARIA and stylesheet parsing pass. No JavaScript or Studio storage changes. Next: save the exact checked source, build the existing protected preview and verify the result. No production, Access, expenditure or external communication is authorised.

### Review 04 deployed and verified

Application `68964ec7f7c8db6a41007acd461983c4d68429c2` matches checked tree `aff91dede33e6f74ec307a5745383943f5771e24`. Expected-head update and local exact-tree synchronisation succeeded. Existing protected-preview build `5de4d539-07d2-4029-9ed5-41ba00c1a6e4` completed successfully. Deployment `0a98a510-fe9a-477b-869c-5842fee76b51`, tag `68964ec`, was created at 16:31:27 Bangkok on 9 December 2026; build finished at 16:31:29.

Actual desktop checks confirm the About headline is now 80.88 px in a 791.83 px area, with two readable lines, preserved colour/sketch and no horizontal overflow. The requested kicker is exact black; Nico's full revised account and the Directors' organisation-logo introduction display correctly. The About stylesheet query is `review04`. No QA Studio decisions or storage changes were made. Handover, testing, roadmap and review records contain this verification; the follow-up record commit is documentation only. Continue founder review from the same host. Production/Access and existing wider release limits remain unchanged.

## 9 December 2026 — authorised production release preparation

The founder explicitly requests that the reviewed website be made live and a new Preview Studio round be prepared for final tweaks. Current approval covers this checked release; later Studio choices remain drafts and Access/security settings stay unchanged. `Pasted text(7).txt` exactly duplicates the 81-entry Review 04 submission, SHA-256 `27f88d4c285452037f6f930fbbb6cbdfdf854579b4e215ce28695543ebd4eb26`; no review choices are reapplied. Source starts from `00ef34caeb34a52a560dd551be8593e85a14701e`, with served preview application `68964ec7f7c8db6a41007acd461983c4d68429c2`.

Preserved production rollback: source main `c3da6abf3dbef642cdfa9553bc38f51589ff85b6`; deployment `b65ce1ce-e04a-491d-bf13-966e1b99ae27`; Worker version `c49ba4f8-52bb-4517-8ef0-9ee60a32add9`. See `RELEASE-20261209.md` for the exact release plan and evidence to record after completion. Candidate commit, CI outcome and deployment are pending at this checkpoint.

Prepared stable final-review round `final-20261209`: zero initial new choices, untouched old storage, read-only previous brief and complete raw export. New changes persist across reloads/updates and export under a distinct final-review filename. The 22 Studio tests pass, including an 81-item archive with unmatched entries, no replay/rewrite, malformed archive recovery and legacy v1 imports. Production remains unable to activate Studio even with its query parameter.

The A exterior and upside-down U are mathematically identical under 180-degree rotation and translation; no logo change is made. The Cult lamp is delivered as a native 960-square lossless WebP (966,976 bytes instead of the 16,947,037-byte decoded source), preserving source chunks. Intrinsic dimensions on 54 tags are corrected; all 166 source image ratios checked pass. Journal generation passes; the static audit now checks 46 HTML pages and 74 CSS files with zero errors. Current site-quality and independent audience-hybrid browser gates are aligned to the approved design, with exact-candidate CI still pending.

Next: persist/check the exact release candidate, build the protected final-review preview, deploy the authorised production version through the existing workflow and verify served files. Nico/team photography remains a follow-up; physical-device/touch and actual file-transfer evidence remain distinct from DOM/viewport checks.

## 9 December 2026 — Candidate 1 saved, preview updated, CI corrections identified

Saved candidate `a3d4e809b47ae17936b6a2b4b4ceb04f10f9381d` in PR #61, exact tree `bb019f92baa21e8aa76174104e3fb0cd904c31b3`. PR merge-reference commit `b0dec323135d68e06d0198fdcf898e365d50376e` was verified to have the same tree; this does not establish a production merge or deployment.

The existing protected-preview automation deployed Candidate 1 through build `ccb39a4d-ca2b-4872-ab06-2dffc1fa2ef6`, finished at 17:04:03.365 Bangkok. Deployment `1196ecfe-ef45-40d2-ba9a-8e8e23733338`, tag `a3d4e80`, was created at 17:04:00.545499 Bangkok. Actual browser inspection confirms Final Review, zero new choices, Previous review visible and a successful export download. Optional browser import met an upload-permission denial and was not retried; browser import acceptance remains open.

Quality run `48277084611` passes the static job and all nine cross-engine profiles. Current-site Chromium is 131/134 and WebKit 132/134; all interaction/layout checks pass. The failures concern two approved external images intentionally blocked by the test policy in both engines and Chromium's concurrent decode burst for two large product JPEGs. Independent audience run `48277083870` has four failures at 390/430 px in Chromium/WebKit because the legacy Footer review panel obstructs Back to top; remaining widths and no-JavaScript checks pass.

Focused corrections are being prepared: require explicit review mode for the Footer review panel, check every image sequentially and permit only the existing approved external image GET requests. Save the next exact candidate and rerun both CI workflows before claiming acceptance or releasing production. Main production remains `c3da6abf3dbef642cdfa9553bc38f51589ff85b6`; existing deployment/version and Access are unchanged. Nico/team photos remain a follow-up.

The actual browser loads both approved external images and verifies Unsplash at 1800 × 1011 and the Cult sofa at 1008 × 800. Candidate 2 preparation corrects their declared dimensions and the sofa's capped 800w/1008w responsive candidates without replacing images. This adds two intrinsic-tag corrections to the initial 54, for 56 total; replacement CI remains pending.

## 9 December 2026 — Candidate 2 preview and remaining Cult image check

Saved `ef141c7fa8fbb10c90551d0da73cabf9bf25a43e`, tree `71873090672db7a8553dd271c41d09a8fd035a64`, with matching PR merge-reference `ed39e1078221170ce7cdf71fc419ec63207eadd4`. Quality run `48280552838` passes static and WebKit 134/134; Chromium is 133/134 with one Cult check at 390 px failing six later image decodes. Both external-image/dimension corrections pass. Cross-engine job `148221993442` also passes; production-file verification is correctly skipped on the pull request. Audience run `48280552859` passes all 12 cases, including no-JavaScript and the Footer control correction.

Protected-preview build `1b3b535f-a577-42ca-8ca5-5efd9adcd1f6` succeeded, finished at 17:23:40.625 Bangkok; deployment `ffd7eadf-635e-415e-83a0-a4a186dbf982`, tag `ef141c7`, was created at 17:23:38.518728 Bangkok. Actual browser checks confirm query `release-final-20261209b`, Final Review zero choices/Previous review, the 960-square lamp and photos 22/27 decoding at 4200 square after filter selection.

The four active 4200-square product photos 17/18/22/27 total 70.56 megapixels. Resource pressure is plausible but unproved. Same-photo 960-square lossless WebP delivery copies are in preparation, preserving originals, copy and crops; no acceptance checks are removed. Next-candidate CI remains required. Production stays at `c3da6abf3dbef642cdfa9553bc38f51589ff85b6`; Access is unchanged and Nico/team photos remain a follow-up.

### 9 December 2026 — same-photo product image delivery correction

Prepared four native 960-square lossless WebPs for the Cult products whose 4200-square originals imposed excessive decoding work. Originals, all product content, links and crop rules are retained. Delivery bytes fall 41.46% and source pixels 94.78%; exact resized-pixel/ICC preservation and scoped source checks pass. No image test is removed. Commit, replacement CI and production verification remain the next actions.

## 9 December 2026 — Candidate 3 production deployment verified; public opening pending

Candidate `b79d4648211c60bfc494bb0680c14915fc2ccf92`, tree `5a9a1aa58d65ef2e5857bd46f965f14949ae0868`, exactly matches tested PR merge-reference `7e37a25c913e0b4f09b85b42bf7904c736175a95`. All pre-release gates pass: quality run `48282040403` includes 22 Studio tests, 46 HTML/74 CSS with zero audit errors, Chromium/WebKit 134/134 each and 405 route checks (45 routes × nine profiles); audience run `48282040221` passes 12 cases. The four same-photo product derivatives resolve the remaining image gate without removing checks; originals, copy and crops remain preserved.

The protected preview deployed Candidate 3 through successful build `4daf1095-57d3-4c92-a6b1-7fd6022b56b8`, finished at 17:32:21.344 Bangkok; deployment `1f0670c4-79d7-4bb7-b8ad-a58466bf216e`, tag `b79d464`, was created at 17:32:18.42403. Actual hosted Chrome checks verify all four new product photos plus the lamp at native 960 square and return to homepage Studio. Final Review zero choices/Previous review and export are verified. Optional browser import was denied permission and not retried; DOM import tests pass.

Main fast-forwarded to that exact application; PR #61 merged at 17:37:29 Bangkok. Production Cloudflare build `ec085cc5-4bfb-4ed7-b65e-5a54a775742a` succeeded at 17:38:23.539. Active deployment `8246157f-6ad6-484d-9d35-6331611cd2ba` was created at 17:38:19.322059; version `0dbba180-cac3-4dac-b153-daaea4cf46a4`, created at 17:38:18.586635, serves 100% traffic. Signed-in production displays the approved copy, nine navigation links and `release-final-20261209b`; production `?review=1` has zero Studio controls/panels/scripts and zero legacy Footer review panels. Previous production source/deployment/version remain recorded for rollback.

Post-main run `48283046964` now passes static, Chromium, WebKit and cross-engine jobs (`148230381165`, `148230868661`, `148230868720`, `148230868854`). Only unauthenticated file-check job `148233165928` remains running against the existing Access wall; no served-byte match is claimed. An explicit non-zero authentication diagnostic is being prepared for the checker.

Access application `284579a2-af40-4ad4-b215-a86ab4d89cba`, BAMBU Interiors website - private review, still covers the bare domain, www and Worker. No separate app was found for the exact preview hostname in a read-only query, so later public-opening changes must preserve Worker/preview protection. Access is unchanged. Ed has been asked specifically to approve opening the main website publicly while keeping the preview private; that approval is pending. The application deployment is complete, but public launch is not claimed. Nico/team photos and final Studio tweaks remain follow-up work; no decisions are replayed or drafts reset.

### Release checkpoint — authentication-aware deployment verification

The published application remains `b79d4648211c60bfc494bb0680c14915fc2ccf92`. Documentation and the excluded deployment-check tool now distinguish authenticated content deployment from public availability. The checker detects the existing Access redirect with one non-following HEAD and a non-zero, token-free BLOCKED message; byte comparison remains required once authorised access permits it. Source/browser CI passes, and public-opening approval is still pending. This checkpoint changes no deployed assets.

### 9 December 2026 — Review 05 implementation and portrait gap confirmed

Starting source `cc0dcb163bd29a45b2345e6f3a65e6e4d721b2b7`. The new attachment has 102 entries (21 additions); full submission/hash and mapping are in `docs/reviews/2026-12-09-founder-review-05.md`. Signed-in Team inspection found the released 900-square original, contain fit and charcoal side strips in a 368 × 246 card, confirming a missing image edit rather than an obsolete release. Built-in image editing produced the 1536 × 1024 office extension; original preserved, lossless delivery derivative and both Studio alternatives added.

Homepage emphasis/bronze kicker, six-page workbook vector-logo correction and all 18 Cult additions are implemented. Removed the duplicate Cult form/shortlist and dead actions while retaining five settings, six filters, 21 products and supplier links. Source ownership was split across Team/integration, Cult, homepage/workbook and existing browser acceptance, without overlapping edits. Source/static/22 Studio tests and six-page PDF inspection pass; candidate CI and exact protected-preview deployment remain next. Production and Access unchanged, no messages sent and no saved Studio review cleared.

### 9 December 2026 — Review 05 preview and acceptance complete

Application `4f3532bd105eeeb0eb992bac66910be882539e80`, tree `580a64bce328abd129b0f01b320e5a4dde287e5f`, is saved in draft PR #62; tested merge-reference `9a937a653d82c8d2fda1e0f8863803d732cb1047` has the same tree. Preview build `2b8844bc-c676-4c44-86d6-a57384564187` succeeded at 18:02:51.500 Bangkok; deployment `1625e8b0-42a5-484a-97ab-ec84529a9aea`, tag `4f3532b`, was created at 18:02:48.932456. Quality run `48287270615` passes static/22 Studio tests, Chromium and WebKit 134/134 each and 405 cross-engine route checks. Audience run `48287270441` passes all 12 cases.

Actual hosted Team rendering fills the frame with the new image; Studio exposes both original/extended options without saving a QA draft. Cult typography, larger hero, six card colours, bronze selected filters, aligned actions, product navigation and absent duplicate form/brief UI are verified. Homepage colours and updated workbook download are verified. Complete evidence/limits are in Review 05. The user-facing tab is `/team?review=1` with Ed’s image editor selected. Existing Studio drafts remain intact. Production deployment/version and Access are independently confirmed unchanged; this review is not a production release.

### 9 December 2026 — explicit Review 05 DEPLOY instruction

Ed’s “Make it live replace the existing website and DEPLOY” authorises the exact checked Review 05 release. Before promotion, main was verified at `cc0dcb1`, the review branch at `056598f`, and production at deployment `8246157f-6ad6-484d-9d35-6331611cd2ba` / version `0dbba180-cac3-4dac-b153-daaea4cf46a4`. Both pre-release workflows are completed/success. Verified trigger `9e2352e5-b87d-46f4-94b8-3b7b81cdbc62` follows main and runs the existing production command.

Main was fast-forwarded with the expected-head lease to exact application `4f3532bd105eeeb0eb992bac66910be882539e80`. Production build `48fb1597-5139-420c-b1b8-e19a60203b66` is initialising for that commit. Deployment is not yet claimed complete. No application edits, draft resets, Access changes or outgoing messages are part of this release. Final build/version and served-page evidence will follow in `RELEASE-REVIEW05-20261209.md`.

### 9 December 2026 — Review 05 production deployment verified

Production build `48fb1597-5139-420c-b1b8-e19a60203b66` succeeded for exact application `4f3532bd105eeeb0eb992bac66910be882539e80` at 18:24:17.610 Bangkok. Active deployment `469cef54-edc2-4a38-b847-7e439797ff35`, created 18:24:14.552766, serves Worker version `55e63dbd-8847-4030-bae7-f7b76e01799b` at 100%. Independent read-only source/release audit passes.

Actual signed-in production checks confirm the 1536 × 1024 portrait covers its 368.47 × 245.64 frame, revised Cult page and working Reception selection, absent duplicate form/brief controls, exact homepage colours and new workbook query. Production `?review=1` loads no Studio script or controls. Main homepage left open; preview and saved draft namespaces preserved. Existing Access remains unchanged; no unauthenticated served-byte match or public launch is claimed. Post-main quality run `48290876755` passes static/Studio, Chromium and WebKit jobs; cross-engine was still in progress at this checkpoint. The documentation-only checkpoint records all evidence and rollback in `RELEASE-REVIEW05-20261209.md`; no application assets are changed by that checkpoint.

### 9 December 2026 — Review 06 authorised and prepared

Ed requests immediate production deployment of three Journal/Contact refinements and explicitly authorises removal of the main website sign-in for sharing with friends. Two scoped implementation agents selected existing notes/planning sketches and changed only Journal source/styles and the Contact image. Root independently checked the choices and current Cloudflare schema. A read-only Access audit confirms the all-requests Worker destination must become a preview-only Worker destination, retaining the private base Worker hostname and existing reusable Allow policy. Space is a separate application and is untouched. Exact receipt, choices and reversible Access payloads are recorded in `reviews/2026-12-09-founder-review-06.md` and adjacent files. Candidate CI, actual rendering and deployment are next; no new Access state is yet claimed.

### 9 December 2026 — Review 06 deployed and main website opened publicly

Exact application `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb` passed quality run `48292758601` (22 Studio, Chromium/WebKit 134 each, 405 routes/profiles) and actual protected-preview acceptance. PR #63 merged following leased main promotion. Production build `cfc1ef57-7e64-4ea0-8ffc-b6627509fdd0` succeeded at 18:40:56.221 Bangkok; deployment `b12942cc-f6da-4b25-ac89-b469201e7d6c` serves version `1d02a2b9-7e7c-4a4e-bad5-a8a0d012c4f7` at 100%.

At 18:41:30 Bangkok, the specifically authorised website Access update opened bare/www while retaining base Worker and all preview protection. Complete policy and Space app comparisons are unchanged. Cookie-free requests prove public main/www/Journal/Contact and protected Worker/preview/Space. Actual production visuals and Studio isolation pass; authenticated private Studio still loads. No credentials, outgoing messages or user draft changes occurred. Source, release/access evidence and rollback are saved in `RELEASE-REVIEW06-20261209.md` and the adjacent Review 06 records.

### Review 06 complete anonymous deployed-file match

`python tools/check_deployment.py` completed with exit 0: **654 public files match the checkout** for application `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb`. No cookies or credentials were supplied, no mismatch was waived and exclusions were unchanged. This completes public served-file acceptance, separately from the passing CI/browser and Access-boundary checks. The final documentation-only checkpoint changes no application assets.


## 9 December 2026 · Review 07 service-card correction prepared

Ed supplied a screenshot of clipped headings on Approach and explicitly authorised fixing and deploying the section. Starting main/review is `9ab63fd60797a9d58f6388867bfdadf6c04835db`; current production remains Review 06 `5f247cf`. The candidate removes only Approach's old rail enhancer, creates a three-plus-two desktop grid with two/one-column smaller layouts, resets accumulated text padding and repairs the image gradient. Five titles, images and destination links remain. A new regression measures internal text clipping and arrow overlap at six widths, with 137 expected checks per browser engine. Local Journal/static, 22 Studio, syntax and diff checks pass; exact-candidate browser gates, hosted preview and production deployment are the next actions. See `reviews/2026-12-09-founder-review-07.md`. Public main, protected preview/Space and draft storage remain unchanged.


## 9 December 2026 · Review 07 deployed and verified

Ed's expressly authorised Approach correction is complete. Application `055ee53665fa1fbdf19a69ad3d57ebe293605728` (PR #64) shares tree `a50d11d8844fca648368bc6c3fa75d6e0aeab1c5` with tested merge-reference `289159128d98127341073c2bfaff360e5191d035`. Run `48298084357` passes all applicable gates: 22 Studio tests, 137 checks per Chromium/WebKit engine and 405 route/profile checks. The internal-text regression now covers six widths; its initial visible-font-overflow false positive was corrected before release.

The established production build `2ba0496c-052c-4d44-838c-082dbbb0ea71` succeeded at 19:12:02.100 Bangkok. Deployment `37c14951-3f96-466f-932f-fa86e9e13c0d` serves version `ca252eaf-e33e-491f-b2a1-fc2431ffb0cb` at 100%. Actual production shows the complete 3+2 card layout, all five titles and vector arrows, cover-fit photographs and no obsolete swipe controls/overflow. All three changed public files match anonymous responses on both bare/www domains. Main remains public and preview/Space protected; no Access or saved-choice change was made.

The final protected preview is source `055ee536`, build `240a0c16-d84a-4225-9869-e64c837fa5d8`, deployment `31003392-7338-4487-8c12-b50245e4bc7a`. Post-main run `48298959288` passes all source/browser jobs; full-file job `148288631418` remains in progress. Next routine action: observe that automatic comparison. See `RELEASE-REVIEW07-20261209.md` for rollback and complete evidence. This documentation checkpoint changes no public asset.


## 9 December 2026 · Review 08 audience update prepared

Ed adds a Who we work with correction to the authorised final deployment sequence. From checkpoint `2acd9927`, Occupiers now uses the current footer lounge and Agents the existing marble lift lobby, with Landlords/Operators retained. Four legacy figcaptions are removed; descriptive alt text and meaningful copy/links remain. Fixed image frames contain gentle hover/focus scale/brightening, gated by fine pointer and reduced-motion preferences. Homepage imagery, Access and stable Studio drafts remain unchanged. Local Journal/static and all 22 Studio tests pass; CI/hosted/deployed checks are next.

The Review 07 full-file CI job has now failed for the same 46 HTML files as Review 06, although scoped anonymous HTML comparisons are exact. Diagnostics will distinguish runner response errors/transformation from source differences without weakening the byte gate. The request and source asset provenance are preserved in `reviews/2026-12-09-founder-review-08.md`.


## 9 December 2026 · Review 08 deployed and visually verified

Exact application `234b7dc2da761398b363cea2dc85ae332d6fca05` (tree `218d6fcaff0d99a55fb8c13dd6ae7891e45a6afb`) equals tested PR reference `efb5e5d64ba4de3a7564424763b82f5c89f2ba44`. Run `48302353883` passes 22 Studio tests, Chromium/WebKit 137 each and 405 cross-engine checks. Main promotion used the expected-head lease; PR #65 is observed merged at 19:36:36 Bangkok.

Production build `fa37d8e9-17a9-42a6-bf95-cefd2bd56881` succeeded at 19:37:24.982 Bangkok. Deployment `89819f69-42f2-4b42-9531-c9d67350b4cc` serves version `b9eb557d-7481-40b8-8fcd-09bdfa4d38f6` at 100%. Protected-preview build `b975e735-ef01-4527-b26a-4a5eacb7750e` and deployment `652e3d1b-7d64-42aa-a910-1b7105b3b731` serve the same source. Both actual image rows, zero captions, cover crops, hover/keyboard response, no overflow and Studio isolation are verified. Both changed files match www anonymously; full-file and post-main verification are still being observed at this milestone. Source and rollback are in `RELEASE-REVIEW08-20261209.md`. No Access or draft choice changed.


### Review 08 complete anonymous file comparison

The unchanged `python tools/check_deployment.py` exits 0 for application `234b7dc2da761398b363cea2dc85ae332d6fca05`: **654 public files match the checkout**. Both changed files also match www. No cookies, credentials, fingerprint/network changes or security configuration changes were used. The automatic post-main repeat passes all source/browser jobs and its complete-file job `148304141816` is being observed separately. Evidence and hashes are saved in `reviews/2026-12-09-review08-release-evidence.json`.


### Review 08 CI diagnostic completed

Push file job `148304141816` failed at 19:44:13 Bangkok after 15 attempts; all 46 HTML files remain pending and the other 608 assets match. The three recorded samples (`about.html`, `agents.html`, `approach.html`) return HTTP 200, the correct paths, no content encoding and exactly 367 extra bytes with a Cloudflare analytics-script marker absent from source. This proves added analytics markup in the sampled runner responses. The other 43 HTML failures are consistent with the pattern but were not individually classified. Exact hashes and metadata are in the release JSON. All source/browser jobs pass, and the separate unchanged complete anonymous checker passed all 654 files. Do not describe the push CI run as green.

The requested website changes remain deployed and verified. No security/analytics/cache setting or request identity was changed and no comparison was relaxed. Future checker maintenance may explicitly validate the observed provider-added block while retaining exact underlying HTML integrity; this is a separately recorded automation limitation, not a content rollback requirement. Final records change only excluded documentation and use `[skip ci]`; continue from application `234b7dc2da761398b363cea2dc85ae332d6fca05` with saved Studio choices preserved.

## 9 December 2026 · Review 09 deployed and verified

Continued from `b8f52ad600944561cc185c69f75aac91dc388738` under Ed's existing final-update deployment authority. Application `3771bfda877b3fb2041a462e287d1bd4e159d63a`, tree `359a55cbb19fa86e405ed4d0e7c4d2ab630a50ae`, equals the tested merge-reference `aa18227fe726a3816e21b16773810a6a5f5c0cf8`. PR #66 is observed merged at 20:40:35 Bangkok on 9 December 2026.

The release restores inline “30 years” to inherited dark text, applies exact Signature Blue to the large plus and remaining active brand accents, refreshes canonical logo/cache references and introduces a deterministic SVG-derived 32-pixel PNG favicon while retaining original assets. It removes only the header rule at the footer and keeps the hamburger. The menu email is a sticky, single-line mailto link above all nine primary links and both offices; the orphan “at” is removed. The receipt records screenshots, approved decisions and asset provenance.

Quality run `48313593613` passes static/22 Studio, 138 Chromium, 138 WebKit and 405 cross-engine checks. Audience run `48313593539` passes 12. All checkout logs identify the exact tested merge reference. The meaningful new regression covers actual email/text visibility and occlusion through menu scrolling, plus 844 × 390 landscape navigation/focus/closing. Actual protected-preview and public production inspection at 1363 × 936 verifies matching inline/paragraph colour, the absent footer rule with the 48-pixel hamburger retained, a one-line Signature Blue 44-pixel email target, all nine links and Escape/focus/scroll restoration. Production exposes zero Studio controls; the protected preview still shows Studio heading/export controls.

Production build `1c363b49-11f3-4e8f-9fc0-18e2b6a3ca4a` succeeded at 20:41:22.604 Bangkok. Deployment `70352fef-75b3-4dd7-945a-e84d4d9c9f69`, created at 20:41:20.108266 Bangkok, serves version `a7b31d1a-5c9b-4151-b5ce-88fbe2a61b39`, number 687, at 100%. All 47 changed public files match anonymous exact-byte requests on bare and www at 20:42:18.944 and 20:42:22.816 Bangkok respectively, without authentication or cookies. This is not a full 655-file check. Source hashes and deployment evidence are recorded with `RELEASE-REVIEW09-20261209.md`.

Post-main run `48314935062` completed with all source/browser jobs passing at the exact application head. Strict verifier `148344761412` failed at 20:48:05 Bangkok after 15 attempts: 46 HTML mismatches remain, while 609 other files match the 655-file manifest. Three existing bounded HTTP 200 samples (`about`, `agents`, `approach`) each contain 367 added bytes with a Cloudflare analytics marker absent from source; the other 43 mismatches were not individually classified. The push run is not green. The independently verified 47 changed files on both hostnames remain a distinct result; no comparison, request identity, analytics or security setting was changed. Main remains public, preview/Space protected, Access unchanged and stable `final-20261209` drafts preserved. Nico/team photographs remain unsupplied. Rollback is the preceding Review 08 version `b9eb557d-7481-40b8-8fcd-09bdfa4d38f6`, deployment `89819f69-42f2-4b42-9531-c9d67350b4cc`, application `234b7dc2da761398b363cea2dc85ae332d6fca05`.

## 9 December 2026 · Review 10 bottom contact deployed

Continued from `4da7e7038a1fb920bcbb30e4989ca8eff87b338f` under Ed's existing final-update deployment authority. Application `8f16d94c3b8f86bbe94a5ad5d78e274055000b5a`, tree `dbd747c1d3b5cd640e102169a882bddbd9e7a613`, is promoted to main through observed merged PR #67; tested merge-reference `ac256b86f055ab90775810e88e3daead5d8f8333` has the same tree. The normal-flow final menu child follows the offices, with the white single-line label “Get in touch at” above the complete white email and a 44-pixel mailto target. All other approved features and saved choices remain.

Exact quality run `48322258581` passes 22 Studio, 138 Chromium, 138 WebKit and 405 cross-engine checks; audience run `48322258532` passes 12. Both engines cover 320/390/768 portrait and 844 × 390 landscape contact reachability. Preview build `1836847c-134d-4ea6-8c92-a5a5fda43ef9` succeeded at 21:19:43.060 Bangkok, deployment `e479c310-e67c-4081-98cf-94f9aa534b05`. Actual preview/public inspection verifies static final placement, both white unobscured text lines, the target, and Escape/focus/page-scroll restoration.

Production build `25607e83-fa1c-4a4f-b96b-d2f41cc57a7c` succeeded at 21:25:25.299 Bangkok on 9 December 2026. Deployment `33da6440-53bf-4253-9d89-459cc0c9875b`, created at 21:25:21.017491 Bangkok, serves version `7368d689-146b-47ca-9491-5f4abe22b5fb`, number 688, at 100%. At 21:26:52 Bangkok all 43 changed public files (41 HTML and two assets) match exact candidate bytes on both bare and www, anonymously without cookies, using the unchanged strict checker. This is not a full-inventory result. Release evidence and rollback: `RELEASE-REVIEW10-20261209.md`.

The post-main repeat remains running and requires a separate final record; no current analytics failure is inferred from prior history. Main remains public, previews/Studio/Space protected, Access unchanged and `final-20261209` drafts intact. Nico/team photographs remain unsupplied. Rollback is Review 09 version `a7b31d1a-5c9b-4151-b5ce-88fbe2a61b39`, deployment `70352fef-75b3-4dd7-945a-e84d4d9c9f69`, application `3771bfda877b3fb2041a462e287d1bd4e159d63a`.
