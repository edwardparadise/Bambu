# Review 08 audience refinements — 9 December 2026

## Request and result

Ed requested the existing footer photograph for Occupiers, removal of the four small legacy captions and livelier audience images. The two supplied screenshots identify the separate Who we work with route. Occupiers now uses the exact footer lounge at 50% 59%; Landlords keeps the Cat A office and Operators the curved-seating lounge. Agents uses the existing marble lift lobby, making all four photographs distinct. Four figcaptions are removed from the markup, with descriptive alt text and all substantive copy and destinations retained.

Each fixed rounded image frame clips a gentle 1.04 scale, 1.03 brightness and 1.04 saturation response over 700 ms. Fine-pointer hover and existing-link keyboard focus receive equivalent feedback. Reduced-motion visitors get still photographs; no autoplay, artificial click target or new JavaScript is added. Homepage choices, original assets, Access and final Studio storage are unchanged. The request supersedes the previous duplicate-image selection on this route only. The full request, screenshot identifiers and image provenance are in `reviews/2026-12-09-founder-review-08.md`.

## Source, authority and acceptance

The latest “also” request continues Ed's expressly authorised final-update deployment sequence. Starting checkpoint: `2acd9927dab7d676399d55026591ae813f9dabe9`. Application: `234b7dc2da761398b363cea2dc85ae332d6fca05`. Tree: `218d6fcaff0d99a55fb8c13dd6ae7891e45a6afb`. PR #65 merge reference `efb5e5d64ba4de3a7564424763b82f5c89f2ba44` has that identical tree. [PR #65](https://github.com/edwardparadise/Bambu/pull/65) is observed merged at 19:36:36 Bangkok after main promotion with the expected-head lease and no force update.

