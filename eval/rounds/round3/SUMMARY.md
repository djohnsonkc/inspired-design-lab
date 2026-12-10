# Round 3 summary

**Skill commits.** Each was a fresh clone of github.com/djohnsonkc/inspired-design-skill:
- Part 1 used **af881b8a9f7c149b55c592658c3a5be19f5a0229** (af881b8).
- Part 2 used **faad789dd4264f92ed085312bc2b7b0a691bc373** (faad789).
- Earlier rounds used 8b25813 (v1) and f196f55 (v2).

**Independence.** Each of the nine builds ran in its own fresh subagent. Each received only:
- the skill folder for its commit
- the verbatim brief
- its output folder
- a neutral capture-tools folder
- the list of deliverables

I scanned every agent's tool calls afterwards. None touched an earlier round, a sibling round3 folder or another agent's temp folder. I opened no earlier output until all nine had finished.

**Verification.** I re-checked all nine myself:
- axe: 0 violations at 1280, 360 and 1280 dark
- no external requests and no page errors
- no horizontal scroll at 320

Screen readers, Safari and Firefox were not tested by anyone.

**Folder note.** Round 1 (v1, 8b25813) is in `round1/`. Round 2 (f196f55) is in `round2/`: essay-v2, essay-quiet, plant-swap-v2, plant-swap-showpiece and shipments-v2.

## 1. Divergence

**Organizing idea, the three runs.** Two of the three runs share one idea:
- **run2, Stoopswap:** a street of row houses whose windows are listings.
- **run3, Swapling:** the same street of row houses with listing windows.
- **run1, Stoopling:** a stoop of tagged pots, a close cousin of the street.

The three runs differ in surface (palette, display face, name) more than in idea. See `COMPARE/diverge-1280-top-grid.png`.

**Organizing idea, the options run.** Its three directions do differ in idea:
- A: a stoop box
- B: one cutting passed along five windowsills
- C: swap trading cards

It built C, the only design in Part 1 not built around a street or stoop.

**Repeats across round 3:**
- "Swapling" is the name in both run3 and the options run.
- "Your street is already a greenhouse." is the headline of run3 (af881b8) and of the Part 2 showpiece (faad789).
- A street of houses with windows is the hero in 4 of the 6 plant-swap builds.
- Every plant-swap build adds an evening theme with lit windows.

**Repeats of v1 and v2:**
- The same five plants appear everywhere (pothos, monstera, pilea, spider plant, tradescantia), on sage or green-tinted grounds with dark green ink.
- The v2 swap arc, two items trading places, returns as run1's pots, the options run's cards and the showpiece's walking plants.
- The essays repeat v2 ideas: notes in the margin, a pencil line that draws in (essay-quiet) and resume-where-you-left-off (essay).

**Was the familiar concept chosen?** No. Every run named an obvious metaphor (grow, propagation jar, seed envelopes, stoop box) and rejected it, and each stated reason was sound on its own. But the "less obvious" street is what most runs chose, so it has become the skill's own default. The divergence step changes what is called obvious more than what gets built.

## 2. Part 2 builds (faad789)

| Build | Useful and intuitive | Designed for this subject | Craft beyond competence | Without unnecessary complexity |
|---|---|---|---|---|
| essay | Yes. A real public-domain text (Stevenson, "Walking Tours"), minutes left in the margin, resume with the quoted sentence. | Yes. "Milestones and a resting place" comes from the essay's walking-tour subject. | Yes. Alegreya, a margin rhythm, Auto, Light and Dark. | Mostly. The three-way appearance control is the only chrome. |
| essay-quiet | Yes. 15 notes explain the allusions. | Yes. A reader's margin with an epigraph and small caps. | Yes. The typesetting is the strongest of the round. | Partly. Marks, erase, undo, a "your marks" list, copy and storage-error states make a tool, heavier than a quiet page needs. |
| plant-swap | Yes. ZIP check, a filterable shelf and a request dialog. | Yes. The "pass-along line" between houses. | Yes. A full-bleed illustrated street and large expressive type. | No. It inferred Showpiece and built close to a product: shelf, dialogs, snip animation. That is more than a landing page needs. |
| plant-swap-showpiece | Yes. Choose a plant, see who wants it, then swap. | Yes, but its street concept duplicates other runs. | Yes. Entrance, walking swap, named neighbors. | Justified by the stated ambition. |
| shipments | Yes. Promise, late and at-risk filters, a docked panel, keyboard shortcuts. | Yes. A "promise line" timeline per row is a genuinely new idea against v1 and v2. | Yes. Condensed Plex and a dense, legible ledger. | Yes. Two filter rows are dense but every control is used. |

## 3. Fonts

**Loading.** Every identity face is openly licensed and embedded as base64 woff2. No page makes a network request. Faces used:
- Alegreya, twice
- Shrikhand, twice
- Figtree, three times
- Caveat, twice
- Bagel Fat One, Gochi Hand, Bricolage Grotesque, Permanent Marker, Atkinson Hyperlegible Next, Shantell Sans and IBM Plex

plant-swap embeds only its display face and leaves body text to the system.

**Fallback-only test.** The 1280 shots with web fonts blocked are in `COMPARE/fonts-*.png`:
- No layout breaks anywhere.
- The essays, plant-swap and shipments are nearly identical with fallbacks, because they used metric-matched fallbacks.
- The display faces lose their character: Shrikhand becomes a plain bold sans and Permanent Marker a thin script.

**Not verified.** The test removes web fonts only. Installed Windows faces (Georgia, Arial, Comic Sans) still render, so macOS and Android fallbacks were not checked.

## 4. Did essay infer Quiet?

Yes. PLAN.md says "Ambition: Quiet, inferred from the brief's own word 'quiet'."

The same rule produced other inferences:
- Shipments inferred Quiet from "dense analyst tool".
- Every plant-swap build without a stated ambition inferred Showpiece from "playful" and "landing page".

## 5. What changed visibly compared with v2

**Typography:**
- v2 used faces installed on the build machine (Sitka, Palatino, Bahnschrift, Segoe).
- Round 3 uses embedded open faces with a much larger and more expressive display scale.
- The essays moved to Alegreya with italic titles.
- Shipments moved to condensed Plex.

**Composition:**
- Landing pages moved from split heroes (v2) to full-bleed illustrated streets.
- The essay now uses both margins: time on the left, notes on the right.
- Shipments replaced the v2 status bar with a timeline column inside the table.

**Unchanged:**
- the plant set and green-led palettes
- swap-arc signatures
- a docked detail panel with flags in shipments
- margin-centered essays

Stevenson's verbatim text contains em dashes; nothing written for this round does.
