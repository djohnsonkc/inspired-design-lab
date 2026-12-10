# PLAN: Shipment analyst table

## Brief (filled from the one-line request; guesses marked)

- **Who**: logistics or operations analysts (guess) who triage a book of 200 shipments several times a day on a desktop monitor, sometimes checking from a phone (guess). Expert, repeat users, under time pressure to find what is going wrong.
- **What**: one surface, an app screen. A table of 200 shipments with filters, status, and a detail panel.
- **Single most important job**: find the shipments that are drifting from their promised delivery date and open one to see why.
- **Real content**: none supplied. I use 200 generated rows from a fixed seed, with fictional shippers and carriers, labelled "Representative data" in the header. No real company names.
- **States**: loading (first load), no results, error (with Retry; forced with `#state=error` for review), overflow (long consignee names, large values), detail open and closed, flagged, narrow screen, reduced motion, light and dark.
- **Must not become**: a KPI-tile dashboard. The table is the product.
- **Ambition**: Balanced (no words about stakes or scale in the brief; "dense" sets density, not ambition).
- **Mode**: Create. **Policy**: Creative freedom (no existing system in the folder).
- **References**: none given. Borrowing: none; principles come from the subject (waybills, scan events, promised dates).
- **Acceptance criteria**
  - At 1280, an analyst can see at least 20 rows, status and drift for each, without scrolling the page.
  - Within two actions they can narrow to "late" shipments of one status and open one.
  - Every filter combination that matches nothing shows a no-results state with a one-click clear.
  - Detail panel opens from keyboard (Enter on the ID button), closes with Escape, and returns focus to the row.
  - At 360 there is no sideways page scroll; table reshapes to ID+route, status, drift.
  - Text passes 4.5:1 in both themes; status never relies on color alone.

## Hierarchy and flows

1. Status counts (also the status filter), then the table, then the detail panel.
2. Flows: filter (search, status, mode, carrier, lateness) -> sort -> open detail -> flag for follow-up / copy ID -> next row (J/K or arrow buttons) -> close. Export the filtered rows as CSV.
3. Filters live in the URL hash so a view can be shared and survives reload.

## Divergence (three concepts)

1. **Waybill** (subject's objects): each detail panel is a bill-of-lading document; table is a ledger of waybills. Familiar, but puts weight on paperwork, not on what is going wrong.
2. **Drift line** (subject's process over time): every row carries a tiny track from pickup to promised date with the current ETA marker; late shipments visibly run past the promised tick. The detail panel shows the same line large, with every scan event on it. Ties the most important job (find drift) to the main visual element.
3. **Exception queue** (people and rituals: the morning triage meeting): table grouped into severity buckets with a "work the queue" mode. Strong for triage, but hides the full book and forces an order the analyst may not want.

**Chosen: Drift line.** Runner-up: Exception queue (its "next row" idea survives as J/K stepping in the panel). Drift line wins because it makes "how late, relative to the promise" readable at a glance in every row, which is the job.

## Concept in each layer

- **Composition**: full-height work surface. Toolbar band (filters) above a dense table; detail panel docks to the right at >= 1100px so the table stays visible; at narrow widths it becomes a full-screen modal sheet.
- **Type**: Barlow Semi Condensed (OFL), embedded. Its letterforms come from highway and transport signage, which suits a freight tool, and the semi-condensed width fits more columns at 13-14px. Tabular numerals in every number column. Weights 400 (data), 500 (labels), 600 (IDs, headings). Scale: 12 / 13 / 14 / 16 / 20.
- **Color**: cool neutral paper (not cream) with ink-navy text; one action color (signal blue) for primary action and selection. Status hues each paired with a glyph and a word. Drift uses amber (late 1-3 d) and red (late > 3 d); early/on-time uses neutral ink.
- **Behavior**: the drift marker in the detail panel travels from the promised tick to the ETA when a shipment opens, so the size of the slip is felt. Reduced motion: it is drawn in place.

## Palette (light / dark)

| Role | Light | Dark |
|---|---|---|
| Surface | #F4F6F8 | #12161B |
| Raised (table, panel) | #FFFFFF | #1A2027 |
| Ink | #16202B | #E6EBF0 |
| Muted ink | #56616E | #9AA6B3 |
| Rule | #D9DFE5 | #2C343E |
| Action (signal blue) | #1F5FBF | #7DB0FF |
| Late amber | #8A5300 | #F0B45A |
| Late red | #B3261E | #FF8A80 |
| Delivered green | #1E6B3A | #6FD08F |

## Layout (1280)

```
+--------------------------------------------------------------------------------+
| Shipments  [Representative data] 200      [search.............] [Export CSV] [◐]|
| [All 200][In transit 74][Delayed 31][Exception 9][Customs 12][Delivered 61]...   |
| ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░▒▒▒▒▒▒████  (share bar)   Mode[▾] Carrier[▾] Late[▾] Clear|
+-------------------------------------------------------+------------------------+
| ID        Route         Mode Status   Drift line  Drift| SHP-…  ×   ‹ ›          |
| SHP-0412  RTM → CHI     Sea  ● Delay  |---•--|>> +4d  | route, big drift line  |
| ...                                                   | facts grid             |
|                                                       | scan event timeline    |
+-------------------------------------------------------+------------------------+
```

Alignment: two vertical edges (table left, panel left); numbers right-aligned.

## Signature moment

The drift line. Source: the promise vs reality of a delivery date. Response: opening a shipment animates the ETA marker sliding from the promised tick to the actual ETA (420 ms ease-out), and the late segment fills behind it. Reduced motion: drawn in place, no slide.

## Theme

Light and dark. Initial appearance follows `prefers-color-scheme`; a toggle overrides and is saved in localStorage (wrapped in try/catch). Justified because analysts use the tool for long stretches in varied rooms.

## Default check (changed after asking "same for any product?")

- Status as rounded pills everywhere -> changed to glyph + word, no pill background; color on the glyph only, keeps the table quiet.
- KPI tiles on top -> replaced by the status filter buttons that carry counts (they do work, not decoration).
- Generic system sans -> Barlow Semi Condensed, justified by density and transport-signage origin.
- Middle dots in meta text: used once in the header ("Representative data · 200") -> replaced with separate labelled spans.

Tell scan of plan: no gradients, no cards-in-cards, no eyebrows, no hover lifts, no `transition: all`, no emoji.
