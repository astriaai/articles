# AI fashion photography cost guide — 2026-12-03

Article: `blog/ai-fashion-photography-cost.md` (slug `ai-fashion-photography-cost`, tag `economics`).

## Pricing source

The template, avatar, look, minimum and retainer figures come from a partner creative studio's price list, shared with Alon. The article does not name the studio or any of its clients. These are third-party market rates, not Astria prices, so the article is allowlisted in `marketPriceSurveys` in `tests/article-policy.test.cjs` (see the `AGENTS.md` pricing note). Traditional-shoot lines are typical market ranges and are labelled as such in the article.

Working title from Alon: "How much AI creative work costs for e-commerce and fashion?" Published title: "How Much Does AI Fashion Photography Cost? A Pricing Guide for E-commerce Brands".

## Cover

- Workspace: Articles `896`.
- Model: `nano-banana-2` (tune `4180298`, returned title Nano Banana 2.1), 4K, 16:9, 2 outputs.
- References: synthetic cast `5851882` (1792×2304) and jacket `5851059` (2048×2048), the rights-cleared Nano Banana 2.1 article fixtures already used for the Modelia and Artiso covers (provenance in `competitor-comparisons-2026-10.{md,json}`). Not enlarged.
- Prompt: `47912424`.
- Outputs: `47912424-0.png` and `47912424-1.jpg`, both 5504×3072.
- Selected: `47912424-1` (SHA-256 `3d7282dc…4a694`). Reviewed at article size and zoomed. It keeps the identity, the four mirrored teal cranes, the flower sprigs above the scalloped hem, the brass buttons and the pointed collar. The scene (garment rail, flat-lay packshots, colour card) reads as catalog production planning, which fits a pricing guide. Rejected `47912424-0`: the crane layout is asymmetric compared with the reference.
- Published as `static/img/covers/ai-fashion-photography-cost.webp`, downscaled to 2752×1536 (the size of the other economics covers), WebP quality 82 (SHA-256 `8a9ef6d5…33470`).

## Worked example and translations

- Worked example changed at Alon's request to 4 templates, 4 avatars and 50 looks: $8,550–10,150 first project ($171–203 per look), $1,350–1,750 for each later 50-look drop, about $99–119 per look over two drops.
- Added a "What the brand gets: a working media machine" section (a shared workspace for joint approval, direct Shopify upload, social handoff, campaigns and video work).
- Spanish and Hebrew versions: `src/content/{es,he}/ai-fashion-photography-cost.mdx`, pages in `src/pages/{es,he}/`, registered in `article-locales.json` (he → IL). The English article shows the `ArticleLanguages` switcher. The translations leave out the CTA aside, because the translated-page layout floats it over the text.

## Publication

- 2026-12-03: `yarn deploy` from the shared checkout, releases `20261203T122638Z-cd3b33de3971`, then `20261203T122746Z-cd3b33de3971` (CTA removed from the translations). Alon chose to deploy everything, knowing the checkout also held other unpublished edits (Lynx group-shoot section, Nano Banana in Claude Code listed on the index, lookbook title "Claude", Photoshop "Guides" tags). Previous release: `lynx-fashion-image-layout-20261202-4726300929bb` (rollback target).
- The IL → Hebrew country redirect needs the Worker redeployed (`yarn worker:deploy`), because the Worker bundles `article-locales.json`. Done: Worker version `971b359d-2df4-479a-b60a-25093ee3dd53`, deployed December 23, 2026 (previous: `2fedee5e-5f81-443b-a13e-ee32013e2297`).
- Not committed: local `main` is ahead 8 / behind 26 of origin.
- 2026-12-03, release `20261203T132902Z-cd3b33de3971`: the translated pages now use the blog post layout (`BlogLayout` plus the `blog-post-page` class on `<html>`, `.markdown` as the container). The translated CTA cards are back, so the side-panel rules in `src/css/custom.css` apply at every breakpoint. Checked locally at 1400 px (sticky 300 px panel, on the left in Hebrew), 1050 px (card inline) and 375 px (single column, no horizontal scroll), and live at 1400 px. The older translated pages still use the single-column `.article` layout.
- Known, pre-existing: the built Hebrew HTML contains a few NUL bytes between letters (also in `he/create-reusable-astria-skill`). They aren't in the source, so they're added during the build. React hydration shows the correct text.
- 2026-12-03, release `20261203T144723Z-cd3b33de3971`: deployed the React SSR UTF-8 fix (`plugins/react-ssr-utf8-fix/`, from a side session). The live HTML now has no NUL bytes: three Hebrew pages and three English articles (ai-fashion-photography-prompts, astria-vs-aiuta-fashion-ai, astria-vs-pablo-photoshop-plugin) were affected. No other text changed compared with the previous release.
