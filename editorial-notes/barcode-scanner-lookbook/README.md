# Barcode scanner lookbook: production notes (2026-12-21)

Article: `blog/barcode-scanner-lookbook.md`. Video: `static/video/barcode-scanner-lookbook/scan-to-campaign.mp4` (1080x1920, 30 fps, 1:57).

## Sources
- Two iPhone screen recordings by Alon, 2026-12-21, workspace 896 (Articles): 18:43 (scan, 47 s) and 18:50 (chat, 5:01). Both silent.
- Hat reference `6100977` (two scan photos). Model reference `5249740` (Liam, Astria Models).
- Prompts: `48105520` hat campaign, `48105566` Liam at dawn, `48105592` Liam at blue hour (Nano Banana 3, 3:4, 2K); `48105597` storyboard film (Seedance 2.5 draft, 560x752, labeled "Draft render" in the video). The last three finished after the recording stopped and were fetched from the workspace.

## Narration
- Phonon 31m English (Apache 2.0) through `phonon-tts` 0.10.0, run locally at Alon's request. AGENTS.md has named local Phonon as the narration route since 2026-12-21. No Astria prompt ID exists for it.
- Voice `Zoey`, default seed and temperature. Model revision `0a16041`, voices revision `48cc4f3` (same as Astria's Phonon TTS Local).
- Zoey was chosen over Easton and Harper: the only one with no transcription mismatch on the script.

## Edit
- Removed: a computer mouse scanned as a second item under the same test barcode, its removal from the chat, a first `/storyboard` run made before a model was cast, the skills-gallery scroll, typos, loading and generation waits.
- The recording taps × after the mouse. The edit shows that tap on the hat screen; the + button is highlighted, not tapped.
- Tap rings are added in the edit; iOS recordings do not show touches.
- The page around the test barcode belongs to a third-party generator and shows its prices, so it is blurred.
- `beats.py` is the edit list, `render.py` builds the video, `check-taps.py` and `check-audio.py` verify the export, `narrate-phonon.mjs` generates the audio.

## Known limits
- The patch line EST. 1144 holds in the hat image and is unreadable in both on-model images. The article shows and explains this.
- Liam's overshirt and jacket had no product reference. The article says so and advises scanning the full outfit.
