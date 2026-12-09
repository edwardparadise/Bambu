# Website testing

## Current release verification — Review 10 bottom contact

Application `8f16d94c3b8f86bbe94a5ad5d78e274055000b5a` and merge-reference `ac256b86f055ab90775810e88e3daead5d8f8333` share tree `dbd747c1d3b5cd640e102169a882bddbd9e7a613`. Quality run `48322258581` passes 22 Studio, Chromium 138/138, WebKit 138/138 and 405 cross-engine checks; audience run `48322258532` passes 12. Local Journal/static (46 HTML/74 CSS), syntax and diff checks also pass.

Both engines pass the normal-flow contact checks at 320/390/768 portrait widths and 844 × 390 landscape: contact follows the offices, label and email are separate complete lines, the email is reachable/unobscured with a 44-pixel target, and nine-link access, scrolling, Escape and focus restoration remain. This is viewport emulation, not a physical-device result.

Actual protected-preview inspection at 1363 × 936 and subsequent public production inspection verify the contact is the static final navigation child after the offices. Label and email both compute to `#FFFFFF`, each on one unobscured line; the email target is 44 pixels high. Escape closes the menu and restores the “Open menu” control and page scroll (`scrollY = 4805` on production). Current Review 10 assets are loaded.

At 21:26:52 Bangkok on 9 December 2026, all 43 changed public files (41 HTML, two assets) match exact candidate bytes on bare and www anonymously, without cookies and with the unchanged strict checker. Detailed rows are retained in release evidence. This is not a full-inventory comparison. The post-main repeat remains running; no new analytics mismatch or overall push pass is inferred from historical results. Production/deployment evidence is in `RELEASE-REVIEW10-20261209.md`.

## Previous release verification — Review 09

Application `3771bfda877b3fb2041a462e287d1bd4e159d63a` and tested merge-reference `aa18227fe726a3816e21b16773810a6a5f5c0cf8` share tree `359a55cbb19fa86e405ed4d0e7c4d2ab630a50ae`. Exact-candidate quality run `48313593613` passes static/22 Studio, Chromium 138/138, WebKit 138/138 and 405 cross-engine checks. Audience run `48313593539` passes all 12 checks. Every checkout log identifies the exact tested merge reference. Local Journal/static (46 HTML/74 CSS), changed JavaScript parsing, Python compile and diff checks also pass; canonical SVG colours and PNG provenance are recorded in the Review 09 receipt.

The sitewide suite measures the email anchor and glyph rectangles against both the menu bounds and visual viewport. It verifies one line, complete visible text, an unobscured target and the correct mailto link at both ends of menu scrolling. Portrait widths include 320, 390 and 768 px. The 844 × 390 landscape case checks all nine primary links remain reachable, keyboard focus, Escape closing and preserved page scroll. Footer checks reject the unwanted header pseudo-element while preserving the hamburger and photograph accent. This is browser emulation, not a physical-device result.

Actual protected-preview and public production inspection at 1363 × 936 matches: inline phrase and paragraph are both `rgb(31, 31, 33)`; footer `header::after` is absent; the hamburger remains 48 × 48 pixels. The sticky email is one line, `rgb(41, 170, 225)`, with a 44-pixel-high target at x 920, y 70, width 214.953125. Its centre is unobscured and its mailto destination correct. All nine primary links remain; Escape closes the menu, restores summary focus and retains `scrollY = 4805`. Production has zero Studio controls. The protected `/?review=1` preview has the Studio heading and export controls; no saved choice was changed.

Anonymous exact-byte comparison of **all 47 changed public files** passes on bare at 20:42:18.944 Bangkok and www at 20:42:22.816 Bangkok on 9 December 2026, without authentication or cookies. Source hashes are retained with the release evidence. This is not a full 655-file check and does not reuse the prior release's 654-file match. Production deployment and rollback evidence are in `RELEASE-REVIEW09-20261209.md`.

Post-main run `48314935062` checks out exact application `3771bfda877b3fb2041a462e287d1bd4e159d63a`. Static/22 Studio (`148341695685`), Chromium 138 (`148342139517`), WebKit 138 (`148342139473`) and cross-engine 405 (`148342139258`) all pass. Strict file job `148344761412` fails after 15 attempts at 20:48:05 Bangkok: 46 HTML files remain unequal and the other 609 of 655 public files match. The three bounded HTTP 200 samples contain 367 extra bytes and a Cloudflare analytics marker absent from source; the other 43 mismatches were not individually classified. Exact diagnostics and hashes are in the release JSON. The push run is not green. This does not replace the separate successful 47-file comparison on each hostname or justify relaxing exact acceptance.

## Previous release verification — Review 08 audience images

Application `234b7dc2da761398b363cea2dc85ae332d6fca05` and tested merge-reference `efb5e5d64ba4de3a7564424763b82f5c89f2ba44` share tree `218d6fcaff0d99a55fb8c13dd6ae7891e45a6afb`. Run `48302353883` passes static/22 Studio (`148297692723`), Chromium 137/137 (`148298071860`), WebKit 137/137 (`148298071972`) and 405 cross-engine checks (`148298071876`). All checkout logs and both browser reports identify the tested reference. The PR file-comparison job skips as designed. Existing audience acceptance covers four images/cards, four destinations, decoding, intrinsic dimensions and responsive layout. No duplicative cosmetic tests were added.

