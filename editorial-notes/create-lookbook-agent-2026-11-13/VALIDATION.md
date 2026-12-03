# Publication validation

- Published one article on 2026-11-13, with three narrated videos (52 s, 41 s, 75 s), captions and key screenshots.
- Dedicated localhost workspace used at the user’s explicit request; both public Bobo Choses model photos explicitly approved by the user.
- Actual workflow completed: initial lookbook, manual red-shirt run, native local-folder read, three-look preview, nine generated images with model rotation, feedback and a selected closer revision.
- Visual review: every source and selected output inspected; intermediate weak revisions excluded from public assets.
- Audio: all narration checked against the script. Video: scene transitions inspected locally; Apple Vision OCR sampled 168 frames at one frame per second, without identifiers, pricing figures or prohibited terminology. A final tighter crop of the first control was visually checked separately.
- External video-review upload was rejected by automatic approval review; no upload occurred. Review was completed locally.
- TypeScript and production build pass. Search-access audit passes. Repository tests: 47 pass; the existing missing ledger row for the already-published ai-fashion-ecommerce-tools-2027 article remains the sole failure.
- Desktop/mobile playback, all images, captions and browser errors checked. Final public playback report is in public-page-check.json.
- R2 release: create-lookbook-agent-20261113. The existing production entry pages and other article routes were preserved; only the new article route, its media, build assets and sitemap entry were added.
- ArticleCTA gains an opt-in Agent walkthrough variant. Existing article CTA behavior is preserved.

## iPhone playback compatibility update

- Republished as create-lookbook-agent-ios-20261113 with fresh video URLs to avoid cached originals.
- Re-encoded all three complete chapters to H.264 Constrained Baseline level 3.1, 1152×720, constant 30 fps, limited-range yuv420p and AAC-LC stereo. Preserved narration, captions and chapter timing; faststart enabled.
- Apple AVFoundation decoded every replacement frame without errors. Duration checks prevent dropped footage during encoding.
- Live WebKit iPhone browser emulation passed playback with sound and seeking near the start, middle and end of all three chapters. Evidence: ios-webkit-public-check.json. Chromium local playback and captions also passed: ios-local-page-check.json.
- The original videos also passed native decoding and WebKit emulation. The reported physical-iPhone failure was not reproduced; this is a compatibility mitigation, not a confirmed device-specific root-cause diagnosis. No physical iPhone was available for verification.
- Production build passed; public delivery verified as video/mp4 with HTTP 206 byte ranges.

## Physical iPhone verification — 2026-11-14

- Connected Safari Web Inspector reproduced the failure on the user's iPhone. Existing players had readyState 0 and networkState 3; assigning src directly exposed MediaError code 4.
- Byte-range requests returned 206 with correct content type, lengths and ranges. A fully downloaded MP4 blob still failed in the existing player. Container-only remux, video-only, corrected color headers and a minimal MP4 did not resolve those players.
- Controlled DOM tests isolated the external track element: the unchanged chapter loaded in a fresh player, failed after adding an external caption track, then loaded and played after removing it and adding native TextTrack/VTTCue captions after metadata. A minimal external subtitle and correctly typed VTT blob also failed. Thus neither faststart nor caption HTTP MIME type alone explains the failure.
- Added WalkthroughVideo only to this article. It loads the same MP4s directly and initializes native caption cues after metadata. All 12/11/18 cues are generated from the existing WebVTT chapters, preserving wording and timing.
- Production release: lookbook-ios-native-captions-20261114. After a fresh reload of the published article on the physical iPhone, all three players loaded metadata, played unmuted, sought near the end and resumed with no media errors. All three native caption tracks were set to showing and contained 12/11/18 cues. Players were reset to the beginning afterward.
- Physical-device measurements (seconds): chapter 1 start 0.3613, seek 50.5466 / duration 52.3133; chapter 2 start 0.4441, seek 39.2217 / duration 41.0223; chapter 3 start 0.4262, seek 73.5958 / duration 75.3943. User agent reported iPhone OS 18_7, Safari Version/27.2.
- Typecheck and production build passed. Local and published Chromium playback/captions/content checks passed; see ios-native-captions-local-check.json and ios-native-captions-public-check.json.
- Diagnostic test assets are unlinked; the article continues using its existing compatible MP4s. No production video encoding or worker changes were required for the verified fix.
