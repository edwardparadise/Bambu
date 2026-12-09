# Founder review 05 — additional edits and portrait correction

## Receipt and scope

Received `Pasted text(8).txt`, SHA-256 `937855d7616500ff157491153880d1674d1bc62604c815d1a86bd565613bf150`. The exact submission is preserved in `2026-12-09-founder-review-05-submitted.txt`. It contains 102 DRAFT entries: the previous 81 entries are unchanged, followed by 21 additions. The earlier duplicate assessment applied only to `Pasted text(7).txt` and remains correct for that earlier file.

Ed also explicitly asks in chat for his Team photograph's background to be extended using CGI to fill the available space. The current 900-square image was contained inside a 3:2 charcoal-backed card. Signed-in inspection confirmed that the actual preview was serving the latest released source but lacked this edit. No browser draft was cleared or replayed.

Start from source checkpoint `cc0dcb163bd29a45b2345e6f3a65e6e4d721b2b7` on `review/founder-completion-audit-20261209`. These additions are for the existing protected review preview. The previous production approval covered Reviews 01–04; later Studio changes remain drafts. Keep production at its verified application `b79d4648211c60bfc494bb0680c14915fc2ccf92`, preserve existing Access and the stable `final-20261209` review namespace.

## Implementation mapping

| Entry | Request and intended result |
| --- | --- |
| 82 | Remove the black backing from “30 years”; retain Signature Blue lettering. |
| 83 | Use bronze for WHY BAMBU and preserve the existing surrounding background. |
| 84 | Replace the old workbook wordmark with the approved primary SVG on all six pages; preserve workbook wording and correct the download's inaccurate four-page label. |
| 85 | Remove the additional BAMBU/Cult partner masthead, retaining the shared BAMBU navigation/header and footer. |
| 86 | Lift the opening after that removal, match site Manrope typography and scale, use bronze for its kicker and remove the red line. |
| 87 | Apply supplied intro wording with Bambu capitalisation. |
| 88–89, 92 | Remove the duplicate Start the conversation and Explore the furniture actions. |
| 90 | Remove the repeating Furniture with character paragraph. |
| 91 | Redesign six benefit cards with varied restrained brand surfaces and accessible hover/focus treatment; respect reduced motion. |
| 93 | Bronze setting filters with a real selected state; All settings must lose its selected styling when another setting is chosen. |
| 94 | Match setting typography and rounded action shapes to the site; align View products with the heading and image's right edge where space allows. |
| 95 | Remove the whole secondary enquiry/contact section and associated handlers. |
| 96–97 | Apply Bambu wording in the partner team introduction and Tequila description. |
| 98–100 | Remove Discuss your reception/meeting room links and reconcile all links to the deleted brief destination. |
| 101 | Remove every Add to brief/shortlist control and associated storage/form logic, retaining the existing product gallery and supplier destinations. |
| 102 | Enlarge the timber-screened workplace photograph `03.jpg`. |
| Chat addition | Add the wide CGI-extended office portrait, filling the existing 3:2 Team frame. Keep the original asset and both Studio alternatives. See `../ARTWORK-ED-PORTRAIT-20261209.md`. |

## Verification and deployment

Implementation and verification are complete in the protected preview. Production and Access remain unchanged. No messages or enquiries were sent.

## Verified protected-preview checkpoint

Application `4f3532bd105eeeb0eb992bac66910be882539e80`, tree `580a64bce328abd129b0f01b320e5a4dde287e5f`, is saved in draft [PR #62](https://github.com/edwardparadise/Bambu/pull/62). The tested PR merge-reference `9a937a653d82c8d2fda1e0f8863803d732cb1047` has exactly the same tree.

Existing protected-preview build `2b8844bc-c676-4c44-86d6-a57384564187` succeeded for that exact application at 18:02:51.500 Bangkok on 9 December 2026. Deployment `1625e8b0-42a5-484a-97ab-ec84529a9aea`, tag `4f3532b`, was created at 18:02:48.932456 Bangkok. Canonical host remains `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev`, with `?review=1` for Studio.

| Check | Result |
| --- | --- |
| Quality workflow `48287270615` | Completed / success |
| Static job `148245195158` | Journal/static/JavaScript/22 Studio checks pass |
| Chromium job `148245531500` | 134 checks pass; zero failures |
| WebKit job `148245531207` | 134 checks pass; zero failures |
| Cross-engine job `148245531065` | 45 routes × nine profiles = 405 successful route checks |
| Audience workflow `48287270441`, job `148245193504` | All 12 cases pass |
| Actual hosted Team | New wide asset decodes at 1536 × 1024; cover fit fills the observed 368 × 246 card. Screenshot confirms no dark side strips or page overflow. |
| Actual hosted Studio | Loader query `final-20261209-review05`; Ed’s extended and original portrait both appear as named options. Selecting the editor creates no draft. QA count remains zero. |
| Actual hosted Cult | Shared shell, no inner partner masthead, no form/Add controls/dead brief links; six distinct benefit surfaces, bronze filters and actual Reception selection/product navigation confirmed. |
| Cult layout | Enlarged hero is 1198 × 665 in the inspected desktop view. Headline computes to Manrope, 81.78 px; bronze kicker is exact `#B89B68`. Each overview action is vertically centred with its heading and right-aligned to its image. No horizontal page overflow. |
| Actual hosted homepage | “30 years” is `#29AAE1` with transparent backing and zero padding; WHY BAMBU is `#B89B68`. |
| Actual workbook download | Updated `?v=review05` link successfully downloads. Source PDF’s six pages have been inspected with unchanged full wording and correct vector logos. Download success is not a downloaded-byte hash comparison. |

Browser screenshot and desktop interaction observations are separate from the automated emulated viewport checks; no physical-device test is claimed. No new browser import was attempted after the previous upload-permission denial. No saved user review was reset, imported, overwritten or cleared. The review tab is left on `/team?review=1`, with Ed’s image editor selected for comparison.

Production remains deployment `8246157f-6ad6-484d-9d35-6331611cd2ba`, Worker version `0dbba180-cac3-4dac-b153-daaea4cf46a4` at 100%, from the earlier application `b79d464`. It was checked again after this preview update. Main remains `cc0dcb1`; no production or Access changes were made. Preview changes await Ed’s review and a subsequent release decision. Nico/team photography and the unanswered public-opening approval remain follow-up items.