Local Journal/static checks pass (46 HTML/74 CSS), all 22 Studio tests pass, and source comparison proves unchanged audience copy/links, four distinct image paths and correct intrinsic dimensions. Independent CSS/accessibility review finds no blocking issue. Actual hosted normal-motion preview and production checks at 1363 px verify zero captions, decoded images, proportional cover fit, the 50% 59% Occupiers crop, no horizontal overflow, contained scale/brightness feedback and visible keyboard focus. Studio loads only in preview; no saved draft changes were made. CI uses viewport emulation, not physical devices.

The unchanged full anonymous checker exits 0: all 654 public files match the current application on bare main. The two changed files also match anonymously on www. Post-main run `48303361105` passes every source/browser job; its complete-file job `148304141816` fails for 46 HTML files while the other 608 public files match. The three bounded diagnostic samples are HTTP 200 with exactly 367 added bytes and a Cloudflare analytics-script marker absent from source; the remaining HTML failures are consistent with this pattern but unclassified. Full evidence is in `RELEASE-REVIEW08-20261209.md`, and the push CI run is not green. Review 07's post-main full-file job failed on the same 46 HTML files as Review 06; safe response diagnostics now retain status, hostname/path without query, type/encoding, lengths/hashes and classified markers. Exact-byte acceptance, request identity, preflight, retries and failure status are unchanged. Focused mocked success/error/404/network/redaction/diagnostic-limit checks and Python syntax pass. The sampled discrepancy is added edge analytics markup, not an access/network error. The strict comparison is retained and its limitation documented; future targeted maintenance must validate only the observed provider addition without ignoring arbitrary document changes.

## Previous release verification — Review 07 service cards

Exact application `055ee53665fa1fbdf19a69ad3d57ebe293605728` and tested merge-reference `289159128d98127341073c2bfaff360e5191d035` share tree `a50d11d8844fca648368bc6c3fa75d6e0aeab1c5`. Quality run `48298084357` completes successfully: static/22 Studio, Chromium and WebKit **137/137 each with zero failures**, and **405** route/profile checks. Both browser reports and the cross-engine checkout identify the tested reference.

The new regression addresses the observed gap: page-level overflow did not catch headings clipped by individual cards. At the old 1363 px viewport, 224 px cards left 116 px title widths while text scroll widths reached 183–224 px. The new check measures every rendered text range inside its card, horizontal label overflow, actual vertical clipping, arrow separation, complete text/links, image coverage and responsive row counts. It covers 320, 390, 768, 1024, 1440 and 1920 px in both engines and checks keyboard focus. Visible glyph extents outside a tight line box are permitted only when vertical overflow is visible; actual card bounds and clipping remain enforced. Candidate 2's resulting false positive was corrected in the test before the successful final run.

Actual hosted preview and production inspection verifies complete headings in 3+2 desktop rows, all vector arrows, proportional images, a full-height gradient and visible keyboard focus. All three changed public files match the source byte-for-byte on both production domains through the existing anonymous deployment-check functions. No credentials/cookies, Access change or draft reset was used. Full evidence and hashes are in `RELEASE-REVIEW07-20261209.md` and `reviews/2026-12-09-review07-release-evidence.json`.

The automatic post-main run `48298959288` also passes static/Studio, Chromium, WebKit and cross-engine checks. Full-file comparison job `148288631418` remains in progress at this checkpoint; a fresh 654-file match is not yet claimed. The separate audience workflow is unchanged and not triggered by these paths. Physical-device testing is not inferred from viewport emulation.

## Previous release verification — Review 06 and public opening

Exact application `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb` and tested merge-reference `5ff40d50ca2769a43e1ed64a9fd3c53c538d5251` share tree `3687c319ca462c78bbde2230802d1b4b00195269`. Quality run `48292758601` completed successfully: static/22 Studio tests, Chromium/WebKit 134/134 each and 405 route/profile checks. Both browser reports identify the tested merge-reference and no physical devices. The independent audience workflow is not triggered by these changed paths.

Actual preview and production browser checks verify both new sketches, readable layouts with no horizontal overflow, and a reception image/frame each 521.70 × 442.03 px with cover fit and no badge. Production `?review=1` has zero Studio scripts/controls; the protected authenticated preview still loads Final Review Studio after the Access change.

Anonymous HEAD verification: main/www/Journal/Contact return 200; base Worker/preview/Space return 302 to Access. No credentials or cookies were supplied. The complete reusable policy and Space app compare unchanged, and website app settings differ only in the intended primary domain/destinations. Deployed-file comparison result and automatic post-main run `48293692552` status are recorded in `RELEASE-REVIEW06-20261209.md`. The old main-site Access blocker in historical sections below is resolved by the explicitly approved scoped public opening.

## Review 05 verified — 9 December 2026

Journal generation and the 46-HTML/74-CSS static audit pass. All 22 Studio DOM tests pass, including final-round persistence/archive and production isolation. Changed JavaScript/Python syntax and diff checks pass. The new portrait is 1536 × 1024 and lossless WebP encoding matches the generated PNG exactly; source/photo likeness is a visual review, not a pixel-equality claim. Workbook inspection covers all six pages: exact primary SVG vectors replace all old logos, complete normalised wording matches the original, and pixel differences are confined to logos and corrected intro wraps. The download label now correctly says six pages.

