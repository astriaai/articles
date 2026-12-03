# Corrected guide target and Hebrew publication — 2026-11-15

The November 13 guide, `create-lookbook-agent-local-folders`, is the newer walkthrough. Earlier updates mistakenly promoted `product-page-lookbook-agent` instead. Corrected the newer guide's publication date to November 15 and restored the older guide's original November 3 date in English and Hebrew. The older Hebrew route remains available.

Added a complete Hebrew article at `/articles/he/create-lookbook-agent-local-folders/`, with RTL layout, localized descriptions, image descriptions and three native Hebrew caption tracks. Existing narrated video files remain unchanged and have English narration. Exact English button labels remain in the Hebrew instructions to match the interface. WalkthroughVideo now accepts a caption language, defaulting to English for existing users; the iPhone-compatible native cue initialization is preserved.

Added the new guide to the shared locale map: Israeli visitors receive the Hebrew page, explicit language links override the country default, and both pages have self canonicals plus reciprocal en/he/x-default links in HTML and sitemap.

The original November 13 scoped release did not update index pages. This corrective release rebuilds coherent listing pagination, tags, archive, feeds and search assets. Confirmed all 126 unrelated index cards retain their metadata. The sitemap preserves every existing URL and adds only the new Hebrew route (180 URLs total).

Validation: isolated production source snapshot; yarn clear before the date rebuild; 53 tests pass, TypeScript, build and search audit pass. Desktop (1280 px) and mobile (390 px) checks pass: no horizontal overflow, all images load, all three videos play, Hebrew caption languages/cues are present, and the English switch works. Both guides' English/Hebrew publication dates and single canonicals verified in generated HTML.

Publication: staged and activated `newer-lookbook-he-20261115` from guarded base `lookbook-he-20261115`. Worker version `a7893577-fadc-4622-b04f-5af8a0f48865`. Build and verification artifacts: `/tmp/newer-lookbook-he-20261115/`. Only task-owned article and localization changes plus reconciled discovery assets were published; unrelated dirty source files were excluded.
