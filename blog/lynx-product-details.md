---
title: "Astria Lynx: Fix Logos, Text and Fine Product Details"
description: "Enable Astria Lynx to automatically refine logos, text, prints, plaques and fine product details from your references, with no manual image edits required."
slug: lynx-product-details
date: 2026-10-21
hide_table_of_contents: true
image: /img/lynx/47336203-after.webp
authors: [astria]
tags: [features]
keywords:
  - Astria Lynx
  - AI product logo correction
  - fix text in AI product photos
  - reference guided product details
---

import WalkthroughVideo from '@site/src/components/WalkthroughVideo';
import videoPanelStyles from '@site/src/components/LookbookWalkthroughs/styles.module.css';
import walkthroughCaptions from '@site/static/video/lynx/enable-lynx.en.json';

import LynxExamples from '@site/src/components/LynxExamples';
import ImageModelComparison from '@site/src/components/ImageModelComparison';
import TidalIndexCapsule from '@site/src/components/LynxExamples/TidalIndexCapsule';

<!-- truncate -->

<section className={videoPanelStyles.panel} aria-labelledby="video-walkthroughs">
  <header className={videoPanelStyles.header}>
    <h2 id="video-walkthroughs">Video walkthroughs</h2>
  </header>
  <ol className={videoPanelStyles.clips} role="list" style={{gridTemplateColumns: 'minmax(0, 1fr)'}}>
    <li>
      <h3 id="watch-the-lynx-explainer">Watch the Lynx explainer</h3>
      <figure className="benchmark-card--source" style={{margin: 0}}>
        <video
          controls
          playsInline
          preload="metadata"
          width={1920}
          height={1080}
          poster="/articles/img/lynx/lynx-explainer-03260d0e-poster.jpg"
          aria-labelledby="watch-the-lynx-explainer"
          style={{width: '100%', height: 'auto', borderRadius: '12px'}}
        >
          <source src="https://www.astria.ai/academy/videos/lynx-explainer/_full-draft.03260d0e.mp4" type="video/mp4" />
          <a href="https://www.astria.ai/academy/watch/lynx-explainer/">Watch the Lynx explainer in Astria Academy</a>.
        </video>
        <figcaption>1 minute 38 seconds · <a href="https://www.astria.ai/academy/watch/lynx-explainer/">Watch in Astria Academy</a>.</figcaption>
      </figure>
    </li>
    <li>
      <h3 id="quick-settings-demonstration">Quick settings demonstration</h3>
      <figure className="benchmark-card--source" style={{margin: 0}}>
        <WalkthroughVideo
          src="/articles/video/lynx/enable-lynx.mp4"
          captions={walkthroughCaptions}
          captionLabel="English instructions"
          poster="/articles/img/lynx/enable-lynx-poster.webp"
          width={1200}
          height={640}
          label="How to enable Lynx: open the composer’s cog wheel, switch Lynx on in Advanced options, then select Generate"
          style={{height: 'auto'}}
        >
          <a href="/articles/video/lynx/enable-lynx.mp4">Watch how to enable Lynx in the composer</a>.
        </WalkthroughVideo>
        <figcaption>Enable Lynx in the composer: open the cog wheel (Advanced options), switch Lynx on, then Generate. The product and person references are already attached in this 15-second demonstration.</figcaption>
      </figure>
    </li>
    <li>
      <h3 id="watch-the-fashion-comparisons">Watch two fashion comparisons</h3>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 17rem), 1fr))', gap: '1rem'}}>
        <figure className="benchmark-card--source" style={{margin: 0}}>
          <video controls playsInline preload="none" width={1080} height={1080}
            poster="/articles/img/lynx/fashion-editorials/street-poster.webp"
            aria-label="Street editorial comparison, from the Bound cuff to the waistband and fine chest lettering"
            style={{width: '100%', height: 'auto', borderRadius: '12px'}}>
            <source src="/articles/video/lynx/fashion-editorials/street.mp4" type="video/mp4" />
            <a href="/articles/video/lynx/fashion-editorials/street.mp4">Watch the street editorial comparison</a>.
          </video>
          <figcaption>Street editorial · cuff embroidery, waistband label, and fine chest lettering.</figcaption>
        </figure>
        <figure className="benchmark-card--source" style={{margin: 0}}>
          <video controls playsInline preload="none" width={1080} height={1080}
            poster="/articles/img/lynx/fashion-editorials/ball-field-poster.webp"
            aria-label="Ball-field editorial comparison, from the N Archive crest to the Kodak knit lettering"
            style={{width: '100%', height: 'auto', borderRadius: '12px'}}>
            <source src="/articles/video/lynx/fashion-editorials/ball-field.mp4" type="video/mp4" />
            <a href="/articles/video/lynx/fashion-editorials/ball-field.mp4">Watch the ball-field editorial comparison</a>.
          </video>
          <figcaption>Ball-field editorial · crest lettering and a knit detail that still needs review.</figcaption>
        </figure>
      </div>
    </li>
  </ol>
