# BAMBU website development

## Current checkpoint — Review 09 prepared for verification

Ed's latest addition continues the authorised final-update deployment sequence. Review 09 restores inline “30 years” to the surrounding dark text, uses exact Signature Blue `#29AAE1` for the large plus, refreshes the already-correct canonical logos and replaces the older raster favicon fallback. The remaining active About principle panel now uses Signature Blue with dark text. Intentionally darker readable links remain `#28566A`.

The footer hamburger remains, while its inherited full-width header pseudo-element is removed. The mobile menu has a sticky, single-line, tap-to-email address above its existing scrolling links and office details. All nine primary links and keyboard closing/focus behaviour remain. The new regression checks actual email text/target containment and occlusion at the top and bottom of menu scrolling, plus a short 844 × 390 landscape viewport.

Local Journal/static checks, JavaScript parsing, diff validation and all 22 Studio tests pass. Exact-candidate CI is pending: expected 138 checks in each browser engine, 405 cross-engine checks and the existing 12-case audience gate. Actual hosted acceptance and production promotion are still pending. Do not describe Review 09 as live until recorded. Continue from repository `b8f52ad600944561cc185c69f75aac91dc388738`, with Review 08 application `234b7dc2da761398b363cea2dc85ae332d6fca05` still serving production. See `docs/reviews/2026-12-09-founder-review-09.md` for request, asset provenance and scope.

Main stays public; protected previews, Space, stable `final-20261209` Studio storage and saved choices are unchanged. The inherited strict CI byte-comparison limitation for provider-added HTML analytics is recorded in the Review 08 release evidence; retain exact acceptance and report it separately from browser results.

## Previous checkpoint — Review 08 deployed

Ed's latest “also” request continues the explicitly authorised final corrections and deployment. Review 08 is now deployed as exact tested application `234b7dc2da761398b363cea2dc85ae332d6fca05` through PR #65. Who we work with uses the footer lounge for Occupiers and a distinct existing lift lobby for Agents; the other two photographs remain. Four legacy captions are removed and the images have restrained hover/focus feedback with reduced-motion support. This supersedes Review 03 entry 73 on this route only. See `docs/RELEASE-REVIEW08-20261209.md` and the review receipt for source, tests, deployment, visual evidence and rollback. Homepage choices, Access and stable Studio storage are preserved.

All pre-release gates pass: 22 Studio tests, Chromium/WebKit 137 each and 405 cross-engine checks. Actual preview and production rendering are verified. The inherited CI-only 46-HTML comparison failure now has safe diagnostics without relaxing exact-byte acceptance: all three sampled HTTP 200 responses contain 367 added bytes of Cloudflare analytics markup absent from source. All 654 current public files match anonymously and both changed files match www. The separate post-main CI file job failed and is documented in the release record; do not silently promote the workspace-run result to a CI pass. Future checker maintenance must explicitly validate any provider-added analytics block and continue rejecting other content differences. Do not alter security or remove arbitrary scripts to obtain a green check.

## Scope and source of truth

This repository is the BAMBU Interiors website. It is separate from the Space by BAMBU application. Continue from the latest verified checkpoint in `docs/HANDOVER.md` and `docs/development-register.md`; read the dated decision records before changing an approved design. Preserve existing branches, original assets and uncommitted work.

GitHub is the permanent source of truth for website development. Company documents belong in the authorised SharePoint master. Do not duplicate this repository into another document store.

## Authorisation and releases

Review 08 is deployed from exact tested application `234b7dc2da761398b363cea2dc85ae332d6fca05`, merged through PR #65. Ed's authorised audience-image, caption and hover refinement is complete, with the existing main/private-preview boundary intact. See `docs/RELEASE-REVIEW08-20261209.md` for application, tests, deployment and rollback evidence. Earlier approved changes remain, including Review 07's complete Approach service-card layout and Review 06's Journal/Contact refinements and public opening.

The main bare/www website is now public. Existing Access protects the base Worker hostname and all BAMBU Worker preview deployments through `public` and `preview_worker` destinations. The existing reusable policy, identities, session/cookie settings and separate Space application are unchanged. Keep Preview Studio and Space private. Do not reintroduce main-site authentication or change other security settings without the relevant instruction.

