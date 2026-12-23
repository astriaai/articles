# Published iPhone caption fixes

- Updated only the Darkroom Color Match walkthrough and Lynx quick settings demonstration to use the previously verified WalkthroughVideo caption initialization.
- Preserved each existing MP4, poster, caption wording/timing, fallback link, dimensions and styling. Existing publication dates remain unchanged (2026-11-01 and 2026-10-21).
- Native caption data generated from the existing WebVTT files: 14 Darkroom cues and 4 Lynx cues. The shared component now accepts optional styling, dimensions, caption label and fallback children.
- TypeScript check and production build passed. Local and live Chromium mobile-viewport checks passed playback, complete caption cue counts, zero external track elements, no page errors and no horizontal overflow. See local-check.json and public-check.json.
- Published release articles-related-ios-captions-20261114. Production index, 404, sitemap and all other article routes were preserved. See publication.json.
- Before this change, both affected players were verified in the physical iPhone debugger to fail with external tracks and load successfully without them; see ../create-lookbook-agent-2026-11-13/related-pages-ios-audit.json. The same native-cue implementation was previously verified on that iPhone with playback and seeking.
- Final physical-device recheck was attempted after publication, but Safari's remote console stopped returning execution results after the inspected page changed to the Academy mockup explainer. No successful post-publication physical-device result is claimed for these two pages. Live desktop-browser verification passed.
