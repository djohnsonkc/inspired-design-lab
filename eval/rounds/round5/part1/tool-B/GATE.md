# GATE: Shipment analyst table

Mode: Create. Policy: Creative freedom. Ambition: Balanced (inferred; the brief has no words about stakes or scale).
Evidence comes from Chromium (Playwright) renders made by `shoot.js`, the contrast script `contrast.js`, and DOM measurements logged by `shoot.js`. Screenshots are in `screenshots/`.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280 the first screen shows the status counts, the filters and 23 complete rows, sorted by drift with the latest first, so the shipments slipping furthest are on top (`1280-light-default.png`). At 360 each row keeps ID, route, consignee, status and drift (`360-light-default.png`).
- **Hierarchy: Pass.** Blurring the render, the order is: the bold ID column, then the red and amber drift figures and bars, then the status tabs. The panel leads with the ID, then the route codes, then the large drift line and a one-sentence verdict. The only filled button is "Flag for follow-up".
- **Composition: Pass.** There are two vertical edges, the table's left edge and the panel's. Number columns are right-aligned. Columns drop out by priority through container queries when the panel opens (PO and weight first, then carrier, then mode and promised date), so the drift columns stay visible (`1280-light-panel-open.png`). An earlier render cut off the drift columns when the panel was open; I fixed that by reordering the columns and changing the drop order.
- **Affordance: Pass.** IDs are real buttons with hover underline and visible focus. Sortable headers are buttons with `aria-sort`, and the "Journey vs promise" header, which cannot be sorted, is plain text. Status filters are toggle buttons (`aria-pressed`). Nothing informational looks clickable. The "Representative data" tag has a border, but it is static text with no hover state.
- **Workflow: Pass.** I checked these in the renders:
  - Loading skeleton (`1280-light-loading.png`). Status counts read "–" and the buttons are disabled until the data arrives, so the page never shows numbers while it says nothing has loaded.
  - Error with "Retry loading", then a successful retry (`1280-light-error*.png`).
  - No-results state that names the active filters and offers a "Clear filters" button (`1280-light-no-results.png`).
  - "Flagged only" with no flags explains how to flag a shipment.
  - Flagging shows a toast and marks the row; flags persist in localStorage.
  - Copy ID gives success or failure feedback.
  - CSV export of the filtered rows, with a toast.
  - Filters, sort and the open shipment are written to the URL hash (logged: `#status=delayed&drift=late3`).
  - J/K step through shipments while the panel is open (`1280-light-panel-next-via-J.png`).
- **Accessibility: Pass, with one item not verified.** Checked:
  - A skip link comes first in the tab order and the search field second (logged).
  - Focus moves to the panel heading when the panel opens, and Escape returns it to the row's ID button (logged at 1280 and at 360).
  - At 360 the panel is `role=dialog aria-modal=true`, and focus stayed inside it after 8 Tabs (logged).
  - Every pair in `contrast.js` meets its minimum in both themes. Text is at least 4.5:1; borders, status glyphs and drift marks are at least 3:1. The light input border first measured 2.97:1 and was darkened to 3.51:1.
  - Status always pairs a word with a glyph of a distinct shape (circle, triangle, square, diamond, check, ring).
  - Drift cells have spoken labels ("4 days late"). The panel's drift line has an `img` label giving the full journey.
  - No page-level horizontal scroll at 320, 360 or 640 CSS px (scrollWidth = clientWidth, logged). At 320 the table is exactly 320 wide, so no column scrolls inside it either.
  - Target size: ID buttons are about 21px tall, but they sit 32px apart, so the SC 2.5.8 spacing exception applies. The other controls are 28px or taller.
  - **Not verified:** I did no screen-reader pass. I did not use true 200% browser zoom; I approximated it with a 640px viewport (`640-light-approx-200pct-zoom.png`).
