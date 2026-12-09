# Review 09 brand and mobile navigation refinements — 9 December 2026

## Deployed and verified

Review 09 is deployed to the public main website as exact tested application `3771bfda877b3fb2041a462e287d1bd4e159d63a` through PR #66. All required pre-release checks pass, actual preview and public browser acceptance is complete, and every one of the **47 changed public files matches exactly on both bare and www hostnames**. No previous release comparison is reused.

The main-site build succeeded at **20:41:22.604 Bangkok on 9 December 2026**. The existing protected preview serves the same application and Preview Studio remains available with its stable final-round storage. The separate automatic post-main repeat passes every source/browser job but its strict HTML comparison has the inherited analytics-markup mismatch described below. The overall push workflow is not green; this is distinct from the successful independent changed-file comparison.

## Request, scope and authority

Ed requested that the inline “30 years” match its surrounding sentence, that the large plus sign and active brand assets use Signature Blue, that the long bronze header line disappear when the floating menu reaches the footer, and that the mobile menu keep the email address visible without the orphan “at”. This is a continuation of his expressly authorised final-update deployment sequence. A tested production release of these scoped additions is authorised without another permission request.

The full submitted request, screenshot identifiers and hashes, implementation decisions and favicon provenance are in `reviews/2026-12-09-founder-review-09.md`.

Implemented scope:

- The inline experience phrase inherits its paragraph colour while retaining the existing type treatment. The large plus uses the exact `--bambu-signature-blue` value `#29AAE1` without a literal fallback that the runtime contrast normaliser would darken.
- The active canonical logo already uses `#29AAE1`; its cache references are refreshed. A new 32 × 32 PNG favicon fallback is exported from the existing correct `assets/brand/bambu-b-blue.svg`. The SVG, old PNG and original logo assets remain unchanged. The About page's fourth principle changes from obsolete `#007D9D` to Signature Blue with dark text. Deliberately darker readable links `#28566A` remain.
- Only the header's `::after` rule is suppressed while the footer is in view. The floating hamburger and the photo-footer's separate multicolour accent remain.
- The email becomes a direct-child sticky strip at the top of the existing menu, containing one `mailto:hello@bambuinteriors.co.uk` link. Removing the introductory phrase removes the isolated “at”. All nine primary links, offices, panel scrolling and existing closing/focus behaviour remain.
- Relevant page/cache references and `editorial/journal.html.template` are synchronised. Preview Studio stays on `final-20261209`; no draft is saved, reset or migrated by this release.

No Access, credential, analytics or other security setting changes are part of this release. Main bare/www remains public, and Worker previews, Preview Studio and Space retain their existing protection.

## Exact source identity

