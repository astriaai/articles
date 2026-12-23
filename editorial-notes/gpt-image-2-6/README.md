# GPT Image 2.6 product-detail samples — 2026-11-05

## Scope and provenance

Closest existing article: `blog/lynx-product-details.md`; also inspected `blog/gpt-image-2-5-review.md` and the existing watch provenance notes. Existing shirt fixtures were original synthetic assets, but their limited wording did not reproduce the requested multi-line small-print challenge. No perfume fixture was found in the inspected editorial records. Existing watch provenance did not establish a reusable rights-cleared original. Instead, all three references were authored from scratch as fictional product-design SVG illustrations with original wording and geometry. `create-references.py` renders them natively at 2400 × 3200 using librsvg. No source was upscaled.

Prompt 47587648 was retrieved and its output viewed from a temporary inspection-only file to understand the small-text back-print use case. Neither its image nor any of its referenced products, person or pose was supplied to a new generation. No copy exists in this task's project assets. The new shirt uses unrelated original globe artwork and original wording.

The new sources are design illustrations, not product photographs or depictions of manufactured inventory. This limitation is explicit in the article and both handoff manifests. All three GPT outputs are image-conditioned, not text-only examples. No new reference generation was required; local artwork was uploaded and submitted directly as input_image, so source reference prompt IDs and tune IDs are null by design.

## Model verification and generation

Live Astria list_models on November 5 returned GPT Image 2.6 Sunburst / 6012599 and Flare / 6012600, both with 1K/2K/4K settings. The completed prompt records independently confirm tune 6012599 / GPT Image 2.6 Sunburst. The public gallery page fetched during research still listed 2.5; article availability claims rely on the live authenticated catalog and completed records, not that stale page. No claim about an OpenAI public API release is made.

All three submissions used workspace 896 (Articles), 4K setting, 3:4 requested, one output, lynx=false, inpaint_faces=false, film_grain=false. No corrections or retries were needed. Flare was discovered but not tested. The prompts did not transcribe the actual printed words. Source URLs, full prompts, catalog response and submission metadata are in `submissions.json`; completed records are in `results.json`. Billing fields remain internal in those records only.

| Category | Prompt | Actual output | Selection |
| --- | --- | --- | --- |
| Shirt | 47588766 | 2528 × 3248 | First/only output; selected |
| Perfume | 47588767 | 2528 × 3248 | First/only output; selected |
| Watch | 47588768 | 2528 × 3248 | First/only output; selected |

4K is the requested setting, not a 4096-pixel assertion. Actual aspect ratio is 158:203, a slight departure from requested 3:4.

## Visual review

Every source was viewed before submission. Every output was viewed at full-frame/article scale and as a native-resolution detail crop. Final encoded watch detail and shirt source detail were checked again after export. These are strong concept photographs, with the original product's main palette, design and lettering recognizable.

- Shirt: all three sentences and their final periods match: “Follow the quiet lines between land and sea.” / “Collect the details that the hurried eye forgets.” / “Every small observation begins another story.” The header, observation number, headline, EST. 2026 and SERIES No. 026 also read correctly. Cotton, drape and geometric placement are interpretations; this is product-only, not an on-model stress test.
- Perfume: ASTRIA / ATELIER / NEROLI / 026 / EAU DE PARFUM / 50 ml · 1.7 fl oz read correctly, with NEROLI / 026 sharing its source line. Green cap, silver neck, label border and golden bottle remain recognizable. Glass thickness, optical behavior and bottle depth are newly synthesized. No packaging-accuracy guarantee.
- Watch: ASTRIA / FIELD TIMER / MANUAL WIND / SERIES 026 read correctly. Numerals 1–12 appear once each in order. The minute track is visibly structured; no mechanical-precision claim is made. Main hand directions match broadly. Font weight, hand geometry, lugs, case depth, crown detail and invented strap construction are not pixel-identical to the illustration.

## Files and delivery

`asset-manifest.json` is the durable handoff; `/private/tmp/gpt-image-2-6-email-assets.json` is its predictable copy for the email chat. Both have full original PNG URLs, local paths, source URLs, prompt IDs, exact dimensions, hashes, native crop rectangles, comparison JPGs, email captions and limitations. `email_public_url` identifies the verified uploaded JPEG copy (1868 × 2400; under 900 KB each). `public_url` retains the full-resolution generated PNG.

`prepare-assets.py` creates article WebPs, native detail crops and source/output comparison JPGs. Processing is rectangular cropping, reduction and encoding only: no retouching, sharpening, text replacement or upscaling. Source and result comparisons are different scenes, not before/after versions of one photograph.

Article: `blog/gpt-image-2-6-product-details.md`, dated November 5 and published November 5, 2026. Publication receipt: `publication.json`. The CONTENT-LEDGER row tracks M/F claims for review on December 5. Existing article files were not changed.

Validation: all 48 repository tests passed. Draft MDX compiled after stripping the Docusaurus excerpt marker (the raw MDX compiler alone does not understand that marker); all new local article image references exist. No full production build or deployment was run. No email or campaign changes were made. No commit was created.

Publication checks: 48 tests, TypeScript, production build and search/schema audit passed. A scoped R2 release added the article, its image assets and sitemap entry while retaining existing live pages.
