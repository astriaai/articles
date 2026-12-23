# Git commits

- Commit only files owned by the current task.
- Always create each commit with one atomic command: `git commit -m "<message>" -- <explicit-file-1> <explicit-file-2> ...`.
- Never use `git add`, a bare `git commit`, or `git commit -a`.
- Never amend, reset, stash, or discard unrelated changes.
- If another task changes the Git index or branch concurrently, inspect the new state and retry safely.

# Content publishing

- When creating or publishing multiple articles as one batch, always give each article a distinct publication date and stagger the dates sequentially. Use one article per calendar day unless the user specifies a different cadence.
- Never date an article in the future. `plugins/publish-schedule` drops future-dated posts, so the article is not built and every link to it breaks the build. Run `yarn clear` before rebuilding after changing a post's date; the Docusaurus cache keeps reporting the stale broken link otherwise.
- Articles that assert facts about a third party (competitor comparisons, model coverage) need a row in `CONTENT-LEDGER.md`. `yarn test` fails without one. Workflow guides about our own product are deliberately not tracked there.
- `node scripts/content-review.cjs` reports which tracked articles are due for a fact check and which claim types to re-verify.
- Put embedded article videos at the top, below the title and any language switcher and before the introduction, screenshots, and written steps. Group multiple clips there in viewing order.
- Frame lookbook comparisons around producing lookbooks. Describe photographers and creative directors as creative partners using their roles. Keep storefront integrations secondary to the lookbook decision.

# Fashion and ecommerce comparisons

Show how Astria handles six parts of a real production brief. Use a concrete garment, a correction and a teammate handoff. Credit documented overlap with the competitor.

- Astria’s proprietary Lynx model uses product references to correct AI hallucinations in logos, lettering and prints. Check the result against the original.
- Dedicated post-processing includes face inpainting for natural detail or reference-based likeness.
- The native Astria Agent works in the workspace. MCP connects compatible external assistants to Astria tools.
- Ecommerce and fashion Skills such as Create Lookbook make the production steps reusable. A template stores the shot setup.
- A collaborative workspace keeps references, templates, shared chats and Board review together.
- Astria aggregates image, video and audio models. Check the live model catalog before naming examples. Describe access to the supported catalog without promising every model on the market or every input on each model.

# Article narration

- Generate every published article voice-over locally with Phonon (the `phonon-tts` package in `~/git/sdbooth`). Run `editorial-notes/barcode-scanner-lookbook/narrate-phonon.mjs` with the final spoken script and a named voice. Use the same voice across chapters.
- Exception: Phonon does not support Hebrew. Generate Hebrew voice-overs with Astria’s `generate_music` tool in workspace `896` (Articles). Select the current Gemini Flash TTS model from `list_models(type="music")`, pass the final spoken script in `text`, and set `voice` and `voice_style` separately.
- Never publish Apple `say`, another operating-system voice, or a temporary narration track. If generation fails, resolve it before publishing.
- Time screen actions and captions in every language to the finished audio. Check the exported video against that audio and script before publishing, and record the Phonon package version, model and voice revisions, and voice for each clip in the editorial notes. For Hebrew clips, record the workspace, model, voice and Astria prompt ID.

# Article pricing

- Do not publish prices, rate tables, per-operation credit charges, plan allowances, promotional credit amounts, or benchmark billing amounts in articles, metadata, FAQs, or article components. Keep benchmark costs in internal records.
- Direct Astria pricing questions and pricing calls to action to https://www.astria.ai/pricing. Keep competitor URLs, including their pricing pages and marketplace listings, in `editorial-notes/competitor-link-sources.json`. Cite competitors by name in public article copy. Never link to a competitor's people either: no X, LinkedIn, Instagram or YouTube profiles or posts by founders, employees, paid partners or ambassadors of companies in our domain, such as Ferdinand Terme (Pletor). Read the account bio before linking any creator post, drop the quote if it fails, and add the account to `competitorAccounts` in that file. Give section headings a concrete subject, such as the product detail being corrected or the workflow being compared.
- Keep budgeting guidance qualitative or formula-based, using current pricing-page rates as inputs rather than fixed monetary examples.
- These rules cover Astria's own prices. A market survey of what third-party studios or agencies charge for creative work may cite typical ranges, without naming the studio or its clients; allowlist it in `marketPriceSurveys` in `tests/article-policy.test.cjs`.

# Article sample direction

- Every image and video sample must look like a fashion campaign or an ecommerce product page (PDP). This includes model tests and comparisons.
- Give campaign samples a posh, Vogue-level fashion direction in the casting, styling, location, light and poses. A model walking through a plaza is an acceptable setting, but it needs that level of fashion direction to be publishable.
- Do not show a model or designer explaining the garment, its dyeing or how it was made. That is not a common fashion campaign format.
- A polished creator video, filmed as if by the model on a phone, is allowed when the casting, styling, room and light meet the same Vogue-level standard. Keep the lines to styling talk, never a customer claim, and label it "AI-generated creator video for a fictional label. Not a customer review."
- Supply a reference for every model and for every garment or accessory prominent enough to notice: dresses, coats, handbags, shoes, gloves, glasses, earrings, bracelets, necklaces. This is fashion, so a prompt description alone is not enough. If a piece is named in the script, seen close up or on screen for most of a clip, it counts as prominent. Create the product reference first when none exists, use the same references for every model in a comparison, and check each piece against its reference in every shot.
- Never use the orange crane-embroidered jacket (reference `5851059` and its copies, such as `6093878`), or a similar orange jacket or vest, in a new sample. Choose garments with more style, at the level of a Vogue editorial.
- Select only Caucasian models for new samples, from the Astria Models workspace.

# Article image generation

- Use Astria workspace `896` (`Articles`) for every new article image, prompt example, and image-model comparison. Do not scatter article generations across customer or test workspaces.
- Article visuals must be reference-driven. Every generated image published in an article must use at least one supplied image reference; do not create or publish text-to-image-only examples.
- For model comparisons, keep the reference images, semantic prompt, aspect ratio, and output count fixed across compatible models. Record any incompatible input path instead of replacing it with a text-only prompt.
- Select references for both fidelity value and visual appeal. Prefer clean, rights-cleared originals with at least 1600 px on the long edge and enough subject detail for the crop; never upscale a weak source to pass the gate.
- Generate article outputs at 2K or higher when the model supports it. Prefer 4K for hero images and full-width model comparisons.
- Review every selected source and output visually before publication. A publishable example must pass both gates: it looks good at article size, and the referenced identity/product/color/pattern/geometry remains faithful.
- Keep failed, weak, low-resolution, and text-only runs in internal audit records only when they explain a limitation. Do not feature them as public examples or covers.
- Record the workspace, reference provenance, prompt IDs, model, resolution, and selection rationale in the benchmark or editorial notes for reproducibility.
