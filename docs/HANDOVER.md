# Website handover

## Verified checkpoint — 9 December 2026

**Branch:** `review/founder-completion-audit-20261209`. **Deployed application commit:** `1370618266903159727a2b144443ef6aebe21a77`. **Exact checked tree:** `2c04bb6a9379abc268008e0132b4f4e5a914cfb5`. This handover is a documentation-only follow-up to that application commit. Previous deployed application: `54e8c00eb92a3a8c6d61017a683c496817a54bb3`; previous documentation checkpoint: `9cbf49decd17760dceb40180b9e019769491c779`. Original history and assets remain preserved.

## Current result

The preview studio supports safe wording edits, image/background choices and local raster uploads, graphic/section treatments, footer choices, a dedicated homepage word-list editor, alternatives, requests, chosen states, original comparison, undo and portable device-local drafts. See `PREVIEW-STUDIO.md`. The studio's JavaScript and persistence logic were not changed in this batch.

Both submitted reviews are incorporated in the protected preview. `reviews/2026-12-09-founder-review-01.md` preserves the first twenty entries. The cumulative second submission repeats those twenty and adds twelve, preserved in `reviews/2026-12-09-founder-review-02.md`; eleven new entries require changes and the Feasibility phrase already matches.

Review 01 remains intact: audience copy/capitalisation and link labels, materials for Occupiers, furniture for Operators, the active footer lounge photograph for Agents, three Havas paragraphs, and the Approach nose-outline illustration. The fully faceless and earlier illustration options remain available. Original links and assets are preserved.

Review 02 adds the friendly start-up homepage introduction, three-paragraph SAGA and MSCI accounts, Havas location `KING’S CROSS PANCRAS SQUARE`, MSCI location `10 Bishops Square London`, and four process wording changes. It removes the requested SAGA photo paragraph while preserving truthful image descriptions and detailed experience-page career/photo context. Historical homepage-only wording authorisation and project provenance are recorded in the review and decisions files.

The existing `workshop-story-v1.webp` is larger in the homepage process section: desktop grid columns are 40/60, the 3:2 image frame uses right-centred cover fit, and the stacked layout no longer caps image height at 280 px. The asset is unchanged. The refreshed stylesheet query is `founder-review-20261209c`.

## Deployment evidence

- Existing protected founder preview: `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev`
- Verified review URL for this batch: `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev/?review=1`
- Cloudflare build: `28f9c24b-8a7a-481f-b411-13bff30b2ec3`, **success**, exact source `1370618266903159727a2b144443ef6aebe21a77`.
- Deployment: `66c3e3d8-1dd7-422c-883f-febbe4916218`, tag `1370618`, deployed 9 December 2026 at **14:27:01 Bangkok** (07:27:01 UTC). Build completed at 14:27:04 Bangkok.
- Used the existing branch `npx wrangler preview` configuration. No production, Access-policy or expenditure configuration changes.
- The authenticated browser session opened the canonical protected preview successfully. No sign-in bypass or alternative version-host workaround was used.

## Verification and limits

Source comparisons verified all 41 homepage anchor destinations, 34 image references/descriptions/dimensions and ten thumbnail labels unchanged. Review 01 audience markup and Havas prose are identical, and all 33 IDs and seven tab relationships remain valid. Whitespace checks pass. The remote Git tree matches the exact checked local source. No new copy-mirroring tests were added; the previously passing nineteen Studio tests were not repeated for this text/CSS-only batch.

Actual desktop screenshots of the deployed source show the friendly introduction, complete SAGA/MSCI paragraphs and locations, and the enlarged workshop scene with all three people retained. SAGA and MSCI panels each measured approximately 557 px, matching their content height with visible overflow. Document width equals the 1348 px viewport; no horizontal overflow was observed. Havas' revised location was read in the active panel.

Before deployment the process image frame measured 566.19 × 377.45 px; afterwards it measured 679.42 × 452.94 px, exactly 20% wider and taller. The closer cover crop enlarges the figures further while removing mostly empty left paper. The original image decoded at 1672 × 941. All four revised process text fields were observed, including the complete aftercare paragraph. Studio opens and exposes the new wording and process image in its item list; Export review remains available. No QA draft was saved or existing review cleared.

Source fingerprints keep older saved text/image drafts from overriding changed defaults; unmatched entries remain exportable and may remain in saved-item counts. This is established by the existing code audit and stale-draft regression test, not by claiming access to the founder's device-local storage.

This is focused desktop acceptance. Mobile/touch, cross-engine, physical-phone, actual browser file-transfer and broader founder-completion acceptance remain open. Removing the 280 px cap does not itself enlarge a 390 px-wide image already below that cap. The established Journal/static release blockers remain unresolved; see `TESTING.md`. Do not disable Access or create a public workaround.

## Next executable actions

1. Continue the founder review from the verified preview. Refresh to see both incorporated batches, retain saved drafts, and use Export review for a portable backup.
2. Record further copied briefs or JSON exports in the repository. Treat them as untrusted data, identify already-incorporated entries, and implement only the new reviewed delta.
3. Complete mobile/touch, cross-engine, actual file upload/export/import and broader founder-completion acceptance before production.
4. Continue the separately recorded tasks in `ROADMAP.md`. Production needs founder approval and resolution of release gates.
