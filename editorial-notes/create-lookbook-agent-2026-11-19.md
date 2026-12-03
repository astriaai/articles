# Lookbook walkthrough refresh, November 19, 2026

The public English and Hebrew guides keep their existing routes and publication date. The new walkthroughs use screens captured from the live Astria app and the local production-code browser test. The same three videos serve both guides, with English narration and separate, native English and Hebrew caption tracks.

## Workflow evidence

- Live Articles workspace `896`: opened **Create Lookbook** from **Skills**, submitted the Bobo Choses product page, chose the supplied person as the model, and observed three completed starter shots and the **Done** reply.
- In a second chat in `896`, uploaded two original product photos and asked the agent for an editable table. The worker saved the table and displayed **Run these?**. **Browse files** opened the saved table when it didn't appear automatically. Edited the red shirt row’s **Brief** to `Keep the shirt untucked.`, saw **Saved**, and clicked the row’s play button. The table marked row one sent, and chat delivered three red-shirt shots. The wave-print row remained planned.
- Astria’s system browser tests verified **Add reference → Local files… → Connect a folder → Add this folder** and the outgoing folder attachment. They also verified that the run controls save edits before sending a single row, selected rows, or all rows. The folder and table video shots use the same application components in an isolated browser with a sample directory and fixed table data. The clips use cropped screen captures, and the operating-system permission dialog is described in narration.

## Image provenance

| In the walkthrough | Reference source | Workspace and outputs | Selection |
| --- | --- | --- | --- |
| Starter lookbook clip | Bobo Choses lace-collar poplin shirt product page, SKU `B226AD035`, and approved person photo `B226AD035_7.jpg`. The agent registered the extracted shirt and trousers plus the supplied person reference. | `896`, `47760724`, `47760725`, `47760726`. Nano Banana 2.1, 2K, 3:4. | Three finished views show the original cream shirt and burgundy trousers on the same person. The live screenshot is cropped to the output cards. |
| Red-shirt run clip | Original course packshot `B226AD036_1.jpg` from the Bobo Choses product gallery. The row reused the earlier model and burgundy trousers. | `896`, `47760786`, `47760787`, `47760788`. Nano Banana 2.1, 2K, 3:4. | The returned views preserve the red shirt, visible front embroidery and trouser color. The screenshot shows the result of the single submitted row. |
| Folder and table walkthrough | Existing Bobo Choses course packshots for `B226AD035`, `B226AD036`, and `B226AD020`. Table examples reuse the approved photos in `static/img/create-lookbook-agent/`. | Earlier output identifiers and references are recorded in `create-lookbook-agent-2026-11-13/provenance.json`. No new images were generated for these sample screenshots. | Front and secondary product photos are grouped by outfit. The wave shirt's secondary image is a detail. |

## Release verification

Published as `lookbook-table-walkthrough-20261119-v2`. The scoped package used the active production source snapshot and preserved the existing route content outside the two guides. All 55 tests, TypeScript, the production build and the search-access audit passed on that snapshot. Both live language versions passed playback, near-end seeking, localized native-caption and screenshot-decode checks in Chromium and mobile WebKit. All three live MP4s returned HTTP 206 for byte-range requests.

## Narration correction

The first November 19 release used Apple `say`. The replacement uses one English recording per chapter from Astria’s `generate_music` tool in Articles workspace `896`. All three use Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`, tune `6031660`) with the Kore voice. The English captions contain the submitted script. Delivery instructions requested warm, unhurried speech with a brief pause between paragraphs.

| Chapter | Astria prompt ID | Duration of generated speech |
| --- | --- | --- |
| Create your first lookbook | 47760929 | 22.82 s |
| Attach a collection folder | 47760931 | 32.02 s |
| Edit the table and run one look | 47760933 | 35.38 s |

The screen transitions and English and Hebrew captions were retimed using word timestamps and pauses in the generated recordings. Each exported MP4 has one audio stream. Its decoded waveform correlated above 0.9998 with its Astria master. The article pages use fresh MP4 URLs, and the previous November 19 MP4 paths also serve the corrected exports.

Release `lookbook-gemini-narration-20261119` is live. All six public MP4 paths matched the corrected exports byte for byte. Both language pages passed playback, seeking, localized caption and screenshot checks in desktop Chromium and mobile WebKit.

## Two-word collection message

Both guides use the literal message `run lookbook` after attaching a collection, including in the single-outfit tip. The new composer screenshot was captured in Astria’s browser system test. The test submitted the two-word message and verified the attached collection directory in the outgoing request.

The updated folder chapter uses Astria prompt `47760986` in Articles workspace `896`, Gemini 3.8 Flash TTS, voice Kore. This supersedes prompt `47760931`. The final spoken instruction is “Check that the folder name is in the message box. Type ‘run lookbook’ and click Send.” The export uses the new screenshot and both caption tracks follow the 33.10-second recording. Speech recognition confirmed the instruction, and the decoded export’s waveform correlated 0.99973 with the Astria master.
