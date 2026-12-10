# Quality gate: Swapling, direction C "Swap Cards"

All evidence below comes from rendering `index.html` in headless Chromium (Playwright, via the shared `shoot.js` and `kb.js`), from axe-core 4, and from reading the source. Screenshots are in `screenshots/`. The recording is `recording-1280.mp4`.

## Foundation

- **Purpose: Pass.** At 1280 (`1280.png`) the headline, the one-line explanation ("Offer a card for a card, or give it away. Nobody pays."), the primary action "Check your block" and the whole swap demo, including its "Swap these" button, sit above the fold. At 360 (`360.png`) the headline, explanation and primary action fit in the first screen, and the trade table starts below them.
- **Hierarchy: Pass.** Squint test on `1280.png`: the headline and the trade table are the two masses, and the green primary button is the only filled green control. Section headings use Shrikhand, labels use bold Figtree, and secondary text uses `--ink-2`.
- **Composition: Pass.** One 1160px column with every section left-aligned to it. Cards appear only in the trade table, the binder and the dialog, where a card is the actual object. Steps, rules and the checker are open type. The hero was re-laid after the first render, because "Swap these" fell below the fold at 1280×800: the match note and the button now share a row, and the art windows in the hero are shorter.
- **Affordance: Pass.** Primary actions are always the filled green pill (header, hero, checker, dialog, success, retry). Secondary actions are outlined pills. The swap is the single yellow game button. Filter chips are toggle buttons with `aria-pressed` and a check mark when on. In the binder, the whole card is the target (the button sits in the card name and stretches over the card), with a visible focus ring around the card (`1280-keyboard-focus-card.png`). The "Sample" tag and the light-need badges are flat outlines, not buttons.
- **Workflow: Pass.** Every state was rendered:
  - Swap demo: before (`1280.png`), mid-flight (`1280-swap-midflight.png`), after with stamp and pickup slip (`1280-swapped.png`, `360-swapped.png`), and reset via "Put them back" (in the recording).
  - Binder: filtered (`1280-binder-filtered.png`) and no results with "Clear filters" (`1280-binder-no-results.png`).
  - Card details dialog: light, dark and 360 (`1280-detail-dialog.png`, `1280-dark-detail-dialog.png`, `360-detail-dialog.png`).
  - ZIP check: validation error (`360-zip-error.png`), loading after a 150ms delay (`1280-zip-loading.png`), success (`1280-zip-success.png`, `360-zip-success.png`), not open yet with "Copy invite link" (`1280-zip-empty.png`), and connection failure with "Try again" (`1280-zip-fail.png`, forced with `?fail=1`).
  - The copy button's failure path is real. Headless Chromium on `file:` blocked clipboard access, so the page selected the link and said how to copy it by hand.
- **Accessibility: Pass (automated and keyboard), Not verified (screen reader).**
  - axe-core (WCAG 2 A/AA, 2.1 AA, 2.2 AA, best practice) found zero violations in 10 runs: default, 360 dark, swapped, dialog light and dark, no results, ZIP error, success, empty in dark, and fail.
  - `kb.js` at 1280 and 360: the focus order follows the visual order (skip link, brand, nav, theme, header action, hero actions, hand chooser, swap, filters, cards). Every stop shows a 3px solid outline, and targets are 44px or larger, except the brand link (30px tall but wider, with space around it) and the card-name buttons, whose clickable area stretches over the whole card.
  - The dialog uses native `showModal`, moves focus to Close, closes with Escape or a backdrop click, and returns focus to the card that opened it (Escape shown in the recording).
  - Live regions announce the hand position, match note, swap result, result count and ZIP result.
  - Pet toxicity and light need are shown as words as well as color.
  - Reflow: scrollWidth is exactly 320 at 320 and 640 at 640.
  - 200% text zoom was not tested directly. The layout uses rem and fluid sizes, so it is expected to hold, but that is unverified.
