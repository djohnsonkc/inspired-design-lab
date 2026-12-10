# Quality gate: Passalong landing page

Everything below was checked on the built `index.html` with the round3 capture tools (Playwright Chromium on Windows 11, axe-core 4) unless it says otherwise. Screenshots are in `screenshots/`, and the recording is `recording-1280.mp4`.

## Foundation

- **Purpose: Pass.** At 1280 (`1280.png`) and 360 (`360.png`) the first screen shows the headline, a one-sentence explanation (free, local, on the stoop) and the ZIP field with the only yellow button. At 360 the ZIP button sits about 560 px down, inside the first screen.
- **Hierarchy: Pass.** In a blurred view of `1280.png` the first three things you see are the headline, the yellow button and the street. That matches the plan. There are four type levels (display, section, tag name, body) and none of them are ambiguous.
- **Composition: Pass.** All sections share one 1200 px column and left edge. The street bleeds to the viewport edges on purpose. The section rhythm changes with the content: the street is full-bleed, the journey is a staggered line, the shelf is a dense grid on a deeper tint, and the rules are an asymmetric two-column block. At 360 the street crops to three houses (No. 9 drops), so the remaining windows stay legible (`360-snip-rooted.png`).
- **Affordance: Pass.** Buttons share one pill shape with a 2 px ink border. The primary button is marigold with a hard shadow, the secondary is outlined, and the filter chips are a distinct toggle style with `aria-pressed`. Each tag is opened by its plant-name button. The tag container's outline only appears on focus, and its hover just straightens the tag. Informational pills ("Requested") are filled with no border, so they do not read as buttons.
- **Workflow: Pass.** I rendered these states:
  - ZIP check: empty error, short error, checking, found, failed with retry (`?fail=1`), and no shelf. Files: `360-zip-error-empty`, `360-zip-error-short`, `1280-zip-checking`, `1280-zip-found`, `1280-zip-failed`, `1280-zip-no-shelf`.
  - Starting a shelf: both field errors with focus on the first one, success, and the return visit that remembers it (`360-start-errors`, `1280-start-success`, `1280-start-return-visit`).
  - Shelf: filter, no results with a clear action, and the "Requested" marker after sending (`1280-shelf-wanted`, `1280-shelf-no-results`, `1280-shelf-requested`).
  - Dialog: open, error, sending, sent, and long content (`1280-dialog-open`, `360-dialog-error`, `1280-dialog-sending`, `1280-dialog-sent`, `1280-dialog-long`).
  - Other behavior: the filter and search are written to the URL, a sent request can be cancelled from the dialog, and the signature moment can be reset ("Put the cutting back").
- **Accessibility: Pass (automated plus manual checks; not a WCAG conformance claim).**
  - axe (wcag2a/aa, wcag21aa, wcag22aa, best-practice) found 0 violations in all 7 runs: 1280 light, 360 dark, the dialog with an error, the dark dialog, the start form with errors, the dark found state, and the failed state.
  - Keyboard (`kb.js`): the order runs skip link, wordmark, nav, theme toggle, "Find my block", ZIP, submit, snip, filter chips, search, then the tags. Every stop shows a 3 px solid outline. The tag buttons suppress their own outline and the whole tag gets the focus ring instead (`1280-focus-tag.png`).
  - Dialog: native `showModal`. Focus moves to Close, Escape closes it, and closing returns focus to the tag that opened it (`close` handler).
  - Errors are inline, tied to fields with `aria-describedby`, marked `aria-invalid`, and the first invalid field gets focus.
  - Async results are announced through `aria-live` regions.
  - Targets: every control is at least 40 px tall, most are 44 to 48 px.
  - Reflow: scrollWidth is 320 at 320 px and 640 at 640 px. A header overflow at 320 (335 px) was found and fixed: the theme toggle becomes a 44 px icon button that keeps its accessible name.
  - Text at 200% (root font size doubled): no overflowing elements at 1280, 360 or 320, after fixes to button wrapping and to the display heading and wordmark sizes. Evidence: `320-text-200.png`.
  - Auto-motion: the entrance lasts about 1.5 s, runs once and does not loop.
- **Responsiveness: Pass.** I checked 320, 360, 640 and 1280 widths and both themes. At narrow widths the layout recomposes: the hero stacks, the street crops, the journey becomes a vertical dotted line, the tags drop to one column, the nav hides (its sections are reachable by scrolling), and "Find my block" hides because the ZIP field is already on screen.
- **Content: Pass.** All listings, "Maple Row" and the ZIP results are labeled as samples on the page: in the hint under the ZIP field, under the shelf heading and in the footer. The forms say plainly that nothing is sent. The page has no statistics, testimonials, logos or ratings. The listing count in the ZIP result is the real count of the sample data (12). Terms stay consistent: shelf, swap request, cutting, tag.
- **Engineering: Pass.** There is one self-contained file (164 KB) with no dependencies and no external URLs (a grep for `http` finds 0). The capture tool reported no EXTERNAL REQUEST and no page errors in the final runs. One bug was caught by rendering and fixed: the start form had been injected inside the ZIP form, and the parser dropped the nested form.

