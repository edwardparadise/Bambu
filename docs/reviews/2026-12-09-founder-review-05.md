# Founder review 05 — additional edits and portrait correction

## Receipt and scope

Received `Pasted text(8).txt`, SHA-256 `937855d7616500ff157491153880d1674d1bc62604c815d1a86bd565613bf150`. The exact submission is preserved in `2026-12-09-founder-review-05-submitted.txt`. It contains 102 DRAFT entries: the previous 81 entries are unchanged, followed by 21 additions. The earlier duplicate assessment applied only to `Pasted text(7).txt` and remains correct for that earlier file.

Ed also explicitly asks in chat for his Team photograph's background to be extended using CGI to fill the available space. The current 900-square image was contained inside a 3:2 charcoal-backed card. Signed-in inspection confirmed that the actual preview was serving the latest released source but lacked this edit. No browser draft was cleared or replayed.

Start from source checkpoint `cc0dcb163bd29a45b2345e6f3a65e6e4d721b2b7` on `review/founder-completion-audit-20261209`. These additions are for the existing protected review preview. The previous production approval covered Reviews 01–04; later Studio changes remain drafts. Keep production at its verified application `b79d4648211c60bfc494bb0680c14915fc2ccf92`, preserve existing Access and the stable `final-20261209` review namespace.

## Implementation mapping

| Entry | Request and intended result |
| --- | --- |
| 82 | Remove the black backing from “30 years”; retain Signature Blue lettering. |
| 83 | Use bronze for WHY BAMBU and preserve the existing surrounding background. |
| 84 | Replace the old workbook wordmark with the approved primary SVG on all six pages; preserve workbook wording and correct the download's inaccurate four-page label. |
| 85 | Remove the additional BAMBU/Cult partner masthead, retaining the shared BAMBU navigation/header and footer. |
| 86 | Lift the opening after that removal, match site Manrope typography and scale, use bronze for its kicker and remove the red line. |
| 87 | Apply supplied intro wording with Bambu capitalisation. |
| 88–89, 92 | Remove the duplicate Start the conversation and Explore the furniture actions. |
| 90 | Remove the repeating Furniture with character paragraph. |
| 91 | Redesign six benefit cards with varied restrained brand surfaces and accessible hover/focus treatment; respect reduced motion. |
| 93 | Bronze setting filters with a real selected state; All settings must lose its selected styling when another setting is chosen. |
| 94 | Match setting typography and rounded action shapes to the site; align View products with the heading and image's right edge where space allows. |
| 95 | Remove the whole secondary enquiry/contact section and associated handlers. |
| 96–97 | Apply Bambu wording in the partner team introduction and Tequila description. |
| 98–100 | Remove Discuss your reception/meeting room links and reconcile all links to the deleted brief destination. |
| 101 | Remove every Add to brief/shortlist control and associated storage/form logic, retaining the existing product gallery and supplier destinations. |
| 102 | Enlarge the timber-screened workplace photograph `03.jpg`. |
| Chat addition | Add the wide CGI-extended office portrait, filling the existing 3:2 Team frame. Keep the original asset and both Studio alternatives. See `../ARTWORK-ED-PORTRAIT-20261209.md`. |

## Verification and deployment

Implementation is in progress. Record exact source commit/tree, proportionate checks, existing CI results and protected-preview build/deployment before claiming these changes are served. Do not publish to main or change Access as part of this review. No messages or enquiries are to be sent.
