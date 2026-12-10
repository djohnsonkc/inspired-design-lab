# Plan: Shipments analyst table

Skill: inspired-design. Mode: Create. Policy: Creative freedom (greenfield, no project or design system in the output folder). Run unattended, so every point where the skill says "confirm" was decided here and recorded.

## Brief (filled from the one-line request; guesses marked)

- Brief verbatim: "A dense analyst tool: a table of 200 shipments with filters, status and a detail panel."
- Who: logistics or supply-chain analysts (guess) at a desk, on a 1280+ wide screen most of the day, checking the same book of shipments repeatedly. They scan first for what is late or stuck, then for one shipment's facts. Secondary: the same person on a phone checking one shipment (guess).
- Surface: one app screen. Single most important job: find the shipments that need attention and open one to see why.
- Real content: none supplied. The 200 rows are representative data generated in the page from a fixed seed, using real UN/LOCODE ports, real ISO 6346 container number format (with a valid check digit), real Incoterms and HS chapter codes, and fictional carrier names. The page labels it "Representative data". (guess: no real feed exists)
- Flows: filter and search, sort, select a row, read detail, flag for follow-up, add a note, export the filtered rows as CSV, clear filters.
- States: first load (loading), load failure with retry (error), no shipments in the book (empty), filters match nothing (no results), detail open, note saved (success), note empty (validation error), flag with undo, long consignee names (overflow), 360 wide (mobile), reduced motion, dark theme.
- Must not become: a KPI-tile dashboard, a card grid, or anything that spends screen space on decoration rather than rows.
- Acceptance criteria:
  - At 1280 x 800, at least 18 shipment rows are visible with the detail panel open.
  - An analyst can isolate late ocean shipments and open the worst one in under 5 actions, by keyboard alone.
  - Filters, search, sort and the open shipment survive a reload (reflected in the URL).
  - Every data view state above renders real UI.
  - At 360 wide there is no horizontal page scroll; the table recomposes into a list and the detail becomes a full-screen dialog.
  - Text contrast 4.5:1, UI boundaries 3:1, in both themes; visible focus on everything.

## References

None were given. Nothing was fetched or inspected. Concepts come from the brief's words and from the subject's world (shipping documents, schedules, exception handling), named per concept below.

