# GATE: Altamer Still launch page

Method: rendered `index.html` from disk in Playwright Chromium at 390x844 and 1280x800 (motion), the same widths with `reducedMotion: 'reduce'` (full page), 320x640, and 640x400 (the CSS viewport of 1280x800 at 200% zoom). Scroll-scrubbed frames were captured at set points in each shot. Requests, console errors, horizontal overflow, font load status, video state and Tab order were logged by script. Screenshots are in `screenshots/`.

## Quality gate

**Foundation**
- **Purpose: Pass.** The first viewport at 390 and 1280 shows the product, the name "Altamer Still", the one-line description and the "Register interest" button (`390-00-mute0.png`, `1280-00-mute0.png`). The header button stays visible throughout.
- **Hierarchy: Pass.** Squint check on the first frame: the headline in its quiet pocket, then the product, then the blue button. The noise wall is a light tone behind them. Each later shot has one headline, one short paragraph and one image.
- **Composition: Pass.** Shots vary on purpose: a dense opening, then a full-bleed close-up, a sideways run of portraits on a matching studio colour, a split fold/case shot, an asymmetric books shot, a centred video beat and a two-column close. Text and images line up on one gutter edge (`--gutter`) at every width.
- **Affordance: Pass.** The primary action has one style everywhere (cobalt pill: header, hero, form submit). The video toggle is a secondary outlined button. Footer links are underlined. The details table is plain text with rules and does not look clickable.
- **Workflow: Pass.** Form states rendered: an empty submit shows an inline error, focuses the field and sets `aria-invalid` (`*-13-form-error.png`). A valid submit shows a `role="status"` notice saying plainly that this is a prototype and nothing was sent (`*-14-form-submitted.png`), so the form does not fake success. The video can be paused or played. With JS off the content is all static HTML (inferred from code; not rendered with JS disabled).
- **Accessibility: Pass (automated and manual checks only).** Contrast was calculated: signal links on paper 7.0:1; button text 7.9:1; secondary text 6.7:1 on paper and 6.6:1 on the studio colour; error text 7.6:1; input border 4.7:1; video-toggle border 3.7:1. The noise words are `aria-hidden` decoration. Tab order is skip link, wordmark, header button, hero button, video toggle, email, submit, footer links. Focus shows a 3px cobalt outline. Each image has alt text, and headings run h1 to h2/h3 in order. The video loops for more than 5 s, so it has a pause control. It also starts only when in view, never starts under reduced motion, and has no audio. Reflow at 320 shows no horizontal scroll. At 200% zoom (640x400) the page drops to the static layout with nothing clipped. Targets are at least 40px (header) and 44px elsewhere. **Not verified:** a screen reader pass, and Windows High Contrast mode.
- **Responsiveness: Pass.** At 390 the layout is recomposed: the pocket becomes a full-width band, portraits stack vertically instead of travelling sideways, and the fold shot stacks the image over the caption. Overflow is 0 at 320, 390, 640 and 1280. Light theme only (see Theme in PLAN.md). This is deliberate because the photography is on white seamless, so no dark screenshots were taken.
- **Content: Pass.** No specs, prices, dates, reviews or ratings are invented. Copy describes only what the photos show, plus "wireless" from the brief. Battery, noise control, weight, price and availability are marked "To be confirmed" or "Announced at launch", with a note under the table. The footer states the brand is fictional and the photographed product is unbranded, and credits the photo, video and font. "Hard-shell case" was removed during review because the photo does not prove it.
- **Engineering: Pass.** Runtime requests outside `file:` and `data:`: none, at both widths. Console errors: none. No libraries; the scroll engine is about 150 lines of plain JS on one rAF loop that animates only transform, opacity, clip-path and the font axes of absolutely positioned words. The page is 148 KB of HTML (font included) and assets are 2.5 MB (images 800/1600 px with srcset and lazy loading; video re-encoded to 720p, about 0.9 MB).

**Identity**
- **System fidelity: N/A.** Greenfield work; the tokens are defined on `:root`.
- **Distinctiveness: Pass.** The signature moment comes from what headphones do. A wall of everyday noise, set in Archivo's most condensed black, mutes word by word from the centre outward as the pair lowers into place. The muted words loosen to a lighter, wider cut, a jagged sound line flattens into the cobalt signal line, and a live count ("16 of 28 sounds still in the room") ends on "Quiet. Just you, and what you chose to hear." (`1280-00` to `1280-03`). Under reduced motion the page shows the quiet end state as a still composition. Tell scan:
  - No purple gradients, glass, or cream with terracotta.
  - No eyebrow labels, numbered markers, icon-tile grids or card grids.
  - No fade-up on every section; each shot has its own scrubbed behaviour, and plain sections do not animate.
  - Centring is used only for the opening and the video beat, both single-focus moments.
  - The near-white page is not generic minimalism by default: it is the photographs' own seamless backdrop, set against the loud opening.
  - One self-repeat to watch: wide, light display headlines ending with a full stop on every shot. That is the "calm" half of the type story, but it is a strong habit.

**Polish**
- **Craft: Pass, with notes.** Curly apostrophes and quotes, balanced headline wrapping, and tabular figures in the details table are in place. Transitions name their properties and there is no `transition: all`.
  - Note: at mute 60-100%, very faint ghost words overlap where they widened. This is intended texture at about 7% opacity, but a picky viewer may read it as residue.
  - Note: in the static layout (reduced motion or short viewports), the bottom row of noise words sits behind the meter line.

## Verified
- Renders at 320, 390, 640x400 and 1280.
- Reduced-motion full-page renders.
- Form error and prototype-notice states.
- Video autoplay in view, pause toggle label and icon, no autoplay under reduced motion.
- Zero external requests and zero console errors.
- Embedded font reported `loaded`.
- Contrast ratios calculated from the tokens.
- Tab order logged.
- Live switch from motion to static on resize to a short viewport.

## Not verified
- Screen reader output.
- Safari, Firefox and real mobile devices (Chromium only). In particular: `svh` units, `color-mix()` and `text-wrap` support on older browsers, and scroll smoothness on low-end phones.
- The metric-matched Arial fallback was not rendered with the web font blocked, so the size of the shift on swap is unchecked. The font is embedded, so the fallback only shows during the first parse.
- JS-disabled rendering. It was inferred from the code: without JS the `motion` class is never added, so the page is the static story.

## Assumptions
- The brand name "Altamer" and model name "Still" are coined. No trademark search was done.
- The audience arrives mostly on phones.
- Registering interest is the page's single job.
- The fit is "on-ear", per the LICENSES.md note.

## Suggestions beyond the deliverable
- Connect the form to a real sign-up service, including pending and failure states.
- Replace the TBC rows when real specs exist.
- If real cut-out product renders are made, a dark "night listening" chapter becomes possible (the runner-up concept).
