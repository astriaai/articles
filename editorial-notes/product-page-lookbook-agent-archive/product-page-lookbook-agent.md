---
title: "Create a Fashion Lookbook from a Product Page with ChatGPT or Claude Code"
description: "Use Astria’s lookbook skills to turn a product detail page into a reusable shot list. Choose an avatar, check garment and shoe packshots, then run the next SKU."
slug: product-page-lookbook-agent
date: 2026-11-03
authors: [astria]
tags: [course]
image: /img/lookbook-agent-course/packshots.webp
keywords: [AI fashion lookbook, ChatGPT fashion lookbook, Claude Code fashion lookbook, product detail page photography, on-model ecommerce photography, footwear packshots]
---

import ArticleLanguages from '@site/src/components/ArticleLanguages';

Start with one product detail page (PDP) that shows an outfit on a person. **Create Lookbook** saves how that outfit was photographed: the model you choose, the styling, and the views. For the next shirt, drop in a product photo and reuse those decisions.

<!-- truncate -->

<ArticleLanguages slug="product-page-lookbook-agent" />

The clips show **Astria Agent**, the click-through route. The question cards are staged examples in the localhost app. To use **ChatGPT** or **Claude Code**, first [connect Astria to your assistant](https://www.astria.ai/mcp). In a connected chat, paste “Use Astria’s create-lookbook skill in my Bobo Choses workspace” followed by the product URL. If your chat shows choices as text, reply with the option name. You don’t need to write an image prompt.

## 1. Create the workspace with the store URL

Open [Astria](https://www.astria.ai/). Click the **workspace name** (it says **Personal** on a new account), then **+ New workspace**. In **Title or URL**, paste `https://bobochoses.com` and click **Create workspace**. If the website migration opens, click **New chat**. Check that the workspace now says **Bobo Choses**.

<video controls playsInline preload="metadata" poster="/articles/img/lookbook-agent-course/workspace-poster.webp" aria-label="Create a workspace using the Bobo Choses store URL." style={{width: '100%', height: 'auto'}}><source src="/articles/video/lookbook-agent-course/workspace.mp4" type="video/mp4" /></video>

## 2. Click Create Lookbook and paste one product page

In the new chat, open **Skills** if the cards are hidden. Click **Create Lookbook**. Under **What are we starting from?**, choose **Product page URL**. Paste the [Bobo Choses Lace ending poplin shirt PDP](https://bobochoses.com/products/b226ad035-lace-ending-poplin-shirt) and continue. The store URL named the workspace; this second URL tells the agent which outfit to study.

<video controls playsInline preload="metadata" poster="/articles/img/lookbook-agent-course/start-poster.webp" aria-label="Click Create Lookbook, choose Product page URL and paste the shirt page." style={{width: '100%', height: 'auto'}}><source src="/articles/video/lookbook-agent-course/start.mp4" type="video/mp4" /></video>

![Bobo Choses product detail page with the Lace ending poplin shirt and its gallery of alternate views.](/img/lookbook-agent-course/product-page.webp)

The agent opens the gallery and uses the worn and detail photos to build a shot list. A full-length photo tells it how much of the outfit to show; a collar close-up calls for a separate detail shot. The front and back product-only photos help it identify the shirt itself.

## 3. Pick an avatar and check the packshots

At **Choose your model**, click **Create a new model like the reference**. The agent casts three new faces using traits from the source. Under **Pick your model**, click the portrait you want to keep across shots. If you already have an approved avatar in this workspace, choose **Choose an existing model** instead.

<video controls playsInline preload="metadata" poster="/articles/img/lookbook-agent-course/model-poster.webp" aria-label="Choose the casting option that uses the product page as a reference." style={{width: '100%', height: 'auto'}}><source src="/articles/video/lookbook-agent-course/model.mp4" type="video/mp4" /></video>

Next, the agent separates the outfit into **packshots**: photos of individual products without a wearer. It keeps a clean product photo when one exists. If an item appears only on the model, it isolates that item from the worn photo. That lets you replace the shirt later while keeping the trousers and shoes.

![Three example packshots on plain backgrounds: the off-white lace shirt, burgundy trousers and tan lace-up shoes with dark soles.](/img/lookbook-agent-course/packshots.webp)

*These are Bobo Choses product photos from the course, shown as examples of usable packshots. For shoes, look for both shoes together, with the toe shape, laces and sole visible. If the agent can’t isolate an item cleanly, choose **Drop a photo of it** and supply that view.*

## 4. Review the on-model previews and lock the look

<figure data-source-reference="/articles/img/workshops/first-ai-lookbook/product-references.webp">
  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem'}}>
    <img src="/articles/img/lookbook-agent-course/on-model.webp" alt="Bobo Choses product page: model wearing the off-white shirt and burgundy trousers." loading="lazy" />
    <img src="/articles/img/workshops/first-ai-lookbook/first-look-01.webp" alt="Academy lookbook example: the avatar wears the shirt, trousers and tan shoes in a full-length studio view." loading="lazy" />
  </div>
  <figcaption>Left: the worn product on the Bobo Choses PDP. Right: a reference-based example from <a href="/articles/create-first-ai-lookbook-astria/">the original Academy shoot</a>, used here to demonstrate preview review.</figcaption>
</figure>

The agent puts the pieces back together on your chosen avatar and renders one preview per planned shot. Compare each preview with the PDP: does the collar keep its lace edge? Does the crop show the hem? Are both shoes visible in the full-length view?

<video controls playsInline preload="metadata" poster="/articles/img/lookbook-agent-course/lock-poster.webp" aria-label="Select Lock the template after reviewing the shot." style={{width: '100%', height: 'auto'}}><source src="/articles/video/lookbook-agent-course/lock.mp4" type="video/mp4" /></video>

Tap a shot to request a correction, or choose **Lock the template**. Then choose **Keep** with the displayed resolution and aspect ratio, or **Render again in 4K**. Those settings become the defaults for the next product.

## 5. Drop the next product into the same chat

Drag a **packshot of the new shirt** into the message box and press **Send**. This starts `run-lookbook` automatically. For example, this red embroidered shirt can replace the off-white one; the avatar, trousers, footwear and framing can stay the same.

<img src="/articles/img/lookbook-agent-course/next-shirt.webp" alt="Front packshot of a red Bobo Choses shirt with floral embroidery on the chest." width="240" loading="lazy" />

Under **Run these?**, check the new product, the template section, the planned shots and the saved examples. Click **Approve** to render one final image per shot for a locked section. Choose **Change something** if the wrong product or view appears in the plan.

<video controls playsInline preload="metadata" poster="/articles/img/lookbook-agent-course/next-product-poster.webp" aria-label="Drop the red shirt into the chat, press Send, then check the shot plan and approve." style={{width: '100%', height: 'auto'}}><source src="/articles/video/lookbook-agent-course/next-product.mp4" type="video/mp4" /></video>
