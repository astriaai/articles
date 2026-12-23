# Wider scheduling screen and Gemini narration — 15 November 2026

This revision closes the earlier dialog-overflow finding.

## Layout and capture

Fixed two class names in `/Users/burg/git/sdbooth/app/javascript/shared/InstagramPostDialog.tsx`: the dialog is up to 40rem wide, constrained to the viewport with vertical scrolling, and its grid child has `min-w-0`. This prevents the seven-thumbnail strip from pushing the fields beyond the card. The source was clean before this task's edit; no other app source was changed. This change is local, uncommitted and undeployed.

Captured `static/img/instagram-week-guide/09-wide-schedule.jpg` (880 × 758) from the actual updated React component in an isolated local harness on port 3013. The harness bundles `openInstagramPost` directly from current sdbooth source, uses its compiled Tailwind stylesheet, and provides the same seven existing workshop images. `window.fetch` rejects every request and CSP `connect-src 'none'` prevents network submission. No Schedule button was clicked. No Rails connection, OAuth credential, scheduling record or job was created.

The screenshot has a neutral background and extra space around a 640px-wide dialog. It has the article's shared caption and a Nov 23–29 example week. The original faulty screenshot remains in historical assets but is no longer used by the article or new video. Screenshot capture harness source is in `scheduling-capture/`; entry is stored as `.ts.txt` to exclude it from article typechecking. Source media comes from existing `sdbooth/tmp/instagram-guide/image-{id}.jpg`, substituting replacement-0 for 47679956 and replacement-1 for 47679955, matching the earlier demo's final images.

Validation: 640px desktop dialog content width equals client width (638px); at a 390px viewport the dialog's content/client width is 356px, with thumbnails scrolling inside their own strip. All controls remain contained. Browser viewport restored. `bundle exec rspec spec/system/instagram_post_spec.rb`: 4 examples, 0 failures.

## Narration

The user explicitly authorized Gemini 3.8 TTS through Astria MCP, superseding the earlier prohibition on generation for narration only. No new image or AI video generation was performed.

- Model: `gemini-3.8-flash-tts`, tune 6031660, discovered from live Astria catalog.
- Voice: Sulafat; warm English tutorial delivery at a moderate pace.
- Workspace: 896 (Articles), verified through get_workspace.
- Generated using `mcp__astria__generate_music`, retrieved with `get_prompt`; all 12 completed successfully.
- Prompt IDs, exact asset URLs and filenames: `gemini-narration-assets.json`.
- Exact spoken script: `gemini-narration-beats.json`.
- Full composition script: `compose-gemini.py`; timing and captions: `gemini-timeline.json`.

The edit replaces the opening cards with the actual agent conversation screenshots and uses the new wide screenshot for the scheduling dialog. Other footage reuses the existing recorded walkthrough, with timing adjusted to match the Gemini narration. The account and confirmation list are disclosed simulations.

## Current deliverables and checks

- `static/video/instagram-week-guide/weekly-instagram-walkthrough-gemini38.mp4`
- Matching `.vtt`, plus `transcript-gemini38.txt`.
- Duration: 210.523 seconds (3:30), 1440 × 1000 H.264 video, AAC narration, embedded English subtitle stream.
- Audio normalized to a -16 LUFS target, measured mean -17.1 dB and peak -1.4 dB; no clipping. Sentence captions are estimated from word proportions and snapped toward detected pauses, not a forced-alignment transcript.
- Final scheduling frame inspected, and the video loaded in the rebuilt article with readyState 4 and no media error.
- `yarn build`: passed. Standalone HTML refreshed.
- Earlier whole-repository test result remains 52/53, with the unrelated missing ledger entry documented in the previous revision.
- PDF/ZIP remain the older edition and are not delivered as current outputs.

No deploy, push, Instagram authorization or real Instagram posting was performed.
