# PLAN — Shipments analyst table (job09)

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (no project, no design system; output folder was empty). Run unattended, so the brief below is filled from the one-line request, guesses are marked `(guess)`, and the direction was chosen without a confirmation round.

## 1. Brief (filled from the request)

Request: "A dense analyst tool: a table of 200 shipments with filters, status and a detail panel."

- **Who:** logistics / operations analysts (guess) who triage shipments for hours a day on a desktop monitor, and sometimes check one shipment from a phone (guess). Expert, repeat users; they scan for *what is late or stuck* first, then drill into one shipment.
- **Surface:** one app screen. **Single most important job:** find the shipments that need attention and open one to see why.
- **Real content:** none supplied. 200 rows of **clearly labeled representative data**, generated deterministically in the page (fictional carriers and customers, real city/port codes). Labeled "Sample data" in the header. No invented metrics or claims.
- **Primary flows:** filter (status, mode, carrier, search, late-only) → sort → select a row → read detail and event history → act (copy tracking number, flag for follow-up, export the filtered set as CSV).
- **States:** loading (skeleton after a short delay), error with retry, empty data set, no results for filters, very long customer names, missing ETA, narrow screen, reduced motion, dark theme, fonts unavailable.
- **Must not become:** a KPI-tile dashboard; a card grid; a marketing-looking page.
- **Ambition:** blank in the request, no stakes words → **Balanced** (inferred default). "Dense" is a density instruction, not an ambition.
- **Acceptance criteria:**
  - At 1280, ≥ 20 shipment rows visible alongside the open detail panel, without page scroll.
  - An analyst can isolate late shipments in one click, and see per-status counts without opening anything.
  - Keyboard only: `/` focuses search, ↑/↓ move through rows, Enter opens, Esc closes; focus visible throughout.
  - At 360, no horizontal page scroll; rows recompose into a two-line list; the detail opens as a modal sheet with focus moved in, trapped, Esc to close, focus returned.
  - Filters, sort and selected shipment live in the URL hash.
  - All states above render real UI.

## 2. Design authority
Greenfield → Creative freedom. Visual language expressed as CSS custom properties (semantic tokens) on `:root`, re-declared for dark.

## 3. References
None supplied. Nothing inspected; no Borrowing note beyond the subject itself.

## 4. Plan

### How it works (first)
- Hierarchy: (1) status counts that are also the filters, (2) the table, (3) the detail panel for the selected row. One dominant action per decision: in the filter bar there is none (filters are toggles); in the detail panel the primary action is "Flag for follow-up".
- Selection is non-modal at ≥ 900px (split view, panel stays open while you arrow through rows) and modal below that.

### Concept — three directions
1. **Milestone track (process over time)** — every shipment is a journey of fixed milestones (Booked, Picked up, Departed, Arrived, Delivered). Each row carries a tiny track showing where it is and where it broke; the detail panel unfolds the same track into the full event history. *Chosen.*
2. **Exception ledger (mechanism / data)** — rows ranked by a computed risk score, exceptions pinned to the top, everything else muted. *Runner-up:* strong for triage, but it hides the "where is it" question and makes the ranking a black box.
3. **Waybill (objects / materials)** — detail panel as a stamped paper waybill, table as a manifest. Rejected: the material metaphor costs density and is decoration rather than information.

Chosen because the analyst's question is literally "where is this shipment in its journey, and where did it stop?"; the track answers it in ~90px per row and makes 200 rows scannable as a pattern.

### Signature moment
The **milestone track**. In the table it is a five-segment strip per row (filled = done, ring = current, red notch = exception at that leg). When a row is selected, the panel's vertical timeline draws in from the same five stops (segments grow in sequence, ~220ms total). Reduced motion: the timeline appears at once; meaning is unchanged. The track is `aria-hidden`; the status column carries the same information as text.

### Palette (roles)
- Ink `#17202a` / paper `#f6f7f8`, surfaces white; neutrals tinted very slightly cool-grey (steel, from containers and dock equipment) — not cream.
- **Selection = highlighter yellow** row fill (`#fff1a8` light / `#4a4320` dark). Taken from how analysts mark printed manifests; it never means status.
- Status (always text + glyph, never colour alone): Late `#b42318` red, At risk `#a15c07` amber-brown, Customs hold `#6941c6` violet, On time `#1a7f4b` green, Delivered neutral grey.
- Interactive accent: ink (buttons are ink-on-paper), link/focus ring `#0b63ce` blue. One meaning per colour.

### Type
- **Atkinson Hyperlegible Next** (OFL, variable 400–700, latin subset, embedded) for UI and text: designed to separate easily-confused letterforms, which matters when people read and re-type tracking numbers and port codes.
- **Atkinson Hyperlegible Mono** (OFL, 400–600, embedded) for IDs, tracking numbers and codes only — functional (character-by-character comparison), not decorative.
- Scale (dense tool): 12 / 13 / 14 / 16 / 20. Table 13px, body 14px, panel heading 20px. Tabular figures on all numeric columns.
- Budget: 2 woff2 files, ~52 KB raw (~70 KB base64). `font-display: swap`; fallback faces with `size-adjust`/ascent/descent overrides on local Arial / Consolas measured from the real font.

### Layout
Concept: a working split — the list is the workspace, the panel is a lens on one row.
```
┌───────────────────────────────────────────────────────────────────────┐
│ Shipments  Sample data · 200            [Export CSV] [Theme]          │
│ [Search………]  Late 23 | At risk 31 | Hold 9 | On time 88 | Deliv 49  │
│ Mode[▾] Carrier[▾] [ ] Late only           Showing 200 · Clear        │
├──────────────────────────────────────────────┬────────────────────────┤
│ ID  Route   Mode Carrier Customer Track Status ETA │ SHP-…  Late +3d   │
│ ─────────────────────────────────────────── │ Route, parties         │
│ ▓▓ selected row (highlighter) ▓▓▓▓▓▓▓▓▓▓▓▓ │ Timeline (5 stops)     │
│ …                                           │ Events, cargo, actions │
└──────────────────────────────────────────────┴────────────────────────┘
```
At 360: header, search, a "Filters" disclosure; table reshaped into two-line rows (ID + status / route + ETA + track); detail = full-screen modal sheet.

### Theme
Light and dark. Initial = system preference; an explicit choice is saved (localStorage, guarded) and wins. Justified: analysts spend long sessions in the tool, often in dim ops rooms (guess).

### Default check ("would I choose this for another product?")
- Blue primary buttons → changed to ink buttons; blue kept only for focus/links.
- KPI tiles across the top → replaced by status counts that are the filters.
- Pill badges for status → status is text + small glyph, no filled pills.
- Generic system sans → Atkinson Hyperlegible, chosen for code legibility.
- Monospace → only where characters must be compared (IDs, codes).

### Tell scan of the plan
Floor: none planned. Reflex: meta joined with separators avoided except the route arrow (route direction is information). No eyebrow labels, no hover lift, no `transition: all`, no left-border status strips. Finish: tabular figures, non-breaking units, ellipsis character.
