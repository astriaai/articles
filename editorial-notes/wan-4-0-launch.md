# WAN 4.0 and WAN 4.0 Prime launch review

Every run uses the same *A day in Marseille* prompt in Astria workspace **1161 (Skills)**. The actual brief asked for 20 seconds, nine shots and cuts timed to an attached track. The prompt records show different configured durations and no attached audio reference. Label the returned audio as generated. The two selected examples use different output settings and provide two edits of the same brief.

| Prompt ID | Astria model | Downloaded file | Visual review and decision |
| --- | --- | --- | --- |
| 47967846 | `happywan_720p` | 1280 × 720 · 15.04 s · silent | **Selected source.** The short cut covers the dive, stairs, window, ferry and family. The window hold runs about 5.3–9.5 s and the terrace starts at 12.1 s. |
| 47968225 | `happywan_prime_1080p` | 1920 × 1080 · 30.04 s · AAC audio | **Selected source.** The cut spends more time at the window and finishes on the daughter marking the page under a terrace lamp. The window hold runs about 9.8–14.8 s and the terrace starts at 20.8 s. |
| 47968031 | `happywan_720p` | 1280 × 720 · 30.04 s · silent | Alternate for screen time on the pencil payoff. The terrace begins at about 14.8 s and occupies the second half. |
| 47968076 | `happywan_prime_720p` | 1280 × 720 · 30.04 s · AAC audio | Alternate 30-second audio version. The window hold runs about 7.9–19.0 s. The lower garment reads longer in the stairs shot than in the source image. |
| 47967847 | `happywan_prime_720p` | 1280 × 720 · 15.04 s · silent | Short Prime alternate. The window hold is brief and the terrace begins around 10.1 s. |

All five MP4s decoded end to end as H.264, 16:9, 24 fps. Both AAC tracks carry signal. The sample clips are generated fashion scenes without article narration. No new renders or uploads were made. The complete source videos remain in Skills.

The saved references are Sloane cast `3904080`, striped knit `3912127`, light shorts `3912194`, brown boots `3912146` and brown shoulder bag `3912145`. The source set was inspected against sampled output frames. The saved class for the shorts is `pants`, while the two supplied product views clearly show shorts. The source images range from 722 to 1,365 px on the long edge. These are inherited inputs for the supplied clips. Only the cast reference is marked public in Astria. Keep direct links to the underlying catalog reference files internal and confirm the selected clips for public reuse before publication.

The Astria catalog and composer implementation expose 2 to 45 seconds, 480p, 720p and 1080p, the audio toggle, image and audio references, a reference video and first/last-frame controls. The input cap in Astria's implementation is 50 images. Alibaba describes Prime as the faster option with the same capabilities. Astria's audio toggle and returned audio are verified. The capability serializer flags `native_audio: false` while the launch banner uses “native audio”, so the article uses “optional sound” and identifies clips that carry generated audio. WaveSpeed used Black Falcon as an alias in its launch coverage. Alibaba’s model documentation uses HappyWan and HappyWan Prime. [Alibaba Cloud guide](https://www.alibabacloud.com/help/en/model-studio/video-generate-edit-model/) · [Launch coverage source list](./competitor-link-sources.json)

## Public excerpts

For publication on December 8, 2026, the article uses only two re-encoded excerpts and their own posters. The cuts end before the subsequent scenes. The original full video URLs and the prompt block are absent from the article.

| Public asset | Source prompt | Retained range | Size and format |
| --- | --- | --- | --- |
| `wan-4-0-marseille.mp4` | `47967846` | 0 to 10.4167 s | 1280 × 720, 250 frames, H.264, 24 fps, no audio |
| `wan-4-0-prime-marseille.mp4` | `47968225` | 0 to 17.5000 s | 1920 × 1080, 420 frames, H.264, 24 fps, no audio |

Inspected sampled frames throughout both exports and the final six frames of each, and decoded the complete files for errors. The adult lead is the only featured person in both cuts. Both end on the harbor. The Prime export omits the generated audio from the full clip. Posters come from the harbor-window shots inside each cut. The article carries the draft's December 7 date, distinct from the December 8 Nano Banana article.
