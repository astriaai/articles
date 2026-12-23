# Article selection — 2026-11-01

Article: `blog/ai-watch-photography.md` (created locally; no deployment in this task).

Uses the existing completed shoot from Articles workspace 896. No new generation requests or paid refinement runs. Exact prompts, model, 4K resolution request, reference provenance, returned dimensions and original output URLs remain in `final-results-2026-11-01.json`.

## Selected visuals

| Asset | Prompt | Selection rationale |
| --- | --- | --- |
| lang-1.webp | 47528037 | Cover and opening photograph. Strong velvet composition with all three inscriptions readable. |
| lang-2.webp | 47528039 | Second evening composition. Reflections acknowledged in caption/body; still life preferred for detail inspection. |
| kudoke-1.webp | 47528030 | Strong geometric composition with readable KUDOKE plaque and GERMANY inscription. |
| kudoke-2.webp | 47528032 | Coordinated alternate still life. Cropped strap explicitly described as editorial framing. |
| hentschel-2.webp | 47528036 | Clear maritime still life with readable HENTSCHEL / HAMBURG / CHRONOMETER. |

Three existing native-resolution detail crops from lang-1, kudoke-1 and hentschel-2 illustrate the finished lettering. No before/after claims are made. Sources and all selected full outputs were visually reviewed; six lettering crops were reviewed during the shoot. The three selected product sources were viewed again for article selection. Source photos are linked with attribution, not copied into public static assets; the Lang & Heyne press source has a watermark and has no recorded republication authorization.

## Held internally

- Dornblüth prompts 47528026 and 47528027: 1080px reference and changed small-seconds positions. Both image outputs withheld; creative direction and prompts retained as text.
- Hentschel wristshot 47528033: malformed U in HAMBURG and partial cuff occlusion. Output withheld. General letter-by-letter review guidance retained without publishing the failed image.

## Web preparation

Full images were downsampled from 6944 × 5185 to 2400 × 1793 with cwebp quality 90. Existing inspection crops were encoded at native dimensions, without upscaling or repainting. Files live in `static/img/german-watch-photoshoot/`. Original outputs are unchanged.

## Fact check

Product naming and descriptions checked on 2026-11-01 against KUDOKE's official Anthracite page, Lang & Heyne's official Manufaktur Edition page, Dornblüth's official model overview, and Hentschel's official source photograph. Hentschel's model webpage returned HTTP 403; no current technical specifications, availability or commercial claims are asserted. Links to the original sources sit beside the relevant article claims. A new CONTENT-LEDGER row schedules review for 2026-12-01.

The public prompt text differs from the exact request only by replacing the workspace reference token with “the reference watch.” Prompt preservation instructions are described as targets, not guarantees. Scope is a creative case study, not a controlled efficacy benchmark or a claim of brand endorsement.

## Validation

- `yarn test`: all 48 tests passed.
- `yarn build`: production build completed; existing unrelated truncation warnings only.
- Built HTML contains all eight prompt disclosures and eight selected images/crops, with no internal faceid tokens.
- Browser preview loaded at http://127.0.0.1:3032/articles/ai-watch-photography/; title, cover and page layout visually checked.
