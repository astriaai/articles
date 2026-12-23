# Content refresh ledger

Every published article carries a date and, in the comparisons, a "Reviewed <date>" line
and a `(2026)` title. Those are assets while they are true and liabilities the moment they
are not. This file is the review schedule.

**Publish dates:** all posts were re-dated on 2026-08-23 to run Aug 1–23 rather than into
the future. Each comparison's in-body "Reviewed" and "available on" lines were moved to match
its new publish date; the underlying research was actually done 2026-08-21/22, which is what
the "Last fact check" column records. **Never date an article ahead.** `plugins/publish-schedule`
drops any post dated later than build time, so a future-dated article is not built at all: it
is missing from the site and the sitemap, and every link to it fails the build. (Before that
plugin existed, Docusaurus published future-dated posts immediately, which is what this
paragraph used to warn about.)

**What is tracked, and what is not.** A row exists for articles that assert facts about
someone else — competitor comparisons and model coverage. Those claims rot in public, which is
the risk this file manages. Workflow guides that only explain how to do something in our own
product are deliberately not listed; they age, but they do not become wrong about a third party.

For competitor fact checks, [look up the source URLs by article](./editorial-notes/competitor-link-sources.json). Keep competitor websites and marketplace listings in this internal record.

**Ask the file instead of reading it:**

```
node scripts/content-review.cjs          # what is due now, and why
node scripts/content-review.cjs --all    # every tracked article, soonest first
```

`tests/content-ledger.test.cjs` fails the suite if a claim-bearing article has no row, if a row
points at an article that no longer exists, or if a row is malformed. That check exists because
this table drifted twice without anyone noticing: a cluster of model reviews was published with
no rows at all, and another set of rows was written on a branch that never reached the remote.

**Process:** review monthly, or whenever the command above reports something due. For each row
past its next-review date, re-verify the volatile claims listed, update the article and its
`Reviewed` line, then set a new next-review date. Comparisons carry the highest risk because
competitor pricing and feature scope move fastest.

**Volatile claim types**
- `P` pricing, plans, tiers
- `F` feature scope, product names, integrations
- `S` vendor-published statistics and customer names
- `M` model availability and model names
- `L` legal/regulatory (disclosure rules for synthetic imagery)

