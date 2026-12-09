# BAMBU website development

## Scope and source of truth

This repository is the BAMBU Interiors website. It is separate from the Space by BAMBU application. Continue from the latest verified checkpoint in `docs/HANDOVER.md` and `docs/development-register.md`; read the dated decision records before changing an approved design. Preserve existing branches, original assets and uncommitted work.

GitHub is the permanent source of truth for website development. Company documents belong in the authorised SharePoint master. Do not duplicate this repository into another document store.

## Authorisation and releases

Routine reversible website development, isolated testing and the existing protected review preview are authorised. Production deployment, expenditure, security/access changes and destructive operations require explicit founder approval. Do not use generic `wrangler deploy`: the repository configuration names the production Worker. Use the existing branch preview configuration and an exact tested commit for an authorised preview build.

Do not weaken Cloudflare Access to obtain a screenshot. A hostname gate or `noindex` directive is not authentication. Keep draft editing local to the reviewer's browser unless a separate authenticated persistence service is approved. Do not send messages, publish enquiries or contact external parties without authorisation.

## Brand and content

Use professional British English. Current approved Signature Blue is `#29AAE1`; readable links on paper use `#28566A`. Warm paper is `#F4F3EE`, bronze `#B89B68`, terracotta `#AA4850`, slate `#34464A`. Preserve the original wordmark, the approved homepage logo movement and the restrained colour-edge discipline treatment.

The founder has requested a preview/select/edit process for wording, imagery and design throughout the website. A draft choice is not a production approval. Keep original options available and make saving, export, comparison and undo understandable.

Illustration figures remain minimal: no eyes, eyebrows, mouth or expressions. The later 9 December founder review explicitly permits a subtle nose outline on each of the three materials-workshop figures, superseding the earlier no-nose instruction for that illustration only. Preserve the left figure's Ed-inspired hair, head and beard outline, original artwork and provenance.

Never invent BAMBU projects, testimonials, commercial claims or manufacturer work. Distinguish the founder's previous professional experience from BAMBU's own contracts. Never access or reuse former-employer confidential information. Keep internal costs, margin, profit and confidential supplier information out of client-facing pages, APIs and exports. Cult's private systems are not authorised by the existence of a partnership discussion. Preserve the Zero Workspace outreach hold until at least 23 March 2027, with no automatic release.

Follow the latest presentation decisions in `docs/reviews/2026-12-09-founder-review-03.md`. The explicit detailed-project introduction and removal of visible previous-role notes supersede Review 02's homepage-only presentation limit. Preserve historical career/project provenance in repository records and truthful building-reference image descriptions; a wording edit does not establish that an earlier contract originated with BAMBU.

BAMBU does not provide a Maintenance & aftercare service. The founder's later explicit service withdrawal supersedes earlier repeated maintenance wording. Keep ordinary project handover, commissioning, warranties and agreed completion/snagging responsibilities, without promising ongoing maintenance.

## Implementation and continuity

The site is static HTML/CSS/JavaScript with a sizeable existing style cascade. Prefer narrow changes to broad refactoring. Coordinate active work and isolate changes before parallel implementation. Do not overwrite another agent's branch or feature.

Update the development register, handover, decisions, roadmap and testing records after meaningful milestones. Record exact branches/commits, tests actually run, deployment evidence, known limitations and the next executable action. Source checks do not prove rendered acceptance.

Run proportionate behavioural and security checks for interactive features. Existing static release checks are documented in README and `docs/TESTING.md`; compare failures with the verified baseline before attributing them to a new change. Production remains blocked by unresolved release gates. Use actual browser evidence for visual sign-off, and never claim a physical phone test from viewport emulation.
