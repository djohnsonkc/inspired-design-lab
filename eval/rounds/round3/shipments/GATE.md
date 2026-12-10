# Quality gate: Shipments desk

Everything below was rendered in Chromium (Playwright 1.65) from `index.html` opened with file://, using the shared capture tools. Screenshots are in `screenshots/`. The recording is `recording-1280.mp4` (20 s). No external requests were logged in any run.

## Foundation

- **Purpose: Pass.** At 1280 the first things you see are the Promise filter (All / Late / At risk / On time, with counts) and a table sorted worst drift first. The top rows carry the longest red "past promise" bars (`1280.png`). The next step is to click a row, which opens the panel beside the table (`1280-detail-open.png`).
- **Hierarchy: Pass.** A squint at `1280.png` gives three things: the blue active filters, the red drift column with its bars, then the row text. The type scale is compact (12 / 13 / 14 / 16 / 20 / 22) and levels are separated by weight and color, not by display sizes. In the panel the verdict line ("Late: 17 days past promise") outranks everything below it.
- **Composition: Pass.** Header, filters and table share one left edge (16 px). Numbers are right-aligned. Every row draws its line on one shared time axis, with a continuous Today rule. The only containers are the table and the panel; there are no cards. When the panel opens, the columns it repeats (Carrier, Mode, ETA) drop out through container queries, so Customer stays readable (`1280-detail-open.png`).
- **Affordance: Pass.** Filters are segmented buttons with `aria-pressed`. Sort headers are buttons with `aria-sort`. Each row's ID is a real button. Status and drift are plain text with shapes and do not look clickable. The primary action ("Flag for follow-up") looks the same wherever it appears; once flagged it turns into a pressed secondary style.
- **Workflow: Pass.** Each state below was rendered:
  - loading skeleton: `1280-loading.png`, held with `?state=loading`
  - feed error with retry: `1280-error.png`, `360-error.png`
  - retry leading to loaded data: `1280-error-retry-success.png`
  - empty feed with an action: `1280-empty.png`
  - no results that names the active filters, with "Clear filters": `1280-no-results.png`
  - flag success with Undo, also announced politely: `1280-flag-success-toast.png`
  - an Exception row with a pending ETA, shown with a dashed line

  Filters, sort and the open shipment are mirrored in the URL. A scripted check deep-linked `?promise=late&mode=Ocean&open=SHP-26-1112`, which restored 14 of 200 rows with the panel open. Escape closed the panel, cleared `open` and returned focus to the row. Flags persisted across a reload.
- **Accessibility: Pass (automated plus keyboard), screen reader not tested.**
  - axe-core (wcag2a/aa, 21aa, 22aa, best-practice) reports zero violations in seven configurations: 1280, 1280 with the panel open, 1280 dark with the panel open, the 360 dialog, the 360 dark filters, the error state and no results. The first run found a missing main landmark and `role=dialog` on an `aside`; both were fixed and the checks re-run.
  - Keyboard (`kb.js`): every stop has a 2 px solid outline. The skip link jumps straight to the active row. Rows use a roving tabindex, so 200 rows are one Tab stop: Up/Down or J/K move between rows, Enter opens, F flags, Escape closes and / jumps to search. The focus shot (`1280-keyboard-focus.png`) shows the focused row with the panel following it.
  - At 360 the panel becomes a modal dialog. A scripted check confirmed that focus moves into it, 8 Tabs cycle inside it, and Escape returns focus to the originating row.
  - Reflow: scrollWidth is 320 at 320 and 640 at 640, so there is no sideways scroll.
  - Target size: the filter buttons are 30 px tall at desktop and 36 to 38 px at narrow.
  - Reduced motion: the panel's 180 ms slide and the skeleton pulse are removed (`1280-reduced-motion-detail.png` was captured 50 ms after the click and is fully drawn).
  - Status is never shown by color alone: there is a shape plus a word, plus a screen-reader label on the drift cell.
  - Text at 200%: not tested by zooming. The 640 and 360 renders stand in for it, since sizes are in px and browser zoom reflows to those widths.