- **Responsiveness: Pass.** At 360 the table reshapes to three columns (ID with route and consignee beneath it, status, drift). Status tabs scroll sideways inside their own strip, secondary filters sit behind "More filters", and the panel becomes a full-screen modal sheet. Light and dark were both rendered at 360 and 1280.
- **Content: Pass.** All 200 rows come from a seeded generator. The header carries a "Representative data" tag with a tooltip saying the shippers and carriers are fictional. No real carrier or customer names are used. Edge cases are built in: a 55-character consignee name (truncated with a tooltip, and the full name shows in the panel), a $12,480,000 declared value, and diacritics (Kraków, Nguyễn, Åkesson). Terms stay the same across screens: Promised, ETA, Drift, Flag for follow-up.
- **Engineering: Pass.** The page is one self-contained `index.html` (about 141 KB, of which about 90 KB is the embedded font). It has no external requests and no dependencies. The console showed no errors or page errors in any run (logged `errors: []`).

**Identity**
- **System fidelity: not applicable.** There is no existing design system (greenfield). All colors and timings are tokens on `:root`, with dark-theme overrides.
- **Distinctiveness: Pass.** The signature is the drift line, a pickup-to-promise track drawn in every row. The late stretch past the promised tick is amber (1–3 days) or red (more than 3), and the ETA dot is hollow while in transit and filled once delivered. Opening a shipment draws the line large, and the ETA marker slides from the promised tick to the actual ETA while the late segment grows behind it (`1280-light-panel-mid-animation.png`). With reduced motion it is drawn in place: the render at 60 ms is already final (`1280-light-reduced-motion-panel-at-60ms.png`). The idea comes from the subject (promise against reality), not from a style preset.

**Polish**
- **Craft: Pass.** Tabular figures are confirmed ("1111" and "0000" are both 27px wide). Units and dates use non-breaking spaces. Quotes and ellipses are curly. Transitions list their properties explicitly (no `transition: all`), and the drift-line animation moves only `transform`. Icons share one stroke weight.

## Tell scan (after build)

- **Floor:** none found.
- **Reflex tells kept, with reasons:**
  - The selected row has a 3px left inset bar. It is paired with a row tint and the panel itself, so it is not the only signal.
  - The share bar repeats the status counts as proportions. It stays because it shows the mix at a glance, which the numbers alone do not; it is `aria-hidden` because the counts carry the same information as text.
- **Removed or changed:**
  - Pill-shaped status badges became a glyph plus a word.
  - I considered KPI tiles and did not build them; the status tabs carry the counts and act as the filter.
  - Middle-dot meta text is gone.
  - "Export CSV" had a doubled gap and was fixed.
- **Earns its place:**
  - The "Today" marker on the panel's drift line explains the dark elapsed segment, and its label is hidden when it would collide with another label.
  - The track's unfilled remainder is decorative context (#C9D1D9 against white). The meaning sits on the promised tick, the ETA marker and the late segment, which all pass 3:1.

## Fonts

Barlow Semi Condensed (SIL OFL) is embedded as a woff2 latin subset in three weights (about 67 KB) with `font-display: swap`. Metric-matched fallbacks are defined as `local()` faces with size-adjust and ascent/descent overrides measured against Barlow in Chromium: Arial Narrow at 101.3% and Arial/Helvetica at 83.4%.

The blocked render (`1280-light-fonts-blocked.png`) removed the `url()`/`data:` faces and kept the `local()` ones. The fallback faces loaded, the column layout held, and the screenshot shows the same rows and columns as the default render (judged by eye, not measured).

**Not verified:** fallback rendering on macOS, iOS or Android. Only Windows Chromium was rendered.

## Verified
Chromium renders at 1280×900 and 360×780 (DPR 2), in light, dark and reduced motion. Also rendered: 640 and 320 overflow checks, every state listed above, the keyboard flows (Tab, Enter, J, Escape, focus trap), theme toggle persistence across a reload (logged), contrast by calculation, and the fonts-blocked render.

## Not verified
- Screen readers (NVDA, VoiceOver).
- Real 200% browser zoom.
- Safari and Firefox.
- Touch drag-scrolling of the status strip.
- Clipboard behaviour under `file://` in other browsers.
- The CSV file's contents in Excel. The download was not triggered in the test runs.

## Assumptions
- Users are expert analysts working mostly at a desktop.
- "Status" means the six lifecycle states used here.
- "Drift" is measured against the promised delivery date.
- The data is as of 10 Dec 2026.
- The error state is shown on demand with `#state=error`, because there is no real backend.

## Suggestions beyond the deliverable
- Bulk select and bulk flag.
- Saved views.
- A drift-line column on the narrow layout.
- Server-side pagination once the book grows past a few thousand rows.
