# Beginner video guide revision — 17 November 2026

Scope: replace the planning/photo-oriented draft at `blog/schedule-instagram-week-astria.md` with three short tasks: connect Instagram, post one existing video as a Reel, and schedule seven existing videos Monday–Sunday. Keep the existing slug, publication date (15 November), and unlisted status. No deployment or commit requested. The older media and notes remain available; the article uses only the new capture set and new walkthrough.

## Verification and capture

Read the current SDBooth implementation and commit history: `faacaab54`, `e23fd1816`, `e1048ab5d`, `efa639262`, `d43672c9a`, `a7d07067c`. Primary files: `InstagramPostDialog.tsx`, `instagramConnection.ts`, `mediaTiles.ts`, and the selection toolbar. Exact controls were probed in the running local UI. A headed rehearsal completed all three flows before the final recording.

The browser renders the actual application at `http://localhost:3000/?mode=generate&ws=107`, the existing locally owned tutorial workspace. `video-demo.cjs` supplies seven browser-only video fixtures in its initial media response. It supplies a fictional connection `@your_brand_demo`, intercepts all Instagram requests, aborts all other non-read requests, and closes WebSocket connections. Neither application feature code nor database rows are changed. Connect opens a clearly labelled explanation page, never a replica of Instagram sign-in. No real OAuth authorization, posting job, scheduled post or public Reel was created. The video carries a demo badge, the article discloses the simulations, and narration describes the limitation.

The recorded Post now payload is REELS with one item. The weekly payload is POSTS with seven items, one caption and 1,440-minute spacing. The example starts 23 November 2026 at 10:00 Asia/Jerusalem and ends 29 November at 10:00. The authentic UI displays seven Scheduled Reel rows. The single-video list remains Publishing; the narration explains Published without fabricating a successful Instagram delivery.

Screenshots are direct browser captures, cropped around the relevant controls and encoded as WebP. Page-loading gaps are cut from the video. Account avatars are hidden and the narrow navigation rail is cropped out of the final video for privacy; the rest of the interface retains its labels and styling. Promotional banners are dismissed using their controls. No screenshot UI text is redrawn. Source screenshots at full viewport size remain in `/tmp/instagram-video-guide` for the current session.

## Existing video provenance

No new image or video generation was requested. All seven sample clips already exist in the articles repository. They are used as UI demonstration media, not presented as a new fashion campaign or model-quality comparison. Their small dialog covers were visually reviewed for a clear subject and readable garment silhouette.

Original record: `benchmark/video-models-2026-09/live-workspace-runs.json`. Original workspace 602 (`live`), still prompt 46434600; supplied identity/product/background references 3908227, 5198108, 5176212, 5191564. The original record retains model, prompt IDs, resolution and input provenance. The clips are approximately 1280 × 720 (some have nearby model-specific dimensions); they are not upscaled. The seven existing files and prompt IDs are referenced directly by the preparation script. Covers use a real frame at 3 seconds, except the sixth clip at 1 second, cropped to the right-hand 704 × 704 square so the whole person remains visible in its cover. No generated hero or full-width quality example is added. New article generations, if needed later, must use workspace 896 (Articles).

## Reproduction

1. Have the local SDBooth development server running and a private local authenticated Playwright state available at `sdbooth/tmp/instagram-guide/auth.json`. Never commit or copy that state into public artifacts.
2. Run `node editorial-notes/instagram-week-guide/prepare-video.cjs` to extract covers and prepare the scene timing for capture.
3. Run `node editorial-notes/instagram-week-guide/record-video.cjs --dry` for the headed rehearsal; omit `--dry` for the actual recording.
4. Run `python3 editorial-notes/instagram-week-guide/compose-video.py` to extract the visual scenes and `node editorial-notes/instagram-week-guide/finish-video-images.cjs` to prepare the screenshots.
5. Run `node editorial-notes/instagram-week-guide/render-preview.mjs` to refresh the standalone preview.

The current walkthrough uses this recording of the shorter three-task guide. It includes native timed captions through WalkthroughVideo plus VTT and plain-text downloads.

## Validation

