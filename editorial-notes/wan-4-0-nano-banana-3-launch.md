# WAN 4.0 and Nano Banana 3 launch review

Reviewed December 8, 2026. The Docusaurus front matter uses December 7 and December 8 to keep the two local drafts sequential and within the current date. Their ledger rows show **Draft**. Set publication dates to the approved release schedule at publication.

## WAN 4.0 (HappyWan) and WAN 4.0 Prime

Every run uses the same *A day in Marseille* prompt in Astria workspace **1161 (Skills)**. The actual brief asked for 20 seconds, nine shots and cuts timed to an attached track. The prompt records show different configured durations and no attached audio reference. Label the returned audio as generated. The two selected examples use different output settings and provide two edits of the same brief.

| Prompt ID | Astria model | Downloaded file | Visual review and decision |
| --- | --- | --- | --- |
| 47967846 | `happywan_720p` | 1280 × 720 · 15.04 s · silent | **Embed.** The short cut covers the dive, stairs, window, ferry and family. The window hold runs about 5.3–9.5 s and the terrace starts at 12.1 s. |
| 47968225 | `happywan_prime_1080p` | 1920 × 1080 · 30.04 s · AAC audio | **Embed.** The cut spends more time at the window and finishes on the daughter marking the page under a terrace lamp. The window hold runs about 9.8–14.8 s and the terrace starts at 20.8 s. |
| 47968031 | `happywan_720p` | 1280 × 720 · 30.04 s · silent | Alternate for screen time on the pencil payoff. The terrace begins at about 14.8 s and occupies the second half. |
| 47968076 | `happywan_prime_720p` | 1280 × 720 · 30.04 s · AAC audio | Alternate 30-second audio version. The window hold runs about 7.9–19.0 s. The lower garment reads longer in the stairs shot than in the source image. |
| 47967847 | `happywan_prime_720p` | 1280 × 720 · 15.04 s · silent | Short Prime alternate. The window hold is brief and the terrace begins around 10.1 s. |

All five source MP4s decoded end to end as H.264, 16:9, 24 fps. Both source AAC tracks carry signal. The complete clips remain in Skills. The public article uses only the edited excerpts described below.

The saved references are Sloane cast `3904080`, striped knit `3912127`, light shorts `3912194`, brown boots `3912146` and brown shoulder bag `3912145`. The source set was inspected against sampled output frames. The saved class for the shorts is `pants`, while the two supplied product views clearly show shorts. The source images range from 722 to 1,365 px on the long edge. These are inherited inputs for the supplied clips. Only the cast reference is marked public in Astria. Keep direct links to the underlying catalog reference files internal and confirm the selected clips for public reuse before publication.

The Astria catalog and composer implementation expose 2 to 45 seconds, 480p, 720p and 1080p, the audio toggle, image and audio references, a reference video and first/last-frame controls. The input cap in Astria's implementation is 50 images. Alibaba describes Prime as the faster option with the same capabilities. Astria's audio toggle and returned audio are verified. The capability serializer flags `native_audio: false` while the launch banner uses “native audio”, so the article uses “optional sound” and identifies clips that carry generated audio. WaveSpeed used Black Falcon as an alias in its launch coverage. Alibaba’s model documentation uses HappyWan and HappyWan Prime. [Alibaba Cloud guide](https://www.alibabacloud.com/help/en/model-studio/video-generate-edit-model/) · [Launch coverage source list](./competitor-link-sources.json)

## Nano Banana 3.0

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

### Publication

Published the Nano Banana 3 article on December 8, 2026 from source commit `d46c59fad9b0919555bbd46780140e746055b9c4` in R2 release `nano-banana-3-8k-20261208-d46c59fa`. The public article contains the six selected comparisons. The two prompt blocks, couch scene and skateboard scene are absent. The production build, TypeScript check, all 61 tests and search audit passed. The live article returned HTTP 200, its article body matched the build, and all 36 local media paths responded. The homepage links to the article and the sitemap retains all 209 previous URLs. [Live article](https://www.astria.ai/articles/nano-banana-3-8k-fashion-campaign-images/)

The subsequent December 8 release `wan-4-0-nb3-settings-20261208-f6ee64bb` published the WAN article and updated the Nano Banana article with live composer screenshots. The SVG layers capture uses 4K with Remove background unchecked. The Remove background capture shows the other switch unchecked. The screenshot walkthrough uses separate generations for the two options. [Nano Banana settings section](https://www.astria.ai/articles/nano-banana-3-8k-fashion-campaign-images/#svg-layers-and-transparent-backgrounds)

The published WAN excerpts use 0–10.4167 seconds from `47967846` and 0–17.5 seconds from `47968225`, both without audio. The clips were decoded and visually reviewed, including the final six frames of each. The original full clips, their posters and the prompt block are absent from the public article. [WAN article](https://www.astria.ai/articles/wan-4-0-happywan-fashion-video/)