`tools/test_editorial_sitewide.py` replaces the withdrawn Cult form/shortlist acceptance with five-setting filters, unique selected state, keyboard View products, supplier links, absent dead brief controls and real shared navigation. Team acceptance now also checks the new image, 3:2 ratio and full frame coverage. Every-image decoding and all route/profile checks remain. Candidate CI and actual hosted checks pass. Quality run `48287270615` completed successfully with Chromium/WebKit 134/134 each, 405 route/profile checks, static and 22 Studio tests. Audience run `48287270441` passes all 12 cases. Tested merge-reference `9a937a653d82c8d2fda1e0f8863803d732cb1047` has exactly the deployed application `4f3532bd105eeeb0eb992bac66910be882539e80` tree. Full preview measurements, successful workbook download and limits are recorded in `reviews/2026-12-09-founder-review-05.md`. Ed subsequently authorised production deployment. Build `48fb1597-5139-420c-b1b8-e19a60203b66` succeeded for the exact tested application; deployment `469cef54-edc2-4a38-b847-7e439797ff35` routes 100% to version `55e63dbd-8847-4030-bae7-f7b76e01799b`. Actual production checks confirm the full-frame portrait, revised Cult/filter behaviour, homepage colours and production Studio isolation. See `RELEASE-REVIEW05-20261209.md` for measurements, automatic post-main run status and rollback evidence. Access remains unchanged; no unauthenticated served-byte pass is claimed.

## Previous release verification — Candidate 3, 9 December 2026

Candidate 3 `b79d4648211c60bfc494bb0680c14915fc2ccf92` passed all pre-release gates and was deployed to production and the protected preview before Review 05. Quality run `48282040403` passes 22 Studio tests, the 46-HTML/74-CSS audit, Chromium/WebKit 134/134 each and 405 route checks (45 routes × nine profiles). Audience run `48282040221` passes all 12 cases. All post-main source/browser jobs in run `48283046964` also pass. Authenticated production checks are complete; unauthenticated served-file verification remains blocked by existing Cloudflare Access, whose removal is not authorised at this checkpoint. Historical Candidate 1/2 failures below are resolved for the released tree.

The current workflows retain all image, interaction, audience and route/profile requirements. Actual browser export succeeded; browser import met an upload-permission denial and was not retried, while DOM import tests pass. Physical-device/touch or browser import acceptance is not inferred from automated tests. See `RELEASE-20261209.md` for exact deployments, rollback and the public-opening approval boundary.

## Baseline established on 9 December 2026

Verified starting commit: `d86e257a51bd8b6020f8774ce96863b90f2d5ab7`, branch `review/founder-completion-audit-20261209`.

The following checks were run both on a clean detached worktree at that commit and on the working changes. Output was byte-for-byte identical:

| Check | Baseline and working result |
| --- | --- |
| `python editorial/publish.py --check` | Fails: generated Journal index and introducing-BAMBU article differ from editorial sources. |
| `python tools/audit_site.py` | Fails with 54 existing issues. Includes archived HTML treated as public, the delivery-network redirect document, duplicate title and older content/design assertions. |

Output SHA-256: Journal `48b2c0e55a4d81c2cc701c27de22bc682c0eb8b3787ac9e652a9844758af6a9a`; static audit `33a8e1434d6b42bdadb8f3fdc243418ec8511a40c0139715840d3cb104b0de9d`. These are pre-existing release blockers, not evidence of a new studio regression. Do not silently waive them for production.

`node --check site.js` passes after adding the preview-only loader. Focused studio behavioural checks and rendered checks are recorded below as they complete.

## Visual evidence and limits

The generated Ed-inspired illustration was visually inspected in the image tool output: all faces blank; only the left figure's head/hair/beard treatment adjusted; materials, olive chairs and bronze pendant retained. Its original dimensions are preserved in the website WebP asset.

The connected Browser plugin was unavailable in this session, and the cloud review browser could not reach the executor's local HTTP server. Hosted inspection subsequently succeeded through the existing protected preview; its focused desktop results are recorded below. No physical-device result is claimed.

## Preview studio behavioural checks

`tools/test_review_studio.cjs` contains 19 focused DOM integration tests. They pass using Node's test runner and jsdom 26.1.0. The dependency is deliberately outside the deployed static site; an isolated test runtime can be prepared with `npm install --prefix /tmp/bambu-review-tests jsdom@26.1.0`, then run `NODE_PATH=/tmp/bambu-review-tests/node_modules node --test tools/test_review_studio.cjs`.

Coverage includes production/query gating and duplicate mount, safe multipart wording and preserved links, empty-text restoration, original comparison/undo/reload, shared desktop/mobile navigation across routes, image and picture source restoration, changed-source fingerprints, malformed and unsafe imports, prototype-key rejection, portable-size atomicity, conflicts, uploaded bytes, quota reporting, section style restoration, footer choices and form labels without editing entered values. The actual homepage script is tested for its original twenty-word cycle and for review pause/list/prefix/accessibility/compare/undo/reload/import. Invalid word lists leave the prior valid state intact.

The upload case simulates the decoder callback; these tests do not establish actual browser image decoding, visual layout, touch use or physical-device acceptance. JavaScript syntax checks and `git diff --check` also pass. All 12 explicit studio image choices exist locally.

The initial cloud-browser visit reached the existing **BAMBU Interiors website - private review** Cloudflare Access email-code sign-in. The founder subsequently completed the secure authentication prompts. No access policy was changed or authentication material written to the repository.

## Deployed checkpoint verification

Application commit `2cae0086c5264f6a657e6e570045d67f25d62e78` has exact tree `2a87a41e9edc54c5ab3c842353ff560f62e4eb3e`, matching the staged local source used for the final passing 19-test run. Remote binary blob hashes also matched local image bytes.

