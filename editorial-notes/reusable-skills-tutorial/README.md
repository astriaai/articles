# Reusable skills tutorial — editorial notes

## Current revision: general guide grounded in three sessions

The user asked to avoid making the article too specific to UGC and to check Song and Match Cut. Reviewed both complete additional transcripts, including the Music Duo follow-ups inside Song, and the existing UGC evidence. `session-sources.json` records all three private local sources and source-file revisions; no raw transcripts were added to this repository.

The article is now organized by the general process: define the format, handle inputs and decisions, write/test a small skill, review the right behavior, revise the responsible rule, avoid overfitting to one result, and save/test new inputs. It uses brief actual examples across the sessions, with equal attention to their differences. Removed the UGC-only chronology and full inline source block. Retained real source excerpts, the two existing ZIP downloads and all four requested video players.

Additional evidence map (JSONL lines):

- Match Cut 3: initial format and test brief; 306/313: user questions automatic restyle and agent explains the frame-only review; 383: two routes compared, inherited framing problem, text-only garments dropped, one trial per route; 387/459: user asks for upfront approach question and automatic escalation is removed; 477: pushing is not production publication.
- Song 3/231: references → song → audio-reference video, no mux; 365/526: long intro, measured excerpt, unreliable lyric-rate assumption and failure of silence detection; 530/702: different person and four-look retry; 711/732: precise lip-sync wording and lyrics in shots; 741/801: reused inputs but both wording and framing changed, causal uncertainty and remaining failures.
- Song's Music Duo continuation 1105/1125: two faces plus assigned clothing intake; 1269/1278: proposed drum-led comparison; 1484/1488/1554: apparent improvement, user says “Not yet,” no new steady-beat rule, and several unverified historical comparisons are explicitly withdrawn.

No pricing figures, raw benchmark billing values, song lyrics, private database incident details or third-party article claims are published. Numeric audio similarity figures are unnecessary for the general lesson and were omitted. This revision does not claim new generation or evaluation work. Source quotations were checked verbatim against the repository files.

## Superseded revision: the UGC Try-on case study

The user requested the Claude Desktop session “UGC try-on video skill” and less marketing. The live article was revised around that session, replacing the illustrative Match Cut conversation and source example. Earlier notes below describe superseded versions.

Reviewed the open Claude Desktop Code conversation and its local JSONL transcript, session `3b8727e9-d69d-4247-b274-545735e6000b`, November 4–5, 2026. Source path and hashes are in `ugc-try-on-source.json`. The raw transcript remains outside this repository. The existing UGC gallery video is exactly draft 9, prompt 47575687. No new generation or media was created.

Evidence map (JSONL line numbers):

- 3: initial brief, four prompt IDs, one draft, Skills workspace and Match Cut as reference.
- 231, 235, 415: first failures, face-token correction and accidental extra submission.
- 419, 529, 533, 677: remove elevator, phone visible, use Sloane, overloaded actions.
- 681, 767, 771, 854, 858, 938: show putting clothes on, black/white underwear, three room options, loft choice and room-layout mismatch.
- 942, 1022, 1106: keep one half clothed, draft 7 review and first commit.
- 1110, 1163, 1212: numbered physical shots, rewrite, draft 8 review.
- 1216, 1287, 1364, 1368, 1445: music first, human moments, measured/cut track, render approval and draft 9 review.
- 1476, 1485, 1556: final review limitations, commit and removal of featured:false.

The article attributes draft observations to the session’s recorded reviews, retains unresolved failures, and distinguishes tested output from instructions. It does not repeat the assistant’s unsupported promise that adding a jacket reference would necessarily fix it, or its general claim about how every video model handles an audio reference. It explicitly says the final wording was not re-rendered, automated tests did not cover the skill, and reuse with a second product set was not demonstrated.

Published source is the exact `ugc-try-on/SKILL.md` at commit `64438cebdb933dee5ca2d0f58c77b9d98793aad4`, with no edits; the source contains no prices. Match Cut files remain as historical published artifacts, but the article no longer links them. Removed fictional dialogue, brand-series instructions, support pitch and individual skill-selection calls to action. The four requested players and posters remain.

