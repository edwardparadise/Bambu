# Founder review 08 — distinct audience images and restrained interaction

## Authority and starting checkpoint

On 9 December 2026, Ed supplied two screenshots of `/who-we-work-with` and requested the existing footer photograph for Occupiers, removal of the four small legacy image captions, correction of the duplicated image, and some life in the images on hover. This is a continuation of his explicit final-update deployment sequence, immediately following his instruction that the preceding correction had his authority to deploy once complete. Implementation and a tested production release of this scoped addition are authorised; no further approval is required for the described changes.

The verified repository starting checkpoint is `2acd9927dab7d676399d55026591ae813f9dabe9`. The previously released application is Review 07, `055ee53665fa1fbdf19a69ad3d57ebe293605728`; its release evidence remains in `../RELEASE-REVIEW07-20261209.md`. This receipt records the new request and selected treatment. Review 08 implementation, exact-candidate CI, actual preview acceptance and production deployment are **verified**. Application `234b7dc2da761398b363cea2dc85ae332d6fca05` is deployed through PR #65; current evidence is in `../RELEASE-REVIEW08-20261209.md`. Earlier release results were not reused as acceptance for this change.

Scope is `/who-we-work-with` only. Preserve the homepage audience choices, all other pages, the shared footer itself and original image files. The main bare/www website remains public; Preview Studio, the base Worker hostname, Worker previews and Space remain private. Preserve the stable `final-20261209` Studio namespace and every saved draft. This change requires no Access or other security configuration change.

## Exact submitted request

> also we have the same piture on both of these images please can you make the occupier picture the one that we use for the footer im sure youo can find it somewhere.. also tehres a refernce under all four of the pictures i have attached which appear to be legacy so please delete all of the - its the workplace furniture and finishes aand material a d finshes and cat a workplace its in really small writign. lastyly, i want those images to come alive a little when you hover over them or something othersie it just feels a bit flat.

## Submitted screenshots

Both supplied screenshots are 2047 × 829 pixels and were visually inspected during the read-only audit. The first shows the identical Workspace operators and Agents photographs and their captions. The second shows the Occupiers materials photograph and the Landlords Cat A photograph with their captions.

| Evidence | Screenshot 1 | Screenshot 2 |
| --- | --- | --- |
| Original filename | `image(20261209-115355).webp` | `image(20261209-115600).webp` |
| Materialised path | `/workspace/scratch/459037f92f77/upload/image(20261209-115355).webp` | `/workspace/scratch/459037f92f77/upload/image(20261209-115600).webp` |
| Persistent attachment identifier | `libfile_36786d50e3c48191b3f89329e1b5ad80` | `libfile_21a26a357d788191b8d275e9b082c053` |
| SHA-256 | `9a974e7f0edc134572c8bc511331e098f0b0dda6392231091c8e98cac047b64a` | `74ff921e624b949c87beb80ec20a0b99cac64cfe0eb01c6ca164d66765c713f1` |

## Selected image mapping

The named Occupiers request is followed literally. Separately, replace the Agents image to resolve the reported Operators/Agents duplicate. This changes two images, retains two and gives all four cards distinct images without changing unrelated content.

| Card | Starting image | Selected image | Intrinsic dimensions | Treatment |
| --- | --- | --- | --- | --- |
| Occupiers | `/assets/r3/materials.webp` | `/assets/visuals/cult-audience/landlord-lounge.webp` | 1440 × 1650 | Use the exact existing footer photograph, proportionally cropped with `object-fit: cover` and `object-position: 50% 59%`. |
| Landlords | `/assets/r3/cata.webp` | `/assets/r3/cata.webp` | 1500 × 844 | Retain current Cat A workplace image. |
| Workspace operators | `/assets/r3/furniture.webp` | `/assets/r3/furniture.webp` | 1500 × 844 | Retain current curved-seating workplace lounge image. |
| Agents | `/assets/r3/furniture.webp` | `/assets/r3/landlord.webp` | 1500 × 844 | Use the existing office lift-lobby image as a distinct commercial viewing context. |

The new Agents selection is the implementation decision for removing the duplicate. It is not a claim that Ed named that particular asset. All images must fill their frames without stretching; retain correct intrinsic dimensions and descriptive alternative text for the selected content.

