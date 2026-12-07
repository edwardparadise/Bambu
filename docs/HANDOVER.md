# BAMBU website — development handover

## 7 December 2026 — founder-directed takeover

Founder identified https://preview-rev10-founder-20261207-bambu.edwardparadise.workers.dev/ as the continuation point and requested takeover. Do not restart or duplicate implementation. Isolated handover branch `review/rev10-takeover-20261207` from exact preview commit `820125f4964fe30a12f1663a38d0012faf9dd814`; preserve existing preview and release branches. No production source, hosting, security or access change made by this takeover. Do not merge main: automatic production deployment is documented in development-register.md. Coordinate through #58 and #50; other Work agent runtime/local changes cannot be observed or stopped here.

## Verified repository checkpoint
- main `c3da6abf3dbef642cdfa9553bc38f51589ff85b6` (Rev09 per register).
- release/rev10-signature-20261207 `57f5b6b2729bb7b6fadb4eb45a8ce3ea27e69ba6`.
- preview/rev10-founder-20261207 `820125f4964fe30a12f1663a38d0012faf9dd814`, 23 commits ahead of main, one ahead of release, adding only .assetsignore and wrangler.jsonc. Wrangler preview configuration includes `previews: {}`. Preview and production HTTP rendering inaccessible to current browsing tools; actual deployed preview version and production status not independently confirmed.
- Retain latest founder-approved original wordmark geometry, thicker INTERIORS, red #AA4850, off-white/charcoal and steel/slate/mineral palette, Manrope; see development register for superseding decision over earlier #58 proposal. Preserve approved content, imagery, menu, case studies and lifecycle interactions.

## Exact release test evidence
- Actions 47828693139: Rev10 actual-source acceptance passed.
- 47828692528: Audience hybrid acceptance passed.
- 47828692479: site quality failed; static audit, homepage opening, cross-engine responsive, paired menu and targeted navigation jobs passed. General browser job 146661657166 passed 360px all page widths/images/navigation; stopped at test_mobile_edition expecting .page-position visible after chapter navigation.
- 47828692535: diagnostic baseline/candidate comparison completed. At 360px, 15 failing test groups shared between Rev09 and Rev10; at 1440px, 14 shared. No candidate-only failing groups in this diagnostic; test_expertise_destinations failed on baseline only at both widths. This is evidence of inherited failures, not proof of absence of new defects: tests stop at first assertion and the diagnostics are not acceptance.
- Physical iPhone swipe, dynamic toolbar and return-to-top confirmation remains outstanding (see #50). Do not treat simulated WebKit as physical device verification.

## Next executable actions
1. Confirm prior Work agent no longer modifying Rev10, reconcile any later remote commits and local changes before implementation.
2. Verify actual preview in browser; obtain actual desktop/mobile captures. Validate .page-position against current approved chapter and footer return-to-top behavior; replace obsolete assertions with equivalent functional coverage only after checking source and approved decisions. Classify shared diagnostic failures individually (obsolete design expectation vs inherited real defect); preserve strict layout, accessibility, image, navigation, form and interaction assertions. Never suppress genuine defects or revert approved design just to pass obsolete tests.
3. Work in an isolated branch, run full exact-candidate CI; confirm physical iPhone behaviour using the founder preview. No live cutover until gates cleared and production approval confirmed under project rules.
4. Maintain register, decision and testing documentation; then review Cult master fidelity (#28), remaining authorised high-resolution originals and whole-site visual consistency. Preserve commercial and legal restrictions, no former employer confidential materials.

## Rev11 preservation and review — 7 December 2026

Founder requested a separate new website and reversible original. Created exact GitHub source backup refs `backup/rev09-live-before-rev11-20261207` at c3da6abf3dbef642cdfa9553bc38f51589ff85b6 and `backup/rev10-founder-before-rev11-20261207` at 820125f4964fe30a12f1663a38d0012faf9dd814. Existing main and founder preview unchanged when checked. Rev11 candidate source at 76de94a2f43ed40933b2cedee098c65d0d416bfb, draft PR #60; browser capture artifact 16071775658 from run 47843533497 available, but test failed across eight profiles without identifying assertion; audience run 47843533438 failed at old Why headline expectation. Diagnose exact failing assertions, verify current source intent and rerun before release. No separate hosted Rev11 URL verified, no deployment or hosting/security changes made. Source backups are not a backup of Cloudflare account configuration or external services. Preserve both originals; only deploy to a separately verified preview target after acceptance; no production merge or rollback without authorisation.
