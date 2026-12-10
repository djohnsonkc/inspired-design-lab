# Quality gate: Shipments desk

Built: `index.html` (one file, about 173 KB, fonts embedded, no external requests). Checked in Chromium (Playwright 1.65.2) through the shared capture tools, axe-core 4, and short Playwright scripts kept in the temp folder.

Evidence key: screenshots are in `screenshots/`. "axe" means axe-core with WCAG 2.0/2.1/2.2 A and AA plus best-practice rules.

## Foundation

- **Purpose: Pass.** At 1280 (`1280.png`) the first screen shows the status filter with counts (Exception 10 stands out in red) and a table sorted with exceptions first, ordered by days late. Next step is clear: open a row. At 360 (`360.png`) the same order holds: status counts, then rows with ID, route, journey and ETA.
- **Hierarchy: Pass.** Squint order on `1280.png`: the red exception band at the top of the table, the status counts, then the column of journey tracks. Size and weight carry the panel (20 px ID, 16 px route, 13 px labels); color is reserved for status and action.
- **Composition: Pass, one criterion missed.** Table is full-bleed with a single 16 px left edge shared by title, filters, first column and footer; numbers right-aligned. With the panel open, Reference and Weight, then Mode, drop out through a container query so no column is clipped (`1280-detail-open.png`); an earlier build clipped Slip and was fixed. Miss: the plan's criterion of 25 visible rows at 1280 was not met; 19 rows show at 1280 by 800. The criterion was set too high for an 800 px tall viewport with three bands of controls; row height (31 px) was kept for scan comfort.
- **Affordance: Pass.** Row IDs are real buttons (underline on hover, aria-current when open); whole rows are clickable for the mouse. Sort headers are buttons with an arrow and aria-sort. Status labels are plain text with a shape, never button-like. One primary filled button per context (Add note, Try again).
- **Workflow: Pass.** Filters, sort and the open shipment are written to the URL hash and restored on load. States rendered: loading skeleton with disabled controls (`1280-loading.png`, `360-loading.png`), load error with retry (`1280-error.png`, `360-error.png`), empty workspace (`1280-empty.png`), no results with the active filters named and a Clear filters action (`1280-no-results.png`), filtered (`1280-filtered-late-ocean.png`), note validation error (`1280-note-error.png`), note pending with delayed spinner (`1280-note-pending.png`), note added (`1280-note-added.png`). Missing values render as words: "Unassigned" carrier, "Not declared" weight, customs "n/a, not required for a domestic move". Long strings truncate with a title in the table and wrap in the panel ("Saint-Jean-sur-Richelieu", "Pinecrest Logistics Transport Services", a 43-character reference). The note is honestly labeled as kept in the tab for the session, since there is no server; "Check again" in the empty state reloads the sample.
- **Accessibility: Pass (automated plus keyboard), screen reader not tested.** axe: 0 violations at 1280 light, 1280 dark and 360 with the panel closed, and 0 at 1280 light, 1280 dark, 360 light and 360 dark with the panel open and the note error showing (an earlier run flagged `role="dialog"` on an `aside`; changed to a `div`). Keyboard (`kb.js` and a focus script): order is skip link, theme, search, six status buttons, four selects, Late only, ten sort buttons, then one row button (roving tabindex, so 200 rows cost one Tab stop); every stop shows a 2 px outline via `:focus-visible`. Arrow keys, Home, End, J and K move between rows; Enter opens; / focuses search; Escape closes and returns focus to the row (verified). Below 1100 px the panel is a modal sheet: the header, table and skip link are `inert`, focus moves to the heading and cycles only through the panel's controls (verified at 360). Targets: smallest is the row ID button at 86 by 25 (above 24); phone controls are 40 px tall. Status is shape plus word everywhere; the journey track has a text equivalent ("Stage 4 of 6, arrived"). Contrast is covered by axe's color-contrast rule in both themes; tinted exception box and selected row were included in the open-panel runs. Text resize to 200% was not specifically tested.
- **Responsiveness: Pass.** 360 (`360.png`, `360-filters-open.png`, `360-detail-sheet.png`, `360-dark.png`): the table is recomposed to three columns (ID with route beneath, track with status beneath, ETA with slip beneath), status filters become a 2 by 3 grid, other filters sit behind a "Filters" disclosure that shows its active count. 1024 (`1024-detail-sheet.png`): panel becomes a sheet over a dimmed table. scrollWidth equals viewport at 320 and 640 (`kb.js`). A bug where visually hidden text made the document 6347 px tall at 1280 was found from a screenshot and fixed; document height is now 800 at 1280 by 800.
- **Content: Pass.** Header says "Sample data, generated for this prototype"; the footer says companies and carriers are fictional and ports are real. No metrics or claims beyond the sample. Container numbers follow ISO 6346 with a valid check digit; air waybills carry a mod 7 check digit. Terms are consistent (Exception, At customs, Slip, ETA) across filter, table and panel.
- **Engineering: Pass.** No dependencies at runtime; fonts from @fontsource (OFL) embedded. No page errors and no requests outside file: or data: reported by the capture tool on any of 23 captures. Only `transform` and `opacity` animate; transitions list their properties (no `transition: all`).

