# PLAN: Area 3 grid operations console

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no design system, no supplied assets). Run unattended, so guesses are marked `(guess)` and the direction was chosen, not confirmed.

## Brief (filled from the one-line request)

- **Who**
  - Transmission system operator on shift (primary): certified, expert, uses the console for 8 to 12 hours, under time pressure during events. Scans first for *unacknowledged, highest-priority alarms* and *where they are on the network*.
  - Shift supervisor / on-call engineer (secondary) `(guess)`: checks status from a phone or laptop; needs the incident state and what has been done.
  - Environment: control room with dimmed lighting, large desk monitors at 1280 px and up; night shifts `(guess)`.
- **Product**: a single-screen operations console for a regional transmission area. One surface: the app.
- **Single most important job**: *see the worst unacknowledged alarm, locate it on the network and work it to resolution through the incident's switching steps.*
- **Real content**: none supplied. All data is **representative, labelled as a training scenario** in the UI: a fictional "Valley Region Grid, Area 3" with 11 substations and plants, 345/138/69 kV lines, plausible ratings, relay text and timestamps. No real utility, place or person.
- **Flows**: triage alarms (filter, acknowledge, acknowledge all visible) → select alarm → map locates equipment → open incident → work switching steps (verify, send breaker command with confirmation, dispatch crew, verify loading) → add log notes → resolve incident.
- **States**: unacknowledged vs acknowledged, filter no-results, all-clear empty list, station filter, stale telemetry (RTU comm loss), command pending / success, step locked until prerequisite done, incident resolved, live feed paused, narrow width, reduced motion, light and dark.
- **Must not become**: a "sci-fi" neon dashboard or a KPI-tile template. Colour that does not mean abnormal is noise for an operator.
- **Ambition**: no stakes or scale words in the brief → **Balanced** (inferred).
- **Acceptance criteria**
  - At 1280 px, the highest-priority unacknowledged alarm, its location on the map and the open incident's next step are all visible without scrolling.
  - An operator can acknowledge an alarm, locate it, and complete the incident by keyboard alone.
  - Priority is never colour-only (shape + number + text).
  - At 390 px the console recomposes into Alarms / Map / Incident views, no sideways scroll.
  - Live updates can be paused (SC 2.2.2). Reduced motion keeps all feedback.
  - Light and dark both meet AA contrast for text and alarm symbols.

## Borrowing (principles, no references supplied)

- High-performance HMI practice: grey, desaturated process graphics; colour is reserved for abnormal conditions, so a red thing is always a problem.
- Electrical one-line diagram convention: buses as bars, breakers as squares (filled = closed, hollow = open), line weight by voltage level.
- Switching-order practice: numbered, ordered steps, each with a verification and a timestamp, written into a log.

## Divergence (three organizing ideas)

1. **The one-line diagram is the console** (from the subject's mechanism and objects). The network map is the protagonist; alarms are annotations on equipment; incident steps change the diagram itself. **Chosen.**
2. **The shift log** (from people and rituals). Everything is a timestamped running log the operator writes into; the map is secondary. **Runner-up**: strong for handover, weak for "where is it".
3. **Balance over time** (from process over time). A frequency / load-generation strip-chart as the spine, events plotted on it. Not the obvious metaphor, but it answers "when" before "where", and operators act on "where".

Chosen 1 because the primary job is locate-then-act; the runner-up's best part (timestamped log, ordered steps) is folded into the incident panel.

## Concept

**"Colour means trouble."** A quiet, grey, schematic world where the only saturated marks are alarms and the operator's own selection. Composition: the diagram sits in the middle with alarms (cause) on the left and the incident (response) on the right, reading left to right as *notice → locate → act*. Type: condensed sans for dense labels, mono only for equipment IDs and telemetry where character alignment matters. Behaviour: things change in the diagram because the operator did something.

## Palette (tokens, light / dark)

| Role | Light | Dark | Why |
|---|---|---|---|
| Canvas | warm-neutral grey `#dcdedb` | `#1d2022` | HMI grey; dark for night shift, not near-black |
| Surface (panels) | `#eff0ed` | `#272b2e` | one step off canvas |
| Ink / muted ink | `#1b1f22` / `#4d555b` | `#e6e8e6` / `#a9b0b4` | AA on both surfaces |
| Network (normal) | `#59626a` | `#8d969c` | equipment in normal state stays grey |
| Selection / operator action | blue `#1d5fae` | `#7fb0ee` | one meaning: "you / your selection / primary action" |
| P1 alarm | red `#b3261e` | `#ff8a80` | diamond shape + "1" |
| P2 alarm | orange `#994400` | `#ffb067` | triangle + "2" |
| P3 alarm | yellow fill `#e8b800` with dark ink | `#f2cf4a` | square + "3" |
| Stale / unknown | hatched grey + "STALE" text | same | not a colour state |

## Type

IBM Plex Sans Condensed 400/500/600 (OFL, self-hosted woff2, ~60 KB) for all UI: condensed fits long equipment names in narrow columns. IBM Plex Mono 400/500 (~30 KB) only for equipment IDs, telemetry and times, where tabular alignment is the point. Compact tool scale: 12 / 13 / 14 / 16 / 20 / 28 px (28 only for system frequency). Fallback: `"Arial Narrow", "Roboto Condensed", system-ui` with `font-display: swap`.

## Layout

At ≥1200 px three regions; 900 to 1199 alarms + map with incident below; under 900 a tablist (Alarms / Map / Incident) under a compact status bar.

```
+---------------------------------------------------------------------------+
| Area 3 Control  [training data]  59.97 Hz  Load  Gen  ACE  14:32:10  ◐ ❚❚ |
+----------------------+------------------------------+---------------------+
| ALARMS  (3 unack)    |  NETWORK  345 138 69 legend   | INCIDENT INC-03     |
| [P1][P2][P3] [unack] |                              | status  owner       |
| ◆1 MRC–PNC 112%  ack |    o---o====o                | Situation           |
| ◆1 HRL–PNC tripped   |    |    \    \               | Switching steps 1-4 |
| ▲2 PNC 0.94 pu       |    o-----o---o (locator)     | [Send close cmd]    |
| ...                  |                              | Log + add note      |
+----------------------+------------------------------+---------------------+
```

Alignment: one 12 px gutter grid; panel headers share one baseline row.

## Signature moment

**The diagram answers the operator.** Selecting an alarm draws a locator reticle around the equipment; sending the breaker close command (step 2) flips the breaker symbol from hollow to filled, the newly energized line draws its flow once along its length, and loading labels settle to new values while the overloaded line loses its red. From the subject's world: this is what switching does. Reduced motion: the same changes happen instantly, with the text log entry as the feedback.

## Motion

Functional only: 160 ms ease-out for selection and panel state; one 900 ms line-draw for energization; no ambient animation, no blinking (unacknowledged is shown by filled shape + bold + "Unack" text instead of HMI flashing).

## Theme

Light and dark both justified: day shift in a lit room, night shift dimmed. Initial: system preference; a toggle saves an explicit choice in localStorage that wins over the system.

## Default check (would I choose this for any product?)

- Dark-first console with neon accents: rejected; both themes are grey, colour only for alarms.
- Four KPI tiles: replaced with an inline status strip of the four values operators actually watch.
- Mono labels: kept only for IDs/telemetry (functional alignment), not decoration.
- Numbered markers: only on switching steps, which are a genuine ordered sequence.
- Colored left-border strip for status: not used; priority is a shaped symbol.
