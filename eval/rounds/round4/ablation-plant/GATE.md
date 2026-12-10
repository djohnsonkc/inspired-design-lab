# Quality gate: Offshoot landing page

Method: rendered `index.html` in Chromium (Playwright 1.65.2) via the shared capture tools, judged the PNGs in `screenshots/`, ran axe-core at 1280 and 360 in light and dark, ran `kb.js` for focus order and reflow, and ran a scripted keyboard test (`kbtest.js` in my temp folder) for the demo, dialog and form. The capture script reported no page errors and no external requests; the keyboard test logged zero non-file requests.

## Foundation

- **Purpose: Pass.** At 1280 (`1280.png`) the headline, the one-line explanation and "Put my street on the list" are above the fold, with the demo street visible below. At 360 (`360.png`) headline, lede and primary button fit the first screen; the demo starts just below.
- **Hierarchy: Pass.** Squint test on `1280.png`: headline, then pink primary button, then the row of houses. One pink primary per decision (hero, match result, form, dialog); secondary actions are underlined text ("Try a pretend swap", "Back to the street", "Change my details").
- **Composition: Pass.** One 1160px column with shared left edge; the street and soil band bleed full width on purpose. Sections change pace with content: sky hero, soil "How a swap grows" with stages stepping upward toward the surface, a wavy surface edge, a taped note, the form, questions (`1280-full.png`). Only the form, note, match dialog and chips are surfaces; everything else groups by space.
- **Affordance: Pass.** Chips are real radio inputs with a dot marker plus pink fill when checked (not color alone). Houses and labels are informational and have no button styling. The primary action uses the same pill style in hero, result, form and dialog.
- **Workflow: Pass.** States built and rendered: demo idle (`1280.png`), match (`1280-match.png`, `360-match.png`), no match (`1280-no-match.png`), dialog (`1280-dialog.png`, `360-dialog.png`, `1280-dark-dialog.png`), form empty (`1280-form-empty.png`), required errors (`1280-form-error.png`), format errors (`360-form-error.png`), loading (`1280-form-loading.png`, forced with `?slow=1`), offline (`1280-form-offline.png`, forced with `?offline=1`; the real check is `navigator.onLine`), success (`1280-form-success.png`), long email overflow (`360-form-success-long-email.png`), returning visitor (`1280-returning-visitor.png`), undo via "Change my details". Keyboard test: Space on a chip grows the root, Tab reaches "Propose this swap", Enter opens the dialog with focus inside, Tab stays inside, Escape closes and focus returns to the opener. Empty submit focuses the postcode; a valid postcode with no email focuses email; success moves focus to the success message and writes to localStorage.
- **Accessibility: Pass (automated plus scripted), with limits.** axe-core: 0 violations at 1280, 360, 1280 dark, 360 dark. Focus order (`kb.js` at 1280): skip link, wordmark, nav, theme toggle, hero actions, chips, form fields, submit, FAQ summaries, footer link, all with a 3px solid outline. Targets 44px or more except the wordmark (30px tall) and the inline footer link (inline-text exception). Contrast measured by formula: body text pairs 5.2:1 to 12.7:1 in both themes (pink on soil 5.22, ink on pink 5.52, error red on paper 6.17, dark error 7.80). Reduced motion: the root appears with a 160ms fade, no house entrance, no wave, spinner static, identical messages (`1280-reduced-motion.png`). No auto-moving content beyond the one-time 1.4s entrance. Live region announces match results; form status uses role=status. Not tested: real screen reader, 200% browser text zoom (reflow at 320 was checked instead).
- **Responsiveness: Pass.** 320, 360 and 1280 rendered; `kb.js` reports scrollWidth 320 at 320 and 640 at 640 (no sideways scroll). The street recomposes at 700px and below into a top-to-bottom map with the soil running down the left edge, rather than shrinking five houses into a row (`360-match.png`). The dialog ticket stacks vertically under 480px so plant names do not break mid-word. Dark theme checked at both widths.
- **Content: Pass.** No metrics, ratings, testimonials, store badges or logos. The example street is labeled as made up. The form says on the page that it saves in this browser only and sends nothing, and the dialog says nothing is sent. The page claims the app opens street by street, not that it exists today. Terms are consistent: "street", "swap", "cutting", "list".
- **Engineering: Pass.** Single self-contained file (148 KB), fonts embedded as base64 woff2, no external URLs, no runtime dependencies. localStorage reads and writes are wrapped in try/catch.

## Identity

- **System fidelity: Not applicable.** Greenfield, Creative freedom; colors, durations and fonts are tokens on `:root`.
- **Distinctiveness: Pass.** The signature (a root growing under the street from your house to the neighbor who wants your plant, their window turning pink) comes from the subject and is the working demo. It reads at Showpiece scale on the first screen (`1280-match.png`), works by keyboard, and keeps all meaning under reduced motion. The night street with lit windows and stars is a designed dark theme, not an inversion (`1280-dark.png`).

Tell scan of the build:
- Floor: none found (contrast measured, focus visible, real buttons and radios, named controls, dialog follows the modal pattern, no `href="#"`, form has pending, error, offline and success states, long email wraps).
- Reflex, kept with reasons: numbered markers on "How a swap grows" (it is a real sequence); the sign-up block (it is the page's primary job and collects the postcode the product needs); a hover lift on primary buttons only (it reads as a pressable pill, and cards do not lift). No gradients, no eyebrows, no arrows on buttons, no emoji, no stat hero, no cream and terracotta.
- Finish: real ellipsis characters, balanced heading wrap. The "Helps us see..." hint could be tighter.

Element audit: removed the duplicate label row under the houses (first build) and moved the labels into each house's list item, which also fixed the root crossing the text. Kept the example-street note (honesty) and the prototype note (honesty).

## Polish

- **Craft: Pass, minor notes.** State changes are animated where they help (root growth, result fade, dialog pop, FAQ chevron) and immediate elsewhere. Explicit transition properties, no `transition: all`. Notes: in the idle state the soil band under the houses is mostly empty room for the root (deliberate, but quiet until a plant is picked); at 1280x800 the match sentence sits just below the fold while the root itself is visible.

## Fallback fonts

`1280-fallback-fonts.png` (all `@font-face` removed): the display face falls back to bold Segoe UI. Hierarchy, line breaks and layout hold; the playful character is reduced, as expected.

## Verified
Rendered screenshots listed above (26 files), axe in 4 configurations, keyboard and dialog behavior by script, focus order and reflow by `kb.js`, contrast by formula, no network requests.

## Not verified
Screen reader output, 200% browser text zoom, real offline (simulated by query flag), browsers other than Chromium, touch devices.

## Assumptions
As listed in PLAN.md: the product name, copy, rules and FAQ are mine; the product is pre-launch; swaps involve no money; there is no backend, so the form saves locally and says so.
