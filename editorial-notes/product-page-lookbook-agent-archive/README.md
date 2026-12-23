# Retired guide — November 15, 2026

The user requested redirecting both old article URLs to the newer guide. Original English and Hebrew source content is retained here as an editorial archive and is no longer built as an article.

- `/articles/product-page-lookbook-agent/` → `/articles/create-lookbook-agent-local-folders/`
- `/articles/he/product-page-lookbook-agent/` → `/articles/he/create-lookbook-agent-local-folders/`

Production Worker returns 301 before country-language selection or cache lookup, preserving the query string. Destination pages retain the existing language preference behavior. Slashless GET and HEAD requests also redirect directly. Docusaurus generates noindex redirect stubs with destination canonicals for static hosting, preserving query strings and fragments in the browser.

Removed the old article from blog listings, feeds, search and the locale map. Removed both retired URLs from the sitemap. Existing media remains available. Shared Hebrew styles remain because the newer page uses them.

Validation: all 53 tests, TypeScript, production build and search audit pass. The scoped publication preserves 126 unrelated article cards and all other sitemap entries. Release `lookbook-redirect-20261115`, guarded base `newer-lookbook-he-20261115`. Worker version `f8386d4b-9563-4db9-8b33-8a770ed9139d`. Verification artifacts: `/tmp/lookbook-redirect-20261115/`.
