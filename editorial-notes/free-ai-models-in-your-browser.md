# Free AI models in your browser

Published December 23, 2026. One launch of the gold disc bag runs through every section. Workspace `896` (Articles) unless marked local. Test machine: Apple M4 Max, 64 GB, Chrome.

## References

| Asset | Source |
| --- | --- |
| Gold disc bag | Reference `5639043` |
| Butter yellow dress | Reference `5639041`, in the campaign photo and film |
| Woman | Reference `5639061`, in the campaign photo |
| Campaign photo with the stray shadow | Cloud image, Seedream 5.0 Pro, file `ragg633iuupkcp161dxrt8tpy261` |
| Bag film | Existing prompt `47743678` (Seedance 2.5), first 7.55 seconds only, before the jacket enters |

## On-device results

| Use | Model | Prompts | Time |
| --- | --- | --- | --- |
| Stickers | Bonsai | `48124038`, `48124049` to `48124054`, `48124056`, `48124058`, `48124060`, `48124061`, `48124284`, `48124285` | about 25 s each |
| Bag cutout | ORMBG | `48124036` | about 4 s |
| Photo fix | FLUX.2 Klein | local `47732473` | 98 s, model already downloaded |
| Podcast lines | Phonon (Harper, Hugh) | `48124067` to `48124076` | about 2 s for a 7 s line |
| Voice-over | Phonon (Imogen) | `48124077` | about 3 s |
| Campaign soundtrack | ACE-Step | `48124078` | 9 min, with the 11.1 GB download |
| Teaser soundtrack | MiniMax-Music3 | local `47732471` | 13 min, with the 8.5 GB download |

Local prompts ran on the development site, with the same models and the download retry that is now in production.

## Not shown

- Stickers `48124055` and `48124057` misspelled NEW IN and THANK YOU. The article says so in text.
- Klein edit local `47732472` removed the bag with a loose chain. The article says so in text.
- Sticker cutouts `48124280` and `48124281` lost their white borders and the sunglasses' lenses.
- Film `48124718` was rejected by the user.
- Kandinsky ImageSR is left out at the user's request. Qwen Image is left out because of its licence.

## Exceptions and disclosures

- The user approved text-only stickers for this article. The rule against text-only examples applies elsewhere.
- The podcast and voice-over are samples of the model, not article narration.
- The X feed podcast is described, not played: it names the user and other companies.

## Social cuts

`free-ai-models-in-your-browser-social/` holds three vertical clips (1080 x 1920): stickers with the MiniMax music, the photo fix with the ACE-Step music, and the first four podcast lines with captions. All reuse the results above; nothing new was generated.

`tour-vertical.mp4` (1080 x 1920, 25 seconds) is the Instagram cut of the opening video. LinkedIn and X take the 45-second landscape tour as it is. It is cut from the same raw screen recording, with the same captions word for word, the same Bonsai images, the FLUX.2 Klein before and after, and the same ACE-Step music from 8 seconds. It opens on the palazzo image under the title. Then it shows the "On your device" list zoomed in and hovering Bonsai, the prompt being typed at 1.7x as the view pans to Free, a 2 x 2 grid of the Bonsai results, the before and after stacked, and the audio list at 1.2x. It ends on the soundtrack card, whose bars follow the music. The "1. Click the model name", "2. Pick one", ORMBG, Kandinsky and FLUX.2 Klein hover captions are dropped for length. Captions and the screen panel stay between 150 and 1550 px, clear of the Reels overlay.

## Opening video

`how-to-start.mp4`, 45 seconds, 1920 x 1080. Recorded on the development site in the demo workspace "Resort campaign" (116), holding Bonsai images `47732487` (palazzo), `47732488` (beach), `47732489` (lake), `47732491` (yacht) and `47732492` (pool), all made on a MacBook Pro through MCP. The prompt typed on screen is the one that made the palazzo image. `47732490` (ballroom) has an extra hand and is not used. Generate is never pressed during the recording, and Qwen Image is hidden because it is not live. Captions only, no voice. Music: ACE-Step.
