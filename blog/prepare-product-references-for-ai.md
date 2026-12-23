---
title: "How to Prepare Product References for AI Fashion and Ecommerce Production"
description: "Prepare product references for AI imagery with a practical intake checklist covering views, resolution, color, labels, casting, and SKU mapping."
slug: prepare-product-references-for-ai
date: 2026-10-23
hide_table_of_contents: false
image: /img/ai-production-workflows/jacket-reference.webp
authors: [astria]
tags: [guides]
keywords:
  - "product references for AI"
  - "AI product photography inputs"
  - "fashion image reference checklist"
---

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How large should an AI product reference be?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use sharp originals with enough detail for the crop; at least 1600 pixels on the long edge is a useful editorial starting point. Fine text and full-width outputs may require more. Do not upscale weak sources to pass a threshold."
      }
    },
    {
      "@type": "Question",
      "name": "Can one reference photograph support every product view?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. It supports what is visibly documented. Supply additional photographs for rear, side, outsole, label panels, and hidden construction when those details appear in the deliverables."
      }
    }
  ]
};

<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, "\\u003c")}} />

Good product references make AI production easier to direct and easier to judge. Prepare the evidence for the views you need, separate it from art direction, and name every file by product and colorway. An agent can organize those inputs; it cannot establish a detail absent from them.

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

## Begin with the delivery requirements

Write the required shot list before choosing reference images. A front catalog frame, back view, material detail, and campaign hero require different evidence. Mark which deliverables depend on a photograph you do not yet have.

Download the [intake manifest](pathname:///articles/downloads/ai-production-workflows/sku-manifest.csv) and [collection brief](pathname:///articles/downloads/ai-production-workflows/collection-brief.md). Replace the placeholder rows and keep one record for each SKU, colorway, and requested shot.

## Inspect native source quality

Choose sharp originals with a complete subject, neutral light, and enough detail for the intended crop. Prefer at least 1600 pixels on the long edge for editorial references and more when fine labels or full-width output matter. File size alone does not establish useful resolution.

Do not enlarge a weak thumbnail to meet a pixel threshold. Blurred stitching remains blurred evidence. Ask for another photograph when the source conceals the feature the reviewer must check.

<figure className="benchmark-card benchmark-card--single benchmark-card--source">
  <img src="/articles/img/ai-production-workflows/jacket-reference.webp" alt="Synthetic jacket reference showing the complete front, jacquard texture, four cranes, buttons, and hem." loading="lazy" />
  <figcaption>Synthetic jacket reference showing the complete front, jacquard texture, four cranes, buttons, and hem.</figcaption>
</figure>

This owned synthetic fixture supports a front-facing garment example. It does not establish the jacket's unseen rear construction or a real product's manufacturing details.

## Supply views by category

| Category | Useful references |
| --- | --- |
| Fashion | Front, back, closure, seam, print, material, accurate color |
| Shoes | Pair, lateral and medial sides, heel, toe, outsole, material |
| Beauty | Every needed label panel, closure, dimensions, finish, formula texture |
| Supplements | Package panels, seal, approved artwork, actual contents, bundle count |

A single image may support a narrow scene variation. It rarely supports a complete factual gallery. Keep unsupported views explicit.

## Separate three reference roles

Product evidence defines the item. Casting evidence defines the approved person or identity. Art-direction references define light, location, palette, composition, and mood. Store them separately and name their role in the brief.

If a campaign reference contains a different shoe or bottle, tell the operator which attributes are stylistic and which product must remain yours. Otherwise a visually persuasive reference can introduce the wrong design into the output.

## Record invariants and provenance

Write the visible facts that must survive: color, proportions, material, print orientation, motif count, closures, hardware, branding, and label wording. Include dimensions when relative scale matters.

Record where every image came from and the permission or license supporting its use. A public product page or reference gallery does not itself establish reuse permission for another brand's campaign. Synthetic fixtures should be identified as such rather than described as customer products.

## Name files for production

Use consistent filenames such as `SKU014_orange_front.jpg` and `SKU014_orange_closure.jpg`. Keep revised sources distinct and record which reference version was submitted. A reliable output manifest depends on stable input identities.

Before the pilot, ask the producer or agent to identify absent files, duplicate colorways, weak sources, and unsupported views. Resolve those exceptions before a bulk run.

## Approve one output against the inputs

Review the first demanding product at its actual use size and native resolution. Compare the output to the source before judging the aesthetic. If a mismatch is tied to missing evidence, obtain that evidence rather than repeatedly changing adjectives in the prompt.

Continue with [AI product photography](./ai-product-photography.md) for workflow choices, [bulk PDP production](./bulk-pdp-images-with-ai.md) for coverage, and [Codex lookbooks](./create-lookbooks-with-codex.md) for agent coordination.

## Frequently asked questions

### How large should an AI product reference be?

Use sharp originals with enough detail for the crop; at least 1600 pixels on the long edge is a useful editorial starting point. Fine text and full-width outputs may require more. Do not upscale weak sources to pass a threshold.

### Can one reference photograph support every product view?

No. It supports what is visibly documented. Supply additional photographs for rear, side, outsole, label panels, and hidden construction when those details appear in the deliverables.
