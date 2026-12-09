# Founder review 06 — Journal, Contact and public sharing

## Authorisation and starting checkpoint

Ed explicitly authorises implementation and production deployment of the three final review requests, delegates creative judgement, and asks to remove the website password/sign-in so friends can access the link without his password. No further production or scoped main-site access approval is required. Preserve private Preview Studio and Space protection, browser-local draft storage and original assets.

Start: main/review branch `59dbc77990b668bbc6b382497aff011f4024cde3`; deployed application `4f3532bd105eeeb0eb992bac66910be882539e80`, deployment `469cef54-edc2-4a38-b847-7e439797ff35`, version `55e63dbd-8847-4030-bae7-f7b76e01799b` at 100%. Exact review text is preserved in `2026-12-09-founder-review-06-submitted.txt`.

## Scope

- Journal: remove the visible illustrative-image reference and proportionally fill its image box without distortion.
- Journal opening: select an existing sketch that better expresses notes and ideas from the studio.
- Contact opening: select a strong existing planning/conversation sketch with colour similar to the current treatment.
- Deploy the tested changes to the main website and keep the same protected preview for further review.
- Open only the public main website to anonymous visitors; preserve preview/Worker and Space protections. Verify the actual Access destination semantics before changing the shared application.

## Implementation and verification

Implemented and verified in preview and production. Exact-candidate CI passed, production deployment succeeded and the authorised main-site public opening is complete. Full evidence is in `../RELEASE-REVIEW06-20261209.md`.

| Request | Implemented choice |
| --- | --- |
| Journal image | Remove the CSS figure badge on the Journal reception feature. Absolute inset positioning with `object-fit: cover` fills its existing frame proportionally. Existing image alt/metadata provenance and original asset remain. |
| Notes from the studio | Existing `/assets/studies/pencil-heroes/space-brief.webp` (380 × 337): a hand developing a drawn idea using a muted blue pencil on warm paper. Chosen after comparing the relevant existing process/study artwork, rather than making another asset. |
| Contact planning moment | Existing `/assets/process/outline-meeting-hd.webp` (1672 × 941): three faceless people discussing a plan, with restrained blue, bronze and terracotta details. Existing warm-paper blending and responsive composition remain. |
| Public access | Applied and verified one reversible update to the website Access application's domain/destinations: replaced the all-requests `worker` destination with `preview_worker` and an explicit protected base Worker hostname. Policy references, identities/settings and Space are unchanged. Before/after payloads are in `2026-12-09-public-access-change.json`; complete results are in `../RELEASE-REVIEW06-20261209.md`. |

Journal source/template generation and static audit pass (46 HTML, 74 CSS). Contact's original links, IDs and content are unchanged; both selected images decode at their declared sizes. No source JavaScript, Studio namespace, browser draft, original asset or unrelated application has changed. Actual served-page and deployment evidence is recorded below and in `../RELEASE-REVIEW06-20261209.md`.

Submission SHA-256: `c2a2630889a4530e0e703919db831031a12143ad99db9cbfb8c89233a5ea3846`.

## Exact candidate and protected-preview verification

Application `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb`, tree `3687c319ca462c78bbde2230802d1b4b00195269`, is in PR #63. Tested merge-reference `5ff40d50ca2769a43e1ed64a9fd3c53c538d5251` has the same tree. Quality run `48292758601` completed successfully for that exact candidate: static/22 Studio tests; Chromium job `148264579135` and WebKit job `148264579144` each 134/134 with zero failures; cross-engine job `148264578908` passes all 45 routes across nine profiles (405 checks). Both browser reports identify merge-reference `5ff40d50ca2769a43e1ed64a9fd3c53c538d5251`; physical-device testing is not claimed. The independent audience workflow is correctly not triggered because no files in its path filter changed; its existing Review 05 acceptance is unaffected.

Preview build `8b0a535a-2432-466f-bd50-60aed2a392b1` succeeded at 18:36:19.222 Bangkok on 9 December 2026. Deployment `ecb355c1-5816-4315-b034-8ffaf35f6105` was created at 18:36:16.624257. The existing stable preview hostname is retained.

Actual authenticated desktop inspection confirms the hand-and-pencil Journal opening, clear readable copy and no page overflow. The reception feature image decodes at 1500 × 844; both image element and frame measure 521.70 × 442.03 px with `object-fit: cover`. Its visual badge has computed content/display `none`. Screenshot inspection confirms full coverage without distortion. Contact shows all three faceless people discussing a plan, with small blue, bronze and terracotta accents and readable headline/copy; no horizontal overflow. No draft choices were saved, cleared or imported.

Cookie-free HEAD baselines immediately before the authorised Access change all redirect to Access (HTTP 302): bare domain, www, Journal, Contact, base Worker hostname, current review preview and Space. Redirect tokens/queries are deliberately omitted from records. At that pre-change baseline, public opening was not yet claimed.

## Completed production deployment and public opening

Production build `cfc1ef57-7e64-4ea0-8ffc-b6627509fdd0` succeeded for exact application `5f247cf` at 18:40:56.221 Bangkok. Deployment `b12942cc-f6da-4b25-ac89-b469201e7d6c` routes 100% to version `1d02a2b9-7e7c-4a4e-bad5-a8a0d012c4f7`. PR #63 is observed merged. Actual production Journal/Contact checks repeat the successful preview result.

The scoped Access change was applied at 18:41:30 Bangkok on 9 December 2026, preserving policy/settings and Space. Anonymous main/www/Journal/Contact now return 200; base Worker, current preview and Space still redirect to Access. Authenticated private Studio remains available and production Studio remains inactive. No password was shared and no browser draft was cleared. See `../RELEASE-REVIEW06-20261209.md` and the saved before/after payload for detailed verification and rollback.

### Review 06 complete anonymous deployed-file match

`python tools/check_deployment.py` completed with exit 0: **654 public files match the checkout** for application `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb`. No cookies or credentials were supplied, no mismatch was waived and exclusions were unchanged. This completes public served-file acceptance, separately from the passing CI/browser and Access-boundary checks. The final documentation-only checkpoint changes no application assets.
