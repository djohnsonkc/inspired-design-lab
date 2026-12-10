# Quality gate: Stoopling landing page

Everything below was judged from rendered screenshots (Playwright Chromium, files in `screenshots/`), axe-core runs, a keyboard tab pass (`kb.js`), scrollWidth checks and a contrast calculator. Nothing was checked in Firefox, Safari, on a real phone or with a screen reader.

## Foundation

- **Purpose: Pass.** At 1280 (`1280.png`), 768 (`768.png`) and 360 (`360.png`) the headline, one-paragraph explanation and "Join your street" button are visible without scrolling. At 1280 and 768 the stoop demo is also in view; at 360 it starts just below the fold, and the header "Join" button stays reachable at all times.
- **Hierarchy: Pass.** Squint test on `1280-full.png`: the marker headline and the stoop read first, then section titles. One primary action color (chalk pink) for actions only. Secondary actions ("Not now", "Put everything back", "Change my details", "Try again") use the same quiet outline button.
- **Composition: Pass.** The hero is split between the sign and the stoop; later sections share the same wrap width and left edge. The one deliberate break is the tilted rules sign. Steps recompose at 360 into full-width shelves with a slight stagger rather than shrinking (`360-full.png`, `320-stoop.png`). Earlier, at 360 the left-hand plants floated above nothing; I fixed this by changing the step stagger.
- **Affordance: Pass.** Only the stoop plants are buttons, and they carry tags that swing on hover and focus. The plants on the windowsill and in the extras list have no tags and no hover, and they are not interactive. Every primary action uses the same pink pill everywhere, including inside the dialog.
- **Workflow: Pass.** Swap flow: open tag (`1280-tag-dialog.png`), mismatch with a specific suggestion (`1280-swap-mismatch.png`), sending (`1280-swap-sending.png`), trade animation (`1280-swap-midflight.png`), result with "Swapped!" stamp and reset (`1280-swap-done.png`), and the swapped tag explaining what happens next (`1280-swapped-tag.png`). Waitlist: empty submit (`1280-form-empty-submit.png`), invalid fields (`1280-form-errors.png`, `360-form-errors.png`), loading (`1280-form-loading.png`), failure with retry that keeps input (`1280-form-network-error.png`, forced with `?fail=1`), success with a very long email (`1280-form-success.png`), and a return visit that remembers the person (`360-form-success-return-visit.png`). The skip link, section links and a "back to top" wordmark help orientation.
- **Accessibility: Pass (automated plus manual checks; not a WCAG conformance claim).** axe-core (wcag2a/aa, 21aa, 22aa, best-practice) reported **0 violations** on: 1280 light, 360 dark, 1280 with the tag dialog open, and 1280 with form errors. Keyboard: `kb.js` shows a logical order (skip link, wordmark, nav, theme, join, hero CTA, hint link, six stoop plants, two inputs, submit), each with a 3px solid outline plus a halo (`1280-keyboard-focus.png`). The dialog is a native modal `<dialog>`: focus moves into it, stays inside, Escape closes it and focus returns to the plant that opened it (after a swap, to the same stoop slot). Contrast was computed: body ink 13.5:1, secondary 6.9:1, green headline text 5.4:1, white on pink 5.9:1, field borders 4.7:1 (light) and 5.3:1 (dark), error text 6.8:1, dark pink action with dark text 7.7:1. Targets are at least 44px, except the inline hint link, which is exempt. Reflow: scrollWidth is 320 at 320 and stays equal to the viewport at 640, 768, 1024 and 1100. At 320 it was 346 at first; I fixed this by shortening the header button to "Join" below 350px and clipping the rotated tags. Text at 200% (`1280-text-200pct.png`): the stoop sizes are in rem, so plants and tags grow and wrap onto more rows without overlapping. Before the fix, tags overlapped. Reduced motion: there is no entrance, the trade becomes a crossfade and the result is still announced (`1280-reduced-motion.png`, `360-swap-done-reduced-motion.png`). There is no auto-moving content. The entrance runs once and lasts under 1.2 s.
- **Responsiveness: Pass.** Inspected at 320, 360, 768 and 1280, in light and dark (`1280-dark.png`, `360-dark-full.png`, `1280-dark-tag-dialog.png`).
- **Content: Pass.** The listings and neighbors are labeled "Example listings" on the stoop and "(example)" in each tag, and the footer says the page is a prototype. There are no user counts, ratings, testimonials or logos. The page offers a waitlist rather than a download, so nothing future is shown as available. The form says plainly that it saves only in this browser. Propagation notes are standard horticultural practice. I renamed "Tradescantia cuttings" to "Inch plant cuttings" so the tags and the extras list use the same term.
- **Engineering: Pass.** One self-contained HTML file of about 134 KB with fonts embedded as base64 WOFF2. The capture script logged no external requests and no page errors in any run. There are no dependencies, and no `transition: all` (transitions list their properties). Only transform and opacity are animated, apart from the background-color feedback on buttons.

