# Founder website review 03 — 9 December 2026

Status: implemented, saved and deployed to the existing protected preview as `531e58ea3521961d19502f6cde4c94594f85fe20`; focused desktop checks complete. Production deployment requires separate approval. Receipt checkpoint: `15ac8951691b3d19d4349d048bd00b01632cb7e2`; preceding Review 02 application: `1370618266903159727a2b144443ef6aebe21a77`.

The exact cumulative submission is preserved in [2026-12-09-founder-review-03-submitted.txt](2026-12-09-founder-review-03-submitted.txt). It contains 77 entries: the first 32 repeat Reviews 01/02 and the remaining 45 are mapped below. Previous artwork, audience choices and browser-local review history remain intact except where the newer service clarification explicitly supersedes earlier wording.

## New-entry implementation mapping

| Entries | Page / request | Implementation |
| --- | --- | --- |
| 33–34 | Homepage WHY BAMBU and 30 years | Exact uppercase source heading. Signature Blue `#29AAE1` highlights “30 years” on a small charcoal backing for readable contrast. Remaining founders sentence unchanged. |
| 35–37 | About grouping, caption and Cult image | Put site leadership and both workshop paragraphs together beside one site-coordination image; stack them on narrow screens. Remove the requested caption. Use a real official Cult showroom photograph, with provenance below. |
| 38–44 | Team intro and four plus controls | Apply supplied introduction. Ed, Nico, Tequila and Anna descriptions appear on plus hover/focus, pin on click/tap, close on second activation or Escape. Portraits, existing descriptions and Anna’s role remain. Other team cards unchanged. |
| 45–49 | Project accounts, introduction and caption | Havas, SAGA and MSCI full accounts and locations match the homepage. Remove the SAGA photo paragraph; keep truthful image descriptions. Introduction uses supplied capabilities wording with London’s punctuation. Synchronise short relevant-project summaries and neutral metadata/fallback wording. |
| 50–51 | Services images | Use existing high-quality Havas glazed walkway photograph for fit-out; materials image for workplace design. Original assets retained. |
| 52–60, 65 | Service project copy and removed notes | Use the requested shorter MSCI scope and SAGA scope with Licence to Alter support. Remove specified visible previous-role/programme notes and decorative captions. Apply the same relevant-project wording to equivalent occurrences, including commercial fit-out. |
| 61–62 | Withdraw Maintenance & aftercare | Remove service page, navigation, sitemap entry and service promises. Keep ordinary handover, commissioning, warranties and agreed completion/snagging responsibilities. Three exact old routes redirect temporarily to Services. Use the supplied specialist-support paragraph. |
| 63 | Cult page integration | Apply shared BAMBU header, footer, typography and Preview Studio. Keep approved imagery, 21 products, filters, shortlist and local enquiry preparation. Attribute Cult’s people/services clearly and make project-specific benefits subject to quotation/scope. Remove duplicate footer review widget and embedded legacy font. No enquiry is transmitted. |
| 64 | Approach workplace image | Original choice already matches; no change. |
| 66 | Two early-decision cards | Remove the white-box image and rebalance as two compact text cards without a blank image slot. |
| 67 | Approach resource hover | White text on slate for hover, focus and active states, including child labels; calculated contrast about 9.90:1. |
| 68–69 | Open Book Thinking | Remove deleted discussion caption and its illustration panel; compact two-column text composition on warm paper with a bronze rule. Preserve substantive commercial wording. |
| 70–73 | Audience page images | Occupiers → materials; Landlords → Cat A; Operators → furniture. Entry 73 targets the Agents card but explicitly requests the homepage Operators image: follow that literal selection, so Agents also uses furniture on this page. The homepage Agents footer-lounge choice remains unchanged. |
| 74–77 | Introducing Bambu Journal article | Correct obvious typing errors in the supplied Ashford workshop/furniture-support account. Apply Bambu capitalisation to title/lead. Closing paragraph already matches. Synchronise editorial sources, generated index/article and RSS without changing dates or unrelated posts. |

## Superseding decisions and factual boundaries

The later explicit statement “we dont provide maintenance and aftercare” overrides the repeated earlier homepage maintenance paragraph in this cumulative file. Do not restore that paragraph from Review 02. Normal project completion and handover remain in scope; do not market an ongoing maintenance service.

