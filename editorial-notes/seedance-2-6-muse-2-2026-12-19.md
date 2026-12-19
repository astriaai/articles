# Seedance 2.6 and Muse 2 articles (December 19, 2026)

Internal record for `seedance-2-6-fashion-video` and `muse-video-2-muse-image-2-fashion`. Costs and timings of record stay here, not in the articles.

## References (workspace 896, Articles)

All three are synthetic Astria fixtures. No customer or third-party assets.

| Role | Tune | Master | Source prompt |
| --- | --- | --- | --- |
| Cast | 5851882 | 1792 × 2304 | 46575270 (portrait already wears the jacket; face crop on) |
| Orange crane jacket | 5851059 | 2048 × 2048 | 46574787 |
| VELUNE handbag (fictional label) | 5929780 | 1792 × 2400 | 47336168, workspace 1092 |

## Runs

One output per model, first result kept. Semantic prompt, references, ratio and output count fixed within each brief. Video: 720p, generated audio. Time is `started_training_at` to `trained_at`.

| Brief | Model | Prompt | Output | Time | cost_mc |
| --- | --- | --- | --- | --- | --- |
| A plaza, 12 s, 16:9 | Seedance 2.6 | 48087730 | 1280 × 720, 24 fps | 4:15 | 502000 |
| A | Muse Video 2 | 48087731 | 1280 × 720, 24 fps | 3:06 | 111408 |
| A | HappyWan | 48087732 | 1280 × 720, 24 fps | 5:31 | 132000 |
| B atelier line, 10 s, 16:9 | Muse Video 2 | 48087733 | 1280 × 720, 24 fps | 2:54 | 92840 |
| B | Seedance 2.6 | 48087734 | 1280 × 720, 24 fps | 3:44 | 418000 |
| B | HappyWan | 48087735 | 1280 × 720, 24 fps | 4:41 | 110000 |
| C still, 4:3, 2K | Muse Image 2 (6093723) | 48087736 | 2048 × 1536 | ~79 s | 33000 |
| C | Nano Banana 3 (6068121) | 48087737 | 2336 × 1752 | ~20 s | 33000 |
| C | GPT Image 2.6 Sunburst (6012599) | 48087738 | 2304 × 1792 | ~119 s | 33000 |
| D still to film, 8 s, 4:3 | Muse Video 2 | 48087761 | 960 × 720, first frame = 48087736 | 1:54 | 74272 |
| E relight, 5 s, 16:9 | Seedance 2.6 | 48087775 | 1280 × 720, 24 fps | 3:27 | 257000 |
| E | Muse Video 2 | 48087776 | 1280 × 720, 24 fps | 5:17 | 92840 |
| E | HappyWan | 48087777 | 1280 × 720, 24 fps | 4:47 | 110000 |

Lynx and face inpainting were off for the stills, so they show each base model.

## Review against the references

- **Seedance A:** jacket buttoned in every shot; four cranes, two florals and scalloped hem match; same plaza throughout; VELUNE legible at full resolution. Misses: handles stay upright, smile barely arrives, sleeves read wider and shorter than the reference.
- **Muse A:** VELUNE sharp, front handle folds down, wind and smile land. Miss: lower front opens in shot 2, hangs open in shot 3, closed in shot 4.
- **HappyWan A:** VELUNE sharp, both handles fall to the sides, smile lands, no music in the spectrogram. Misses: jacket worn open, shot 2 opens with the head cropped, background much darker from shot 2.
- **B:** Whisper large-v3 returned the scripted line for all three. Seedance: tee drifts grey, bag small and dim. HappyWan: still fastening a button at the last frame, gaze further off-camera. Muse: push-in stronger than "very slow".
- **C:** all three spell both poster lines and keep four cranes. Nano Banana 3 hangs the bag on a forearm. GPT adds a branch drawing and has soft VELUNE.
- **D:** poster, cranes and VELUNE hold with a locked camera. Audio mean is -62.7 dB, effectively silent.
- **E:** source is seconds 1.5 to 6.5 of Seedance B (48087734), uploaded as the only video reference; the article discloses that this may favor Seedance. Muse returned a bit-identical audio stream (MD5 1e7936578a5d7af67e55749201324166). Seedance kept the words but regenerated the audio, and the lamp enters frame. HappyWan spoke a new line ("It took 11 attempts to get the orange just right. I lost count of the swatches.") and changed the closing gesture.

`day-to-night-relight.mp4` joins the source and the three results, five seconds each, with labels added and each clip's own sound. The other article videos are full-length web encodes with no cuts.

Detail crops in `static/img/muse-2/*-bag-detail.webp` are 480 × 360 at native pixels, not upscaled.

## Sources

Read first-hand on December 19, 2026:

- Seedance 2.6: https://docs.byteplus.com/en/docs/ModelArk/seedance-2-6. Same 4K, 30 s and 50-reference limits as 2.5; 480p and Draft removed.
- Muse Video 2: https://dev.meta.ai/docs/muse-video, https://research.meta.ai/blog/muse-video2-and-image2, https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/
- Muse Image 2: https://dev.meta.ai/docs/muse-image
- HappyWan: https://www.alibabacloud.com/help/en/model-studio/video-generate-edit-model/
- Arena boards dated December 16, 2026: Muse Video 2 first in text-to-video (1,595) and image-to-video (1,580). Muse Image 2 fourth in multi-image edit (1,480), seventh in text-to-image (1,368) and single-image edit (1,459). Seedance 2.6 and HappyWan not listed.
- Astria `list_models` for the limits in the specification tables.
- X posts found through Grok (https://x.com/i/grok?conversation=1f3642df-f1f8-49e5-8a82-eaa3db82a634), each opened before citing. Disclosed relationships: @jasonzada (Meta early access), @AllaAisling (paid partnership).

@thekhoma compared Muse with Seedance **2.5**, not 2.6; the article cites only the Muse and HappyWan times. ByteDance's six-dimension blind-test claim is internal and second-hand; the article says so.

## Recheck first

Arena listings for Seedance 2.6 and HappyWan, Seedance 2.6 Flash availability, any Muse resolution above 720p, and whether Muse Image 2 API output carries a watermark (not confirmed, so not stated).