## Identity

- **System fidelity: N/A.** This is greenfield under Creative freedom. All colors, durations and fonts are tokens on `:root`.
- **Distinctiveness: Pass.** The signature moment is the stoop swap: the two pots physically trade places between the stoop and your windowsill along an arc, and then a chalk "Swapped!" stamp lands on the tag. It comes from the real front-step plant-swap ritual and it is the product's core action. That suits the inferred Showpiece ambition: it is the centerpiece of the hero and responds to use. Rich illustration (eight plants in real reused containers) supports it. The reduced-motion version keeps the meaning.
  Tell scan:
  - The three numbered steps are a real sequence, drawn as tags on one string rather than icon tiles (justified).
  - The email block near the bottom is the page's primary job, and it is also linked from the hero and the header (justified).
  - The check-mark list in the hero shows real product promises, uses one icon style and is not used decoratively elsewhere (justified).
  - None of these appear: eyebrows, gradient text, glow blobs, a stats hero, emoji icons, appended arrows, middle-dot meta, fade-up on scroll, card hover-lift or bounce easing.
  - The Permanent Marker headline is a deliberate subject choice (marker on a plant tag), not a reflex.
  - The dark theme is a blue-green "evening stoop" with manila tags kept as if lit by a streetlamp, not tinted black.
  - Self-repetition watch: the tilted paper card for the rules sign is a pattern I reach for. Here it is a taped sign on a stoop, so I kept it.

## Polish

- **Craft: Pass, with small notes.** The page uses one stroke-outlined illustration style and one icon stroke weight. It uses curly apostrophes and a real ellipsis in pending labels, balanced heading wrap and non-breaking postcodes.
  Notes, left as is:
  - In dark theme the dark plant outlines lose some definition against the night ground. They are decorative.
  - At 360 the hero facts list pushes the stoop just below the fold.
  - After one swap, two "Pothos cutting" tags can sit on the stoop (yours and Dev's). This is correct, but it can read as a duplicate at first glance.

## Verified
Screenshots at 320, 360, 768 and 1280, in light, dark, reduced motion and with web fonts blocked (`1280-fallback-fonts.png`, which falls back to Segoe Print and the system sans, with no layout break). Also verified:
- every swap and form state listed above, and the entrance midway (`1280-entrance-midway.png`)
- axe at four configurations
- the keyboard tab order and focus styles
- scrollWidth at five widths
- text at 200% (simulated by setting the root font-size to 200%, which approximates text zoom)
- contrast by calculation
- `recording-1280.mp4` (mismatch, swap, a second swap, theme toggle, scroll, form validation and success)

## Not verified
- Screen reader output: no AT was available. The live-region text and dialog labelling were checked only in code.
- Browser zoom and text-only zoom in real browsers.
- Firefox and Safari: native `<dialog>`, `color-mix()` and `text-wrap` support was not tested there.
- Touch devices.
- Windows High Contrast mode.

## Assumptions
- The product name, waitlist status, audience and evening browsing habit are guesses (see PLAN.md).
- There is no backend. `?fail=1` forces one network failure so the error state can be tested.
- Below 350px the header button reads "Join" to avoid sideways scroll. The full "Join your street" button stays in the hero.

## System gaps
None. There is no design system.
