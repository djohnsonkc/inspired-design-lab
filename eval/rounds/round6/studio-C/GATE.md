# GATE: Hollis Ferm Architects portfolio

How it was checked: rendered `index.html` from disk in headless Chromium through Playwright. Widths 320, 390 and 1280; light and dark (system `prefers-color-scheme`, plus the saved toggle); `prefers-reduced-motion: reduce`; scripted keyboard pass; 200% root text size. The screenshots are in `screenshots/`. Contrast was calculated from the token hex values. I did not use a contrast tool on the rendered pixels.

## Quality gate

**Foundation**
- **Purpose: Pass.** The first screen at 390 and 1280 shows the studio name, a one-line statement of how the studio works and a photo of built work (`*-first-screen.png`). "Work" in the nav and the inline "the Lake House" link both lead to the project.
- **Hierarchy: Pass.** Blurring the 1280 render, the first three things you see are: the name, the facade photo, then the statement. On the walk it's the photo, the station title and then the plan, with the oak marker on the current room. Type levels are display 125% width, station titles 112%, body 100% and annotation 62-70% caps, and none of them get confused with each other.
- **Composition: Pass.** I used one 12-column grid with four main edges. Station layouts change on purpose (wide, side, tall portrait, offset, end) to fit each photo, and the sequence goes from wide to close to wide (`1280-light-full.png`). Breaks: the hero and station photos bleed to the edge only at 390, which is deliberate.
- **Affordance: Pass.** Photos are real buttons with a "View full" tag on hover and focus, and they open a zoom cursor viewer. Plan stops are real links. The project index rows are plain text, not links, except Lake House, which jumps to its section. Status is shown with a shape and text, not colour alone.
- **Workflow: Pass.** The plan always shows where you are on the walk (number, name and highlighted room, plus "Stop N of 8" at 390). Plan links jump to their stations. Checked with a script: pressing Enter on stop 5 went to `#s5` and the plan updated to "Living room". The viewer opens with focus on Close, keeps Tab inside, closes with Escape and returns focus to the photo you opened it from. The theme choice is saved and comes back after a reload.
- **Accessibility: Pass, with limits.** Calculated contrast. Light theme: ink 14.0:1, secondary text 6.5:1, oak accent 6.0:1, toggle border 3.6:1. Dark theme: ink 14.1:1, secondary 7.6:1, oak 7.9:1, toggle border 3.6:1. Viewer caption 11.0:1. I checked focus visibility in `1280-light-focus-nav.png`. Tab order is logical: skip link, nav, theme toggle, plan stops 1-8, then the photos in order. 320 px: no horizontal scroll. 200% text at 390 and 1280: no horizontal scroll. Targets in the header and toggle are 44 px tall. Every photo has written alt text, and headings go in order h1 > h2 > h3. In the 390 sticky bar, the plan stops are too small to tap, so there they are taken out of the tab order and hidden from assistive tech (the stations follow in the page). **Not verified:** a screen reader pass and touch on a real device.
- **Responsiveness: Pass.** At 390 the layout is rearranged rather than shrunk. The name splits onto two lines and is sized to the column. The plan becomes a sticky bar with a mini plan and the station name. Photos go full-bleed. The index table turns into stacked rows. The email breaks after "@" and nowhere else. I checked both themes at both widths.
- **Content: Pass.** The studio and its projects are fictional, and the footer says so. It also says the photographed house is real and was not designed by the fictional studio. The plan says it is a sketch drawn from the photos, not the built plan. There are no awards, clients, quotes or statistics. Only the Lake House is shown with photos; the other projects are a text-only list, with a caption saying so.
- **Engineering: Pass.** Everything runs from local files: one HTML file with the font embedded as base64 and images in `assets/img/`. Network requests outside `file:`/`data:` in all four renders: none. No console errors. No libraries.

**Identity**
- **System fidelity: Not applicable.** This is greenfield work under creative freedom. The tokens are defined once on `:root` and redefined for dark mode.
- **Distinctiveness: Pass.** The main feature is a schematic plan that follows the reader. As you scroll, the route draws in oak and the current room fills, and every stop is a link. It comes from how architects explain a house. A pocket-door entrance for the hero photo supports it (`1280-light-entrance-at-450ms.png`). With reduced motion, the door panels are not rendered (`display: none`) and the route is complete straight away, but the plan still updates (checked: segment offset was 0 after 150 ms). Tell re-scan below.

**Polish**
- **Craft: Needs work (minor).**
  - Station numbers use tabular figures.
  - Headings use `text-wrap: balance`.
  - No `transition: all` anywhere.
  - Motion uses transform and opacity, with two exceptions: the route draw animates `stroke-dashoffset` and the room fill animates `fill`. Both are small SVG paints.
  - Straight apostrophes remain in a few strings, such as "Water's edge" and "kitchen's". It's a small polish item that I left as is.

## Tell re-scan (built page)
- **Floor:** none found. Contrast, focus, names, reflow, viewer exit, real links and the disclosed fictional content were all checked as listed above.
- **Reflex, kept with reasons:**
  - Numbered markers 01-08: the walk is a real sequence, and the numbers match the plan.
  - Condensed caps labels: used only for drawing annotations and fact labels. They are not an eyebrow above every heading.
  - One accent on neutrals: keeps the photo colours accurate.
- **Reflex, avoided:**
  - Cream and serif: the background is cool concrete grey, and the type is one width-variable sans.
  - No fade-up on sections.
  - No hover lift.
  - No email sign-up.
  - No stat hero.
- **Element check:**
  - The "Close up" section stays because it shows the materials at the scale of a hand.
  - The practice list ("Few materials / One view per room / Structure on show") is a list with rules because it states the method. It is not a three-card row.
  - Removed nothing further.

## Verified
- Renders at 320, 390 and 1280, in light and dark, through the system preference and the saved toggle.
- First-screen, walk and full-page screenshots.
- Keyboard tab order, the plan-link jump, and the viewer: open, Tab containment, Escape, focus return.
- Reduced motion, measured: the door panels are not rendered and the route is complete straight away.
- No horizontal overflow at 320 and 390, or at 200% text size.
- No network requests or console errors.
- The embedded font loads (`document.fonts.check` true).

## Not verified
- Screen reader output.
- Real touch devices.
- Safari and Firefox.
- The fallback font: Arial with metric overrides was never rendered with the web font blocked.
- Performance on a throttled connection (LCP, CLS, long tasks). Images are sized and below-the-fold ones lazy-load, but nothing was measured. Total image payload on disk is 5.6 MB across 960 and 1800 webp plus a 1600 jpg fallback, and a visitor downloads only one size of each.
- Scroll-linked behaviour is checked only at fixed scroll positions, not while scrolling continuously.

## Assumptions
- The audience is prospective private clients and peers.
- "No network at runtime" applies to opening the page from disk, so the font is embedded rather than linked; a linked font is blocked by CORS on `file://`.
- The contact email uses the reserved `.example` domain.
