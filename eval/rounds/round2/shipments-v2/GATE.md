# shipments-v2 quality gate

Skill: inspired-design @ f196f55. Ambition: Balanced (default). Rendered in Chromium (Playwright 1.65.2) at 1280 and 360, plus loading, error, empty, no-results, detail, filters dialog and reduced motion.

## Foundation
- Purpose: Pass. At 1280 the status mix, filters and the first 12 rows are above the fold; default sort puts customs holds and delays first, so the first screen is the work (`screenshots/1280.png`).
- Hierarchy: Pass. Squint test: the colored strip, then the status column, then IDs. Title is 20px; no oversized headings. Delayed and hold labels are bold; delivered is the quietest row.
- Composition: Pass. Strip, filters and table share one left edge and width. With the panel open the table narrows and drops Mode, Journey and Weight instead of being covered, so the selected row stays visible (`1280-detail.png`).
- Affordance: Pass. Sortable headers are buttons with `aria-sort`; the Journey header is plain text (not sortable) and looks it. Status words in rows are text, not buttons; the same statuses in the legend are buttons with borders on hover and a pressed state.
- Workflow: Pass. Filters, sort, search and the open shipment are kept in the URL hash. Flag for follow-up works, persists on this device and feeds the Flagged only filter, with a confirmation message (`1280-detail-flagged.png`). Copy link reports success, or a specific fallback if the clipboard is blocked. No-results explains which filters caused it and offers Clear filters (`1280-no-results.png`). Loading skeleton (`1280-loading.png`), error with Try again that keeps filters (`1280-error.png`, `360-error.png`), empty account (`1280-empty.png`).
- Accessibility: Pass with limits. axe-core 4: 0 violations at 1280, 1280 with detail, 360, 360 filters dialog and the error state (after adding a `main` landmark and fixing the legend button names). Keyboard: skip link, search (`/` shortcut), status buttons, mode buttons, selects, then rows; Up/Down move between rows and update the open panel; Enter opens; Esc closes and returns focus to the row (checked by script). At 360 the panel and filters are modal dialogs (`showModal`): focus moves in, stays in, Esc closes, focus returns. Status is never color alone (glyph plus word). Muted text #56606B is 6.4:1 on white; status colors are 5.3:1 or higher on white (Delayed on the selected-row tint is 4.6:1); control borders #7D8792 are 3.6:1. Targets 32px or larger except table header buttons (36px tall). Screen reader not tested.
- Responsiveness: Pass. No horizontal scroll at 320 or 640. At 360 rows recompose into three-line items and filters move to a bottom sheet (`360.png`, `360-filters.png`, `360-detail.png`). The very long customer name truncates with a title tooltip at 1280 and wraps in the panel.
- Content: Pass. Representative data labeled in the header, footer and panel; port and airport codes are real, companies and carriers are invented. No metrics beyond counts of the shown data.
- Engineering: Pass. Single file, no external requests, no console errors across all captures.

## Identity
- System fidelity: Not applicable.
- Distinctiveness: Pass. Signature: the status mix strip re-proportions when mode, carrier, destination or search change (transform only, 240ms), and clicking a segment or its label filters by status (`recording-1280.mp4`, `1280-mode-air.png`). Reduced motion: widths change instantly, counts and labels still update (`1280-reduced-motion.png`). Supporting detail: the six-step journey track per row, expanded in the panel into dated steps. Tell scan: no KPI tiles, no line chart, no pills, no left-strip status; monospace only for IDs, codes and references.

## Polish
- Craft: Pass. Tabular figures, locale-formatted dates and numbers via `Intl`, non-breaking space in "+3 d", explicit transition properties, focus rings on every control. Minor: in the 360 list the ID sits a few pixels lower than the status label; left as is.

Verified: all states listed above by rendering; keyboard order; Esc and focus return; modal focus containment; axe; overflow at 320 and 640; 30s recording at 1280.
Not verified: screen readers, Firefox and Safari, clipboard success in a real https context (file:// may block it; the failure message was not captured), performance on low-end hardware (200 rows re-render in a few ms here).
Assumptions: analyst persona and statuses in PLAN.md; representative data.
