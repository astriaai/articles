---
title: "How to Audit AI Citations with 60 Buyer Questions"
description: "Build an unbranded buyer-question panel, query three search-enabled APIs, and separate brand mentions from cited sources in an AI visibility audit."
slug: ai-citation-audit-buyer-questions
date: 2026-10-14
hide_table_of_contents: false
authors: [astria]
tags: [guides, engineering]
keywords:
  - AI citation audit
  - buyer questions for AI search
  - AI brand visibility
  - fashion ecommerce buyer questions
---

A buyer might ask an AI, “I've only got flat lays of my clothes. How can I show what they look like on a person?” They have described a production problem before deciding whether they need a studio, a simpler photography setup, or an AI tool.

An AI citation audit starts with those problems. Write a fixed set of unbranded questions, ask search-enabled engines to answer them, and record which brands and sources appear. Keep **brand mentions**, **citations to your website**, and **recommendations** separate: each tells you something different.

This guide explains the 60-question panel and script we prepared for Astria on October 14, 2026. The panel contains authored buyer-language hypotheses, not customer quotations or a measured list of popular searches. Astria sells image and video production tools and is the brand being measured.

<!-- truncate -->

## Start with the job the buyer is trying to finish

Our panel covers fashion brands, ecommerce teams, creative agencies, and freelance art directors. It groups ten questions into each of six production problems.

| Buyer problem | Example question from the panel |
| --- | --- |
| Planning a shoot | “We have a new collection arriving next week and no shoot booked. What are our options?” |
| Showing products on people | “Can I turn mannequin photos into model photos without changing the clothes?” |
| Preserving product details | “Why do my AI product photos look good but show a slightly different product?” |
| Keeping a brand consistent | “How can I turn a mood board into a repeatable style for my product photography?” |
| Producing a catalog | “Can I automate product photography from a folder or spreadsheet of products?” |
| Making campaign content | “How can I make more ad creative from the product photos I already have?” |

Some questions are close to a tool decision. Others can reasonably lead to a phone camera, window light, a photographer, or a better brief. That range is useful: it shows where a product is relevant and where practical advice should come first. A brand mention is not automatically the right answer to every question.

For a panel grounded in actual demand, replace or validate these hypotheses with consented customer interviews, anonymized support themes, sales questions, and your own search data. Keep the question IDs stable between runs so editorial changes do not silently become measurement changes.

## Keep the answer prompt free of brand cues

Every question starts a fresh conversation. All three engines receive the same question and neutral instruction to search the live web, give a practical answer in about 300 words, and cite their sources. We do not supply Astria, a competitor roster, preferred domains, or instructions to recommend a product.

The run uses OpenAI's Responses API with required web search, Anthropic's Messages API with its web-search tool enabled, and Perplexity Sonar Pro through OpenRouter. Route and model names are stored for every answer.

