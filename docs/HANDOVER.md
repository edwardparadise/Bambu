# Website handover

## Current work — authorised production release preparation

Four full-frame 960-square product WebP derivatives are now prepared to reduce the Cult gallery decoding cost, preserving all original files and the unchanged image test. See the final preparation section in `RELEASE-20261209.md`; replacement candidate CI remains required.

The founder has now explicitly authorised the reviewed website to go live and requested a fresh final-review Studio round. The new attachment is an exact duplicate of the 81-entry Review 04 submission; no entries need reapplying. See `RELEASE-20261209.md` for the authorisation, duplicate-file hash, scope, quality gates and rollback references. **Candidate 2 is deployed to the protected preview. One Chromium Cult image check remains unresolved; static, WebKit, cross-engine and audience gates pass, while production remains unchanged.**

Prepared source includes the final Studio round `final-20261209` with untouched earlier data available read-only/export, corrected release-audit defects, accurate intrinsic image metadata and the lossless 960 × 960 Cult lamp asset (966,976 bytes). A mathematical vector audit confirms the A exterior and upside-down U already have exactly the same path shape; no logo edit is needed. Local Journal/static checks pass (46 HTML pages, 74 CSS files, zero errors), all 166 image ratios checked pass and all 22 Studio tests pass. Candidate 1's static CI and all nine cross-engine profiles pass. Candidate 2 verifies the external-image and Footer corrections; the remaining Cult image check is tracked below.

Production remains at main source `c3da6abf3dbef642cdfa9553bc38f51589ff85b6`; deployment `b65ce1ce-e04a-491d-bf13-966e1b99ae27`; Worker version `c49ba4f8-52bb-4517-8ef0-9ee60a32add9`. Preserve these rollback references and existing Access.

## Current protected preview — Candidate 2, 9 December 2026

Application `ef141c7fa8fbb10c90551d0da73cabf9bf25a43e`, tree `71873090672db7a8553dd271c41d09a8fd035a64`, matches PR merge-reference `ed39e1078221170ce7cdf71fc419ec63207eadd4`. Successful build `1b3b535f-a577-42ca-8ca5-5efd9adcd1f6` finished at 17:23:40.625 Bangkok; deployment `ffd7eadf-635e-415e-83a0-a4a186dbf982`, tag `ef141c7`, was created at 17:23:38.518728 Bangkok.

Quality run `48280552838` passes static and WebKit 134/134; Chromium is 133/134 with six later Cult image decodes failing in the 390 px check. Both approved external images and corrected dimensions pass; cross-engine job `148221993442` also passes, with production-file verification correctly skipped on the pull request. Audience run `48280552859` passes all 12 cases, verifying the Footer review-panel fix. Actual browser checks verify `release-final-20261209b`, Final Review zero choices/Previous review, the 960-square lamp and product photos 22/27 decoding at 4200 square after filter selection.

Four active photos 17/18/22/27 total 70.56 megapixels. Resource pressure is a plausible explanation for the shifting Chromium failures, not a proved cause. Four same-photo 960-square lossless WebP delivery copies are being prepared with original files, copy and crops preserved. No checks are removed; the next candidate still needs CI.

## Earlier protected preview — Candidate 1, 9 December 2026