Cloudflare build `60edadcd-24ff-48ee-a489-42e4fe8d1ff8` completed successfully for that commit. The preview API reports deployment `aacd4b86-32ac-4e89-ade2-bbe9ec7444ac`, tag `2cae008`, deployed at 12:11:23 Bangkok on 9 December 2026. This verifies the build/source/deployment association; it does not replace authenticated rendered acceptance.

## Authenticated desktop browser verification — 9 December 2026

Verified the deployed application at `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev/approach?review=1` and followed the real home link to `/?review=1`, then returned through the real How we work navigation. Actual browser screenshots were inspected in the session at approximately 1350 × 925 pixels.

| Check | Observed result |
| --- | --- |
| Studio mount and layout | Opens once with the review flag; the panel is readable. Closing it exposes the complete Approach composition. |
| Page selection and wording | Picker minimises correctly; selecting the Approach heading exposes separate text parts. A temporary second-line edit appeared on the actual page. |
| Original comparison and undo | Original heading returned during comparison, draft returned afterwards, and Undo restored the source wording. |
| Illustration | New Ed-inspired WebP decoded at 1448 × 1086. Screenshot confirms blank faces, swept-back hair and beard outline on the left figure, olive chairs, bronze ring and material samples. Existing image choices are available; the revised default was restored after the swap check. |
| Requests and chosen states | Saving a temporary request produced the expected saved-request status. Choose this produced the chosen-for-next-version status. Both test actions were undone. |
| Internal navigation | Home and How we work navigation retained `?review=1`; Studio opened on each route. |
| Homepage sequence editor | Dedicated control displays all twenty original words in order. The automated suite covers actual timer behaviour, edits, pause/resume, comparison and restoration. |
| Clean handover | Approach heading and revised default image restored; UI reports 0 saved items, 0 chosen and 0 requests. Studio left open for founder review. |

Remaining limits: no mobile/touch or physical-phone check, no cross-engine rendered acceptance, and no full-site visual sign-off. Local uploaded-image decoding and browser export/download/import remain covered by DOM integration tests rather than an actual file-transfer interaction in this session. The earlier founder-completion items and existing broad release blockers remain separate outstanding work.

## Review 01 source verification — 9 December 2026

After the first submitted review was applied, the existing 19-test Studio suite passed again (19 pass, 0 fail). `node --check site.js`, `node --check bambu-review-studio.js` and `git diff --check` pass. All fourteen explicit image-catalogue paths exist. Every homepage link destination was compared with the prior checkpoint and remains identical. The new nose-outline WebP is 1448 × 1086 and 314,398 bytes; original assets remain unchanged.

A read-only audit confirmed that changed text and image source fingerprints prevent stale local drafts from overriding the newly implemented defaults. Old saved entries and notes remain exportable. No migration or storage-clearing change was needed. The three longer Havas paragraphs use existing description styling; source CSS permits automatic height and visible overflow, so no speculative global CSS change was made. Actual rendered verification of this batch is recorded after the next protected deployment.

## Review 01 deployed desktop verification

Exact checked source `54e8c00eb92a3a8c6d61017a683c496817a54bb3`, tree `3197f641d699dcdd7adbebdb8829083ace71b98f`, was deployed through successful build `bc86529f-80d2-495a-9a89-c8bd1dbfe749`. Deployment `4c9b4682-fefa-49aa-9f5a-eea43d8b6c36`, tag `54e8c00`, was created at 13:43:02 Bangkok on 9 December 2026; build stopped successfully at 13:43:04. Build API confirmed the exact commit and existing `npx wrangler preview` command; deployment API confirmed the matching tag and source message.

The authenticated cloud-browser session opened the canonical Approach and home review routes. Actual screenshots were inspected at approximately 1350 × 925 pixels. Verified:

- Approach displays the new nose-outline asset, decoded at 1448 × 1086; all three faces have only the intended small contour and no eyes or mouths.
- Occupiers uses `/assets/r3/materials.webp`, Operators `/assets/r3/furniture.webp`, and Agents the footer photo `/assets/visuals/cult-audience/landlord-lounge.webp`; all three decoded successfully and displayed when their real tabs were selected.
- Revised Occupiers, Landlords and Agents copy, Workspace Operators heading and the audience link labels appear in the actual page.
- Havas shows all three paragraphs with readable spacing and no clipping. Panel bounding height and content height both measured 557 px, with `overflow: visible`; screenshot confirmed the complete final paragraph and location line.
- Internal home navigation retains `?review=1` and Studio remains available. No QA changes were saved and no existing review state was cleared.

No mobile/touch, cross-engine, physical-phone, real file-transfer or full-site acceptance is claimed for this batch. The previous broader release blockers remain open.

## Review 02 source verification — 9 December 2026

Read-only HTML comparisons against source `9cbf49decd17760dceb40180b9e019769491c779` passed. All 41 anchor destinations, 34 image references/alt text/dimensions and ten thumbnail labels remain unchanged. Review 01 audience markup is byte-identical; Havas prose is identical, with only its location changed. The homepage retains 33 unique IDs and seven valid unchanged tab-control mappings. SAGA and MSCI each have three non-empty paragraphs, and the deleted SAGA credit does not leave an empty paragraph.

The existing process image was inspected and its dimensions confirmed as 1672 × 941 / 208,114 bytes. All three changed CSS rules are scoped to the homepage process section, and the stylesheet query is refreshed. `git diff --check` passes. No interactive code or storage behaviour changed; the previously passing nineteen Studio tests were not repeated for this text/CSS-only batch. No new tests mirroring the copy were added.

