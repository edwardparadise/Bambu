# Review 10 menu contact placement — 9 December 2026

## Deployed status and authority

**Live on the main website and canonical preview.** Ed's latest request continues the explicitly authorised final-update/deployment sequence. The exact candidate passed its required gates, was inspected on the hosted preview, and was deployed through the existing release process. No additional permission is required for this scoped continuation.

Move the contact block to normal flow at the end of the menu, below the office addresses. Display white “Get in touch at” on one line above the white, single-line email link. Remove sticky positioning and the isolated “at”; retain the 44-pixel target, visible focus, safe-area clearance and menu scrolling. Preserve all nine primary links and Review 09's other colour/footer changes. Full request and screenshot provenance: `reviews/2026-12-09-founder-review-10.md`.

## Exact candidate

| Evidence | Value |
| --- | --- |
| Application | `8f16d94c3b8f86bbe94a5ad5d78e274055000b5a` |
| Tree | `dbd747c1d3b5cd640e102169a882bddbd9e7a613` |
| Pull request | [PR #67](https://github.com/edwardparadise/Bambu/pull/67) |
| Merge reference | `ac256b86f055ab90775810e88e3daead5d8f8333`, identical tree |
| Main promotion | Exact candidate fast-forwarded under the `4da7e703…` lease; PR #67 observed merged |

## Verification and preview

Local publishing/static checks (46 HTML, 74 CSS), syntax/diff checks and 22 Studio cases pass. [Quality run 48322258581](https://github.com/edwardparadise/Bambu/actions/runs/48322258581) and [audience run 48322258532](https://github.com/edwardparadise/Bambu/actions/runs/48322258532) completed successfully: **22 Studio, 138 Chromium, 138 WebKit, 405 cross-engine and 12 audience checks**, with zero failures. The revised contact helper passed 320, 390 and 768-pixel portrait widths and 844 × 390 landscape in both engines, including scroll, keyboard and target reachability. PR production verification was skipped as expected.

Preview build `1836847c-134d-4ea6-8c92-a5a5fda43ef9` succeeded at **14:19:43.060 UTC / 21:19:43.060 Bangkok**, deployment `e479c310-e67c-4081-98cf-94f9aa534b05`, tag `8f16d94`. Actual hosted inspection at 1363 × 936 confirmed the contact block is the final nav child immediately after the offices, in static flow. Both label and email computed to `rgb(255, 255, 255)`, each on one unobscured line; the email target was 44 pixels high. Escape closed the menu, restored summary focus and retained page position. This desktop inspection supplements the responsive CI; no physical-device result is claimed.

## Verified production evidence

| Evidence | Status |
| --- | --- |
| Final candidate gates / hosted acceptance | Passed / actual preview observed |
| Observed PR merge / promoted commit | #67 merged / `8f16d94c3b8f86bbe94a5ad5d78e274055000b5a` |
| Production build | `25607e83-fa1c-4a4f-b96b-d2f41cc57a7c`, success for exact candidate at **14:25:25.299 UTC / 21:25:25.299 Bangkok** |
| Deployment | `33da6440-53bf-4253-9d89-459cc0c9875b` |
| Active version / traffic | `7368d689-146b-47ca-9491-5f4abe22b5fb`, number **688**, **100%** |
| Public rendering | Actual homepage menu observed with white contact after offices; 44-pixel link; Escape/focus/page position preserved |
| Bare/www served-file comparison | **43/43 changed public files matched on each host**, anonymous, unchanged exact byte checker, at 14:26:52 UTC |
| Post-main workflow result | Automatic quality run `48323438984` running; static/22 Studio passed |

The post-main repeat is separate from the completed candidate gates and live acceptance. Its full-inventory production verification remains pending at this checkpoint. The known CI HTML analytics comparison limitation is historical context, not an observed Review 10 failure. No all-inventory production byte match is claimed. Detailed candidate, viewport, deployment and 86 served-file comparison rows are in `reviews/2026-12-09-review10-release-evidence.json`.

## Rollback and continuity

Prior application: `3771bfda877b3fb2041a462e287d1bd4e159d63a`. Rollback version: `a7b31d1a-5c9b-4151-b5ce-88fbe2a61b39`; deployment: `70352fef-75b3-4dd7-945a-e84d4d9c9f69`.

Main remains public; existing preview/Studio/Space protection, Access, original assets and saved `final-20261209` drafts remain unchanged. No enquiry is sent. Nico/team photographs remain unsupplied. The untracked `tools/__pycache__/` remains preserved. Remaining follow-up: record the automatic post-main workflow result without treating its outcome as an unobserved pass.
