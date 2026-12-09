# Founder review 09 — Signature Blue and mobile navigation refinements

## Authority and verified starting checkpoint

On 9 December 2026, Ed requested final colour, footer-header and mobile-menu refinements after the preceding release. This continues his explicit final-update deployment sequence, including authority to deploy the completed corrections. Implementation and production deployment of this scoped addition, after verification, are authorised; no further permission is required for the work described here.

The verified repository starting checkpoint is `b8f52ad600944561cc185c69f75aac91dc388738`, “Record verified Review 08 audience release and deployment diagnostics [skip ci]”. The previously deployed application is Review 08, `234b7dc2da761398b363cea2dc85ae332d6fca05`, through PR #65, with application tree `218d6fcaff0d99a55fb8c13dd6ae7891e45a6afb`. Its release evidence is in `../RELEASE-REVIEW08-20261209.md`. The preceding audience-image, caption and interaction changes were already live when this request arrived.

This receipt preserves Review 09's request and implementation decisions. The initial prepared verification notes below are historical; Review 09 is now deployed and verified as application `3771bfda877b3fb2041a462e287d1bd4e159d63a` through PR #66. See the release outcome at the end and `../RELEASE-REVIEW09-20261209.md` for exact observed evidence.

## Exact submitted request

> Sorry more thing now that you are done with these, I want to change the ‘30 years’ in the sentance back to the black or whatever colour it is that matches the rest of that sentance.  And also please can you make sure that the blue in the logo is the new signature blue and that repeats across the site, just checking. And… that plus sign next to the big 30 needs to be the Bambu blue.  And just to double check is the main website now updated with all of this?  Do you need anymore instructions from me?
>
> Also I like that the hamburger stay when we hit the footer when scrolling with to the footer but can we remove the bronze line that goes all the way along - see attached second screenshot.
>
> And please can you fix the fact that the email address disappears to the bottom of the menu and out of aite on the mobile version and the ‘at’ is on a different line…

## Submitted screenshots

The three original attachments are retained unchanged. The materialised files are under `/workspace/scratch/459037f92f77/upload/`; their persistent identifiers and verified hashes preserve their identity independently of that temporary location.

| Filename | Subject | Dimensions | Bytes | Persistent attachment identifier | SHA-256 |
| --- | --- | --- | ---: | --- | --- |
| `IMG_6150.jpeg` | Homepage experience statement and large 30+ | 707 × 1536 | 237,722 | `libfile_d1418f2735388191886897fc5f24a518` | `e993380cee366a95f0851e165bf8d330bbc8141a6c5ea8c3c8d9085fa56069e8` |
| `IMG_6152.jpeg` | Floating hamburger and bronze header line above the footer | 707 × 1536 | 229,742 | `libfile_0dd4e28651b081918b9b0ee0758405d3` | `3682134757f7d5252c67199d076c0c2d8473e55e8b6f1d8e198357eb31f0e7a2` |
| `IMG_6153.png` | Open mobile menu with the orphan “at” and email below the visible area | 1320 × 2868 | 234,373 | `libfile_5283fe025f508191921d4d8212fc48f1` | `2312596d7b7a6056afd6f09d1871b0dd0f34bfb6ea44ca485df420e202176b3e` |

## Requested behaviour and selected implementation

| Request | Implementation | Preserved behaviour |
| --- | --- | --- |
| Return the inline “30 years” to the surrounding sentence colour. | The final `.bambu-experience-years` rule in `feature-home-chapters.css` uses `color: inherit !important`. Remove its redundant local blue variable. | Existing type weight, size, layout and wording remain. The latest instruction supersedes the earlier blue emphasis for this inline phrase. |
| Make the plus beside the large 30 BAMBU Blue. | `feature-why-bambu.css` supplies the scoped `--bambu-signature-blue: #29AAE1` default and uses `color: var(--bambu-signature-blue)` for the plus. | The numeral and experience caption retain their existing treatment. No literal colour fallback is used that the runtime contrast normaliser could convert to the darker link colour. |
| Verify the logo and repeated blue accents. | The active canonical logo already uses exact Signature Blue `#29AAE1`; refresh its cache URLs. Replace the active favicon PNG fallback reference with the new deterministic Signature Blue export described below. Correct the About page's fourth principle background from `#007D9D` to `#29AAE1`, with dark text. | Retain canonical logo geometry, bronze details and intentionally darker readable links `#28566A` on light backgrounds. Preserve historical and original assets. |
| Keep the floating hamburger but remove the long bronze line at the footer. | Suppress only `body > header::after` while `html` has `bambu-footer-in-view`. | Retain the floating menu control, its position and operation, and the separate multicolour accent across the photograph footer. |
| Keep the mobile menu email visible and eliminate the isolated “at”. | Move the email into a direct-child strip at the top of the existing navigation panel. Use one real `mailto:hello@bambuinteriors.co.uk` link with the email address as its complete label. Make the strip sticky inside the scrolling panel. | Preserve all nine primary navigation links in their existing order, the offices and their scroll access, menu closing and focus restoration. No enquiry is sent by this change. |

The email strip has a dark background, suitable stacking order, a minimum 44-pixel link target, visible keyboard focus, a responsive font size and no wrapping within the address. Navigation padding accounts for the sticky strip and the device safe area. The address and office content remain inside the existing menu's scrolling region rather than relying on the document behind it to scroll. Removing the introductory phrase also removes the source of the orphan “at”.

