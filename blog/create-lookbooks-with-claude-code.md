---
title: "How to Create Fashion Lookbooks with Claude Code and Astria"
description: "Use Claude Code and Astria to build a fashion lookbook from product references, with a reusable brief, local review files, and a clear delivery checklist."
slug: create-lookbooks-with-claude-code
date: 2026-10-13
hide_table_of_contents: false
image: /img/ai-production-workflows/fashion-hero.webp
authors: [astria]
tags: [guides]
keywords:
  - "create lookbook with Claude"
  - "Claude Code lookbook"
  - "AI fashion production"
---

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is Claude Code required to use Astria?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. This guide uses Claude Code to coordinate local files and remote image tools. Astria can also be used through its own interface or another supported host."
      }
    },
    {
      "@type": "Question",
      "name": "Should I copy the same prompt across every garment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Reuse the treatment and shot rules, but supply the correct product reference for each SKU and record its output mapping. Review difficult products before scaling."
      }
    }
  ]
};

<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, "\\u003c")}} />

Claude Code can turn a collection brief into a repeatable image-production workflow when it has access to your files and Astria's tools. Start with a pilot, record what passes review, and carry the approved direction into the remaining looks. This guide uses Claude Code, the local agent, rather than assuming every Claude chat has filesystem access.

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

## Create the working folder

Use the same input contract as the [Codex tutorial](./create-lookbooks-with-codex.md): a brief, SKU manifest, references, selected files, and exports. This makes the two approaches comparable without confusing tool preferences with creative quality.

Download the [collection brief](pathname:///articles/downloads/ai-production-workflows/collection-brief.md) and [SKU manifest](pathname:///articles/downloads/ai-production-workflows/sku-manifest.csv). Give each source a readable name such as `JACKET-014_orange_front.jpg`. Include rights and source information in the brief. A rear photograph belongs in the reference set if the final sequence needs a rear view.

## Connect the remote tools

In Claude Code, add the HTTP connection:

```bash
claude mcp add --transport http astria https://mcp.astria.ai/mcp
```

Open `/mcp` in Claude Code, choose **astria**, and complete the sign-in flow in your browser. These transport and authentication steps follow Anthropic's [Claude Code MCP documentation](https://code.claude.com/docs/en/mcp); Astria's [MCP setup page](https://www.astria.ai/mcp) lists the same server URL. The command syntax was checked against the installed CLI; the images in this article come from the shared Astria production demonstration, not a separately timed Claude Code run.

If your installed Astria plugin provides workflow skills, let Claude use them for reference and generation handling. The essential requirement is access to the live tools and their input schemas. A copied list of old model IDs is a weak substitute for current discovery.

## Put collection rules in project instructions

A local `CLAUDE.md` can carry the recurring production rules:

```text
Read the collection brief and SKU manifest before generating.
Use the selected workspace on every call. Keep product and casting
references separate. Never invent a hidden product view.
Generate only the approved pilot scope. Save returned prompt IDs
and output records immediately. Finished jobs enter human review.
Only approved files belong in selected/. Deliver a coverage report.
```

These are instructions for your project, not claims that an approval engine is built into the image model. Add the named product reviewer and creative approver to the brief.

## Ask for a pilot rather than an entire catalog

Request one full garment view and one composition suited to the collection story. Make the difficult product the pilot: directional embroidery, unusual hardware, or a reflective surface will reveal more than a plain basic.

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

The fixture uses separate garment and synthetic adult casting references. Its value is a reviewable input-to-output relationship. It does not establish what Claude Code will do with every real garment or how long a whole collection takes.

## Keep corrections precise

A useful correction names the mismatch: a missing button, changed hem, shifted logo, or inconsistent trousers. Ask Claude to update the shot brief while retaining the product references and approved treatment. Record the revision rather than overwriting the only copy of the previous decision.

For jobs still rendering, retrieve their status instead of generating replacements. For an uncertain submission outcome, inspect recent jobs before retrying. The [agent workflow guide](./automating-pdp-images-with-agents.md) explains how to keep retries from duplicating production.

## Hand off a designed sequence

Once images pass both reviews, ask Claude to create an ordered contact sheet and arrange the selected frames into a simple layout. Supply product names, descriptions, and wholesale details as approved data; do not ask it to infer them from the photograph.

Review the resulting pages at their actual reading size. Check crops, text, ordering, and omitted products. Include the [studio handoff checklist](pathname:///articles/downloads/ai-production-workflows/studio-handoff.md) and output manifest with the delivery. For casting and image continuity, continue with the [AI lookbook guide](./ai-lookbook-guide.md).

## Inspect a sample layout

[Open the synthetic lookbook example](pathname:///articles/downloads/ai-production-workflows/lookbook-example/) or [download the offline layout and images](pathname:///articles/downloads/ai-production-workflows/lookbook-example.zip). It contains two selected frames of one synthetic garment, with its source shown alongside the look. Use it to inspect sequencing and handoff; it is not a multi-SKU collection benchmark.

## Frequently asked questions

### Is Claude Code required to use Astria?

No. This guide uses Claude Code to coordinate local files and remote image tools. Astria can also be used through its own interface or another supported host.

### Should I copy the same prompt across every garment?

Reuse the treatment and shot rules, but supply the correct product reference for each SKU and record its output mapping. Review difficult products before scaling.
