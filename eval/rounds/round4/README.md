# Round 4: inspired-design skill benchmark

This folder holds ten web page designs built by AI agents following the "inspired-design" skill (github.com/djohnsonkc/inspired-design-skill). It also holds side-by-side comparisons and a written summary. Start with `SUMMARY.md`.

## What was tested

Each build ran in its own fresh, unattended agent. The agent received only:
- the skill folder at one exact commit
- a one-line brief
- its output folder
- the list of deliverables

No agent saw another build or any earlier round.

| Folder | Skill commit | Brief (verbatim) |
|---|---|---|
| plant-run1, plant-run2, plant-run3 | 9e52248 | "A playful consumer landing page for a neighborhood plant-swap app." |
| bike-run1, bike-run2, bike-run3 | 9e52248 | "A friendly booking page for a small neighborhood bike repair shop." |
| essay-quiet | 9e52248 | "A quiet editorial reading page for a long-form essay. Ambition: Quiet" |
| shipments | 9e52248 | "A dense analyst tool: a table of 200 shipments with filters, status and a detail panel." |
| ablation-plant | c43602a | The plant-swap brief above |
| ablation-shipments | c43602a | The shipments brief above |

**Full hashes:**
- 9e52248 is 9e52248a2c1d925e7142fa2c8b217581b001398b. It is the latest skill change; later commits edit only the README.
- c43602a is c43602a7436fbd1c807b1afb8706c99cec1ebada. It has the composition reference but not the typography reference, which is what makes it the ablation.

Earlier rounds used 8b25813 (round 1), f196f55 (round 2), and af881b8 and faad789 (round 3). Those builds are not included here. They appear only in the comparison images.

## What is in each build folder

- `PLAN.md`: the agent's plan. It covers:
  - the filled brief
  - three candidate concepts, each with the source it came from
  - the choice and runner-up
  - the ambition and how it was inferred
  - the theme, palette, type and layout
- `index.html`: the finished page, one self-contained file with fonts embedded. It makes no network requests; open it in any browser.
- `GATE.md`: the agent's own quality-gate report against the skill's checklist, including suggestions it chose not to build.
- `screenshots/`: renders at 1280 and 360 px wide. They cover states (errors, loading, dialogs, success), dark theme, reduced motion, and one with web fonts blocked (`*fallback*` or `*nofonts*`).

There are no screen recordings this round.

## Comparisons (`COMPARE/`)

- `plant-runs-r4-vs-r3-1280-top.png`: the first screen of the three round 4 plant runs (top row) over round 3's three runs (bottom row).
- `bike-runs-1280-top.png`: the three bike runs.
- `essay-quiet-r3-vs-r4-*.png` and `shipments-r3-vs-r4-1280-top.png`: round 3 (faad789) against round 4.
- `ablation-plant-1280-top.png` and `ablation-shipments-1280-top.png`: round 3 (faad789, with typography.md), the ablation (c43602a, without it), and the round 4 build for reference.
- `ablation-shipments-type-zoom.png`: the table type enlarged, round 3 against the ablation.
- `fonts-<build>-embedded-vs-fallback.png`: each first screen with embedded fonts, next to the same page with web fonts blocked.

## Caveats

- Screenshots were rendered in headless Chromium on Windows.
- The fonts-blocked render removes every @font-face rule, including the size-matched fallback faces some builds define. Those shots therefore show the raw system fallback, not the matched one. Fonts installed on Windows can still appear, so macOS and Android fallbacks were not checked.
- Some fonts-blocked shots were captured in a different state from the main shot (bike-run2, both shipments builds, plant-run3).
- An independent re-check found 0 axe violations (1280, 360 and 1280 dark), no external requests, no page errors and no horizontal scroll at 320 px for all ten builds.
- Screen readers, Safari, Firefox and phones were not tested.