# Reusable skills tutorial — editorial record

Prepared November 4, 2026 (Asia/Jerusalem). This is an evergreen Astria workflow guide. It contains no contest deadline, eligibility, prizes or voting rules. Email campaign 117 was not changed.

## Files and publication state

- Article: `blog/create-reusable-astria-skill.md`.
- Companion video: `editorial-notes/reusable-skills-tutorial/video-script.md`.
- Actual source snapshot: `editorial-notes/reusable-skills-tutorial/match-cut-SKILL.md`; published download: `static/downloads/reusable-skills/match-cut-skill.zip`. The invented teaching file was removed at the user’s request. See `match-cut-source.json` for the exact original source, revision, hashes and two pricing omissions.
- Published November 5, 2026 at https://www.astria.ai/articles/create-reusable-astria-skill/ after the user's explicit request to publish. The draft flag was removed and the publication date set to November 5. No Git commit was created.
- This first-party workflow guide does not need a CONTENT-LEDGER row under AGENTS.md. No competitor/model comparison or pricing figures are included.

## Verification and evidence

Verified against current live tool metadata and the local application source on November 4, 2026:

| Claim | Evidence |
| --- | --- |
| A named Match Cut workflow accepts person/garment references for continuous-action fashion video; prompt-only requests can stay text | Live Astria `get_skill(name: match-cut, workspace: 896)` description and public metadata. Public source ownership was not established; no source or implementation instructions were copied. |
| Song, Match Cut and Sofa Transition appear in the current catalog | Visually reviewed `/Users/burg/git/sdbooth/tmp/cpp-skills-contest/current-skills.jpg`; screenshot used for verification only. UGC-style try-on is presented as an idea, not a verified named catalog entry. |
| Skills are saved instructions, not an automatic generation or public publication | Live `create_skill` tool contract and `sdbooth/app/services/astria_mcp/skills.rb` |
| Name is a globally unique lowercase slug; body is Markdown without YAML frontmatter | Same tool contract and service schema |
| Personal ownership, workspace member editing and public-source edit restriction | `sdbooth/app/services/astria_mcp/skills.rb`, `app/services/agent_skills/editor.rb`, `app/models/agent_skill.rb` |
| See file is conditional on source access; it displays frontmatter and body for manageable skills | `sdbooth/app/controllers/agent_skills_controller.rb`, `app/javascript/chat/ui/SkillActions.tsx`, `app/javascript/chat/ChatFileViewer.tsx` |
| Connected assistants can use Astria | https://www.astria.ai/mcp, retrieved through web tool; article links directly to this setup page |
| Support contacts | User brief supplies Instagram @astria_ai and support@astria.ai; official MCP page also displays the email. No response-time claims. |

The initial draft used an original teaching file because the MCP response alone did not authorize publication of the built-in source. On November 5 the user explicitly instructed us to use an actual mature skill from their `skills-private` checkout. The local repository remote is `astriaai/skills-private`, and `match-cut/SKILL.md` is tracked and unmodified at its last source commit. That later instruction authorizes this specific source reproduction. The article now contains the real source, with only two relative-cost phrases removed to comply with article pricing rules; it clearly discloses those omissions. The production skill itself was not changed.

## Transcript and media status

No suitable publication-cleared authentic creation chat was supplied or found among the relevant local tutorial assets. The article labels its dialogue illustrative and uses a conditional interlude where a genuine generation/review would happen. The agent dialogue does not invent a successful saved record or a completed test.

No new media, reference records or skills were created in Astria. The initial draft had no media embeds. The November 5 examples update reuses four public catalog previews, explicitly separate from the illustrative adaptation conversation. Future generation work belongs in workspace 896 and must meet AGENTS.md provenance, resolution and reference-fidelity gates.

The companion deliverable is a script, shot list and recording plan. See its final section for concrete missing assets. A finished narrated screencast is not available.

## Review before release

