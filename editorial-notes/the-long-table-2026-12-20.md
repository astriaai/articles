# The Long Table (December 20, 2026)

Internal record for the film that replaces the designer scene in `seedance-2-6-fashion-video` and `muse-video-2-muse-image-2-fashion`. Costs stay here, not in the articles. The earlier runs are in `seedance-2-6-muse-2-2026-12-19.md`.

## Why it replaces the designer scene

A designer explaining how a garment was dyed is not a common fashion campaign format. The atelier clips and the day-to-night relight, whose source was the same designer scene, are no longer embedded. Their findings on speech and audio are kept as short text only.

## References

| Role | Tune | Source |
| --- | --- | --- |
| Maya | 5279019 | Workspace 674 (Astria Models), 1024 x 1024 |
| Veronica | 5226464 | Workspace 674 (Astria Models), 1024 x 1024 |
| Bone-white gown, front and back | 6099013 | Generated for this film, prompt 48093318 |
| Black velvet gown, front and back | 6099014 | Generated for this film, prompt 48093319 |
| Necklace | 5851884 | Workspace 896, 2048 x 2048 |
| VELUNE handbag (fictional label) | 5929780 | Workspace 896, 1792 x 2400 |

The gowns are original product fixtures made in Nano Banana 3 at 4K, in workspace 896, and are shown only as source cards. A third gown (48093320) was not used. Both portraits are below the 1600 px source preference. How the two portraits were made has not been checked, so the articles do not call them synthetic.

## Runs

Workspace 896, 12 s, 16:9, 720p, generated audio. Time is `started_training_at` to `trained_at`.

| Take | Model | Prompt | Time | cost_mc |
| --- | --- | --- | --- | --- |
| First, shared brief | Muse Video 2 | 48093329 | 12:37 | 111408 |
| First, shared brief | Seedance 2.6 | 48093331 | 5:44 | 502000 |
| First, shared brief | HappyWan | 48093330 | 6:55 | 132000 |
| Second, refined brief | Muse Video 2 | 48093565 | 6:34 | 111408 |

The second Muse take has a different brief and is excluded from the three-model tables. It leads both articles as the campaign cut.

## Review against the references

- **Muse, first take:** best light and styling; bag far oversized in shot 1; shot 2 drops to hip height; fold wraps across Maya's back; audio drops at 3, 6 and 9 s.
- **Seedance:** shot 1 puts both women on the floor behind the chairs; the bow becomes a floor-length train; the fold wraps across half of Maya's back; VELUNE sharp at 8 s and soft at 10.5 s; Maya has no wine lipstick.
- **HappyWan:** walk follows the brief; gown back closest to the reference; short leather gloves; bow gains long tails; room nearly black; Maya has no wine lipstick.
- **Muse, second take:** three shots with cuts at 4 and 8 s instead of four; no view from behind; scale, hands and Maya's likeness fixed; hem and feet smear just after 4 s; lettering slips in some frames; more than one candle goes out; silence from 10.1 s to the end.
- **Speech:** Whisper large-v3 found no words in both Muse takes and HappyWan. On the quiet Seedance track, three Whisper models disagreed ("I'll see you next time", "Thank you", a bell), which reads as a false positive. Nobody has confirmed the tracks by ear yet.

`static/video/seedance-2-6/plaza-three-models.mp4` joins the three full plaza films with labels added and each clip's own sound.

## Shared brief

