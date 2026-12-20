# Nano Banana 3.0 launch review

Astria's model label is **Nano Banana 3**. The integration maps tune `6068121` to Google's `gemini-nano-banana-3` and exposes **8K** and **SVG layers** in the composer. Google’s release notes confirm 8K output, PNG alpha transparency and layered SVG. The article describes the 8K output without making a claim about the internal generation or upsampling pipeline. [Google’s Gemini API release notes](https://aistudio.google.com/docs/changelog#12-08-2026)

The parent chat’s Skills workspace run `47968650` measured **8,192 × 8,192** on the downloaded JPEG, or **67,108,864 pixels**. Use **67.1 MP** when citing this file. The prompt used text alone. It serves as internal dimension evidence and supplies no public visual for the article.

### Selected reference-driven VELUNE image

- **Source.** Original fictional handbag from **Lynx — Detail Lab** (workspace `1092`), source prompt `47336168`, saved reference `5929780` (1,792 × 2,400). The article reuses the existing reference preview at `static/img/lynx/47336168-reference.webp`. [Source manifest](./lynx/source-manifest.json)
- **Generation.** Prompt `47968760` in **Articles** (workspace `896`), Nano Banana 3 tune `6068121`, model `gemini-nano-banana-3`, one square 8K image, with Lynx, face inpainting and film grain disabled. The prompt record contains the saved handbag reference. The original JPEG measured **8,192 × 8,192** (67.1 MP), SHA-256 `9e260fc55f434712d4472f63896a18209bfd5272e5aee5bba7358a6edc594a04`. [Original JPEG](https://mp.astria.ai/9gz2p9g92pqn915s6w9ymjd9u2hj)
- **Selection.** Reviewed the whole composition at article size and the original-size crop against the supplied source. The lighting separates the oxblood bag from the plaster, with clear space to its right. The silhouette, rolled handles, right gusset, six brass letters and upward-facing crescent with a dot above it remain recognizable. Pebbling and some small reflections are interpreted. The article uses a 4,096 × 4,096 WebP for display and a 1,120 × 700 lossless WebP crop taken from `+2350+3090` in the original. No retouching or crop enlargement.

```text
Create a square luxury accessories campaign photograph of the exact <faceid:5929780:1> handbag. Set it upright on a low rectangular pale travertine plinth, slightly left of center, against a warm putty plaster studio wall. Show the entire bag with both handles, the front nearly straight on and just enough of its right gusset to show depth. Leave generous quiet space to the right for a layout. Large soft window light from upper left and a gentle architectural shadow on the wall, with clean warm-neutral light on the bag. Preserve the source's structured trapezoid, deep oxblood pebbled leather, two rolled leather handles, small brushed brass handle fittings, dark edge paint and visible stitching. Keep the individual brass letters VELUNE small and centered on the front exactly as in the reference, with its small upward-opening crescent and single dot directly above it. Keep the same hardware geometry and wordmark spacing. One bag. No other objects, overlays, new lettering or additional branding.
```

### Selected reference-driven Field Timer watch image

- **Source.** Locally authored fictional Field Timer watch illustration at `static/img/gpt-image-2-6/watch-source.webp` (1,800 × 2,400). The downloaded public copy matched the repository source byte for byte. The retry used this artwork as saved watch reference `6076029` in **Articles** (workspace `896`).
- **Generation.** Prompt `47969034` in workspace `896`, Nano Banana 3 tune `6068121`, model `gemini-nano-banana-3`, with one square 8K image and Lynx, face inpainting, and film grain disabled. The article reproduces the prompt with its saved-reference token represented by “watch.” The JPEG measured **8,192 × 8,192**, SHA-256 `436d2215666160cf21efb194a895bb9f3cdb70d317c1e0516c4c909281378f7b`. [Original JPEG](https://mp.astria.ai/ki5vqp0buu3pv8gzou5z07bse6ry)
- **Selection.** The case silhouette, right-side crown, cream dial, stitched dark teal strap, hand directions, twelve numerals and four dial labels are consistent with the source. The lighting, brushed finish and case depth are rendered interpretations. The article uses a 4,096 × 4,096 WebP display image and a 3,000 × 3,000 WebP crop from `+2660+2605` in the original. The crop uses the source pixel dimensions without retouching.
- **Earlier attempts.** Prompt `47968717` used the artwork as a direct image input and received HTTP 404 for the retired Paper Volcano model ID. The additional layered SVG run (`47968752`) returned HTTP 400. Neither attempt returned an image.

### Matched Lynx scene reruns

On December 8, 2026, reran ten published Lynx scene prompts in **Articles** (workspace `896`) using Nano Banana 3, tune `6068121` and provider model `gemini-nano-banana-3`. Each requested one image at 8K with the original scene wording, aspect ratio, saved reference IDs, grain setting and face-inpainting setting. The only source flag removed was `--lynx`. The Tudor run retained its original strong face-inpainting preset. The Bound scene used the existing Astria references directly. No replacement reference images were uploaded. The six selected comparisons use crops at original pixel dimensions encoded as WebP, with no retouching or enlargement.

| Scene | Original workspace / prompt | Nano Banana 3 prompt | Saved reference IDs | Downloaded pixels | Review |
| --- | --- | --- | --- | --- | --- |
| ORMA | 1092 / `47336203` | `47968934` | `5929781`, `3994556` | 7,008 × 9,344 | Selected. ORMA lettering, four-petal mark, cobalt trim and crescent outline carry through. Canvas folds differ. |
| Botanical Atlas | 1092 / `47345816` | `47968945` | `5929777`, `3979439` | 7,008 × 9,344 | Selected. The heron, flowers and FIELD NOTES / 021 caption are visible. Fine linework and spacing vary. |
| VELUNE in the room | 1092 / `47379374` | `47968937` | `5929780`, `4241166`, `3994556` | 9,344 × 7,008 | Selected. The small wordmark is readable in the crop. Pose, bag angle and grain differ. |
| ASTRIA Atelier | 1092 / `47379707` | `47968952` | `5929778`, `4241166`, `3979439` | 9,344 × 7,008 | Selected. The cream star and both lines of the shirt mark remain visible. |
| FIELD CLUB | 1092 / `47340410` | `47968960` | `5929779`, `3979439` | 7,008 × 9,344 | Selected. The heron, three stars and FIELD CLUB ribbon remain recognizable. Stitch texture is interpreted. |
| Tudor wristshot | 896 / `47505171` | `47968936` | `6000014` | 9,344 × 7,008 | Selected. Maker and dial wording are legible. The 8K frame has a single TUDOR / GENEVE mark, in the reference position. |
| Tidal Index couch | 896 / `47894075` | `47968974` | `6062587`, `6062585`, `6062583`, `6062581`, `6062580`, `6062579`, `5249731`, `5226458`, `5226364` | 9,344 × 7,008 | Excluded at the user's request. |
| Tidal Index skateboard | 896 / `47894076` | `47968976` | `6062587`, `6062585`, `6062583`, `6062581`, `6062580`, `6062579`, `5249731`, `5226458`, `5226364` | 9,344 × 7,008 | Excluded at the user's request. |
| Bound street editorial | 896 / `47897823` | `47969081` | `6063282`, `6063281`, `6063280`, `6063279`, `6063278`, `6063277`, `5249737`, `5249731`, `5226364` | 9,344 × 7,008 | The red Bound cuff reads correctly. The original waistband tab is absent and a red mark appears at the shorts hem. Kept internal for that placement mismatch. |
| Ball-field editorial | 896 / `47897825` | `47968975` | `6063280`, `6063279`, `6063278`, `6063277`, `5249731`, `5226364` | 7,268 × 9,088 | NAVY and CLASSIC are readable. The side ribbons and the lower line on the Kodak knit are distorted. Kept internal for those text mismatches. |

### Full-scene previews

The six selected comparisons now appear directly in the article, with the original product reference, full Nano Banana 3 composition and its detail crop per example. The older outputs and historical workflow remain in the source records. The full web previews preserve the entire frame and were resized to 4,096 pixels on the long edge from the same reviewed 8K JPEGs, then encoded as WebP. The article embeds the web previews and detail crops inline. Original 8K file references remain in these editorial records. The previously excluded scenes remain outside the article.
