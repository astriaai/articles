# Buyer-question citation audit

The root `questions.csv` contains 60 authored, unbranded questions for Astria's
fashion, ecommerce, brand and studio buyers. These are hypotheses written in
buyer language, not quotations from customer interviews. Six categories contain
ten questions each. No query supplies Astria or a competitor name.

Run from the repository root with Python 3.9 or newer; no packages are required:

```bash
python3 scripts/citation_audit.py
```

The default credential file is `~/git/sdbooth/.env`. It is parsed as data, never
sourced as shell code. Only provider key variables are read; their values are
never logged, written to result files, or passed on the command line. Environment
variables are used only for keys absent from the file. Raw responses are redacted
before being saved. Network access is required.

The script prefers each provider's own API. When its key is missing it uses
OpenRouter if available. Missing or invalid credentials produce explicit error
rows; an invalid native key does not silently change the route. The run records
the route and model for each answer. A different model can be selected with
`--openai-model`, `--anthropic-model`, `--perplexity-model` or the corresponding
`--*-router-model` option. Defaults are a reproducible choice, not a claim to
represent the latest consumer products.

OpenAI uses Responses with `web_search` and a required tool call. Anthropic uses
Messages with `web_search_20250305`, up to five searches, and the same neutral
instruction to search before answering. Its search result blocks are checked;
tool availability alone does not count as observed search. Perplexity Sonar Pro
uses native search; citation metadata supplies retrieval evidence because the
route does not expose a search-call trace. OpenRouter OpenAI/Anthropic fallbacks
request native web search explicitly. Search cannot be verified identically
across all routes, so that limitation remains in the records.

Each request starts a fresh conversation with the same question and system
instruction. There is no brand context, domain filter, location setting or
competitor list in the answer-generation prompt. This is a controlled API audit,
not a measurement of logged-in ChatGPT, Claude or Perplexity website answers.

## Files and recovery

The default date is today in `Asia/Jerusalem`, independent of the host timezone.
The October 14, 2026 run is saved in `results/2026-10-14.csv`. JSON arrays inside
CSV cells preserve every cited URL and competitor name; the complete answer is
also retained. API response objects are saved under `results/raw/YYYY-MM-DD/`.
Summary counts are saved beside the CSV as `YYYY-MM-DD.summary.json`.

Rows checkpoint atomically as they finish. Run the same command again to resume.
Completed answers with matching model, route, question and system-prompt hashes
are reused. A failed competitor extraction is retried without asking the answer
engine again. Failed, truncated and search-unverified answers are retried and
excluded from citation-share denominators. Transient HTTP failures use bounded
backoff; permanent failures are recorded. A lock prevents two processes writing
the same output. If a process is forcibly killed, verify it has stopped before
removing its stale `.lock` file. Raw responses from a retried failed cell may be
replaced; successful cells are kept.

```bash
python3 scripts/citation_audit.py --limit 1
python3 scripts/citation_audit.py --summary-only --date 2026-10-14
python3 scripts/citation_audit.py --engines openai --date 2026-10-14
python3 scripts/citation_audit.py --reanalyze --date 2026-10-14
python3 scripts/citation_audit.py --review-only --date 2026-10-14
python3 -m unittest discover -s tests -p 'test_citation_audit.py' -v
```

Use a separate `--output` path for an independent repeat on the same day.
Otherwise successful cells are resumed rather than remeasured. Each daily run
can incur provider usage charges; consult the vendors' current pricing pages.
No billing amounts are included in the public article.

Raw response folders follow the output filename stem. For example,
`--output results/2026-10-15-repeat-2.csv` writes responses under
`results/raw/2026-10-15-repeat-2/`, preserving the first run's raw evidence.
See [results/README.md](../results/README.md) for the versioned-baseline process
and [research/README.md](../research/README.md) for review evidence and cache rules.

## Measures

Citation share is Astria-domain URLs divided by all cited URLs across successful
answers. A URL counts once within an answer and again if cited in another answer.
Fragment-only duplicates are combined; other query strings and paths are
preserved. Astria ownership requires the hostname `astria.ai` or a true subdomain,
not a substring in another host or URL parameter. The metric includes all
provider citation metadata and explicit Markdown source links in the final
answer; it excludes uncited URLs found only in retrieved search-result blocks.
It describes citation presence, not accuracy, sentiment, recommendations or
traffic. A missing denominator prints `N/A`, never a misleading zero percent.

Brand mention rate is the fraction of successful answers whose answer text
contains the whole name Astria, case insensitive. Answer citation rate is the
fraction of successful answers with at least one Astria-domain citation.
Link targets, bare URLs and hostname-only source labels are removed before
mention analysis; explicitly named product link labels remain. Mentioning Astria
and citing its site are separate observations. Successful
answer counts and all failed/unverified cells are printed alongside the shares.

## Competitor coverage

An independent, non-search extraction call reads each completed answer to identify
all named direct and adjacent image/video production alternatives, including
tools, providers, photography services and underlying generation models. It
receives no fixed competitor roster. Exact-name evidence must occur in the
answer, preventing inferred names from citation domains or invented competitors.
A local alias registry supplements the extraction and standardizes common
variants. General store platforms and social distribution sites count only when
the answer explicitly offers them as an image production solution.

The extractor defaults to `gpt-4.1-mini` using OpenAI, with OpenRouter as a
missing-key fallback. This is a separate measurement step and never changes the
answer seen by buyers. Failed or invalid extraction is marked `needs_review`;
the known-name floor is retained but does not claim complete coverage. Semantic
extraction can still misclassify a name, so the CSV retains supporting evidence
and the entire answer for manual review. Registry revisions and extractor
changes should be recorded before comparing snapshots.

The October 14 snapshot also has six human classification reviews in
`scripts/citation_review_overrides.json`. Each is bound to the exact answer hash.
They exclude contract forms, generic prompt infrastructure and distribution-only
tools from the competitor column, while preserving the exclusions and rationale
in `excluded_entities` and `review_notes`. A tool remains included elsewhere when
that answer explicitly offers it for creative production. The script applies
these reviews after extraction, and `--review-only` applies them without API calls.

## Implementation references, checked October 14, 2026

- [OpenAI web search and citation annotations](https://developers.openai.com/api/docs/guides/tools-web-search)
- [Anthropic web search and cited text blocks](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)
- [OpenRouter native web search](https://openrouter.ai/docs/guides/features/server-tools/web-search)
- [Perplexity Sonar migration and compatibility](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview)

Perplexity's documentation says Sonar Chat Completions support ended September
27, 2026, while synchronous requests continue through gradual reformulation to
Agent API requests. This snapshot explicitly records Sonar Pro through OpenRouter
and must not be relabeled as a direct current Perplexity Agent API audit.