| Article | Primary query | Published | Last fact check | Volatile | Next review | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| free-ai-models-in-your-browser | free AI models in browser | 2026-12-23 | 2026-12-23 | F M | 2027-01-22 | features |
| astria-vs-higgsfield-magnific | Astria vs Higgsfield vs Magnific | 2026-12-23 | 2026-12-23 | P F | 2027-01-22 | comparisons |
| seedance-2-6-fashion-video | Seedance 2.6 vs Muse Video 2 vs HappyWan | 2026-12-19 | 2026-12-19 | F M | 2027-01-18 | models |
| muse-video-2-muse-image-2-fashion | Muse Video 2 and Muse Image 2 for fashion | 2026-12-18 | 2026-12-19 | F M S | 2027-01-18 | models |
| astria-vs-genera-fashion-ai | Astria vs Genera.space | 2026-12-17 | 2026-12-17 | F M | 2027-01-16 | comparisons |
| wan-4-0-happywan-fashion-video | WAN 4.0 HappyWan fashion video | 2026-12-07 | 2026-12-08 | F M | 2027-01-07 | models |
| nano-banana-3-8k-fashion-campaign-images | Nano Banana 3 8K campaign images | 2026-12-08 | 2026-12-08 | F M | 2027-01-07 | models |
| astria-vs-raspberry-ai-fashion-lookbooks | Astria vs Raspberry AI for fashion lookbooks | 2026-11-30 | 2026-12-03 | F M | 2027-01-02 | comparisons |
| astria-vs-the-new-black-fashion-ai | Astria vs The New Black | 2026-12-01 | 2026-12-03 | F M | 2027-01-02 | comparisons |
| astria-vs-figma-weave-lookbook-launch | Astria vs Figma Weave for lookbooks | 2026-12-02 | 2026-12-03 | F M | 2027-01-02 | comparisons |
| create-lookbooks-with-codex | create lookbook with Codex | 2026-10-12 | 2026-12-03 | F S | 2027-01-02 | guides |
| create-lookbooks-with-claude-code | Claude Code lookbook | 2026-10-13 | 2026-12-03 | F S | 2027-01-02 | guides |
| ai-citation-audit-buyer-questions | AI citation audit | 2026-10-14 | 2026-12-03 | M F S | 2027-01-02 | guides |
| iterate-fashion-campaigns-with-chatgpt | fashion campaign ChatGPT | 2026-10-16 | 2026-12-03 | F S L | 2027-01-02 | guides |
| ai-fashion-ecommerce-tools-2027 | AI fashion tools 2027 | 2026-11-11 | 2026-11-11 | F S | 2026-12-11 | comparisons |
| gpt-image-2-6-product-details | GPT Image 2.6 small product text | 2026-11-05 | 2026-11-05 | M F | 2026-12-05 | models |
| ai-watch-photography | AI watch photography | 2026-11-01 | 2026-12-03 | F M | 2027-01-02 | guides |
| lynx-product-details | Astria Lynx small product text | 2026-10-21 | 2026-12-03 | F | 2027-01-02 | features |
| astria-vs-weon-fashion-ai | astria vs weon | 2026-10-29 | 2026-12-03 | F P | 2027-01-02 | comparisons |
| astria-vs-artiso-fashion-ai | astria vs artiso | 2026-10-29 | 2026-12-03 | F | 2027-01-02 | comparisons |
| mockup-lab-ecommerce-product-mockups | ecommerce product mockups | 2026-10-22 | 2026-10-22 | F M | 2027-01-22 | features |
| ai-headshots-without-model-training | AI headshots without training | 2024-04-04 | 2026-08-22 | F M | 2027-02-20 | guides |
| fine-tuning-flux | fine tune flux api | 2024-09-18 | 2026-12-03 | M F | 2027-01-02 | engineering |
| astria-vs-ayna-fashion-ai | astria vs ayna | 2026-08-01 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-botika-fashion-ai | astria vs botika | 2026-08-01 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-caimera-fashion-ai | astria vs caimera | 2026-08-02 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-rawshot-fashion-ai | astria vs rawshot | 2026-08-02 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-fashn-fashion-ai | astria vs fashn | 2026-08-03 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-looklet-fashion-ai | astria vs looklet | 2026-08-04 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-tellos-fashion-ai | astria vs tellos | 2026-08-04 | 2026-12-17 | F M | 2027-01-16 | comparisons |
| astria-vs-graswald-fashion-ai | astria vs graswald | 2026-08-05 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-pixelz-fashion-ai | astria vs pixelz | 2026-08-05 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-browzwear-fashion-ai | astria vs browzwear | 2026-08-06 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-dressx-fashion-ai | astria vs dressx | 2026-08-07 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-tolstoy-fashion-ai | astria vs tolstoy | 2026-08-07 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-figma-weave-fashion-ai | astria vs figma weave | 2026-08-08 | 2026-12-03 | P F M | 2027-01-02 | comparisons |
| astria-vs-flora-fashion-ai | astria vs flora | 2026-08-08 | 2026-12-03 | P F M | 2027-01-02 | comparisons |
| astria-vs-aiuta-fashion-ai | astria vs aiuta | 2026-08-09 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-pletor-fashion-ai | astria vs pletor | 2026-08-10 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-stoodio-fashion-ai | astria vs stoodio | 2026-08-10 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-lookgen-fashion-ai | astria vs lookgen | 2026-08-11 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-stylic-fashion-ai | astria vs stylic | 2026-08-11 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-fermat-fashion-ai | astria vs fermat | 2026-08-12 | 2026-09-05 | P F S | 2026-12-05 | comparisons |
| astria-vs-fashionlab-fashion-ai | astria vs fashionlab | 2026-08-13 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-lumoo-fashion-ai | astria vs lumoo | 2026-08-13 | 2026-09-05 | P F S | 2026-12-05 | comparisons |
| astria-vs-emilia-fashion-ai | astria vs emilia ai studio | 2026-08-14 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| ai-headshots-for-teams | ai headshots for teams | 2026-08-14 | 2026-08-22 | F L | 2027-02-20 | guides |
| virtual-try-on-for-fashion-brands | virtual try on for brands | 2026-08-14 | 2026-08-22 | F L | 2027-02-20 | guides |
| consistent-ai-fashion-models | consistent ai models across images | 2026-08-15 | 2026-08-22 | F M | 2027-02-20 | guides |
| flat-lay-to-on-model | flat lay to on model | 2026-08-15 | 2026-08-22 | F | 2027-02-20 | guides |
| how-to-create-a-lookbook | how to create a lookbook | 2026-08-16 | 2026-08-22 | — | 2027-02-20 | guides |
| fashion-photoshoot-cost | fashion photoshoot cost | 2026-08-17 | 2026-08-22 | P | 2027-02-20 | economics |
| product-photography-cost-per-sku | product photography cost per sku | 2026-08-17 | 2026-08-22 | P | 2027-02-20 | economics |
| ai-vs-traditional-photoshoot-cost | ai vs traditional photoshoot cost | 2026-08-18 | 2026-08-22 | P | 2027-02-20 | economics |
| ai-footwear-photography | ai shoe photography | 2026-08-19 | 2026-08-22 | F | 2027-02-20 | guides |
| ai-jewelry-photography | ai jewelry photography | 2026-08-19 | 2026-08-22 | F L | 2027-02-20 | guides |
| ai-fashion-film-guide | ai fashion film | 2026-08-20 | 2026-08-22 | F M | 2027-02-20 | guides |
| botika-alternatives | botika alternatives | 2026-08-21 | 2026-12-03 | P F | 2027-01-02 | comparisons |
| nano-banana-photoshop-guide | nano banana photoshop plugin | 2026-08-21 | 2026-12-03 | P M F | 2027-01-02 | engineering |
| ai-lookbook-guide | ai lookbook | 2026-08-22 | 2026-08-22 | F | 2027-02-20 | guides |
| best-ai-fashion-photography-platforms | best ai fashion photography platforms | 2026-08-22 | 2026-09-05 | P F S | 2026-12-05 | comparisons |
| ai-fashion-photoshoot-guide | ai fashion photoshoot | 2026-08-23 | 2026-08-22 | F | 2027-02-21 | guides |
| astria-vs-rewarx-fashion-ai | astria vs rewarx | 2026-08-23 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-wearview-fashion-ai | astria vs wearview | 2026-08-23 | 2026-09-05 | P F S | 2026-12-05 | comparisons |
| astria-vs-stytrix-fashion-ai | astria vs stytrix | 2026-08-23 | 2026-09-05 | P F S | 2026-12-05 | comparisons |
| 3d-packshots-ecommerce | 3d packshots | 2026-08-29 | 2026-12-03 | F S | 2027-01-02 | guides |
| ghost-mannequin-photography-ecommerce | ghost mannequin photography | 2026-08-30 | 2026-08-31 | F | 2027-02-28 | guides |
| shopify-product-media-guide | shopify product media | 2026-08-31 | 2026-12-03 | F | 2027-01-02 | guides |
| amazon-product-images-apparel | amazon product images apparel | 2026-09-01 | 2026-12-03 | F | 2027-01-02 | guides |
| best-3d-packshot-services-ecommerce | best 3D packshot services | 2026-09-02 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| ai-product-photography-vs-studio | AI product photography vs studio | 2026-09-03 | 2026-12-03 | P F S | 2027-01-02 | comparisons |
| astria-vs-higgsfield-fashion-ai | astria vs higgsfield | 2026-09-05 | 2026-09-05 | P F S M | 2026-12-05 | comparisons |
| ai-fashion-models | AI fashion models | 2026-09-04 | 2026-09-05 | F S L | 2026-12-05 | guides |
| ghost-mannequin-alternative | ghost mannequin alternative | 2026-09-03 | 2026-09-05 | F | 2026-12-05 | comparisons |
| apparel-product-video-guide | apparel product video | 2026-09-01 | 2026-09-05 | F | 2026-12-05 | guides |
| fashion-video-ads-guide | fashion video ads | 2026-09-02 | 2026-09-05 | F | 2026-12-05 | guides |
| stytrix-alternatives | stytrix alternatives | 2026-08-31 | 2026-12-03 | P F | 2027-01-02 | comparisons |
| lumoo-alternatives | lumoo alternatives | 2026-08-30 | 2026-12-03 | P F | 2027-01-02 | comparisons |
| ai-fashion-photography-prompts | AI fashion photography prompts | 2026-09-06 | 2026-09-06 | F | 2026-12-06 | guides |
| ecommerce-product-photography-prompts | ecommerce product photography prompts | 2026-09-05 | 2026-09-06 | F | 2026-12-06 | guides |
| ai-lookbook-prompts | AI lookbook prompts | 2026-09-04 | 2026-09-07 | F | 2026-12-07 | guides |
| beauty-product-photography-prompts | beauty product photography prompts | 2026-09-03 | 2026-09-07 | F | 2026-12-07 | guides |
| jewelry-photography-prompts | jewelry photography prompts | 2026-09-02 | 2026-09-07 | F | 2026-12-07 | guides |
| wedding-dress-photography-prompts | wedding dress photography prompts | 2026-09-01 | 2026-09-07 | F | 2026-12-07 | guides |
| vitamin-supplement-photography-prompts | vitamin and supplement photography prompts | 2026-08-31 | 2026-09-07 | F | 2026-12-07 | guides |
| ai-product-photography | AI product photography | 2026-09-07 | 2026-09-07 | F L | 2026-12-07 | guides |
| nano-banana-2-1-fashion-ecommerce-marketing | Nano Banana 2.1 fashion ecommerce comparison | 2026-10-07 | 2026-12-03 | M F P | 2027-01-02 | models |
| flux-3-image-review | FLUX 3 Image comparison | 2026-10-04 | 2026-12-03 | M F P | 2027-01-02 | models |
| astria-vs-photoroom-fashion-ai | astria vs photoroom | 2026-10-24 (scheduled) | 2026-12-03 | F P | 2027-01-02 | comparisons |
| astria-vs-claid-fashion-ai | astria vs claid | 2026-10-25 (scheduled) | 2026-12-03 | F P | 2027-01-02 | comparisons |
| astria-vs-uwear-fashion-ai | astria vs uwear | 2026-10-26 (scheduled) | 2026-12-03 | F P | 2027-01-02 | comparisons |
| astria-vs-modelia-fashion-ai | astria vs modelia | 2026-10-26 | 2026-12-03 | F P | 2027-01-02 | comparisons |
| astria-vs-picjam-fashion-ai | astria vs picjam | 2026-10-28 (scheduled) | 2026-12-03 | F P | 2027-01-02 | comparisons |
| astria-vs-weshop-fashion-ai | astria vs weshop ai | 2026-10-29 (scheduled) | 2026-12-03 | F P | 2027-01-02 | comparisons |
| astria-plugin-vs-photoshop-generative-fill | photoshop generative fill vs nano banana plugin | 2026-09-15 | 2026-12-03 | P F M | 2027-01-02 | photoshop |
| astria-vs-pablo-photoshop-plugin | pablo photoshop plugin | 2026-09-16 | 2026-12-03 | P F M S | 2027-01-02 | photoshop |
| astria-vs-medicraft-nano-banana-generative-fill | nano banana generative fill plugin | 2026-09-17 | 2026-12-03 | P F M | 2027-01-02 | photoshop |
| astria-vs-eti-image-photoshop-plugin | eti image photoshop plugin | 2026-09-18 | 2026-12-03 | P F M S | 2027-01-02 | photoshop |
| astria-vs-creator-max-photoshop-plugin | creator max photoshop plugin | 2026-09-19 | 2026-12-03 | P F M | 2027-01-02 | photoshop |
| best-nano-banana-photoshop-plugins | best nano banana photoshop plugin | 2026-09-20 | 2026-12-03 | P F M S | 2027-01-02 | photoshop |
| layer-separation-photoshop | AI layer separation | 2026-10-15 | 2026-12-03 | M F | 2027-01-02 | photoshop |
| astria-image-models | Astria image models | 2026-09-07 | 2026-12-03 | M F | 2027-01-02 | models |
| how-we-benchmark-ai-image-models | AI image model benchmark methodology | 2026-09-05 | 2026-12-03 | M F | 2027-01-02 | models |
| best-ai-image-models-fashion | best AI image models for fashion | 2026-09-06 | 2026-12-03 | M F S | 2027-01-02 | models |
| video-model-comparison-calibration | AI video model comparison | 2026-09-08 | 2026-12-03 | M F | 2027-01-02 | models |
| nano-banana-2-for-fashion | Nano Banana 2 fashion | 2026-09-09 | 2026-12-03 | M F | 2027-01-02 | models |
| gpt-image-2-for-product-photography | GPT Image 2 product photography | 2026-09-10 | 2026-12-03 | M F | 2027-01-02 | models |
| seedream-5-for-fashion | Seedream 5 fashion | 2026-09-11 | 2026-12-03 | M F | 2027-01-02 | models |
| muse-image-model-review | Muse Image model review | 2026-09-12 | 2026-12-03 | M F | 2027-01-02 | models |
| mai-image-2-6-review | MAI Image 2.6 review | 2026-09-13 | 2026-12-03 | M F | 2027-01-02 | models |
| gpt-image-2-5-review | GPT Image 2.5 review | 2026-09-14 | 2026-12-03 | M F | 2027-01-02 | models |