The requested detailed-project introduction and removal of visible previous-role notes supersede the earlier homepage-only presentation rule. This is a presentation decision, not new evidence that historical contracts originated with BAMBU. Preserve historical provenance in repository records, truthful building-reference image alt text and the restriction against accessing or reusing former-employer confidential information. The SAGA reference photographs do not become documentary photographs of the described meeting-room works merely because their visible caption was removed.

Unchanged/original choices are not new redesign instructions. Do not reset Studio storage. Source fingerprints continue to protect updated defaults from stale drafts, and unmatched items remain exportable.

## Cult showroom image provenance

- Official source page: <https://www.cultfurniture.com/pages/showroom>.
- Observed official image URL: <https://www.cultfurniture.com/cdn/shop/files/SHOWROOM-LRG-WEB_579cf333-fa69-4045-9c5c-ded83678e9a2.webp?v=1739526115&width=1340>.
- Downloaded through the rendered official image using the browser’s media-download function, after visually checking the real Cult storefront and window displays.
- Local asset: `assets/visuals/cult-showroom-reference.jpg`, 1340 × 1340, 548,361 bytes. Returned bytes are JPEG despite the source URL’s `.webp` suffix; the local extension reflects the actual format. No creative image edit or fabricated showroom is used.
- SHA-256: `e45489f529e3e2ee11889512201192784ae8ddb8a74a32f8e0a0c191ccb4c4cc`.
- Added to the Studio image choices alongside the Havas walkway. Source and existing asset options remain available.

## Verification at source checkpoint

The existing 19 Studio integration tests pass after the catalogue/suggestion changes. Team source/DOM checks cover plus-only hover entry, pointer movement into the description, profile exit, focus, pin/unpin, touch-event entry, Escape and ARIA state. These are source/DOM checks, not physical-device acceptance.

The stale Journal template has been reconciled with the approved current shell. `python editorial/publish.py --check` passes after the requested text updates, resolving the previously recorded generation mismatch. The retired service must stay absent from the sitemap generated by these sources.

Final exact commit, protected-preview build and rendered acceptance are recorded below. Broader release gates remain in `../TESTING.md`; production approval is separate.

The full static audit has 51 remaining baseline issues and no new errors (baseline 54). Three earlier failures are resolved: the Journal-generation mismatch and two missing shared Cult shell resources. Source checks across 43 changed HTML pages pass for 284 images, 306 IDs and ARIA targets. See `../TESTING.md` for the exact comparison and limits.

Cult’s local enquiry now also fails closed if JavaScript does not initialise: submit is disabled until all handlers are ready, local controls have no submission names, and native validation is checked before rendering. Focused checks verified zero FormData fields, no enabled fallback submission, invalid-input rejection, safe text rendering and no enquiry network/storage operations.

## Verified protected deployment and desktop review

The first Review 03 application `86c5a58b55334045e7f537d4962e7b2db3ebef2a` matched checked tree `a49ca71c31648d446257926205db35ee82d1c074`. Build `febf6c73-c78b-4e55-878b-f203f948a627` succeeded; deployment `66a11107-e70a-4a5c-b1ec-4695a6860f39`, tag `86c5a58`, was created at 15:59:27 Bangkok on 9 December 2026. Authenticated desktop checks passed for the changed page layouts and controls. Inspection found an inherited homepage `strong` rule making the new emphasis too large; it was corrected without changing the wording or palette.

The final application `531e58ea3521961d19502f6cde4c94594f85fe20` matches tree `1c36b9d72cde61dd52aa92999e669c81675ca2eb`. Build `36cf8624-8341-48af-b290-518c90674639` succeeded for that exact commit. Deployment `0909d7b0-90a8-401c-be2b-b3d0018f6e67`, tag `531e58e`, was created at 16:11:33 Bangkok; build completed at 16:11:36. Live computed styles confirm the final homepage query `founder-review-20261209e`, inline emphasis, inherited 17.524 px font, approximately 81.66 px highlight width and Signature Blue on charcoal.

Canonical protected preview: `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev`, with `?review=1` for the Studio. Team mouse/keyboard behaviour, About photo/grouping, Approach layout/contrast, Services images, all three old-service destinations, complete project tabs, audience images, Journal text and Cult shell/Studio/filter/shortlist/local brief preview were verified in the actual desktop browser. See `../TESTING.md` for the detailed acceptance table.

No production or Access change, outgoing enquiry, QA Studio choice or draft reset occurred. Physical-device/touch, cross-engine, actual browser review-file transfer, 51 existing baseline audit issues and Cult asset optimisation remain separate release work. The follow-up commit containing these deployment records is documentation only; the deployed application remains `531e58e`.
