# GATE: Quell One launch page

How it was checked: Playwright with Chromium, loading `index.html` over file://. I took screenshots at 390×844 and 1280×800 in the night (dark) and day (light) themes, plus night with `prefers-reduced-motion: reduce`. They cover each story state (noise, listen, mirror, merge, mid-cancel, silence, music) and the anatomy, specs and reserve sections. That makes 58 images in `screenshots/`. Scripted checks covered tab order, the theme toggle and its persistence after reload, the finish radios, the form's empty, invalid and valid paths, the sound toggle, the chapter links, and horizontal overflow at 320 px (100% text) and at 640 and 1280 px (200% root text). I also logged console errors and any non-file network requests. I computed the token contrast ratios with the WCAG formula.

## Foundation
- **Purpose: Pass.** The first screen at both widths shows the product name and category ("Quell One, wireless noise-cancelling headphones"), the opening line of the story and "Scroll, and watch it disappear." Reserve stays in the header the whole time.
- **Hierarchy: Pass.** In the blurred render, the headline comes first, then the amber wave, then the chapter text and controls. The type uses three clearly separate levels: stage headline, section head and body.
- **Composition: Pass.** The wave band is measured to sit between the headline and the chapter text, so the lines never cross copy. I checked this in all stage frames at 390 and 1280, and an earlier render where the body overlapped the wave was fixed. In the music frame the wave passes between the ear cups. The page moves from a full-bleed stage to an 1120 px reading column.
- **Affordance: Pass.** Buttons are real buttons and navigation is real links (the chapter steps are `#anchor` links). "Reserve" is styled the same in the header and the form. The swatches are radios with visible labels.
- **Workflow: Pass.** The chapter steps mark the current chapter with `aria-current` and jump to that chapter. The form: when empty it shows "Enter your email address…", focuses the field and sets `aria-invalid`. An invalid address gets a specific fix. A valid one gets an honest result in a `role=status` region saying nothing was sent. The chosen finish carries through to the reserve summary.
- **Accessibility: Pass, with notes.** Tab order runs skip link, header, chapter steps, sound button, then the content. Focus uses a 3 px `:focus-visible` outline, checked in a screenshot. Text contrast: night ink 15.9:1, ink-2 8.2:1; day ink 15.7:1, ink-2 6.9:1; error text 6.0:1. Graphics: waves 3.8–10.4:1, swatch borders 6.9–8.2:1. Reflow at 320 px shows no horizontal scroll. At 200% text the stage can't fit, so it falls back to a stacked, fully readable story; I verified that at 640 and 1280. Nothing moves on its own: the waves move only with scroll, and the sound only starts from a button that has a Stop. Reduced motion snaps to five still states with only a crossfade, verified in screenshots. Targets are at least 40 px. *Note:* the Graphite drawing's shell is 2.2:1 against the night background, with a lighter edge stroke. The drawing is illustrative and has a text alternative. *Not verified:* a screen reader pass, real touch devices, and the audio output itself (I only checked the toggle state).
- **Responsiveness: Pass.** At 390 the layout is recomposed, not shrunk: headline on top, wave in the middle, copy and controls at the bottom, and the anatomy callouts become a list. 1280, both themes and reduced motion were all inspected.
- **Content: Pass.** The product is fictional, and the page says so in the footer. The specs say "Representative figures… Nothing here was measured", and the price says "Representative price". There are no testimonials, ratings or logos. The physics (destructive interference) is described correctly.
- **Engineering: Pass.** No console errors and zero external requests in any run. No libraries: the canvas, scroll logic and Web Audio are plain JS. Assets come to 192 KB, of which the font is 152 KB. One fix along the way: the font `preload` failed CORS under file://, so I removed it. The font itself loads (checked with `document.fonts`).

## Identity
- **System fidelity: N/A.** Greenfield work under Creative freedom. The visual language is set as tokens in `assets/style.css`.
- **Distinctiveness: Pass.** The signature moment is the cancellation sequence, and it comes from the product's own mechanism. The amber noise and its ice-blue mirror fold into one flat line while the headline goes from 800 condensed to a 200 hairline, then a clean wave rises through the ear cups. Tell scan:
  - Dark with an accent: there are two complementary accents that carry meaning (noise and anti-noise), plus a full day theme. Kept with that reason.
  - No fade-up on every section, no card grid, no icon-tile features, no big-number hero, no gradient text.
  - The "Reserve" form at the bottom is the brief's CTA, not a generic sign-up, and it says plainly that it is a prototype.
  - Chapter labels are words, not 01/02/03.
  - Repeat-pattern check: the single variable display family and the sticky stage were chosen for this subject (the weight tracks loudness), not reused out of habit.

## Polish
- **Craft: Pass, with notes.** Curly quotes and non-breaking hyphens are used. Specs use tabular figures. Transitions list their properties explicitly (no `transition: all`). Hover and focus states are visible. Remaining: the drawing's microphones are tiny dots, and the music frame's headphone is fairly small at 1280 because the wave band limits its height.

## Hand-off
- **Decisions traced to the brief:** "cinematic scroll story" became a sticky stage scrubbed by scroll. "Premium" led to the restraint after the stage: one variable family, illustration instead of stock photos, and plain copy. "Showpiece" made the cancellation sequence the centerpiece, with optional synthesized sound.
- **Borrowed:** no references were supplied, so nothing was borrowed.
- **Assumptions:** the product name, the specs and the price are all invented and labeled as such. The audience is people coming from a launch announcement.
- **Suggestions beyond scope:** real product photography or a 3D model for the music frame, a real reservation endpoint, and localized pricing.
- **Not verified:** screen readers, Safari/Firefox/iOS rendering (Chromium only), real audio output, and the platform fallback fonts. Bricolage is self-hosted, but I didn't render the fallback stack with it blocked.
