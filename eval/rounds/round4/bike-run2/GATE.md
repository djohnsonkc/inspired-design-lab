# Quality gate: Larkin Street Bike Repair, drop-off booking

Everything below was checked on the built `index.html` with the round3 capture tools: Playwright Chromium on Windows 11, axe-core 4 and `kb.js`, plus two small Playwright scripts in my temp folder (one for reduced motion, focus and the dialog, one to measure fallback font widths). The screenshots are in `screenshots/`. The shop details and availability are representative placeholders (see PLAN.md).

## Foundation

- **Purpose: Pass.** At 1280 (`1280.png`) the heading "Book a drop-off", the shop's hours and phone, question 1 and the empty tag are all above the fold. At 360 (`360.png`) the heading, the lede, the call line for urgent repairs and the first job are visible. The next step is always the next numbered question.
- **Hierarchy: Pass.** Blurring `1280-full.png`, the first three things I see are the H1, the manila tag and the ink-blue "Book drop-off" button, which is what the plan intended. There are four type levels (H1, question legend, job name or label, body and hint text), and they are clearly apart. Prices are right-aligned and use tabular figures.
- **Composition: Pass.** Two columns at 1280, a paper form and a tag on the wall. At 360 it recomposes so the tag sits between question 4 and the button as the review step (`360-filled-tag.png`). The days grid is aligned to Tuesday through Saturday columns, so the two weeks read as weeks (`1280-filled.png`). Every container has a role: the paper is the form, the wall is the shop, the tag is the summary. While building I fixed: fieldset borders that cut through the legends, day chips that did not line up with their weekdays, a stamp that covered the job text, a seam where the two paper sheets met, and square bottom corners on the success sheet.
- **Affordance: Pass.** Choices (jobs, bike type, days, times) look selectable and have hover and checked states. Full days and full times are dashed and struck through, and their accessible names include "full". The tag and the "Your drop-offs" rows are informational and do not look like buttons. Every primary action uses the same filled ink button, every secondary one the outlined quiet button, and every cancel action the red underlined link.
- **Workflow: Pass.** I rendered these states:
  - Loading times after picking a day: `1280-loading-times.png`, with skeleton rows and `aria-busy`.
  - Validation: `1280-errors.png` (summary with links, focus moves to it), `360-errors-inline.png` (inline errors, too-short phone number).
  - Pending: `1280-pending.png` ("Booking…" with a spinner after 150 ms, and double submits are blocked).
  - Failed: `1280-failed.png` (`?fail=1`). "Not booked yet", the reason, and all input kept.
  - Success: `1280-success.png`, `360-success.png`, `360-success-tag.png`.
  - Returning visitor: `1280-returning.png`, which shows "Your drop-offs" and changes the heading to "Book another drop-off".
  - Cancel dialog: `1280-cancel-dialog.png`. After cancelling: `1280-cancelled.png`, with a status message.
  - Nothing open: `360-no-days-empty.png` (`?full=1`), which offers the phone number instead.

  Success is not faked. The booking is written to `localStorage`, it survives a reload, and the page says it was saved in this browser only. A real storage failure (blocked or full) shows the failure state. An offline notice is coded but I did not render it.
- **Accessibility: Pass (automated and keyboard), with limits.** Results:
  - axe found 0 violations in 5 runs: 1280 light, 360 dark, the error state, dark success and the open dialog. One stamp contrast issue was found and fixed first.
  - `kb.js` showed the focus order: skip link, phone links, then each question in order, then the button. Every stop has a 3px solid outline. The custom radios and chips show focus on their visible span (`1280-focus-keyboard.png`).
  - The dialog is a native modal. Focus goes to "Keep it", Escape closes it, and focus returns to the button that opened it. I checked this with a script.
  - Reflow: scrollWidth is 320 at 320 px and 640 at 640 px.
  - Text at 200% (`1280-text-200.png`): no loss. The tag is sized in rem, stacks its rows when narrow, and stops being sticky when it is taller than the viewport.
  - Target size: choices are at least 44 px tall. The phone links are inline text (18 to 20 px tall), which the SC 2.5.8 inline exception covers.
  - Not tested: a real screen reader.
