# Astria vs Higgsfield vs Magnific, December 23, 2026

[Article](../blog/astria-vs-higgsfield-magnific.md). Competitor URLs are in the [source register](competitor-link-sources.json).

## Claims changed or left out

- **Vendor motives.** The brief said Higgsfield counts on subscribers using under half their credits, slows them on purpose and uses "shady" pricing. No source supports intent. The page states the published limits instead: Unlimited covers manual use on the website, runs in the standard queue, excludes MCP, CLI, Canvas and Supercomputer, and doesn't allow automated use. Unused credits don't roll over.
- **Different MCP rates.** Higgsfield's help center lists standard credit rates for web and MCP. The difference is that Unlimited doesn't carry over.
- **Instagram.** Higgsfield publishes and schedules through Supercomputer, so this isn't an exclusive.
- **Claude and ChatGPT.** Both competitors connect to them. The page claims only that the agent is Astria's main way to work.
- **Screen sharing.** Not in the product. The page says "follow a teammate's view", which is.
- **Black Friday Skill.** No public Skill has that name. Motion Design is described as sale and launch teasers.
- **Agent model picker.** Staff only (`agentModelCatalog.ts`), so the page doesn't offer a choice of Claude or GPT inside the agent.
- **SKU.** WooCommerce and Magento match by SKU. Shopify uses the saved product link.
- **Magnific credit expiry.** Its pricing page says one year; an internal note quotes its help docs saying monthly credits expire at refresh. Omitted.

## “Unlimited” is a B2C game

Rewritten on December 23, 2026 because Alon found the old section unclear. He asked for shady subscriptions that count on 50% use. The page states the terms and leaves out intent, for which there is no source. Read the same day:

- **Higgsfield pricing page:** Unlimited is "designed for personal, human use only" and automation tools are prohibited. The newest models run 1 or 2 at a time per member, for 7 to 30 days. The newest video model is capped at 720p, and one model's free tries are 480p drafts. Unlimited runs in the standard queue and credits in the priority queue.
- **Higgsfield help center:** MCP, CLI, Canvas and Supercomputer always deduct credits. Unused credits expire at reset on individual plans.
- **Magnific pricing page and its embedded FAQ:** Relax mode is "intended for individual use". After its priority usage runs out, generations run one at a time and speed varies. Some image models are listed at 1K only.
- **Magnific developer docs:** Unlimited covers the web app only, and API calls always use credits. MCP isn't mentioned there, so the page says API only.
- **Magnific credit expiry** is still left out. Its pricing card says one year with no monthly resets, and its FAQ says monthly credits reset.

## Own tools (section 5, widened at Alon's request)

Checked in the app code on December 23, 2026. All are open to regular users. Pose Studio and Garment Studio are public Skills.

- **Background** recolors the backdrop toward a chosen hex value. The result keeps its light falloff, so the page doesn't promise an exact color. Remove background is separate.
- **Subject spacing** adds space above and below the subject on a finished image, without generating it again. It treats the values as minimums and never removes space, so a shot already looser than the target stays loose. Alon chose the tile text, "Post-processing to maintain consistent subject spacing for catalogs".
- **Reference sheets** merge up to six related references. For video this happens only when the references exceed the model's image limit. The benefit is that every reference reaches the model; no test shows better likeness, so the page doesn't claim it. Alon took this tile off the page for now on December 23, 2026. The image file stays in the repo.
- **Pose Studio** sizes run from Petite to 8XL. **Garment Studio** draws editable flats.
- **Barcode scanner** (section 4) names the item with the scanned code.

The page doesn't say competitors lack these tools. That wasn't checked.

## Bulk jobs (section 6)

Examples are Alon's. Checked in the app code: any Skill can write a table that runs row by row (`MarkdownTableRun.tsx`), so bulk isn't limited to lookbooks. `ugc-try-on` and `ugc` are public Skills. "In an hour" for a week of Instagram content is Alon's figure and hasn't been timed.

## Not verified

Magnific's API, AI docs, fair-use and support pages refused automated fetches. The Magnific column uses its pricing page and developer docs. "None in its public docs" means none in those pages. The 1K limit comes from the Relax list on its pricing page.

## Recheck

- Astria sells an optional subscription alongside pay as you go. Alon confirmed on December 23, 2026 that it is on sale, and the Payment row says so. "No subscription needed" stays true because the plan is optional.
- Competitor plans, Unlimited terms, and store and Instagram connectors.

## Media

Silent loops in `static/video/higgsfield-magnific`, posters in `static/img/higgsfield-magnific`. One new still, for subject spacing.

