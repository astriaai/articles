---
title: "How to Iterate Fashion Campaigns with ChatGPT and Astria"
description: "Use ChatGPT to develop and refine fashion campaign direction, then create reference-based Astria images and adapt approved assets across placements."
slug: iterate-fashion-campaigns-with-chatgpt
date: 2026-10-16
hide_table_of_contents: false
image: /img/ai-production-workflows/fashion-hero.webp
authors: [astria]
tags: [guides]
keywords:
  - "fashion campaign ChatGPT"
  - "AI campaign iteration"
  - "ChatGPT creative direction"
---

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I use ChatGPT without an Astria connection?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes for briefing, treatment development, and revision instructions. Transfer the approved direction and references to Astria for generation when connected tools are unavailable."
      }
    },
    {
      "@type": "Question",
      "name": "How do I make campaign iterations comparable?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Keep product references and the approved treatment fixed while changing one named creative variable. Record the reason for each revision and the review decision."
      }
    }
  ]
};

<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, "\\u003c")}} />

Campaign iteration works best when each round answers a creative question. Use ChatGPT to turn a brief into distinct treatments and precise revisions, then use Astria to make images from the actual product and casting references. Keep the chosen direction stable while adapting the composition for each channel.

<!-- truncate -->

<aside className="astria-article-cta" aria-label="Start a reference-based production pilot">
  <p className="astria-article-cta__eyebrow">Astria for brand and studio teams</p>
  <h2 className="astria-article-cta__title">Build the next collection from your product references</h2>
  <p className="astria-article-cta__copy">Start with a small pilot, approve the direction, and carry it into your production workflow.</p>
  <div className="astria-article-cta__actions">
    <a className="astria-article-cta__button astria-article-cta__button--primary" href="https://www.astria.ai/ecommerce">Start a product pilot</a>
    <a className="astria-article-cta__button astria-article-cta__button--secondary" href="https://www.astria.ai/gallery/workspaces">Explore creative directions</a>
  </div>
</aside>

## Decide how the tools connect

In the ChatGPT desktop app, open **Plugins → Add plugin marketplace**, enter `astriaai/skills`, install Astria, and sign in. On ChatGPT web, an eligible workspace can add Astria from **Plugins** as a custom MCP server at `https://mcp.astria.ai/mcp`. Astria's [MCP setup page](https://www.astria.ai/mcp) has both paths. Verify that the Astria tools are available before requesting generation. If they are unavailable, use ChatGPT for briefing and transfer the approved prompt and references to Astria yourself. A text conversation alone does not establish an authenticated image-production connection.

OpenAI explains plan availability and how to @mention a connected plugin in a chat in [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461). Connection availability depends on the host and account. The production images here were generated through Astria tools in Codex; this is a transferable creative workflow, not a timed ChatGPT performance comparison.

## Write a brief that constrains the idea

Supply the audience, launch story, placements, featured products, casting reference, product invariants, and exclusions. Add the brand's approved images as visual evidence. A list of adjectives such as premium, editorial, and modern gives little basis for selecting a direction.

Ask for three treatments with different light, setting, composition, and emotional intent. Use the [campaign variation matrix](pathname:///articles/downloads/ai-production-workflows/campaign-variation-matrix.csv) to record them.

```text
Develop three distinct campaign treatments for this collection.
For each, define the audience feeling, setting, lighting, casting,
hero composition and channel adaptations. Keep the supplied product
unchanged. Explain the choice each treatment lets us test.
Do not generate a large asset batch before we select a treatment.
```

## Choose a direction before choosing more images

Review whether each treatment belongs to the brand, serves the audience, and can support the placements. Select a direction, then generate a small pilot. Avoid collecting unrelated attractive images and calling them a campaign.

<div className="benchmark-grid benchmark-grid--three">
  <figure className="benchmark-card benchmark-card--source">
    <img src="/articles/img/ai-production-workflows/jacket-reference.webp" alt="Synthetic orange jacquard jacket reference with four teal cranes and brass buttons" loading="lazy" />
    <figcaption>Supplied synthetic jacket reference. This fixture represents no commercial garment or customer.</figcaption>
  </figure>
  <figure className="benchmark-card benchmark-card--source">
    <img src="/articles/img/ai-production-workflows/cast-reference.webp" alt="Supplied synthetic adult casting portrait with a dark bob haircut" loading="lazy" />
    <figcaption>Supplied synthetic adult casting reference. It is reused separately from the garment.</figcaption>
  </figure>
  <figure className="benchmark-card" data-source-reference="/articles/img/ai-production-workflows/jacket-reference.webp /articles/img/ai-production-workflows/cast-reference.webp">
    <img src="/articles/img/ai-production-workflows/fashion-opener.webp" alt="Generated adult model wearing the referenced orange crane jacket in a pale stone gallery" loading="lazy" />
    <figcaption>Reference-based editorial frame. Jacket and synthetic casting references were supplied separately.</figcaption>
  </figure>
</div>

This example was generated through Astria's connected tools from a synthetic jacket and adult casting reference. It illustrates reference reuse and selection, rather than proving accuracy across a real catalog. Compare the four crane motifs, buttons, collar, color, and hem before approving your own garment.

The pale-stone treatment uses restrained architecture and soft light to make the orange jacket the focal point. Its synthetic product and casting references make the example reproducible without implying a customer endorsement.

## Change one creative variable per round

If the frame feels too formal, revise pose or camera distance while retaining the product, light, and location. If it feels generic, change the setting logic deliberately. If a product feature is wrong, correct that mismatch before exploring another concept.

A precise revision reads: “Keep this casting, jacket, light, and pale-stone setting. Move the model to the right third and reserve clear space on the left for the campaign headline.” It gives the next image a job and preserves the earlier decision.

## Adapt the direction to placements

| Placement | Composition decision | Review question |
| --- | --- | --- |
| Hero banner | Reserve usable copy space | Does the garment remain clear beside the headline? |
| PDP context | Reduce distractions and show the product | Could a shopper misread fit, color, or construction? |
| Social portrait | Bring the focal point into the native crop | Does the product survive the mobile frame? |
| Email header | Use a simple hierarchy | Can the story be understood at a small size? |

A crop is sufficient only when it preserves the needed information. Regenerate a reference-based composition when cropping removes the product or copy space. Review channel exports after any adaptation.

## Measure the iteration loop

Record brief preparation, generation, review, corrections, and export separately. Track rounds to approval and accepted assets per treatment. Generation speed alone does not establish faster campaign delivery, and a selected image does not establish sales lift.

Keep the direction in a shared collection brief and continue through the [collaborative studio workflow](./collaborative-ai-studio.md). Start a pilot using your own references in [Astria](https://www.astria.ai/ecommerce).

## Frequently asked questions

### Can I use ChatGPT without an Astria connection?

Yes for briefing, treatment development, and revision instructions. Transfer the approved direction and references to Astria for generation when connected tools are unavailable.

### How do I make campaign iterations comparable?

Keep product references and the approved treatment fixed while changing one named creative variable. Record the reason for each revision and the review decision.
