# Shipments desk: plan

Skill: inspired-design. Mode: Create. Policy: Creative freedom (greenfield, no design system, empty output folder). Run unattended, so every "confirm with the person" step below is a recorded choice, not an answer.

## 1. Brief (filled from the one-line request; guesses marked)

Request, verbatim: "A dense analyst tool: a table of 200 shipments with filters, status and a detail panel."

- **Who**: logistics or supply-chain analysts (guess) working at a desktop for long sessions, scanning many shipments to find the ones that need action. A secondary user checks one shipment from a phone (guess).
- **Single most important job (one surface, the shipments desk)**: find the shipments that are late or stuck and open one to see where it is and why.
- **Real content**: no real data was supplied. The page generates 200 representative shipments from a fixed seed, labeled "Sample data" in the header. Ports and cities are real places; companies and carriers are invented and do not refer to real firms. Container numbers follow the ISO 6346 format with a valid check digit; air waybills use the mod 7 check. Nothing is presented as a real metric.
- **Primary flows**: narrow the list (search, status, mode, carrier, origin, destination, late only); sort by any column; open a shipment; step through shipments with the keyboard while the panel stays open; add a note to a shipment.
- **States**: loading (skeleton rows), load error with retry, empty workspace, no results with "Clear filters", note pending, note saved, note validation error, missing values (no carrier yet, weight not declared, customs not required), long strings (long references, long port names, long company names), narrow phone width, reduced motion, dark theme.
- **Must not become**: a KPI dashboard with four tiles and a line chart; a card grid; a marketing page.
- **Ambition**: Balanced. Inferred, not stated: the brief has no words about stakes or scale (nothing like quiet, minimal, launch, flagship or showcase). "Dense" and "analyst" describe density and audience, not stakes, so they do not move ambition. With no signal, the skill defaults to Balanced.
- **Acceptance criteria**: at 1280 px, 25 or more rows visible above the fold with all filters; a first-time user can find every shipment with an exception within two interactions; status never relies on color alone; detail opens with mouse, keyboard and touch and closes with Escape returning focus to the row; at 360 px no sideways page scroll; all states above render real UI; no network requests.

## 2. Design authority

No existing system, codebase or tokens. Creative freedom, expressed as CSS custom properties (semantic tokens) for color, space, type and motion.

## 3. References

None supplied. No sites were studied. Borrowing note: not applicable; all decisions trace to the brief and the subject.

## 4. Concepts (divergence)

| # | Concept | Source | One line |
|---|---|---|---|
| A | **The journey track** | the subject's process over time | Status is a position on a six-stage route (booked, picked up, departed, arrived, cleared, delivered). Every row carries a compact track; the detail panel unrolls the same track vertically with planned against actual times, so lateness reads as distance, not just a label. |
| B | **Exception triage queue** | the analyst's ritual (morning triage) | The tool opens as a queue ordered by severity; each shipment is "worked" and cleared from the queue, with the full table one step away. Not the obvious metaphor for "a table of shipments". |
| C | **The manifest** | the subject's objects (bill of lading, waybill) | The table reads as a ledger of consignments and the detail panel is a structured transport document with numbered boxes, references and stamps. |

**Choice: A, the journey track.** The brief asks for a table, filters, status and a detail panel; A puts all four on one idea. "Status" stops being a column of colored words and becomes where the shipment is on its route and how far behind plan it is, which is what an analyst is actually asking. It works at 30 px row height and at phone width.

**Runner-up: B, triage queue.** It fits the analyst job well, but it replaces the table the brief names with a queue, and queue state (worked, cleared) would be a workflow the brief did not ask for. Its best part is kept: the Exception status filter carries a live count, exceptions sort to the top of "Status", and the Slip column sorts by lateness, so triage is two clicks away inside the table. During the build this went one step further: the table's default sort is Status, which puts exceptions first, ordered by days late.

C was set aside because a document pastiche spends space on decoration (boxes, stamps) in a tool whose brief says dense, and it is close to the "newspaper pastiche" tell without an editorial reason.

## 5. Plan

**Hierarchy**: 1) the table rows and their journey tracks; 2) the status filter with counts (it is also the summary, so there are no KPI tiles); 3) the other filters; 4) the detail panel when open. One dominant action per decision: in the panel, "Add note" is the only filled button.

**Flows and states**: listed in the brief above. Filters, sort and the open shipment are written to the URL hash so a view can be shared or restored. `?state=loading|error|empty` forces those states for review.

**Concept in each layer**
- Composition: full-bleed table, one strong horizontal band of controls above it, panel docked right at wide widths so the table and the open shipment are read side by side.
- Typography: a semi-condensed grotesk descended from road and transport signage (Barlow Semi Condensed), which fits more columns per line than a regular-width sans and belongs to the world of freight; a monospace only for identifiers people read character by character (container numbers, waybills, shipment IDs), where it prevents O/0 and I/1 misreads.
- Color: neutral surfaces; five status hues, each paired with its own shape; one blue for actions, selection and focus only.
- Behavior: roving keyboard focus in the table, J and K or arrow keys to step, / to search, Escape to close.

