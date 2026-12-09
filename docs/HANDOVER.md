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
- Exact founder hostname was checked in the cloud browser before deployment and reached **BAMBU Interiors website - private review** email-code sign-in. No credentials were submitted. The existing protection is retained.

## Verification and limits

Nineteen focused DOM integration tests pass, including the actual homepage script, with JavaScript syntax, asset existence and exact local/remote Git tree checks. The independent code audit found no remaining injection/permission blocker. Broad Journal/static release checks fail identically on the clean starting commit and the working source; evidence is in `TESTING.md`. Those remain production release blockers.

**Authenticated rendered acceptance is pending.** The connected Browser plugin was unavailable, the cloud browser cannot reach the local executor server, and the hosted cloud-browser session is at the existing Access login. No desktop/mobile visual acceptance, real-browser image decoding or physical phone test is claimed. Do not disable Access, create a public workaround or use a version URL to bypass sign-in.

## Next executable actions

1. Continue the secure preview sign-in through the retained browser tab when the founder supplies access, then inspect the deployed Approach page and Studio at desktop/mobile sizes.
2. Exercise actual select/edit/compare/undo/image/request/export controls and the homepage sequence; retain actual browser evidence. Recheck any concrete rendered issue before changing source.
3. Use the studio to collect Ed's choices page by page. Import exported drafts as untrusted data and turn accepted selections into reviewed source changes.
4. Continue the separately recorded website follow-up tasks in `ROADMAP.md`. Production needs founder approval and resolution of the release gates.