- **Responsiveness: Pass.**
  - At 360 and 320 the hero stacks, and the trade table switches to compact cards: name, art, short light label ("Indirect"), pet line and wants (`320-table.png`).
  - The first render at 320 broke "Monster/a" across two lines and wrapped the light badge. I fixed this by hiding the swap glyph under 440px, tightening the card padding and using short light labels.
  - The binder becomes single-column horizontal cards at narrow widths, and the dialog hides its duplicate card image under 680px.
  - Dark theme: `1280-dark.png`, `1280-dark-full.png`, `360-dark.png`.
- **Content: Pass.** No invented testimonials, logos, ratings or usage figures. Every person, listing, street, ZIP result and count is labeled sample data: the "Sample" tag on the binder, notes on the table, slip, ZIP results and dialog, and the footer ("Swapling is a concept prototype"). There are no app store buttons, because none exist. Pet-toxicity facts match common published guidance. Terms are consistent ("card", "block", "swap", "binder").
- **Engineering: Pass.** The page is a single 113KB `index.html` with fonts inlined as base64 woff2 and inline SVG art. No dependencies ship. `shoot.js` reported no page errors and no EXTERNAL REQUEST across all 25 shots, 10 axe runs and the video. The only URL in the file is the placeholder invite link text (`swapling.example`), which is never requested.

## Identity

- **System fidelity: not applicable.** Greenfield work under Creative freedom. Tokens are defined once in `:root` and redefined for dark.
- **Distinctiveness: Pass.** The signature moment, the swap, comes from the playground card trade, as planned for the Showpiece ambition. On first load the cards are dealt onto the table. "Swap these" sends both cards along crossing arcs, then a stamp lands and a pickup slip appears. The "Priya asked for a hoya" match note ties the demo to real swap logic. Under reduced motion (`1280-reduced-motion-swapped.png`) the cards change places instantly, there is no deal-in, and the stamp and slip fade in briefly. Re-scan of Reflex tells:
  - Card grid: justified, because the card is the product object.
  - Green primary: justified, as the one action color.
  - Hard offset shadows: limited to printed objects and the swap button.
  - Numbered steps: a true sequence.
  - Not present: no gradients, no eyebrows, no emoji, no middle-dot meta, no arrows on buttons, no hover lift on binder cards (the shadow deepens instead), no bounce easing, no `transition: all`.
  - Pattern this skill tends to repeat: a big display headline left with a demo right. It is kept here because the right side is the product demo, not decoration.
- **Remove-or-keep check:**
  - The binder hole punches stay (character the brief asks for), but they are hidden in the no-results state, where they collided with the border.
  - The swap glyph is hidden on narrow screens, where it cost card width and added no information.
  - The stale match note is now hidden after a swap, because it contradicted the result.

## Polish

- **Craft: Pass, with notes.**
  - Curly quotes and apostrophes, a real ellipsis ("Checking…"), non-breaking spaces in "3 min walk" and "10-minute", tabular numerals, and balanced heading wrap.
  - Motion uses `transform` and `opacity` only, with explicit properties.
  - The plant drawings share one outline weight.
  - Known weaknesses: the pothos drawing is the least convincing of the set, and "Put them back" returns the cards instantly rather than animating them.

## Verified
Renders at 1280, 360 and 320 in light and dark; reduced motion; web fonts blocked (`1280-nofonts.png`, where the layout holds with Arial Black and system sans); every listed state; axe with zero violations in 10 states; keyboard focus order and visible focus; no horizontal scroll at 320; no network requests; a 1280 recording of hand cycling, the swap, reset, filters, the dialog with Escape, and the ZIP error then success.

## Not verified
- Screen reader output: no screen reader was available.
- Text resized to 200%.
- A real touch device and Safari or Firefox: only Chromium was run.
- Successful clipboard copy: the clipboard was blocked in headless `file:`, so only the fallback was seen.
- Contrast was checked by axe only, not by hand on every tint. For example, the text under the "Swapped!" stamp is deliberately covered, and the stamp is marked decorative.

## Assumptions
The product name "Swapling"; US ZIP codes; neighborhood-by-neighborhood rollout; swaps are card-for-card or free; no app store links yet. The sample codes are 11215 (sample neighborhood) and any other valid ZIP (not open yet). `?fail=1` simulates a failed check and `?slow=1` holds the loading state, for review only.

## System gaps
None. There is no design system.