## Unlisted (deliberately noindexed)

Kept off the index and out of the sitemap. Revisit only if the strategy changes.

| Article | Why unlisted |
| --- | --- |
| multi-pass-inference | Technique is superseded; retained for inbound links |
| real-estate | Off-strategy for the fashion positioning |

## Data review — 2026-10-04

The content program was **paused** on 2026-08-23 after forty-four articles. Four explicitly
authorized product-visual pilots were staggered from 2026-08-29 through 2026-09-01 after a
cannibalization review: 3D packshots, ghost mannequin photography, Shopify product media,
and Amazon apparel images. Three explicitly authorized comparison articles followed: a
procurement guide to managed packshot, 360-capture, and true-3D services on 2026-09-02; a
separate AI-versus-studio hybrid workflow guide on 2026-09-03; and this Higgsfield comparison
on 2026-09-05. The wider pause remains in
force until this review; do not continue the rest of the 24-article backlog without query or
performance evidence.

**Pull:** Search Console → Performance → filter Page contains `/articles/`, last 28 days,
compare against Pages and Queries tabs. Also check Indexing → Pages for anything excluded.

**Decision rules — apply in this order:**

1. **Not indexed?** Fix that before reading anything else. A cluster showing zero
   impressions because it was never crawled is not a demand signal.