## Identity

- **System fidelity: N/A.** This was greenfield work under Creative freedom. The visual language lives in semantic custom properties on `:root`, with an Evening override.
- **Distinctiveness: Pass.** The signature moment is the street with dotted pass-along arcs. "Snip a cutting" sends a leaf along a new arc into a jar on your sill, where it roots and gets a "3rd gen" tag. Evidence: `1280-snip-travelling`, `1280-snip-rooted`, `1280-dark-snip-rooted`. With reduced motion the same end state appears at once and the caption updates (`1280-reduced-motion-snip`). The idea comes from how plants are actually shared, and the lineage theme carries through the journey line and the "3rd generation, from No. 14" line on each tag.

  Tell re-scan of the build:
  - Reflex tells kept, each with a reason:
    - Rotated tags: plant stakes. The angle is 1.5 degrees at most and resets on hover and focus.
    - Numbered steps: a swap is a real sequence.
    - Filter chips: they are the filter control.
    - Yellow primary: the only warm flower color on a green street, and it is used for one action.
  - Reflex tells avoided: purple gradients, cream with serif and terracotta, three-feature grid, eyebrow labels, fade-up on scroll, hover lift, bounce easing, an email block at the bottom, and `transition: all`.
  - A pattern this skill may repeat across projects: a "hand-drawn" voice (marker type plus hard-shadow buttons) for anything playful. Here it is tied to plant tags written in marker. On another brief it would need its own reason.

## Polish

- **Craft: Pass, with minor notes.**
  - Done: curly quotes and apostrophes in the copy, real ellipses, a non-breaking space in "60 cm", balanced heading wrap, tabular figures in the ZIP field. Motion uses only `transform`, `opacity` and stroke-dashoffset with explicit transition properties. The pending spinner is delayed 150 ms.
  - Minor, not fixed: at 360 the house numbers inside the street drawing render at about 11 px. They are decorative copies (the SVG has a full text alternative and the caption carries the meaning), but they are small.
  - Minor, not fixed: the Comic Sans fallback has no 800 weight, so headings look lighter than Shantell in that case.

## Fonts
- Shantell Sans (SIL OFL 1.1) is embedded as one base64 woff2 file: Latin subset, weights 400 to 800, Informal and Bounce axes kept, Spacing axis pinned. That is 73 KB against an 80 KB budget, with `font-display: swap`. Body text uses the system stack and loads nothing.
- Fallback: a `local("Comic Sans MS")` face with size-adjust of 109%, measured against Shantell 800 on a sample string, plus ascent and descent overrides. The adjusted fallback gives an h1 the same height as the loaded font (277.25 px in both, `1280-fallback-comic-adjusted.png`).
- With every @font-face removed (the tools' nofonts option, `1280-fallback-fonts.png`, `-full`, `360-fallback-fonts.png`), headings fall to Segoe UI bold. The layout holds and the page still reads as the product, though less handwritten.

## Verified
- Renders at 320, 360, 640 and 1280, in Day and Evening (by system preference and by the toggle), with reduced motion, and with web fonts blocked.
- Every state listed above was rendered.
- axe ran on 7 states, the keyboard order was checked, and reflow and 200% text were measured.
- No network requests.
- A 1280 recording of the main flows: ZIP check, snip, journey, filter, no results, dialog error and send, theme switch.

## Not verified
- Real browser zoom: text resize was simulated by doubling the root font size.
- Screen reader output: no NVDA or VoiceOver run.
- Safari, Firefox and real mobile devices: only Chromium was used.
- The macOS, iOS, Android and Linux fallback faces. Chalkboard SE and Comic Neue were never rendered, and on Android or Linux without Comic Sans the fallback is the system sans, which was not rendered there.
- Contrast of text over the illustration beyond axe's computed checks. The house plaques use ink on white, so they should pass, but no separate tool measured them.

## Assumptions
- Brief guesses: the audience (plant keepers and beginners, mostly on phones in the evening), a US ZIP code as the entry point, the product name "Passalong", and Showpiece ambition inferred from "playful consumer landing page".
- With no backend, results are simulated from sample data. Saves go to localStorage on this device only, and the page says so wherever something would be sent.
- `?fail=1` is a demo switch that shows the network error state. `?show=`, `?q=`, `?zip=` and `?open=` deep-link to the filter, the search, the ZIP check and a listing.