[Quality run 48302353883](https://github.com/edwardparadise/Bambu/actions/runs/48302353883) passes every applicable pre-release gate:

| Check | Job | Result |
| --- | --- | --- |
| Journal, structure, JavaScript and Studio | `148297692723` | Pass; 22 Studio cases |
| Chromium | `148298071860` | 137/137 pass, zero failures |
| WebKit | `148298071972` | 137/137 pass, zero failures |
| Cross-engine responsive | `148298071876` | 405 checks pass: 45 routes × nine profiles |
| PR production-file verification | `148300422771` | Skipped as designed; this runs on main |

All four executed checkout logs and both browser JSON reports identify the tested merge reference. The existing route acceptance checks four audience cards/images and all four destinations, image decoding/dimensions and responsive layout. Local Journal/source and static checks pass (46 HTML, 74 CSS), all 22 Studio integration cases pass, and source inspection confirms four valid distinct images, correct intrinsic sizes and unchanged copy/links. Independent read-only CSS/accessibility audit found no blocking issue. No new cosmetic implementation tests were added. The separate homepage audience workflow is correctly not triggered by these paths.

## Protected preview and actual rendering

Protected preview build `b975e735-ef01-4527-b26a-4a5eacb7750e` succeeded for the exact application at 19:31:31.495 Bangkok. Deployment `652e3d1b-7d64-42aa-a910-1b7105b3b731` was created at 19:31:28.130195, tagged `234b7dc`.

Actual Chrome at 1363 px shows all four photographs decoded at their declared dimensions, zero legacy captions, correct crops and no page overflow. Image frames are 571.78/571.80 × 395.27 px. Normal-motion pointer feedback is observed; keyboard Tab reaches the Landlords link with a visible 2 px outline and the image reaches scale 1.04, brightness 1.03 and saturation 1.04 without moving its frame. Both image rows are visually inspected. Final Review Studio loads and no choice is saved or reset. CI covers responsive emulation; no physical-device check is claimed.

Preview: `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev/who-we-work-with?review=1`.

## Production verification

The existing main-branch build deployed the exact tested source; no hosting target or permission changed.

| Evidence | Verified value |
| --- | --- |
| Production build | `fa37d8e9-17a9-42a6-bf95-cefd2bd56881`, success at 19:37:24.982 Bangkok |
| Deployment | `89819f69-42f2-4b42-9531-c9d67350b4cc`, created at 19:37:20.627537 Bangkok |
| Active Worker version | `b9eb557d-7481-40b8-8fcd-09bdfa4d38f6`, number 686, created at 19:37:19.905599 Bangkok |
| Traffic | 100% to that version |

Actual production inspection verifies the stylesheet query `audience-review08-20261209`, all four distinct decoded photographs, proportional cover fill, the deliberate Occupiers crop, absent captions and no horizontal overflow. Keyboard Tab reaches Agents with a visible outline and its image scales to 1.04 within its frame. Both rows are visually inspected. Production has no Studio script or controls. The public page is left open at `https://bambuinteriors.co.uk/who-we-work-with`.

The unchanged `python tools/check_deployment.py` has completed with exit 0: **654 public files match the checkout**, anonymously, for the exact deployed application. Both changed files (`who-we-work-with.html` and `style.css`) also match www byte-for-byte. No cookies, credentials, request-identity changes, relaxed comparisons or access changes were used. The source hashes and check evidence are in `reviews/2026-12-09-review08-release-evidence.json`.

The routine post-main repeat is run `48303361105`. Static/22 Studio (`148301233200`), Chromium 137/137 (`148301691360`), WebKit 137/137 (`148301691310`) and cross-engine 405 (`148301691222`) all pass on the promoted application SHA. Its complete-file job `148304141816` failed after 15 attempts at 19:44:13 Bangkok, leaving all 46 HTML files pending while the other 608 public files matched. The successful complete comparison above is the current anonymous workspace-run result; the GitHub push run is not green. The new bounded diagnostics establish added Cloudflare analytics markup in the three sampled runner responses, as detailed below.

## Inherited deployment-check diagnostics

Review 07 post-main job `148288631418` failed for all 46 HTML files, matching the preceding Review 06 job `148270366266`. Non-HTML assets matched. Focused current anonymous requests using the unchanged checker format returned exact HTTP 200 bytes for `approach.html` and `about.html`. The previous checker discarded the distinction between HTTP/network errors and unequal bodies.

This release retains exact-byte acceptance, the preflight, request identity/URL, 15 retries and failure exit while adding safe metadata for at most three final failures. No extra requests, response excerpts, tokens or security changes are introduced. Focused mock verification covers exact success, byte mismatch, HTTP 403/error 1010, the custom 404 exception, network errors, query/token redaction, the bounded diagnostic sample and unchanged failure exit; Python syntax passes. The completed job now reports HTTP 200, text/html, no content encoding and the expected canonical bare-domain paths for all three samples. Each response contains the Cloudflare analytics-script marker, absent from its source, and is exactly 367 bytes longer:

| Sample | Source / received bytes | First differing byte |
| --- | --- | --- |
| `about.html` | 10,854 / 11,221 | 10,840 |
| `agents.html` | 7,259 / 7,626 | 7,244 |
| `approach.html` | 22,143 / 22,510 | 22,128 |

No sampled response has an Access, challenge or error 1010 marker. This establishes additional edge analytics markup in the three sampled responses; the other 43 HTML mismatches are consistent with this pattern but are not individually classified. The precise sample hashes and safe metadata are preserved in the JSON evidence. The independent complete 654-file anonymous match remains valid for the responses received in that environment.

This is a documented limitation of the strict CI served-byte comparison, not evidence of a broken audience page. The check remains failing rather than silently ignoring markup. No analytics, security, cache or request-identity setting was changed, no mismatch was waived and no broad test rerun is needed for the completed image task. A separate checker maintenance change can explicitly validate an observed provider-added analytics block while retaining exact validation of the underlying document; it must not strip arbitrary scripts or accept other body differences. That maintenance is outside this content release.

## Rollback and continuity

Immediately preceding application: `055ee53665fa1fbdf19a69ad3d57ebe293605728`. Production deployment `37c14951-3f96-466f-932f-fa86e9e13c0d` served Worker version `ca252eaf-e33e-491f-b2a1-fc2431ffb0cb` at 100%. Restore through the existing verified release mechanism if authorised and needed. Keep main public and Preview Studio/Space private; no Access rollback is part of this image change.

The stable `final-20261209` namespace and original assets remain. Future content choices remain drafts until supplied and authorised. Nico/team photographs are still dependent on supply. The final documentation-only checkpoint changes no public application file and uses `[skip ci]`.