Actual enlarged crop, project-panel overflow and deployed text checks are pending the protected preview build at this checkpoint. Previously recorded broad Journal/static failures and mobile/touch, cross-engine, physical-phone and actual file-transfer acceptance remain outstanding.

## Review 02 deployed desktop verification

Exact checked application `1370618266903159727a2b144443ef6aebe21a77`, tree `2c04bb6a9379abc268008e0132b4f4e5a914cfb5`, was deployed through successful build `28f9c24b-8a7a-481f-b411-13bff30b2ec3`. Deployment `66c3e3d8-1dd7-422c-883f-febbe4916218`, tag `1370618`, was created at 14:27:01 Bangkok on 9 December 2026; build completed at 14:27:04. API evidence confirms the exact commit and existing preview command. No production or Access settings changed.

The authenticated browser reloaded the canonical `/?review=1` URL and observed the new introduction and `founder-review-20261209c` stylesheet query. Real SAGA and MSCI tab selections displayed all three paragraphs and the location text. Screenshots confirm readable complete copy and the removed SAGA paragraph. Both active panels measured 556.75 px with 557 px content height (rounding only) and visible overflow. The active Havas panel showed `KING’S CROSS PANCRAS SQUARE`. Document and viewport widths both measured 1348 px.

The original process image was measured before and after deployment in the same desktop viewport: 566.19 × 377.45 px became 679.42 × 452.94 px (20% wider and taller). The revised screenshot retains all three figures and their heads, the table and material samples. Cover/right-centre fit was observed, and the source decoded at 1672 × 941. The process lead, collaborative brief phrase, building-control paragraph and full aftercare paragraph were observed in the actual page. Studio opens, lists the newly supplied wording and workshop image, and offers Export review. No saved draft was introduced, cleared or migrated.

This completes the focused desktop checks pending in the preceding source checkpoint. No mobile/touch, cross-engine, physical-phone, actual file-transfer or whole-site sign-off is claimed. The existing broad release failures remain open.


## 9 December 2026 — submitted review 03

The 19 Studio tests pass after the image catalogue and wording-suggestion changes using `NODE_PATH=/workspace/scratch/459037f92f77/qa-runtime/node_modules node --test tools/test_review_studio.cjs`. Test duration was approximately 17 seconds. Storage/host gates, safe plain text, import/export, stale fingerprints, image restoration and homepage word handling remain covered.

Team interaction source/DOM checks pass for the four requested descriptions, plus-only hover, movement into the readable panel, focus, pin/unpin, touch-event handling, Escape and ARIA visibility. Actual browser interactions are still required for the deployment checkpoint. The About photo was visually inspected at its official source; downloaded JPEG bytes/dimensions/hash are recorded in the review file.

The Journal source mismatch is resolved by reconciling the stale template with the current approved shell and generating only the requested outputs. Existing historical baseline results above remain evidence of the earlier state, not the current Journal gate. Final static-audit comparison, exact tree/build and rendered results follow when checked. Mobile/touch, cross-engine and physical-device acceptance are not inferred from DOM tests.

### Final source and baseline comparison

- All 43 changed HTML pages checked: 284 image nodes resolve, 306 IDs are unique within their pages, and all ARIA control/label targets exist. New/scoped stylesheets parse without errors. JavaScript syntax and whitespace checks pass.
- Isolated baseline at `15ac8951691b3d19d4349d048bd00b01632cb7e2`: 54 static-audit errors. Review 03: 51 errors, all present in that baseline; **zero new errors**. Resolved: Journal generation mismatch, missing Cult organic stylesheet, and missing Cult organic visual script.
- Audit output SHA-256: baseline `94755c807748e3e51bdb1bc194650034c23140443d7c73bb0c6532d5cc73ed32`; working `b5003dcab6c81f0edcd152e524c3204425b82b7216a1422495128283b7ab18ed`.
- Legacy acceptance lists were updated only for the explicit service retirement and completion link. Python syntax passes; the existing invalid-escape SyntaxWarning remains. Full legacy browser suites were not run, and unrelated outdated assertions remain open.
- The extra MSCI duration heading on Office Refurbishment was corrected to “A carefully coordinated carpet replacement.” The main project accounts and locations agree across homepage/case studies; relevant short summaries also agree.
- Cult behaviour checks cover 21 products, five settings, shortlist add/remove across settings, form prefilling, safe local preview and 172 initially discoverable Studio items. Personal enquiry output is excluded; no enquiry transmission occurs. Browser-rendered acceptance is separate.

Cult’s local enquiry now also fails closed if JavaScript does not initialise: submit is disabled until all handlers are ready, local controls have no submission names, and native validation is checked before rendering. Focused checks verified zero FormData fields, no enabled fallback submission, invalid-input rejection, safe text rendering and no enquiry network/storage operations.

Whitespace checks cover implementation and documentation edits. The verbatim submitted-text file intentionally retains its original trailing spaces and is excluded from that formatting check; its bytes match the uploaded attachment.

## Review 03 rendered check and small correction

The first application build (`86c5a58`) passed focused actual-browser checks of Cult shell/Studio/filter/shortlist/local enquiry, Team mouse/keyboard controls, About grouping/photo, Approach compact cards/Open Book and hover contrast, all three retired-route destinations, Services images, case tabs, audience images and Journal wording. The initial Cult mouse activation coincided with scrolling; stable native Enter produced the complete local preview. No source defect or outgoing request was indicated.

