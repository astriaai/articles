# Six competitor comparisons — October 15, 2026

The user explicitly requested comparison articles following the addition of Photoroom, Claid, Uwear, Modelia, Picjam and WeShop AI to the competitive tracker. This authorizes this six-article batch; the broader backlog pause remains in place.

## Modelia update — October 26, 2026

The user separately requested Modelia on October 26. Its existing draft was refreshed against current first-party sources and moved from October 27 to October 26 so the production filter includes it. The other five articles retain their existing dates. The original batch schedule below is historical; the manifest's per-article Modelia date/review takes precedence. See `modelia-comparison-2026-10-26.md` for the new evidence and validation. This refresh does not deploy the site.

## Release and ownership

The six sources have sequential publication dates October 24–29, after the existing October 12–23 collection-production slots and October 14–20 Photoshop queue. They are listed comparisons when their dates become eligible. The current configured `plugins/publish-schedule.js` excludes future posts at build time. A fresh build/deployment is required to make each eligible article appear; dates alone do not deploy anything. No new scheduler, deployment or recurring automation is created by this task.

The scheduler file and its config integration were already uncommitted when this task began. A release must include that independently owned scheduling change, or use an explicit release process that holds future sources back; default Docusaurus does not hide future dates. Do not deploy these sources early against the older configuration.

The manifest is `competitor-comparisons-2026-10.json`. The ledger records scheduled dates separately from the actual October 15 source review. Future dates must not be presented as completed fact checks. Verify scheduling against the production build and use a separate local preview with future filtering disabled to review all six pages. Do not change the shared production scheduler for a preview.

Task files are six `blog/astria-vs-*-fashion-ai.md` sources named in the manifest, this note, the manifest, four assets under `static/img/competitor-comparisons-2026-10/`, and the six added ledger rows. The repo already contains unrelated changes. No commit, push or deployment is part of this request. New article routes should enter the main sdbooth LLM catalog only after release, through its existing explicit export workflow.

## Research and editorial boundaries

Read primary vendor pages on October 15. All source URLs are recorded in the manifest and linked beside the corresponding article claims. Each article distinguishes published functionality from an untested performance claim, gives the competitor meaningful reasons to be shortlisted, and provides its own practical evaluation brief.

| Comparison | Distinct buying decision | Primary evidence |
| --- | --- | --- |
| Photoroom | Catalog editing/distribution and a creative collection brief | Platform overview, AI Fashion Models page, separate app/API pricing pages |
| Claid | Garment-to-model automation, outfit completion and asset delivery | Fashion studio, fashion API and I/O documentation |
| Uwear | Saved art direction, change control and review automation | Art Direction and Review & QA product documentation |
| Modelia | Outfit assembly, accessories and pose revisions | Outfit Generator, Pose Changer and platform overview |
| Picjam | Prioritizing catalog gaps versus executing the creative brief | Listing Image Score and platform FAQ |
| WeShop AI | Carrying garment and brand context through several tools | Fashion Model, Virtual Try-On and API authorization docs |

No competitor images were generated or measured in this task. Pilot instructions are original recommendations, not fabricated test results. The pages do not claim that competitors lack templates, assets, API access or broader creative scope simply because Astria offers them. Legal, customer-logo, revenue, speed and fidelity guarantees are omitted. Public pricing is linked, never reproduced as amounts, allowances or operation charges.

Astria's ecommerce and public gallery pages support the modest product-reference/template positioning. The API overview is linked where relevant. An attempted fetch of Astria pricing returned 403; its canonical pricing URL is retained as the required buyer destination without claiming plan details were verified. Picjam's public `/pricing` route redirects to `https://beta.picjam.ai/pricing-plans`, an app shell; no plan details are asserted. Claid's I/O documentation specifies automatic supporting-garment completion, so the article calls out exact-SKU source requirements. Uwear explicitly documents native AI QA; the article does not claim Astria native parity.

## Visual provenance and review

No new image generations or external image downloads were performed. Four existing, reviewed Articles-workspace assets were copied byte-for-byte into a task-owned folder, avoiding a dependency on another task's untracked source files. Their hashes are in the manifest. The six covers intentionally share the reference-led editorial frame; no cover implies a side-by-side vendor benchmark.

| Asset | Original source | Workspace / reference | Dimensions |
| --- | --- | --- | --- |
| `jacket-reference.webp` | Owned synthetic fixture from prompt 46574787 | Articles 896, reference 5851059 | 2048 × 2048 |
| `cast-reference.webp` | Owned synthetic adult portrait, prompt 46575270 output 0; already wears the jacket | Articles 896, reference 5851882 | 1792 × 2304 |
| `fashion-hero.webp` | Existing prompt 47211240, tune 4180298; both above references supplied through faceid tokens | Articles 896, model endpoint `nano-banana-2`, returned title Nano Banana 2.1; requested 4K | 5504 × 3072 |
| `fashion-opener.webp` | Existing prompt 47211236, tune 4180298; same two supplied references | Articles 896, same model endpoint and returned title; requested 4K | 3584 × 4800 |

The inherited original records are in `benchmark/ai-production-workflows-2026-10/{submissions,results}.json` and `editorial-notes/ai-production-workflows-implementation.md`. The prompt uses both references even though its raw `image_references` array is empty: references are embedded as `<faceid:5851882:1>` and `<faceid:5851059:1>` in the saved prompt. No new reference creation or generation was required.

Re-inspected the original jacket, casting image, hero and portrait opener visually on October 15. The hero has an appealing pale-stone editorial setting, recognizable orange material, teal crane motifs, brass buttons, collar and scalloped hem. It is suitable as a cover illustration of this synthetic fixture. The first browser review showed that the portrait-shaped evidence card cropped the wide hero and hid the subject; the final evidence panel uses the existing portrait opener, showing the garment clearly. Neither output proves exact fabric reproduction, physical fit, unseen construction or fidelity across a commercial catalog. All supplied references are shown; captions disclose that the casting image already includes the jacket. Source and output dimensions are retained without upscaling or retouching.

## Validation

- `npm run typecheck` passed.
- All six source audits passed: FAQ schema/body parity, primary source URLs, existing local guide and asset paths, reference declarations, one truncate marker, no fixed pricing/allowance figures, and six sequential dates.
- `npm test`: 19 of 20 tests passed. The failing reference-declaration test identifies eight figures in the existing Photoshop article changes; none are in the new comparisons. Those independently owned files were left untouched.
- The normal production build compiled, then failed its broken-link check on existing links to future/unlisted production-workflow articles. It generated no route for any of the six future comparisons, confirming the current scheduling filter.
- A separate local preview config disabled future-date filtering only for preview. All six pages compiled and rendered. The overall preview build still fails the same independently owned unresolved links; no new comparison appears in that failure list. The temporary preview config was removed after review.
- Rendered audits passed all six routes: canonical and cover metadata, one H1, comparison table, valid FAQPage JSON, visible FAQ questions, intended indexability, local links and image files, sitemap presence in the future-enabled preview. The final portrait output and correct prompt attribution were checked again after the visual correction.
- Browser review passed the Photoroom article header, four-column table, CTA and the shared three-image reference panel after replacing the poorly cropped wide evidence image with the portrait output. No global CSS or other article was changed.
- `git diff --check` passed. `/tmp/competitor-comparisons-2026-10.diff` contains only this task's text changes plus asset names and hashes; the six ledger rows are isolated from pre-existing ledger edits.