| File | Source |
| --- | --- |
| agent, bulk | `create-lookbook-agent/01-start-lookbook-20261119.mp4` and `03-edit-run-table-20261119.mp4`, sped up 1.5x and 2x |
| board | astria-course capture `workspaces/05-board.mp4`, cropped to hide the balance |
| creator | Dinner in Ten, Muse Video 2, workspace 896 ([script and references](muse-ugc-and-plaza-scripts-2026-12-21.md)) |
| avatar | Avatar Skill preview, prompts 45142839, 45143088, 45143247 |
| motion-design | Motion Design Skill preview, prompt 47362692 (GAV garment references) |
| campaign-film | Day in a Life Skill preview, prompt 47585081, cropped to 9:16 |
| making-of | Making Of Skill preview, prompt 47730689 |
| in-the-bag | In the Bag Skill preview, prompt 47667822 |
| barcode | `barcode-scanner-lookbook/scan-to-campaign.mp4`, 18.6 to 31 s, cropped, sped up 1.6x |
| background-before, background-after | Prompt 47760786, workspace 896: source layer and final image. A face pass ran too |
| spacing-before, spacing-after | Workspace 896, Nano Banana 3, 2K. Before: prompt 48125356, about 8% above and 6% below. After: 48125434, the app's Apply spacing tool at 17.9% and 12.1% on that image. References 5279019, 6101064, 6101066, 5929780. Unused tries: 48125378, 48125405, 48125419 |
| reference-sheet | References 5279019, 6101064 and 5929780, laid out with the app's own rules (`reference_collage.rb`). Not taken from a video run |
| pose-mannequin, pose-result | Pose Studio Skill preview, prompt 47897819 |

The product films use person and garment references. Avatar creates a new face from text by design. Lynx, Inpaint Faces, Garment Studio, Shopify and Instagram images are reused from their own guides. The cover crops `create-lookbook-agent/collection-results.webp`.

## Table wording set by Alon (December 23, 2026)

Alon chose these cells after publication. They differ from what the research found, so check them first if a vendor disputes the page:

- Where you start, Higgsfield: "Confusing separate apps, disparate experience". This is opinion. Research found separate studios and apps, plus an agent.
- Instagram, Higgsfield: "?". Research found posting and scheduling through its agent.
- Fixing details, Higgsfield and Magnific: "No", next to Astria's "Proprietary models and workflows". Research found that Higgsfield has its own models and its catalog guide says to check logos and prints by hand. Magnific can retouch a masked area.
- Section 5 heading: "Proprietary models". The section also covers tools and studios that aren't models.

The import line says SKUs and product IDs are preserved. Checked in the app code: the Shopify, WooCommerce and Magento imports each save the store's product ID and every selected variant's SKU with the reference.

Alon replaced "When to choose the others" with "What should I choose?", which recommends Astria for fashion and ecommerce. The page no longer says when Higgsfield or Magnific is the better choice.

The table was then cut to a word or two per cell at Alon's request, so the quotes above are the longer versions. Stores, Higgsfield, was first "Files, feeds" (CSV, JSON, product feeds or a PIM, from its catalog guide). Alon changed it to "No", meaning no direct store connection. "Fixing details" became "Fashion fixes", because Magnific's masked retouching is a general tool.

Alon also set these cells:

- Built for: "Businesses" for Astria and "Consumers (B2C)" for both others. Research found Higgsfield sells per-seat team workspaces and an Enterprise plan.
- Stores and Instagram, Magnific: "No". Research found neither in Magnific's public docs, which doesn't prove they don't exist.
- Section 1, the line on Higgsfield and Magnific: Alon asked for "use an app, write prompts by hand, start over each time". The page says "usually", because research found Higgsfield has an agent, Magnific has an assistant, and both connect to Claude and ChatGPT.

## Hebrew version (December 23, 2026)

- Page: `src/pages/he/astria-vs-higgsfield-magnific.tsx`, with the copy in `src/content/he/astria-vs-higgsfield-magnific.mdx`. Captions for the visuals are in `src/components/DifferenceShowcase/he.ts`, keyed by the English text, so changing an English caption fails the type check until the Hebrew one is updated.
- The quotes from Higgsfield's and Magnific's terms are our own translation, and the page says so.
- The clips have no sound. Text inside them stays in English because it is the app's own screen.
- TL;DR, point 1: Alon replaced "works with Claude and ChatGPT" with "Claude/ChatGPT-centric experience".
- Visitors in Israel get the Hebrew page by default. Worker version `971b359d-2df4-479a-b60a-25093ee3dd53`, deployed December 23, 2026 (previous: `2fedee5e-5f81-443b-a13e-ee32013e2297`). The Worker bundles `article-locales.json`, so each new translation needs `yarn worker:deploy`.