Rendered homepage inspection found that an older generic `strong` rule made the new “30 years” emphasis a full-width block at 31 px. A narrow override restores inline display and inherited font/spacing while retaining Signature Blue on charcoal. The homepage stylesheet query is advanced to `founder-review-20261209e`; the final exact-commit build and live computed-style check are recorded below.

## Actual desktop acceptance — Review 03

The authenticated canonical preview was inspected at a 1348 px content viewport. No Access policy or production setting was changed. The page/source addresses below were opened directly or reached through their controls.

| Area | Actual result |
| --- | --- |
| Cult shell and Studio | Shared BAMBU header and photo footer render correctly; Studio opens with wording, images and section items, plus Export review. No existing saved review was cleared. |
| Cult filter/shortlist | Reception shows three products. Fawnley adds to the shortlist; Discuss your reception prefills the setting and opens optional details. |
| Cult local preview | Native Enter on the preview button displays the synthetic test brief with the explicit unsent/unsaved message. Navigating away discards that temporary test content. Initial mouse activation occurred during scrolling and produced no status; stable keyboard activation verified the actual result. |
| Team | Portrait hover leaves descriptions closed. Plus hover opens Ed; Enter pins while Tab moves focus to Nico, and Escape closes both. Space opens/closes Ed, and mouse clicks open/close Nico. Tequila/Anna each show their full 179 px descriptions with matching content height. |
| About | Site leadership and workshops share one image/text composition; actual columns approximately 516/630 px. Official Cult photo decodes at 1340 × 1340 with cover fit and 63% vertical position. Screenshot confirms the selected storefront crop. |
| Approach | Both early-decision cards render without image/blank slots. Open Book Thinking is 225 px tall in a compact two-column warm-paper composition. Resource hover computes white text/children on `rgb(52,70,74)` slate. |
| Services / retirement | Materials and Havas glazed-walkway images decode correctly. Specialist support uses supplied copy with four remaining links including Cult. All three retired URL variants arrive at `/services?review=1`, preserving review mode. 302 is the configured rule; this observation verifies destinations, not an independently captured response status. |
| Projects | Havas account/location visible; SAGA and MSCI tabs show complete supplied accounts. Each longer panel is about 557 px with matching content height and visible overflow. No horizontal page overflow observed. |
| Audiences | All four requested audience images decode: materials, Cat A, furniture, furniture. The Agents selection follows entry 73 literally. |
| Journal | Live title/lead use Bambu; Ashford workshop and furniture-support paragraph is visible. |
| Homepage | WHY BAMBU and Handover & completion are visible; computed emphasis is exact Signature Blue `rgb(41,170,225)` on charcoal. After the second preview build, live computed styles confirm inline display, inherited 17.524 px font and approximately 81.66 px highlight width against a 491.48 px paragraph. |

The verified pages retain source-based draft fingerprint protections. These checks do not inspect or claim access to the founder’s separate device storage. The browser used for checks showed zero saved Studio items; no QA Studio choice was saved. Mobile/touch hardware, cross-engine, actual browser review-file transfer and the remaining 51 baseline audit issues remain production acceptance work.

### Final deployed application

Application `531e58ea3521961d19502f6cde4c94594f85fe20`, tree `1c36b9d72cde61dd52aa92999e669c81675ca2eb`, was deployed through successful protected-preview build `36cf8624-8341-48af-b290-518c90674639`. Deployment `0909d7b0-90a8-401c-be2b-b3d0018f6e67`, tag `531e58e`, was created at 16:11:33 Bangkok on 9 December 2026; build completed at 16:11:36. The live page serves `feature-home-chapters.css?v=founder-review-20261209e` and the corrected emphasis measurements above. Final computed-style evidence verifies the narrow CSS correction; the other desktop acceptance observations are from the first Review 03 application, whose page functionality is unchanged by that correction. Cult was left open with the Preview Studio for founder review.

No repeated interactive test run was needed for the final scoped CSS/query correction; the stylesheet parses and its deployed computed result is verified. This is focused preview acceptance, not a whole-site production sign-off.

## Review 04 source verification — 9 December 2026

The uploaded 81-entry review has the entire prior 77-entry file as an exact byte prefix; only four additions are applied. Source comparison against `187db745c89ff1f621fbeb334fff14cc8283dd31` confirms About's 30 links/six images and Case Studies' 31 links/61 images are unchanged, including image descriptions and dimensions. Both pages retain unique IDs (ten and twelve respectively) and valid ARIA targets. The scoped About stylesheet parses with ten top-level rules. Saved submission bytes match the attachment; implementation/document whitespace checks pass separately from that verbatim file.

Actual pre-change browser observations show the About font family is already Manrope; its 64.704 px heading is smaller than Services/Experience at about 81 px. The selected correction follows Services' existing 650 weight, 6vw scale, 1.04 line height and −.055em tracking, and increases the About desktop text allowance. No JavaScript or interactive behaviour changed, so no repeat Studio suite or new implementation-mirroring tests were added. Final rendered typography, black kicker, wording and overflow checks follow the protected build. Wider previously documented release limits remain open.

### Review 04 deployed desktop verification

Exact application `68964ec7f7c8db6a41007acd461983c4d68429c2`, tree `aff91dede33e6f74ec307a5745383943f5771e24`, deployed through successful build `5de4d539-07d2-4029-9ed5-41ba00c1a6e4`. Deployment `0a98a510-fe9a-477b-869c-5842fee76b51`, tag `68964ec`, was created at 16:31:27 Bangkok on 9 December 2026; build finished at 16:31:29.

