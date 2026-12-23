---
title: "How to Use Nano Banana in Claude Code to Automate a Lookbook"
description: "Connect Nano Banana to Claude Code with Astria. Turn a folder of garment photos into a lookbook with a shot list, a pilot, and exports organized by SKU."
slug: claude-nano-banana
date: 2026-11-29
image: /img/ai-production-workflows/fashion-hero.webp
authors: [astria]
tags: [guides]
keywords:
  - "Claude Nano Banana"
  - "Nano Banana Claude Code"
  - "Nano Banana MCP Claude"
  - "automate a lookbook with Claude Code"
---

You can use Google’s Nano Banana in Claude Code by connecting Astria over MCP. Claude Code reads your project folder and coordinates the work. Astria sends the approved shots to Nano Banana and returns the images. [Nano Banana 2.1 in Astria](https://www.astria.ai/updates/104)

<!-- truncate -->

Say three garments arrive for a collection drop. You already have a model, studio lighting, and styling approved. Each garment needs a full front look and a close-up of one feature, such as a collar, print, or embroidery. Give Claude the product photos and your brief. It can plan the six shots, run the first garment for approval, and organize the rest for review and delivery.

<figure className="benchmark-card benchmark-card--single benchmark-card--landscape" data-source-reference="/articles/img/ai-production-workflows/jacket-reference.webp /articles/img/ai-production-workflows/cast-reference.webp">
  <img src="/articles/img/ai-production-workflows/fashion-hero.webp" alt="A model wearing an orange crane-embroidered jacket in a pale stone studio" />
  <figcaption>A finished look from Astria’s sample, generated with a synthetic garment and casting reference. <a href="/articles/downloads/ai-production-workflows/lookbook-example/">Open the example lookbook and its source photo.</a></figcaption>
</figure>

## 1. Connect Astria to Claude Code

Open a terminal in the folder you’ll use for the collection. Register Astria, then open Claude Code.

```bash
claude mcp add --transport http astria https://mcp.astria.ai/mcp
claude
```

Enter `/mcp`, choose **astria**, and sign in to Astria when prompted. Ask Claude to confirm the workspace you want to use and find **Nano Banana 2.1** in Astria’s image catalog. Use that workspace for the entire run, including reference creation and any later session that picks up the job. [Claude Code MCP documentation](https://code.claude.com/docs/en/mcp) · [Astria setup](https://www.astria.ai/mcp)

## 2. Give Claude the collection folder

Put the creative direction in `brief.md`. Write down the approved casting, lighting, framing, and supporting styling. Give each SKU its own folder so Claude can pair the right product views with each shot.

```text
collection/
  brief.md
  shot-list.csv
  references/
    casting/
      approved-model.jpg
    style/
      approved-lighting.jpg
    JKT-01/
      front.jpg
      detail.jpg
    SRT-02/
      front.jpg
      detail.jpg
    SRT-03/
      front.jpg
      detail.jpg
```

Create `brief.md` with the collection name, workspace, approved creative direction, and the person who will approve the images. Save Astria’s existing [SKU manifest](pathname:///articles/downloads/ai-production-workflows/sku-manifest.csv) as `shot-list.csv`. Replace the sample filenames and SKUs with yours, then add columns for the Astria prompt ID, output filename, and review decision.

Paste this into Claude Code to plan the run.

> Read `brief.md` and check the SKU folders in `references/`. Fill in `shot-list.csv` with a full front look and one garment detail per SKU. For each shot, list the exact source files and what must stay faithful to them. Mark any missing or unclear reference `blocked` and tell me what photo to supply. Show me the plan and wait for approval before uploading or generating anything.

Review the CSV one row at a time. If the shirt’s embroidery is too small to see in its front photo, add a close-up to that SKU’s folder and have Claude update the row.

## 3. Approve a pilot for one garment

Pick the garment with the most recognizable detail. Ask Claude to run its two approved rows through Astria with Nano Banana 2.1. Use the same approved casting and lighting for both shots. Give the full look enough space to show the silhouette. Give the close-up a named target, such as the left cuff or the front embroidery.

For local references, Claude can ask Astria for signed upload slots using `create_upload` and send the files through its terminal. Ask it to confirm each upload succeeded before it uses the returned URL. If the casting or garment is already saved in the selected Astria workspace, give Claude the reference name or ID and ask it to reuse that reference. Watch Claude’s shell and Astria tool approvals during this step.

Have Claude record the returned Astria prompt ID in the CSV immediately after it submits each shot. Ask it to check those IDs for results and download the finished images into `review/`. Check the garment’s color, shape, and visible construction alongside the source photos, then approve the treatment for the remaining garments.

## 4. Run the remaining shots and export the lookbook

Tell Claude which rows it can submit. Have it keep the approved treatment and swap in each garment’s own references. If you reopen the project later, tell Claude to read the CSV and check any saved prompt IDs before it submits new work. For a correction, name the SKU, shot, and change, such as “Keep the lace edge on the collar visible in the `SRT-02` detail.” Record the correction as a new revision.

Ask Claude to make a review contact sheet labeled with SKU and view. Mark individual images approved in the CSV, then ask Claude to copy those files into `delivery/` and make a delivery contact sheet from the approved images. Keep that sheet and the manifest beside the image folders so the next person can match each file to its garment and Astria job.

```text
delivery/
  contact-sheet.html
  shot-list.csv
  JKT-01/
    JKT-01-front.webp
    JKT-01-detail.webp
  SRT-02/
  SRT-03/
```

When the next garment arrives, add its folder under `references/` and ask Claude to plan only that SKU using the saved brief. The existing CSV gives Claude the context to pick up the collection in a new session.

[Connect Astria to Claude](https://www.astria.ai/mcp#connect)

**Next article** · [Create a Lookbook with Claude (Hebrew)](https://www.astria.ai/articles/he/create-lookbook-agent-local-folders/)
