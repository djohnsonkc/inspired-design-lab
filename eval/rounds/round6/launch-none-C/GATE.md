# GATE: Arden One launch page

Rendered with Playwright and Chromium, from `file://`, at 320, 390 and 1280 px wide, with light and dark colour schemes, reduced motion, JavaScript turned off, the web font blocked, and root text at 200%. Screenshots are in `screenshots/`. Every check below was done on those renders or by scripted interaction, unless it is marked Not verified.

## Quality gate

**Foundation**
- **Purpose: Pass.** Before any scroll, the first screen shows the product drawing, its name, "Turn the world down.", a one-line explanation, the $449 price and Reserve a pair, at both 390 and 1280 (`*-01-hero.png`). The idea also reads at a glance: the lines are agitated everywhere except between the ear cups, where they lie flat.
- **Hierarchy: Pass.** In a squint test the order is headline, then headphones, then the oxide CTA, then the dB readout. Act headings step down in weight (Act I 760 wide, Act II 460, Act III 200 condensed), so the type quiets as the story does.
- **Composition: Pass.** The story uses a single pinned stage. Each act's copy holds still in its own sticky frame while the figure behind it changes: the left column on desktop, a bottom band on phones. After the story, the sections share one 1180 px wrap and the same left edge. The cup-face drawing bleeds off the left edge on purpose.
- **Affordance: Pass.** "Reserve a pair" is styled the same in the header and the hero, because both jump to #reserve. The final "Email to reserve in {finish}" is a different action (it opens an email), so it has a different label. The quiet outline buttons (Theme, Pause motion) look different from the primary CTA, as intended.
- **Workflow: Pass.** Choosing a finish updates the drawing, the reserve heading, the button label and the mailto subject. Scripted check: Felt to Pine produced `subject=Reserve Arden One in Pine`. The theme choice saves to localStorage and starts from the system preference (checked: Auto to Light writes `light`). The dial's output and `aria-valuetext` update together (checked: Home gives "Closed: the room is off"). The header links jump to #how and #specs. There are no `href="#"` links and no fake form.
- **Accessibility: Pass, with the limits listed below.**
  - Keyboard: tab order is skip link, wordmark, How it works, Specs, Theme, Reserve, Pause motion, hero Reserve, Act III link, then the controls below. Focus rings are visible on the pause button (dark stage) and on the finish radios (light and dark), see `*-finish-*-keyboard.png`. The radios are native and grouped in a fieldset with a legend.
  - Contrast, computed from the hex values: body text on night is 14.2:1, on pine 13.4:1, ink on felt 12.9:1. Muted text is at least 6.3:1 in both themes. White on the oxide button is 6.0:1 (7.9:1 on hover). The dB readout is 6.6:1.
  - Control boundaries: the range track and swatch borders were 1.9:1. I fixed them with a new `--control-line` token, now 3.0 to 3.7:1.
  - Reflow: at 320 px, `scrollWidth` is 320. There was a 328 overflow caused by the text scrim. I fixed it with `overflow-x: clip` on the story, and the header's "Reserve a pair" shortens to "Reserve".
  - 200% text: no horizontal scroll at 1280. Act copy now caps at 44vw so it stays clear of the wave diagram.
  - Auto-moving content: the ambient drift of the lines has a visible Pause motion button (`aria-pressed`). It also stops when the story is off screen or the tab is hidden.
  - Reduced motion: no drift. The stage jumps between four still keyframes, one per chapter, and a scripted check confirmed the canvas pixels stay the same over time. Pause starts in the paused state ("Play motion").
- **Responsiveness: Pass.** Checked at 320, 390 and 1280, light and dark. On phones the layout is recomposed rather than shrunk: the figure sits in the upper half, the copy holds in a bottom band, and the readout and pause control move to a top strip. Specs turn into stacked rows, and the cup face crops to the screen width.
- **Content: Pass.** The product and brand are fictional, and the page says so in the hero, under the specs, at the reserve button and in the footer. The price, ship window and specs are labelled representative, and the dB values are labelled illustrative. There are no testimonials, ratings, logos or usage statistics. The ANC copy says what it does poorly too (sudden, high sounds are only softened).
- **Engineering: Pass.** A single `index.html` with no libraries. The only asset is `assets/fonts/archivo-var.woff2` (73 KB, subset variable font, with its OFL licence alongside). A request listener recorded zero non-`file:` requests, and there were no console errors in any run.

**Identity**
- **System fidelity: not applicable.** This is greenfield work under Creative freedom. All colours are tokens on `:root`.
- **Distinctiveness: Pass.** The signature moment, "the quiet spreads from the headphones", comes from what the product does. A second beat draws the real mechanism: the noise wave, its inverted copy, and their sum going flat. It has a reduced-motion version and a no-JS version (a static drawing, and the copy reads normally, see `390-hero-no-js.png`). Tell scan:
  - The dark opening is justified: it is a warm umber sodium night that turns into pine, not near-black with one acid accent.
  - The Act I/II/III labels mark a real sequence.
  - The radial "plinth" behind the finish drawing is justified: without it, Pine disappears on the dark theme and Felt disappears on the light one.
  - I removed a middle-dot meta line I had written in the hero.
  - Not present: gradient text, centred-everything, icon-tile feature grids, fade-up-on-reveal, `transition: all`, a custom cursor, bounce easing.

**Polish**
- **Craft: Pass, with the notes below.** The page uses curly apostrophes, non-breaking spaces between values and units, tabular figures for the price, specs and readout, and balanced heading wraps.

## Known issues (not fixed)
- At 320×640 the hero copy rises over the lower half of the headphone drawing. The scrim keeps the text legible, but the product is partly hidden on very short phones.
- With Archivo blocked, the Arial fallback keeps the layout (it is metric-overridden) but loses the extra-wide display style, so the headline is narrower and less distinctive (`1280-hero-font-fallback.png`). Only Chromium on Windows was rendered. Fallbacks on macOS, iOS and Android are **Not verified**.
- During the brief crossfades between acts, outgoing text passes under the fixed Pause button and over the wave labels. It is readable but not tidy.

## Verified
Static renders of every chapter keyframe at 390 and 1280, and of the after-story sections in light and dark. Also rendered: 320 width, 200% text, reduced motion, no JS and a blocked font. Scripted keyboard tab order, finish selection by arrow keys, the theme toggle and its persistence, dial output and aria-valuetext, pause state, absence of network requests and console errors, and computed contrast ratios.

## Not verified
- Live scroll feel: smoothness, frame rate and jank on a mid-range phone. Only positions were sampled. There was no performance or layout-shift trace and no throttled profile.
- Screen reader output: no NVDA or VoiceOver pass.
- Safari and Firefox, including the fallback for `color-mix()` (coded but not rendered) and `overflow-x: clip`.
- Whether the mailto opens a draft in a real mail client.
- Touch dragging of the range slider on a real device.

## Assumptions
- The audience is commuters, travellers and open-office workers on phones.
- The brand name, price ($449), ship window (spring 2027) and specs are invented and labelled.
- Reserving is an email to a placeholder `.example` address. Checkout is out of scope.

## Suggestions beyond the brief
- Replace the drawn product with real studio photography or a 3D model once one exists, using the same front view.
- Add an optional, muted-by-default audio demo of the dial.
- Add a real reservation backend that shows proper pending, success and error states.