2. **Positions 11–30** — the highest-value work. These are one solid pass from page one.
   Strengthen the page, add internal links to it, expand the section matching the query.
3. **Impressions with near-zero CTR** — a title/description problem, not a content problem.
   Rewrite the meta description; the page is already ranking.
4. **Queries with impressions and no matching page** — the best new-article candidates,
   because demand is demonstrated rather than assumed.
5. **Cluster at zero impressions 6+ weeks after indexation** — demote its remaining backlog
   rather than pushing through. Named in the plan as the kill criterion.

**Specific questions to answer:**

- Do the 22 comparisons rank for their own `astria vs <competitor>` terms? If not, that is
  an indexation or authority problem, not a content one.
- Does `best-ai-fashion-photography-platforms` pick up any "best AI fashion" variants? It is
  the highest-ceiling page published.
- Does the economics cluster show any `cost per sku` / `photoshoot cost` impressions? That
  cluster was the strategic bet and has the weakest competitive precedent.
- Is `ai-lookbook-guide` ranking for "ai lookbook"? It was picked as the most winnable
  head term on the whole list; if it does not rank, the difficulty estimates were wrong.

**Parked roster release completed September 5, 2026, with publication dates staggered from
August 30 through September 4.** The user explicitly reopened the four held areas after this
review. The release adds the AI fashion models category guide,
`ghost-mannequin-alternative`, two distinct video guides, and restrained StyTrix/Lumoo
alternatives pages. No further backlog expansion is implied; review query overlap and
indexation before adding more pages to these clusters.

