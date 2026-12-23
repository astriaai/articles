---
title: "Create a Lookbook with Claude: From One Look to a Collection"
description: "Follow a Bobo Choses example: recreate a lookbook, add your own product photos, connect a folder of looks, and refine the results with simple feedback."
slug: create-lookbook-agent-local-folders
date: 2026-11-15
image: /img/create-lookbook-agent/first-lookbook.webp
authors: [astria]
tags: [guides]
agent_walkthrough: true
keywords: [create lookbook, AI fashion lookbook, Astria Agent, fashion product photography, lookbook from product photos]
---

import ArticleLanguages from '@site/src/components/ArticleLanguages';
import LookbookWalkthroughs from '@site/src/components/LookbookWalkthroughs';

<!-- truncate -->

<ArticleLanguages slug="create-lookbook-agent-local-folders" />

<LookbookWalkthroughs language="en" />

A lookbook is a set of photos that shows how clothes look on a person. In this guide, you’ll make the first set, attach a folder of new outfits, and use a table to choose exactly which looks Astria should shoot next.

**Have ready** a product-page link or a few photos of someone wearing the first outfit, plus photos of the new clothes on their own. Use Chrome or Edge on a computer for the folder step.

## 1. Start your first lookbook

Open [Astria](https://www.astria.ai/) and select your brand’s workspace. Click **New chat** (the pencil icon in the sidebar), then open **Skills** below the message box and click **Create Lookbook**.

![The Create Lookbook card in the Skills section of a new chat.](/img/create-lookbook-agent/start-skill-20261119.webp)

When the agent asks for a source, paste a link under **Product page**, or add pictures under **Photos**. Pick a page or pictures that show the outfit being worn. Front, side and back photos give the agent three angles to work from. Click **Continue**.

We use a [Bobo Choses lace-collar shirt](https://bobochoses.com/products/b226ad035-lace-ending-poplin-shirt) from the [Astria Academy](https://www.astria.ai/academy/#section=course) example.

![The form has a Product page field, a Photos area and a Continue button.](/img/create-lookbook-agent/start-source-20261119.webp)

## 2. Choose a model and check the first photos

Under **Choose your model**, pick an option and follow the choices in chat. When the photos appear, check the color, fit and framing against your original pictures. If a shot needs a change, tell the agent which shot and what to fix. For example, “In the front photo, show both shoes.”

Once you’re happy with the photos, you’re ready to use them as the starting point for the next outfits. Stay in the same workspace so the agent can find the earlier photos.

<figure data-source-reference="/articles/img/create-lookbook-agent/shirt-reference.webp">
  <img src="/articles/img/create-lookbook-agent/first-lookbook.webp" alt="The cream lace-collar shirt and burgundy trousers photographed from the front, side and back." loading="lazy" />
  <figcaption>Three example shots from the first lookbook.</figcaption>
</figure>

## 3. Attach the collection folder to your chat

On your computer, make one folder for the collection. Inside it, make one folder per outfit. Keep all photos of that outfit together. A folder can hold just a shirt or all the pieces you want worn together. Use names you’ll recognize, such as **Red embroidered shirt** and **Wave-print shirt**.

1. In Astria, click **New chat** in the same workspace. Next to the message box, click **Add reference** (the plus button).
2. Choose **Local files…**. If this is your first time using the folder, click **Connect a folder**, pick the main collection folder on your computer, and allow access when your browser asks. If the folder is already connected, open it in **Local files**.
3. Inside the collection folder, click **Add this folder**. Check that its name appears in the message box. That’s the attachment you’ll send with the next message.

![The collection is open in Local files. Add this folder attaches the whole collection to the message.](/img/create-lookbook-agent/attach-folder-20261119.webp)

Keep the browser tab open while the agent reads the photos. If the browser asks for access again when you return, allow it before you run more rows.

## 4. Send the message and review the table {#4-ask-for-a-lookbook-table-and-edit-it}

With the folder attached, type these two words in the message box and click **Send** (the up arrow).

> run lookbook

![The message box shows the attached Bobo Choses collection folder, the words “run lookbook” and the send arrow.](/img/create-lookbook-agent/run-lookbook-message-20261119.webp)

The **run lookbook table** can open beside the chat. If you only see **Run these?**, click **Browse files** (the folder icon at the top of the chat) and open the lookbook table file. Each row is one outfit. Check these four columns.

| Column | What to check or change |
| --- | --- |
| **Product** | The new clothes to shoot. Click a thumbnail to see it larger. |
| **References** | The saved model and pieces the agent will reuse, such as trousers or shoes. Hover over a thumbnail to see its replace or remove controls. |
| **Views** | The earlier photos that guide the new shots. Check which angles you’re about to make. |
| **Brief** | A note for the whole row. Click the field and type something simple, such as “Keep the shirt untucked.” |

Use the **+** in an image cell to add an item. Edits save automatically. If the wrong garments are grouped together, you can also ask the agent in chat to fix the table before you run it.

![In the run table, the Product, References and Views columns show thumbnails, and the Brief field contains a note for the row.](/img/create-lookbook-agent/edit-table-20261119.webp)

## 5. Run one look, then review the results

To try one outfit first, tick the circle at the left of its row. Click **Run 1 row** at the bottom of the table. You can also hover over that row and click its play button. To run a few outfits, tick their circles and click **Run** with the number shown. To start the whole collection, use **Run all**.

![One row is selected and the button below the table reads Run 1 row.](/img/create-lookbook-agent/run-one-row-20261119.webp)

When the new photos appear in chat, open them and check details such as the print, collar or hem. If you want to fix one photo, ask for that shot by name. For example, “In the red shirt’s front shot, move closer so the embroidery is easier to see.” To apply a change to every view of an outfit, edit its **Brief** and run that row again.

Only adding one outfit? Attach the individual product photos to the chat and send the same message, **run lookbook**. You can start with a single row.
