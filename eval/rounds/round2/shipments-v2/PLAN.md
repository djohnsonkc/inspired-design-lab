# shipments-v2 plan

Skill: inspired-design @ f196f553f03d66fae9e239b94a58239e0219ee4b
Brief (verbatim): "A dense analyst tool: a table of 200 shipments with filters, status and a detail panel."
Ambition: Balanced (no Ambition field; skill default).

## Brief, filled (guesses marked)
- Who: a freight operations analyst at a desk, wide screen, several times a day (guess); occasionally on a phone to answer "where is X?" (guess).
- Single job: find the shipments that need attention and see why, then act (flag for follow-up, share a link).
- Real content: 200 representative shipments generated from a fixed seed: real port and airport codes, invented customer and carrier names, all labeled "Representative data, as of 9 Dec 2026". One deliberately very long customer name for overflow.
- States: loading (skeleton), error with retry, empty account, no results for the current filters, detail open, flagged, copied link, narrow layout, reduced motion.
- Must not become: a KPI-tile dashboard. The table is the product.
- Mode: Create. Policy: Creative freedom.

## Hierarchy and flows
1. Status distribution strip (what needs attention) doubles as the status filter.
2. Filters: mode, carrier, destination, flagged only, search. Filters live in the URL hash.
3. Table, default sort "needs attention first": customs holds, then delayed by days late, then the rest by ETA. Sortable headers.
4. Detail panel: docked on the right at wide widths (non-modal, Esc closes, focus returns to the row); full-screen modal dialog under 1024px. Actions: Flag for follow-up (stored on this device), Copy link.
Keyboard: `/` focuses search, Up/Down move between rows, Enter opens, Esc closes.

## Palette (status-led, on a cool neutral)
| Role | Color | Why |
|---|---|---|
| Canvas | #EEF0F2 | Cool grey: long sessions, no glare |
| Surface | #FFFFFF | Table and panel |
| Ink / muted | #111820 / #56606B | Text; muted is about 6.3:1 on white |
| Rule | #D5DAE0 | Row lines; dense tables need lines |
| In transit | #1D5FBF + arrow glyph | Moving, neutral-good |
| Delayed | #B54708 + clock glyph | Needs attention |
| Customs hold | #7A3A9A + bar glyph | Blocked by a third party, distinct from late |
| Pending pickup | #56606B + hollow ring | Not started |
| Delivered | #2B7A4B + check glyph | Done, visually quietest |
Status color always comes with a glyph and a word.

## Type
- Bahnschrift (fallback: "Segoe UI", system-ui) at 14px for the table with its narrower width axis (`wdth` 85), so nine columns fit at 1280 without truncating routes. DIN-style figures are tabular for dates, weights and days late.
- Cascadia Mono (fallback: Consolas, monospace) for shipment IDs and port codes only, because analysts read and compare them character by character.
- Headings in Bahnschrift 600 at normal width. Page title 20px; no oversized headings.

## Layout
Concept: one sheet. The strip, filters and table share one left edge and one width; the detail panel docks beside the table instead of covering it, so the row you opened stays visible.
```
Shipments  Representative data, 9 Dec 2026          [Search  /]
[===== in transit ====|= delayed =|hold|= pending =|== delivered ==]
 In transit 84  Delayed 31  Customs hold 12  Pending 29  Delivered 44
 Mode [All|Ocean|Air|Road|Rail]  Carrier [v]  Destination [v]  [] Flagged   Clear
 ID        Customer       Route          Mode  Journey    Status  ETA  Late  Kg | DETAIL
 SHP-...   ...            CNSHA > USLAX  Ocean o-o-o-*-.-.  ...                 | panel
```
At 360: strip and status buttons stay, other filters go into a Filters dialog, rows become three-line list items.

## Signature moment
The distribution strip re-proportions. It shows the status mix for whatever else is filtered (mode, carrier, destination, search), and when a filter changes the segments slide to their new widths (240ms, ease-out), so you see how the attention mix shifts, for example from Ocean to Air. Clicking a segment or its label filters to that status. Source: the analyst's real question ("how much of this lane is in trouble?"). Supporting detail: a six-step journey track in every row (Booked, Picked up, Departed, Arrived, Cleared, Delivered), which the detail panel expands into the dated event list. Reduced motion: widths change instantly; counts still update.

## Tell check
- No KPI tiles, no line chart, no oversized headings, no pills everywhere (status is glyph plus word, no pill fill).
- Monospace only on IDs and port codes (functional).
- Selected row: background tint plus bold ID, not a left strip alone.
- Different-product test: the strip-as-filter comes from status mix being the question; a generic CRM table would not need it.