**The likely real bottleneck:** off-page. Forty-four internally well-linked pages with no
external backlinks will not rank on competitive head terms. The educator/partner program is
the backlink engine identified in the internal GTM notes; `/fashion-educators` now permanently
redirects to the live `/creators` program page.


## Search Console optimization sprint — 2026-09-05

Implemented against the priorities supplied for this sprint; no fresh Search Console export
or URL Inspection was available in this checkout. Approximate positions below are supplied
baselines, not a new measurement. Existing impressions support optimization of these URLs;
the changes do not open the wider article backlog or establish complete indexing coverage.

| Existing page | Supplied signal | Change and query boundary |
| --- | --- | --- |
| ai-headshots-for-teams | Team photo AI intent; position ~20.9 | Title/description, headshots versus group composites, reusable brief, approval workflow, and contextual inbound link |
| ai-lookbook-guide | Position ~7; zero clicks | Clearer search snippet; product inputs, generation, casting continuity, and garment review own the AI lookbook intent |
| how-to-create-a-lookbook | Position ~15 | Shot-list example, page layout, export checklist, and inbound links; owns general planning, wholesale information, and PDF/web delivery |
| product-photography-cost-per-sku | Position ~7.3 | Formula-led snippet, illustrative USD budget, quote comparison, and explicit style-colourway denominator; no invented market-rate range |
| StyTrix, Lumoo, Fermat, WearView comparisons | Pricing/review priorities supplied; exact query metrics not supplied | Pricing sections and review metadata on existing comparison URLs, current primary sources, and links from the platform shortlist |