## Identity

- **System fidelity: not applicable.** Greenfield, Creative freedom; tokens are CSS custom properties for color, radius and motion durations.
- **Distinctiveness: Pass.** Signature: the journey track. Each row shows the stage reached and its status color; the panel unrolls the same track vertically with actual and planned times and red "now" dates for slipped stages (`1280-detail-open.png`, `1280-keyboard-row-focus.png`). On first open the panel slides 24 px (200 ms) and the track fill draws down to the current stage (420 ms); stepping with J or K swaps instantly. Reduced motion: panel and fill appear without motion with the same content (`1280-reduced-motion-detail.png`). It is noticeable at Balanced and it comes from the subject. Tell scan on the build: no gradients, no cards, no KPI tiles (the status filter is the summary), no eyebrows, no middle-dot meta, no arrow-suffixed buttons, no hover lift. Reflex items present with reasons: blue as the action color (status already uses five hues; see plan); a red-tinted box for the exception (it carries the reason and next step, the one place a surface earns its place); monospace limited to identifiers people transcribe. Dark theme is re-tuned per token, not inverted (`1280-dark.png`, `1280-dark-detail.png`). Repeated-pattern check: avoided the condensed-plus-mono "terminal" look by keeping mono off labels and headers.

## Polish

- **Craft: Pass, with notes.** Tabular figures throughout; non-breaking space in "+14 d" and "kg" values; curly quotes in the no-results message; the loading and pending messages use a single ellipsis character. Spacing is tight within groups and looser between filter bands and panel sections. Notes: the 1280 status row reads slightly sparse to the right of Delivered; dates use the user's locale, so screenshots show en-US formats.

## Type and fonts

- Barlow Semi Condensed 400/500/600 and IBM Plex Mono 400, SIL OFL 1.1, Latin subset, base64 woff2 in the file: 4 files, about 82 KB before encoding. `font-display: swap`.
- Fallbacks: a local Arial Narrow face with size-adjust 102% (measured against Barlow in Chromium on this machine), then Roboto Condensed, Arial Narrow, Arial; mono falls back to a size-adjusted Consolas face, then ui-monospace, Menlo.
- `1280-fallback-fonts.png` (all web fonts removed): layout holds, nothing reflows or clips; Arial Narrow keeps the narrow width that lets the columns fit. Fallbacks on macOS, Android and Linux were not rendered: **Not verified**.

## Verified

Rendered at 360, 1024 and 1280; light and dark; reduced motion; fonts blocked; loading, error, empty, no results, filtered, detail open, modal sheet, note error, pending and added; keyboard order and roving focus; modal containment and Escape focus return; axe in seven configurations; 320 and 640 reflow; no external requests.

## Not verified

Screen reader output (no screen reader available); text resize to 200%; touch on a real device; Safari and Firefox; fallback fonts on non-Windows platforms; performance on a slow device (200 rows render at once without virtualization, instant in Chromium here); animation timing was judged from code and the end state, not from a recording.

## Assumptions

Audience is logistics analysts on desktop with a phone as secondary; the data is client-side sample data; "as of" is fixed at 10 Dec 2026 09:00; notes live only in the tab.

## Suggestions beyond the brief (not built)

Saved views; bulk actions on selected rows (assign, export); CSV export; column chooser; a date window filter on booking date.