</section>

**Astria Lynx automatically fixes and refines logos, text, prints, plaques and fine product details using your product references. No manual image edits are required.** It helps bring the small features that identify a product back toward the supplied design while you generate an on-model photograph.

:::tip Turn on Lynx
**Attach your product references → open the composer’s cog wheel (Advanced options) → enable Lynx → Generate.**

You can start with the automatic workflow. Manual Lynx areas are optional advanced control.
:::

A tiny label can be the difference between a convincing fashion image and a usable product photograph. A shirt may have the right color and silhouette while its caption is misspelled. A woven badge may become a flat approximation. Small brass letters on a bag can lose their shape. Lynx focuses on those reference details as part of generation, saving you from manually repainting each result.

The examples below show both visible corrections and more subtle refinements. Results still need review against the product reference; Lynx does not guarantee exact reproduction of every character, motif or material feature.

## How to use Lynx

## Step 1: Attach the product references

Open [Astria’s composer](https://www.astria.ai/prompts). Drag your product images into the prompt box, or use the Plus icon to attach them. Add the person reference when you want an on-model image.

Use a sharp source where the important feature is actually visible. For a small logo, include a clear view of its lettering and symbol. For a complex print, show the complete artwork and caption. For a bag, show the label, hardware and material as well as the silhouette.

## Step 2: Enable Lynx in Advanced options

Open the **cog wheel** in the composer, find **Lynx** in **Advanced options**, and enable it. You do not need to draw regions or edit the image before generating.

## Step 3: Describe the photograph and Generate

Write the outfit, pose, framing, background and lighting you want. Keep the product detail visible: arms clear of a chest emblem, or the front of a bag facing the camera. Then select **Generate**.

For example, with a person and shirt attached:

> A full-length studio lookbook photograph of the person wearing the reference shirt with plain dark jeans. Relaxed front-facing stance, arms clear of the chest artwork. Warm chalk backdrop, soft light. Keep the reference print and caption visible. One person, one photograph.

Lynx handles the detail refinement automatically. Review the completed image at the size you will use it, then zoom in to check the brand mark, wording, print, label and surrounding material.

## Six products, six matched examples

The first five products are original fictional demonstration designs from the **Lynx — Detail Lab** workspace. Their references were created as synthetic demonstration assets; they are not customer products or photographs of manufactured items. The watch example uses an official Tudor product image and a new generated wristshot from the **Articles** workspace. Each product reference is shown separately from its generated output.

Every comparison uses the **before frame and finished frame attached to the same prompt**. The detail crops use the same relative coordinates, and links to the complete frames accompany each example. No manual retouching was applied to the article images. Web copies are resized and encoded for display; the crops are not upscaled.

The resolution labels below identify each prompt’s generation setting. They are not a claim that every downloaded before and finished frame has identical pixel dimensions. Each product reference has one matched comparison.

### ORMA: canvas bag and woven label

The crescent bag combines natural canvas, cobalt piping and strap, silver hardware and a small blue label. The malformed label lettering becomes readable as **ORMA** in the finished frame.

<LynxExamples category="ORMA" />

### Botanical Atlas: complex print and caption

The ivory shirt combines a dark blue heron, red flowers, teal foliage, moths and fine linework with a small caption beneath the print. This tests more than whether a large graphic survives: the caption and arrangement also matter.

The featured example shows an additional refinement pass. The caption was already close before this pass; inspect the finer artwork and lettering changes against the product reference.

<LynxExamples category="Botanical Atlas" />

### VELUNE: a small brass logo in a wide scene

The oxblood handbag is carried through a furnished room, leaving its small brass lettering and crescent plaque at a natural scale. The before frame has malformed lettering; the finished frame reads **VELUNE** and restores the upward-facing crescent with its dot above. The full scene and matched crops show how small the detail is within the photograph.

<LynxExamples category="VELUNE" />

### ASTRIA Atelier: a small printed logo

A small cream star and two lines of lettering sit on a navy shirt, worn in a wide room scene. **ASTRIA** is readable in the before frame, but the smaller line beneath it is garbled. The finished frame reads **ATELIER**. The full scene establishes the scale of the mark, while the matched crops make the distorted lettering and its correction visible.

<LynxExamples category="ASTRIA Atelier" />

### FIELD CLUB: woven emblem and ribbon lettering

The ecru polo’s green shield, gold heron, three stars and small ribbon combine text with a textured emblem. The ribbon lettering correction turns distorted text into readable **FIELD CLUB** lettering. The shield and stitching are also reworked, so the review should include the emblem’s shape and texture as well as the words.

<LynxExamples category="FIELD CLUB" />

### Tudor Black Bay 58: tiny watch-dial lettering

A coastal wristshot places the watch against charcoal wool, dark rock and a softly blurred sea. The reference dial combines **TUDOR / GENEVE** beneath the shield, two small lines above six o’clock and tiny **SWISS MADE** lettering at the bottom. These details need to remain small on the product while staying faithful to the source.

<LynxExamples category="Tudor Black Bay 58" />

## Logos and prints across a group shoot

A group shot gives each garment less space in the frame. A cargo label can sit on a turned thigh, while a seated pose can fold the lettering under a chest print. The fictional **Tidal Index** capsule puts those details on six garments worn as three distinct outfits.

<TidalIndexCapsule />

Attach each top and bottom as its own reference. Assign them to a specific person and position in the frame, then describe the pose so the details you want to inspect stay visible. This shoot used adult models from the Astria Models workspace and Lynx with automatic detail detection.

### Three outfits in one seated scene

Yuto, Noor, and Camille wear six separate garments in this 4K group shot. Their poses leave the rust cargo label on a turned thigh and put two lines of small print near folds at the waist. The three comparisons use the same before and finished frames.

<figure data-source-reference="/articles/img/lynx/tidal-index/signal-hoodie.webp /articles/img/lynx/tidal-index/signal-cargo.webp /articles/img/lynx/tidal-index/current-sweatshirt.webp /articles/img/lynx/tidal-index/current-trousers.webp /articles/img/lynx/tidal-index/breakwater-tee.webp /articles/img/lynx/tidal-index/breakwater-jeans.webp">
  <a href="/articles/img/lynx/tidal-index/sofa-after.webp"><img loading="lazy" src="/articles/img/lynx/tidal-index/sofa-after.webp" width="2400" height="1792" alt="Three adult models in the Signal, Current and Breakwater outfits laughing on a cognac leather sofa" /></a>
  <figcaption>The finished scene shows all three outfits at campaign scale. <a href="/articles/img/lynx/tidal-index/sofa-before.webp">View the complete frame before Lynx.</a></figcaption>
</figure>

<ImageModelComparison
  title="Cargo pocket label"
  description="The broken lettering resolves to COAST UNIT / STUDY 027, with the wave mark beneath it. The label follows the angle of the pocket flap."
  aspectRatio="6 / 7"
  reference={{label: 'Signal cargo label', src: '/articles/img/lynx/tidal-index/source-cargo.webp', alt: 'Reference label with COAST UNIT, STUDY 027 and a cream double wave'}}
  items={[
    {label: 'Before Lynx', src: '/articles/img/lynx/tidal-index/sofa-cargo-before.webp', alt: 'Cargo pocket label with garbled white lettering'},
    {label: 'Finished frame', src: '/articles/img/lynx/tidal-index/sofa-cargo-after.webp', alt: 'Angled cargo label reading COAST UNIT / STUDY 027 with a wave mark'},
  ]}
/>

<ImageModelComparison
  title="Tern print and caption"
  description="Lynx brings CURRENT STUDIES / NORTH JETTY back into view beneath the tern. The print sits higher above the fold and the bird and sun are redrawn."
  aspectRatio="1 / 1"
  reference={{label: 'Current sweatshirt print', src: '/articles/img/lynx/tidal-index/source-current.webp', alt: 'Reference art with a white tern over an orange sun and the words CURRENT STUDIES / NORTH JETTY'}}
  items={[
    {label: 'Before Lynx', src: '/articles/img/lynx/tidal-index/sofa-tern-before.webp', alt: 'Tern print above a partially obscured caption at the waist fold'},
    {label: 'Finished frame', src: '/articles/img/lynx/tidal-index/sofa-tern-after.webp', alt: 'Tern print with both caption lines visible above the waist fold'},
  ]}
/>

<ImageModelComparison
  title="Lighthouse print and caption"
  description="The finished frame restores FIELD RECORD 08 and the rust wave mark below the lighthouse. Compare the lighthouse and grid linework to the garment reference."
  aspectRatio="1 / 1"
  reference={{label: 'Breakwater tee print', src: '/articles/img/lynx/tidal-index/source-tee.webp', alt: 'Reference lighthouse print with the FIELD RECORD 08 caption and rust double wave'}}
  items={[
    {label: 'Before Lynx', src: '/articles/img/lynx/tidal-index/sofa-lighthouse-before.webp', alt: 'Lighthouse graphic whose lower caption is missing from view'},
    {label: 'Finished frame', src: '/articles/img/lynx/tidal-index/sofa-lighthouse-after.webp', alt: 'Lighthouse graphic with the FIELD RECORD 08 caption and rust wave mark'},
  ]}
/>

### A tiny denim tab in a full-length skate scene

Camille’s jeans have a small cream tab at the coin-pocket seam. The pocket and rivet are visible in the original group shot, but the tab is barely distinguishable from the hardware. The finished version brings back the cream tab and its two rust waves at the pocket edge.

<figure data-source-reference="/articles/img/lynx/tidal-index/breakwater-tee.webp /articles/img/lynx/tidal-index/breakwater-jeans.webp">
  <a href="/articles/img/lynx/tidal-index/skate-after.webp"><img loading="lazy" src="/articles/img/lynx/tidal-index/skate-after.webp" width="2400" height="1792" alt="Three adult models in a studio with skateboards, Camille in charcoal jeans seated in the center" /></a>
  <figcaption>The coin pocket sits just below the lighthouse print at the center of the scene. <a href="/articles/img/lynx/tidal-index/skate-before.webp">View the complete frame before Lynx.</a></figcaption>
</figure>

<ImageModelComparison
  title="Coin-pocket tab"
  aspectRatio="127 / 55"
  reference={{label: 'Breakwater jeans pocket', src: '/articles/img/lynx/tidal-index/source-denim-tab.webp', alt: 'Cream fabric tab at the coin-pocket seam with two rust waves'}}
  items={[
    {label: 'Before Lynx', src: '/articles/img/lynx/tidal-index/skate-tab-before.webp', alt: 'Denim coin pocket beneath the shirt hem before the cream tab is restored'},
    {label: 'Finished frame', src: '/articles/img/lynx/tidal-index/skate-tab-after.webp', alt: 'Denim coin pocket with the tiny cream and rust wave tab visible beside the rivet'},
  ]}
/>

## Two fashion editorials with original garment references

These scenes use adult models from Astria Models and original retailer photographs for the clothes. Each comparison pairs a 4K Nano Banana 2 Pro generation with the Lynx-finished frame from the same prompt. The detail crops use matching relative coordinates.

### Street editorial: Bound cuff and waistband

Three models wear different tops and bottoms outside a record shop. On the matching navy set, the finished frame makes the script **Bound** readable on both the small sleeve patch and the woven waistband label. It also recovers **The Nautical Division** in the fine print beneath the chest logo. [Sweatshirt reference](https://wearebound.com/products/grandad-marine-sweatshirt-navy) · [Shorts reference](https://wearebound.com/products/freddie-sweat-shorts-navy).

<figure data-source-reference="/articles/img/lynx/fashion-editorials/bound-cuff-reference.webp">
  <a href="/articles/img/lynx/fashion-editorials/street-after.webp"><img loading="lazy" decoding="async" src="/articles/img/lynx/fashion-editorials/street-after.webp" width="2200" height="1643" style={{display: 'block', width: '100%', height: 'auto'}} alt="Three adult models outside a record shop, wearing a navy Bound set, a blue sweatshirt with a gold crest, and an ivory Kodak jacket with pink denim" /></a>
  <figcaption>The finished street editorial. <a href="/articles/img/lynx/fashion-editorials/street-before.webp">View the complete frame before Lynx.</a></figcaption>
</figure>

<ImageModelComparison
  title="Bound cuff embroidery"
  description="The red oval keeps its angle at the wrist, and the broken lettering resolves into the Bound script."
  aspectRatio="83 / 90"
  reference={{label: 'Bound retail cuff', src: '/articles/img/lynx/fashion-editorials/bound-cuff-reference.webp', alt: 'Original sweatshirt cuff showing the Bound script embroidered in white inside a red oval'}}
  items={[
    {label: 'Before Lynx', src: '/articles/img/lynx/fashion-editorials/street-detail-before.webp', alt: 'Red cuff patch with garbled lettering inside its white oval'},
    {label: 'Finished frame', src: '/articles/img/lynx/fashion-editorials/street-detail-after.webp', alt: 'Red cuff patch with legible white Bound script'},
  ]}
/>

### Ball-field editorial: N Archive crest and Kodak knit

One model faces the camera in a blue sweatshirt, and the other turns to show the back of an ivory Kodak knit jacket. Lynx brings **NAVY** and **CLASSIC** back into the gold crest. The smallest lettering on the Kodak jacket still has uneven characters. [Sweatshirt reference](https://www.musinsa.com/products/5115050) · [Kodak jacket reference](https://hilightbrands-kodak.co.kr/product/detail.html?product_no=9513).

<figure data-source-reference="/articles/img/lynx/fashion-editorials/archive-crest-reference.webp">
  <a href="/articles/img/lynx/fashion-editorials/ball-field-after.webp"><img loading="lazy" decoding="async" src="/articles/img/lynx/fashion-editorials/ball-field-after.webp" width="1760" height="2185" style={{display: 'block', width: '100%', height: 'auto'}} alt="Two adult models on a ball field, one showing a gold chest crest and the other carrying a baseball bat across the back of a Kodak knit jacket" /></a>
  <figcaption>The finished ball-field editorial. <a href="/articles/img/lynx/fashion-editorials/ball-field-before.webp">View the complete frame before Lynx.</a></figcaption>
</figure>

<ImageModelComparison
  title="N Archive crest lettering"
  description="The gold ribbons read NAVY and CLASSIC in the finished frame."
  aspectRatio="7 / 6"
  reference={{label: 'Retail sweatshirt crest', src: '/articles/img/lynx/fashion-editorials/archive-crest-reference.webp', alt: 'Original gold sweatshirt crest with NAVY and CLASSIC on its upper and lower ribbons'}}
  items={[
    {label: 'Before Lynx', src: '/articles/img/lynx/fashion-editorials/ball-field-detail-before.webp', alt: 'Gold N Archive crest with unreadable small lettering on its upper and lower ribbons'},
    {label: 'Finished frame', src: '/articles/img/lynx/fashion-editorials/ball-field-detail-after.webp', alt: 'Refined gold crest with NAVY on the upper ribbon and CLASSIC on the lower ribbon'},
  ]}
/>

## What to check before approving a result

Compare the product to its source at two scales. At the intended publishing size, check the silhouette, color, print placement and overall appearance. In the detail view, check the exact wording, symbol, motif arrangement, label color and material around the refined area.

A corrected word does not by itself establish that the whole product is faithful. The Botanical Atlas comparison shows that fine artwork can change. A woven badge can become clearer while its heron or border also changes. Approve the complete product, not only the newly legible text.

If a detail is hidden, blurred or too small in the reference, supply a clearer view. If it is obscured in the generated shot, adjust the pose or framing and generate again with Lynx enabled.

## Optional advanced control: manual Lynx areas

Most people can begin by enabling Lynx in the composer. **Manual Lynx areas are optional**, for cases where you want more control over which reference detail receives attention. They are not a prerequisite for generating with Lynx, and you do not need to manually retouch the finished image to use the feature.

Start with the automatic result and your reference check. Use the optional area controls when a specific detail needs more direction, then review the next result against the same source.

## Frequently asked questions

### How do I turn on Astria Lynx?

Attach your product references, open the composer’s cog wheel (Advanced options), enable Lynx, then Generate. Add a person reference for an on-model image.

### Do I need to edit the image or draw Lynx areas first?

No. Lynx can refine product details automatically during generation, with no manual image edits required. Manual Lynx areas are optional advanced control.

### What product details is Lynx for?

Lynx is for reference details such as logos, small text, complex prints, plaques, emblems, labels and fine product features. This demonstration covers a printed shirt, a small chest logo, a woven badge, a woven bag label, a brass handbag plaque and tiny watch-dial lettering.

### Will Lynx reproduce every detail perfectly?

Results vary. Check the finished image against its product reference, including wording, symbols, print geometry, color and material. Some examples show clear corrections, while others show subtle changes.

## Try Lynx with your products

[Open Astria and enable Lynx](https://www.astria.ai/prompts) to try the workflow with your own product references. For current rates, see [Astria pricing](https://www.astria.ai/pricing).
