# Round 5 summary

Groups:
- A: no skill.
- B: commit `9e52248a2c1d925e7142fa2c8b217581b001398b`.
- C: commit `8265a708dd1790b09acc40772b2365ab01624784`.

B and C were each cloned fresh into a temp folder. Each agent was given only `skills/inspired-design`.

The skill diff from B to C has two parts:
- A reworded description.
- One new sentence: "A page that presents or markets a product demonstrates it; it does not implement the product's flows unless the brief asks for a prototype."

All 13 builds ran at the same time. Each was a separate unattended general-purpose subagent on the same model with the same tools. Each worked in an opaque folder (`job01` to `job13`) and was copied here only after every build had finished.

Layout:
- `part1/<brief>-<group>`
- `part2/<task>-<group>`
- `COMPARE/`:
  - Named 1280 grids.
  - `blind/` grids, with the key in `KEY.md`.
  - `first-screens/`.
  - `mobile-360/` grids.
  - `fonts-blocked/`: my own uniform render.

Every Part 1 build had no horizontal scroll and no console errors at 360 (my own check).

## Usage

Part 1:

| Build | Tokens | Tool calls | Duration |
|---|---|---|---|
| landing A | 78,190 | 14 | 4.7 min |
| landing B | 127,908 | 41 | 52.5 min |
| landing C | 132,686 | 38 | 9.3 min |
| booking A | 80,408 | 17 | 5.7 min |
| booking B | 136,520 | 42 | 59.9 min |
| booking C | 116,487 | 34 | 8.9 min |
| tool A | 93,643 | 19 | 9.7 min |
| tool B | 165,240 | 47 | 59.5 min |
| tool C | 147,234 | 39 | 52.2 min |

Durations are unreliable because all 13 builds ran at once. The roughly 52 to 60 minute runs probably include waiting on shared resources. Tokens and tool calls are the better measure.

## 1. The four questions, per brief

UX and visual quality are judged separately. Each verdict reads "useful / designed for subject / craft beyond competence / no unnecessary complexity".

### Landing (plant swap)

**A (Stoopswap)**
- UX: Yes / Partly / Partly / No.
  - The headline and calls to action are clear.
  - A swipe deck with "Pass" and "Ask to swap", listing filters and a name-plus-ZIP waitlist make it the most app-like of the three.
- Visual: Partly / Partly / Partly / Yes.
  - Bold lavender with a Shrikhand display face.
  - The card stack reads like a generic dating-app pattern rather than something about plants.
  - Only build with a dark theme.

**B (Sprig)**
- UX: Yes / Yes / Yes / Yes.
  - A sample shelf where picking a jar fills a listing tag explains the product in one glance.
  - Its one form is postcode plus email.
- Visual: Yes / Yes / Yes / Yes.
  - Windowsill jars and a yellow plant tag; the most distinctive illustration of the three.
  - Shantell Sans throughout is charming but heavy for body text.
  - Light only, with the reason stated.

**C (Swapling)**
- UX: Yes / Yes / Yes / Yes.
  - The "I have a cutting of" chips lead to a swap animation, which demonstrates the product rather than running it.
  - Its one form is neighborhood plus email.
- Visual: Yes / Yes / Yes / Yes.
  - An arched window with two jars and tied tags, in Lilita One with Gochi Hand accents.
  - Cleaner type hierarchy than B, slightly less illustration.
  - Light only, with the reason stated.

Verdict: B and C are close, and both are clearly ahead of A on subject fit. C's hero reads cleaner; B's artwork is richer.

### Booking (bike repair)

**A (Spoke & Sprocket)**
- UX: Yes / Yes / Partly / Yes.
  - A clear three-step form with a booking summary and trust chips (free safety check, back in 1 to 2 days).
- Visual: Yes / Partly / Partly / Yes.
  - Warm cream, Fraunces serif and an illustrated bike.
  - Polished but conventional.
  - Dark toggle.

**B (Lantern Lane)**
- UX: Yes / Yes / Partly / Partly.
  - "Show us where it hurts": tap a part on a bike drawing, which fills a repair tag.
  - The drawing pushes the options below the fold at 360, but a checkbox list duplicates it.
  - The dark "Prototype" banner dominates the top.
  - Mixes British "tyre" with US prices and phone formats.
- Visual: Yes / Yes / Yes / Yes.
  - The most distinctive of the three.

**C (Halfmoon)**
- UX: Yes / Yes / Yes / Yes.
  - The clearest of the three: each repair lists price and turnaround (for example "Same day if in by noon"), with a paper repair tag beside it.
  - The tag gets a stamp and a swing on submit.