[OpenAI documents cited URL annotations in its web-search response](https://developers.openai.com/api/docs/guides/tools-web-search). [Anthropic returns citations on text blocks and exposes search-result blocks](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool). The script checks retrieval evidence rather than assuming a tool was used merely because it was enabled.

Perplexity's synchronous Sonar compatibility route has changed: its [migration documentation](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview) says Sonar Chat Completions support ended on September 27, 2026, and that synchronous requests keep working as they are gradually reformulated into Agent API requests. This audit records the tested Sonar Pro route explicitly. [OpenRouter's native-search documentation](https://openrouter.ai/docs/guides/features/server-tools/web-search) explains the provider-dependent retrieval path.

These are controlled API answers. They do not reproduce a signed-in user's ChatGPT, Claude, or Perplexity website session, where model selection, conversation history, account settings, and interface behavior can differ.

## Save the evidence before calculating a score

The result CSV contains one row per question and engine. Alongside the requested brand and citation fields, it saves the answer, model, route, capture timestamp, retrieval status, and any error. Lists of competitor names and cited URLs are stored as JSON arrays inside CSV cells.

The script also saves provider response objects for checking citation metadata. It reads credentials from a local environment file as data; it does not execute the file or write keys into results. Completed rows are checkpointed so an interrupted run can resume without asking every question again.

Competitor extraction happens after the answer is generated. A separate extraction call reads the answer to identify explicitly named direct and adjacent alternatives, including production services and image models. Each extracted name must have evidence in the answer. A local alias registry helps normalize familiar names. It never enters the buyer-facing answer prompt.

An extraction failure gets a review flag. Automated entity extraction can still misclassify a company, merge products, or miss an unfamiliar name. Read the retained answer and supporting evidence before treating the competitor list as definitive. A company mentioned only in a cited domain is a source observation, not automatically a competitor mention in the answer.

For this snapshot, a separate editorial classification pass removed contract-form resources, generic prompt infrastructure, and distribution-only tools from six answers' competitor lists. Those decisions are tied to the exact saved answers and retained with their rationale; a tool offered for image creation in another answer can still count there.

The captured answers are evidence of what the engines returned, not verified statements about the tools they name. A cited answer can still contain invented products or unsupported capabilities. Check the underlying sources before using an answer as buying advice or repeating it in public content.

## Define citation share before comparing engines

For this audit:

**Citation share = Astria-domain cited URLs ÷ all cited URLs across successful answers.**

A URL counts once within an answer. If the same URL appears in ten different answers, it contributes ten observations. Astria ownership requires `astria.ai` or a real subdomain. A third-party article about Astria does not count as an Astria-owned citation.

The denominator includes provider citation metadata and explicit Markdown source links in the final answer. It excludes search hits that appear only in retrieved results. Engines can expose citation metadata differently, so this is an operational measure of the returned citation lists, not a uniform measure of citation accuracy or source influence.

Two additional measures make the result easier to interpret:

- **Mention rate:** successful answers that name Astria divided by successful answers.
- **Answer citation rate:** successful answers with an Astria-domain citation divided by successful answers.

An engine can mention Astria without citing its website. It can also cite an Astria guide without recommending Astria. A high URL share can reflect a few source-heavy answers, so read it beside the number of answers citing the brand.

Failed, truncated, and search-unverified answers are excluded from the share denominator and reported separately. If there are no successful citation-bearing answers, the share is unavailable. Failed requests must not be turned into zero visibility.

## What the October 14 snapshot returned

All 60 questions returned a complete answer with retrieval evidence on each of the three routes: **180 successful answers**. The counts below use the returned citation metadata and the definition above.

| Engine and tested route | Model | Astria citations / all cited URLs | Citation share | Answers naming Astria | Answers citing Astria |
| --- | --- | ---: | ---: | ---: | ---: |
| OpenAI Responses API | gpt-4.1 | 1 / 301 | 0.33% | 1 / 60 | 1 / 60 |
| Anthropic Messages API | claude-sonnet-4-6 | 0 / 482 | 0% | 0 / 60 | 0 / 60 |
| Perplexity through OpenRouter | perplexity/sonar-pro | 0 / 1,206 | 0% | 0 / 60 | 0 / 60 |

The OpenAI answer to “What is the easiest way to show shoes being worn when I only have packshots?” named Astria among several tools and cited our [AI footwear photography guide](./ai-footwear-photography.md). That is one citation-bearing answer out of 60, an answer citation rate of **1.67%**. It is a different measure from the 0.33% share of cited URLs.

This snapshot shows limited Astria visibility across this particular unbranded panel. It does not show that Astria never appears in AI answers, that the panel reflects actual query volume, or that a content change would cause a particular improvement. There was one answer per question, no traffic weighting, and no consumer-app measurement.

Perplexity returned considerably more citation metadata per answer than the other routes. Its larger denominator is a property of this capture, not evidence that its answers are more accurate. Compare answer citation rates and inspect the answers alongside URL shares.

## Read the result as a content diagnostic

Group answers by production problem before deciding what to write next. If buyers asking about garment accuracy receive useful technical explanations from other sources, inspect what those sources explain. If buyers asking about batch production receive only manual workflows, establish whether you have a specific, demonstrable automation workflow worth documenting.

Prioritize gaps where your team can contribute verifiable evidence: required reference views, an accurate before-and-after example, a repeatable catalog workflow, or a clear explanation of failure cases. Citation presence alone does not justify a generic competitor list or a claim that your product is best.

For image-based evidence, start with supplied product references and review the generated output against them. Our [reference preparation guide](./choose-product-reference-photos-ai-fashion.md) and [image-model benchmark methodology](./how-we-benchmark-ai-image-models.md) explain the production checks behind that work.

Repeat the fixed question panel after meaningful content changes. Preserve the model, route, prompt, and scoring definition, or disclose any changes. One answer per question is a dated snapshot with model and retrieval variability; it is not enough to prove that an editorial change caused movement. Track qualified visits and useful product activity alongside citation observations.
