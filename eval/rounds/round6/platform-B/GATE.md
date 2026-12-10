# GATE — Tessel homepage

How I checked it: Playwright with Chromium, loading `index.html` over `file://`. I rendered 1280 and 390 in light and dark, plus 1024, 800, 640 at 2x (standing in for 200% zoom), and 320 with reduced motion. At each width I exercised all three map modes and the lineage explorer. I ran a scripted keyboard pass, computed contrast for every token pair, blocked the font files to see the fallback, and logged every network request. Screenshots are in `screenshots/`.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280 the headline, the two actions and the top of the map all sit above the fold (`1280-light-1-top.png`). At 390 the map starts on the second screen. The next step, "Follow the order", is the only filled button in the hero.
- **Hierarchy: Pass.** On a blurred view of the full-page render, the first three things you see are the headline, the map plate, and the "Bring one pipeline" close. In the map, the current stage, the offline part and the policy-enforcing parts each stand out from the rest.
- **Composition: Pass.** Every section shares the 1240 px wrap edges. The parts section breaks to full width on purpose: it is a white "sheet" holding a dense table. Pace changes with the content: spacious hero, dense map, calm legend list, dense table, interactive explorer, spacious close. One problem I found and fixed: the wires-section rule ran wider than the content, so it now uses a gradient line clipped to the content width.
- **Affordance: Pass.**
  - Map parts, mode buttons, step buttons, lineage items and part names in the table are all `<button>`. The legend and the policy band are not interactive and do not look clickable.
  - "Talk to an engineer" uses the same style and the same mailto target in the header and in the close.
  - The part-name buttons in the table look like underlined links but do an action ("show on map"). They are a deliberate secondary style.
- **Workflow: Pass.**
  - Follow mode moves by Previous/Next, by arrow keys, or by clicking a part. The last step is labelled "Next: Catalog".
  - Break mode has an "Everything running" empty state, a "Bring X back" button that returns focus to the part, and toggles off when you pick the same part again.
  - Policy mode switches the rule on the first time you open it, so the effect shows straight away (a fix I made after the 390 render put the toggle below the fold). The toggle then lets you compare on and off.
  - Lineage has an empty prompt, a selected state described in words, and "Clear selection".
  - Choosing a part in the table switches to Follow mode, scrolls to the map and focuses that part.
- **Accessibility: Pass on what I checked; screen readers not tested.**
  - Contrast (computed): text pairs in light are 5.4–16.4:1 and in dark 4.76–14.6:1. The lowest is cobalt text on its tint in dark, at 4.76.
  - Non-text contrast: node borders are 13–16:1. I raised the theme toggle and lineage item borders from the 1.8:1 rule colour to the muted colour (more than 6:1).
  - Keyboard: tab order is logical (skip link, brand, nav, theme, CTA, hero actions, modes, then parts). Arrow keys move the stage. Map parts have a focus ring in ink that looks different from the cobalt "current stage" ring, which I fixed after seeing them merge in `1280-keyboard-focus.png`.
  - Reflow: no horizontal scroll at 320 or 390, and none at 640 px at 2x. On phones the record code block scrolls sideways inside itself to keep its columns aligned, and the block is focusable.
  - Motion: the entrance runs about 3.5 s, under the 5 s limit in SC 2.2.2. Reduced motion removes the drawing, the travel and the pulses, and hides "Replay" (`320-reduced-map.png`).
  - Targets are at least 44 px for modes, steps, parts and lineage items. Inline text links are at least 32 px.
  - Status is never shown by colour alone: each state has a text label ("Offline", "Stale", "Masks") and a glyph shape.
- **Responsiveness: Pass.**
  - Above 1000 px the map is horizontal.
  - From 761 to 1000 px it becomes a vertical spine with the readout sticky beside it (`w800.png`). I added this after the 800 render showed part names breaking mid-word.
  - At 760 px and below it is a single column. On phones, the table turns into stacked lists with a label on each cell.
  - I checked both themes at both deliverable widths.
- **Content: Pass.** The product, the order, the values and the addresses are fictional, and the page says so twice: under the map, and in the footer. There are no logos, testimonials, usage numbers or ratings. Contact is a mailto to a `.example` address, with no fake form. Part names are used the same way everywhere (Connect, Log, Lake, Transform, Query, Serve, Catalog).
- **Engineering: Pass.**
  - No console errors after I removed a font preload that Chromium rejects under `file://` (CORS).
  - Zero network requests at runtime.
  - No libraries: plain HTML, CSS and JS.
  - Fonts are self-hosted: about 120 KB of OFL woff2 files.

**Identity**
- **System fidelity: not applicable.** This is greenfield work, so the policy was Creative freedom. The tokens are defined in `site.css :root`.
- **Distinctiveness: Pass.** The signature moment is the live map. It has three kinds of wire, a record that travels and changes shape, failures that spread along the wires, and a policy that follows lineage. It comes from how the platform actually works, not from decoration, and it suits the Showpiece ambition. Tell scan:
  - Avoided: gradient or glow hero, stats hero, icon-tile feature grid, logos, eyebrow labels on every heading, decorative mono, an arrow on every link, fade-up on every section, hover lift on every card.
  - Justified: dark mode is a "blueprint" palette with its own signal colours, for engineers reading at night. The three-item "wires" list is a real legend using the map's own line styles. Stage numbers appear because the stages really are a sequence. Mono is used only for code, data and paths.
  - Checked for my own habits: no italic accent word, no middle-dot meta lines.

**Polish**
- **Craft: Pass, with notes.**
  - Body text uses curly quotes and the ellipsis character. Headings use `text-wrap: balance`.
  - Transitions name their properties (no `transition: all`), and animation is limited to transform and opacity, plus SVG point positions driven by requestAnimationFrame.
  - I fixed a record dot that stayed visible outside the plate in Break and Policy modes.
  - The arrowheads are always ink-coloured, even on amber "stale" wires. That is a minor inconsistency.

## Verified
- Renders at 1280 and 390 in light and dark: hero, all three map modes, a mid-journey stage, lineage selected, full page. Also 1024, 800, 640 at 2x, and 320 with reduced motion.
- Scripted keyboard pass: tab order, Enter and Space on parts, arrow keys, focus returning after restore.
- Fonts load (`document.fonts` statuses). The fallback renders when the woff2 files are blocked.
- Zero external requests. Page width equals viewport width at every tested size.
- Contrast for every token pair in both themes (computed by formula, not measured on screen).

## Not verified
- Screen readers (NVDA, VoiceOver).
- Real browser text-only zoom: I approximated it with a 2x viewport and a root font-size of 200%.
- Safari and Firefox rendering. `color-mix()` and `text-wrap` would degrade gracefully, but I did not check.
- Platform fallback fonts other than the Windows Arial path. Without Archivo the expanded display width is lost (`1280-fallback-font.png`): the layout holds, but the drawing title-block character goes.
- Touch interaction on real devices.

## Assumptions
- Product name, part list, the sample order, failure behaviours and the policy example are my inventions, labelled illustrative on the page.
- Contact by email is the right next step; there is no sign-up flow to fake.

## Suggestions beyond the deliverable
- Let a visitor fail two parts at once, or replay a backlog after recovery.
- On phones, keep the lineage readout visible (a sticky summary) while the column list scrolls.
- Reflect the map mode and stage in the URL so a specific state can be linked.