- **Responsiveness: Pass.** Checked at 360 and 1280, in light and dark, at 320 and 640 for overflow, and with 200% text. Widths between 560 and 900 px were not screenshotted; the CSS uses the single-column layout there.
- **Content: Pass.** No testimonials, ratings or statistics. The shop name, address (555 number), prices and availability are marked as placeholders in the footer and on the success screen. "Parts extra" and "we'll call before any work" are stated. The same terms are used throughout: drop-off, tag, ticket, stand.
- **Engineering: Pass.** One file of about 125 KB with no external requests. The tools reported no EXTERNAL REQUEST and no page errors, and grep finds no `http` in the file. No dependencies. The build step only inlines the fonts.

## Identity

- **System fidelity: Not applicable.** This is greenfield work under Creative freedom. The tokens are CSS custom properties on `:root`.
- **Distinctiveness: Pass.** The signature moment is the tag. It fills in as you answer, in Patrick Hand, with a short ink reveal. On booking, a "BOOKED" stamp with the ticket number lands on it and it settles on its hook (`settle` and `stamp` animations confirmed running). With reduced motion there is no swing and the stamp fades in (`animationName` is `none` and `fade`, confirmed; `1280-reduced-motion-success.png`). That is a noticeable moment drawn from the counter ritual, which fits Balanced.

  Tell scan on the build:
  - Floor: none found.
  - Reflex, kept with reasons: the pegboard dot pattern (it is the wall the tag hangs on), pill chips for bike type (short single-choice options), numbered questions (a real sequence), and the handwriting face (used only on the tag, where a person would write).
  - Reflex, avoided: no cream, serif and terracotta look; no card grid; no eyebrow labels; no arrows on buttons; no emoji; no scroll fade-ins; no `transition: all`.
  - A pattern this skill may repeat across projects: a live summary panel beside a form. Here it is the subject's own object, not a generic summary card.
- **Typography and fonts: Pass on Windows.** Atkinson Hyperlegible 400 and 700 and Patrick Hand 400, all OFL from @fontsource 5.3.1. They are embedded as base64 WOFF2 (about 58 KB raw, Latin subset) with `font-display: swap`. The fallback faces are metric-adjusted: Arial at 99% (measured), and Segoe Print, Noteworthy or Marker Felt at 68% (measured against Segoe Print). `1280-nofonts.png` shows Segoe Print on the tag. It keeps the handwritten quality but runs wider, so the tag lines wrap more. Acceptable.

## Polish

- **Craft: Pass, with small items.** Curly quotes and apostrophes, a real ellipsis in "Booking…", non-breaking spaces in times and the phone number, balanced heading wrap, tabular prices, and transitions listed property by property at 160 to 240 ms. Remaining small items:
  - The time format comes from the locale ("12 PM to 2 PM"). "noon" would be friendlier.
  - The space kept for the stamp leaves an empty area at the bottom right of the tag before booking.

## Element check
Each element earns its place: the header facts (when to come and whom to call), the urgent-call line (same-day needs), the tag (summary and identity), the board note (it tells people the tag is live), the footer note (honesty about placeholder data). Nothing was removed at this step.

Verified: every screenshot listed above (25 plus the 200% text render), axe in 5 states, keyboard focus order, the dialog's focus behavior, the reduced-motion animations, localStorage persistence across a reload, overflow at 320 and 640, no network requests, and fallback fonts on Windows.
Not verified: a real screen reader; Safari, Firefox and mobile browsers; macOS, Linux, iOS and Android font fallbacks (Noteworthy and Marker Felt were never rendered); the offline notice (coded, not rendered); widths between 560 and 900 px; slow-network font swap.
Assumptions: see PLAN.md (placeholder shop data, Tuesday to Saturday hours, three windows, four stands, storage in this browser only).
System gaps: none (no system).
Suggestions beyond the deliverable: a real booking endpoint with SMS confirmation; a "ready for pick-up" status page keyed by ticket number; letting a household book two bikes in one go.
