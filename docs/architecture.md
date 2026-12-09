# Website architecture

The website consists of static HTML routes, shared CSS and JavaScript, and local image/vector assets. `site.js` establishes shared navigation, editorial layouts, the photo footer and approved colour tokens. Page-specific scripts retain interactive galleries, planning tools and the homepage opening. Many historical CSS layers remain; preserve their ordering during focused changes.

`wrangler.jsonc` serves assets from the repository root through the production Worker `bambu`. `.assetsignore` excludes repository internals, documentation, editorial source, test tools and other non-public material. GitHub branches are linked to separate Cloudflare Workers Previews. `main` is production; it is not the target for current founder review work.

## Preview studio

`site.js` loads `bambu-review-studio.js` only on the established `review-*.edwardparadise.workers.dev` hosts or local development hosts, and only when `?review=1` is present. The studio loads its own stylesheet and leaves normal website controls usable outside selection mode. The live production host never loads the studio.

The editor is a browser-side draft layer. It does not write the source repository, publish the website, send an enquiry, call an AI service or create shared accounts. Reviewers export their draft and option requests to return them to the development workflow. Imported content is data, not executable HTML or CSS. Existing site markup and references must remain intact.

Cloudflare Access is the actual protection around hosted previews. The existing palette preview was observed redirecting unauthenticated traffic to its Access sign-in page on 9 December. Check the exact target preview before each deployment; never infer privacy from the hostname.

Image source files stay in the repository. The new workshop asset is a WebP encoding of the built-in image-editing result at its original 1448 × 1086 dimensions, with the reference and prior variants preserved separately. It is an illustration, not photography of a BAMBU project.