**Cannibalization control:** keep both lookbook slugs. General layout and delivery questions
belong to `how-to-create-a-lookbook`; generated-image inputs and fidelity questions belong
to `ai-lookbook-guide`. Use those distinct intents in incoming link text. Pricing and review
sections stay on the existing vendor comparisons; do not create separate vendor review pages.

**Fact checks:** all four comparisons were reviewed against current vendor pages on September 5.
StyTrix's pricing page and guide still disagree about prices/trial wording; the article uses
the dedicated pricing page and identifies the discrepancy. Its guide documents saved libraries.
Lumoo's rendered homepage names brands; its image/video/try-on estimates are alternatives from
one credit pool. Fermat and WearView both publish campaign capabilities; WearView also explicitly
markets lookbooks. Removed unsupported absence claims and untested quality/cost winners.
The guide work is an editorial refresh, not a full legal or feature audit; their existing
fact-check schedules remain. Astria's fine-tune retention FAQ was checked for the new headshot
storage link, and its headshot input guide supports the submission advice. The cost example is hypothetical and the calendar is a planning allowance.

**Rendered SEO check:** the existing FAQ script pattern HTML-escaped its JSON in server output.
Updated the eleven touched articles to emit valid JSON-LD, escaping less-than characters for
safe script embedding; verified visible answers against the eight refreshed FAQ schemas.

**Integration:** original slugs, publish dates, and covers are preserved. No push or deployment
is part of this sprint. Start the measurement window when the edits actually go live; compare
page/query impressions, clicks, CTR, and average position over an equivalent 28-day period.
At the October 4 review, account for the actual number of live days. Check the two lookbook URLs
together for query overlap before expanding either one. Rankings or CTR improvements are not
claimed by this implementation.

