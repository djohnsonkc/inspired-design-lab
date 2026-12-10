# Round 4 summary

## Setup

**Commits**, each a fresh clone of github.com/djohnsonkc/inspired-design-skill:

| Part | Commit | What it is |
|---|---|---|
| Parts 1 and 2 | **9e52248a2c1d925e7142fa2c8b217581b001398b** (9e52248) | "O: Tighten ambition inference, scope, divergence sources and fallbacks" |
| Part 3 (ablation) | **c43602a7436fbd1c807b1afb8706c99cec1ebada** (c43602a) | Has the composition reference but no typography reference |

The brief left the Part 1 and 2 commit as a placeholder. I used 9e52248, the only skill change since faad789. The three later commits touch README.md only, and their skill files are identical to 9e52248.

**Independence.**
- Each of the ten builds ran in its own fresh, unattended subagent.
- Each agent received only the skill folder, the brief, its output folder, the deliverables list and a neutral capture-tools folder.
- A scan of every agent's tool calls found no access to earlier rounds, sibling builds or other agents' temp folders.
- I opened no earlier output until all ten had finished.

**My own re-check of all ten.**
- axe-core: 0 violations at 1280, 360 and 1280 dark.
- No external requests and no page errors.
- No horizontal scroll at 320.
- Not tested: screen readers, Safari, Firefox and phones.

## 1. Divergence

### Plant set

| Build | Chosen concept | Source of the concept | Name |
|---|---|---|---|
| plant-run1 | Stoop tag that flips over | People and rituals | Offshoot |
| plant-run2 | One cutting's walk on a street map | Process over time | Offshoot |
| plant-run3 | Doorsteps of a street, with jars on the steps | People and rituals | Stoopswap |

- **Organizing ideas:** they differ more than in round 3, where two of three runs drew the same street. Here, two of the three still come from the stoop ritual.
- **Candidate sources:** within each plan, the three concepts do come from different sources, as the new rule asks. Across the runs, the candidate lists are nearly identical: every plan has the propagation-jar windowsill (marked "the first obvious metaphor"), a stoop or stoop table, and a cutting's journey or passport. The source taxonomy narrowed the candidates rather than widening them.
- **Repeated names:**
  - "Offshoot" appears in plant-run1, plant-run2 and ablation-plant. It is also the v1 name and the round 2 showpiece name.
  - "Stoopswap" (plant-run3) repeats round 3 diverge-run2.
  - "Larch St" is the sample street in plant-run1 and plant-run3.
- **Repeated looks:**
  - Green ink with pink accents.
  - A dusk or night theme with lit windows.
  - The plant-run3 hero is a row of houses, like round 3.
  - Fonts recur from round 3: Shantell Sans (plant-run2), Gochi Hand (plant-run3) and Gluten (plant-run3 and ablation-plant).
- **Headlines:** all distinct.

### Bike set

The bike runs converged almost completely:
- **Concept:** all three chose "the repair tag", from the shop's objects.
- **Candidates:** bike-run1 and bike-run3 offered the same three candidates (tag, counter conversation, stand wall). bike-run2 swapped the counter conversation for "point at the problem".
- **Shop:** all three named it Larkin Street. The address is 214 Larkin St in runs 1 and 2, and the phone is (555) 014-2290 in runs 2 and 3.
- **Layout and type:** every run uses the same layout (a priced job list on the left, a manila tag on the right, with a pegboard background in runs 2 and 3) and the same body face, Atkinson Hyperlegible. Runs 1 and 3 also use Shantell Sans.

So the convergence is not specific to plants: on a new brief, three independent runs produced near-clones. See `COMPARE/bike-runs-1280-top.png`.

## 2. Ambition

| Build | Inferred | From |
|---|---|---|
| plant-run1, 2, 3 | Balanced | No stakes words; "playful" read as personality |
| bike-run1, 2, 3 | Balanced | "Friendly" read as personality; "small neighborhood" read as describing the shop |
| essay-quiet | Quiet | Stated in the brief |
| shipments | Balanced | "Dense" and "analyst" read as density and audience, not stakes. Round 3 inferred Quiet from the same words. |
| ablation-plant (c43602a) | Showpiece | "Playful" and "consumer landing page" (the old rule) |
| ablation-shipments (c43602a) | Quiet | "Dense analyst tool" (the old rule) |

"Playful" produced Showpiece only under c43602a, where the old rule applies. The new rule worked as written on 9e52248. Its side effect is that shipments moved from Quiet to Balanced. The page is still restrained (the signature is a per-row journey track), so the change shows in the plan more than on screen.

