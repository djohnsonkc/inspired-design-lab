# GATE: Shipments analyst table (job09)

Everything below was checked with headless Chromium (Playwright) using `shots.js` (screenshots) and `checks.js` (keyboard, URL, reflow, contrast maths, downloads). I looked at the screenshots themselves, not only the code. Nothing here comes from axe or a screen reader.

## Quality gate

**Foundation**
- **Purpose: Pass.** The status counts at the top double as filters, so the answer to "what needs attention" is visible before any click (`1280-default.png`). The default sort is by attention (Late, then Customs hold, At risk, On time, Delivered), and within each status the shipments furthest behind come first. Clicking a row opens the reason for the delay in the panel (`1280-detail-open.png`).
- **Hierarchy: Pass.** The ID and status are bold, the route is set in the mono face at a lower weight, and the customer and carrier are regular. Red is used only for "Late", so a squint at the 1280 render still shows the late cluster and the highlighted row. The panel heading is 20px, the largest size on screen, which is right for a tool (no oversized headings).
- **Composition: Pass.** A split view: the table takes about 880px and the panel 400px. Columns drop by container width (Weight first, then Mode, then Carrier), so the table never squeezes into unreadable widths. 20 full rows are visible beside the open panel at 1280×800, which meets the acceptance criterion. At 360 the rows become a three-line list (`360-default.png`).
- **Affordance: Pass.** Status counts are real toggle buttons with `aria-pressed`, and the pressed ones turn solid ink (`1280-filter-late-hold.png`). Each row's ID is a real `<button>`, and the rest of the row forwards clicks to it. Sort headers are buttons and carry `aria-sort`. Status text is plain text, not styled like a button. "Copy" is the only link-styled button, and every button uses one of three consistent styles.
- **Workflow: Pass.** Filters, sort and the selected shipment are written to the URL hash and restored on reload (checks.js: `#status=late&mode=Ocean&sort=eta:desc&id=…` restored with the status, mode, sort and panel all correct). Each action gives feedback:
  - Flag and unflag show a toast, a flag in the table row, and a "Flagged only" filter (`1280-flagged-toast.png`).
  - Copy shows a toast and the button reads "Copied". If the clipboard is refused, the tracking number is selected instead.
  - CSV export actually downloads the filtered rows (checks.js: 7-line file for 6 rows) and says so in a toast.

  These states each render real UI:
  - loading: skeleton rows after 150ms, and the counts show "–" (`1280-loading.png`)
  - error, with "Try again" (`1280-error.png`)
  - empty account (`1280-empty.png`)
  - no results: names the filters in force and offers "Clear filters" (`1280-no-results.png`)
  - long names, truncated in the table and wrapped in the panel (`1280-search-long-name.png`)
  - missing ETA ("Pending") and missing Incoterm ("Not recorded")
- **Accessibility: Pass, with limits.**
  - Keyboard (checks.js):
    - `/` focuses search, and ↓ moves from search into the table.
    - Enter opens a shipment and puts its ID in the URL.
    - ↑/↓ move through rows with a roving tabindex. While the panel is open, the panel follows the focused row.
    - Esc closes the panel and returns focus to the row.
    - The focus outline is a visible 2px solid line.
  - Modal sheet at 320 and 360: focus moves to the heading. The rest of the page (including the skip link) is made inert, and 12 presses of Tab stayed inside the sheet. Esc returns focus to the row.
  - Names: no control without an accessible name (checks.js).
  - Contrast, light: all text pairs are at least 4.71:1, including status colours on the yellow selection.
  - Contrast, dark: every text pair is at least 4.66:1, measured after a fix (see below).
  - Non-text contrast: focus ring at least 4.99:1. Selection edge #8a7300 on white is about 4.5:1. Outlines of future track segments are 3.83:1 on the selection and 4.38:1 on white.
  - Targets: everything is at least 24px. The checkbox is 16px but sits inside a 32px label.
  - Reflow: no horizontal scroll at 320 or 360. A 640px viewport, the CSS width of 1280 at 200% zoom, also has no horizontal scroll (`640-zoom200-equivalent.png`).
  - Motion: no auto-moving content. The skeleton pulse only runs while loading and is turned off under reduced motion.
- **Responsiveness: Pass.** Checked at 1280, 640, 360 and 320. The narrow layout is recomposed rather than shrunk: status counts become a 3-column grid, Mode, Carrier and Flagged move behind "More filters", rows become a list, and the panel becomes a modal sheet (`360-more-filters.png`, `360-detail-sheet.png`, `320-detail-sheet.png`). Light and dark were checked at both 1280 and 360.
- **Content: Pass.** All rows are generated, fictional, and labelled "Sample data, 200 representative shipments as of 10 Dec 2026, 09:00 UTC" in the header. Carriers and customers are invented and port codes are real. There are no metrics, claims or future features.
  - Within each shipment the delay reasons match the leg where it was delayed. I fixed this during the gate: a "Rolled to next sailing" reason had been attached to a shipment that had already departed.
  - Terms are consistent across table, panel and filters: Late, Customs hold, At risk, On time, Delivered.
- **Engineering: Pass.** `index.html` is one self-contained file (132 KB, fonts embedded) and is built from `index.src.html` by `build.js`. There are no dependencies and no console errors or page errors in any scenario (shots.js). There is no prior behaviour to preserve.