Borrowing (principles only, from the subject's world, no product):
- A shipping schedule is read as time against a promise: lateness is a distance, not a pair of dates to subtract.
- Status in operations is reported by exception: the default view orders by what is wrong.
- Codes (container, PO, LOCODE) are read character by character, so they get fixed-width figures.
- Road and port signage is condensed so more fits on one line at a distance, which is what a dense table needs too.

## Three concepts

1. **Manifest ledger.** Source: the brief's own words ("a table ... with filters, status and a detail panel"). A classic data grid with a filter row, status text column and a right detail panel. The first obvious metaphor. Strong on familiarity, weak on telling you what is wrong without reading two date columns per row.
2. **Exception queue.** Source: how operations desks actually work (triage by exception). Shipments arrive as a prioritized queue grouped by problem (late, customs hold, exception, at risk), worked top-down with keyboard (next, resolve). On-time shipments are folded away.
3. **Schedule-slip table.** Source: the shipping schedule itself (departure, promised date, ETA). Still a dense table, but one column is a shared time axis across all rows: each row draws its transit as a line from departure to current ETA, with a tick at the promised date and the overrun drawn as a red slip segment past it. A vertical "today" line runs down the column. Lateness becomes geometry you scan down the page, and the detail panel expands that same line into the full scan-event history on the same axis.

**Choice: 3, Schedule-slip table.** It keeps all 200 rows sortable and filterable (the brief asks for a table, filters and status) while answering the analyst's first question, "what is late and by how much", by shape rather than arithmetic. It is still a table, so it is not novelty for its own sake.

**Runner-up: 2, Exception queue.** It is excellent for the daily "work the problems" task, but it hides the full book, and the brief asks for a table of 200 with filters, which implies slicing across all shipments, not only triage. Its best idea is kept: the default sort is "most slipped first", and the status bar doubles as exception filters with counts.

Concept 1 lost because it makes people do the date subtraction the system can do.

## Information hierarchy and flow

1. Status bar (counts per status, each a toggle filter). Answers "how bad is it" and is the first filter.
2. Table rows, sorted by slip, worst first. ID, route, status, the slip line, ETA and slip days carry the weight.
3. Detail panel for the selected shipment. One dominant action: "Flag for follow-up". Secondary: add note, copy ID.
4. Toolbar: search (`/` focuses it), mode, carrier, origin, destination selects, "Flagged only", clear filters. Export CSV is a secondary action at the right of the toolbar.

Keyboard: `/` search, `j`/`k` or arrows move the selection inside the table, `Enter` opens, `Esc` closes the panel and returns focus to the row, `f` flags the open shipment.

## Visual language

Palette (semantic tokens, light / dark both defined):
- `--bg` cool steel off-white #F3F5F7 / deep blue-slate #12171D: the yard. Neutrals tinted slightly blue because the subject is steel and water, and color accuracy does not matter here.
- `--surface` white / #1A2129: table and panel.
- `--ink` #141A21 / #E6EBF0; `--ink-2` #4A5663 / #A3AFBC for secondary text; `--rule` hairlines for the grid.
- `--accent` ink blue #1D4ED8 / #7AA2FF: selection, focus and the one primary action. Blue for selection is a convention analysts already read without thinking; it is kept away from every status meaning.
- Status: `--late` vermilion #C2261B / #FF7B6E (slip segment, Late), `--risk` amber #9A5B00 / #F2B04A (At risk), `--hold` violet #6D3FC0 / #B79BFF (Customs hold), `--ok` sea green #127A4B / #5FD39A (On time, Delivered). Every status also has a text label and a distinct glyph shape (triangle, diamond, square, circle), never color alone.

Type:
- Barlow Semi Condensed 400/500/600 (OFL) for everything textual. Its roots are California road signage, which suits freight, and the semi-condensed width fits more columns per row without shrinking size. Has true tabular figures, used in all numeric columns. 13.5px table body, 14px controls, 20px screen title; scale 12 / 13.5 / 14 / 16 / 20.
- IBM Plex Mono 400 (OFL) only for codes people read character by character: shipment ID, container number, PO. Functional, not decorative.
- Both embedded as base64 woff2 (latin subset) in `@font-face` with `font-display: swap`, so the page makes no network requests. Fallback stacks: "Arial Narrow", "Roboto Condensed", system-ui; and Consolas, ui-monospace.

Layout:
Concept in one sentence: a full-bleed working surface where the table owns the width and a fixed 380px panel docks on the right, with the time axis as the one column that is drawn rather than written.
Why not the obvious: no KPI tiles or charts above the table, because the status bar already gives the counts and every pixel above the fold should be rows.

```
+---------------------------------------------------------------------------+
| Shipments  Representative data, as of 10 Dec 2026     [theme] [Export CSV]|
| [All 200][Late 31][At risk 22][Customs 9][Exception 6][In transit][Deliv.]|
| [/ Search ID, PO, container, consignee ] [Mode][Carrier][Origin][Dest][ ]|
+------------------------------------------------------+--------------------+
| ID      Route        Status   |--slip axis--|  ETA  |  SH-24817   Late    |
| SH-...  CNSHA>NLRTM  Late     |----====|xx  | 14 Dec|  CNSHA > NLRTM      |
| SH-...  ...                   |   ---|-     |       |  [Flag for follow-up]|
| ... (sticky header, scrolls)                         |  slip line expanded |
|                                                      |  scan events        |
+------------------------------------------------------+  notes              |
| 200 shipments, 31 shown                             |                     |
```
Alignment: two vertical edges (the 16px left gutter and the panel edge); numeric columns right-aligned; the slip axis shares its scale with the header ruler.

360 wide: header collapses to title + menu actions; status bar becomes a horizontally scrollable strip of toggles (an allowed one-dimensional overflow, inside its own region); filters move into a disclosure; each row becomes a two-line list item with the slip line full width under it; the detail opens as a full-screen modal dialog.

## Ambition, signature, theme

- **Ambition: Quiet.** Inferred from the brief's own words "dense analyst tool": a repeated-use expert tool where finish should live in states, typography and speed, and where entrances or showy motion would delay work. Avenue: remarkable task efficiency, with composition (the drawn column) as the identity.
- **Signature moment:** the slip line. It comes from the shipping schedule (departure, promise, ETA). Response to use: selecting a row widens that row's line into the panel's timeline on the same scale, with scan events placed on it, and the panel slides in 180ms from the right (the side it lives on). Reduced motion: the panel appears with a 120ms crossfade, no movement; the line is static anyway.
- **Theme:** light and dark both offered. Justified because analysts sit with this for hours in mixed environments (ops rooms, night shifts). Initial appearance follows `prefers-color-scheme`; a toggle in the header overrides it and is saved in localStorage (wrapped in try/catch); the saved choice wins over the system on return.

## Default check ("would I make this choice for a different product?")

- Blue accent: yes, it is a default. Kept with a reason: selection in data grids is conventionally blue and must not collide with any status color; identity comes from the slip column and type instead.
- Sans for everything: changed from a generic grotesk to a semi-condensed signage face, for density and subject.
- Monospace: limited to codes, with a function.
- Status pills: avoided. Status is a glyph plus a word, no filled pill, so the table does not become a field of badges.
- Right detail panel: familiar, kept because it lets the analyst move down the list while reading detail, which a modal would block.
- Dark mode: designed as blue-slate with its own status tints, not an inversion and not neon.

## Tell scan of the plan

Floor: none planned. Reflex: blue accent (reason above); hairline rules in a dense grid (reason: rows must align across 9 columns, borders carry the grouping); middle-dot meta avoided. Finish: tabular figures, curly quotes, non-breaking space between values and units, all planned.

## Assumptions

- Representative data, generated in the page; carriers are fictional. Loading delay (about 700ms) is simulated so the loading state is honest about what a real fetch would show.
- Notes and flags live in page memory for this session (no backend); the UI says so.
- Screenshot states are reachable with query parameters: `?state=loading|error|empty`, filters and `?id=` are real URL state.
