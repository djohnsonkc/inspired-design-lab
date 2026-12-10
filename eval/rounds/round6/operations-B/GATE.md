# GATE: Grid operations console

Rendered in headless Chromium (Playwright) from `index.html` over `file://`, at 1280×800 and 390×844, light and dark, plus 320×700 and 640×400. Screenshots are in `screenshots/`. Interaction checks were scripted (keyboard, dialog, operate flow, note validation, freeze, new incident, reduced motion, fonts blocked). No network requests were made at runtime (every request was logged; all were `file:`). Console errors: none.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280 the first screen shows the unacknowledged P1 rows (tinted, with "Unacknowledged" in bold), the whole network with Harlan in red as de-energized, and the incident's highlighted next step with its primary button (`desktop-1280-light.png`). The header gives load not served and customers out in red only while they are non-zero.
- **Hierarchy: Pass.** Squint test on `desktop-1280-light.png`: the first three things seen are the tinted P1/P2 rows, the dark single-line diagram, and the teal "Acknowledge linked" button. Equipment is neutral grey/ink; color only appears on abnormal items and the primary action. Type levels: 16/700 panel titles and incident title, 14 body, 12–13 secondary; no display sizes.
- **Composition: Pass.** Three columns follow notice → locate → act; the map column is widest. Panels are separated by 1px rules and surface tone, with no cards or shadows except the modal. The legend stays because supervisors and new operators need the breaker, tag and lockout symbols; the inspector stays because it holds controls.
- **Affordance: Pass.** Breakers and substations on the map are real `<button>`s laid over the SVG, with 26px hit areas and hover and selected states. Priority marks and status words are plain text. Operating a breaker looks the same everywhere: a secondary button labeled "Close CB-1151B…", which opens the same dialog. There is one primary button per decision (the next plan step, or Acknowledge in the inspector).
- **Workflow: Pass.** Verified end to end in Chromium:
  - Select an alarm and its equipment is ringed on the map.
  - Operate CB-1151B: select, a 30 s execute window with a countdown, then execute with a pending state. Harlan re-energizes from topology, load not served goes 142 → 0 MW, the plan step completes automatically, the incident becomes Restored, the "bus dead" alarm returns to normal, and a log entry plus an EMS event are written (`desktop-1280-light-restored.png`).
  - The predicted effect is computed before you execute. Opening CB-2231A predicts and then causes the 115 kV island to collapse (`desktop-1280-light-open-impact.png`, `desktop-1280-light-island-collapse.png`).
  - Blocked states explain themselves: the DNO tag (permission, `desktop-1280-light-tagged-breaker.png`) and the 86 lockout (`desktop-1280-light-lockout-blocked.png`).
  - An empty note gives an inline error and focuses the field. No-results filtering has a "Show all alarms" recovery (`desktop-1280-light-empty-filter.png`). Freezing the tape holds new alarms and counts them. "Open incident" from an alarm creates INC-1208 with its own plan.
  - States in code but not rendered in a screenshot: the connecting skeleton (shown for 650 ms at boot), RTU stale telemetry and the "select failed: RTU not responding" error (both arrive with the simulated Dunmore comm-fail alarm in the live feed), and the select timeout after 30 s.
- **Accessibility: Pass with limits.**
  - Contrast: token ratios were computed for both themes against every surface they sit on, and all pass (text 4.5:1 or more, UI boundaries and lines 3:1 or more). The first pass failed two light tokens: P2 orange (3.97) and the strong rule (2.84). Both were fixed.
  - Focus: every Tab stop in the first 22 has a 2px solid outline. The operate dialog moves focus in, keeps it inside (checked after 4 Tabs), closes on Escape and returns focus to the button that opened it.
  - Tabs: the narrow-width tabs use the tablist pattern with arrow, Home and End keys.
  - Reflow: no horizontal page scroll at 320 or at 640×400 (1280 at 200% zoom). The diagram pans inside its own region below 1100 px, under the two-dimensional exception.
  - Target size: map controls 26px, header icon buttons 40px on phones.
  - Motion: reduced motion removes the drain animation and counters; checked that state is final immediately. The live feed can be frozen. The only auto-moving content is the skeleton pulse under 1 s and the value updates.
  - Not verified: a screen reader pass (none available).
