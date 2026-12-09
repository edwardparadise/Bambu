# Founder website review 02 — 9 December 2026

Status: draft selections submitted through **Copy brief for our chat**, recorded for protected-preview implementation. Production deployment requires separate approval. Source checkpoint at receipt: `9cbf49decd17760dceb40180b9e019769491c779`; deployed application at receipt: `54e8c00eb92a3a8c6d61017a683c496817a54bb3`.

The cumulative submission contains 32 entries: it repeats all twenty entries preserved in [Review 01](2026-12-09-founder-review-01.md) and adds the twelve entries reproduced below. Implement only the additional changes. Review 01 remains incorporated, including the Agents footer-photo request overriding the interim `cata.webp` choice and the nose-outline Approach illustration. Do not regenerate artwork or clear browser-local review history.

## Implementation mapping

| Additional submitted item | Treatment |
| --- | --- |
| Project introduction | Apply the friendly start-up introduction, with light spelling and punctuation corrections. This is a homepage-only copy decision. |
| SAGA description | Apply the supplied space planning, licence, services, finishes and weekend delivery account in three paragraphs. Use British `licence` and full sentences. |
| SAGA photo paragraph, empty wording | Remove the paragraph entirely. Preserve the existing factual building/location/marketing-reference image alt text and thumbnail labels. |
| MSCI description | Apply the supplied 24,000 sq ft carpet, furniture, building coordination, services, tile-design and Christmas delivery account in three paragraphs. Correct `of the Christmas period` to `over the Christmas period`. |
| `London` location | Targets MSCI: `10 Bishops Square London`. The footer office address is unrelated and remains intact. |
| `KING’S CROSS` location | Targets Havas: `KING’S CROSS PANCRAS SQUARE`. SAGA already has its own Pancras Square location. |
| Homepage process illustration | Retain `workshop-story-v1.webp`; widen its desktop column from half to three-fifths of the available grid, and use the selected cover fit at right centre to crop the empty left paper. Remove the 280 px height cap on the stacked layout. No raster modification. |
| Process introduction | `From our first conversation to life in your new space!` |
| Brief phrase | `Let’s get the brief right together.` |
| Feasibility phrase | Already `See what works for your space.`: no change. |
| Design and approvals | Apply the supplied landlord meetings, Licence to Alter and building-control wording. |
| Aftercare | Apply the supplied maintenance and adapting-workplace wording. |

Eleven of the twelve additional entries change source content or presentation. All original image assets, homepage link destinations, project controls and Review 01 audience choices remain intact. The stylesheet query is refreshed to `founder-review-20261209c`.

## Context and factual boundaries

The 6 December approved homepage integration already recorded the founder's instruction to remove previous-role wording from the homepage only (`development-register.md`, “Approved six-section cinematic homepage production integration”). The latest explicit introduction replaces the restored homepage attribution. The detailed experience page still explains that projects come from the careers of the BAMBU team. This review does not establish that those contracts originated with BAMBU.

All three SAGA photographs were inspected and remain building-reference photographs: one exterior and two open-plan interiors. Removing the visible homepage paragraph does not change their provenance or establish that they depict the described completed meeting-room works. The existing truthful image descriptions and the detailed experience-page explanation remain. No replacement project photography or former-employer confidential information was obtained.

The enlargement is a CSS presentation change. At desktop widths the illustration frame is 20% wider than the equal-column baseline, before the closer cover crop. Removing the stacked-layout height cap alone does not enlarge a 390 px-wide image, whose existing 3:2 frame was already below that cap. Do not claim mobile visual acceptance without an actual check.

## Verification checkpoint

Source comparisons against the received checkpoint passed: all 41 anchor destinations, 34 image references/descriptions/dimensions, ten thumbnail labels and Review 01 audience markup are unchanged. Havas prose is identical and only its location changes. All 33 IDs are unique; seven tab controls retain valid unchanged panel relationships. SAGA and MSCI each have three non-empty paragraphs, and no empty SAGA credit remains. The existing workshop image is 1672 × 941 and 208,114 bytes. CSS changes are scoped to the homepage process section; whitespace checks pass.

Implemented application `1370618266903159727a2b144443ef6aebe21a77` matches checked tree `2c04bb6a9379abc268008e0132b4f4e5a914cfb5`. Successful protected-preview build `28f9c24b-8a7a-481f-b411-13bff30b2ec3` produced deployment `66c3e3d8-1dd7-422c-883f-febbe4916218`, tag `1370618`, at 14:27:01 Bangkok on 9 December 2026. Build completed at 14:27:04. Existing Studio logic is unchanged, so its previously passing nineteen-test suite was not repeated for these copy/CSS edits.

Actual authenticated desktop screenshots confirmed the new introduction, complete SAGA/MSCI text without clipping, the two changed locations, all four process wording changes and the larger workshop image with all three people retained. Each long project panel measured about 557 px, matching its content height with visible overflow. The process frame increased from 566.19 × 377.45 px to 679.42 × 452.94 px; the original image decoded at 1672 × 941 with cover/right-centre fit. No horizontal page overflow was observed. Studio opens and lists the new wording/image, with Export review available. No review state was cleared or QA choice saved. Broader release blockers and device acceptance remain recorded in `../TESTING.md`.

## Original additional entries

```text
DRAFT · Selected experience from the BAMBU team’s previous roles.
Page: /
Wording: As a start up we don't have many projects to showcase, so for now there's just a few and we look forward to featuring your next project here!

DRAFT · Bespoke upholstered seating for larger meetings, acoustic fabric wall finishes, integrated AV,
Page: /
Wording: We provided space planning services to reconfigure the open plan layout and introduce a new meeting room. We assisted with the license to alter application to submit to the superior landlord and their consultants. The works included alterations to the existing HVAC and suspended lighting system. With bespoke upholstered seating, acoustic fabric wall finishes, integrated AV, and alterations to fire alarms and access control systems. The works were carried out over weekends and completed in 2 weeks.

DRAFT · Photos show the Pancras Square building and its shared spaces.
Page: /
Wording:

DRAFT · Carpet replacement, raised-floor adjustments, underfloor power and data relocations, and coordi
Page: /
Wording: We carefully planned works for MSCI to replace their carpet throughout 24,000 sqft. The works included removal and replacement of their existing furniture and required careful planning with the building management team for removals and for new furniture deliveries. During the works we carried out raised-floor adjustments, underfloor power and data relocations. The manufacturer of the carpet tiles provided a design based upon the layout of the furniture, the installations required careful installation with each tile matching the design layout provided. Works were carried out of the Christmas period to minimise disruption to the workplace.

DRAFT · London
Page: /
Wording: 10 Bishops Square London

DRAFT · KING’S CROSS
Page: /
Wording: KING’S CROSS PANCRAS SQUARE

DRAFT · workshop-story-v1.webp
Page: /
Image: /assets/process/workshop-story-v1.webp
Fit: cover; position: original
REQUEST: can we make the image larger please

DRAFT · From the first conversation to life in your new space.
Page: /
Wording: From our first conversation to life in your new space!

DRAFT · Get the brief right.
Page: /
Wording: Let's get the brief right together.

DRAFT · See what works for your space.
Page: /
Wording: See what works for your space.

DRAFT · We bring design, finishes and programme together. We help with landlord meetings and Licence to
Page: /
Wording: We bring design, finishes and programme together. We help with landlord meetings, Licence to Alter applications and ensure your fit-out will meet building control regulations.

DRAFT · We stay on hand to resolve snagging, answer questions and help you adapt the workplace as your
Page: /
Wording: We stay on hand to answer questions about how to maintain your space and can help you adapt the workplace as your business changes.
```
