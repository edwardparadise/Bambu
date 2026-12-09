# Website handover

## Verified checkpoint — 9 December 2026

**Branch:** `review/founder-completion-audit-20261209`. **Deployed application commit:** `2cae0086c5264f6a657e6e570045d67f25d62e78`. **Exact tested tree:** `2a87a41e9edc54c5ab3c842353ff560f62e4eb3e`. This record is a documentation-only follow-up to that application commit. The prior checkpoint was `d86e257a51bd8b6020f8774ce96863b90f2d5ab7`; original history and assets remain preserved.

Ed requested interactive preview/select/edit for all website content and design, plus an Ed-inspired left figure in the materials illustration with no faces. Both are implemented. The new illustration is the Approach preview default and remains one of four comparison choices. The preview studio supports safe wording edits, image/background choices and local raster uploads, graphic/section treatments, footer choices, a dedicated homepage word-list editor, alternatives, requests, chosen states, original comparison, undo and portable device-local drafts. See `PREVIEW-STUDIO.md`, `DECISIONS.md` and `ARTWORK-MATERIALS-20261209.md`.

## Deployment evidence

- Existing protected founder preview: `https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev`
- Review entry: `/approach?review=1`; internal navigation retains review mode.
- Cloudflare build: `60edadcd-24ff-48ee-a489-42e4fe8d1ff8`, **success**, exact source `2cae0086c5264f6a657e6e570045d67f25d62e78`.
- Deployment: `aacd4b86-32ac-4e89-ade2-bbe9ec7444ac`, tag `2cae008`, deployed 9 December 2026 at **12:11:23 Bangkok** (05:11:23 UTC). Build completed at 12:11:26 Bangkok.
- Deploy command was the existing `npx wrangler preview` configuration for this branch. No production, Access-policy or expenditure configuration changes.
- The canonical founder hostname was opened through its existing **BAMBU Interiors website - private review** email-code sign-in. The founder completed the secure authentication prompts; the protected Approach page and homepage then loaded successfully. No access policy was changed.

## Verification and limits

Nineteen focused DOM integration tests pass, including the actual homepage script, with JavaScript syntax, asset existence and exact local/remote Git tree checks. The independent code audit found no remaining injection/permission blocker. Broad Journal/static release checks fail identically on the clean starting commit and the working source; evidence is in `TESTING.md`. Those remain production release blockers.

**Authenticated desktop review passed for the new workflow.** Actual browser screenshots confirmed the Approach illustration and readable Studio panel, and the image decoded at 1448 × 1086. All three faces are blank; the left figure has the requested hair/head/beard treatment. Selecting and editing the split heading, previewing, comparing with the original, undoing, choosing an image, saving a request and marking a choice were exercised through the real UI. Navigation to the homepage retained `?review=1`; its dedicated editor displayed all twenty original words. Test choices and requests were undone, leaving zero saved items, chosen items and requests. The final review tab is on Approach with the Studio open.

This is focused desktop acceptance, not a whole-site or physical-device sign-off. Mobile/touch, cross-engine rendering and broader founder-completion checks remain open. Uploaded-file decoding and browser download/import controls have DOM-test coverage only in this session. Do not disable Access, create a public workaround or use a version URL to bypass sign-in.

## Next executable actions

1. Use the verified Studio to collect Ed's choices page by page. Import exported drafts as untrusted data and turn accepted selections into reviewed source changes.
2. Complete mobile/touch and cross-engine rendering, actual browser file upload/export/import and the broader founder-completion acceptance before any production release.
3. Continue the separately recorded website follow-up tasks in `ROADMAP.md`. Production needs founder approval and resolution of the release gates.

## Review 01 implementation checkpoint

The founder subsequently submitted twenty Studio draft entries. The complete brief and item mapping are in `reviews/2026-12-09-founder-review-01.md`. Applied the three audience image choices (Agents explicitly uses the current footer photo), three audience paragraphs, Workspace Operators capitalisation, eight audience link labels and the expanded Havas account. The all-original section entries and unchanged Occupiers label require no design change. Link targets and existing experience attribution remain intact.

The materials illustration now has a new sibling asset with only subtle nose outlines added, as explicitly requested; prior blank-face choices remain available. `AGENTS.md` and `DECISIONS.md` record this narrow revision. The Studio image catalogue includes the new scene and exact footer photograph. No draft-clearing or migration logic has been introduced: old entries remain safely exportable and cannot override changed source fingerprints.

Next for this batch: persist the checked source, build the existing protected founder preview from that exact commit, verify deployed source association and inspect the new artwork/audience/Havas result in the real browser. The deployed application evidence above remains the prior verified checkpoint until that is recorded.