## Brand verification and favicon provenance

The active header/footer logo references use `assets/brand/bambu-a1-primary.svg`, whose blue is already `#29AAE1` (RGB 41, 170, 225) and whose bronze is `#B89B68`. The audit found 83 HTML image references to this primary asset. The canonical horizontal/master variants, Signature 2 variants, blue-B SVG and slider-B SVG also use Signature Blue. Historical cyan assets are retained and are not a reason to recolour all historical files or remove the deliberately darker accessible link blue.

The formerly active raster fallback `assets/brand/bambu-b-blue-32.png` contained the older cyan treatment. It remains unchanged for provenance. The replacement is a technical raster export of the existing correct SVG, with no generated artwork or logo redesign:

| Property | Value |
| --- | --- |
| Source | `assets/brand/bambu-b-blue.svg` |
| Source canvas | Width 64, height 64; `viewBox="0 0 64 64"` |
| Source stroke and background | Signature Blue `#29AAE1`; dark rounded background `#1F1F21` |
| Source SHA-256 | `0d9034e705c42ca685910394f6e8bf137925cc9b633f7c4dc97b56a223663d01` |
| New asset | `assets/brand/bambu-b-signature-32.png` |
| Output | 32 × 32 pixels, RGBA, 906 bytes |
| Output SHA-256 | `ed9b90096fe08e32960a002ae8e34e67508d5545e410c3c2755e5c10a2efe0ee` |

Export command:

```sh
inkscape assets/brand/bambu-b-blue.svg \
  --export-area-page --export-type=png \
  --export-filename=assets/brand/bambu-b-signature-32.png \
  --export-width=32 --export-height=32
```

The output was visually inspected and its pixel data checked: 113 opaque pixels have exact RGB (41, 170, 225), with no pixels matching the old exact cyan RGB (0, 185, 235). Antialiased edges naturally contain blended colours. The source SVG, old PNG and original logo assets remain intact.

## Integration and verification

Implementation spans the two experience feature stylesheets, the new favicon PNG, `style.css`, and `bambu-connect.js`. Root also updates relevant HTML cache references, `bambu-home-review-20261204.js` and the Journal source template `editorial/journal.html.template`, so generated Journal output and existing pages use the same assets. Canonical logo URLs use `?v=signature-20261209`. The cache changes do not rename or reset the Preview Studio storage namespace.

The existing `tools/test_editorial_sitewide.py` suite now checks actual email target and text geometry against both the navigation panel and visual viewport. It verifies a single-line address, an unobscured clickable target, the correct mailto destination and no orphan “at”, at both ends of menu scrolling. It also checks suppression of the header pseudo-element at the footer. A new focused 844 × 390 landscape case checks all nine links remain reachable, the email remains usable, Escape closes the menu, focus returns to the menu control and the previous page scroll position is preserved.

Expected scope is **138 checks per browser engine**. This is the expected count, not a claimed CI pass. Local source and JavaScript checks pass; the changed brand styles also pass whitespace validation. Exact-candidate Chromium/WebKit responsive CI, actual hosted acceptance and production verification remain required before declaring this release live.

The main bare and www website stays public. The base Worker hostname, Worker previews, Preview Studio and Space retain their existing protection. No Access configuration, credentials, saved review choices or Studio storage are changed. Preserve the stable `final-20261209` Studio namespace and all earlier approved work.

## Next executable actions

1. Run the required checks against the exact Review 09 candidate and record the candidate commit/tree and results.
2. Combine exact-candidate portrait and short-landscape browser checks with actual hosted inspection, including email visibility while scrolling, keyboard operation, the footer hamburger and both experience colours. Record emulation and physical-device limits accurately.
3. Promote the verified candidate under the existing deployment authority, confirm the public main and www site serve it, and retain the previous release as the rollback reference.
4. Append the observed release evidence and update the permanent handover, development register and testing records. Until those observations are recorded, Review 09's production status remains pending.

## Observed release outcome

The scoped addition is deployed through PR #66 as exact tested application `3771bfda877b3fb2041a462e287d1bd4e159d63a`, tree `359a55cbb19fa86e405ed4d0e7c4d2ab630a50ae`, identical to tested merge reference `aa18227fe726a3816e21b16773810a6a5f5c0cf8`. Quality run `48313593613` passes static/22 Studio, Chromium/WebKit 138 each and 405 cross-engine checks. Audience run `48313593539` passes 12 cases. The reported short-landscape email/navigation regression passes in both engines.

Production build `1c363b49-11f3-4e8f-9fc0-18e2b6a3ca4a` succeeded at 20:41:22.604 Bangkok, 9 December 2026. Deployment `70352fef-75b3-4dd7-945a-e84d4d9c9f69` serves version `a7b31d1a-5c9b-4151-b5ce-88fbe2a61b39` at 100%. Actual preview/public checks confirm matching dark inline text, correct brand assets, removed footer header rule, retained menu control, visible single-line mailto email, intact links and Escape/focus restoration. All 47 changed public files match anonymously on each of bare main and www. Protected Preview Studio remains available and no saved choices were reset.

The separate automatic post-main workflow passes all source/browser jobs; its strict HTML file comparison fails with added Cloudflare analytics markup in the three diagnostic samples. The release evidence records this inherited checker limitation separately from the independent changed-file match, without claiming the overall push run is green. Physical-device testing is not claimed. No more founder instruction was needed for these already authorised corrections.