## Asset provenance and superseding decisions

The footer image is conclusively identified by both source and review history:

- At the starting checkpoint, `style.css:1935` uses `/assets/visuals/cult-audience/landlord-lounge.webp` in `.bambu-photo-footer .bambu-photo-invitation`, with `center 59%/cover` positioning. The current footer is therefore the source of the Occupiers choice, not an inferred similarly named photograph.
- `2026-12-09-founder-review-01.md`, the Agents image row, explicitly records this path as the current footer photograph. Review 02 preserves that earlier decision. These records concern the homepage Agents choice, which remains unchanged by Review 08.
- `assets/visuals/cult-audience/landlord-lounge.webp` is 1440 × 1650 pixels and 119,910 bytes. Visual inspection confirms a black tubular-frame chair, a striped rounded chair, framed artwork, greenery and timber flooring. Its repository introduction is commit `1f191fc69a4e2984f053c700fe90821d7b3f3ff8`, “Deploy approved Blend A cinematic audience selector”, on 5 December 2026.
- `assets/r3/landlord.webp` is 1500 × 844 pixels and 133,676 bytes. Visual inspection confirms a marble-and-brass commercial lift lobby with a City skyline view. Its repository introduction is commit `b5c36d39c059ba2c75878ff507be2f059075e22e`, “Refine BAMBU layouts, project sequence and architectural studies”, on 19 November 2026. Reusing it does not identify the building as a BAMBU project or add a project attribution.
- `/assets/visuals/cult-audience/agent-meeting.webp` was considered and visually inspected. It depicts dining tables set with wine glasses, so the commercial lobby was selected as a closer fit for the Agents card's existing viewing message.

Review 03 entries 70–73 deliberately applied materials to Occupiers, Cat A to Landlords and furniture to Operators. Entry 73 explicitly requested the homepage Operators image for Agents, so it also applied furniture to Agents on `/who-we-work-with`. Review 08 supersedes that duplicate-image decision in **Review 03 entry 73 on this route**, and supersedes the earlier Occupiers image selection here with the newly requested footer photograph. The historical review remains intact. Homepage selections and the footer photograph itself remain unchanged.

## Captions, motion and accessibility

Remove the four legacy `<figcaption>` elements completely from the audience card markup, rather than hiding them visually:

| Card | Caption to remove |
| --- | --- |
| Occupiers | `Materials and finishes` |
| Landlords | `Cat A workplace` |
| Workspace operators | `Workplace furniture and finishes` |
| Agents | `Workplace furniture and finishes` |

Retain all four red kickers, audience headings, body copy and existing links. Preserve their reading order and accessible focus behaviour. Do not turn the whole card or image into a new destination as part of this image-only interaction.

Add restrained image scale and brightness feedback on pointer hover and equivalent feedback when an existing card link receives keyboard focus through `:focus-within`. Keep the effect within each image frame so it causes no layout movement, spill or clipped text. Honour `prefers-reduced-motion: reduce` by suppressing animated movement and scale, while preserving visible keyboard focus and any immediate, subtle non-motion feedback. Touch layouts must remain usable without hover. These are implementation requirements, not completed verification results.

## Verification and release status

Implementation and the four exact image choices are verified. Local Journal/static, 22 Studio tests, correct image dimensions, unchanged audience copy/links and independent CSS/accessibility inspection pass. Exact candidate run `48302353883` passes Chromium and WebKit 137/137 each and 405 cross-engine checks; all reports identify merge-reference `efb5e5d64ba4de3a7564424763b82f5c89f2ba44`, whose tree equals application `234b7dc2da761398b363cea2dc85ae332d6fca05`.

The existing protected preview and main website now serve the tested source. Actual normal-motion inspections verify both image rows, zero captions, proportional crops, contained hover and keyboard feedback, visible focus and no page overflow. Homepage source is unchanged; Access and saved Studio choices were not altered. PR #65 is observed merged, production serves version `b9eb557d-7481-40b8-8fcd-09bdfa4d38f6` at 100%, and all 654 public files match the current application anonymously, and both changed files match www. The release record contains full evidence, separately tracked post-main CI verification and rollback references.
