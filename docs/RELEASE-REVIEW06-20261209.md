# Review 06 production release and public opening — 9 December 2026

## Authority and outcome

Ed explicitly requested production deployment of the three final Journal/Contact refinements, delegated creative judgement and asked to remove the website password/sign-in so friends could open the link without his password. This supplies the previously missing scoped public-opening approval. The changes are deployed and the bare/www main website is now public. Preview Studio, the base Worker hostname and Space remain protected. No identities, passwords, policies, user drafts or enquiry data were changed or shared.

The full receipt and design choices are recorded in `reviews/2026-12-09-founder-review-06.md`. Original assets remain. The final Studio namespace stays `final-20261209`.

## Exact application, gates and deployments

Application `5f247cf33c21f7f3d2075ab9f60065c0e4afaccb`, tree `3687c319ca462c78bbde2230802d1b4b00195269`, equals the tested PR merge-reference `5ff40d50ca2769a43e1ed64a9fd3c53c538d5251` tree. [PR #63](https://github.com/edwardparadise/Bambu/pull/63) is observed merged into main at the exact application commit. Main promotion used the expected-head lease and no force update.

[Quality run 48292758601](https://github.com/edwardparadise/Bambu/actions/runs/48292758601) completed successfully: 46 HTML/74 CSS static checks, all JavaScript syntax, 22 Studio tests, Chromium and WebKit 134/134 each with zero failures, and 45 routes × nine profiles = 405 cross-engine checks. Both browser reports identify the exact tested merge-reference. The separate audience workflow correctly did not trigger for this scope; no file in its path filter changed.

| Evidence | Verified value |
| --- | --- |
| Protected-preview build | `8b0a535a-2432-466f-bd50-60aed2a392b1`, success 18:36:19.222 Bangkok |
| Protected-preview deployment | `ecb355c1-5816-4315-b034-8ffaf35f6105`, created 18:36:16.624257 Bangkok |
| Production build | `cfc1ef57-7e64-4ea0-8ffc-b6627509fdd0`, success 18:40:56.221 Bangkok |
| Production deployment | `b12942cc-f6da-4b25-ac89-b469201e7d6c`, created 18:40:51.676147 Bangkok |
| Active production version | `1d02a2b9-7e7c-4a4e-bad5-a8a0d012c4f7`, number 684, created 18:40:50.952268 Bangkok |
| Traffic | 100% to the new production version |

All times are 9 December 2026. Existing Worker `bambu` and its verified main-branch build trigger (`npx wrangler deploy`) were used. No new hosting service, paid resource or dependency was added.

## Scoped public-access change

At 18:41:30 Bangkok, the existing website Access application `284579a2-af40-4ad4-b215-a86ab4d89cba` was updated once, after successful content deployment. Current Cloudflare API schema and live resources were inspected first, with an independent read-only audit.

The previous `worker` destination protected all requests to Worker `bc6a7e9d31674b2da6f4830412eb5045`, including production custom domains and previews. Merely deleting the two public-hostname entries would therefore have left the main website private. The approved update changes the app's primary domain to `bambu.edwardparadise.workers.dev` and its destinations to:

- `public`: `bambu.edwardparadise.workers.dev`, preserving authentication on the base Worker hostname.
- `preview_worker`: `bc6a7e9d31674b2da6f4830412eb5045`, preserving authentication across that Worker's preview deployments.

Bare `bambuinteriors.co.uk` and `www.bambuinteriors.co.uk` are no longer protected by this application. No application or policy was deleted; no bypass policy was created. Existing reusable Allow policy `eccb88b0-2740-4f3e-8c31-7bc6147d26da` remains attached at precedence 1. Before/after comparison verifies its full definition, the existing identity-provider/session/cookie settings and Space application `e23411da-21bb-402f-96e6-a124b71d67aa` are unchanged. The deprecated `self_hosted_domains` input was omitted in favour of the documented authoritative `destinations` field.

Reversible, non-secret before/after app payloads are saved in `reviews/2026-12-09-public-access-change.json`. Access redirect queries and tokens are not recorded.

## Anonymous access and actual page verification

Cookie-free requests made no sign-in attempt and sent no authentication cookies, credentials or service tokens.

| Destination | Before | After |
| --- | --- | --- |
| Main homepage | 302 to Access | 200, no sign-in redirect |
| www homepage | 302 to Access | 200, no sign-in redirect |
| Main Journal | 302 to Access | 200, no sign-in redirect |
| Main Contact | 302 to Access | 200, no sign-in redirect |
| Base Worker hostname | 302 to Access | 302 to Access |
| Current preview Contact with review query | 302 to Access | 302 to Access |
| Space | 302 to Access | 302 to Access |

Actual browser checks on production confirm the hand-and-pencil Journal opening and the three-person Contact planning sketch, with readable copy and no page overflow. The Journal reception image and its frame both measure 521.70 × 442.03 px, with `object-fit: cover`; the badge content/display is `none`. The new stylesheet query is `review06-20261209`. Contact with `?review=1` mounts zero Studio scripts or controls. The authenticated private preview still loads the updated Contact page and Final Review Studio after the Access change. No test choice was saved, imported or reset.

The public homepage was left open as the deliverable. The shareable URL is `https://bambuinteriors.co.uk/`.

Anonymous deployed-file comparison passed: `python tools/check_deployment.py` exited 0 with **654 public files match the checkout**. The checker requested every tracked public asset under the unchanged exclusion rules, without authentication, and compared complete served bytes with the exact application checkout. No mismatch or Access exception was waived.

The automatic post-main quality repeat [48293692552](https://github.com/edwardparadise/Bambu/actions/runs/48293692552) passes static/Studio, Chromium, WebKit and cross-engine jobs. Its production-file verification job `148270366266` was still running at this checkpoint. The pre-release exact-application gates above have already passed. Physical-device testing and the previously denied optional browser import are not inferred from viewport/DOM checks.

## Rollback and remaining work

Immediate prior application: `4f3532bd105eeeb0eb992bac66910be882539e80`; deployment `469cef54-edc2-4a38-b847-7e439797ff35`; version `55e63dbd-8847-4030-bae7-f7b76e01799b`. These preserve the Review 05 content rollback. Rolling back Worker content does not reverse the Access configuration. If Ed asks to restore the main sign-in, PUT the saved `before` app payload to the same application; keep the existing policy and Space unchanged.

Nico/team photographs and later Studio choices remain follow-up work. New choices remain drafts for a future release decision. Do not automatically restore the main password gate or publish further changes without the relevant instruction.