**Prompt-content cluster — September 6–7, 2026:** the first phase added
`ai-fashion-photography-prompts` and `ecommerce-product-photography-prompts`, plus bounded
prompt sequences on the existing lookbook and jewelry guides. The explicitly authorized expansion
adds dedicated lookbook, beauty, jewelry, wedding-dress, and vitamin/supplement libraries on
staggered dates from August 31 through September 4. Public workspace and template links were
checked during research; direct prompt-detail pages may require sign-in. Treat that availability
as a volatile feature claim and recheck it on the quarterly schedule above. The supplement page
labels the public Beauty example as adjacent packaging evidence because a citable public
supplement prompt/result pair was not available; it requires product-specific testing plus
artwork and compliance review rather than claiming public supplement proof.

**Direct-search implementation — September 7, 2026:** adds `ai-product-photography` as the
canonical definition, input, workflow, and quality-control hub. The existing
`ai-product-photography-vs-studio` page retains the narrower comparison intent. Search-language
refreshes keep product-to-model variants on `flat-lay-to-on-model`, platform-selection variants
on `best-ai-fashion-photography-platforms`, and generated multi-angle questions on
`3d-packshots-ecommerce`; no overlapping single-task articles were added. The separate
transactional `AI fashion model generator` landing page remains a main-site implementation,
outside this repository. Review page/query overlap in Search Console after an equal 28-day
live window before releasing beauty, Shopify-specific, or further alternatives pages.

