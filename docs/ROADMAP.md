# Website roadmap

## Completed: Review 05 production release

- Implemented: 21 new exported choices plus Ed’s wide office-background portrait correction. Preserve the earlier 81 choices and original files.
- Completed: exact application `4f3532b` is deployed on production and the protected preview after Ed’s explicit DEPLOY instruction. Actual production Team/Cult/Home checks pass. All pre-release gates pass: 22 Studio tests, Chromium/WebKit 134 each, 405 route/profile checks and 12 audience cases. Deployment `469cef54-edc2-4a38-b847-7e439797ff35` serves the new version at 100%.
- Keep the same Studio storage round and do not reset new choices.
- Review 05 publication is complete. Existing Access is unchanged; the pending public-opening decision is separate. See `RELEASE-REVIEW05-20261209.md` for actual served-page evidence and rollback references.
- See `reviews/2026-12-09-founder-review-05.md` for implementation and acceptance.

## Active: public opening after the 9 December production deployment

- Founder approval received to publish the reviewed website and prepare a final Studio round. The earlier Pasted text(7) attachment duplicated the existing 81-entry Review 04 file; Pasted text(8) is the new Review 05 above.
- Earlier completed milestone: Candidate 3 `b79d4648211c60bfc494bb0680c14915fc2ccf92` merged through PR #61 and was deployed to production and the protected preview before Review 05. Signed-in production content and absence of Studio/review controls are verified.
- Completed: stable `final-20261209` Studio round, preserved previous-review data with read-only brief/export and verified production isolation. Actual browser export succeeds; optional import was denied permission and not retried.
- Completed: Journal/static gates (46 HTML pages, 74 CSS files, zero errors), 22 Studio tests, Chromium/WebKit 134/134 each, 405 cross-engine route checks and 12 audience cases. Lamp and four product delivery copies are 960-square WebPs; original images are preserved. The 56 intrinsic-metadata corrections and external-image dimensions are verified.
- Logo audit complete: the A exterior exactly matches the U under 180-degree rotation and translation. Preserve existing geometry and animation.
- Pending: specific approval to open the main website publicly while retaining private review access. Existing Cloudflare Access remains unchanged. Post-main source/browser CI also passes; only unauthenticated served-byte comparison is blocked by the sign-in redirect. See `RELEASE-20261209.md` for deployment and rollback records.
- Follow-up: receive Nico/team photographs and collect final tweaks in the separate Studio round. Keep device/touch and actual file-transfer evidence separate from emulated/DOM checks.

## Active: founder review studio

- Completed: shared preview studio for wording, images and scoped design choices.
- Completed: 19 behavioural checks for safe local persistence, portable drafts, original comparison, undo, option requests and homepage wording.
- Completed: tested commit `2cae008` deployed to the existing protected founder preview; build `60edadcd-24ff-48ee-a489-42e4fe8d1ff8` succeeded.
- Completed: authenticated desktop review of the Approach illustration, wording edits, comparison/undo, request and chosen states, navigation and homepage word-list editor; all test choices cleared.
- Use the Studio to collect Ed's selections page by page. The current release's responsive/browser gates are tracked above; physical-device/touch and actual browser file-transfer acceptance are not established by the existing DOM checks.
- Convert accepted choices into reviewed source changes and preserve their decision history.
- Completed: first submitted review recorded in `reviews/2026-12-09-founder-review-01.md`; audience wording/images, Havas detail and nose outlines deployed as `54e8c00` and verified in the actual desktop preview. Existing local drafts retained.
- Completed: expanded cumulative review recorded in `reviews/2026-12-09-founder-review-02.md`; homepage introduction, SAGA/MSCI descriptions, two location labels, four process wording changes and larger workshop illustration deployed as `1370618`. Source regression and actual desktop copy/artwork/overflow checks pass. One new entry already matched. Existing drafts retained; mobile and wider acceptance remain open.

- Completed: cumulative Review 03 adds 45 entries after the earlier 32; service retirement, Team controls, About/Approach layouts, project consistency, integrated Cult page and Journal edits are deployed in the protected preview as `531e58e`. Exact build/deployment evidence and focused desktop checks are recorded in `HANDOVER.md` and `TESTING.md`. Earlier selections and saved draft history are preserved.

- Completed: Review 04 adds four entries to the prior 77. Case Studies Directors' introduction and About type scale, black kicker and Nico wording are deployed in the protected preview as `68964ec`. Focused desktop typography, wording and overflow checks pass. See `reviews/2026-12-09-founder-review-04.md`.

## Existing follow-up work

- Journal-generation mismatch and static release-audit defects are resolved; Candidate 3 passes the current responsive/browser gates. Historical Candidate 1/2 failures remain documented and are resolved for the released tree.
- Team and Cult desktop and current automated responsive acceptance are complete. Keep physical-device/touch review separate from those results.
- Finish the separately recorded site-walk selective colour request.
- Cult lamp delivery asset optimised in release preparation; preserve its original source chunks.
- Record physical-device acceptance separately from automated or viewport tests.

## Approval-dependent future work

Cross-device shared editing, live collaborative approvals or automatic image/text generation would require an authenticated service design and any relevant access/expenditure approvals. They are not part of the browser-local version. The authorised 9 December production deployment is complete; public opening awaits the separate Access decision above. Later Studio tweaks require a new release decision. Existing Access and other security restrictions remain unchanged.
