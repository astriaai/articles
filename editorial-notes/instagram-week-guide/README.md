# Weekly Instagram beginner guide — 15 November 2026

**Latest revision:** [Beginner video guide](./video-guide-revision.md) covers connection, one Reel, and seven daily Reels, with English and Hebrew Gemini narration in the walkthrough. Older revisions below are retained as history.

**Previous revision:** [Wider screen and Gemini narration](./wider-screen-and-gemini.md) records the layout fix, replacement screenshot, Astria Gemini 3.8 TTS narration and rebuilt video. [Agent planning revision](./agent-planning-revision.md) records the earlier planning screenshots. The PDF/ZIP and original recording notes below describe the first edition.

Deliverables: `blog/schedule-instagram-week-astria.md`, screenshot assets under `static/img/instagram-week-guide`, narrated MP4 and VTT under `static/video/instagram-week-guide`, and standalone HTML under `static/downloads/instagram-week-guide`.

## Review scope and findings

Reviewed the current working-tree implementation, including uncommitted changes owned by another task. No connector or scheduling product code was changed.

- UI: `app/javascript/shared/InstagramPostDialog.tsx`, `instagramConnection.ts`, `chat/ConnectorPicker.tsx`, `prompts/components/TemplateSelectionToolbar.tsx`, `shared/DownloadPanel.tsx`.
- Backend: `app/controllers/instagram/{connections,posts}_controller.rb`, `app/models/instagram_post.rb`, `app/services/instagram/{provider,media}.rb`, scheduling job specs.
- Seven selected images can be scheduled as Separate posts with a one-day interval. The default multi-image type is Carousel. The selectedImages Map preserves click order.
- A series uses one shared caption. Individual captions require individual scheduling.
- Date inputs/display use browser-local time; series intervals are fixed elapsed minutes (one day is 1,440 minutes), so daylight saving changes can move the displayed wall-clock hour.
- Only the workspace owner can connect; workspace members may schedule/list/cancel.
- Current management UI supports cancel and cancel series, not editing. List order is descending publish_at, capped at 100 entries.
- No calendar view or general per-post caption editor is claimed.
- Feed image ratio validation is 4:5 through 1.91:1. The guide recommends 4:5 or square. Watermarked workspaces are refused by the media service.
- Scheduled does not prove successful publication. Needs checking requires inspecting Instagram before retrying to avoid duplicates.
- Local `doc/instagram_connector_plan.md` reports that Advanced Access/App Review gates public OAuth access. This is repository evidence, not a fresh inspection of the Meta app console. The article is unlisted and has not been deployed. Confirm release availability before making the guide public.

## External source verification

Read Meta's current primary documentation on 15 November 2026:
https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login
It states that this login supports Business/Creator accounts and does not require a Facebook Page. Reader-facing account help:
https://help.instagram.com/502981923235522

## Recording disclosure

Screenshots show the actual locally running Astria interface. Existing local workshop media was prepared into 4:5 example images in a dedicated local workspace (`instagram-week-guide-demo`, ID 107), with padding rather than clothing crops. Source examples are not newly generated seven-outfit campaign deliverables: the separate planning table is an imaginary seven-look brief. Existing published workshop screenshot `generate-multiple-styled-looks-astria/02-two-rows.webp` illustrates image creation.

The browser intercepts `/integrations/providers`, `/instagram/connections` and `/instagram/posts` for recording. The account handle is fictional `@your_brand_demo`. Schedule creation and the seven confirmation rows are simulated. A permanent demo badge, video narration, and article disclosure explain this. No Instagram OAuth permission grant or live publication was performed. The Instagram-owned sign-in step is an explanation card, not a fabricated screenshot of Instagram.

The walkthroughs include captions and transcripts. The recorded examples use simulated account connection and posting confirmations.

## Validation

- RSpec connections/requests/model/jobs: 36 examples, 0 failures.
- Article policy and reference-first visual checks pass.
- Shared content-ledger test currently fails for the pre-existing, unrelated `ai-fashion-ecommerce-tools-2027` article missing a ledger entry. This guide is an own-product workflow and is not a claim-bearing comparison.

Re-render the standalone HTML with `node editorial-notes/instagram-week-guide/render-preview.mjs`. The recording sources retained alongside this note exclude authentication state and credentials.

## UI issue found during visual review

The seven-item `Post to Instagram` dialog overflows its white card horizontally at a 1440×1000 desktop viewport: the thumbnail strip establishes a wider minimum content width than the dialog body, and the type selector, caption field, date, interval control and submit button extend to its right. Reproduced in actual browser screenshots `04-schedule.png`, with no application CSS injected. Controls remain usable, but the dialog should contain its content before promoting the guide publicly. Suggested investigation: the grid item's minimum width / `min-w-0` and the selected-media scroller. No fix was made because the relevant component already has another task's uncommitted changes.

Browser specs: `spec/system/instagram_post_spec.rb` — 4 examples, 0 failures. Combined relevant RSpec verification: 40 examples, 0 failures.

## Final artifact checks

- Production article build (`yarn build`): passed, including link checks.
- Article policy / reference-first checks: 5 tests passed.
- Standalone HTML: all six article screenshots load; no horizontal overflow at a 390 px viewport.
- Video: 171.3 seconds (2:51), 1440×1000 H.264, AAC narration, embedded English subtitle stream, accompanying VTT and transcript. Audio mean -16.5 dB, peak -1.1 dB. Representative exported frames inspected.
- PDF: 9 A4 pages, all pages rendered and visually inspected; screenshot crops keep the relevant controls visible.
- Portable ZIP includes HTML, screenshots, PDF, video, captions, transcript and a START-HERE note.
- No deployment, push, live OAuth authorization, or real Instagram schedule/publication was performed.
