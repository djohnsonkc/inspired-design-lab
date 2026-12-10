# GATE — Switchyard homepage

Rendered with Playwright + Chromium from `file://` at 390x844 and 1280x800, light and dark, plus 320 px and a 200% text override. Screenshots are in `screenshots/`. Interaction checks were scripted (keyboard focus + Enter, clicks, URL, localStorage, reduced motion) and their console output read. No screen reader was used.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280x800 the headline, the two-line "Try it" instruction and the whole route panel with a lit route are visible without scrolling (`1280-light-fold.png`, `1280-dark-fold.png`). At 390 the headline, instruction and presets fit the first screen and the panel begins below them (`390-light-fold.png`).
- **Hierarchy: Pass.** Blur test on the 1280 fold: the headline, the amber route, then the active "Dashboards" node. Section heads step down clearly (62 / 52 / 34 / 20 px condensed). The amber route and the one primary button are the only saturated areas.
- **Composition: Pass.** One 1232 px wrap with shared left edge for hero, panel, signals, timetable and walkthrough. Hero and section heads use the same 7/5 split. Pacing: dense panel, quieter signals line, dense table, then a short close. On phones the panel is recomposed vertically (stages top to bottom, lanes across), not shrunk.
- **Affordance: Pass.** Node buttons, presets, incident buttons and stage buttons are real `<button>`s with borders and hover/pressed states; lamps, stops and legend swatches are not interactive and do not look like controls. Pressed states use `aria-pressed`; current stage uses `aria-current="step"`.
- **Workflow: Pass.** States implemented and seen in renders or console output: route set (preset and custom), entrance pressed (dashed border + "Entrance" tag, `1280-light-entrance-pressed.png`), entrance cancelled (press again or Escape; implemented, not exercised by the script), no-track error with reason and the previous route kept ("No track from Dashboards to Orders DB. Data only runs toward Serve…"), each stage active, first/last stage (Previous/Next disabled), all-clear vs each incident (`1280-light-incident-rename.png`, `390-dark-incident-nulls.png`). The route is written to `?route=` and restored on load (`route=pay.fstore` observed). Timetable "Show on panel" sets the route and moves focus to the panel heading.
- **Accessibility: Pass with limits.** Skip link first in tab order; tab order observed: skip, wordmark, nav, theme, walkthrough, presets, nodes. `:focus-visible` outline seen on a node (`1280-light-entrance-pressed.png`). Node buttons carry descriptive `aria-label`s (stage n of m, entrance/exit role); route changes announce through a polite status region. Contrast computed from tokens: lowest text pair 4.72:1 (white on lamp amber, light), muted text ≥5.84:1, idle track ≥3.27:1, lit route ≥3.42:1, signal lamps ≥4.74:1, all in both themes. Held/clear never by color alone (word plus round vs square lamp). Targets ≥40 px. Reflow: 320 px gives scrollWidth 320; with 200% text at 320 px, scrollWidth still 320. Screen reader not tested; WCAG conformance not claimed.
- **Responsiveness: Pass.** 390 and 1280 in both themes, 320 checked for overflow. Header compresses to wordmark, theme icon and "Walkthrough" (accessible name kept as "Request a walkthrough"); timetable becomes labeled stacked rows. Widths between 720 and 960 not screenshotted: **Not verified**.
- **Content: Pass.** Product is fictional and the footer says so. No logos, testimonials, ratings or usage numbers. Records are labeled "Representative record"; timetable is captioned "Example configuration". Source names are generic (Postgres is named only as a database type).
- **Engineering: Pass.** No dependencies; vanilla JS + SVG. Zero console errors or warnings and zero non-`file:` requests in all four renders. Fonts are self-hosted woff2 (8 files, ~176 KB, `font-display: swap`); preload links were removed because they fail CORS on `file://`. Load/CLS performance on a throttled profile: **Not verified**.

**Identity**
- **System fidelity: N/A.** Greenfield, Creative freedom; tokens are defined once on `:root` with dark overrides.
- **Distinctiveness: Pass.** The signature, an entrance–exit route panel from signal-box interlocking, comes from how the product works, and the same signal vocabulary carries into the Signals section. Reflex tells checked: dark tinted near-black (justified as signal-panel enamel, with an equally designed light theme); uppercase tracked labels limited to real panel/column/table labels; numbered markers only on route stages, which are a real sequence; mono only for records, paths and asset names (functional). No gradients, glass, card grids, stat hero, fade-up reveals, email capture or "Get started".
- **Self-repetition check:** amber-on-dark plus a condensed face is a pairing this skill could reach for elsewhere; here it is tied to route lamps and rail signage, and the light theme (enamel grey-green) does not lean on it.

**Polish**
- **Craft: Pass with notes.** Curly quotes and ellipsis used; tabular numerals in stage counters; balanced heading wrap; transitions name properties explicitly (no `transition: all`). The lit-route draw-in animates `stroke-dashoffset` (not transform/opacity) for ≈700 ms once per route set; accepted as a small SVG cost. Record highlight marks only the first line of a nested object that is new.

## Motion

- **Entrance:** first visit per session runs a 650 ms lamp test, then the route draws in and the record travels it once (ends ≈4.7 s after load, never loops, so no pause control is required under SC 2.2.2). Controls are usable throughout; any input interrupts. Timeline traced by polling the active stage every 500 ms (Orders DB → … → Dashboards by 4.5 s).
- **Reduced motion: Pass (verified with `reducedMotion: 'reduce'`).** No lamp test, no draw-in (`strokeDasharray` empty), record stays at stage 1 and moves only when stepped (two Next presses → Lakehouse). `1280-dark-reduced-motion.png`.
- Smoothness of the animation itself was judged from mid-run stills only; frame rate on a mid-range device: **Not verified**.

## Hand-off

- **Decisions traced to the brief:** "explains how its parts connect" → the hero is the platform's own route diagram, operable; "interactive visuals" → entrance–exit routing, stage stepping with changing records, catalog lineage, incident signals; "Showpiece" → the panel is the centerpiece with an orchestrated first arrival.
- **Borrowed:** no references were supplied. The organizing idea is borrowed from the subject of signal-box entrance–exit panels (principle: choose two ends, the system sets and locks the path, signals protect sections), not from any website.
- **Assumptions:** product name "Switchyard" and all its parts, data and schedules; audiences are data/platform engineers, analytics leads and technical buyers; the one conversion is a walkthrough request by email (`mailto:walkthrough@switchyard.example`), since a form that did nothing would be dishonest.
- **Suggestions beyond the deliverable:** real docs and pricing pages to link from the nav; a shareable "my route" link button (the URL already holds the route); real connector catalogue once integrations are confirmed.
- **Verified:** renders listed above, keyboard activation of nodes, custom route, no-track errors, incidents, theme toggle + persistence across reload, URL restore, reduced motion, 320 px and 200% text reflow, token contrast math, zero runtime network requests.
- **Not verified:** entrance cancel by Escape or second press (code only), screen reader output, 720–960 px widths, Safari/Firefox, platform font fallbacks (only Chromium on Windows with the web fonts loaded), throttled performance metrics.