```text
A 12-second haute couture campaign film, 16:9, exactly four shots joined by hard cuts. Two adult women and nobody else. They are different people and never swap faces, hair or gowns.

The redhead: the same adult <faceid:5279019:1> woman throughout, long red-blonde hair swept to one side and pinned flat behind the ear, natural freckles, wearing the bone-white satin <faceid:6099013:1> dress with its sculpted fold across the bust and covered buttons down the back, and the <faceid:5851884:1> necklace with green stones.
The brunette: the same adult <faceid:5226464:1> woman throughout, black hair pulled back tight, pale skin, blue eyes, wearing the black velvet <faceid:6099014:1> dress with its wide ivory satin band off the shoulders and flat ivory bow at the back. No jewellery.
Both wear long black satin opera gloves, pointed black pumps and deep wine lipstick. Both are severe, composed and unhurried.

Set: a palazzo dining room lacquered in deep teal, after dinner, the guests gone. One very long, strong black lacquer banquet table, clear down its middle, with crystal coupes and tall lit candles along both edges and empty gilt chairs beside it. One oxblood <faceid:5929780:1> handbag stands upright alone at the centre of the table. A single hard, narrow key light from high camera left, deep shadows, rich blacks, fine film grain. Vogue couture editorial. No titles, captions or added lettering.

Shot 1, 0-3s: Wide, side-on, symmetrical, camera level with the tabletop. The table spans the frame with the handbag at its centre. Both women walk on top of the table towards each other, the brunette from the left end and the redhead from the right end, full length in frame. Slow push in.
Shot 2, 3-6s: Close behind the redhead's bare shoulder, tracking with her as she walks. The light slides down the covered buttons of her white gown. Beyond her the brunette walks towards us, first soft, then in sharp focus.
Shot 3, 6-9s: Low, at tabletop height beside the handbag. A white satin hem arrives from the right and a black velvet hem from the left, and both settle. One black-gloved hand reaches down from each side and closes on a handle of the bag.
Shot 4, 9-12s: Waist-up portrait, the brunette on the left and the redhead on the right, shoulder to shoulder, the one handbag held up between them with its front to camera. They are looking at each other, then turn their faces to the lens together, chins raised, unsmiling. Behind them one candle goes out. Slow push in, then still.

Sound: two sets of heels on lacquer, slightly out of step and then in step, a faint ring of crystal, one low cello note that stops as the candle goes out. No speech, no singing.
```

## Refined Muse brief

```text
A 12-second haute couture campaign film, 16:9, exactly four shots joined by hard cuts. Two adult women and nobody else. They are different people and never swap faces, hair or gowns.

The redhead: the same adult <faceid:5279019:1> woman throughout, long red-blonde hair swept to one side and pinned flat behind the ear, pale freckled skin, strong square jaw, full lips, wearing the bone-white satin <faceid:6099013:1> dress with its sculpted fold across the bust. From behind, the gown is strapless: a straight low bodice edge, bare shoulder blades and bare upper back, one row of covered buttons down the centre. She also wears the <faceid:5851884:1> necklace with green stones.
The brunette: the same adult <faceid:5226464:1> woman throughout, black hair pulled back tight, pale skin, blue eyes, wearing the black velvet <faceid:6099014:1> dress with its wide ivory satin band off the shoulders and flat ivory bow at the back. No jewellery.
Both wear long black satin opera gloves, pointed black pumps and deep wine lipstick. Both are severe, composed and unhurried.

Set: a palazzo dining room lacquered in deep teal, after dinner, the guests gone. One very long, strong black lacquer banquet table, clear down its middle, with crystal coupes and tall lit candles along both edges and empty gilt chairs beside it. One oxblood <faceid:5929780:1> handbag stands upright alone at the centre of the table. It is a normal small handbag, about 30 cm wide, no higher than a woman's knee when it stands beside her feet. A single hard, narrow key light from high camera left, deep shadows, rich blacks, fine film grain. Vogue couture editorial. No titles, captions or added lettering.

Shot 1, 0-3s: Very wide, side-on, symmetrical, camera far back and level with the tabletop. The whole length of the table spans the frame with the small handbag at its centre. The two women begin at the far opposite ends of the table, at the left and right edges of the frame, many metres apart, and walk on top of the table towards each other, the brunette from the left and the redhead from the right, full length in frame. They are still well apart when the shot ends. Very slow push in.
Shot 2, 3-6s: Close-up from behind at shoulder height, the camera staying level with the redhead's shoulders and framing her from mid-back up, tracking with her as she walks. The hard light catches her bare shoulder blades, the necklace clasp and the top buttons of her white gown. Beyond her shoulder the brunette walks towards us, first soft, then her face in sharp focus.
Shot 3, 6-9s: Low, at tabletop height beside the handbag. A white satin hem arrives from the right and a black velvet hem from the left, and both settle. One black-gloved hand reaches down from each side and closes on a handle of the bag.
Shot 4, 9-12s: Waist-up portrait, the brunette on the left and the redhead on the right, shoulder to shoulder, the one handbag held up between them with its front to camera. They are looking at each other, then turn their faces to the lens together, chins raised, unsmiling. Behind them one candle goes out. Slow push in, then still.

Sound: one continuous unbroken soundtrack running across all the cuts, two sets of heels on lacquer, slightly out of step and then in step, a faint ring of crystal, one low cello note that stops as the candle goes out. No speech, no singing.
```
