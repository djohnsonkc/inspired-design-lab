# Quality gate: Lantern Lane Cycles booking page

Mode Create, policy Creative freedom, ambition Balanced (inferred, no stakes words in the brief). Evidence comes from Playwright/Chromium renders (`shoot.js`, output in `screenshots/`, log in `shoot-log.txt`) and a contrast script. I judged the images, not only the code.

## Foundation
- **Purpose: Pass.** At 1280 the H1, the bike drawing and the ticket with **Request booking** all sit above the fold or one scroll down (`1280-light-01-initial`, `-02-filled`). At 360 the order is the drawing, then the repairs, the calendar, your details and finally the ticket with the button. The ticket acts as the review step at the end (`360-light-02-filled`).
- **Hierarchy: Pass.** The squint test on `1280-light-02-filled` shows the H1, the drawing with its yellow highlight, then the green button. There is one filled green action per view. The success view's secondary action ("Book another bike") is outlined.
- **Composition: Pass.** One 1120px container with a 7:4 split, and the steps share left and right edges. On the first pass the drawing had about 120px of empty space above it. I fixed this by cropping the SVG viewBox and re-rendered. The ticket's handwriting and tag hole give it a distinct character, and it is the only decorated container.
- **Affordance: Pass.** Pins are real `<button>`s with `aria-pressed`. Repairs are native checkboxes, and days and windows are native radios. Disabled days and windows use dashed hatching, plus "closed", "Fully booked" or "Already passed" in text, so colour is never the only signal. Nothing informational is styled as a button.
- **Workflow: Pass.** I rendered every state of the flow:
  - Empty ticket guidance (`01-initial`).
  - Per-step validation with the first error focused and scrolled to its step, plus a "Still needed: …" summary in the ticket (`05-validation-errors`, focus logged as `booking-start`).
  - Pending state with a delayed spinner and "Requesting booking…" (`03-pending`).
  - Success view with focus moved to its heading (logged `doneh`), a real `.ics` download and "Book another bike" (`04-success`).
  - The "Someone just booked that window" conflict, which marks that window full, keeps the other choices and offers a "Pick another time" jump (`06-slot-taken-error`).
  - Offline via `context.setOffline` (`07-offline-error`).
  - Long name and description (`360-light-12-long-content-ticket`).
- **Accessibility: Pass, with limits.**
  - Contrast was measured on token pairs. Light: body 7.9:1, muted 7.1:1, button 6.25:1, error on tint 5.75:1, tag text 11:1, input borders 3.6:1. Dark: muted 7.8:1, button 8.1:1, error 6.7:1, control borders 4.7:1.
  - First-pass fix: the day, window and repair-card borders were 1.56:1. I moved them to the 3.6:1 (light) and 4.7:1 (dark) token. Inactive (disabled) cells keep the lighter line, which SC 1.4.11 exempts.
  - Visible `:focus-visible` rings were rendered (`08-skip-link-focus`, `09-pin-keyboard-focus`). There is a skip link, labelled inputs with `autocomplete` and `inputmode`, and a polite status region in the ticket.
  - Reflow: no horizontal scroll at 320, 360 and 1280 (`scrollWidth` equals the viewport in every case).
  - Targets: pins 36px, checkboxes inside full-card labels, day cells ≥52px, buttons 54px.
  - Not verified: screen reader output, 200% browser text zoom, and Windows High Contrast.
- **Responsiveness: Pass.** Rendered at 320, 360 and 1280, in light and dark. The narrow layout is recomposed rather than shrunk: one column, pins hidden under 640px (the list is the control there), and the ticket becomes the end-of-form review that holds the button.
- **Content: Pass.** The shop, prices, hours and availability are representative. A banner says so, and the success view repeats that nothing was sent. There are no testimonials, ratings or invented stats. Prices read "from $X, labour only".
- **Engineering: Pass.** The page is a single self-contained `index.html` (~150KB, fonts embedded) with no dependencies. No console errors or page errors were logged across all runs.

## Identity
- **System fidelity: N/A.** This is greenfield work, so tokens are defined on `:root`.
- **Distinctiveness: Pass.** The signature moment is pointing at the faulty part: the part draws on in hi-vis yellow and turns enamel green, and its line appears on the handwritten repair tag (`1280-light-11-highlight-mid-draw`, captured 200ms into the draw). With reduced motion the highlight is instant, with the same colours and labels (`*-reduced-motion-highlight-60ms`), and the success tag doesn't swing.
- **Tell scan:**
  - No purple gradients, cream+serif+terracotta, glass, eyebrow labels, hover-lift or `transition: all`.
  - The numbered steps are a real sequence.
  - The two-column form with a sticky summary is a familiar pattern, kept with a stated reason (see PLAN).
  - The one-off check mark after the chosen window's time is informational.
  - Every element earns its place, and nothing was removed in the final pass.
- **Type and fonts: Pass.** Atkinson Hyperlegible 400/700 and Shantell Sans 700 (both OFL) are embedded as latin woff2 subsets, 82KB raw, with `font-display: swap`. The fallbacks are metric-adjusted local faces: Arial for Atkinson; Comic Sans MS and then Trebuchet MS for Shantell.
  - The fonts-blocked render (`1280-light-fonts-blocked-*`) strips only the url()/data: faces. It shows the local fallbacks loaded (logged), the layout unchanged, and the casual handwritten quality kept through Comic Sans.
  - Not verified: macOS, Linux and mobile fallbacks, which were only rendered on Windows Chromium.

## Polish
- **Craft: Pass.** Tabular numerals are on, and headings and hints use balanced/pretty wrapping. Transitions are 160–220ms ease-out, and motion explains state.
- First-pass fix: ticket prices wrapped ("$2 / 5") at 360. I added `nowrap` and re-rendered.
- Minor and left as is: some window labels wrap to two lines at 1280 ("8:00 AM to 9:00 / AM"). They are still legible.

## Verified
Renders at 320, 360 and 1280 in light and dark covering: initial, filled, pending, success, validation, slot conflict, offline, keyboard focus, hover, long content, reduced motion and fonts blocked. Also verified: horizontal overflow, focus targets after submit and success, the contrast math on all text and boundary token pairs, and that no console errors were logged.

## Not verified
- Screen readers.
- 200% text zoom.
- Real devices and touch.
- Safari and Firefox.
- Non-Windows font fallbacks.
- The `.ics` file opened in a calendar app (it was generated, but I didn't import it).

## Assumptions
- The shop details, prices, hours and drop-off windows are invented and labelled as such.
- The audience is mostly phone users who may not know repair terms.
- Following the system theme is enough, so there is no toggle.

## Suggestions beyond the deliverable
- A real booking endpoint with SMS confirmation.
- A "regulars" shortcut that remembers the last bike.
- A shop-side view of the day's drop-offs.