| Evidence | Value |
| --- | --- |
| Verified starting checkpoint | `b8f52ad600944561cc185c69f75aac91dc388738` |
| Candidate application | `3771bfda877b3fb2041a462e287d1bd4e159d63a` |
| Candidate tree | `359a55cbb19fa86e405ed4d0e7c4d2ab630a50ae` |
| Pull request | [PR #66](https://github.com/edwardparadise/Bambu/pull/66) |
| Tested merge reference | `aa18227fe726a3816e21b16773810a6a5f5c0cf8` |
| Merge-reference tree | `359a55cbb19fa86e405ed4d0e7c4d2ab630a50ae`, identical to the candidate |
| Main promotion / observed merge | Expected-head lease succeeded; PR #66 observed merged at `2026-12-09T13:40:35Z` (20:40:35 Bangkok). |

Release-record changes are excluded from the deployed assets and do not change the tested application identity. The final documentation checkpoint uses `[skip ci]`.

## Exact-candidate quality gates

[Quality run 48313593613](https://github.com/edwardparadise/Bambu/actions/runs/48313593613) and [audience run 48313593539](https://github.com/edwardparadise/Bambu/actions/runs/48313593539) are the current candidate runs.

| Check | Job identifier | Observed final status |
| --- | --- | --- |
| Journal, source structure, JavaScript and Studio | `148336940067` | **Pass**: 46 HTML, 74 CSS and 22 Studio checks |
| Chromium | `148337344665` | **Pass: 138/138**, zero failures |
| WebKit | `148337344589` | **Pass: 138/138**, zero failures |
| Cross-engine responsive | `148337344528` | **Pass: 405** (45 routes × nine engine/viewport combinations) |
| Homepage audience workflow | `148336938715` | **Pass: 12/12**, five widths plus no-JavaScript in each engine |

The existing sitewide suite now tests the email's actual target/text bounds against both the menu panel and the visual viewport, a single text line, an unobscured clickable centre, its mailto destination and absence of an orphan “at”. It checks the email with the panel scrolled to both ends. A focused 844 × 390 landscape case verifies reachability of all nine primary links, email focus, Escape closing, focus restoration and preservation of the page's scroll position. Footer acceptance checks the suppressed header pseudo-element.

Both sitewide browser reports record **138 passing checks with zero failures**, including the new 844 × 390 landscape case and existing portrait cases with the added email containment tests. Every checkout log identifies tested merge reference `aa18227fe726a3816e21b16773810a6a5f5c0cf8`; both browser reports also record that reference. The PR production verifier skips as designed. All local publishing/static, syntax/diff and 22 Studio checks pass. Portrait and short-landscape coverage is browser emulation, not a physical mobile-device test.

## Protected preview build and deployment

| Evidence | Observed value |
| --- | --- |
| Preview build | `7e5f66bb-75a9-4189-9382-2e135d528a8f` |
| Build result | **Succeeded** for the candidate |
| Build completion | 9 December 2026, **20:33:59.154 Bangkok** (`2026-12-09T13:33:59.154Z`) |
| Preview deployment | `b78d5b47-f391-4f7c-9549-5397f230c201` |
| Reported preview number | `16` |
| Deployment creation | 9 December 2026, **20:33:56.876718 Bangkok** (`2026-12-09T13:33:56.876718Z`) |
| Deployment tag | `3771bfd` |

Canonical protected preview: [Review homepage](https://review-founder-completion-audit-20261209-bambu.edwardparadise.workers.dev/?review=1).

## Actual hosted-browser observations

The root agent inspected the canonical protected preview in the actual browser at **1363 × 936** and visually reviewed the homepage, footer and open menu. These observations establish actual hosted behaviour at that size, separately from the passing responsive CI jobs.

| Area | Observed result |
| --- | --- |
| Inline “30 years” | Both the phrase and surrounding paragraph compute to `rgb(31, 31, 33)` (`#1F1F21`). |
| Active source | The expected Review 09 stylesheet URLs are loaded. Both primary logo images are fully decoded and reference the refreshed `signature-20261209` asset URL. |
| Footer header rule | With the footer in view, `header::after` computes to `display: none` and `content: none`. No horizontal page overflow is observed. |
| Floating menu control | The control remains present and measures 48 × 48 CSS pixels. |
| Email link destination | Exactly `mailto:hello@bambuinteriors.co.uk`. |
| Email placement | In the open footer drawer, the link rectangle is x = 920, y = 70, width = 214.953, height = 44 CSS pixels. The strip is sticky. |
| Email rendering | One text line with 22-pixel-high glyph bounds, visible centre unobscured, colour `rgb(41, 170, 225)` (`#29AAE1`). |
| Primary navigation | All nine direct primary links remain. |
| About fourth principle | Actual hosted background is `rgb(41, 170, 225)` and all child text inherits `rgb(32, 33, 35)`. Visually inspected. |
| Closing and continuity | Escape closes the menu, restores focus to the menu summary and retains page `scrollY = 4805`. |

No physical mobile test has been performed. The mobile plus uses the served scoped Signature Blue declaration. The exact-candidate responsive menu tests pass; do not expand either source verification or desktop observations into an unobserved physical-device claim. Access configuration and saved Studio choices were not altered during preview inspection.

## Production promotion and verification

| Evidence | Observed result |
| --- | --- |
| Required pre-release quality gates | All pass, as recorded above. |
| Main promotion / PR | Leased fast-forward to the exact candidate; PR #66 observed merged at 20:40:35 Bangkok. |
| Promoted application / tree | `3771bfda877b3fb2041a462e287d1bd4e159d63a` / `359a55cbb19fa86e405ed4d0e7c4d2ab630a50ae` |
| Production build | `1c363b49-11f3-4e8f-9fc0-18e2b6a3ca4a` — **success**, exact application SHA |
| Build completion | `2026-12-09T13:41:22.604Z` / **20:41:22.604 Bangkok** |
| Production deployment | `70352fef-75b3-4dd7-945a-e84d4d9c9f69` |
| Deployment creation | `2026-12-09T13:41:20.108266Z` / 20:41:20.108266 Bangkok |
| Active Worker version | `a7b31d1a-5c9b-4151-b5ce-88fbe2a61b39`, number **687**, **100% traffic** |
| Bare-domain actual browser | Verified at [the public homepage](https://bambuinteriors.co.uk/), 1363 × 936. |
| Anonymous changed-file comparison | **47/47 exact matches on bare main and 47/47 on www**; all changed public files covered. |
| Comparison completion | Bare `13:42:18.944240Z`; www `13:42:22.816529Z` (20:42 Bangkok). |
| Automatic post-main workflow | `48314935062`: source/browser checks all pass; strict file verifier `148344761412` fails on provider-augmented HTML samples as described below. |

Actual public homepage observations match the accepted preview: inline “30 years” and its paragraph are both `rgb(31, 31, 33)`; the current cache URLs load; both canonical logos decode; the inherited footer header rule is absent; the 48-pixel hamburger remains; and there is no horizontal overflow. The open footer drawer has the exact single-line mailto email at x=920, y=70, width=214.953125, height=44, using `rgb(41, 170, 225)` with an unobscured clickable centre. All nine primary links remain. Escape closes it, restores summary focus and retains scrollY 4805. No production Studio controls are present.

The actual protected `/?review=1` page shows Preview Studio and its Export review control. No draft was changed or reset. The unchanged exact-byte checker was used anonymously for both hostname comparisons, with no credentials, cookies or request-identity changes. This is a complete comparison of changed public files, **not a claimed full 655-file comparison**. Source hashes and observations are in `reviews/2026-12-09-review09-release-evidence.json`.

## Current automatic post-main outcome

Run `48314935062` checks out exact application `3771bfda877b3fb2041a462e287d1bd4e159d63a`. All source/browser jobs pass: static/22 Studio (`148341695685`), Chromium 138/138 (`148342139517`), WebKit 138/138 (`148342139473`), and cross-engine 405 (`148342139258`). The new email and landscape checks pass again.

Strict file verifier `148344761412` exits 1 at `2026-12-09T13:48:05.011Z` / **20:48:05 Bangkok**, after 15 attempts from 13:45:36.261Z to 13:48:04.995Z. Its current manifest has **655 files: 46 HTML and 609 non-HTML**. All 46 HTML files remain unequal; the other 609 match. The existing three bounded diagnostics are:

| Sample | HTTP | Expected / response bytes | Added bytes | Observed response marker |
| --- | ---: | ---: | ---: | --- |
| `/about` | 200 | 10,890 / 11,257 | 367 | `cloudflare_analytics_script` |
| `/agents` | 200 | 7,295 / 7,662 | 367 | `cloudflare_analytics_script` |
| `/approach` | 200 | 22,179 / 22,546 | 367 | `cloudflare_analytics_script` |

No sample has content encoding or an Access/challenge/error 1010 marker. The source lacks the analytics marker. This confirms provider-added markup in these three responses; the other 43 failures are unclassified byte mismatches consistent with the inherited pattern. Safe metadata and exact expected/actual hashes are retained in `reviews/2026-12-09-review09-release-evidence.json`.

The overall push workflow is **not green**. Its result does not erase or replace the independent anonymous exact match of all 47 changed files on bare and www. No extra diagnostic requests, fingerprint/network workaround, security change, analytics change or acceptance relaxation was used. The tested and live-verified website refinements remain deployed. Future checker maintenance can validate the particular provider-added block while continuing to reject other content differences.

## Inherited served-byte comparison limitation

The previous post-main GitHub check failed exact comparison for all 46 HTML files while non-HTML assets matched. Its bounded diagnostic samples showed HTTP 200 HTML responses containing a Cloudflare analytics-script marker absent from source, with the sampled bodies 367 bytes longer. No sampled response showed Access/challenge/error 1010 markers. The remaining 43 mismatches were not individually classified. Full prior evidence remains in `RELEASE-REVIEW08-20261209.md`.

This is an inherited limitation of the strict served-byte CI comparison, not a pass for a future run. It does not justify changing request identity, weakening exact comparison, silently stripping markup or changing analytics/security configuration in this release. No such change is included. Record Review 09's own responses, diagnostics and final job status separately. The prior 654-file anonymous match applied only to the prior application and environment; it cannot establish a Review 09 match.

## Rollback and continuity

The immediately preceding verified production application is `234b7dc2da761398b363cea2dc85ae332d6fca05`. Its production deployment is `89819f69-42f2-4b42-9531-c9d67350b4cc`, serving Worker version `b9eb557d-7481-40b8-8fcd-09bdfa4d38f6` at 100%. These are the rollback references for Review 09; no rollback has been performed.

Retain main/public and preview/Space/private boundaries, the `final-20261209` Studio namespace, every saved choice, original logo/image assets and the earlier approved content. No security rollback is part of this change. Nico/team photographs remain dependent on supply. The permanent handover/register/testing documents record this release. The separate automatic post-main result must remain explicit, including any inherited checker limitation.
