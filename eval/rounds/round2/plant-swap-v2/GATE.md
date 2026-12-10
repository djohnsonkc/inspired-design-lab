# plant-swap-v2 quality gate

Skill: inspired-design @ f196f55. Ambition: Balanced (default). Rendered in Chromium (Playwright 1.65.2) at 1280 and 360, with form, swap, guide, FAQ and reduced-motion states.

## Foundation
- Purpose: Pass. At 1280x800 the headline, one-line pitch, the full sign-up form and the swap demo are above the fold (`screenshots/1280.png`). At 360 the headline, pitch and form fill the first screen (`360.png`).
- Hierarchy: Pass. Headline first, form second (dark pill button), swap demo third. The swap buttons use the same dark style as the submit button; they are a separate task in a separate column, which the craft rules allow, but they do compete a little at 1280 (noted, not changed).
- Composition: Pass. Color bands (sun, paper, leaf green, paper) give rhythm; the three steps are staggered rather than equal tiles; the guide is a list, not cards.
- Affordance: Pass. Buttons are pills, nav items are underlined on hover, the guide filters are toggle buttons with `aria-pressed`, FAQ uses native `details`. Tape labels and step numbers are not interactive and do not look it.
- Workflow: Pass. Form: empty and malformed inputs give specific inline errors and focus the first one (`1280-form-error.png`, `360-form-error.png`); submit shows a delayed spinner and "Saving" (`1280-form-saving.png`); success names the postcode and email and states plainly that this prototype saved it in this browser only and sent nothing (`1280-form-saved.png`); "Use a different email" resets. A returning visitor sees the saved state. Swap: Swap them, Swap back, Another pair, with a live status sentence.
- Accessibility: Pass with limits. axe-core 4: 0 violations at 1280, 360, form error and saved states. Keyboard: skip link, brand, nav, inputs, submit, swap controls, guide filters, FAQ, footer link, all with a 3px outline: pink on sun yellow (3.7:1) and on paper (4.7:1), yellow on the green band (9.8:1). Muted text is 5.9:1 on yellow and 7.5:1 on paper; light text on the green band is 8.6:1 or higher. Inputs have visible labels, `autocomplete`, `inputmode`; errors are tied with `aria-describedby`. Jars have text alternatives. Targets 44px or more. Screen reader not tested.
- Responsiveness: Pass. No horizontal scroll at 320 or 640. At 360 the guide filters scroll sideways inside their own row (deliberate) and the steps stack.
- Content: Pass. Propagation guidance is general and given as typical ranges, with a pet-toxicity caution. The neighbor and plants are labeled as illustrations; the footer says the product is a prototype. No user counts, ratings, testimonials or logos. Neighborhood-by-neighborhood launch is presented as the plan, not as live service.
- Engineering: Pass. Single file, inline SVG, no external requests, no console errors.

## Identity
- System fidelity: Not applicable.
- Distinctiveness: Pass. Signature: the two jars trade sills along crossing arcs (one high, one low), land with a small settle, and "New to you" pops in (`1280-midswap.png`, `1280-swapped.png`, `recording-1280.mp4`). It is the app's idea in one gesture. Reduced motion: a quick crossfade in place, same status message (`1280-reduced-motion.png`). Tell scan: no stats, no testimonials, no icon tiles, no gradient. Step numbers are a real sequence. The handwritten face is only on tape labels and step numbers. Possible skill pattern: a handwritten accent face appears here and in essay-v2; both are tied to their subject.

## Polish
- Craft: Pass. Curly apostrophes, balanced headings, explicit transition properties, transform and opacity only for the swap and list entrance. Minor: the "Spider plant pup" tape label is wider than its jar at 360; it reads as tape, so left.

Verified: renders above, axe, keyboard order and focus, overflow at 320 and 640, recording of swap, pair change, form errors, save and guide filters.
Not verified: screen readers, Safari and Firefox, real email delivery (none exists by design).