**Photoshop plugin comparison cluster — September 13, 2026:** an explicitly authorized
exception to the pause, on a separate product line with its own demand evidence (the plugin's
16,000 first-party sales and existing positions 1–2 on "gemini photoshop plugin" and "nano banana
photoshop plugin"). Wave 1 of
`notes/nano-banana-photoshop-plugin-comparison-content-plan-2026-09-13.md`: a round-up hub plus
head-to-heads against Adobe's native Generative Fill picker, Pablo, Medicraft, Eti Image and
Creator MAX, dated September 15–20, under the new `photoshop` tag. The existing plugin guide was
refreshed the same day because its Generative Fill FAQ predated Adobe's partner-model picker.
Primary queries are the competitor's own brand phrase, with "astria vs <competitor>" secondary;
flip that convention only if the October 4 review shows the fashion "astria vs" pages ranking.
No competitor product was purchased or run; returned-resolution and layer-type rows for rivals
are "Not publicly verified" until the plan's hands-on test happens. Waves 2–3 are conditional on
Wave 1 impressions six weeks after indexation; at zero impressions the cluster stops at the hub,
the Adobe piece and Pablo.

**Visual proof and prompt cross-link rollout — September 7, 2026:** every indexed article
outside the seven prompt libraries now carries one topic-matched evidence module. Where a
verified source/result pair exists, the module shows both images and links the public Astria
workspace, reusable template, exact prompt when available, and the relevant prompt guide.
Economics, video, casting, footwear, and technical articles use an explicit three-stage process
instead of presenting an unrelated generation as proof. Comparison pages label the module as
Astria workflow evidence and state that it is not a controlled same-input benchmark. The two
deliberately unlisted articles remain outside the rollout. Specific `/prompts/:id`, `/p/:slug`,
and `/w/:slug` clicks are measured by destination family without sending the underlying ID or
slug to analytics. Recheck public link availability on the same quarterly feature schedule as
the prompt cluster.

**Validation and setup:** `yarn install --frozen-lockfile --non-interactive` succeeded;
`yarn build`, `yarn typecheck`, whitespace checks, rendered metadata/canonical/indexability/link
checks, FAQ JSON-LD parsing and answer parity, and worked-example arithmetic passed. Run build
and typecheck sequentially: the existing TypeScript include pattern also sees generated build
files. `npm ci` could not run because the pre-existing npm lockfile is out of sync with
`package.json`; use the documented Yarn workflow for integration. Neither lockfile was changed.
Existing warnings about two unlisted posts without truncation markers remain outside this sprint.

**Layer separation guide — October 15, 2026:** `layer-separation-photoshop` documents what layer
decomposition delivers today. ByteDance documents a `layer_decomposition` flag on Seedream 5.0
Pro/Flash returning a base image plus up to 16 alpha PNG layers with placement metadata, capped at
2K. **Our hands-on test that day found the Astria endpoints do not return layered output, with or
without the flag set explicitly on the request**, so the article documents the per-element
extraction workflow instead and says so plainly. Six recorded runs from one supplied 4000x6000
product photograph in workspace 896; see `editorial-notes/layer-separation-2026-10-15.md` for
prompt ids and provenance. Volatile on two axes: if Astria exposes layered output, the first table
row and the third FAQ must be rewritten; if Adobe ships Layered Image Editing, announced at MAX in
October 2025 and still in development, the field section must be rewritten. The Flux 3 review's
Seedream layer-separation sentence was qualified the same day to match the test.

## CTR rewrite — 2026-10-15

The 2026-10-04 data review was run on 2026-10-15 (`notes/search-console-data-review-2026-10-15.md`).
It overturned the pause's premise: the pages rank (83 of 96 on page one, average position 8.1)
but 72 of them took zero clicks on 1,481 impressions. The constraint is the SERP snippet, not
authority and not indexation.

Titles and descriptions were rewritten on the eight worst offenders, with a before/after table
and the reasoning in `notes/ctr-rewrite-2026-10-15.md`. No body content changed, so the result
is attributable. **Re-measure on or after 2026-11-12** against the baseline table there.

One of the eight was not a copy problem at all: `/articles/face-id/` ranked at position 4.1 with
no clicks because client-redirects emits redirects as 200-status stubs with no `<title>`.
`scripts/noindex-redirects.js` now fixes that on every build.


## Open items

- **Search Console.** Completed September 5: the Higgsfield URL passed the live test and was
  added to Google's priority crawl queue. The broken `/articles/sitemap` submission was
  removed; `/articles/sitemap.xml` was submitted successfully and Google discovered 68 URLs.
- **Root sitemap and canonical redirects.** The main app already derives child-sitemap
  freshness from declared dates or `Last-Modified`; September 5 adds coverage for the
  article fallback, canonical 301s from slashless article paths, and a legacy
  `/fashion-educators` → `/creators` redirect. Both redirects were verified live after the
  production rollout.
- **Covers.** Done — all indexed posts have one in the lilac-editorial series. Keep new
  ones in `static/img/covers/<slug>.jpg`, and never under a path containing `blog`: the
  www.astria.ai proxy 403s any `/articles/` URL containing that string.
- **Alternatives cluster.** Botika remains the pilot; StyTrix and Lumoo are the explicitly
  authorized follow-ons. Review all three on October 5 for query overlap with their existing
  Astria-vs pages before writing any further competitor alternatives.
- **Astria vs FLAM.** Deliberately not written. Founder history makes it a leadership call.

## AI production workflow batch October 11 2026

The user explicitly requested implementation of the October 6 fashion, ecommerce, and lookbook plan. Twelve new guides are staged as unlisted review routes, with distinct editorial dates October 12–23. Four existing guides receive contained workflow and internal-link updates; their original publication dates remain unchanged. Eight downloadable production templates and a sample synthetic lookbook with offline assets support the tutorials.

The staged articles are excluded from the blog index and sitemap and carry noindex metadata. Future dates alone do not schedule publication. No deployment or automation was created. See [implementation and evidence notes](editorial-notes/ai-production-workflows-implementation.md) and [article inventory](editorial-notes/ai-production-workflows-articles.json) before releasing one article per day. A generated supplement demonstration remains gated because its two candidates failed label review; failed outputs are internal only.

Review discovery and engagement for the first six guides after useful data accumulates, with special attention to overlap between the existing lookbook guides and the Codex/Claude tutorials, and between bulk PDP coverage and agent orchestration. The operational guides own distinct jobs; consolidate if actual query evidence does not support that split.
