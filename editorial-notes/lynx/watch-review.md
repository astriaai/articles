# Watch example — 2026-10-30

User request: add a watch like prompt 47504310 with a different photography style, in the visual category of Tudor or a similar watch campaign. Follow-up priority: the watch must have small text.

Reuse the supplied Teutonia IV watch reference 5999837, rather than inventing a new watch or replacing its maker with Tudor. New generations belong to workspace 896 (Articles). The requested style is interpreted as cool, rugged coastal campaign photography with charcoal wool and rock; no claim of affiliation with either watch brand is made.

Source: https://mp.astria.ai/q2pc1pcuecvt8rxk0gh939hiawq9, supplied through the user's selected prompt. Original PNG is 1181 × 2259, with a transparent background. Visually inspected at full frame and dial scale before generation. Existing reference metadata has no external photographer or license record. Source has readable curved maker text, stacked branding, model name and split origin lettering at six. Its saved automatic Lynx regions identify these small-text areas. The source is reused as supplied and not upscaled.

## Rejected first trial

47505062: Nano Banana 2, 4K setting, 4:3, one image, Lynx enabled. Its before image is the prompt's own debug image, not a separately generated control. The final frame improves the upper maker lettering but retains malformed bottom text, and a rectangular reflection appears on the dial. Excluded from article assets and public examples. Metadata is in watch-submission.json and watch-result.json; a review crop is in trials/watch/47505062-dial.png.

## Tighter trial

47505126: same product reference, model, workspace, resolution and aspect ratio. A tighter wrist composition makes the watch approximately 40% of the frame width; text remains small relative to the dial. The prompt specifies exact source inscriptions and uses the strong inpainting preset present in the user's original example, with Lynx enabled. Metadata is in watch-retry-submission.json. Superseded by the user's explicit correction to use an actual Tudor watch. Not included in the article.

## Final scope correction: Tudor

User clarified: use the Tudor watch, and add it to the Lynx article. Use the official Tudor Black Bay 58 M7939A1A0NU-0001 product image from its linked product page. The original 1800 × 2400 PNG was fetched by removing the delivery transformation from the page's official image URL, and visually reviewed in full and at native dial scale. No upscaling. Manufacturer image is attributed through a visible link, with its external brand lockup retained in the reference. This is an illustrative reference-driven demonstration, not an official Tudor campaign. No price or product-performance claims are published.

New saved reference 6000014 and prompts belong to Articles workspace 896. Record of source URL, model, prompt, resolution and submission is in tudor-submission.json. Important small text: TUDOR / GENEVE, lower two-line inscription, and SWISS MADE. Ledger row added to track the named third-party product and source link.

Tudor wristshot 47505171 was rejected after visual review: upper lettering and SWISS MADE improve, but an extra TUDOR / GENEVE mark appears above the lower inscription. Its full frames and crops are internal only under trials/watch. Native metadata is in tudor-result.json. This is not an approved public example.

Submitted 47505243 as a closer, dark slate product still life using the same Tudor reference, with Lynx and the default inpainting setting. The larger dial in the frame should give the small text more pixels while keeping its true scale relative to the product. No new watch design or manual retouching is introduced. Metadata is in tudor-stilllife-submission.json.

## Selected article example and validation

Selected 47505243 after full-frame and native-detail review against the official source. The finished image retains the black/gilt dial, steel five-link bracelet, snowflake hand, red bezel triangle, index arrangement and readable small inscriptions. The words were already readable in the before image. Lynx redraws shield and letter edges and reduces the doubled reflection under SWISS MADE. Darker local patches and changed reflections around the refined regions remain visible in the detail view; the caption explicitly acknowledges them. This is presented as refinement, not a dramatic spelling correction or perfect fidelity.

Public data contains exactly six products and six matched pairs. The Tudor source is identified as a manufacturer product image, not a fictional synthetic fixture. Its source link is visible. Rejected and superseded trials are absent from article HTML and static assets. No Gallery visibility changes were made.

`tudor-selection.json` records exact before/after URLs, original hashes, pixel dimensions and identical normalized crop coordinates. `build-tudor-assets.py` reproduces the five article assets from downloaded originals. Source images and full/detail web outputs were visually inspected. Full frames cap at 2400 px long edge; detail crops cap at 1200 px without upscaling.

Final checks: TypeScript passed; 48 tests passed; strict production build passed; search/schema audit passed. Verified all six examples' asset paths, exact debug/finished URL association and exclusion of rejected prompt IDs. Browser review at 1280 × 720 confirmed the source, full frame, readable matched crops and functioning Side by side / Scan line modes. Screenshot: tudor-preview.png. Local preview: http://127.0.0.1:3032/articles/lynx-product-details/#tudor-black-bay-58-tiny-watch-dial-lettering.

No commit, push or deployment performed. Initial Docusaurus development/serve processes hit the default Node heap limit; production build passed with an 8 GB heap allowance, and the built page was verified using a localhost static server. Unrelated checkout changes were preserved.