**Palette** (light; dark is re-tuned, not inverted)
- Page #f6f7f8, surface #ffffff, raised #eef1f3: calm ground for long sessions.
- Ink #15202b, secondary ink #4a5763: text, both above 7:1.
- Rule #d5dbe0 for row dividers; control border #7b8790 (above 3:1) for inputs.
- Action blue #1f4fd1: buttons, selected row, focus ring. Nothing else is this blue.
- Status: Booked slate #5b6670 (hollow circle), In transit teal #0e7490 (arrow), At customs ochre #9a5b00 (square), Exception red #b42318 (diamond), Delivered green #2f7d32 (check). All above 4.5:1 on white.

**Type**: Barlow Semi Condensed 400 (body, cells), 500 (column heads, labels), 600 (title, panel ID line, emphasis). IBM Plex Mono 400 for identifiers. Scale for a dense tool: 13, 14 (table and UI), 16, 20 (panel heading), 18 (app title). Tabular figures in every numeric column.

**Layout**: the table is the product; the panel is a lens on one row. Structure chosen over a master list with a full-page detail because analysts compare the open shipment against its neighbours.

```
+----------------------------------------------------------------------+
| Shipments  Sample data  as of 10 Dec 09:00      [search  /]  [theme] |
| [All 200][Booked][In transit][At customs][Exception 17][Delivered]   |
| Mode[v] Carrier[v] Origin[v] Destination[v] [ ]Late only  Clear  37 of 200 |
+--------------------------------------------------+-------------------+
| ID        Route            Mode Carrier  Journey   Status  ETA  Slip | SH-26-04121  x |
| SH-...    Shanghai > Rott  Ocn  ...      o-o-o-*.. Excep.  12 Dec +4d| route, track   |
| ...  (sticky header, 30px rows)                                       | facts, note    |
+--------------------------------------------------+-------------------+
360: header, search, status chips wrap, "Filters (n)" disclosure, 3-column table
(ID+route | track+status | ETA+slip), detail opens as a full-screen modal sheet.
```
Alignment: one left edge for header, filters and first column (16 px); numbers right-aligned.

**Ambition and signature moment**: Balanced. The signature is the journey track: every row shows the stage reached and how far behind plan, and opening a shipment unrolls the same track vertically, its fill drawing down to the current stage with planned and actual times side by side and the slip marked in red. It comes from the subject (a shipment's progress along its route) and it responds to use: the selected row's track and the panel's track are the same object at two sizes. Stepping between shipments with J or K swaps content instantly (repeated many times a minute, so no animation). Reduced motion: the panel appears without sliding and the track is shown already filled; nothing else changes.

**Designed transitions**: panel slide in (200 ms ease-out), track fill (420 ms ease-out), skeleton to rows crossfade, note added (row fades in). Filters and sorting update immediately, since they repeat constantly.

**Theme**: light and dark. A long-session desk tool is often used in dim operations rooms, which justifies dark. Initial appearance follows the system preference; a toggle in the header overrides it and is saved in localStorage (wrapped in try/catch); clearing storage returns to system.

**Fonts and budget**: Barlow Semi Condensed and IBM Plex Mono, both SIL OFL 1.1, from the @fontsource npm packages, Latin subset, embedded as base64 woff2 in the HTML. 4 files: Barlow 400/500/600 (about 22 KB each) and Plex Mono 400 (about 15 KB), about 82 KB total before base64. `font-display: swap`; while loading, a metric-adjusted Arial Narrow fallback face shows so the table does not reflow; then Roboto Condensed, Arial. Mono fallback: a size-adjusted Consolas face, then Menlo, monospace.

## Default check ("would I make this choice for another product?")
- Semi-condensed signage grotesk: chosen for column economy and the freight subject. Kept.
- Blue for actions: a default. Kept because status already uses teal, ochre, red, green and slate, and actions must not collide with any status meaning; the reason is from the brief (status-heavy table).
- Monospace: limited to identifiers people transcribe, never decorative labels.
- Pills: status is shown as icon plus word, not as colored pills, to avoid a wall of badges in a 200-row table.
- Dark theme: justified by long sessions, not by fashion.
- Tells scanned: no gradients, no cards, no KPI tiles, no eyebrows, no middle-dot meta lines, no arrows on buttons, no left-border status strips, no hover lift.

## Assumptions
- English, user locale for date and number formatting (screenshots render in en-US).
- Data is client-side; there is no backend. The "Add note" action stores the note in page memory for the session and says so.
- "As of" time is fixed at 10 Dec 2026 09:00 so the sample is reproducible.
