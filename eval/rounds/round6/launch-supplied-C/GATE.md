# GATE — Velm Still launch page

Rendered with Playwright + Chromium (headless) from `file://` at 1280×800 and 390×844, plus 320×640 (reflow and keyboard order), 1280 with root text at 200 %, JavaScript disabled, and `prefers-reduced-motion: reduce`. Screenshots are in `screenshots/` (`*-act1-p*` = the pinned sequence at progress 0, 0.35, 0.6 and 1; `*-frame-NN` = the rest of the page, viewport by viewport; `*-form-*` = form states; `*-reduced-motion-full` = whole page with reduced motion). Scripts: `build/shoot.js`, `build/a11y.js`.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280 and 390 the first viewport shows the product, its name ("Velm Still, wireless headphones"), the idea ("The world, turned down."), the "Notify me" action in the header and a "Skip the intro" link (`1280-act1-p0.png`, `390-act1-p0.png`).
- **Hierarchy: Pass.** Squint order on the first screen: headline → headphones → noise field → meter. Later acts lead with one image or one title each; spec table is quiet and tabular.
- **Composition: Pass.** One content edge (`--gutter`), 12-column grid; deliberate full-bleed breaks only for the cushion macro and the video. White-background photos are blended into the paper so the pair sits in the page's "room". Fixed during the gate: the multiply blend showed white boxes inside the sticky stage (no backdrop in its stacking context) — stage now has the paper background; blend removed from the two photos already shot on paper-grey (it darkened them into visible boxes). Remaining: the overhead photo in "The details" is a few levels pinker than the paper, so it reads as a framed photo rather than seamless (`1280-form-result.png`). Accepted.
- **Affordance: Pass.** One primary style (ink pill) for the one action; header "Notify me" is a link to the form, styled as the same pill because it leads to the same action. Video control is a real `<button>` whose label states the action ("Pause/Play background motion"). Nothing informational looks clickable; noise words are `aria-hidden` and inert.
- **Workflow: Pass.** Form: empty submit → inline error, focus to the field (`*-form-error.png`); malformed → specific error; valid → status panel receives focus and says truthfully that nothing was sent because no service is connected (`*-form-result.png`). "Skip the intro" lands #object 72 px from the top, below the sticky header (scripted check).
- **Accessibility: Pass, with limits.** Skip link first in tab order; tab order at 320 px: skip link → wordmark → Details → Notify me → Skip the intro → video button → email → submit → footer links. `:focus-visible` outlines on all controls (seen in `390-form-error.png`). Contrast computed from tokens: ink on paper 15.1:1; secondary 6.6:1 (5.8:1 on the result panel); error 6.6:1; button text 15.1:1 (10.0:1 hover); field/button borders 3.0–3.3:1; noise words 4.0:1 but decorative and hidden from assistive tech. Text over the video is ink on a 210–254 luminance clip (≥11:1). Reflow: 0 px horizontal overflow at 320 px and at 200 % text. Targets ≥ 41×35 px except inline footer links (inline exception). Video: muted, poster, visible pause control, no autoplay under reduced motion (verified paused). Screen reader not tested; WCAG conformance not claimed from these checks.
- **Responsiveness: Pass.** 390: act 1 recomposed (product higher, headline full width, meter full width, low-zone and edge words right-anchored so none are clipped); portraits become one square plus two; macro crop becomes 4:5 with text below instead of over. 320 checked for overflow only.
- **Content: Pass.** Fictional brand stated in the footer; photographed product disclaimed as unbranded and unaffiliated. No testimonials, ratings, logos or sales figures. Numbers appear only in the spec table, each marked "(target)", under a "Provisional" note; price "Announced at launch". Copy calls the fit on-ear, matching the photos. Credits for photos, video and typeface in the footer.
- **Engineering: Pass.** No network requests at runtime (all requests checked: `file:` only). No libraries; ~120 lines of vanilla JS. Font embedded (a separate woff2 was blocked by CORS on `file://` in the first render — caught in the console and fixed). Layout shift 0.0005 on load. Scroll through act 1 in 20 px steps: 150 frames, 0 slower than 34 ms (headless, unthrottled — not a mid-range-device measurement).

**Identity**
- **System fidelity: N/A.** Greenfield; tokens defined as custom properties.
- **Distinctiveness: Pass.** Signature moment is built and noticeable: the noise words drift outward, widen from 75 % to 100 % width and thin from 700 to 250 weight while a 24-tick meter drains and "The world, turned down." gives way to a wide, light "Still." (`*-act1-p0/p035/p06/p1`). It comes from the subject (noise vs. quiet) and has a static two-frame version (loud frame, then "Still.") with reduced motion or no JS (`build/nojs.png`, `*-reduced-motion-full.png`).
  Tell scan (built page): no gradients, glass, glow, eyebrow caps, numbered markers, icon grids, stat hero, testimonials, countdown, `transition: all`, fade-up-on-every-section or bounce. Reflex items present and justified: paper + graphite with no accent (the photos' own backdrop; the product is colourless); one pinned cinematic scroll (the brief asks for a cinematic scroll story; it is the only pin); full-bleed video band (the only supplied video, used as the "signal" act). Self-repeat check: a big-word typographic hero is a pattern I lean on; here it is earned by the width-axis behaviour, but flagged.

**Polish**
- **Craft: Pass.** Curly quotes and apostrophes, non-breaking spaces in "40 hours", "190 g" and "turned down", tabular figures in the spec table, balanced heading wrap. Hover, focus and active states on every control; transitions list properties explicitly.

## Element check
Kept: meter (progress + the concept's volume metaphor), "Skip the intro" (required escape from a long sequence), still frame (reduced-motion/no-JS version of the payoff). Trimmed: the "Design" nav link is hidden below 760 px (the header keeps only Details and Notify me); the overhead photo moved from act 2 to the details section so act 2 has three images, not four.

## Verified
Renders at 1280, 390, 320; reduced motion; no JS; 200 % text; keyboard tab order (320); form empty/invalid/valid states and focus; skip-intro jump; video paused under reduced motion; zero external requests; zero horizontal overflow; CLS; contrast by calculation from tokens.

## Not verified
- Motion in a real browser by eye (only stills at fixed scroll positions); fast/reverse scrolling feel; momentum scroll on iOS.
- Screen readers (NVDA/VoiceOver), Firefox and Safari (Firefox lacks nothing the page needs, but not rendered), real touch devices.
- Fallback typeface rendering with the embedded font blocked (metric overrides set from the font's vertical metrics, not rendered).
- Performance on a throttled, mid-range device.
- Video autoplay: started by IntersectionObserver in Chromium; playback itself was not visually confirmed in a frame sequence.

## Assumptions
Brand name "Velm" / product "Still" coined here; checked only against my own knowledge, not a trademark search. Audience and the notify-at-launch goal are guesses from "launch page". Spec targets are illustrative and labelled as such. Light theme only, by decision (see PLAN.md → Theme), so there are no dark-theme screenshots.

## Suggestions beyond the deliverable
Connect the notify form to a real list provider (then replace the "nothing was sent" panel with a real confirmation); art-direct a tighter mobile crop of the overhead photo; add a short sound-off/sound-on demo only if real audio is produced and captioned.
