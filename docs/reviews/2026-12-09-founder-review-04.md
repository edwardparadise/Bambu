# Founder website review 04 — 9 December 2026

Status: implemented, saved and deployed to the existing protected preview as `68964ec7f7c8db6a41007acd461983c4d68429c2`; focused desktop checks complete. Production deployment requires separate approval. Receipt checkpoint: `187db745c89ff1f621fbeb334fff14cc8283dd31`; preceding application: `531e58ea3521961d19502f6cde4c94594f85fe20`.

The exact 81-entry submission is preserved in [2026-12-09-founder-review-04-submitted.txt](2026-12-09-founder-review-04-submitted.txt). Its first 77 entries are a byte-identical prefix matching Review 03. Apply only the four additions; retain the later service-withdrawal decision and all earlier selections. Do not replay stale draft text or reset browser storage.

## Four-entry implementation mapping

| Entry | Page / request | Implementation |
| --- | --- | --- |
| 78 | Case studies: organisation-logo introduction | “Our Directors have a huge amount of experience in the design and build industry. Over the years, their commercial interiors experience has included work with the organisations below.” Split the comma splice and correct tense without adding claims. No matching paragraph exists in the legacy Experience/Our Work routes. |
| 79 | About: opening heading feels different | Browser comparison confirms the same Manrope family but a smaller About scale. Match the Services opening's 650 weight, `clamp(2.7rem, 6vw, 5.8rem)` size, 1.04 line height and −.055em tracking. Expand only About's desktop copy allowance from 51%/680 px to 66%/900 px so the two-part title has room. Retain the original heading, terracotta second line, sketch and narrow-screen stacking. |
| 80 | About: DESIGN & CONSTRUCTION should be black | Set the requested kicker to exact black `#000`, narrowly scoped to the directors section. Other accent headings stay unchanged. |
| 81 | About: Nico paragraph | Use “Nico leads construction at Bambu” and “He works closely with our in-house teams and specialist subcontractors from the outset”; preserve the rest of the supplied account. Correct missing “with” and hyphenate in-house. |

## Source and browser evidence

Before editing, the actual protected About page used BAMBU Manrope at 64.704 px, weight 650, line height 67.6157 px and letter spacing −3.55872 px, in a 611.86 px heading area. Services used the same family/weight at about 81 px with 1.04 line height and −.055em tracking; Experience was about 81 px at weight 680. The separate Team opening has its own larger 500-weight treatment and is not changed by this request. The issue was scale and available width, not an unintended font family.

About's new override lives in `about-review-20261209.css`; its page query advances from `review03` to `review04`. Source checks confirm all 61 links and 67 image references/descriptions/dimensions across About and Case Studies are unchanged, all 22 IDs are unique within their pages and ARIA targets exist. The About stylesheet parses with ten top-level rules. The saved submission is byte-identical to the uploaded file. Formatting checks exclude the intentionally verbatim submitted-text file.

No interactive JavaScript, Studio persistence, navigation, security or deployment configuration changed. No new test file was added and the 19 Studio tests were not rerun for this text/CSS-only change. Exact preview build and final rendered evidence are recorded below. Existing mobile/device, cross-engine, file-transfer and wider release-audit limits remain in `../TESTING.md`.

## Verified protected deployment

Application `68964ec7f7c8db6a41007acd461983c4d68429c2` matches checked tree `aff91dede33e6f74ec307a5745383943f5771e24`. Expected-head branch update succeeded. Build `5de4d539-07d2-4029-9ed5-41ba00c1a6e4` completed successfully for that exact commit. Deployment `0a98a510-fe9a-477b-869c-5842fee76b51`, tag `68964ec`, was created at 16:31:27 Bangkok on 9 December 2026; build finished at 16:31:29.

On the authenticated canonical preview, About serves `/about-review-20261209.css?v=review04`. Live measurements show 80.88 px Manrope at weight 650, 84.1152 px line height and −4.4484 px tracking. The title area is 791.83 px wide; the screenshot confirms both intended lines, terracotta accent and original sketch, with no clipped glyphs. DESIGN & CONSTRUCTION computes to exact black, and Nico's complete updated paragraph is visible. Case Studies shows the new Directors' introduction with 81.52 px layout height versus 82 px content height (rounding) and visible overflow. Both pages' document and viewport widths are 1348 px.

No production/Access change, external message, QA Studio decision or storage reset occurred. The final completion-record commit is documentation only; the deployed application remains `68964ec`. Device, other-browser, file-transfer and broader release limits remain documented separately.