Publication was requested and completed on November 5. The text stands alone without a video; do not add an empty player or announce a video that has not been finished. If a video is added, verify both genuine runs, remove private data, record asset provenance, review the final export and update the illustrative-transcript label only if replaced by an authentic cleared transcript.

Recheck the save scope, Skills menu and See file behavior if the UI changes. Validate the production route after removing `draft: true`; do not advertise the planned production slug before it actually exists. If the date changes, run `yarn clear` before rebuilding, as required by AGENTS.md.

## Initial draft validation — November 4

- `yarn test`: 48 passed, 0 failed.
- `yarn typecheck`: passed.
- `yarn build`: passed. Existing warnings concern missing truncation markers in `multi-pass-inference.md` and `real-estate.md`, and untracked files lacking Git update dates.
- `yarn audit:search --output /tmp/reusable-skills-search-audit.json`: passed; 172 production sitemap URLs, no errors. This production audit intentionally excludes the draft.
- Confirmed that `build/create-reusable-astria-skill/index.html` does not exist and the draft slug is absent from `build/sitemap.xml`.
- Confirmed the standalone example file exactly matches the article's fenced Markdown example.
- Development compilation passed, including the draft. Chrome inspection verified the rendered title, draft banner, complete conversation, both tables, skill code block, FAQ and support links. The title/intro and skill-file layout were visually inspected.
- Verified local preview: http://127.0.0.1:3014/articles/create-reusable-astria-skill/ . This is a local development URL, not a published article. Preview command: `yarn start --host 127.0.0.1 --no-open --port 3014`.
- An initial sandboxed preview attempt on port 3009 failed with a Node heap error before listening. The subsequent local-only preview on 3014 started and compiled successfully; no application changes were needed.

## Publication — November 5

- User authorization: “publish”. Publication date changed to November 5 and `yarn clear` completed before rebuilding.
- All 48 tests, typecheck, production build and search audit passed.
- Shared-checkout staging exposed unrelated unpublished articles. The releases `reusable-skills-20261105-1157` and `reusable-skills-scoped-20261105-1201` were staged only and never activated.
- Built a temporary publication snapshot at `/tmp/astria-skills-publish-5ssk91g4`, allowing only already-published blog routes from the active manifest plus this tutorial. Three unrelated pending cross-link additions were excluded by using the HEAD versions of `ai-lookbook-guide.md`, `ai-product-photography.md` and `how-to-create-a-lookbook.md` in the temporary snapshot only. The shared checkout's files were not changed.
- Excluded 57 unrelated new static files from that snapshot's release output. Verified that every local image, video/source, script and stylesheet reference resolves to the release or retained production files. Exactly one new HTML route remains: `create-reusable-astria-skill/index.html`.
- Scoped production build and search audit passed: 165 sitemap URLs, no errors.
- Active release: `reusable-skills-live-20261105-1203`. Previous release: `lookbook-agent-course-20261103`. Published with the repository R2 publisher, including checksum verification and atomic activation.
- Public article returned HTTP 200 and exactly matched the validated HTML bytes. SHA-256: `663e4f68852d6ae87ef0886e4559a19d6082f63498b4a2bb78d7884127d7e59a`.
- Confirmed live links in the article index, Guides category and sitemap with curl. The web reader and Python urllib were blocked by the site's request filtering; curl returned the actual production documents successfully.
- Video remains a script and recording plan; no empty video player, unrecorded demo or fabricated result was published.

## Four gallery examples — November 5

The user requested an opening examples section embedding the videos and thumbnails for Music Duo, Song, Match Cut and UGC Try-on. Added the four existing public skill previews immediately after the introduction, with native controls, no autoplay, `preload="none"`, original catalog poster URLs, concise format captions and skill-selection links. No generations were submitted.

Verified public catalog metadata and completed prompt records through the main Astria connector. The local connector denied workspace 896 access; it was not used for further reads. See `gallery-examples.json` for preview URLs, prompt IDs, original workspaces, saved reference IDs and source images, model and measured resolution. No confidential skill body or generation pricing was saved or published.