- **Responsiveness: Pass.** I inspected 360, 768 and 1280.
  - At 360 the table becomes a two-column list with a compact promise line, the Promise filter stays visible as a 4-up control, and the other filters go behind "More filters" (`360.png`, `360-filters-open.png`, `360-dark.png`, `360-detail-dialog.png`).
  - At 768 the list sits beside a non-modal panel (`768.png`).
  - Light and dark were both checked.
- **Content: Pass.** All 200 rows are generated, deterministic **representative data**, and the header says "Representative data, not live". The ports and cities are real. Customers and carriers are invented. The flag says it is "saved on this device", so the page does not claim a server action. Terms are used consistently: promise, ETA, flag.
- **Engineering: Pass.**
  - The page is one self-contained 137 KB HTML file with no dependencies at runtime.
  - Rendering produced no page errors, and no run requested anything outside file:// or data:.
  - Fonts are embedded as base64 woff2. A loaded-faces check confirmed Plex Cond 400 and 600 and Plex Mono 400.

## Identity

- **System fidelity: Not applicable.** This is greenfield work under Creative freedom. All colors, durations and fonts are semantic custom properties.
- **Distinctiveness: Pass.** The signature is the promise line: one time axis shared by every row and by the panel, so lateness reads as shape. It comes from the subject (the promised date is the contract) and needs no motion, so the reduced-motion version is identical.

  Tell scan of the build:
  - No gradients, cards, KPI tiles, eyebrows or middle-dot meta.
  - Lifecycle status is plain text with small glyphs, not pills.
  - Mono is used only for IDs, references and key hints.
  - The selected row uses a 3 px left inset, but always together with a fill and an underlined ID, so it is not the only marker.
  - Blue as the accent is a default. It is kept on purpose for interaction only, and the reason is stated in PLAN.md.
  - Pattern I tend to repeat: a toast at the bottom center. It is kept because it is the only place for Undo without moving the table.

## Polish

- **Craft: Pass, with small items open.**
  - Done: tabular figures in every column (Plex digits are all 540 units); non-breaking spaces in "+6 d", "12,000 kg" and "38 cartons"; the real minus sign for early drift; curly quotes in the no-results message; dates formatted in the user's locale with `Intl`; long customer names end in an ellipsis with a title; the long accented names Søndergaard Møbler, Café Ñandú and Małaszewicze render correctly.
  - Open: the 13 segmented filter buttons are 13 Tab stops. An arrow-key radio group would be quicker, and for now the skip link covers it. During loading, the filter counts show blank placeholders before they fill.

## Fonts

- IBM Plex Sans Condensed 400 and 600, and IBM Plex Mono 400. All are SIL OFL 1.1, fetched with `npm pack @fontsource/*`, latin subset, embedded as base64. That is 3 files, about 54 KB raw and about 72 KB encoded, with `font-display: swap`.
- The fallback faces use size-adjust and ascent overrides on local Arial Narrow, then Arial, Helvetica or Liberation Sans, then Consolas or Menlo for mono.
- `1280-fallback-fonts.png` was rendered with every @font-face removed. Layout, truncation and the line column hold.
- The macOS, Linux and Android fallbacks were not rendered.

## Verified
- Renders at 360, 768 and 1280 in light and dark, plus reduced motion and fonts blocked.
- Every data state, from loading to the flag toast.
- axe-core in seven configurations.
- Keyboard order and outlines.
- Modal focus containment, Escape and focus return at 360.
- URL deep link, flag persistence, and no external requests.

## Not verified
- Screen reader output (NVDA, VoiceOver).
- Copy to clipboard: not exercised, because file:// clipboard permission varies; the failure path shows a message.
- Fallback fonts on non-Windows platforms.
- Real 200% browser zoom.
- Safari and Firefox.
- Performance on low-end devices: with 200 rows it is not expected to be a problem, but it was not measured.

## Assumptions
- The data snapshot is fixed at 9 Dec 2026 14:00 UTC.
- Flags are stored locally.
- The error, empty and loading states are reachable with `?state=`, which stands in for a real feed.
- An ETA that is still pending sorts just below late shipments.
