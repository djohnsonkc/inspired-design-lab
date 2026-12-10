# plant-swap-showpiece quality gate

Skill: inspired-design @ f196f55. Ambition: Showpiece (stated). Rendered in Chromium (Playwright 1.65.2) at 1280 and 360, through the entrance, every chapter of the sequence, form states and reduced motion.

## Foundation
- Purpose: Pass. At 1280x800 the headline, pitch and the complete sign-up form are above the fold, beside the vine (`screenshots/1280.png`); at 360 the form is on the first screen under the headline (`360.png`). The showpiece sits below the sign-up and never delays it.
- Hierarchy: Pass. Headline, form, then the sequence. In the sequence the day numeral is the loudest element, then the jar, then the chapter text.
- Composition: Pass. Sage, then one deep green band for the sequence, then sage and white. The guide groups plants by method in three uneven lists rather than equal tiles.
- Affordance: Pass. One button style for the one action; nav links, FAQ disclosures. The illustration and stage are `aria-hidden`; every fact in them is in the chapter text.
- Workflow: Pass. Form errors name the field and the fix and focus the first invalid input (`1280-form-error.png`, `360-form-error.png`); delayed spinner while saving; saved state names postcode and email and says it was saved in this browser only and nothing was sent (`1280-form-saved.png`); a returning visitor sees the saved state; "Use a different email" resets.
- Accessibility: Pass with limits. axe-core 4: 0 violations at 1280, 360, form error and saved states. Keyboard: skip link, brand, nav, inputs, submit, FAQ, footer link; visible 3px outline (dark pink on light, light pink on the green band). Measured contrast: body text on the green band 9.4:1 or higher; pink chapter tags 5.3:1; muted text on sage 7.2:1; green "Give some." 3.1:1, allowed only because it is very large bold text (about 150px at 1280, 59px at 360). Inputs 52px tall. The entrance lasts about 2s and does not loop (SC 2.2.2 not triggered). Screen reader not tested.
- Responsiveness: Pass after a fix. The first check found 1px of horizontal scroll at 320 (the pinned stage widened its grid track); fixed with `minmax(0, 1fr)` and a max width, now none at 320 or 640. At 360 the stage pins to the top half with the day counter inside it, and chapters scroll beneath (`360-seq-day8.png`, `360-seq-day22.png`).
- Content: Pass. The timeline is a typical one for a pothos cutting and says so; propagation ranges match the guide; pet-toxicity caution; prototype footer. No counts, ratings, testimonials or logos.
- Engineering: Pass. Single file, inline SVG, no external requests, no console errors. Scroll work is one rAF-throttled handler that only sets transforms, opacity and dash offsets.

## Identity
- System fidelity: Not applicable.
- Distinctiveness: Pass. Centerpiece: scrolling the sequence scrubs 22 days. The counter ticks, roots draw into the water, a new leaf unfurls, and the jar shrinks onto a pink neighbor's doorstep under "Next door" (`1280-seq-day1/8/15/22.png`, `recording-1280.mp4`). One orchestrated entrance: the vine draws down from a hanging pot and its leaves open along it (`1280-entrance-mid.png`). Reduced motion: no entrance, full vine at once (`1280-reduced-motion-hero.png`); the sequence steps to Day 1, 8, 15 or 22 by chapter, with no in-between motion (`1280-reduced-motion.png`). Tell scan: the dark band is flat color, no glow or blur; nothing else animates on scroll; no stats. Unlike plant-swap-v2, no handwritten face.

## Polish
- Craft: Pass. Tabular day numerals, curly apostrophes, transform and opacity only, explicit transition properties. Minor: at 360 the vine's lowest leaves sit behind the first headline line (the text is layered above them and stays legible); left as part of the composition.

Verified: renders above, axe, keyboard order and focus, overflow at 320 and 640, the day-to-chapter mapping at 1280 and 360 (by script), a recording of entrance, sequence, guide and sign-up.
Not verified: screen readers, Safari and Firefox (sticky and scroll behavior especially), low-end phone performance, real email delivery (none by design).
