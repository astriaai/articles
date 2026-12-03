# Claude Nano Banana content plan

**Goal** · Reach Google’s first organic result for `claude nano banana` with one Astria guide at `/articles/claude-nano-banana/`. Start with U.S. English search. Support the head term with `nano banana claude code`, `nano banana mcp claude`, and `automate a lookbook with claude code`. Revised November 29, 2026.

## Automate a lookbook for a collection drop

A fashion team has approved the casting, lighting and styling for a new collection. Three garments arrive as product photos in a local folder. The team needs two frames per garment before launch, a full front look and a close-up showing a defining detail such as a collar, print or embroidery.

The producer gives Claude Code the collection folder and the approved creative brief. Claude Code builds a shot list from the SKU folders, flags missing inputs and queues one pilot through Astria using Nano Banana 2.1. After the producer approves the pilot, Claude runs the remaining garments with the same casting and direction, tracks the jobs, downloads the images, and builds a contact sheet and delivery folders named by SKU. The producer approves the individual photos for delivery. The team can drop another garment into the same project and reuse the workflow on its next delivery.

Astria’s existing Create Lookbook walkthrough already uses a starter look and new garment references, with documented Nano Banana 2.1 outputs from the Academy example. Use that collection as the first candidate for the article shoot, subject to clearance for this publication and the availability of suitable detail references. Capture a fresh end-to-end Claude Code run for the article. [Astria’s collection lookbook workflow](https://www.astria.ai/articles/create-lookbook-agent-local-folders/) · [Astria’s Claude Code lookbook workflow](https://www.astria.ai/updates/118) · [Nano Banana 2.1 in Astria](https://www.astria.ai/updates/104)

## Article brief

**Title and H1** · How to Use Nano Banana in Claude Code to Automate a Lookbook

**Meta description** · Connect Nano Banana to Claude Code with Astria. Turn a folder of product photos into a repeatable lookbook workflow with a shot list, pilot and SKU-organized exports.

**Opening copy** · You can use Google’s Nano Banana in Claude Code by connecting Astria. In this walkthrough, Claude Code turns a folder of garment photos into a shot list, runs an approved pilot and prepares the rest of the lookbook for review.

1. **Show the delivery.** Lead with the finished contact sheet and a short screen recording below the title. Tell the reader what goes in and what comes out. Open one garment folder and show the full look, detail crop and matching SKU.
2. **Connect Astria.** Use `claude mcp add --transport http astria https://mcp.astria.ai/mcp`, authenticate through `/mcp` and verify Nano Banana 2.1 in the live catalog. Show the tested upload path for local references and how Claude Code retrieves the generated files. [Claude Code MCP documentation](https://code.claude.com/docs/en/mcp) · [Astria plugin README](https://github.com/astriaai/skills)
3. **Give Claude a production brief.** Start with `brief.md`, the approved casting and style references, and one folder per SKU. Have Claude produce a CSV with SKU, shot, source files and job status. Check the shot list before submission. Give readers the brief, manifest and starter prompt as downloads.
4. **Approve one garment and run the rest.** Generate the pilot’s two frames. Check garment shape, color and the defining details, then approve the rest of the shot list. Save returned Astria prompt IDs so a later Claude Code session can resume work from the records. Capture a targeted correction or an input Claude flags during the run.
5. **Hand off the collection.** Have Claude download completed results into a review folder, assemble a contact sheet, and export approved images by SKU and view. Show the prompt IDs and filenames in the delivery manifest. Add one garment to the project near the end of the walkthrough and show Claude planning its shots from the saved instructions.

**Starter prompt**

> Read brief.md and inventory the SKU folders in references/. Use our approved casting and lighting. Write a shot list for one full front look and one garment detail per SKU, and flag any missing references. Wait for me to approve the plan. Then use Nano Banana 2.1 through Astria for the first SKU and save the returned job IDs. Wait for me to approve the pilot before running the remaining SKUs. Download finished images for review and build a contact sheet labeled by SKU.

## Evidence for the walkthrough

Run the scenario in the Articles workspace `896` with cleared references. Capture Claude Code creating the shot list, submitting the pilot and processing the approved batch. Record the model, prompt IDs, reference provenance and resulting files. Verify that Claude can resume from the saved job IDs and that an unapproved frame stays out of delivery. Publish the reference images, approved results and the working brief and manifest with download rights confirmed. [Articles repository instructions](../AGENTS.md)

## Publish and measure

| Timing | Work |
| --- | --- |
| Week 1 | Export the prior 28 days of Search Console data for the exact query and setup variants. Record the U.S. desktop and mobile ranking baseline. Run the collection workflow and capture the source files, prompt and exports. |
| Week 2 | Publish the guide. Draw on the existing unlisted Claude Code lookbook draft for its folder and project instructions. Link to the new guide from the Astria connection page, plugin README, Nano Banana 2.1 announcement and public Create Lookbook guide. Confirm the preferred www URL is indexable, self-canonical and in the articles sitemap. |
| Weeks 2–3 | Publish a companion YouTube walkthrough from folder to contact sheet. Put the guide link in the description and share the recording through Astria’s channels. |
| Days 14, 30 and 60 | Check indexing, exact-query clicks, impressions, CTR and position. Track article-to-setup clicks and verified connector authorizations or first generations where attribution is available. Add `/mcp` to the article CTA destination map at launch. |

**Ranking target** · The guide reaches organic result #1 on two consecutive U.S. desktop checks for the exact unquoted search. Record mobile separately. Current rank and search volume remain unverified. [Search Console metrics](https://support.google.com/webmasters/answer/7042828) · [Articles analytics conventions](../ANALYTICS.md)
