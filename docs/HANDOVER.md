# Website handover

## Active continuation — expanded review 02, 9 December 2026

Current source candidate continues from `9cbf49decd17760dceb40180b9e019769491c779`; the last verified deployed application below remains `54e8c00` until the new preview build succeeds. The cumulative founder submission repeats Review 01 and adds twelve entries, recorded in `reviews/2026-12-09-founder-review-02.md`. Eleven additional changes are implemented: homepage project introduction, SAGA/MSCI descriptions, deletion of the SAGA photo paragraph, two project locations, enlarged existing process illustration and four process wording fields. The Feasibility phrase already matches.

Links, images and Review 01 choices are preserved. British spelling/punctuation and readable paragraphs were applied without adding scope. Factual photo descriptions and detailed experience-page career context remain. The process artwork receives a wider desktop column and right-centred cover crop; no image was regenerated. Source regression checks pass as recorded in `TESTING.md`. Studio logic and browser-local persistence were not changed.

**Next:** persist the exact checked candidate, build only the existing protected preview, verify enlarged artwork and complete SAGA/MSCI text in the actual browser, then replace this active-candidate block with exact deployment evidence. No production, access or paid-service change is authorised. Existing broader release blockers and device acceptance remain open.

## Verified checkpoint — 9 December 2026

**Branch:** `review/founder-completion-audit-20261209`. **Deployed application commit:** `54e8c00eb92a3a8c6d61017a683c496817a54bb3`. **Exact checked tree:** `3197f641d699dcdd7adbebdb8829083ace71b98f`. This handover is a documentation-only follow-up to that application commit. Previous deployed application: `2cae0086c5264f6a657e6e570045d67f25d62e78`; previous documentation checkpoint: `5891b59ade1f5f1926189c5c3987160b2ade4064`. Original history and assets remain preserved.

## Current result

The preview studio supports safe wording edits, image/background choices and local raster uploads, graphic/section treatments, footer choices, a dedicated homepage word-list editor, alternatives, requests, chosen states, original comparison, undo and portable device-local drafts. See `PREVIEW-STUDIO.md`.

The founder's first submitted Studio review is now incorporated in the protected preview. The complete twenty-entry brief and mapping are preserved in `reviews/2026-12-09-founder-review-01.md`. Seventeen entries contain actionable edits/requests; two all-original section entries and the unchanged Occupiers heading need no source design change.

Applied Occupiers/Landlords/Agents copy, Workspace Operators capitalisation and eight audience link labels. Homepage images now use materials for Occupiers, furniture for Operators and the exact active footer lounge photo for Agents. The explicit footer-photo request supersedes the exported interim cata choice. Havas now has the supplied account in three paragraphs with spelling and punctuation corrections. Link destinations and existing experience attribution are preserved.

The Approach default is `assets/process/bambu/materials-workshop-ed-nose-outline.webp`: a restrained nose contour on each of the three otherwise blank faces, as the founder now explicitly requests. The earlier fully faceless option and other originals remain available. The Studio catalogue includes the new illustration and footer photograph. `AGENTS.md`, `DECISIONS.md` and `ARTWORK-MATERIALS-20261209.md` record the narrow preference change and provenance.

## Deployment evidence

- Existing protected founder preview: `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev`
- Verified review routes: `/?review=1` and `/approach?review=1`; internal navigation retains review mode.
- Cloudflare build: `bc86529f-80d2-495a-9a89-c8bd1dbfe749`, **success**, exact source `54e8c00eb92a3a8c6d61017a683c496817a54bb3`.
- Deployment: `4c9b4682-fefa-49aa-9f5a-eea43d8b6c36`, tag `54e8c00`, deployed 9 December 2026 at **13:43:02 Bangkok** (06:43:02 UTC). Build completed at 13:43:04 Bangkok.
- Used the existing branch `npx wrangler preview` configuration. No production, Access-policy or expenditure configuration changes.
- The authenticated browser session opened the canonical protected routes successfully. No sign-in bypass or alternative version-host workaround was used.

## Verification and limits

The existing nineteen focused DOM integration tests pass after this batch. JavaScript syntax, whitespace, fourteen catalogue asset paths and unchanged homepage link destinations pass. Remote Git tree and image blob match the exact local checked content. Broad Journal/static release failures were previously reproduced unchanged on the clean baseline; evidence remains in `TESTING.md`. Those remain production release blockers.

Actual desktop browser screenshots of this deployed source confirmed the subtle nose outlines and unchanged Approach composition, the Occupiers materials image, Operators furniture image and Agents footer photo. All three audience images decoded successfully, and the revised wording and link labels were observed in the actual UI. The new illustration decoded at 1448 × 1086. Havas displays all three paragraphs clearly without clipping: the measured panel and content height were both 557 px, with visible overflow. Studio opened on both routes.

No browser-local draft was cleared or migrated. Source fingerprints prevent old saved text/image drafts from overriding changed defaults; they remain exportable and may remain in the saved-item counts. This was checked by code audit and the existing stale-draft regression test, not by claiming access to the founder's device-local storage.

This is focused desktop acceptance, not whole-site or physical-device sign-off. Mobile/touch, cross-engine rendering, browser file-transfer and broader founder-completion checks remain open. Do not disable Access, create a public workaround or use a version URL to bypass sign-in.

## Next executable actions

1. Continue the founder review from the verified preview. Refresh to see the incorporated changes; retain existing saved drafts and exports.
2. Record subsequent copied briefs or JSON exports in the repository, treat imports as untrusted data, and implement reviewed selections as further isolated source changes.
3. Complete mobile/touch, cross-engine, actual file upload/export/import and broader founder-completion acceptance before production.
4. Continue the separately recorded website tasks in `ROADMAP.md`. Production needs founder approval and resolution of release gates.
