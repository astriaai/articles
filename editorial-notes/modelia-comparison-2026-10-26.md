# Modelia comparison refresh — October 26, 2026

## Scope

The user requested a Modelia comparison and an entry in `~/git/astria-day-to-day`'s competitive landscape. Both existed as uncommitted October 14–15 work. Refreshed those sources rather than creating duplicate slugs or company entries. The article now has October 26 as its source publication date, making it eligible for the production filter; no deployment was performed. Other comparison dates are unchanged. The shortlist links to the eligible Modelia source.

## Evidence checked October 26

| Claim / evaluation basis | Product | Exact source | Source type | Confidence | Safe public wording |
| --- | --- | --- | --- | --- | --- |
| Flatlay/mannequin transformations, accessory tools and image-to-video | Modelia | https://modelia.ai/ | Official product overview | High for advertised scope; output quality untested | Modelia presents these workflows |
| Assemble supplied garments and accessories; customize models/backgrounds | Modelia | https://modelia.ai/outfit-generator | Official product page | High for advertised scope | Modelia describes combining product references into outfits |
| Source image plus preset or described pose | Modelia | https://modelia.ai/pose-changer | Official product page | High for advertised scope; preservation untested | Preserving identity and styling is a vendor claim to test |
| Generate image sets/reels, publish to store, save/reuse models | Modelia | https://modelia.ai/integration-shopify | Official integration page | High for advertised scope; integration not exercised | Modelia publishes this Shopify workflow |
| Transformation endpoints and catalog automation | Modelia | https://modelia.ai/api | Official API overview | High for published interface; not executed | Documented in internal landscape; no API quality or throughput result claimed |
| Brand-directed product/campaign production | Astria | https://www.astria.ai/ecommerce | Official product page | High for published positioning | Astria accepts product inputs and brand direction |
| Public collections and templates | Astria | https://www.astria.ai/gallery/workspaces | Official gallery | High for existence; no catalog-wide guarantee | Inspect public workspaces when evaluating reusable creative treatment |

Pricing destinations are https://modelia.ai/pricing and https://www.astria.ai/pricing. No current rates, allowances or commercial guarantees are asserted. No legal, privacy or security comparison is made. Existing customer-logo observations remain internal and attributed to the vendor, with no relationship or outcome verification. October 14 visibility figures in the landscape were not remeasured.

## Editorial assessment

Recommend Astria for a brand seeking reusable collection direction and specialist-to-brand handoff. This is an Astria-authored recommendation, not a measured winner. Acknowledge Modelia's full outfit, pose, saved-model, Shopify and automation scope; do not infer it lacks collection workflows. The pilot is proposed work: identical SKU references, standing/seated/walking shots, one colorway replacement and a second-operator handoff. No Modelia outputs were generated or tested.

## Existing visual provenance

No generations, edits or downloads were needed. Re-inspected all four existing assets on October 26: the 2048×2048 jacket, 1792×2304 casting reference, 5504×3072 cover and 3584×4800 portrait. The reference-led hero and portrait are attractive at article size and retain the recognizable identity, orange jacket, paired teal motifs, brass fastenings, collar and scalloped hem. They remain illustrations of a synthetic fixture; captions do not claim exact real-product fit or a competitor benchmark. The casting reference already wears the garment and this is disclosed.

Workspace: Articles `896`. Garment reference `5851059` (source prompt `46574787`); casting reference `5851882` (source prompt `46575270`). Portrait prompt `47211236`, cover prompt `47211240`, tune `4180298`, `nano-banana-2` endpoint / returned Nano Banana 2.1 title, requested 4K. Original reference provenance, prompts, selection rationale and file hashes remain in `competitor-comparisons-2026-10.{md,json}` and their linked benchmark records. Assets were preserved byte-for-byte.

## Validation

- `yarn test`: all 48 tests passed, including content ledger, pricing policy and reference declarations.
- `yarn clear && yarn build`: passed; Modelia is included in the production route set with its October 26 date.
- `yarn typecheck`: passed after the build. An initial concurrent run raced the cache-clear operation and reported removed build files; running it sequentially resolved that transient error without source changes.
- `yarn audit:search`: passed, zero errors, 162 sitemap URLs; FAQ/HowTo HTML audit passed.
- Source/rendered checks passed: FAQ/body parity, one truncate marker, local guide and image paths, compiled route and canonical URL, Shopify citation, sitemap entry and shortlist backlink.
- Re-inspected the four existing reference/output assets visually; original bytes and provenance retained.
- `git diff --check`: passed. No live deployment or competitor generation was performed.

## Publication — October 26, 2026

Published https://www.astria.ai/articles/astria-vs-modelia-fashion-ai/ on explicit user request. Active release: `modelia-20261026-d0d919b9`, based on `field-studies-centered-20261022-4eb29ffc`. The deployment was built from production source commit `4eb29ffc8e6f336ffeeba9b73ee9d99c0197f34b` plus only the Modelia article, shortlist entry, ledger row and four existing reference/output assets. Unrelated shared-workspace drafts and changes were excluded. The source snapshot is commit `d0d919b957579073e33145362633c35e609b08b3`, pushed to `codex/publish-modelia-2026-10-26` in `astriaai/articles`.

The release retains all 157 prior sitemap URLs and adds the Modelia route and the required `/page/12/` index page. All 48 tests, build, TypeScript and search/schema audit passed. Eleven live HTTP checks passed for the article, shortlist, sitemap, homepage, four images and JS/CSS assets; release headers match and response content matches the build after removing Cloudflare's injected analytics beacon from HTML. The publication/check record is `modelia-publication-2026-10-26.json`. The publisher verified all stored blobs before atomic activation; the previous release remains available for rollback.
