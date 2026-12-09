# Founder review 07 — readable Approach service cards

## Authority and starting checkpoint

On 9 December 2026, Ed reported that the five service-card headings on `/approach` were clipped, supplied a screenshot, suggested two rows with suitably sized image boxes, and delegated an alternative design if preferable. He explicitly authorised deployment once the correction was complete. The exact request is preserved in `2026-12-09-founder-review-07-submitted.txt`; no further approval is needed for this scoped correction and its tested production release.

The verified starting point for both `main` and `review/founder-completion-audit-20261209` is `9ab63fd60797a9d58f6388867bfdadf6c04835db`. The currently deployed application is Review 06, `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb`. Its production deployment is `b12942cc-f6da-4b25-ac89-b469201e7d6c`, serving version `1d02a2b9-7e7c-4a4e-bad5-a8a0d012c4f7` at 100%; retain these references for content rollback.

The main bare/www website is already public following Review 06. This layout correction does not require an Access change. Keep Preview Studio, the base Worker hostname and Space private, retain the stable final-review namespace, and preserve all browser drafts and original assets.

## Submitted evidence

| Field | Value |
| --- | --- |
| Page and section | `/approach`, “One team, built around your brief.” |
| Attachment | `image(20261209-114029).webp` |
| Materialised attachment path | `/workspace/scratch/459037f92f77/upload/image(20261209-114029).webp` |
| Persistent attachment identifier | `libfile_70508e671c4c81918c5a70fff3c5e363` |
| Attachment SHA-256 | `ad6719b4d82a47120b497675ec5ce74ed36de2fd4a9d0bb2386346269f72a838` |

The screenshot shows all five image cards in one narrow row, oversized inset headings extending beyond their cards, and obsolete “EXPLORE / SWIPE” controls. Actual production inspection at a 1363 px viewport reproduced the defect: each card was about 224 px wide, each heading had only about 116 px of available width, and heading scroll widths ranged from 183 to 224 px. The page itself did not need to overflow for text to be clipped inside an individual card.

Exact submission SHA-256: `5ec7eeadbfbc2eee2b246bce33e1c149f62e623e5bd9742c1195be812120b989`.

## Cause and design decision

Several older presentation layers were applying incompatible rules to the same directory. `bambu-rhythm.js` still enhanced the Approach service grid as a horizontal rail, adding rail classes, swipe controls, keyboard handling and swipe instructions. Its high-specificity CSS applied column flow, fixed dimensions and clipping. Later directory and photographic-card styles restored a different layout without fully removing the rail model.

Inherited padding on the heading and category label further reduced the available text width, in addition to the card's own padding. The intended photographic readability gradient also inherited the height and transform of an older three-pixel animated underline, so its coverage was unreliable.

The selected correction gives all five services an ordinary responsive grid. Desktop has three cards in the first row and two wider cards in the second. At 640–1099 px there are two columns; at 639 px and below there is one column. Card headings remain in normal document flow, with content-driven height, reset text padding and a separate reserved area for the arrow. Images fill their frames proportionally with `object-fit: cover`. The gradient covers the card, and keyboard focus remains visible. All five approved images, headings and destination links are retained.

## Candidate implementation

| File | Scoped change |
| --- | --- |
| `approach-review-20261209.css` | Final Approach-only grid, card sizing, text spacing, arrow area, gradient and focus rules. |
| `approach.html` | Cache-query updates for the revised stylesheet and rhythm script. |
| `bambu-rhythm.js` | Stop enhancing Approach services as a rail; retain the separate Innovation rail. |
| `tools/test_editorial_sitewide.py` | Add per-card text geometry and responsive-layout regression checks. |

No security configuration, Studio storage key, draft choice or unrelated application is changed by this candidate.

## Verification checkpoint — release acceptance pending

At this checkpoint, local Journal publishing consistency, the static audit, JavaScript syntax, Python compilation and diff checks pass. The static audit covers 46 deployed HTML pages and 74 stylesheets. All 22 Studio integration tests pass with exit 0. Independent review of the application and regression-test diff found no blocker.

The new regression checks all five complete titles and their original links, rendered text-line containment, local text-box overflow, arrow overlap, card overlap, image coverage, arrow visibility, absence of obsolete swipe controls and the expected responsive row counts. It runs in the existing 390, 768 and 1440 px route checks and adds focused 320, 1024 and 1920 px cases. The expected browser result count is 137 per engine, compared with the previous 134. Focused cases also verify that each card link can receive keyboard focus.

The old production measurements would fail the new local-overflow criterion even though the earlier whole-page width check passed. This specifically addresses the gap that allowed the reported defect through preview acceptance.

Exact candidate commit and tree, pull request, CI results, protected-preview rendering, production deployment and live verification are **pending**. Do not infer release success from the local source checks. Record those results before declaring this review complete. The existing production build workflow and the exact tested source must be used; preserve separate content and Access rollback records.


## Candidate 1 hosted inspection and icon correction

Candidate `908cd4abb239da8f8d716f3866d0834ce069856a`, tree `05205a5853f7cb9e281271fa0c340e6efe99851f`, is in PR #64. Protected-preview build `db0980d3-7a5e-409d-8ffc-a3f3b2c17fa8` succeeded at 18:57:49.773 Bangkok; deployment `51520df2-79c1-4116-a1d2-75c971605ae7` was created at 18:57:47.868844. Actual hosted Chrome inspection at 1363 px confirms three 386.44 px cards above two 593.13 px cards, all 360 px high. Titles now have 327.16 or 533.84 px available; every heading scroll width equals its available width and all rendered lines fit. The image gradient covers the full 360 px card; no page overflow or obsolete swipe controls remain. Final Review Studio still loads, and no choice was saved or reset.

Visual inspection also found four diagonal arrow characters displaying as missing-glyph squares. Candidate 2 replaces the five card-arrow characters with equivalent inline vector icons, keeping the same directions and decorative semantics. This avoids reliance on the display font's symbol coverage. The stylesheet query is `review07b`. Candidate 1 source/browser results do not constitute final-candidate acceptance; rerun exact-candidate CI and inspect the updated hosted icons before release. Production remains Review 06 until those gates pass.
