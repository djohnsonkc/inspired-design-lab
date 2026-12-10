# GATE: Sprig landing page

I rendered everything in headless Chromium (Playwright) with `shoot.js`. Screenshots are in `screenshots/`. `index.html` is built by `build.js` from `src.html` + `art.js` + `fonts/shantell-latin.woff2`, and it is one self-contained file of about 154 KB with the font embedded.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 360 (`360-fold.png`) and 1280 (`1280-fold.png`), you can see the headline, the one-line explanation and "Find swaps on my block" without scrolling. At 1280 the sample shelf and its tag are also on screen. At 360 the shelf starts at the fold.
- **Hierarchy: Pass.** Blurred view of `1280-fold.png`, first three things: the headline, the yellow tag, the green CTA. That matches the plan. In each section the heading is the one hand-lettered element and the body text is plain.
- **Composition: Pass.** All sections share one 1160 px column and its left edge. The sill deliberately bleeds past the window frame. Each section has its own pace: the hero sill, a tinted band for the steps, an asymmetric rules list, and one large tag for the form. Every container is a tag, a window or a band, and each has a reason.
- **Affordance: Pass.** Jars are real `<button>`s with `aria-pressed`. When one is picked, its tag inverts to ink and its roots grow, so the selected state is shown by both color and shape. There is one primary button style, used for header Join, hero CTA and Submit. The detail tag is informational and contains only a text link.
- **Workflow: Pass.** The form has these states, each with a screenshot:
  - Empty submit shows inline errors and moves focus to the first invalid field, which was checked: `activeElement` is `postcode`.
  - Invalid email shows a specific fix.
  - Offline (`context.setOffline`) shows an error and keeps the input.
  - Sending shows a spinner, "Adding your block…" and a disabled button.
  - Success moves focus to the confirmation.
  - A returning visitor sees "already on the list".
  - "Change postcode or email" reopens the filled form.

  All of these are in the `*-state-form-*.png` files. Nothing claims to have been sent anywhere. The prototype note says the entry stays in this browser, and that is true: it is saved to localStorage.
- **Accessibility: Pass, with limits.**
  - Skip link checked (`*-state-skip-link-focus.png`). Visible `:focus-visible` ring on links, buttons, jars and inputs.
  - Jars can be reached with Tab and switched with the arrow keys (`*-state-jar-keyboard-focus.png`). Their accessible names include the visible tag text.
  - Live regions cover the listing tag and the form status.
  - Contrast, computed: ink on paper 13.9:1, secondary text 7.2:1 (6.6:1 on the tinted band), white on the action green 7.6:1, ink on tag yellow 10.6:1, error text 6.8:1 on its tint, green h1 line 6.1:1. UI borders are all ink at 10:1 or more.
  - No horizontal scroll at 320, 360, 768, 1280 or 1600 (scrollWidth equals the viewport).
  - 200% text at 640 wide: no overflow, everything readable (`640-text-200pct-full.png`). After this check I staggered the jar tags so neighboring tags no longer collide.
  - Targets are 44 px or more.
  - The only auto motion is the 0.9 s spinner, which runs while sending.
  - Not done: a screen reader pass, and WCAG conformance beyond these checks.
- **Responsiveness: Pass.** Checked at 320, 360, 768, 1280 and 1600. At narrow widths the layout is recomposed rather than shrunk: the shelf goes below the copy, the steps stack along a vertical root line, the tag facts stack, and the extra nav items drop away while Join stays. Only the light theme exists; see the theme note in PLAN.md.
- **Content: Pass.** All four listings are labeled "Sample shelf" or "Sample listing", and the footer says the people are not real. There are no stats, ratings, testimonials or logos. "Opens block by block" is presented as how sign-up works, not as a live feature. Terms are consistent: block, shelf, tag, swap.
- **Engineering: Pass.** No console errors at any width. No runtime dependencies. The font is embedded with `font-display: swap`.

**Identity**
- **System fidelity: not applicable.** This is greenfield work under Creative freedom, with tokens defined on `:root`.
- **Distinctiveness: Pass.** The signature moment is picking a jar: its roots draw down through the water and its tag swings, while the big tag crossfades to that listing (`*-state-jar-picked.png`). With reduced motion the change is instant and the text still updates (`*-reduced-motion-jar-picked-instant.png`). Tell scan:
  - No purple gradient, no cream + terracotta, no glass, no three icon tiles. The steps are a genuine sequence, joined by a root line.
  - No eyebrows, no middle dots, no arrows on buttons, no emoji, no fade-up on scroll, no bounce, no `transition: all`.
  - The hand-lettered face is limited to headings and tags, and the concept justifies it.
  - The sign-up at the bottom is the page's primary job, and it is also reachable from the hero.
  - Pattern I tend to repeat: a yellow "note" object. Here it is justified as a plant tag, but watch for it in other work.

**Polish**
- **Craft: Pass.**
  - Curly quotes and a real ellipsis.
  - Non-breaking spaces in "2 cm" and "10 cm".
  - Balanced headings.
  - Spacing is tight within groups and looser between them.
  - Hover is visible on the jars (leaves tilt, tag shadow) and the buttons.
  - Every icon is drawn in the same 2 px ink line style.
  - Minor: on very wide screens there is some empty sky above the jars.

## Fonts
- **Shantell Sans** (SIL OFL), latin subset, variable 400 to 800. One file of 79 KB woff2, about 106 KB as base64. Fallback text shows immediately (`swap`).
- **Fonts blocked** (`1280-fonts-blocked-full.png`, `1280-fonts-blocked-fold.png`): I removed only the `@font-face` rules whose src uses `url()` or `data:` and kept the `local()` faces. The page falls back to Comic Sans MS with size-adjust 106%. Line breaks and layout are nearly identical to the loaded font, and the hand-lettered character survives.
- **Not verified:** the Arial/Helvetica fallback (macOS without Comic Sans, or Linux) and real Safari, Firefox and mobile browsers. Only Windows Chromium was rendered.

## Verified
- Renders at 320, 360, 768, 1280 and 1600.
- Jar selection by click and by keyboard, plus hover.
- Skip link and tab order.
- All form states, including offline and returning visitor.
- Reduced motion.
- 200% text.
- Blocked web fonts.
- Contrast ratios, computed.
- No horizontal scroll.
- No console errors.

## Not verified
- Screen reader output.
- Browsers other than Chromium, and real touch devices.
- Fallback rendering on macOS and Linux.
- Performance on a throttled network.

## Assumptions
- The product name "Sprig", the neighborhood sign-up model and all the copy are mine. The listings are samples.
- No reference sites were given, so nothing was inspected.

## Suggestions beyond the deliverable
- A dark theme, which would need its own illustration palette.
- A real waitlist endpoint to replace the local save.
- An actual shelf view for each block once the app exists.
