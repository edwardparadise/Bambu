# BAMBU website development

## Scope and source of truth

This repository is the BAMBU Interiors website. It is separate from the Space by BAMBU application. Continue from the latest verified checkpoint in `docs/HANDOVER.md` and `docs/development-register.md`; read the dated decision records before changing an approved design. Preserve existing branches, original assets and uncommitted work.

GitHub is the permanent source of truth for website development. Company documents belong in the authorised SharePoint master. Do not duplicate this repository into another document store.

## Authorisation and releases

Review 06 is explicitly authorised by Ed’s latest message: implement and deploy the Journal image/caption and Journal/Contact background sketch refinements using creative judgement, then remove the main website sign-in requirement so friends can access it without his password. This supplies both production and scoped public-access approval; do not ask again. Keep Preview Studio and Space private, preserve all stored choices and originals, and verify anonymous public access separately from authenticated preview access. See `docs/reviews/2026-12-09-founder-review-06.md`.

Review 05 (102 cumulative entries, 21 new, plus the chat-requested wide Team portrait) is deployed and verified on production and the protected preview from application `4f3532bd105eeeb0eb992bac66910be882539e80`, PR #62. All current CI and hosted checks pass. Ed’s subsequent instruction, “Make it live replace the existing website and DEPLOY”, explicitly authorises this exact Review 05 production release. Do not ask for that approval again. Preserve stable final-review storage and original assets. See `docs/RELEASE-REVIEW05-20261209.md` for release authority, deployment evidence and rollback references. Later unsupplied Studio choices still remain drafts.

Routine reversible website development, isolated testing and the existing protected review preview are authorised. Production deployment, expenditure, security/access changes and destructive operations require explicit founder approval. Ed's 9 December instruction expressly authorises the production release recorded in `docs/RELEASE-20261209.md`; do not request that same approval again for its checked scope. Later Studio tweaks remain drafts and need a new release decision. The approval does not include security/Access changes or waive release gates.

Use the existing branch preview configuration and an exact tested commit for preview builds. For the authorised production release, verify the production target and use its existing release workflow after the gates pass. Do not run a generic `wrangler deploy` command against an unverified target; the repository configuration names the production Worker. Preserve the documented production source/version rollback references.

The latest authorised Review 05 release is deployed from `4f3532bd105eeeb0eb992bac66910be882539e80` and verified in the signed-in production browser. Active deployment `469cef54-edc2-4a38-b847-7e439797ff35` routes 100% to version `55e63dbd-8847-4030-bae7-f7b76e01799b`. Existing Cloudflare Access still protects the production domains; public opening is awaiting a separate, specific approval while the review preview must stay private. Do not describe the site as publicly launched or treat an Access redirect as a served-file match. See `docs/RELEASE-REVIEW05-20261209.md` for current deployment, gates and rollback evidence.

Do not weaken Cloudflare Access to obtain a screenshot. A hostname gate or `noindex` directive is not authentication. Keep draft editing local to the reviewer's browser unless a separate authenticated persistence service is approved. Do not send messages, publish enquiries or contact external parties without authorisation.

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

Run proportionate behavioural and security checks for interactive features. Current release gates are documented in README, `.github/workflows/site-quality.yml` and `docs/TESTING.md`; distinguish historical failures from current results. Review 05 passed all pre-release gates: zero static errors, 22 Studio tests, 134/134 checks in each of Chromium/WebKit, 405 cross-engine route checks and 12 audience cases. The Review 05 automatic post-main repeat is recorded in the release log; unauthenticated production byte comparison remains blocked by the existing Access gate, with no byte-match claim. Use actual browser evidence for visual sign-off, and never claim a physical phone test from viewport emulation.