Application `a3d4e809b47ae17936b6a2b4b4ceb04f10f9381d`, tree `bb019f92baa21e8aa76174104e3fb0cd904c31b3`, is saved in [PR #61](https://github.com/edwardparadise/Bambu/pull/61). Its PR merge-reference commit `b0dec323135d68e06d0198fdcf898e365d50376e` has the same verified tree. Existing automation deployed the application through build `ccb39a4d-ca2b-4872-ab06-2dffc1fa2ef6`, finished at 17:04:03.365 Bangkok. Deployment `1196ecfe-ef45-40d2-ba9a-8e8e23733338`, tag `a3d4e80`, was created at 17:04:00.545499 Bangkok.

Actual browser inspection confirms Final Review with zero final-round choices, Previous review visible and a successful export download. Optional browser import was blocked by an upload-permission denial and was not retried; do not claim browser import acceptance.

Quality run `48277084611`: static and nine cross-engine profiles pass; Chromium 131/134 and WebKit 132/134, with all interaction/layout checks passing. Remaining image-check failures involve two intentionally blocked approved external images and Chromium's concurrent large-JPEG decoding. Audience run `48277083870`: four failures, where the legacy Footer review panel obstructs Back to top at 390/430 px in both engines; other widths and no-JavaScript checks pass. Focused fixes are in preparation: explicit review-mode gating for that panel, sequential checking of every image, and narrowly permitted approved external image GETs. Do not claim replacement CI acceptance before it runs.

Actual browser loading also verified the external Unsplash image at 1800 × 1011 and Cult sofa at 1008 × 800. Candidate 2 preparation corrects their two intrinsic tags and the sofa's capped 800w/1008w responsive candidates, without replacing imagery. Combined with the initial 54 tag corrections, the release total is 56; replacement-candidate verification is pending.

## Earlier verified preview checkpoint — Review 04, 9 December 2026

**Branch:** `review/founder-completion-audit-20261209`. **Deployed application:** `68964ec7f7c8db6a41007acd461983c4d68429c2`, tree `aff91dede33e6f74ec307a5745383943f5771e24`. **Receipt checkpoint:** `187db745c89ff1f621fbeb334fff14cc8283dd31`. The documentation-only completion commit following this application records verification; it is not another application deployment.

Protected-preview build `5de4d539-07d2-4029-9ed5-41ba00c1a6e4` succeeded for that exact application commit using the existing `npx wrangler preview` trigger. Deployment `0a98a510-fe9a-477b-869c-5842fee76b51`, tag `68964ec`, was created at 16:31:27 Bangkok on 9 December 2026; build finished at 16:31:29. No production, Access or paid-service configuration changed.

## Latest implemented scope

The exact cumulative 81-entry export is preserved in `reviews/2026-12-09-founder-review-04-submitted.txt`; its first 77 entries are byte-identical to the prior submission. The four-entry mapping is in `reviews/2026-12-09-founder-review-04.md`.

- Case Studies' organisation-logo introduction now explicitly describes the Directors' design-and-build career experience, retaining the founder's wording with light grammar corrections.
- About's heading uses the Services opening's Manrope weight, scale, tracking and line height. Its desktop copy allowance is wider so the two-part title fits; the terracotta second line and sketch remain.
- About's DESIGN & CONSTRUCTION kicker is exact black.
- Nico's supplied account names in-house teams and specialist subcontractors and uses Bambu capitalisation.

The preceding application `531e58ea3521961d19502f6cde4c94594f85fe20` remains the verified Review 03 baseline. Reviews 01–03, the illustration alternatives, audience choices, longer project accounts, enlarged process image, Team controls, Cult integration and Journal updates remain incorporated. Their exact build evidence and decisions are in the earlier review records and development register.

## Preserved decisions and boundaries

BAMBU does not provide an ongoing Maintenance & aftercare service. Retain ordinary project handover, commissioning, warranties and agreed completion/snagging responsibilities. The three retired service URLs redirect to Services. Do not restore the earlier maintenance paragraph from a repeated draft export.

Historical project/image provenance remains documented; a presentation edit is not evidence that an earlier contract originated with BAMBU. Audience Review 03 entry 73 is applied literally: Agents on Who we work with uses the homepage Operators image; homepage Agents retains the footer lounge.

## Preview and workflow

Existing protected preview: `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev`. Review mode is `?review=1`. Use the existing exact-commit preview build configuration. The current production approval is recorded above; deploy only the checked scope through the verified production workflow. Do not change Access or publish future tweaks automatically.

Studio drafts stay in the current browser and device; export JSON to keep a portable copy. Source fingerprints prevent older text/image choices overwriting changed defaults. No local drafts were reset. Cult product/enquiry preparation stays local and sends no message.

## Verified checks

Review 04 source checks preserve all 61 links and 67 images across About and Case Studies, with valid IDs/ARIA targets and parsed scoped CSS. No interactive JavaScript changed, so the 19 passing Studio tests from Review 03 were not repeated for this text/CSS-only batch.

Actual authenticated desktop checks at 1348 px verified About's heading at 80.88 px, weight 650, 1.04 line height and −.055em tracking. Its 791.83 px title area displays both lines without clipping or horizontal page overflow; the existing terracotta accent and background sketch remain. The kicker computes to `rgb(0,0,0)`. Nico's full paragraph is visible in the screenshot. Case Studies displays the complete new Directors' introduction, with approximately 82 px matching content/layout height and visible overflow. The deployed About stylesheet query is `review04`. No QA Studio choice was saved or existing storage reset; the About preview was left available for founder review.

The historical Review 03 audit recorded 51 baseline issues, down from 54. Those numbers describe that checkpoint. The release-preparation audit now has zero errors; Candidate 1's CI and protected-preview evidence are recorded above, with corrected-candidate acceptance and production deployment pending. Full dated evidence is in `TESTING.md`.

## Next executable action / remaining limits

Complete and save the four same-photo delivery optimisations, run the exact next candidate through both current CI workflows, verify its protected-preview build, then deploy the authorised checked application and verify served production files. Do not replay Reviews 01–04 or reset saved choices. The static, external-image dimension and Footer review-panel corrections are verified; the remaining Cult decode check is unresolved. Physical-device/touch evidence remains distinct from DOM/viewport tests; the successful browser export does not establish browser import acceptance. Nico/team photographs remain outstanding. Later final-round choices remain drafts for a separate release decision.
