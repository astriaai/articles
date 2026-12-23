# Bobo Choses: create a lookbook with Astria Agent

Publication goal: one concise beginner article, seven steps, three narrated localhost screen recordings, key screenshots, and accessible captions. Date: 2026-11-13. Audience: photographers, creatives, brand teams. No internal identifiers, technical implementation terms, or pricing figures in published content or recordings.

## Story
1. In a new Bobo Choses workspace, click Create Lookbook.
2. Add a product page, or worn reference photos covering front, back and side.
3. Choose a model; review and approve recreated lookbook images.
4. Manually add one set of product-only images and approve its visual plan.
5. Connect a local collection folder. Each child folder is one look: a shirt, or a shirt and trousers. Ask for one visual table, rotation among available saved models, matching shoes, and a preview before any generation.
6. Run the approved looks and give specific visual feedback.
7. Re-run the changed shots and compare the result.

## Media
- Video 1: start, source, model selection, first images.
- Video 2: manual upload, visual plan, results.
- Video 3: local folder, multi-look table, approval, feedback, correction.
- Screenshots: skill/source, first lookbook, folder connection, multi-look preview, corrected result.
- Authentic current localhost UI and actual outcomes; no invented successful runs. Cut waiting time openly. Record only the application viewport, keeping URLs and identifiers outside the frame.
- Use original Bobo Choses course references, inspect pixels and source resolution. New generation must use image references. User specifically requests a fresh localhost workspace; this supersedes the standard article-workspace default for this tutorial demonstration.

## Source checks
- skills-private create-lookbook at 274a4e2e: direct product-page/photos slots, review label Lock the lookbook; lookbook is saved through approved images.
- run-lookbook: nearest earlier garment photography, visual approval before rendering; do not promise automatic model rotation without an explicit instruction and verification.
- sdbooth local-folder commits e364fdc07, 5423f9a49, d25f64d4c, da8b79cd5: Connectors → Manage connectors → Local folders → Connect a folder; Chrome/Edge; connected tab must remain open; read-only access.
- Original Academy and previous agent article are references for source material and pacing. Previous article used staged silent checkpoints; those are not evidence of this end-to-end run.

## Publish checks
Visually inspect every source and selected output; review all videos with narration, verify captions and timing; no internal identifiers, forbidden terminology or pricing visible; test article links and media, run repository tests/typecheck/build/search audit, publish with scoped R2 publisher, verify public article and video range playback. Do not include unrelated checkout changes in a commit or assume they are authorized for publication.

## Verification so far
- Local workspace created; source-page input and model question inspected in the actual UI.
- Local folder connected with a real Chromium directory drop, using native FileSystem handles; the connector lists the collection as available to Agent. No filesystem API mocks.
- User explicitly approved use of both identifiable public Bobo Choses model photos in this workspace.
- `yarn typecheck` passes. Initial `yarn test`: 47 pass, one unrelated existing failure for the already-published ai-fashion-ecommerce-tools-2027 article missing its ledger row.
- Current production release read using scoped publisher credentials. New article is absent. Publish will preserve unrelated production routes.