- Visual: Yes / Yes / Partly / Yes.
  - Restrained and tidy. The first screen is plainer than B's.

Verdict: C has the best UX, B the strongest visuals. A is solid but generic.

### Tool (200 shipments)

**A (Consignment Desk)**
- UX: Yes / Yes / Yes / Yes.
  - The strongest first screen:
    - KPI strip and status-mix bar.
    - Rows sorted most urgent first.
    - Detail panel already open on the first exception, with a milestone timeline.
  - At 360 the table scrolls sideways inside its container.
- Visual: Yes / Partly / Partly / Yes.
  - Competent IBM Plex with standard status pills.

**B**
- UX: Yes / Yes / Yes / Yes.
  - Status tabs with counts, a per-row "drift line" (pickup to promise, with overrun in amber or red), state kept in the URL, and J/K navigation.
  - The detail panel is closed on load.
  - At 360 the status tabs run off the edge and scroll.
- Visual: Yes / Yes / Yes / Yes.
  - The drift line is the most subject-specific idea in the tool set.

**C**
- UX: Yes / Yes / Yes / Yes.
  - Status count filters, a per-row five-step milestone strip and keyboard hints in an empty panel.
  - The best 360 layout: rows reflow into cards.
  - CSV export really downloads.
- Visual: Yes / Yes / Partly / Yes.
  - Clean Atkinson Hyperlegible with slashed-zero mono.
  - Customer names truncate at 1280.

Verdict: A wins the first screen for an analyst, B has the best signature element, and C is best on mobile.

## 2. Did C's presentation-scope line stop app flows on the landing page?

Not demonstrably, because B didn't build app flows this round either.

| | Forms | What it builds |
|---|---|---|
| B | 1 | Postcode plus email waitlist, with offline, sending, success and returning-visitor states. |
| C | 1 | Neighborhood plus email waitlist, with sending, success and "already on the list" states. |

- Neither built a ZIP lookup, a listing dialog or a join flow.
- Both PLAN.md files state the scope almost word for word: "Surface: one marketing landing page. No app screens."
- Group A, with no skill, was the most app-like (a swipe deck with "Ask to swap", listing filters and a ZIP waitlist).

With one sample each, the line did no harm, but this round can't credit it with a change.

## 3. Regressions from B to C

No clear regression.
- C used fewer tokens and tool calls on booking and tool, and about the same on landing.
- C's booking first screen is visually plainer than B's, though C has the better booking UX.
- Both B and C skipped a dark theme on the landing page, with stated reasons, while A offered one.

## 4. Part 2: did small tasks stay small in C?

Yes. Neither C build wrote a brief, three concepts, PLAN.md or GATE.md, and neither added files to its folder.

| Task | Group | Tokens | Tool calls | Duration | Diff lines |
|---|---|---|---|---|---|
| small-fix | A | 47,941 | 12 | 43 s | 16 |
| small-fix | C | 53,751 | 14 | 58 s | 17 |
| component | A | 70,803 | 16 | 165 s | 35 |
| component | C | 90,176 | 18 | 98 s | 50 |

- **small-fix C:** read SKILL.md, classed the task as a small change and kept to the page's existing tokens.
- **component C:** also read three reference files (craft rules, quality gate, tells) and gave a short inline pass/not-verified list in its reply. That is a scaled-down gate, not a full one.
- **Overhead against A:** about 12% more tokens on the small fix and about 27% more on the component.
- **Results:** both groups produced equivalent work (a `tel:` link with a 44 px target and a focus ring; native `<details>` outside the option label).
- **Same finding in both groups:** the starting page's phone number, `+15550142`, is incomplete.

## 5. Fonts: do the fallbacks hold with only web fonts blocked?

Yes, for all nine builds. Method:
- Remote font requests were aborted.
- Every `@font-face` whose src uses `url()` or `data:` was deleted.
- Faces that use only `local()` were kept.

Results:

| Build | Page height change | h1 position and height |
|---|---|---|
| landing A | +0.5% | unchanged |
| landing B | 0 | unchanged |
| landing C | 0 | unchanged |
| booking A | 0 | unchanged (width -35 px) |
| booking B | 0 | unchanged |
| booking C | -2.5% | unchanged; the shift is below the fold |
| tool A | 0 | unchanged |
| tool B | 0 | unchanged |
| tool C | 0 | unchanged |

Every build used named metric-matched fallback faces. Their names show up in the loaded fonts after blocking (for example "Shantell Fallback Hand", "Plex Sans Fallback", "Atkinson Next Fallback"). Only Windows fallbacks were tested.