Actual authenticated desktop inspection at a 1348 px viewport confirms:

- About serves the `review04` stylesheet query. The title uses the same Manrope family and 650 weight as Services, at 80.88 px with 84.1152 px line height (1.04) and −4.4484 px tracking (−.055em). Desktop title area is 791.83 px wide, up from 611.86 px. Screenshot confirms two complete lines, the original terracotta accent and preserved sketch. The larger glyphs remain visible despite their font metrics extending beyond the tight line box.
- DESIGN & CONSTRUCTION computes to `rgb(0,0,0)` and is visibly black.
- Nico's complete new paragraph is readable in the actual directors section, including in-house teams and specialist subcontractors.
- Case Studies displays the full supplied Directors' introduction with the corrected sentence break/tense. Layout height is 81.52 px and content height 82 px, a rounding difference, with visible overflow.
- Both pages' document and viewport widths are 1348 px; no horizontal overflow is observed. Studio remains available; no QA Studio choice was saved or review storage reset.

This is focused desktop preview acceptance. No mobile/touch hardware, cross-engine, actual review-file transfer or whole-site release sign-off is claimed. Existing broader release gates remain open.

## Production release preparation — final-round Studio and source checks

The latest attached review is byte-identical to the saved 81-entry Review 04 file. The Studio now isolates the final round under `final-20261209` while preserving the previous storage key. All **22 DOM integration tests pass**: the 19 earlier behaviour/security checks plus three meaningful new round/archive tests. A seeded 81-item legacy review, including 80 unmatched entries, exports its exact original bytes and never applies to the fresh round. Final-round changes save and survive reloads; an unreadable old review remains downloadable without blocking new saves; old v1 files import only explicitly and cannot change the round identity. JavaScript syntax and scoped formatting checks pass. Hosted final-round rendering remains pending.

The independent vector audit confirms the A exterior and U use exactly corresponding paths under a 180-degree rotation and translation. No logo edit is necessary. Cult's replacement delivery asset is a native 960 × 960 lossless WebP, 966,976 bytes compared with the 16,947,037-byte decoded source, with original chunks preserved. Source intrinsic metadata was corrected on 54 image tags; all 166 source ratios checked pass.

The current static result is **46 HTML pages, 74 CSS files, zero errors** and the Journal publishing check passes. Browser gates have been aligned with the approved design and remain pending CI execution against the exact candidate. No production deployment, current browser pass, physical-device pass or served-file match is claimed by this preparation record.

## Candidate 1 CI and protected-preview evidence — 9 December 2026

Candidate `a3d4e809b47ae17936b6a2b4b4ceb04f10f9381d` is saved in PR #61 with tree `bb019f92baa21e8aa76174104e3fb0cd904c31b3`. PR merge-reference commit `b0dec323135d68e06d0198fdcf898e365d50376e` has the same verified tree.

| Gate | Observed Candidate 1 result |
| --- | --- |
| Quality run `48277084611`, static job | Pass |
| Quality run `48277084611`, cross-engine profiles | All nine profiles pass |
| Current-site Chromium | 131/134; all interaction/layout checks pass |
| Current-site WebKit | 132/134; all interaction/layout checks pass |
| Audience run `48277083870` | Four failures: Back to top obstructed by the legacy Footer review panel at 390/430 px in Chromium and WebKit; other widths and no-JavaScript checks pass |

The current-site failures are confined to image checks involving two existing approved external images intentionally blocked by the test network policy in both engines, plus two large product JPEG decode failures during Chromium's concurrent decode burst. The prepared test correction will check every image sequentially and permit only the existing approved external image GETs. The audience failure requires the legacy Footer review panel to activate only with `?review=1`, consistent with Studio. These fixes and replacement CI remain pending; Candidate 1 is not recorded as a full release-gate pass.

Both approved external images load in the actual browser. Their verified dimensions expose two metadata corrections for Candidate 2: Unsplash 1800 × 1011, previously 1800 × 1200; Cult sofa 1008 × 800, previously 1600 × 1100. The sofa's responsive candidates are corrected to 800w/1008w to match the actual capped sizes. These two tags bring the release's intrinsic-metadata correction total to 56, without image replacement. Corrected-candidate CI has not yet run.

The protected preview deployed Candidate 1 through build `ccb39a4d-ca2b-4872-ab06-2dffc1fa2ef6`, finished at 17:04:03.365 Bangkok. Deployment `1196ecfe-ef45-40d2-ba9a-8e8e23733338`, tag `a3d4e80`, was created at 17:04:00.545499 Bangkok. Actual browser checks show Final Review with zero new choices and Previous review visible; export download succeeded. Optional browser import was blocked by an upload-permission denial and was not retried. Actual browser import remains unverified, distinct from the passing DOM import tests.

Production remains at `c3da6abf3dbef642cdfa9553bc38f51589ff85b6`. No production deployment, corrected-candidate CI pass, physical-device pass or production served-file match is claimed at this checkpoint. Access is unchanged.

## Candidate 2 CI and protected-preview evidence — 9 December 2026

Candidate `ef141c7fa8fbb10c90551d0da73cabf9bf25a43e`, tree `71873090672db7a8553dd271c41d09a8fd035a64`, matches PR merge-reference `ed39e1078221170ce7cdf71fc419ec63207eadd4`.

