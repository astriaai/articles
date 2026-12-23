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

## Not verified

Magnific's API, AI docs, fair-use and support pages refused automated fetches. The Magnific column uses its pricing page and developer docs. "None in its public docs" means none in those pages. The 1K limit comes from the Relax list on its pricing page.

## Recheck

- Astria has an internal proposal (December 20, 2026) for an optional monthly plan alongside pay as you go. "No subscription needed" stays true if it ships; the Payment row would need an edit.
- Competitor plans, Unlimited terms, and store and Instagram connectors.

## Media

Silent loops in `static/video/higgsfield-magnific`, posters in `static/img/higgsfield-magnific`. No new generations.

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

The product films use person and garment references. Avatar creates a new face from text by design. Lynx, Inpaint Faces, Shopify and Instagram images are reused from their own guides. The cover crops `create-lookbook-agent/collection-results.webp`.
