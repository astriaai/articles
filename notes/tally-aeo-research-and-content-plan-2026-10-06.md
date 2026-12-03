# Tally AEO research and Astria content plan

Research date: October 6, 2026. Audience: Astria editorial, growth, and product teams. AEO means answer engine optimization: improving the chances that an assistant can find, accurately explain, and cite the product.

Prioritize a connected library of practical answers built on Astria's existing articles, supported by verified product instructions and reference-based evidence. Start with six article refreshes and one comparison refresh. Add new pages only where a distinct task, customer story, or product-information need remains uncovered.

## What Tally demonstrates

Tally reports that 43% of new users discover it through AI assistants in its September 22, 2026 update. It describes onboarding-survey evidence alongside tracking mentions and citations, identifying prompt gaps, auditing help content, and updating comparisons. This is company-reported acquisition evidence, not an independently audited attribution study or proof that one page format caused growth. The same post describes human review of AI-assisted marketing work. [Tally September update](https://blog.tally.so/6-years-in-6-million-far/)

The visible blog largely covers founder stories and building in public. The operational answer library lives in the help center. My inference is that Astria should give help content a clear role alongside articles and customer evidence rather than put every intent into the article feed. [Tally blog](https://blog.tally.so/)

| Observed pattern | Example and evidence | Proposed Astria application |
| --- | --- | --- |
| A broad starting task routes to narrower answers | The create-a-form guide covers the first workflow and links to features, integrations, templates, and distribution guides. [Guide](https://tally.so/help/create-a-form) | Make the existing AI product photography article the cluster hub, with clear paths into on-model conversion, consistency, lookbooks, and delivery. |
| Feature pages explain use, setup, and failure recovery | The conditional-logic page combines a definition, examples, actual controls, troubleshooting, and FAQs. [Feature guide](https://tally.so/help/conditional-form-logic) | Add verified steps and diagnostic tables to task guides; maintain exact interface instructions in product help. |
| Platform guides own a specific implementation task | The Webflow page distinguishes three approaches and gives concrete steps and related guides. [Webflow guide](https://tally.so/help/how-to-embed-a-tally-form-into-webflow) | Extend the Shopify media article with an actual production-to-upload workflow. Distinguish manual upload from any verified integration. |
| Comparisons connect evaluation to action | The Typeform alternative page combines feature comparison, screenshots, FAQs, importing, and templates. It is vendor marketing, not neutral testing. [Comparison](https://tally.so/help/tally-a-free-typeform-alternative) | Refresh an existing comparison around suitable use cases, verified capabilities, and matched tests where available; link to a relevant starter workflow. |
| One page consolidates product facts | The AI info page includes category, use cases, features, linked trust evidence, verification dates, and limitations. It also includes instructions addressed to assistants. [AI info](https://tally.so/ai-info) | Maintain a human-readable official Astria information page with sourced facts and limitations. Omit instructions telling assistants to recommend Astria. |
| Customer evidence makes a workflow concrete | The Make story names the customer and role, describes the implementation, and reports operational outcomes. [Customer story](https://tally.so/customers/make) | Publish an approved collection-production story with inputs, approval process, accepted deliverables, and measured outcomes. |

These are useful editorial patterns, not established ranking factors. Google says normal SEO fundamentals remain relevant to its generative search features, and that special AI files, tiny content chunks, and special schema are unnecessary. Its guidance applies to Google Search; it does not establish how every assistant selects citations. An official information page is useful because it resolves factual questions, not because its name is “AI info.” [Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Astria already has the core topics

The September direct-search plan proposed an AI product photography pillar. That page now exists, dated September 7, so this plan refreshes it rather than recreating it. The repository also contains task guides, prompt libraries, numerous vendor comparisons, and a refresh ledger. Treat older plan backlogs as hypotheses and reconcile them with the current inventory before creating anything.

| Reader question | Existing owner | Specific improvement |
| --- | --- | --- |
| How do I create AI product photography? | [Product photography](../blog/ai-product-photography.md) | Add a compact starting path and visible links to the four most important next tasks. Keep its existing definition, six-step workflow, and quality framework. |
| How do I put a flat-lay garment on a model? | [Flat lay to on-model](../blog/flat-lay-to-on-model.md) | Add a verified Astria walkthrough and a source-to-result example. Put a direct answer and prerequisites ahead of the longer production discussion. |
| How do I keep the same model across images? | [Consistency](../blog/consistent-ai-fashion-models.md) | Show the reusable setup, what can vary, and how to diagnose identity versus styling drift. Qualify cross-image and video claims by the tested workflow. |
| How do I create a collection lookbook? | [AI lookbook](../blog/ai-lookbook-guide.md) | Demonstrate one complete collection workflow and link to a tested reusable template. Preserve the distinct editorial role of the general lookbook-design guide. |
| Why did the product change? | [Product photography versus studio](../blog/ai-product-photography-vs-studio.md) | Add a failure-diagnosis table and clear instructions for missing views, text, patterns, color, and shape. Begin as a section; split only if query or support evidence supports it. |
| How do I deliver images to Shopify? | [Shopify media](../blog/shopify-product-media-guide.md) | Add preparation, naming, variant mapping, upload, and storefront verification; check current Shopify documentation. |
| Should I choose Astria or Botika? | [Botika comparison](../blog/astria-vs-botika-fashion-ai.md) | Replace blanket winner framing with suitability and verified evidence. Separate documented features from tested output quality. |

The sampled Botika article names Astria the winner across its decision table while explicitly saying no controlled image-quality benchmark was run. That is an editorial credibility problem to address, not evidence that the page performs poorly in AI answers. Recheck both vendors before rewriting it and acknowledge cases where a simpler transformation workflow fits the reader.

The sampled guides already have visible FAQs and FAQ schema. Adding more schema is therefore not the main work. They also hide their table of contents; test a visible navigation aid on two long practical guides for usability without treating it as an AEO ranking mechanism.

Product documentation lives at [docs.astria.ai](https://docs.astria.ai/), while the main site separately links Academy, templates, articles, and API resources. Inventory Academy and product docs before assigning help URLs; extend existing owners wherever possible. The local articles docs plugin is intentionally unlisted and is not the place to build a new help center. [Astria home](https://www.astria.ai/), [local configuration](../docusaurus.config.js)

## Proposed four week delivery plan

Dates are proposed delivery targets in Asia/Jerusalem, not scheduled publications. A role below is a suggested owner, not an assigned person. Preserve original publication dates on refreshed articles and add honest review dates. If new articles are released, give each a distinct actual publication date, one per calendar day. Future frontmatter dates do not delay publication in this repository.

| Target | Deliverable | Owner role | Acceptance criteria |
| --- | --- | --- | --- |
| October 7 | Baseline and content ownership map | Growth and editor | Run the prompt panel below; map every question to one existing or proposed owner; check Search Console overlap and inventory Academy/docs. |
| October 8 | Product photography hub refresh | Editor | Clear first workflow, annotated links to child tasks, verified next-action link, visible review date. |
| October 9 | Flat-lay guide refresh | Product educator | Reproduce the current workflow; show reference, prompt, selected result, product checks, and next action. |
| October 12 | Consistency guide refresh | Product educator | One tested multi-image example, reusable setup, and drift troubleshooting. |
| October 13 | Lookbook guide refresh | Editor and creative lead | A collection example, production checklist, tested template link, and accepted-output criteria. |
| October 14 | Product fidelity troubleshooting section | Creative lead | Symptom, likely cause, corrective action, and when a new physical reference is required. |
| October 15 | Shopify delivery refresh | Product educator | Verified manual or integrated workflow, correct variant handling, and storefront checks. |
| October 19 | Botika comparison refresh | Comparison editor | Current sources and review date; explicit suitable-user split; quality claims limited to actual evidence. |
| October 20 | Official Astria information page brief | Product marketing | Category, audience, capabilities, boundaries, source links, supported entry points, and review owner; first check for an existing equivalent. Main-site work outside this repo. |
| October 21 | Product help coverage brief | Product educator | Specify missing help steps from the six refreshed guides; assign existing Academy/docs owners before proposing new URLs. |
| October 26 | One customer collection story draft | Customer lead and editor | Named customer approval, publishable source assets, actual workflow, metrics definitions, and independently traceable project records. Hold if these are unavailable. |
| October 30 | Pilot review and next priorities | Growth and editor | Compare prompt visibility and acquisition evidence with baseline; keep, revise, or hold each proposed expansion. |

This pilot proposes no new generic guide or competitor roster. The information page, help coverage, and customer story depend on distinct gaps or evidence. A genuine AI fashion model generator landing page remains a product-site opportunity from the prior search plan; check the live ecommerce page before proposing a second route. Coordinate with the October 5 freelancer plan rather than starting another overlapping creative-brief article.

## Brief for each practical article refresh

1. Answer the main question early in plain language, with the capability boundary beside the answer.
2. State prerequisites: reference type, important views, intended output, and permissions needed to use the source.
3. Give numbered steps reproduced in the current product. Include screenshots where the interface matters; link exact settings to their maintained help owner.
4. Show one rights-cleared reference and a selected result, explain the task, and identify details checked for fidelity.
5. Include a short troubleshooting table. For example, a changed pattern may require a clearer detail reference, a narrower transformation, or rejection of the output; more prompt adjectives do not establish product truth.
6. End with the next useful task and a verified product/template link. Avoid sending every reader to the same generic generation screen.
7. Keep FAQs focused on unanswered decisions. Ensure any retained structured data matches visible answers; do not promise rich results or citation gains.

Use natural task headings such as “What photos should I upload?” and “Why did the garment pattern change?” when they help the reader. Do not force every section into a question or impose an arbitrary word count.

## Evidence and publishing requirements

Every new generated article visual must use supplied image references in Astria workspace **896, Articles**. Select rights-cleared, visually strong sources with at least 1600 px on the long edge; never upscale a weak source to pass. Generate at 2K or higher when supported, preferably 4K for hero and full-width examples. Visually review every selected source and result for article-size appeal and identity/product/color/pattern/geometry fidelity.

Record reference provenance, workspace, prompt IDs, model, resolution, and selection rationale. Matched comparisons must fix reference images, semantic prompt, aspect ratio, and output count across compatible models. Record incompatible paths and failed runs internally. Do not publish weak or text-only outputs as examples or covers.

Public content, FAQs, metadata, and components must omit prices, rate tables, credit charges, plan allowances, promotional credits, and benchmark billing figures. Explain budgeting through scope or formulas. Link Astria pricing questions to [Astria pricing](https://www.astria.ai/pricing) and competitor rate questions to current vendor pricing pages. Tally's monetary comparison format is not transferable to this repository.

For a customer story, define the measured unit: accepted image, SKU, collection, correction round, or elapsed delivery time. Separate observed results from hypothetical workflows and avoid unsupported sales-lift or universal savings claims.

## Prompt panel and acquisition measurement

Create a fixed panel of 24 English prompts, with four in each group below. These are proposed probes, not measured search volumes. Keep the wording fixed for the pilot and retain the full responses and sources.

| Group | Four prompts |
| --- | --- |
| Discovery | What tools create on-model apparel photos from product images? • Which AI photography tool suits a clothing brand? • What platform can create both fashion stills and short videos? • What should I check before choosing an AI fashion photography platform? |
| First workflow | How do I turn a flat lay into an on-model photo? • What photos should I upload for AI clothing photography? • How do I create product images in Astria? • Can AI create accurate garment back views from a front photo? |
| Consistency | How do I keep the same AI model across a clothing collection? • How do I preserve garment patterns across generated images? • How do I reuse a lookbook setup for a new collection? • Can the same model appear in generated stills and video? |
| Troubleshooting | Why did AI change my product color? • Why is my clothing logo distorted? • Why does the model's face change between images? • What should I do if an AI image invents garment details? |
| Delivery | How do I prepare AI product images for Shopify? • How do I organize images by SKU and colorway? • How should a clothing product gallery combine images and video? • How do I check product fidelity before publishing generated photos? |
| Evaluation | Astria versus Botika for a clothing collection? • When should I use AI photography versus a studio shoot? • What are the limitations of AI fashion photography? • What evidence should I ask an AI fashion production provider to show? |

Run the panel in available search-enabled assistants such as ChatGPT, Claude, Gemini, and Perplexity. Record assistant/model, date, locale, search mode, exact prompt, response, named products, cited URLs, cited competing sources, and factual errors. Use fresh conversations with consistent settings and three repetitions per prompt per assistant to expose variability. If an assistant is unavailable, label it unavailable rather than changing the denominator silently.

Measure separately:

- **Mention rate:** eligible discovery/evaluation responses naming Astria divided by responses in those groups.
- **Citation rate:** responses citing an Astria-owned URL divided by all completed responses; also report it by group and URL.
- **Answer accuracy:** correct checked Astria claims divided by checked Astria claims, with material errors listed separately.
- **Acquisition:** observed assistant referrals, attributed signups, and product actions where existing analytics support them. Validate cross-domain attribution before treating article clicks as conversions.
- **Self-reported discovery:** an onboarding question with AI assistant and named-assistant options, if product owners adopt it. Keep this distinct from referral attribution; people can discover through an assistant and arrive later without a referral.

Capture baseline before changes, repeat weekly, and review again four to six weeks after the relevant URLs are indexed. Record indexing dates and unrelated product/marketing changes. This is a directional before/after pilot, not a controlled attribution experiment. A content refresh may improve accuracy without increasing mentions; assistant responses are variable.

Prioritize follow-up work where the panel reveals a materially wrong answer or missing useful source, and where query/support evidence supports the task. Hold expansion when citation movement does not connect to useful product behavior. Maintain monthly feature and competitor checks through [the content ledger](../CONTENT-LEDGER.md), with earlier reviews after product changes. Check production crawl access, canonical URLs, textual content, and rendered links as a separate technical task; a local sitemap configuration does not prove production crawlability.

## First decision

Begin with the product-photography hub and flat-lay walkthrough, capture the baseline first, and use the same reviewed references across related examples. Astria's strongest opportunity is to become a dependable source for performing and checking fashion production tasks. The first pilot should prove that usefulness before expanding the publishing backlog.
