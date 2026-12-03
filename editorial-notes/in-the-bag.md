# In The Bag tutorial media

Captured November 18, 2026. Generation workspace `896` (Articles). The walkthrough uses Astria’s actual skill page and reference picker with isolated demo data. The recording shows the transition into chat after Continue. The generation requests were submitted separately in Articles so the recording could show the reviewed result without the render wait.

## References

| Asset | Articles reference | Provenance |
| --- | --- | --- |
| Green stone necklace | `5851884` | Benchmark-owned product source from the Nano Banana 2.1 article, 2048 × 2048 |
| Gold shoulder bag | `5639043` | Approved Maison Urban product source from the GPT Image 2.5 article, 1440 × 2159 |
| Butter yellow dress | `5639041` | Approved Maison Urban two-view reference from the GPT Image 2.5 article, 1440 × 2160 front |
| Embroidered orange jacket | `5851059` | Benchmark-owned product source from the Nano Banana 2.1 article, 2048 × 2048 |
| LUMEN wordmark | `6037724` | Standalone 2048 × 1024 demonstration artwork created for this guide |

Product source details are in the [Nano Banana 2.1 benchmark](../benchmark/nano-banana-2-1-2026-10/README.md) and the [model reference repair notes](model-reference-article-repair-2026-09-11.md).

## Selected assets

- Shopping bag prompt `47743664`, Nano Banana 2, 4K request, 3072 × 5504 output. The supplied logo is legible, with matching letters and dark color, and the bag has a clear opening. Registered as reference `6037725`.
- Film prompt `47743678`, Seedance 2.5, 4K, 2160 × 3840, 12 seconds. The necklace, shoulder bag, dress and jacket each appear before entering the bag. The folded dress is visible mainly from the waist up and the jacket enters partly outside the frame. The necklace’s green stones and gold chain, the shoulder bag’s gold rings, the dress’s color and waist, and the jacket’s crane embroidery remain recognizable. The bag holds its position and the final frame shows the readable LUMEN mark. The walkthrough includes a browser-compatible H.264 presentation of this film.
- Narration prompt `47744374`, Gemini 3.8 Flash TTS through Astria in workspace `896`, using the default Kore voice. The edit places the spoken steps against the screen recording and mixes in the example film’s original sound. The final caption timing follows the spoken phrases.

## Publication

Published November 18, 2026 in release `in-the-bag-kore-narration-20261118-v2`. The article opens with the 55-second narrated walkthrough before the introduction and screenshots. The release adds the guide to the Articles and Guides listings, archive, search, feeds, and sitemap. [Public article](https://www.astria.ai/articles/make-in-the-bag-video-astria/).

The scoped build, typecheck, 53 tests, and search audit passed. Public article and media bytes matched the release, and the video returned HTTP 206 for a range request. Desktop and mobile browsers played the video and loaded all 11 caption cues after retries for intermittent fallback-origin responses.

## Agent home and sidebar link revision

Release `in-the-bag-agent-home-link-20261118` adds two screenshots and a 63-second walkthrough with 14 caption cues. The opening shows the main Agent screen, the workspace switcher, the Skills search and the click that opens In The Bag. The new opening uses Astria’s default Kore voice from prompt `47746261` in Articles workspace `896`. The sidebar’s **Open In The Bag** button goes directly to the skill with campaign and placement tags.