Routine reversible website development, isolated testing and the existing protected review preview are authorised. Later production changes, expenditure, unrelated security/access changes and destructive operations require the relevant explicit founder approval. Later unsupplied Studio choices remain drafts; preserve stable final-review storage and original assets.

Use the existing branch preview and verified production build workflows with exact tested source. Do not run a generic deployment against an unverified target. Preserve content rollback and Access rollback separately: changing a Worker version does not restore an Access app configuration.

Do not weaken private Access to obtain a screenshot. A hostname gate or `noindex` is not authentication. Keep draft editing local to the reviewer's browser unless a separate authenticated persistence service is approved. Do not send messages, publish enquiries or contact external parties without authorisation.

## Brand and content

Use professional British English. Current approved Signature Blue is `#29AAE1`; readable links on paper use `#28566A`. Warm paper is `#F4F3EE`, bronze `#B89B68`, terracotta `#AA4850`, slate `#34464A`. Preserve the original wordmark, the approved homepage logo movement and the restrained colour-edge discipline treatment.

The founder has requested a preview/select/edit process for wording, imagery and design throughout the website. A draft choice is not a production approval. Keep original options available and make saving, export, comparison and undo understandable.

The final Studio round is `final-20261209`. Keep its stable storage key so later tweaks persist. Earlier review data must remain untouched, read-only and fully exportable; do not auto-apply it to the final round. Studio must stay inactive on production, including `?review=1`.

Illustration figures remain minimal: no eyes, eyebrows, mouth or expressions. The later 9 December founder review explicitly permits a subtle nose outline on each of the three materials-workshop figures, superseding the earlier no-nose instruction for that illustration only. Preserve the left figure's Ed-inspired hair, head and beard outline, original artwork and provenance.

Never invent BAMBU projects, testimonials, commercial claims or manufacturer work. Distinguish the founder's previous professional experience from BAMBU's own contracts. Never access or reuse former-employer confidential information. Keep internal costs, margin, profit and confidential supplier information out of client-facing pages, APIs and exports. Cult's private systems are not authorised by the existence of a partnership discussion. Preserve the Zero Workspace outreach hold until at least 23 March 2027, with no automatic release.

Follow the latest presentation decisions in `docs/reviews/2026-12-09-founder-review-03.md`. The explicit detailed-project introduction and removal of visible previous-role notes supersede Review 02's homepage-only presentation limit. Preserve historical career/project provenance in repository records and truthful building-reference image descriptions; a wording edit does not establish that an earlier contract originated with BAMBU.

BAMBU does not provide a Maintenance & aftercare service. The founder's later explicit service withdrawal supersedes earlier repeated maintenance wording. Keep ordinary project handover, commissioning, warranties and agreed completion/snagging responsibilities, without promising ongoing maintenance.

## Implementation and continuity

The site is static HTML/CSS/JavaScript with a sizeable existing style cascade. Prefer narrow changes to broad refactoring. Coordinate active work and isolate changes before parallel implementation. Do not overwrite another agent's branch or feature.

Update the development register, handover, decisions, roadmap and testing records after meaningful milestones. Record exact branches/commits, tests actually run, deployment evidence, known limitations and the next executable action. Source checks do not prove rendered acceptance.

Run proportionate behavioural and security checks for interactive features. Current release gates are documented in README, `.github/workflows/site-quality.yml` and `docs/TESTING.md`; distinguish historical failures from current results. Review 07 passed all applicable pre-release gates: zero static errors, 22 Studio tests, 137/137 checks in each of Chromium/WebKit and 405 cross-engine route checks. The card regression checks rendered text inside each card at six widths from 320 to 1920 px; page-level overflow alone cannot detect text clipped by an individual card. The separate path-filtered audience workflow retains its prior acceptance. Actual production rendering is verified; the post-main repeat and current anonymous file comparison are tracked separately in the release log. Do not reuse Review 06's historical 654-file match as evidence for a later source tree. Use actual browser evidence for visual sign-off, and never claim a physical phone test from viewport emulation.
