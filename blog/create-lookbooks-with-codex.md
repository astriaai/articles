---
title: "How to Create Fashion Lookbooks with Codex and Astria"
description: "Create a reference-based fashion lookbook with Codex and Astria: connect tools, prepare a SKU manifest, generate a pilot, review images, and export the sequence."
slug: create-lookbooks-with-codex
date: 2026-10-12
hide_table_of_contents: false
image: /img/ai-production-workflows/fashion-hero.webp
authors: [astria]
tags: [guides]
keywords:
  - "create lookbook with Codex"
  - "Codex fashion lookbook"
  - "AI lookbook workflow"
---

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Codex generate the lookbook images itself?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In this workflow Codex coordinates the job and calls Astria tools. Astria generates images from the supplied references; a human reviews the products and final layout."
      }
    },
    {
      "@type": "Question",
      "name": "What makes the output a finished lookbook?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Selected images need a deliberate sequence, accurate product information, and a reviewed web or PDF layout. A folder of generated images is lookbook imagery, not a finished lookbook."
      }
    }
  ]
};

<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, "\\u003c")}} />

A useful Codex lookbook workflow starts with a collection brief and product evidence. Codex can coordinate files and tool calls; Astria generates the reference-based images; your team approves the garments and art direction. The final job includes selecting and sequencing the images into a lookbook.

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

## Prepare a collection folder

Keep a simple folder with `collection-brief.md`, `sku-manifest.csv`, `references/`, `selected/`, and `exports/`. Give every item a SKU and colorway before uploading it. Separate garment photographs from casting and location references so a change of scene cannot silently become a change of product.

[Download the collection brief](pathname:///articles/downloads/ai-production-workflows/collection-brief.md) and [the example SKU manifest](pathname:///articles/downloads/ai-production-workflows/sku-manifest.csv). The example rows are placeholders: replace them with your own products and references. Begin with front-facing views and add photographs for any back, side, or detail you intend to show.

## Connect Astria to Codex

The simplest route is the Astria plugin, which bundles the MCP connection with Astria's workflow skills:

```bash
codex plugin marketplace add astriaai/skills
codex plugin add astria@astria
```

Complete the Astria sign-in through the plugin's MCP connection settings, then start a new chat. To connect only the remote MCP server instead, the configuration commands are:

```bash
codex mcp add astria --url https://mcp.astria.ai/mcp
codex mcp login astria
```

Complete login in the host's browser flow. Do not put credentials in the collection brief. OpenAI documents remote MCP configuration and OAuth login in its [Codex MCP guide](https://learn.chatgpt.com/docs/extend/mcp?surface=cli); Astria keeps its install steps in the [Astria plugin repository](https://github.com/astriaai/skills) and on its [MCP setup page](https://www.astria.ai/mcp). The reference-based example below was generated through Astria's connected tools in Codex; account access and host interfaces can differ.

Before generating, ask Codex to list the available Astria models and inspect the chosen product and casting references. Select a workspace explicitly. A reference ID identifies a subject; a generation prompt ID identifies a job. Keep both in your records.

## Give Codex a bounded production task

Use a brief with an observable stopping point:

```text
Read collection-brief.md and sku-manifest.csv. Check every source file.
List missing product views before generating. Use my selected Astria
workspace and approved casting reference. Prepare one front-facing
editorial pilot and one wide campaign frame. Keep product references,
lighting and styling fixed. Record prompt IDs, output files and review
status. Stop after the pilot for product and creative review.
```

Ask it to preserve the garment's visible construction and named features, then specify camera, lighting, setting, and crop. Instructions to preserve a product are useful direction; the output still needs comparison with the source.

## Review the pilot before expanding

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

Check the product first: silhouette, print placement, hardware, material, and color. Then check casting, anatomy, styling, light, and composition. A beautiful image with the wrong closure fails the product gate. A faithful garment in a generic scene may pass product review and still fail the creative brief.

Keep rejected frames out of `selected/`. Write the reason in an output manifest so the next run corrects the actual issue. A request to change the pose should carry forward the same product references and approved treatment.

## Generate a sequence with a purpose

Plan an opener, a complete look, a supported detail, and a closing frame. Vary camera distance and composition while keeping the visual world consistent. Track completion by required shot slot, not by total image count. Missing back-view evidence should remain a named exception rather than becoming an invented back view.

## Finish the lookbook

Have Codex assemble an ordered contact sheet and a simple web or PDF layout from selected images. Include product names or wholesale information only from the approved manifest. Check image order, text, margins, exports, and links at delivery size. The [lookbook layout guide](./how-to-create-a-lookbook.md) covers that separate design step.

Deliver the selected images, finished layout, [output manifest](pathname:///articles/downloads/ai-production-workflows/output-manifest.csv), and unresolved exceptions. For a larger assortment, continue with [bulk PDP image production](./bulk-pdp-images-with-ai.md). For Claude Code setup, use [the parallel lookbook guide](./create-lookbooks-with-claude-code.md).

## Inspect a sample layout

[Open the synthetic lookbook example](pathname:///articles/downloads/ai-production-workflows/lookbook-example/) or [download the offline layout and images](pathname:///articles/downloads/ai-production-workflows/lookbook-example.zip). It contains two selected frames of one synthetic garment, with its source shown alongside the look. Use it to inspect sequencing and handoff; it is not a multi-SKU collection benchmark.

## Frequently asked questions

### Does Codex generate the lookbook images itself?

In this workflow Codex coordinates the job and calls Astria tools. Astria generates images from the supplied references; a human reviews the products and final layout.

### What makes the output a finished lookbook?

Selected images need a deliberate sequence, accurate product information, and a reviewed web or PDF layout. A folder of generated images is lookbook imagery, not a finished lookbook.