| Gate | Observed Candidate 2 result |
| --- | --- |
| Quality run `48280552838`, static | Pass |
| Current-site WebKit | Pass, 134/134 |
| Current-site Chromium | 133/134; only Cult at 390 px fails, with six later image decodes |
| Approved external image/dimension checks | Pass for both images |
| Cross-engine profiles | Pass, job `148221993442` |
| Production-file verification | Correctly skipped on this pull request |
| Audience run `48280552859` | All 12 cases pass: two engines × five widths plus two no-JavaScript cases; Footer fix verified |

Successful protected-preview build `1b3b535f-a577-42ca-8ca5-5efd9adcd1f6` finished at 17:23:40.625 Bangkok. Deployment `ffd7eadf-635e-415e-83a0-a4a186dbf982`, tag `ef141c7`, was created at 17:23:38.518728 Bangkok. Actual browser checks verify `release-final-20261209b`, Final Review zero choices/Previous review, native 960-square lamp delivery and successful 4200-square decoding of product photos 22/27 after filter selection.

Active product photos 17/18/22/27 are each 4200 × 4200, totalling 70.56 megapixels. The shifting Chromium failures are consistent with resource pressure, but no precise cause is established. Four same-photo 960 × 960 lossless WebP delivery copies are being prepared, preserving originals, copy and crops. All image checks remain required; next-candidate CI is pending. Production remains unchanged.

### Four product delivery derivatives prepared

The four 4200-square product sources are preserved and have full-frame 960-square lossless WebP derivatives. Pixel equality against each resized source, ICC retention, visual inspection, original-file identity and the four-only HTML substitution proof pass. Journal generation, the 46-page/74-stylesheet static audit and whitespace checks pass. Candidate 2's sole Chromium image failure remains the historical baseline; the replacement candidate must pass the unchanged full image gate.

## Candidate 3 release and production verification — 9 December 2026

Candidate/main `b79d4648211c60bfc494bb0680c14915fc2ccf92`, tree `5a9a1aa58d65ef2e5857bd46f965f14949ae0868`, equals tested PR merge-reference `7e37a25c913e0b4f09b85b42bf7904c736175a95`. PR #61 merged at 17:37:29 Bangkok.

| Gate or observation | Verified result |
| --- | --- |
| Quality run `48282040403` | Success: 22 Studio tests; 46 HTML/74 CSS, zero errors; Chromium 134/134; WebKit 134/134; 405 route checks across 45 routes/nine profiles |
| Audience run `48282040221` | All 12 cases pass |
| Post-main run `48283046964` | Static `148230381165`, Chromium `148230868661`, WebKit `148230868720` and cross-engine `148230868854` all pass |
| Post-main served-file job `148233165928` | Still running against the existing Access wall; no byte-match pass claimed |
| Hosted product imagery | All four new product delivery files and the lamp decode at native 960 × 960 in actual Chrome, through Breakout/Workspaces filters |
| Protected Studio | Final Review, zero initial choices, Previous review and export download verified; legacy data preserved |
| Signed-in production homepage | Approved copy, nine navigation links and `site.js` query `release-final-20261209b` present |
| Production with `?review=1` | Zero Studio controls, panels or scripts; zero legacy Footer review panels |
| Unauthenticated production request | Redirects to existing Cloudflare Access; public availability and served-byte match not established |

Production build `ec085cc5-4bfb-4ed7-b65e-5a54a775742a` succeeded for exact main at 17:38:23.539 Bangkok. Deployment `8246157f-6ad6-484d-9d35-6331611cd2ba` was created at 17:38:19.322059; active version `0dbba180-cac3-4dac-b153-daaea4cf46a4` at 17:38:18.586635 receives 100% traffic. Protected-preview build `4daf1095-57d3-4c92-a6b1-7fd6022b56b8` succeeded at 17:32:21.344; deployment `1f0670c4-79d7-4bb7-b8ad-a58466bf216e`, tag `b79d464`, was created at 17:32:18.42403. All dates are 9 December 2026 and times Bangkok.

The four same-photo derivatives pass the unchanged full image gates; earlier shifting decode failures remain historical evidence without a proved precise cause. Originals, full frames, ICC profiles, product content, links and crops remain preserved. Access application `284579a2-af40-4ad4-b215-a86ab4d89cba` still covers bare/www/Worker. A read-only query found no separate application for the exact preview hostname, so any later approved public opening must preserve Worker/preview protection carefully. No security change occurred. Public-opening approval is pending; authenticated deployment verification must not be described as public launch or unauthenticated file comparison. Optional browser import and physical-device acceptance remain unverified.

### Protected-production verification diagnostic

The excluded deployment-check tool now makes one HEAD preflight without following authentication redirects. Nine fixed redirect/status fixtures confirm no follow-up GET or token-bearing URL output; matching, mismatching and custom 404 byte fixtures remain intact. The 652-file deployment scope is unchanged. A real production preflight exits non-zero with `BLOCKED: deployment verification cannot run anonymously: Cloudflare Access requires authentication`, before requesting any file bodies. This is evidence of the existing access gate, not a successful file comparison. No Access configuration or public website asset is changed by this diagnostic.

### Review 06 complete anonymous deployed-file match

`python tools/check_deployment.py` completed with exit 0: **654 public files match the checkout** for application `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb`. No cookies or credentials were supplied, no mismatch was waived and exclusions were unchanged. This completes public served-file acceptance, separately from the passing CI/browser and Access-boundary checks. The final documentation-only checkpoint changes no application assets.