**Identity**
- **System fidelity: N/A.** There is no design system (Creative freedom). The colours and spacing are defined as semantic tokens on `:root` and redefined for dark mode.
- **Distinctiveness: Pass.** The signature element is the milestone track: five segments per row, filled for completed legs, a solid status-coloured block for the leg that broke, and a ring for the next leg on healthy shipments. It makes the 200 rows scannable as a pattern: you can see where late shipments stall (`1280-sorted-eta-hover.png`). The panel unfolds the same five stops into a vertical timeline, with the reason attached to the stop that broke. With motion on, the timeline lines grow in sequence. With reduced motion it appears at once (`1280-reduced-motion-detail.png`, `360-reduced-motion-detail.png`). Selection uses highlighter yellow, taken from marking printed manifests.
- **Tell re-scan of the build:**
  - No KPI tiles, cards, pills, gradients, eyebrow labels, middle-dot meta, hover lift, `transition: all` or `href="#"` (grep: 0).
  - Mono is used only for IDs, codes, tracking numbers and references.
  - The route arrow is kept because it carries direction.
  - The selected row has a 3px inset edge. It is paired with the yellow fill and `aria-current`, and is a selection indicator, not a status strip.
  - Each element earns its place: the keyboard legend in the empty panel teaches the shortcuts. The event history repeats the timeline on purpose, because it holds every event, the timestamps and the locations.

**Polish**
- **Craft: Pass.**
  - Tabular figures throughout.
  - Non-breaking spaces in "23,561 kg" and "3 × 40′ containers", and real ellipsis and curly quotes.
  - Dates and numbers use the user's locale through `Intl` (timestamps in UTC, and labelled UTC).
  - Fixed during the gate: "Export 1 rows" now reads "Export 1 row"; the no-results copy now names each filter; the panel's sticky header now sits above the timeline dots, which had shown through it when scrolled; the ID column was widened so the flag mark no longer truncates the ID.

## Fixes made during the gate
1. A `[hidden]` rule was being overridden by `.btn { display }`, so "Clear filters" showed when no filters were set. Fixed.
2. Delay reasons were mismatched to milestones (described above). Fixed.
3. Dark selection: muted text was 4.28:1. The selection colour changed from #463f17 to #3a3413, which gives 5.05:1.
4. Light selection edge: changed from #c9a800 to #8a7300 so it reaches about 4.5:1 on white. Future track outlines changed to #6f7a85 so they reach 3.83:1 on the selection.
5. In the modal sheet, Tab could escape to the skip link. The skip link is now made inert too.
6. ID buttons were 22px tall and are now 24px.
7. The sticky header in the panel was being drawn under the timeline dots. Its stacking order is fixed.

## Fonts
- The fonts are Atkinson Hyperlegible Next (400–700) and Atkinson Hyperlegible Mono (400–600). Both are SIL OFL, use the Google Fonts latin subset, are embedded as base64, and use `font-display: swap`. The budget is two files, about 52 KB raw (about 70 KB inline).
- The fallback faces use `size-adjust` and ascent/descent overrides. These were measured from the real fonts in Chromium with `metrics.js`, against Arial (with Arimo, Liberation Sans or Helvetica if Arial is missing) for the main face, and against Consolas, then Courier New, Cousine or Liberation Mono, for the mono face.
- `1280-fonts-blocked.png` removes every `@font-face` rule whose src uses `url()`/`data:` and keeps the `local()` faces. It shows the same layout with no reflow or clipping, and rows and panel line up with the font-loaded render.

## Verified
- The rendered screenshots in `screenshots/`:
  - 1280: default, detail open, keyboard focus, flagged with toast, filtered, sorted with hover, search with long name
  - states: loading, error, empty, no results
  - dark: 1280 and 360
  - reduced motion: 1280 and 360
  - fonts blocked at 1280
  - 360: default, full page, more filters, detail sheet
  - 320: detail sheet
  - 640, as the 200% zoom equivalent
- The keyboard flow, focus trap and return, URL round-trip, CSV download, clipboard copy, scroll width at 320, 360 and 640, contrast maths for every token pair, target sizes, accessible names, and console errors.

## Not verified
- **Screen readers:** not tested with NVDA or VoiceOver. The semantics (table, caption, `aria-sort`, `aria-pressed`, `aria-current`, dialog role on narrow screens, live regions) were reviewed in code only.
- **Font fallbacks on other platforms:** macOS (Helvetica and Courier New metrics) and Linux (Arimo and Cousine) were not rendered. Only Windows Arial and Consolas were.
- **Other browsers:** Firefox and Safari were not run. The column dropping depends on CSS container queries and the modal on `inert`, and both need current browsers.
- **Real touch devices and real browser zoom:** not tested. 200% was approximated with a 640px viewport.
- **Clipboard fallback:** the path where the clipboard is refused was not exercised.
- **Theme changes while the page is open:** switching the system theme mid-session was not tested. The manual toggle was checked in code; the dark screenshots use the system dark setting.

## Assumptions
- The audience is analysts on desktop, with occasional phone use (a guess).
- "Status" means a shipment-level status in five values.
- The time zone is UTC throughout.
- The data service is simulated with a 450ms delay. `?state=loading|error|empty` forces those states for review.
- Flags persist in the viewer's localStorage only; a real product would need a backend for shared follow-ups.

## Suggestions beyond the deliverable
- Bulk select and bulk flag.
- Saved views.
- A column chooser.
- Assigning follow-ups to a person.
- Showing when the data was last refreshed, against a real feed.
