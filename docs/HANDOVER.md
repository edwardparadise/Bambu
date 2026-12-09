# Website handover

## Active checkpoint — 9 December 2026

Branch: `review/founder-completion-audit-20261209`. Starting head `d86e257a51bd8b6020f8774ce96863b90f2d5ab7`, 11 commits ahead of and zero behind the approved Signature/Cult base `ac08100f5941777e7fab458f5ef0ccbcb5a0be91`. Related review heads were checked before work; no newer conflicting implementation was found. Do not infer that no other agent is working merely from unchanged refs.

Ed's latest request is an interactive preview/select/edit process for all website content and design, plus an Ed-inspired left figure in the materials illustration with no faces. See `DECISIONS.md` for exact scope. The illustrated edit is complete and locally integrated into the Approach preview; the review studio and dedicated homepage wording editor are complete with 19 passing DOM tests. Original and earlier option assets are preserved.

No production or Access changes are authorised. The existing founder preview is configured for this branch with `npx wrangler preview`. Never run generic `wrangler deploy` against the repository configuration.

## Next executable actions

1. Commit the tested source with `[skip ci]`, verify the branch lease, and manually build the exact commit on the existing founder preview.
2. Verify the resulting deployment and protected URL, then perform actual browser acceptance where authenticated access is available. The browser currently reaches the expected email-code sign-in wall; no credentials have been submitted.
3. Update this checkpoint with exact commit/build/test results and hand Ed the operational review link.

The broad release checks have identical failures on the verified baseline and the working changes; see `TESTING.md`. Earlier founder completion visual work and the remaining site-walk/Cult optimisation tasks are still tracked in `ROADMAP.md` and `FOUNDER-COMPLETION-AUDIT-20261209.md`.
