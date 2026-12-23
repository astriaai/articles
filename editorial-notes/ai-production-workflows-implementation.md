# AI Production Workflow Article Implementation

Implemented October 11, 2026 following the user's instruction to implement the October 6 content plan. The batch contains twelve complete article sources with distinct dates from October 12 through October 23, four contained updates to existing guides, eight downloadable production templates, and a standalone sample lookbook with an offline ZIP.

## Release state

All twelve new articles are `unlisted: true`. They render at their individual routes for review but are excluded from the blog list and sitemap and carry noindex metadata. This avoids treating future dates as a scheduler: Docusaurus renders future-dated posts immediately. No deployment, recurring automation, remote publishing, or Git commit was performed by this task.

The dates are editorial slots, not executed publication dates. Release each article by removing its unlisted flag on the actual release day and rebuilding/deploying, updating dates if the sequence shifts. Preserve one new article per calendar day. The source of truth for the batch is `ai-production-workflows-articles.json`.

## Scope and evidence

The Codex session exercised the connected Astria reference discovery, model discovery, reference creation, generation, and status tools. Generation records are under `benchmark/ai-production-workflows-2026-10`. The sample lookbook is a two-frame, one-garment synthetic fixture with a source panel. It demonstrates sequencing and a portable HTML handoff; it is not a completed multi-SKU customer production.

Codex and Claude connection commands were checked against installed CLI help. The Codex MCP instructions were checked against the fetched official OpenAI MCP page. Claude Code instructions were checked against Anthropic's current MCP documentation. Claude Code was not run as a production agent. ChatGPT app guidance was fetched from official OpenAI documentation; this session's image generation occurred in Codex, not ChatGPT. The articles disclose those distinctions beside the applicable workflow.

The agent article provides workflow acceptance scenarios for missing references, uncertain submission outcomes, and unapproved exports. These are proposed checks for the reader's orchestration, not fabricated records of forced live provider failures.

The bulk guide provides a production specification and templates, rather than pretending the single-garment fixture proves catalog throughput. The collaboration guide separates documented shared conversations from the team's own approval process. No conversion improvement, time saving, catalog scale result, or native enterprise approval feature is claimed without evidence.

## Visual selections

Every new submission used workspace 896, Articles, and a supplied image reference. No new text-only visual is published. All original sources were inspected before submission; all eight returned outputs were inspected. Packaging candidates were additionally inspected in native-resolution crops.

| Candidate | Prompt ID | Decision | Reason |
| --- | --- | --- | --- |
| Fashion opener | 47211236 | Selected for editorial illustration | Attractive complete garment frame; visible crane count, buttons, orange jacquard, collar and hem remain recognizable, with separate synthetic casting input. No exact-pixel or physical-fit claim. |
| Fashion detail | 47211237 | Internal only | Changed supporting trousers from black to taupe, breaking the selected collection styling. |
| Fashion hero | 47211240 | Selected for cover and sample opener | Cohesive pale-stone setting, same garment and casting inputs, useful copy space. Full-width editorial composition. |
| Beauty hero | 47211242 | Internal only | Front label changed LABORATOIRE to LASORATOIRE. |
| Supplement hero | 47211243 | Internal only | Flavor wording and fine print drifted despite attractive overall image. |
| Shoes hero | 47211250 | Internal only | Color and pair arrangement shifted; insufficient confidence in product geometry and panel accuracy for public use. |
| Supplement direct edit | 47211270 | Internal only | Changed copy, quantity wording, flavor text and small marks. It did not preserve the source package. |
| Beauty direct edit | 47211298 | Selected | Direct input-image edit passed visible front-lettering, tube, cap and material review; no claim about hidden panels or universal label accuracy. |

The footwear article uses the reviewed licensed source photograph without featuring the weak generated result. The supplement article uses a reviewed licensed real packaging photograph and a conservative production framework. A successful generated supplement scene is still required before presenting a worked supplement result or describing the planned supplement pilot as proven. This publication gate remains open; the failed runs are retained only in internal audit records.

## Sources and transport

| Source | Size | Provenance and permission |
| --- | --- | --- |
| Orange jacket | 2048 × 2048 | Owned synthetic benchmark fixture from September prompt 46574787; reused Articles reference 5851059. No real-brand garment claim. |
| Adult casting | 1792 × 2304 | Owned synthetic portrait from prompt 46575270 output 0; reused Articles reference 5851882. The casting reference already wears the jacket; no model-comparison inference is drawn. |
| Beauty tube | 3376 × 6000 | Cosmin Ursea, Unsplash `2wM1AFH4At0`, Unsplash License; reused Articles reference 5853747. Attribution appears in the article. |
| Supplement bottle | 4000 × 5952 downloaded rendition | Afterave Essentials, Unsplash `mVxst5d2pEo`, Unsplash License; new Articles reference 5878195. Actual inspected rendition is not enlarged. Source attribution does not endorse packaging claims. |
| Sneaker pair | 3024 × 3024 | sole heaven, Pexels 20298290, Pexels License; new Articles reference 5878203. Attribution and lack of endorsement stated in article. |
| Rejected sneaker source | 4000 × 2771 downloaded rendition | Abhishek Chadha, Unsplash `NOaRlXMJaJw`; internal only because strong purple lighting hides true product color. Never submitted. |

Selected generated assets were requested at 4K. Actual dimensions: fashion opener 3584 × 4800, fashion hero 5504 × 3072, beauty direct edit 3792 × 2160. The last is the actual returned size, not a claim of an exact 4096-pixel output. Public WebP files preserve native dimensions and use normal delivery compression. No label repair, generative upscaling, or crop hides a failed candidate.

The model catalog selected `nano-banana-2` as its default, with reference runs returning tune 4180298 and title Nano Banana 2.1. The beauty correction used the discovered `gpt-image-2` endpoint. Exact arguments, IDs, timestamps, returned assets, and internal billing fields are retained in `submissions.json` and `results.json`. Billing fields remain outside all public articles, metadata, FAQs, download templates, and sample HTML.

## Existing page updates

Original publication dates remain unchanged. Each of the four refreshed guides has an October 11 workflow-update paragraph. Updates add the agent decision path, the generated-image-to-layout handoff, catalog batching and vertical links, or the reusable collection treatment path. They do not rewrite the existing page's broader responsibility.

## Validation

Final validation passed: `yarn build`, all 20 repository tests (`yarn test`), `yarn typecheck`, and `git diff --check`. A separate rendered HTML audit passed all twelve article routes. Rendered checks cover twelve routes, metadata and FAQ JSON-LD, noindex and sitemap exclusion, download paths, image paths, FAQ answer parity, staggered dates, and the offline ZIP's files. The local browser preview visually verified the Codex article layout and its three-column reference panel, plus the standalone sample lookbook. The sample uses a directory index route to avoid the preview server stripping the base path during HTML-extension redirects. The offline ZIP retains its portable index.html and relative image paths. Existing unrelated workspace changes remain untouched.
