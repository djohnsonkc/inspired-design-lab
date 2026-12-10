# PLAN: Grid operations console

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no existing system, no supplied assets).
Run unattended, so every `(guess)` below was decided by me and not confirmed with anyone.

## 1. Brief (filled from the one-line request)

> "An operations console for a regional power grid control room: live alerts, a network map and incident handling."

**Who**
- Transmission system operator on shift (primary). Expert, 8 to 12 hour shifts, sits at a multi-monitor desk in a dimmed room. First scans for: *is anything new and unacknowledged, and how bad is it?* Then: *where on the network is it, and what is de-energized?*
- Shift supervisor or on-call engineer (secondary), sometimes on a phone. Scans for: *open incidents, load lost, customers out, who owns it.* (guess)
- Time pressure: high during an event; minutes matter for restoration. Misreading a tag (1 vs l, 0 vs O) or a breaker state is a real safety risk.
- They already know single-line diagrams, breaker conventions, select-before-operate, alarm priorities. They do **not** need anything explained like a consumer app would.

**What**
- One surface: the console (desktop control desk first; phone as a monitoring view).
- Single most important job: **see the highest-priority unacknowledged alarm, locate it on the network, and act on it (acknowledge, isolate or restore, log).**
- Real content: no real utility data was supplied, so the whole network is a **labeled simulated training scenario** ("Northern Plains region", invented substation names, invented line numbers). Never presented as a live system.
- Flows: acknowledge alarms (one or all visible), filter alarms by priority, select an alarm to locate its equipment on the map, operate a breaker with select-before-operate (select, then execute within 30 s, or cancel), open an incident from an alarm, work the incident's switching plan, dispatch a crew, add log notes, resolve the incident.
- States: connecting (first load), empty alarm list, no results for a filter, stale telemetry (RTU comm loss), blocked operation (protection lockout), no permission (breaker tagged Do Not Operate), operation pending, operation success, select timeout, feed paused, long names, phone width, reduced motion, light and dark.

**Why**
- Today: alarm lists, one-line displays and incident logs are separate tools; the operator re-types context between them. This console links them: an alarm points at equipment, equipment shows its alarms, every operation writes the log.
- Must NOT become: a marketing-style "dashboard" of KPI tiles and charts, or a neon sci-fi screen. Bright color everywhere desensitizes operators (alarm fatigue).

**Feel**: calm but not sleepy; dense but not cramped; authoritative but not alarming until something is actually wrong.
**Ambition**: blank in the brief and no words about stakes or scale, so **Balanced** (inferred).

**Acceptance criteria**
- At 1280 px an operator can see, without scrolling: the newest unacknowledged P1 alarm, the whole network map, and the active incident's next step.
- Selecting an alarm highlights its equipment on the map; selecting a substation lists its alarms and offers a one-click tape filter to that station.
- Opening a breaker changes which buses are energized, computed from topology, and updates MW and customers out.
- A breaker operation needs two deliberate steps and can be cancelled; blocked and tagged breakers explain why.
- Every operator action writes a timestamped log entry.
- 390 px: no page-level sideways scroll; tabs for Alarms / Map / Incident; the map pans inside its own region (2D exception).
- Keyboard: every control reachable; dialogs trap focus, close on Escape, return focus. Visible focus. Contrast AA in both themes.
- Auto-updating feed can be paused.

## 2. Design authority
No codebase, no system. Creative freedom; express the language as CSS custom properties (semantic tokens).

