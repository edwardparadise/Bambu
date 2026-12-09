# Review 07 service-card correction — 9 December 2026

## Authority and outcome

Ed supplied the clipped Approach card screenshot, suggested two rows and explicitly authorised implementing and deploying the correction. The three-plus-two composition retains all five service titles, images and destinations; the second row has two wider cards. It becomes two columns at 640–1099 px and one below 640 px. Text remains in normal flow with its own arrow area, the image gradient works across the whole card, and inline vector arrows remove the font-symbol dependency. The obsolete Approach swipe enhancer is removed; Innovation's rail is retained.

The full screenshot receipt, diagnosis and candidate history are in `reviews/2026-12-09-founder-review-07.md`. This release makes no Access or storage change. Main remains public; Preview Studio, base Worker and Space remain private. The `final-20261209` review round and all saved choices remain untouched.

## Exact source and acceptance

Application `055ee53665fa1fbdf19a69ad3d57ebe293605728`, tree `a50d11d8844fca648368bc6c3fa75d6e0aeab1c5`, matches tested PR merge-reference `289159128d98127341073c2bfaff360e5191d035`. PR #64: https://github.com/edwardparadise/Bambu/pull/64. [Final-candidate quality run 48298084357](https://github.com/edwardparadise/Bambu/actions/runs/48298084357) completed successfully. Static/JavaScript/22 Studio job `148282698107` passes. Chromium job `148283099627` and WebKit job `148283099593` each report **137 passes, zero failures**, including all six card-layout widths. Both reports identify the exact tested merge-reference. Cross-engine job `148283099538` passes all **405 route/profile checks** on that same source. The independent audience workflow is correctly not triggered by these changed paths; its prior acceptance remains. PR production-file verification is skipped normally and runs on the automatic main-branch repeat.

PR #64 is observed merged at 19:11:06 Bangkok. Main promotion used the expected-head lease, with no force update.

The regression measures actual text-range rectangles and local heading overflow inside cards, plus arrow separation, image coverage, complete service links and responsive rows. This addresses the earlier gap: clipped content inside a card did not cause page-level overflow. Coverage includes 320, 390, 768, 1024, 1440 and 1920 px in Chromium/WebKit, in addition to the existing 45 routes across nine Chromium/WebKit/Firefox profiles. Physical-device testing is not claimed.

## Protected preview and actual rendering

Candidate 2 preview build `ba6887a2-382d-4a3e-9566-9b92a2f1ca3c` succeeded at 19:00:34.053 Bangkok. Deployment `f73b2b67-644e-42f1-bf30-f5a8da54a555` was created at 19:00:31.216672, tagged `75c2ac4`. The canonical protected preview host is unchanged.

The final candidate changes only the regression test and documentation from Candidate 2; a tracked-file comparison confirms every public file is identical. Actual Chrome inspection at a 1363 px viewport shows three 386.44 px cards above two 593.13 px cards, all 360 px high. Available heading widths are 327.16 and 533.84 px; every heading fits without local overflow. All five vector arrows display correctly at 20 px inside their 42 px circles. Each image retains cover fit and the gradient spans the full 360 px height. No stale swipe controls or page overflow remain. Keyboard Tab reaches the service links; the focused second card has a visible 3 px blue outline with 4 px offset and a complete gradient. Final Review Studio still loads; no choice was saved or reset.

The final test-corrected source `055ee536` also has a successful preview build: `240a0c16-d84a-4225-9869-e64c837fa5d8`, completed 19:06:40.509 Bangkok; deployment `31003392-7338-4487-8c12-b50245e4bc7a`, created 19:06:38.006711 and tagged `055ee53`.

## Production verification

The existing `bambu` main-branch build trigger deployed the exact tested source. No hosting target, paid resource, permission or Access setting changed.

| Evidence | Verified value |
| --- | --- |
| Production build | `2ba0496c-052c-4d44-838c-082dbbb0ea71`, success 19:12:02.100 Bangkok |
| Production deployment | `37c14951-3f96-466f-932f-fa86e9e13c0d`, created 19:11:57.231234 Bangkok |
| Active Worker version | `ca252eaf-e33e-491f-b2a1-fc2431ffb0cb`, number 685, created 19:11:56.247023 Bangkok |
| Traffic | 100% to the new version |

Actual public Chrome inspection at 1363 px confirms the two-row composition, all five complete headings, proportional full-frame images and all five vector arrows. Each heading's horizontal scroll width equals its available width: 327 px for the top row and 534 px below. Every rendered text range stays inside its card. There is no page overflow or obsolete swipe control. The public page was left open at `https://bambuinteriors.co.uk/approach#approach-title`.

Anonymous public preflight passes on both bare and www domains. Using the existing `tools/check_deployment.py` preflight and comparison functions, all three changed public files (`approach.html`, `approach-review-20261209.css`, `bambu-rhythm.js`) match the approved checkout byte-for-byte on **both domains: six successful comparisons**. No cookies, credentials or service tokens were supplied. Exact file hashes and release metadata are saved in `reviews/2026-12-09-review07-release-evidence.json`. An earlier ad hoc request returned HTTP 403/error 1010; it was not treated as successful evidence. The established deployment-check functions provide the successful anonymous comparison recorded here. No security configuration was altered for verification.

The automatic post-main repeat [48298959288](https://github.com/edwardparadise/Bambu/actions/runs/48298959288) also passes static/Studio (`148285792923`), Chromium (`148286128124`), WebKit (`148286128209`) and cross-engine (`148286128145`). Full production-file job `148288631418` is still running at this documentation checkpoint. Do not describe the historical Review 06 654-file result as a new full-file pass. The complete pre-release gates, exact active Worker version, actual public rendering and anonymous comparison of every changed public file have passed; the routine automatic full comparison remains separately observable.

The final documentation-only checkpoint changes no public assets and uses `[skip ci]` to preserve the deployed application. Future work should start from this release and preserve the same Studio namespace. The remaining routine verification action is to observe the post-main full-file job; team photographs remain dependent on the user supplying them.


## Rollback

Immediately preceding production application: `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb`. Deployment `b12942cc-f6da-4b25-ac89-b469201e7d6c` served Worker version `1d02a2b9-7e7c-4a4e-bad5-a8a0d012c4f7` at 100%. If the authorised correction requires rollback, restore that existing Worker version through the established release mechanism and verify the public site. Preserve current public/private access boundaries. Access rollback is a separate operation and is not part of this layout change.


## Subsequent full-file observation during Review 08

The previously running job `148288631418` has completed with failure for all 46 HTML files; non-HTML assets are absent from the mismatch list. Review 06 job `148270366266` failed with the same HTML list, so this predates the service-card correction. Focused anonymous requests using the unchanged checker identity return HTTP 200 and exact source bytes for `approach.html` (22,143) and unchanged `about.html` (10,854). The old checker conflates network/HTTP failures and body mismatches, so the precise CI-runner cause is not established. Review 08 adds safe response diagnostics without weakening exact matching or changing access. The six scoped Review 07 matches and actual production inspection remain valid; the post-main full-file job is not claimed to pass.


### Diagnostic outcome from Review 08

Review 08's bounded diagnostics on job `148304141816` identify HTTP 200 HTML with exactly 367 added bytes and a Cloudflare analytics-script marker absent from source in all three samples. This explains the sampled served-byte discrepancy; the other HTML paths were not individually classified. The strict CI check is not waived. Review 08 independently completes a fresh anonymous 654-file match and actual production verification, recorded separately in `RELEASE-REVIEW08-20261209.md`. No access/security change is needed for this content update.
