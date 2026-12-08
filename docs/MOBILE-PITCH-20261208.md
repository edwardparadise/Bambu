# Mobile editorial pitch — autonomous redesign
8 December 2026. Source rollback: `756394dab212b7cf92ea4fe0dfcd73f4fcd96ae4`. Prior browser-accepted source: `ee7086511a9659f0361cc983d40451f39541c9d5`. Production Rev09 remains untouched.
## Design decisions
- Preserve all original detailed page HTML in classic/desktop; summaries are a separate responsive presentation derived from the existing marketing and technical source, with a per-chapter full-detail link. No new factual claim, media or project evidence. The underlying source remains authoritative. Prior-role evidence is linked to its original case studies rather than being presented as new BAMBU work.
- Replace generic every-section cards with deliberately composed chapters: a heading, lead, grouped supporting points, relevant links and the actual next title in the document flow. Native document scrolling; sticky overlap only when the chapter fits the viewport. Tall content remains normal readable flow. No scroll trapping, fixed-height blanks or floating counters. Home keeps the original CGI reveal, audience, project and process controls; shorter information scenes no longer have a full viewport minimum. The existing case-study gallery remains native, not a series of blank slides.
- Seven direct menu destinations across both layouts, with no nested service/approach/clients menus; secondary choices live in the appropriate pages. Keep all existing routes, privacy and company footer content. Do not promote the furniture partnership draft. Classic website / Card view remains remembered; per-page full detail is temporary. Deep links to original content open the original source.
- Condense the numerical floor-area references identified in the four service page case-study descriptions, preserving attribution.
## Mobile chapter plan
| Route | Chapters |
|---|---:|
| /services | 6 |
| /approach | 5 |
| /tenants | 4 |
| /landlords | 4 |
| /agents | 2 |
| /operators | 4 |
| /workplace-design | 4 |
| /commercial-fit-out | 5 |
| /construction-management | 3 |
| /furniture-ff-e | 3 |
| /av-technology | 3 |
| /landlord-refurbishment | 3 |
| /working-with-bambu | 3 |
| /delivery-network | 3 |
| /material-innovation | 3 |
Homepage: original six sections with five titled next-chapter edges. Case studies: original horizontal galleries and native vertical reading. All remaining sitemap routes (including guides, contact, tools, about, team, Journal and privacy) use classic reading; accessible on mobile and desktop.
## Verification and handover
New candidate requires the branch-scoped Chromium/WebKit acceptance run, plus visual/device review. Check no content clipping or blank filler, 320/390/768 mobile layouts, 1440 desktop, menu destinations, source-detail anchors and back/resize preservation. Consent regression remains required. The Cloudflare preview is not updated by the source commit. Verify access protection before uploading. No production deployment, access change, expenditure or SPACE changes. No physical devices were available.
