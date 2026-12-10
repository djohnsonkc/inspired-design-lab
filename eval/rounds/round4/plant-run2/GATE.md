# Quality gate: Offshoot landing page

Rendered with the round3 tools (Playwright 1.65.2 Chromium, axe-core 4). All screenshots are in `screenshots/`. The capture script reported no page errors and no external requests on any shot; the only URL strings in index.html are the SVG namespace.

## Foundation

- **Purpose: Pass.** At 1280 (`1280.png`) and 360 (`360.png`) the headline, one-line explanation, ZIP field and "Show swaps near me" are all above the fold. The map, which explains how a swap works, sits beside the action at 1280 and directly below it at 360.
- **Hierarchy: Pass.** Squint order at 1280: headline, map with pink cutting, dark ZIP button. The pink is used only for "where the cutting is now" (current step, walked path, marker), so it does not compete with the action.
- **Composition: Pass.** The hero splits 5/7 with the map bleeding off the right edge on purpose; results, rules and FAQ share the same left edge (`1280-full.png`). Tags in a row now align to the top (they stretched to equal height in the first render; fixed). Pacing changes with content: dense tag field, then the airy rules, then the FAQ list.
- **Affordance: Pass.** One primary button style (ink, yellow in dark), one secondary (outlined), filter chips with aria-pressed. The whole tag is clickable through its title button, with the focus ring drawn round the tag (`1280-focus-tag.png`). The "Example listings" note uses a small square marker, not a button shape.
- **Workflow: Pass.** States rendered: idle prompt, invalid ZIP (`1280-zip-error.png`), skeleton loading (`1280-loading.png`), results (`1280-results.png`), filter with no results and a way back (`1280-filter-no-results.png`), empty neighborhood with "Be the first on my block" (`1280-empty.png`), load error with retry that keeps the ZIP (`1280-load-error.png`), detail dialog (`1280-detail.png`), request validation (`360-detail-validation.png`), sending (`1280-detail-sending.png`), sent (`1280-detail-sent.png`), the tag marked "You asked for this" afterwards (`1280-requested-tag.png`), join validation (`360-join-errors.png`) and join success (`360-join-success.png`). Offline is coded (navigator.onLine) but not rendered. Submit buttons stay enabled until a request starts, then show progress and ignore repeat presses.
- **Accessibility: Pass, with limits.** axe: 0 violations at 1280 with results, 360 dark with results, 1280 empty, 1280 error. Keyboard (`kb.js`, 360): skip link first, logical order through header, ZIP, examples, steps, "Pass it on", filters and every tag; every stop shows a 3 px ring (tags show it on the tag outline, rendered). Dialogs are native modal `<dialog>` (focus moves in, contained, Escape closes) and focus returns to the opener; the Escape path was exercised in `1280-requested-tag.png`. Reflow: scrollWidth 320 at 320. Targets: smallest are the inline "11215 / 97214" text buttons (42x27, inside a sentence, above the 24 px minimum). Errors pair color with an icon and text; inputs get aria-invalid and focus. Contrast: axe passed text; I chose non-text colors for 3:1 (pink #D6336F on map paper, ink outlines) but did not measure every map graphic by hand. Not tested: screen reader, 200 % text zoom.
- **Responsiveness: Pass.** 360 recomposes rather than shrinks: the "Join" button shortens (full name kept for assistive tech), nav wraps to two rows, step buttons stack number over label, tags go single column (`360-full.png`). Dark theme at both widths (`1280-dark.png`, `360-dark.png`, `1280-dark-results.png`). 768 was not captured.
- **Content: Pass.** No ratings, user counts, testimonials or store badges. Listings and neighbors are labeled "Example listings and neighbors, not real people"; the footer and both success messages say this is a prototype and nothing is sent. Product facts (no money, address privacy) are assumptions recorded in PLAN.md. Terms are consistent: "swap", "post", "block", "cutting".
- **Engineering: Pass.** Single self-contained file (188 KB, of which the font is about 122 KB as base64). No dependencies at runtime. localStorage is wrapped in try/catch. No build or test suite applies beyond the renders and axe.

## Identity

- **System fidelity: not applicable.** Greenfield, creative freedom; all values come from tokens on `:root`.
- **Distinctiveness: Pass.** The signature moment, the cutting's walk, comes from the subject and is driven by the person: in `1280-walk-step3.png` the cutting has walked to the stoop and the path behind it is inked pink. Under reduced motion it jumps straight to the next stop with no wiggle or caption fade (`1280-reduced-motion.png` taken 50 ms after the click, already at stop 2). Nothing auto-plays beyond a short label entrance of under 2 seconds.

## Polish

- **Craft: Pass, minor items noted.** Curly quotes and a real ellipsis in UI copy; tabular figures on ZIPs and counts; balanced heading wrap. Fixed after the first render: the current-stop label was unreadable in dark mode (ink text on a dark surface), the lamp pools were muddy olive blobs, the stoop label sat under the cutting at step 3, the success panel showed under the request form (a `display` rule overrode `hidden`), and the send button split its label across flex items. Straight quotes in the rules and FAQ were replaced with curly quotes after the screenshots were taken (text-only change).

## Tell scan on the build

- Split hero with image right: kept, the image is the interactive mechanism and is bigger than the copy.
- Numbered steps: real sequence. Tags with a tilt and hover swing: from the stoop-tag concept, one tilt per tag, not a lift on every card; disabled under reduced motion.
- Highlighter behind rule headings: rationed to the rules section, same tape color as the labels.
- One arrow, on "Pass it on" only, because it means "move forward along the street".
- No gradients, glass, eyebrow labels, stat hero, icon-tile feature row, emoji or `transition: all`. No email block in the footer.
- Every element checked: the demo note, prototype footer and step numbers all carry information; nothing purely decorative remains apart from the map trees and lamps, which carry the neighborhood character the concept asks for.

## Fonts

- Shantell Sans (OFL) self-embedded: one woff2, Latin subset, wght 400 to 800 plus Bounce axis, 92 KB. `font-display: swap`.
- Fallback rendered with web fonts blocked (`1280-nofonts.png`): Comic Sans MS, which keeps the hand-lettered character; layout holds. The metric-override face was measured in Chromium (size-adjust 103.5 %).
- Not verified: Chalkboard SE (macOS), Comic Neue or Android fallbacks, and a throttled-connection swap check.

Verified: renders at 360 and 1280 in light, dark, reduced motion and no-fonts; all listed states; axe on four states; keyboard order and 320 reflow via kb.js; no external requests.
Not verified: screen reader, 200 % text resize, 768 width, offline state render, other browsers and platform fallbacks, hand-measured contrast of every map graphic.
Assumptions: product name, US ZIP codes, product rules and privacy behavior (see PLAN.md).