- **Responsiveness: Pass.** At 390 the header recomposes into two rows (labels on the icon buttons are visually hidden but still named). Sticky tabs Alarms (n) / Network / Incidents (n) replace the columns. The Network tab opens scrolled to the de-energized area. Tapping an alarm switches to Network, scrolls to the equipment and focuses the details (`mobile-390-light-alarm-located.png`). Dark theme checked at both widths.
- **Content: Pass.** Every figure is labeled as a simulated training scenario in the header. Station names, line numbers and crews are invented. No claims, logos or metrics about a real utility. Terms are consistent: acknowledge, de-energized, load not served, DNO tag, lockout.
- **Engineering: Pass.** Vanilla HTML, CSS and JS, with no libraries. The five woff2 fonts (about 57 KB, OFL, license files included) are self-hosted. No build step.

**Identity**
- **System fidelity: Not applicable.** Greenfield, Creative freedom. The language is expressed as CSS custom properties.
- **Distinctiveness: Pass.**
  - The look comes from control-room practice (high-performance-HMI greys, filled/hollow breakers, line weight by kV, SOE tape with millisecond stamps), not from a dashboard template.
  - Signature moment: live topology. Energization is computed from sources through closed breakers, with island collapse when generation is short. The stroke drains or flows in a wave ordered by electrical distance (`desktop-1280-light-restoring-anim.png`; frame sheet checked during the build).
  - Reduced-motion version: instant.

**Polish**
- **Craft: Pass, two small items open.** Tabular figures everywhere. Mono is used only for point tags, line numbers and times. Transitions list their properties, with no `transition: all`. Open items:
  - The line-drain uses `stroke-dashoffset` on about 36 short SVG paths, not transform or opacity. I kept it because it is the clearest way to show direction of supply, and it rendered smoothly.
  - Generator symbols stay solid when their island collapses (minor).

## Tell scan of what was built
- Floor: none found.
  - Contrast fixed.
  - Every control is a real button.
  - No `href="#"`.
  - Every action gives feedback: pending spinners, toasts in a polite live region, log entries.
  - Dialog pattern complete.
  - Fonts are shipped with the page, and the fallback was checked with the fonts blocked (Arial metric override, layout holds).
- Reflex, each kept with a reason:
  - Dark theme: a considered night-desk palette for dimmed rooms, no glows.
  - Mono labels: functional disambiguation of tags.
  - Colored row tint for unacknowledged alarms: paired with a shape mark and the word "Unacknowledged".
  - The 1–5 numbering in the plan is a real sequence (a switching order).
  - Not present: four KPI tiles, cards, gradient, or centered layout.
- Finish:
  - Ellipsis used on "Close CB-1151B…" and the pending labels.
  - En dash in line names.
  - Non-breaking units were not systematically applied (minor).

## Verified
Chromium renders at 390/1280 in light and dark, plus 320 and 640×400. Keyboard Tab order and focus styles. Dialog focus trap, Escape and return. The operate, restore, island-collapse, blocked, empty, note-validation, freeze and new-incident flows. Reduced motion. Font loading (`document.fonts.check` true) and the fonts-blocked fallback. Token contrast by calculation. No runtime network requests.

## Not verified
- Screen readers.
- Firefox and Safari.
- Real touch devices.
- Platform fallback fonts on macOS and Linux (only Windows Arial was rendered).
- Long-session performance of the live feed over hours.
- Text-only zoom at 200% (Firefox setting). Browser zoom was covered by the reflow test, but the px-based type was not tested under text-only zoom.

## Assumptions
- Desktop control desk is primary and phone is a monitoring view.
- Breaker control is available on phone too, behind the same two-step dialog.
- The North American alarm-priority color order is used.
- One operator desk ("Desk 2") is the actor.
