# Materials illustration provenance — 9 December 2026

## Requested change

Ed requested that the left-hand figure in the coloured materials-selection meeting resemble him more, while keeping all figures faceless. The existing website portrait `ed-paradise.webp`, explicitly labelled Ed Paradise in `team.html`, provided the appearance reference.

## Inputs and output

- Edit target: the previous generated **Architectural Materials Selection Meeting.png**, supplied in this conversation as file `file_00000000226882118982a4657c5bb7ff`, Library identity `libfile_d339f38f2b7481919e9fd43b50d1259f`.
- Identity reference: repository `ed-paradise.webp`.
- Editing method: built-in image-generation editing tool, using both local reference paths. No CLI/API key fallback was used.
- New website asset: `assets/process/bambu/materials-workshop-ed-faceless.webp`, 1448 × 1086, 341,482 bytes. This is a WebP quality-90 encoding of the image tool output with no crop, resize or further creative editing.
- Previous coloured target retained as `assets/process/bambu/materials-workshop-colour-option.webp`, 1448 × 1086, 415,726 bytes.
- The original `materials-selection.webp` and earlier `materials-selection-retouched.svg` remain untouched. The SVG had source verification only, not rendered acceptance.

Visual inspection of the generated result confirmed the requested left figure's swept-back hair and beard outline, blank faces on all three figures, bronze pendant band, olive chairs and clear tabletop. This is an AI-edited illustration, not a photograph or a claim of a completed BAMBU project. Retaining composition is a visual assessment, not a claim that every unedited pixel is identical.

## Final editing prompt

> Use case: precise-object-edit. Edit target: image 1, the existing warm paper graphite illustration of three colleagues choosing architectural materials. Identity reference only: image 2, Ed's existing team portrait. Make ONLY the seated man on the LEFT of image 1 look a little more like Ed through his swept-back medium-length wavy hair, fuller back hair, head shape and neatly shaped short beard outline. Keep him seated in exactly the same position and pose, same scale, rolled-sleeve shirt, hand at chin, pencil line weight and pale graphite treatment. CRITICAL: NO FACES: all three people must keep completely blank featureless paper-colour face areas. Do not draw any eyes, eyebrows, nose, mouth, lips, facial expressions or realistic face details. Beard may remain as a delicate graphite border around the jaw like the current illustration, with no mouth indicated. The photo guides only the left person's hair silhouette, outer head shape and beard boundary; do not reproduce its facial features or photographic rendering. Preserve the entire rest of image 1 as closely as possible: the woman and right man, their hairstyles/poses/clothes, all composition/framing, glass meeting room, muted olive upholstery, the bronze exterior of the ring pendant, sample fabrics, timber/stone samples, swatch fan, subtle paper texture, plants and background. Do not add a plan or any drawings to the tabletop. Do not alter the other two people. No text, logos, watermark, new objects, new colours or extra people. Same 4:3 landscape framing.

## Follow-up: subtle nose outlines

The first submitted Studio review on 9 December explicitly asks for a nose outline on each person. This supersedes the earlier no-nose restriction for this scene only; eyes, eyebrows, mouths and expressions remain absent.

- Edit target: `assets/process/bambu/materials-workshop-ed-faceless.webp`, inspected before editing.
- Method: built-in image-generation editing tool, `precise-object-edit`, opaque background. No CLI fallback.
- New asset: `assets/process/bambu/materials-workshop-ed-nose-outline.webp`, 1448 × 1086, 314,398 bytes.
- Git blob: `59695644b5f0de660998c0375f531e5faf6eba99`; SHA-256: `9b100b750a79782cb0f3bc22250d767b2abc95440b4a6c56dfaa78556438a8ee`.
- WebP encoding at quality 92/method 6, with no crop, resize or subsequent creative manipulation. Original fully faceless and all preceding options retained.

The generator output and encoded asset were visually inspected. Each figure has a small graphite bridge-and-tip contour, with the remaining facial areas blank. The left figure's hair and beard boundary, all poses, muted olive chairs, bronze pendant, materials and clear tabletop retain the existing composition. This is visual preservation, not a pixel-identical claim.

### Exact follow-up prompt

> Use case: precise-object-edit. Asset type: BAMBU website materials workshop pencil illustration. Edit target: the supplied existing 1448 × 1086 warm-paper illustration. Make exactly one tiny addition: draw a delicate, understated graphite outline of a nose on EACH of the three people's otherwise blank faces. Each nose must match its person's head angle and the existing light pencil line weight: just a short simple bridge-and-tip contour, no shading or elaborate nostril detail. Keep all three faces otherwise completely featureless: NO eyes, eyebrows, mouth, lips, expressions or additional face rendering. Preserve the left person's swept-back hair, outer head shape and short beard boundary exactly in character. Keep the same three people, their body positions, clothing, hands, scale and composition; all glass partitions, muted olive chairs, bronze ring pendant, material samples, clear tabletop without a floor plan, plants, warm paper texture and pale graphite tone. Do not add, remove, move or redesign any object. Preserve the same 4:3 landscape framing and original dimensions if possible. No text, logo, watermark or new colours. The only intended change is one subtle pencil nose outline per person.
