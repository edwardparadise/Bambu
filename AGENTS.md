# BAMBU website development

## Review 08 continuation in progress — 9 December 2026

Ed's latest “also” request continues the explicitly authorised final corrections and deployment. On Who we work with, use the existing footer lounge for Occupiers, retain the Landlords and Operators photographs, give Agents the existing marble lift-lobby photograph, remove all four legacy image captions and add restrained hover/focus image movement with reduced-motion support. This supersedes Review 03 entry 73 for this route only; homepage choices remain. See `docs/reviews/2026-12-09-founder-review-08.md`. Continue from verified checkpoint `2acd9927`; candidate CI and hosted/deployed acceptance are pending. No new Access, draft-storage or enquiry change is authorised or needed.

Review 07's post-main full-file job `148288631418` has now failed on all 46 HTML files. The same failure occurred in Review 06 job `148270366266`; all non-HTML assets pass and focused current anonymous HTML comparisons match exactly. The runner-specific cause is not yet established. Preserve exact-byte verification and add safe diagnostics; never describe this inherited CI result as a complete pass or weaken the comparison to hide it.

## Scope and source of truth

This repository is the BAMBU Interiors website. It is separate from the Space by BAMBU application. Continue from the latest verified checkpoint in `docs/HANDOVER.md` and `docs/development-register.md`; read the dated decision records before changing an approved design. Preserve existing branches, original assets and uncommitted work.

GitHub is the permanent source of truth for website development. Company documents belong in the authorised SharePoint master. Do not duplicate this repository into another document store.

## Authorisation and releases

Review 07 is deployed from exact tested application `055ee53665fa1fbdf19a69ad3d57ebe293605728`, merged through PR #64. It corrects the clipped Approach service cards with three-plus-two desktop rows, two tablet columns and one phone column, preserving all five service links and images. Ed explicitly authorised this correction and deployment; that approval has been used and the live result is verified. See `docs/RELEASE-REVIEW07-20261209.md` for application, tests, deployment and rollback evidence. All earlier approved content remains, including Review 06's Journal/Contact refinements and authorised public opening.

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
