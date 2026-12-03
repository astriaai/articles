# PDP image agent workflow

Read sku-manifest.csv and collection-brief.md before generating. Validate each local source exists and has sufficient detail. Never infer an unseen view. Discover the live tools and model capabilities. Resolve the workspace explicitly.

Track one record per SKU/colorway/shot/revision with states: needs_reference, ready, submitted, rendering, review, approved, correction, exported.

Use a unique idempotency key for each distinct submission. Retry an unknown outcome only with the same arguments and key after checking recent prompts. Record returned prompt and tune IDs immediately. Fetch status rather than resubmitting a pending job.

A finished image enters review. Human product review precedes creative approval. Export only approved files and record their filenames. Never publish storefront changes as part of image generation.
