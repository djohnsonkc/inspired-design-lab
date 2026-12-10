# GATE: Brask & Holm portfolio

Rendered with Playwright + Chromium from `file://` (index.html opened from disk) at 1280x800 and 390x844, light and dark (system preference emulated), plus 320 px, reduced motion, JavaScript off and root text at 200%. Screenshots are in `screenshots/`.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280 and 390 the first screen shows the house and the studio name; the line under the name says what the studio does and links to the walk-through (`*-first-screen.png`).
- **Hierarchy: Pass.** When blurred, the hero photo reads first, then the studio name, then the route photos with the plan. Hierarchy comes from size and width-axis contrast, not from color. Oak marks only position on the route and the two small section labels.
- **Composition: Pass.** Pacing follows the plan: entrance, then intro, then the long route (photo widths vary between full, inset and side), then a full-bleed pause, then asymmetric material pairs, then an even contact sheet, then quiet practice and contact sections. On phones the layout is recomposed: the plan is swapped for a sticky station bar, the material pairs stack with the detail photo inset, and the contact sheet drops to 3 columns (`390-*-full.png`).
- **Affordance: Pass.** Every photograph is a real link to its large file and shows a zoom-in cursor and an inset frame on hover. Nav and text links are underlined or plainly navigational. The theme toggle is a button with `aria-pressed`. Nothing that only gives information looks clickable.
- **Workflow: Pass.** Plan index links jump to stops, and `aria-current="step"` marks the active stop. Viewer checks: it opens on the clicked photo, Next and Previous wrap (15 to 1 checked), arrow keys and swipe work, Escape closes, and focus returns to the opener (checked: focus back on stop 04's link). The theme choice survives a reload (checked).
- **Accessibility: Pass, partly verified.** Contrast was calculated, not judged by eye: ink/paper 14.5:1 (light) and 14.9:1 (dark); secondary text 6.7 and 7.5; oak text 5.4 and 7.3; rules and UI borders 3.1 and 3.6. There is a skip link and real buttons and links. The Tab order was checked: skip link, wordmark, nav, theme, walk link, plan stops, and so on. Focus is visible as a 2 px oak `:focus-visible` outline (`1280-dark-viewer.png` shows it on Next). In the viewer, Tab cycles Close, Previous and Next (checked). Every photo has descriptive alt text, and the plan SVG is `role="img"` with a title. With text at 200% there is no horizontal overflow, and the sticky plan column scrolls internally. At 320 px there is no overflow. Viewer buttons are at least 44 px; nav targets are at least 24 px. Reduced motion was checked: the hero is shown unclipped and the title at its final width with no transition, and the route marker snaps to stops. Not verified: a screen-reader pass, and a full WCAG audit.
- **Responsiveness: Pass.** Checked at 1280, 390 and 320 in both themes, plus 1000 px breakpoint rules (CSS only, not rendered).
- **Content: Pass.** The footer states plainly that the studio, its people, its email and the house name are fictional, and that the photographs show a real house by an architect the source does not name, shown here as sample work. Photographer and license are credited. There are no metrics, awards, clients, testimonials, dates or dimensions. The email uses the reserved `.example` domain.
- **Engineering: Pass.** No console errors. 0 non-file network requests in all runs. There is no library: vanilla JS and CSS. The font is embedded as base64 because Chromium blocks `file://` font fetches; that problem was found in the first render and fixed. With JS off, all 30 images and links render and work as plain links (checked at 320).

**Identity**
- **System fidelity: N/A.** No existing system. Tokens are defined once on `:root` (color, motion durations, gutter).
- **Distinctiveness: Pass.** The signature is a scroll-driven route: an oak line draws itself along a schematic ground plan while a marker walks from stop to stop (`1280-*-route.png`), with a station bar on phones. The entrance opens the facade from a door-width slit as the studio name widens from Archivo's narrowest width to its widest (`1280-light-entrance-midway.png`). Both come from the subject itself: the architect's promenade and the plan drawing.

  Tell scan, re-run on the build:
  - Numbered 01–07: the route is a true sequence.
  - Contact-sheet frame numbers: these match the viewer's "Photograph n of 15".
  - The oak accent comes from the house's timber and has a single meaning.
  - One sans family is used for everything; its width axis is the concept.
  - Floor tells: none found.
  - Absent from the build: gradients, cards, pills, fade-up-on-scroll, hover-scale, middle-dot meta.
  - "Brask & Holm" with the ampersand in a lighter weight and secondary color is a mild "one word styled" tell. It is kept because it keeps the two partner names as the dominant mass.

**Polish**
- **Craft: Pass.** Curly apostrophes, tabular numbers in the index and counters, balanced heading wrap, an explicit transition property list (no `transition: all`), and every image has width and height. The plan now carries a visible "Schematic, not to scale" label.

## Verified
Renders at 1280, 390 and 320 in light and dark; the entrance mid-frame; reduced motion; JS off; 200% root text; the Tab order; the viewer's open, next, wrap, Escape, focus return and focus cycle; theme persistence; no external requests; no horizontal overflow; the embedded font loads (`document.fonts.check`).

## Not verified
- Screen readers (NVDA/VoiceOver).
- Safari and Firefox rendering, including `font-stretch` animation and `clip-path` transition support.
- Actual platform fallback fonts. The metric-override fallback is untested because the font is embedded and always loads.
- Real touch swipe on a device.
- Performance on a throttled connection.

## Assumptions
- Audience is private clients first, then peers.
- The single supplied house is presented as one featured project, with no invented second project.
- Stop order and the schematic plan are an interpretation of the photographs, not a survey.

## Budget
- Font: one 90 KB woff2 (about 120 KB as base64, inlined). The HTML is about 160 KB with the font inlined.
- Images: 15 photographs at 800 and 1600 px, plus a 2400 px hero, about 4.9 MB on disk. Below-the-fold images lazy-load.

## Suggestions beyond the deliverable
- Add a project index once more projects are photographed.
- Add AVIF/WebP variants.
