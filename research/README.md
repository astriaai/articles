# Citation-gap review snapshots

`citation-gaps-2026-10-14/` is the content review linked to
`../results/2026-10-14.csv`. It records 1,725 attempted cited URLs and 101 Astria
pages. The final assessment has 1,909 question/source comparisons and 14 reviewed
content opportunities. Counts overlap; they are not predicted citation wins.

Versioned evidence:

- `manifest.json`: questions, original citation URLs and question/answer mappings.
- `astria-inventory.json` and `astria-question-map.json`: Astria coverage selected
  for comparison at the time of the review.
- `page-features.csv`: one row per attempted source or Astria page, with opening
  assessment, numeric examples, tables, steps, author/date evidence and status.
- `question-source-evidence.csv` and `question-page-comparison.csv`: question-level
  relevance and source-versus-Astria evidence.
- `question-topic-summary.csv` and `missing-content-ranked.csv`: reviewed topic
  coverage and ranked interventions.
- `audit-summary.json`, `opening-verification-summary.json` and
  `editorial-review.json`: denominators, verification scope and editorial reasons.

Fetched-page bodies, Exa batches, HTML/PDF caches and duplicate intermediate model
outputs stay local and are ignored by Git. They have not been deleted. Committed
tables preserve the reviewed evidence and availability limits, but are not an
offline archive of every third-party page. Refetching can produce different page
content. If exact source preservation becomes necessary, archive those caches
separately with access controls and record their hashes and location.

The `citation_gap_*.py` scripts preserve the October 14 analysis procedures. They
currently target that date explicitly and require local caches; extraction also
uses `requests` and provider access. They are not a turnkey crawler for future
dates. Do not rerun them over the accepted baseline. Prepare a new dated research
directory and review its configuration for the next content audit. The answer
collection runner already supports independent dated runs.

Keep new reviewed datasets in their own dated directories and link them to the
exact results CSV and hash. Distinguish unreadable/unknown evidence from absence.
Retain rejected recommendations as well as accepted ones. Monetary examples in
these internal research records must not be copied into public articles.
