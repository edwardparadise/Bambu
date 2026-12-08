# Editorial acceptance checkpoint — 8 December 2026

Status: source candidate only. Not browser accepted and not deployed by this checkpoint.

## Verified starting point

- Review branch: `review/editorial-sitewide-20261208`; original review SHA and rollback: `586e942c9491950c841030ca34bcd392b20aabc1`.
- Blue swipe reference: `36bc6cb72e9e67de5f639a58f64e3956ae7dc3b6` on the separate Original Blue Stack branch.
- Original production source: `c3da6abf3dbef642cdfa9553bc38f51589ff85b6` (Rev09); do not modify production or the reference.
- Existing workflow [48081425725](https://github.com/edwardparadise/Bambu/actions/runs/48081425725) failed in both Chromium and WebKit: `/case-studies` at 390 CSS px had fewer than two meaningful cards. Both JavaScript syntax checks succeeded. Tests served local source; they did not establish deployed-preview acceptance.
- Existing review evidence is encrypted. No private chat contents, screenshots or credentials have been put in this public repository. Earlier design decisions are recorded in [EDITORIAL-SITEWIDE.md](EDITORIAL-SITEWIDE.md), [ORIGINAL-BLUE-STACK.md](ORIGINAL-BLUE-STACK.md) and [development-register.md](development-register.md). Full historical screenshot and individual button-option approval recovery remains incomplete.

## Decision register

- Preserve the original blue identity, original photos, credits, source text and three selected projects; no red redesign or new visuals.
- Use existing real stages as chapters on narrative routes; keep guides, forms, legal content, team and Journal naturally readable. Existing furniture-partnership source remains untouched, not part of a release.
- Keep desktop classic by default; no new global route swipe interception.
- Fix case-study opening adapter without splitting its horizontal project gallery or photograph tracks.
- Use muted bronze menu glyph and matching close state; reserve cyan emphasis for the enquiry link. Try a shared quiet curved underline on the three opening actions; change the second opening action to Explore services. Visual confirmation remains required.
- Remove the automatic analytics prompt, not the requirement for affirmative consent. Provide explicit choices on /privacy, keep analytics off until accepted, and clear accessible analytics cookies and reload on withdrawal. Regression test uses intercepted synthetic Google script, never real tracking.
- Remove detected numerical floor areas in homepage, case-study and office-refurbishment marketing copy; retain original previous-role attribution and substantive scope. Remove numerical placeholder example from the enquiry form.
- No changes to access configuration, production routes, infrastructure, third-party contact or the SPACE repository.

## Route checklist

Source reviewed for the 38 active sitemap routes plus the existing privacy route. Target mode below applies to touch/card preference; classic remains available. Prior CI is evidence for the prior SHA only. Every row requires new acceptance on this candidate.

| Route | Target | Candidate acceptance |
|---|---|---|
| `/services` | Deck | Pending |
| `/approach` | Deck | Pending |
| `/workplace-design` | Deck | Pending |
| `/commercial-fit-out` | Deck | Pending |
| `/construction-management` | Deck | Pending |
| `/furniture-ff-e` | Deck | Pending |
| `/av-technology` | Deck | Pending |
| `/landlord-refurbishment` | Deck | Pending |
| `/working-with-bambu` | Deck | Pending |
| `/delivery-network` | Deck | Pending |
| `/material-innovation` | Deck | Pending |
| `/` | Hybrid | Pending |
| `/tenants` | Hybrid | Pending |
| `/landlords` | Hybrid | Pending |
| `/operators` | Hybrid | Pending |
| `/case-studies` | Hybrid | Pending |
| `/agents` | Classic | Pending |
| `/contact` | Classic | Pending |
| `/feasibility` | Classic | Pending |
| `/licence-to-alter` | Classic | Pending |
| `/fit-out-guide` | Classic | Pending |
| `/office-refurbishment` | Classic | Pending |
| `/office-relocation` | Classic | Pending |
| `/furniture-partnership` | Classic | Pending |
| `/maintenance-aftercare` | Classic | Pending |
| `/flexible-workspace` | Classic | Pending |
| `/project-budgeting` | Classic | Pending |
| `/project-programme` | Classic | Pending |
| `/space-brief` | Classic | Pending |
| `/lease-decision` | Classic | Pending |
| `/landlord-readiness` | Classic | Pending |
| `/fitout-readiness` | Classic | Pending |
| `/project-glossary` | Classic | Pending |
| `/about` | Classic | Pending |
| `/team` | Classic | Pending |
| `/journal` | Classic | Pending |
| `/journal-higher-risk-buildings` | Classic | Pending |
| `/journal-introducing-bambu` | Classic | Pending |
| `/privacy` | Classic | Pending |

Other source routes outside the active sitemap (including redirects, brand-review, concept, materials-lab and journal-materials-in-use) have not been republished or reclassified. Audit reachable utility/deep-link routes before final approval.

## Acceptance and next action

Run `tools/test_editorial_sitewide.py` in both Chromium and WebKit on the candidate. Inspect any failures, especially gallery chapter geometry, classic route assertions, menu contrast, 320 px action layout and the consent request/withdrawal check. Existing workflow is branch-scoped and performs no production deployment.

Still open: actual card peek with title and a one-time non-flashing lift, reliable fold/rotation and resize preservation, homepage intro and first-swipe latency, real Back/deep-link/gallery restoration, accessible focus and reduced-motion checks beyond existing tests, menu and enquiry interactions, complete copy/contact/rights review, actual preview browser acceptance, physical iPhone/Android/foldable checks, verification that access protection covers the preview hostname. The added consent test is a controlled network interception, not an end-to-end Google test. No physical hardware has been tested.

If execution is interrupted, resume from the head of this branch after checking for concurrent changes. The review source rollback is the exact prior SHA above. Update preview only after checks and existing access protection are verified; no live deployment without explicit DEPLOY approval.
