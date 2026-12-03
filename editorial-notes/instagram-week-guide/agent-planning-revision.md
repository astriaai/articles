# Agent planning revision — 15 November 2026

## Scope

Updated the existing `blog/schedule-instagram-week-astria.md` draft in place. No deployment, push or commit. Preserved unrelated work in this shared checkout. The article remains `unlisted: true`; publication date remains 2026-11-15.

This revision completes the requested agent-led workflow: brainstorm a set of ideas, refine into a coherent week, choose approved assets, connect Instagram, and schedule in the actual posting UI. It explicitly distinguishes planning in chat from UI scheduling. Match Cut is explained as a creative format, without promising global skill availability. The local workspace did display both Match Cut and Storyboard skill cards.

## New captures

Captured the actual local application with Chrome on `http://localhost:3000/?ws=21`, workspace `bobochoses.com`. Opened a new chat titled **Instagram content plan for brand**. Existing media was inspected through the workspace feed; none was altered. Only two text-planning messages were submitted, each explicitly prohibiting media generation, scheduling and publishing. The article's third corrective prompt is a suggested reader follow-up, not a claimed submitted response.

- `static/img/instagram-week-guide/06-agent-ideas.jpg` — 750 × 1230, actual first prompt and response proposing “Sunny Postcards,” seven days, storyboard and Match Cut. Cropped to conversation area.
- `static/img/instagram-week-guide/07-agent-refinement.jpg` — 750 × 965, actual refinement to seven photos and one optional shared caption. Cropped to conversation area.
- `static/img/instagram-week-guide/08-connectors.jpg` — 500 × 495, actual Connectors manager with Instagram Not connected and Connect. Cropped above unrelated local folder details. The Connect button was not clicked; no OAuth flow was started.

Screenshots were captured directly from rendered UI, without rewriting content or styling. The existing app theme was preserved. No image, video or audio generation tool was called. Article-generation workspace 896 was not used because there were no new generations; workspace 21 was used only for the specifically authorized UI/text demonstration.

## Reused assets and disclosures

Retained the existing `02-connected.webp`, `03-select.webp`, `04-schedule.webp` and `05-week-ready.webp` captures, plus the pre-existing 171.3-second walkthrough MP4 and transcript. Visually reviewed all four reused screenshots. Their recorded demo account and scheduled-list data are simulated, as documented in README.md and record.cjs. No recording/seed script was rerun in this revision, no new schedules were submitted, and no real account connection was changed.

The selected-media screenshot includes several views of one outfit. Its caption now explicitly describes it as a selection demonstration, not seven new garments corresponding to the imaginary plan. The article distinguishes genuine agent planning screenshots from simulated connection/confirmation examples. It also calls out the draft agent's two imperfect suggestions (Sunday lighting and Wednesday caption) instead of presenting them as approved final direction.

`static/downloads/instagram-week-guide/guide.html` was refreshed with the existing renderer. The pre-existing PDF and ZIP were not regenerated and represent the earlier edition; they are not linked or delivered as the current article. Existing video remains an illustrative seven-photo scheduling walkthrough, not a recording of the newly captured planning conversation.

## Source verification

Rechecked current local `InstagramPostDialog.tsx`, `ConnectorPicker.tsx`, `connections_controller.rb` and the connector plan. The UI confirms **Connectors → Manage connectors**. Source confirms Carousel defaults for 2–10 items, Separate posts sharing a caption, browser-local datetime input, fixed 24-hour daily intervals, Story intervals, cancel controls and status labels.

Read Meta's primary documentation on 2026-11-15: https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login — Business/Creator accounts and no linked Facebook Page requirement. The guide is an own-product workflow and does not need a comparison/content-ledger row under AGENTS.md.

## Current validation

- `yarn build`: passed, including Docusaurus link validation.
- `yarn typecheck`: passed.
- `yarn test`: 52 passed, 1 failed. The failure is the existing unrelated missing CONTENT-LEDGER entry for `ai-fashion-ecommerce-tools-2027`.
- Inspected the production build in Chrome at `/articles/schedule-instagram-week-astria/`: planning, connector, selection and confirmation sections render correctly.
- Mobile review at 390 × 844: plan table wraps inside the viewport; document width and viewport width both 390 px. Saved `article-mobile-review.jpg`; desktop evidence in `article-desktop-review.jpg`.
- Existing walkthrough video loads with readyState 4, duration 171.3 seconds and no media error.
- Browser viewport override reset after testing.

## Release limitations

The previously documented scheduling-dialog overflow remains visible in the reused scheduling screenshot. No sdbooth code was modified by this task. The local connector design document still reports Advanced Access/App Review as a public-launch gate; the Meta console/production rollout was not checked. Keep the concise access note and confirm rollout before promotion. These captures do not prove live delivery, and local delayed-job processing is not evidence of production publishing.
