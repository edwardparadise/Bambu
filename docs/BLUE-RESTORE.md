# Exact blue release restoration — 8 December 2026

Founder instructed full restoration of the actual deployed pre-redesign website, not recolouring or selectively reversing later changes. No production deployment, merge, access change or redesign is authorised.

## Verified source and hosting
- Release: Rev09 — native mobile scrolling and restored footer.
- Original source: c3da6abf3dbef642cdfa9553bc38f51589ff85b6, main; production build 07a2250e-baa5-46d3-bd6f-2a8f2e0fd2d9.
- Cloudflare deployment b65ce1ce-e04a-491d-bf13-966e1b99ae27, created 2026-12-07 07:21:21 GMT; version 681, c49ba4f8-52bb-4517-8ef0-9ee60a32add9, 100% traffic. Cloudflare build metadata directly matches original GitHub commit. Still the current production release at verification.
- Earlier deployed Rev08: 93ba09f2d17d55892412cd9b864daa34582bd678; Cloudflare version 680, 98bf16db-9289-4463-b605-fc870b013f82; 7 December 06:39 GMT. Superseded by Rev09 after founder's iPhone navigation and footer feedback. Not the immediate predecessor of the red redesign.
- Rev10 register confirms red identity started in an isolated candidate from Rev09, not a production release. Original index uses assets/brand/bambu-a1-primary.svg and no Rev10 redesign stylesheet. Preserve every original colour including any existing red, all site HTML, CSS, JS, imagery, fonts, metadata, routes and interactions.

## Preservation
- Whole-site red redesign Rev12C: 01a1bd62b5bca54cf66d1319de37920475f78fd2, preserved at backup/pre-blue-restore-rev12c-20261208.
- Services-only redesign: 396db8a072f4c06d9aa0f83de74b047b2d2bfdfb, preserved at backup/pre-blue-restore-services-reset-20261208.
- Both original review branches remain untouched; preserve all earlier backups too.

## Preview packaging
Create independent review/exact-blue-rev09-restore-20261208 directly from original Rev09. No website source edits. Only add Wrangler config matching the original production build's generated settings plus required previews block, .assetsignore using existing review safety exclusions for development metadata, and this ignored documentation. Original backup preview failed because required previews block was absent. No change to live Cloudflare configuration or access policy. Verify GitHub compare shows only those additions and private preview build logs; do not report build success before confirmation. This is a source-exact website rebuild, not a claim of byte-identical hosting bundles or physical device validation. Existing externally hosted resources may change independently. No further design work until founder approval; do not deploy without DEPLOY.