Music Duo and Song are 480×854 videos; Match Cut and UGC Try-on are 560×752 videos. These are the existing previews the user explicitly requested, embedded at compact card size without upscaling or a quality-benchmark claim. Their original workspaces are 6 and 1161; this reuse does not create or move any generation outside Articles workspace 896.

Visually inspected all four original thumbnails, five distributed frames per video, and the saved identity, garment and setting references. The sampled outputs preserve the recognizable people, yellow belted dress, striped shirt/shorts, blue vest, dark wide trousers and loft setting sufficiently to demonstrate the formats at card size. No claim of exact motion, perfect product reconstruction or independently verified lip sync is made. The Music Duo poster is the catalog's close-up; its video reveals the two-person performance.

All 48 tests, typecheck, scoped production build and search audit passed. Browser inspection confirmed the responsive two-column desktop layout, all four posters and accessible players. Music Duo playback reached readyState 4 with advancing time and no video error. All four MP4s were retrieved and probed successfully. The companion tutorial screencast is still only a script/recording plan; these gallery examples are not presented as that screencast.

Published as `reusable-skills-examples-20261105-1224`, atomically replacing `reusable-skills-live-20261105-1203`. Live HTML matches the checked build byte for byte and contains all four labeled players with thumbnails and controls, without autoplay. SHA-256: `d42091af449411d83b6a9c84f74d2f3a2dc9a5523ee884cc2145dece1a030c7f`.


## Actual Match Cut source — November 5 revision

Replaced the generic teaching skill with the actual `skills-private/match-cut/SKILL.md` at source commit `8b2d9e2b129269e8ca6cd5b6152876065f634d1e`. Its frontmatter, reference handling, two generation paths, prompt template, frame comparison and delivery checks are preserved. Only “costs about double” and “at about half the cost” are omitted; the omission is disclosed beside the source. Download contains the same published Markdown as the article.

The article now uses the verified bicycle/four-look Match Cut preview as its worked example. It explains the real source section by section, and the illustrative conversation creates a named brand variation of that workflow (four looks, twelve seconds, 3:4, bicycle). It does not claim the conversation is the historical authoring transcript or that the brand variation has been generated and tested. The companion script was aligned with the same source and defaults.

All 48 tests and typecheck passed. Scoped production build and search audit passed (165 sitemap URLs). Browser review verified the source disclosure, section explanation, expandable source block and direct ZIP link. The ZIP member, editorial source snapshot and article code block match the original with exactly the two disclosed omissions. Excluded the same 57 unrelated static files, retaining only the requested new skill download.

Published as `reusable-skills-source-20261105-1232`, replacing `reusable-skills-examples-20261105-1224`. Both public article and ZIP return successfully and match the validated local bytes. Live HTML SHA-256: `3bc3007e79706cbf1370397faa341c71f09d1fa9ae6cf0cf39dfdd048da8aaf6`.

## UGC session revision — publication verification

All 48 tests, typecheck, scoped production build and search audit passed (165 sitemap URLs, no errors). Browser inspection confirmed the real-session narrative, plain gallery captions, four players with posters, revision table and UGC source disclosure. The source block and ZIP match the committed UGC skill byte for byte. No unrelated article routes or new static assets were published.

Activated `reusable-skills-ugc-session-20261105-1305` over `reusable-skills-source-20261105-1232`. Live article HTML and UGC ZIP both match the validated build bytes. HTML SHA-256: `649e84b2a7f30fcf52337feae924a88a8d542f8ebda16c3a0d0dd4755d9f0f7b`.

## General guide revision — publication verification

All 48 tests, typecheck, scoped production build and search audit passed (165 sitemap URLs). Verified the exact source quotations, all four poster-equipped video players and both retained ZIP links. The release excludes the same 57 unrelated static files and introduces no unrelated article routes.

Activated `reusable-skills-general-guide-20261105-1340` over `reusable-skills-ugc-session-20261105-1305`. Live HTML matches the validated build byte for byte. SHA-256: `7078a53d7b2f26ee468eba91dc6c77a24ab9ce640cca656ab3de9a1ad1ad54ca`.
