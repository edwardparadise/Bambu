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

Implemented, pending exact candidate CI, hosted visual acceptance, production deployment and the authorised Access change.

| Request | Implemented choice |
| --- | --- |
| Journal image | Remove the CSS figure badge on the Journal reception feature. Absolute inset positioning with `object-fit: cover` fills its existing frame proportionally. Existing image alt/metadata provenance and original asset remain. |
| Notes from the studio | Existing `/assets/studies/pencil-heroes/space-brief.webp` (380 × 337): a hand developing a drawn idea using a muted blue pencil on warm paper. Chosen after comparing the relevant existing process/study artwork, rather than making another asset. |
| Contact planning moment | Existing `/assets/process/outline-meeting-hd.webp` (1672 × 941): three faceless people discussing a plan, with restrained blue, bronze and terracotta details. Existing warm-paper blending and responsive composition remain. |
| Public access | Prepared one reversible update to the website Access application's domain/destinations. Replace the all-requests `worker` destination with `preview_worker` and an explicit protected base Worker hostname. Simply deleting bare/www would not open the site because the old Worker destination covers custom domains too. Keep policy references, identities/settings and Space unchanged. Before/after payloads are in `2026-12-09-public-access-change.json`; no mutation has yet occurred. |

Journal source/template generation and static audit pass (46 HTML, 74 CSS). Contact's original links, IDs and content are unchanged; both selected images decode at their declared sizes. No source JavaScript, Studio namespace, browser draft, original asset or unrelated application has changed. Actual served-page and deployment evidence will be added after verification.

Submission SHA-256: `c2a2630889a4530e0e703919db831031a12143ad99db9cbfb8c89233a5ea3846`.
