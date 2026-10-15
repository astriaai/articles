# Citation visibility history

Keep each completed run as a dated snapshot. The first baseline is October 14,
2026: 60 unbranded buyer questions, three engines, 180 successful answers.
This measures API answers with search, not logged-in consumer app results.

| Engine | Recorded route / model | Successful answers | Astria cited URLs / all citations | Citation share | Answers citing Astria |
| --- | --- | --- | --- | --- | --- |
| OpenAI | Native / gpt-4.1 | 60 | 1 / 301 | 0.3322% | 1 / 60 |
| Anthropic | Native / claude-sonnet-4-6 | 60 | 0 / 482 | 0% | 0 / 60 |
| Perplexity | OpenRouter / perplexity/sonar-pro | 60 | 0 / 1,206 | 0% | 0 / 60 |

Citation counts deduplicate URLs within each answer, not across the whole run.
The content review attempted 1,725 distinct cited URLs from answers that did not
cite Astria; 1,616 were usable and 109 were unavailable or unusable. That is a
different denominator from the engine citation totals above.

## Repeatable snapshots

1. Keep `questions.csv` and question IDs stable for comparable runs. If wording or
   the cohort changes, commit that change and compare only matching questions.
2. Run `python3 scripts/citation_audit.py` on the measurement day. The date defaults
   to Asia/Jerusalem. Existing successful rows resume; they are not new samples.
3. For an independent same-day repeat, use a separate output name, for example
   `python3 scripts/citation_audit.py --output results/2026-10-15-repeat-2.csv`.
   Its raw responses get their own folder with the same filename stem.
4. Review failures, unverified search and competitor extraction before accepting
   the run. Recompute the displayed metrics without API calls using
   `python3 scripts/citation_audit.py --summary-only --date YYYY-MM-DD`.
5. Commit the new CSV, summary and matching raw-response directory using explicit
   paths. Treat accepted baselines as immutable. If classifications need a later
   correction, preserve the original snapshot, make a separately named reviewed
   copy, and record the reason and answer hashes.

Compare citation share, answer citation rate, brand mention rate, per-question
changes, and competitor/domain coverage separately for each engine. Check route,
model, question wording, system prompt, extraction version and successful-answer
counts before attributing a change to new content. Report percentage-point changes
and denominators; one run is a noisy baseline, not proof of causation.

`2026-10-14.run.json` records question text, configuration, capture times and hashes
for the baseline's results, raw responses, review tables and implementation.
`2026-10-14.summary.json` holds machine-readable engine metrics. See
`../scripts/CITATION-AUDIT.md` for credentials, recovery and metric definitions.
No credentials or dotenv files belong in this directory.

Captured multiline answer/evidence CSVs retain their original whitespace and
record line endings. Git's text normalization and whitespace lint are disabled
only for these data paths so a fresh checkout preserves the recorded hashes.
