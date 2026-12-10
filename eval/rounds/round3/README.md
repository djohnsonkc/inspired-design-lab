# Round 3: inspired-design skill benchmark

This folder holds nine web page designs built by AI agents following the "inspired-design" skill (github.com/djohnsonkc/inspired-design-skill). It also holds side-by-side comparisons and a written summary. Start with `SUMMARY.md`.

## What was tested

Each build ran in its own fresh agent. The agent received only:
- the skill folder at one exact commit
- a one-line brief
- its output folder

No agent saw another build or any earlier round.

| Folder | Skill commit | Brief (verbatim) |
|---|---|---|
| diverge-run1, diverge-run2, diverge-run3 | af881b8 | "A playful consumer landing page for a neighborhood plant-swap app." |
| diverge-options | af881b8 | Same brief, plus "Show me three directions before building; then build the one you recommend." |
| essay | faad789 | "A quiet editorial reading page for a long-form essay." |
| essay-quiet | faad789 | Same brief, plus "Ambition: Quiet" |
| plant-swap | faad789 | The plant-swap brief above |
| plant-swap-showpiece | faad789 | The plant-swap brief, plus "Ambition: Showpiece" |
| shipments | faad789 | "A dense analyst tool: a table of 200 shipments with filters, status and a detail panel." |

**Full hashes:**
- af881b8 is af881b8a9f7c149b55c592658c3a5be19f5a0229.
- faad789 is faad789dd4264f92ed085312bc2b7b0a691bc373.

Earlier rounds used 8b25813 (round 1, "v1") and f196f55 (round 2, "v2"). Those builds are not included here. They appear only in the comparison images.

## What is in each build folder

- `PLAN.md`: the agent's plan. It covers the filled brief, the three candidate concepts, the choice and runner-up, the palette, type, layout, ambition, signature moment and theme.
- `DIRECTIONS.md` (diverge-options only): the three directions offered before building.
- `index.html`: the finished page, one self-contained file with fonts embedded. It makes no network requests; open it in any browser.
- `GATE.md`: the agent's own quality-gate report against the skill's checklist.
- `screenshots/`: renders at 1280 and 360 px wide. They cover states such as errors, loading, dialogs and success, plus dark theme, reduced motion, and one with web fonts blocked (`*fallback*` or `*nofonts*`).
- `recording-1280.mp4`: a short screen recording of the main interactions (full download only).

## Comparisons (`COMPARE/`)

- `diverge-1280-top-grid.png`: first screen at 1280 for v1, v2 and the four Part 1 builds.
- `diverge-1280-full.png`: the same builds as full pages, side by side.
- `<build>-v2-vs-round3-1280-top.png` and `-full.png`: round 2 against round 3 for each Part 2 build.
- `fonts-<build>-embedded-vs-fallback.png`: the first screen with embedded fonts, next to the same screen with web fonts blocked.

## Caveats

- Screenshots were rendered in headless Chromium on Windows. The fonts-blocked render removes web fonts only: fonts installed on Windows (Georgia, Arial, Comic Sans) can still appear, so macOS and Android fallbacks were not checked.
- The essays reproduce Robert Louis Stevenson's public-domain text verbatim, em dashes included.
- An independent re-check found 0 axe violations (1280, 360 and 1280 dark), no external requests, no page errors and no horizontal scroll at 320 px for all nine builds.
- Screen readers, Safari and Firefox were not tested.