## 3. References
None supplied. Borrowing (principles only, from the domain's own practice, not from a product):
- High-performance HMI practice: greys for normal, color reserved for abnormal, so an alarm is the only saturated thing on screen.
- Single-line diagrams: line weight encodes voltage class; filled vs hollow square encodes breaker closed vs open.
- Sequence-of-events recorders: alarms are a time-ordered log with millisecond stamps and point tags, not cards.
- Switching orders: an incident is a numbered list of discrete operations, each confirmed.

## 4. Plan

### Hierarchy
1. Unacknowledged alarms (color + blink-free priority mark + "UNACK" text) and the count in the header.
2. The network map with de-energized sections.
3. The selected incident and its next step.
4. System state strip (frequency, load, lost load, customers out, clock) as one quiet line.

### Divergence (three organizing ideas)
1. **The mimic board** (source: the subject's objects). The console is a live single-line diagram. Topology is computed: open a breaker and what goes dead is shown, not described. Alarms and incidents attach to equipment on it.
2. **The shift log** (source: people and ritual, process over time). Everything is one time-ordered tape: alarms, operations and notes interleaved; the map is a reference drawer. Not the obvious metaphor.
3. **The balance needle** (source: mechanism). The grid is one balance of generation against load; the centerpiece is a frequency and area-control-error trace; alarms and the map are framed as threats to the balance.

**Chosen: 1, mimic board.** The brief's three nouns (alerts, map, incidents) all resolve to "equipment on a network"; the map has to be central, and operators already read single-line diagrams fluently.
**Runner-up: 2, shift log.** Kept as an idea: the alarm list behaves like an SOE tape (ms timestamps, point tags) and the incident log is auto-written by actions. Rejected as the organizer because restoration decisions are spatial.
3 was rejected: frequency events are rare in a regional desk's day; it would make a chart the hero.

### Concept in each avenue
- Composition: three columns that follow the operator's loop left to right: **notice** (alarm tape) → **locate** (map) → **act** (incident). Map gets the largest share.
- Typography: one superfamily designed for legibility (Atkinson Hyperlegible Next + Mono). Mono only for point tags, line numbers and timestamps, where character disambiguation is the point.
- Color: high-performance-HMI greys. Equipment is neutral. Only alarms, de-energized state and the one primary action carry color.
- Content: tags, kV, MW and customers; terse control-room language.
- Behavior: energization computed by graph traversal from sources through closed breakers.

### Palette (light "day desk" / dark "night desk")
| Role | Light | Dark | Why |
|---|---|---|---|
| canvas | #DADBD6 warm-neutral grey | #1C1F21 | HMI grey background lowers glare and lets color mean "abnormal"; not white, not black |
| surface (panels) | #E8E9E5 | #25292C | one step off canvas; panels separated by surface, not shadow |
| ink | #1B1D1E | #E4E6E3 | |
| ink-2 (secondary) | #4A4E50 | #A9AFB2 | ≥4.5:1 on both surfaces |
| line-energized | #2B2F31 | #C9CED1 | energized equipment is "just there" |
| line-dead | #8A8F92 dashed hollow | #6A7175 dashed | de-energized = hollow/dashed, readable without color |
| P1 alarm | #B3261E red | #FF6B5E | priority mapping follows common alarm practice |
| P2 alarm | #8F4700 orange (darkened from #A35200 after contrast check) | #FFA54F | |
| P3 alarm | #806A00 amber-olive | #E9CF55 | yellow text fails on grey; darkened to pass |
| P4 / info | #3B5F8A slate blue | #8DB4E2 | |
| action (primary button, selection) | #0E5E6F deep teal | #5FC3D4 | distinct from all alarm hues so "act here" never reads as "danger" |
Each priority also has a shape (P1 square, P2 triangle-ish diamond, P3 circle, P4 ring) and a text label; color is never alone.

### Type
- **Atkinson Hyperlegible Next** 400/600/700: UI and data. Designed for character differentiation (low vision origin) which is exactly the misread risk in a control room. Tabular figures (`tnum`) for all values.
- **Atkinson Hyperlegible Mono** 400/600: point tags (CB-2217A), line numbers, timestamps.
- Compact tool scale: 12 / 13 / 14 (base) / 16 / 20. Levels separated by weight and color first; no display sizes inside the app.
- Self-hosted woff2, latin subset, 5 files, about 57 KB; `font-display: swap`; fallback `Arial`/`Helvetica` with size-adjust to match x-height.

### Layout (1280)
```
┌ Grid Ops · Northern Plains (SIMULATED) ─ 60.002 Hz │ Load 4,812 MW │ Lost 142 MW │ 8,410 out │ 14:02:31 │ Pause │ Theme ┐
├ ALARMS (tape) ───────┬ NETWORK MAP (single-line) ──────────────────────┬ INCIDENT ───────────────┤
│ [All P1 P2 P3 P4]     │                                                 │ INC-1207 Harlan outage  │
│ ■ 14:01:58.204 P1 ... │    Bramwell ═══ Westgate ═══ Ashford            │ status · owner · load   │
│ ◆ 14:01:58.190 P2 ... │        ║            │           │               │ Switching plan 1..5     │
│ ● ...                 │    Kettle ── Corbin ┄┄ Granger   Dunmore        │  next step [Execute]    │
│                       │                ...                              │ Log + note field        │
│ [Ack visible]         │ legend · selected equipment panel (breakers)    │ [Resolve incident]      │
└───────────────────────┴─────────────────────────────────────────────────┴─────────────────────────┘
```
Columns about 300 / flexible / 320 (adjusted during build so the whole diagram fits at 1280). Alignment: three column edges plus the header baseline.
390: header condenses to two lines; tab bar (Alarms n / Map / Incident) at the top below header; one panel visible at a time; the map pans inside its frame.

### Ambition, signature, theme
- **Ambition: Balanced.**
- **Signature moment: live topology.** When a breaker opens (trip or operator), the de-energized lines "drain": the solid stroke retracts along the line away from the source and the section turns hollow and dashed; the lost-load numbers count. Closing a breaker reverses it, flowing from the source. It comes from how energy actually leaves a network, and it answers the operator's real question (what is dead now?). Reduced motion: the state changes instantly; numbers update without counting.
- Designed transitions: alarm row entering the tape (slides in from the top, 180 ms), select-before-operate countdown bar, incident step completion.
- **Themes:** light ("day desk") and dark ("night desk"); control rooms dim lights at night, so both are justified. Initial: saved choice, else system preference. Toggle in header, saved to localStorage.

### Default check ("would I make this choice for a different product?")
- Dark-by-default with glow: that's the sci-fi reflex. Changed: grey HMI light default (follows system), dark is a considered night palette with no glows.
- Monospace labels: kept only for point tags and timestamps, where disambiguation is functional.
- KPI tiles: replaced with one inline status strip in the header.
- Cards: none; panels separated by surface tone and 1px rules because space is dense.
- Pills/badges: priority marks are shapes + text, one per row, not decorative.
- Left-border status strip as sole marker: avoided; rows use a shape mark + label.
- Middle-dot meta: avoided; separate columns.

### Tell scan of the plan
Floor: plan covers focus, names, dialogs, states, contrast, pause control. Reflex: "near-black with one accent" avoided (dark theme uses multiple role colors on a blue-grey, not neon); "tracked caps eyebrow over every heading" avoided (panel titles in sentence case, 600 weight). No remaining unjustified reflex.
