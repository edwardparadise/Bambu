# Ed Paradise — extended office portrait

## Founder request and source

On 9 December 2026 Ed reported that the Team photograph still had not been extended with a CGI background to fill its frame. The source implementation used the original square `ed-paradise.webp` (900 × 900) with `object-fit: contain` inside a 3:2 card, exposing a charcoal strip on each side. The actual protected preview showed that implementation with shared-script query `release-final-20261209b`; the missing edit was not explained by an older loaded release.

The supplied 102-entry Review 05 export still lists the original portrait with no image request. This chat instruction adds the portrait edit to the 21 new export requests. The faceless restriction is specific to the materials-workshop illustration and does not apply to Ed's photographic portrait.

## Asset and provenance

- Edit target: the existing, labelled repository portrait `ed-paradise.webp`; original preserved unchanged.
- Method: built-in Image Generation tool, identity-preserving edit/outpainting. No external image API or paid service was configured.
- Generated output: 1536 × 1024 RGB PNG; viewed as part of generation.
- Website derivative: `assets/people/ed-paradise-office-wide-v1.webp`, 1536 × 1024, 1,309,542 bytes.
- SHA-256: `e936ec61d1a9f5ebfa499cb3723b3dd8cbde98ac3161576952ab964ef32407ab`.
- ImageMagick performed lossless WebP encoding only. Decoded RGB pixels exactly equal the generated PNG. This is not a claim that the generated subject pixels exactly equal the original photograph.
- Team uses the wide derivative with true intrinsic dimensions and `object-fit: cover`, retaining the same organic 3:2 frame and existing disclosure controls.
- Studio offers both the wide derivative and original square portrait as named alternatives. Its final-round storage namespace remains unchanged.

The output is a review draft for Ed to assess for likeness as well as composition. The source portrait, head/hair/beard, dark jacket and white shirt guided the edit; no claim of pixel-identical preservation of the person is made.

## Exact generation prompt

> Use case: identity-preserve. Asset type: BAMBU website Team profile photograph, landscape 3:2. Edit target: the supplied original square portrait of Ed Paradise. Primary request: extend the existing blurred office background with seamless realistic CGI/outpainting to fill a wider 3:2 team card, preserving the original person. Expand the canvas only at the left and right, about 25 percent of the original width on each side. Keep the original photograph centred and at the same relative vertical scale, with the face, hair, beard, expression, skin, dark navy jacket and white shirt exactly as supplied. Extend the softly blurred glass office, warm light and architectural surfaces naturally into both new side areas; continue the jacket shoulders naturally only where necessary at the lower edges. The new background should have the same shallow depth of field, daylight direction, soft warm/neutral tones and photographic realism as the source. Composition: 3:2 landscape, full bleed, original head and shoulders remain large, hair completely within frame, no cropping of the head, ample background around the sides. Do not redraw, beautify, retouch, age, slim, change or stylise the person's face or clothing. No second person, no facial alteration, no edge strips, no mirrored or stretched copies, no blank margin, no artificial blur around the person's edges, no text, logos, frame or watermark. Deliver a single finished landscape photographic composite, not a layout or before/after.

## Acceptance

Source, generated-image inspection and actual hosted rendering are complete. The served wide image decodes at 1536 × 1024 and fills the observed 368 × 246 frame with cover fit; the actual screenshot has no dark side strips. Existing Team disclosure and new frame-coverage checks pass in Chromium and WebKit at 390, 768 and 1440 px. Both portrait alternatives appear in the hosted Studio. Full build/deployment and CI evidence is in Review 05. Likeness remains for Ed’s final review. Production and Access are unchanged.