- Final MP4: 113.84 seconds, 1392 × 1000, H.264 video / AAC narration, approximately 13.9 MB; full FFmpeg decode completed without errors.
- Visually checked every selected screenshot and a contact sheet covering all 14 video scenes. The corrected sixth cover shows the whole subject. Screenshots and media checks are saved beside this note.
- Built route returns HTTP 200. All five article screenshots load and decode; native player reports 42 caption cues with no media error. No browser page errors. Reviewed 1440 px desktop and 390 px mobile layouts; no horizontal overflow.
- `yarn build`: passed (including broken-link validation). `yarn typecheck`: passed. `git diff --check`: passed.
- Relevant article policy, evidence, schema and reference-first visual checks: 15/15 passed.
- Full `yarn test`: 52/53 passed. The pre-existing `ai-fashion-ecommerce-tools-2027` article lacks a CONTENT-LEDGER row; the failing test names only that unrelated slug. No ledger change is required for this guide about Astria's own workflow.
- Browser-only submission inspection verified a single immediate REELS payload and a seven-item POSTS payload with 1,440-minute intervals, shared caption, and Monday–Sunday dates. No live submissions occurred.
- Preview: `http://127.0.0.1:3014/articles/schedule-instagram-week-astria/`. Standalone HTML refreshed at `static/downloads/instagram-week-guide/guide.html`. Older PDF/ZIP exports are not linked from the revised article and are retained as historical assets.
- Remaining capture limitation: real Instagram sign-in was not recorded. Its authentic entry point is shown; the sign-in/permission steps are explained on a clearly labelled card and in the guide. Connection and posting confirmations are disclosed simulations.
- No commit, push, deployment or application feature-code change.

## Publication — 18 November 2026

Removed `unlisted: true`, kept the original 15 November article date and added the connector-access prerequisite. Activated R2 release `instagram-reels-guide-20261118` over `reusable-skill-card-cover-20261115`. The release adds one article route and one sitemap URL. It refreshes the article and Guides listings, archive, feeds and search, and includes the selected screenshots and walkthrough. The manifest retains the existing article pages and past assets.

The scoped production build, TypeScript, 53 repository tests and search audit passed. Public responses for the article, homepage, Guides, sitemap, feeds, transcript and captions matched the packaged files. The walkthrough returned HTTP 206 for a video byte-range request. Chrome checks at 1440 px and 390 px verified all five screenshots, 42 caption cues, video playback and layout.

Public article: https://www.astria.ai/articles/schedule-instagram-week-astria/

## Hebrew translation and Gemini narration — 18 November 2026

The Hebrew article uses the same screenshots, with Hebrew alt text and English interface labels so readers can find the controls. The language switcher, reciprocal sitemap entries and Israel routing use the existing article-localization setup.

Astria workspace 896 generated one continuous take per language using Gemini 3.8 Flash TTS and Sulafat. English prompt 47743611 and Hebrew prompt 47743612 are recorded with delivery direction, source URLs, raw hashes and scene timings in `gemini-reels-timing.json`. The spoken text is in `gemini-reels-script.json`. The two edits reuse the same 14 screen-recorded scenes. Scene holds were extended where the narration called for it. No new visuals were generated.

To reproduce the videos with the recorded scene clips, save the raw audio using the manifest as `raw-en.mp3` and `raw-he.mp3` and run `python3 editorial-notes/instagram-week-guide/compose-reel-dubs.py SCENE_DIR AUDIO_DIR OUTPUT_DIR`. The compositor checks the input hashes and writes each MP4, caption JSON, VTT and transcript.

Both exports passed full FFmpeg decoding and measured −16.5 LUFS. English runs 115 seconds with 41 caption cues and SHA-256 `955cbe7e2962aaf7340f4e367ad258a3a9ca815f1630c95f41d20d487e9c389d`. Hebrew runs 135 seconds with 36 cues and SHA-256 `3591f2310b41d03cf879f012bebb606dfde2d4721cdff6c93a8a04fb66876305`. The Chrome preview verified the language switcher, screenshots, captions, playback and Hebrew layout at desktop and mobile widths.

R2 release `instagram-reels-he-gemini-20261118` adds the translated route and both narration files. Release `instagram-reels-he-gemini-listings-20261118` updates listing bundles so navigation from the article cards opens the revised guide. Cloudflare Worker version `2fedee5e-5f81-443b-a13e-ee32013e2297` enables locale selection for this article.

Live verification matched the packaged HTML, feeds, sitemap, media, captions and transcripts. Both language overrides and video byte ranges passed. Chrome verified entry from the Articles homepage and Guides, desktop and mobile playback, and switching in both directions.

Hebrew article: https://www.astria.ai/articles/he/schedule-instagram-week-astria/
