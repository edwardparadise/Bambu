# Website testing

## Baseline established on 9 December 2026

Verified starting commit: `d86e257a51bd8b6020f8774ce96863b90f2d5ab7`, branch `review/founder-completion-audit-20261209`.

The following checks were run both on a clean detached worktree at that commit and on the working changes. Output was byte-for-byte identical:

| Check | Baseline and working result |
| --- | --- |
| `python editorial/publish.py --check` | Fails: generated Journal index and introducing-BAMBU article differ from editorial sources. |
| `python tools/audit_site.py` | Fails with 54 existing issues. Includes archived HTML treated as public, the delivery-network redirect document, duplicate title and older content/design assertions. |

Output SHA-256: Journal `48b2c0e55a4d81c2cc701c27de22bc682c0eb8b3787ac9e652a9844758af6a9a`; static audit `33a8e1434d6b42bdadb8f3fdc243418ec8511a40c0139715840d3cb104b0de9d`. These are pre-existing release blockers, not evidence of a new studio regression. Do not silently waive them for production.

`node --check site.js` passes after adding the preview-only loader. Focused studio behavioural checks and rendered checks are recorded below as they complete.

## Visual evidence and limits

The generated Ed-inspired illustration was visually inspected in the image tool output: all faces blank; only the left figure's head/hair/beard treatment adjusted; materials, olive chairs and bronze pendant retained. Its original dimensions are preserved in the website WebP asset.

The connected Browser plugin was unavailable in this session. The cloud review browser could not reach the executor's local HTTP server. This is not a rendered acceptance result. Hosted preview inspection and physical-device checks must be recorded honestly when completed.

## Preview studio behavioural checks

`tools/test_review_studio.cjs` contains 19 focused DOM integration tests. They pass using Node's test runner and jsdom 26.1.0. The dependency is deliberately outside the deployed static site; an isolated test runtime can be prepared with `npm install --prefix /tmp/bambu-review-tests jsdom@26.1.0`, then run `NODE_PATH=/tmp/bambu-review-tests/node_modules node --test tools/test_review_studio.cjs`.

Coverage includes production/query gating and duplicate mount, safe multipart wording and preserved links, empty-text restoration, original comparison/undo/reload, shared desktop/mobile navigation across routes, image and picture source restoration, changed-source fingerprints, malformed and unsafe imports, prototype-key rejection, portable-size atomicity, conflicts, uploaded bytes, quota reporting, section style restoration, footer choices and form labels without editing entered values. The actual homepage script is tested for its original twenty-word cycle and for review pause/list/prefix/accessibility/compare/undo/reload/import. Invalid word lists leave the prior valid state intact.

The upload case simulates the decoder callback; these tests do not establish actual browser image decoding, visual layout, touch use or physical-device acceptance. JavaScript syntax checks and `git diff --check` also pass. All 12 explicit studio image choices exist locally.

An actual cloud-browser visit to the canonical founder preview on 9 December reached the existing **BAMBU Interiors website - private review** Cloudflare Access sign-in page. The page exposes email-code sign-in. No credentials were submitted and no access policy was changed. Authenticated rendered review remains pending.

## Deployed checkpoint verification

Application commit `2cae0086c5264f6a657e6e570045d67f25d62e78` has exact tree `2a87a41e9edc54c5ab3c842353ff560f62e4eb3e`, matching the staged local source used for the final passing 19-test run. Remote binary blob hashes also matched local image bytes.

Cloudflare build `60edadcd-24ff-48ee-a489-42e4fe8d1ff8` completed successfully for that commit. The preview API reports deployment `aacd4b86-32ac-4e89-ade2-bbe9ec7444ac`, tag `2cae008`, deployed at 12:11:23 Bangkok on 9 December 2026. This verifies the build/source/deployment association; it does not replace authenticated rendered acceptance.