## 3. Scope

**Hand-off suggestions.** On 9e52248, every build except plant-run2 recorded extras as "suggestions beyond the deliverable, not built". Two examples:
- shipments deferred CSV export, saved views and bulk actions.
- essay-quiet deferred text size and cross-device sync.

The c43602a ablation-shipments, without that rule, built CSV export, notes, flag and undo, and keyboard shortcuts.

**What still went beyond the named deliverable.**
- **Plant runs:** all three plant landing pages still built app behavior into a landing page: a ZIP lookup returning sample listings, listing dialogs with swap requests, and join flows. The rule moved extras into suggestions, but did not stop these.
- **Bikes:**
  - bike-run3 adds a calendar file download and a warning before leaving the page.
  - bike-run2 adds a ticket number.
  - bike-run1 stays closest to a plain booking page.
- **Shipments:** adds notes in the detail panel.

**Essay-quiet stayed a reading page.** The only interactions are the "ribbon" (resume where you stopped) and an Auto, Light, Dark appearance switch. Round 3's marking and erasing tool is gone. See `COMPARE/essay-quiet-r3-vs-r4-1280-top.png`.

## 4. Ablation: what typography.md visibly added

Without typography.md (c43602a), both builds still embedded openly licensed fonts and chose them well:
- ablation-plant: Gluten and Figtree.
- ablation-shipments: Barlow Semi Condensed and IBM Plex Mono.

That ablation-shipments pair is exactly the pair the 9e52248 shipments build chose. On screen, the type quality is not visibly worse than the faad789 builds. See `COMPARE/ablation-*.png` and `ablation-shipments-type-zoom.png`.

**The visible difference is in fallbacks.** Every faad789 and 9e52248 build declares metric-matched fallback faces (size-adjust, ascent overrides) and states a font budget. The two c43602a builds declare none. So typography.md added fallback discipline, not better faces.

**Caveats:**
- **Agent instructions:** my instructions to every agent required a page with no network requests and allowed fetching openly licensed assets. That alone pushes builds toward embedded open fonts, so this ablation cannot isolate the font-sourcing rule.
- **Fonts-blocked mode removes too much:** it strips every @font-face rule, including the metric-matched fallback faces. Those screenshots show the raw system fallback, not the matched one, so they understate what typography.md does. No layout broke in any of them (`COMPARE/fonts-*.png`).
- **Different states in some shots:** some agents captured the fonts-blocked shot in a different state from their main shot (bike-run2, both shipments builds, plant-run3). Those pairs compare the fonts, but not exactly the same screen.

## 5. Four questions per build

| Build | Useful and intuitive | Designed for this subject | Craft beyond competence | Without unnecessary complexity |
|---|---|---|---|---|
| plant-run1 | Yes. The ZIP check and tags explain have-and-want. | Yes. The flipping stoop tag is the mechanism. | Yes. Tag on string, evening green theme. | Partly. The ZIP results, tag dialog and join form are app features. |
| plant-run2 | Yes. Four steps on a map. | Yes. One cutting's walk. | Yes. The map and step control are the strongest plant hero. | Partly. Same app extras. |
| plant-run3 | Yes. | Yes, but it repeats round 3's name and street layout. | Competent. The houses are generic. | Partly. Same app extras. |
| bike-run1 | Yes. Priced jobs, the tag summarizes as you go. | Yes. | Yes. | Yes. The leanest of the three. |
| bike-run2 | Yes. | Yes. | Yes. Pegboard ground, price-board list. | Yes. |
| bike-run3 | Yes. | Yes. | Yes. | Mostly. The calendar file and leave warning are small extras. |
| essay-quiet | Yes. The ribbon resumes your place. | Yes. A book-like setting for Hazlitt's essay. | Yes. Newsreader, small-caps opening. | Yes. |
| shipments | Yes. Exceptions first, track per row. | Yes. A journey track, which reverts toward v2's dot track. | Yes. | Mostly. Notes added. |
| ablation-shipments | Yes. | Yes. The schedule-slip column repeats round 3's "promise line". | Yes. | No. CSV export, notes, flag and undo, and shortcuts were all built. |
| ablation-plant | Yes. | Yes. "Roots under the street" is the one genuinely new plant idea this round. | Yes. | Partly. A Showpiece with swap dialogs. |

essay-quiet uses Hazlitt's public-domain text. No file in this round contains an em dash.
