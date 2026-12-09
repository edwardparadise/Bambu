# Review 05 production release — 9 December 2026

## Explicit founder approval

Ed's latest instruction is: “Make it live replace the existing website and DEPLOY”. This explicitly authorises production release of the checked Review 05 version, including the 21 additions and CGI-extended Team portrait. It supersedes the prior draft-only status for this exact review. Do not ask for this production approval again. Existing Access/security settings were not changed; the earlier separate public-opening decision remains unresolved.

## Exact application and pre-release acceptance

Released application: `4f3532bd105eeeb0eb992bac66910be882539e80`, tree `580a64bce328abd129b0f01b320e5a4dde287e5f`. Tested PR merge-reference `9a937a653d82c8d2fda1e0f8863803d732cb1047` has the same tree. The subsequent preview checkpoint `056598f764f8cbc303f9c8238ca1bdad064d5ae2` changes only nine excluded Markdown files; no deployed assets differ.

[Quality workflow 48287270615](https://github.com/edwardparadise/Bambu/actions/runs/48287270615) and [Audience workflow 48287270441](https://github.com/edwardparadise/Bambu/actions/runs/48287270441) completed successfully: static/22 Studio checks, Chromium/WebKit 134/134 each, 405 route/profile checks and 12 audience cases. Actual protected-preview checks and successful workbook download are recorded in `reviews/2026-12-09-founder-review-05.md`. An independent read-only release audit verified the application/test-tree equality, documentation-only checkpoint, portrait/workbook/submission hashes, retained product content and safe ancestry; no material source blocker was found.

## Verified production deployment

Main was fast-forwarded from `cc0dcb163bd29a45b2345e6f3a65e6e4d721b2b7` to the exact tested application using an expected-head lease and no force update. The existing verified production trigger follows `main` and runs `npx wrangler deploy` for Worker `bambu`.

| Evidence | Verified value |
| --- | --- |
| Trigger | `9e2352e5-b87d-46f4-94b8-3b7b81cdbc62` |
| Production build | `48fb1597-5139-420c-b1b8-e19a60203b66` |
| Build source | `4f3532bd105eeeb0eb992bac66910be882539e80` |
| Build result | Stopped / success, 18:24:17.610 Bangkok |
| Active deployment | `469cef54-edc2-4a38-b847-7e439797ff35` |
| Deployment created | 18:24:14.552766 Bangkok |
| Active Worker version | `55e63dbd-8847-4030-bae7-f7b76e01799b`, version 683 |
| Version created | 18:24:14.230017 Bangkok |
| Traffic | 100% to the new version |

All times above are 9 December 2026. The final documentation-only checkpoint preserves this deployed application and does not request another asset release. Review Studio remains at its existing protected host and `final-20261209` namespace; existing choices are untouched.

## Actual production browser verification

The existing authenticated cloud-browser session loaded the main website after deployment. The observed post-navigation URLs were `https://bambuinteriors.co.uk/team`, `https://bambuinteriors.co.uk/furniture-partnership`, `https://bambuinteriors.co.uk/?review=1` and `https://bambuinteriors.co.uk/`.

| Check | Observed result |
| --- | --- |
| Team portrait | `/assets/people/ed-paradise-office-wide-v1.webp` loads fully at 1536 × 1024. `object-fit: cover` fills a 368.47 × 245.64 px card; screenshot shows the extended office background without dark side strips. |
| Cult page | Shared header/footer, revised opening, site Manrope typography, no secondary form, no Add to brief controls and no dead `#brief` links. |
| Cult interaction | View reception products selects Reception, deselects All settings and shows three reception pieces with supplier links. |
| Homepage emphasis | “30 years” computes to `rgb(41,170,225)` (`#29AAE1`), transparent background and zero padding; WHY BAMBU is `rgb(184,155,104)` (`#B89B68`). |
| Homepage content | Approved audience/project/process wording and the current workbook link are present. Shared script query is `review05-20261209`. |
| Workbook link | Production links to the corrected PDF with `?v=review05`. The same application PDF's six pages and actual preview download were verified before release; no production downloaded-byte hash comparison is claimed. |
| Production isolation | Even with `?review=1`, no Studio script or Preview Studio/Copy brief/Save review controls mount. |

The production homepage was left open as the deliverable. The protected preview remains available for further draft tweaks; no user storage was read, imported, reset or cleared. Existing Cloudflare Access remains active: authenticated content deployment is verified, public opening and unauthenticated byte comparison are not claimed. Physical devices and the previously denied optional browser import remain outside the verified scope.

The automatic post-main quality run [48290876755](https://github.com/edwardparadise/Bambu/actions/runs/48290876755) has passed static/Studio job `148257719398`, Chromium job `148258107230` and WebKit job `148258107267`. Cross-engine job `148258107281` was still in progress at this checkpoint. These repeat the already-passing exact-application gates; anonymous deployment comparison remains subject to the existing Access sign-in boundary.

## Rollback and follow-up

Previous application: `b79d4648211c60bfc494bb0680c14915fc2ccf92`. Previous production deployment: `8246157f-6ad6-484d-9d35-6331611cd2ba`. Previous Worker version: `0dbba180-cac3-4dac-b153-daaea4cf46a4`, which served 100% before this release. Preserve these references and the earlier historical rollback in `RELEASE-20261209.md`.

Nico/team photographs and later final-round choices remain follow-up work. Later Studio choices are drafts and need a future release decision. Any approved public opening must preserve private preview coverage; do not remove or bypass the shared Access application without an approved, verified plan.
