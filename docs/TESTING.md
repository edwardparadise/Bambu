# Website testing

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

Rendered homepage inspection found that an older generic `strong` rule made the new “30 years” emphasis a full-width block at 31 px. A narrow override restores inline display and inherited font/spacing while retaining Signature Blue on charcoal. The homepage stylesheet query is advanced to `founder-review-20261209e`; this correction requires a new exact-commit protected build and final visual check.
