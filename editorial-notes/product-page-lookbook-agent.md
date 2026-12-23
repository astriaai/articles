# Product page to reusable lookbook — 2026-11-03

Workflow source: skills-private at the local revision below. Read create-lookbook, run-lookbook and lookbook-packshots. The first skill is a public entry; the run is invoked by a dropped packshot. This is an Astria workflow guide, not a comparison or a certification of a separate ChatGPT or Claude Code run.

Local capture: real sdbooth development UI at localhost:3000; private course fixture, workspace 101. Workspace switcher → + New workspace → Title or URL → Create workspace, and selecting Create Lookbook, were actual UI actions. Question cards used saved, staged chat checkpoints populated from the skill text; the run plan was abbreviated to one locked shot. The next-product recording dropped the actual red-shirt file into the composer and pressed Send, then cuts to the approval checkpoint. These are demonstrations of controls, not a newly generated end-to-end batch. Source, model, lock and approval controls were checked against the running UI. Clips are silent H.264; text adjacent to each player describes its actions.

No new images generated. Workspace 896 (Articles) is required for future new article generations. No generation work in the local demo workspace.

| Asset | Source / selection |
| --- | --- |
| PDP screenshot | astria-course/docs/academy-preproduction/lookbook/1.7/grounding-20261013/evidence/28-pdp-b226ad035.png. Original on-site gallery, product title and first on-model image. Current PDP verified: https://bobochoses.com/products/b226ad035-lace-ending-poplin-shirt. |
| Worn source | astria-course/webinar-builder/assets/results/academy-1-1/bobo-20261012/src/B226AD035_8.jpg. Full length for checking hem and framing. |
| Packshots | Original Academy source packshots in webinar-builder/assets/results/academy-1-4: B226AD035 shirt, B226AD072 trousers and B226AK002 shoes. Single-item photos, shown in that order; the footwear is a styling example, not an extraction from the shirt image. Originals 1500×2000, 750×1000 and 2000×2667 respectively; displayed smaller. |
| Second SKU | B226AD036_1.jpg in the same bobo-20261012/src directory. Front-only red shirt, chosen to make the replacement obvious; https://bobochoses.com/products/b226ad036-vibrant-flower-embroidery-poplin-shirt. |
| Existing preview | First Academy lookbook, prompt 47266351, workspace 744, nano-banana-2, 2K 3:4 (1792×2400 asset). Already published reference-driven output, reused with attribution, not a new generation. See workshops/first-ai-lookbook.md and its asset manifest for the original source and file hashes. Shirt, trousers and shoe references are visible next to the workflow; casting and background differ intentionally from the store photography. |
3b33ef130c76c05109ff7997d5588de13a352623

## Hebrew edition — 2026-11-15

Translated all article text, image descriptions and video labels. English interface labels and existing silent video recordings are retained. Hebrew route `/articles/he/product-page-lookbook-agent/` renders with `lang=he`, `dir=rtl`, a Hebrew title/description and BlogPosting structured data. Both editions include reciprocal en/he/x-default alternates and a language switch. The translation keeps the requested November 15 publication date.

The country rule follows `astria-course/webinar-builder/workers/academy-worker.js`: Israel defaults to Hebrew via a private, uncached 302, while an explicit `?lang=en` or `?lang=he` takes precedence. The Hebrew edition uses its own path for static rendering and canonical indexing. The redirect only activates when the translated file exists in the current release. A HEAD check on client-side article entry applies the same edge decision when Docusaurus navigation skips a full HTTP request.

Sitemap integration uses Docusaurus's createSitemapItems hook, adding reciprocal alternate links only to translated routes. Scoped publication merges those two entries into the current production sitemap and preserves every other live URL.

Validation passed: 52 tests on the isolated production snapshot, TypeScript, production build, search audit, desktop/mobile rendering at 1280 and 390 pixels, five playable videos in the Hebrew page, correct rendered language/direction and English switch. The shared checkout has a pre-existing ledger failure for ai-fashion-ecommerce-tools-2027; the production snapshot includes its ledger entry and passes.

Published as `lookbook-he-20261115`, based on `lookbook-date-20261115`. Worker version `cdf7a45b-6681-48a7-a93a-82d71155f3e9`. Live checks confirmed Hebrew and explicit English return 200 with the correct content language, both language overrides redirect correctly, the Israel probe redirects to Hebrew with 302, reciprocal alternates appear in the 179-URL sitemap, and the article remains first on the index.
