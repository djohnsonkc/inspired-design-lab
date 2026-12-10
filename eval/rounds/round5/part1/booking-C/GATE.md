# GATE: Halfmoon Cycle Repair booking page

Evidence: the screenshots in `screenshots/` were rendered with Playwright Chromium by `shoot.js`. Its numeric checks are in `checks.log`. I judged the images myself; I did not rely on the code alone.

## Quality gate

**Foundation**
- **Purpose: Pass.** At 1280 and 360, the H1 "Book a repair" and the lead sentence explain the deal: drop off, get a price call, get a ready call. The first step and its prices are visible right below (`1280-light-default.png`, `360-light-default.png`).
- **Hierarchy: Pass.** In a squint test, the order is H1, then the green selected states and Send button, then the manila tag. There is one dominant action, "Send booking request". The secondary actions (Change, Book another, Forget it) use the same quiet outline style everywhere.
- **Composition: Pass.** There is one left content edge. The steps are indented to the legend text, and the tag hangs in its own column at 1280. On narrow screens the layout recomposes: the tag moves to sit right before Send as a review step, and the day grid drops from 5 columns to 2 (`360-light-filled.png`). The only object on the page is the tag. The repairs are one list of radio rows, not separate cards.
- **Affordance: Pass.** Rows and chips are real radio inputs inside labels. Full slots get a dashed border, a "Full" label and are disabled, so they don't rely on color. The tag is a `dl` summary with no interactive look.
- **Workflow: Pass.** I rendered these states:
  - live tag fill (`1280-light-filled`)
  - validation, with every error inline and focus moved to the first invalid control (log: focus on `day` when steps 1 and 2 were done; `1280-light-errors`, `360-light-errors`)
  - sending spinner (`1280-light-sending`)
  - send failure, with answers kept (`1280-light-send-failed`)
  - offline (`360-light-offline`, via `context.setOffline`)
  - success, with focus moved to the confirmation heading (log: `done-h`)
  - returning visitor banner with "Forget it" (`1280-light-returning`)
  - If the chosen window becomes full after you change the day, the window selection is cleared.
- **Accessibility: Pass (automated and visual checks only).**
  - Contrast was computed from the live CSS tokens, in light and dark (in `checks.log`):
    - text pairs: lowest 4.53:1 (dark stamp on manila; the stamp's date is 26px/800)
    - non-text boundaries: lowest 3.15:1 (control border on the page wall)
  - Keyboard focus ring on the radio rows is visible (`1280-light-focus-keyboard.png`).
  - Skip link present, labels on all inputs, legends on every group, `role=alert` on send failure.
  - Targets are at least 44px tall.
  - Reflow: no horizontal scroll at 320 and 360. A 640px viewport (equivalent to 200% zoom at 1280) also has none.
  - **Not verified:** screen reader pass, full manual keyboard walk-through of every control, and a Windows High Contrast check.
- **Responsiveness: Pass.** Checked 1280, 640, 360 and 320 in light; 1280 and 360 in dark (`*-dark-*.png`). Dark mode uses its own values rather than an inversion: the tag stays paper, and the stamp color is darkened to keep contrast.
- **Content: Pass.** The shop, address, phone (a 555 number), prices and open slots are invented, and the footer says so: "Sample content". There are no testimonials, ratings or statistics. The confirmation says plainly that nothing was sent because no shop is connected (the prototype note).
- **Engineering: Pass.** The page is a single self-contained `index.html` of about 136 KB. The embedded font is about 78 KB. It has no external requests and no dependencies. `build.js` embeds the font and measures the fallback metrics.

**Identity**
- **System fidelity: Not applicable.** Greenfield work with Creative freedom. The visual language is expressed as CSS custom-property tokens.
- **Distinctiveness: Pass.**
  - The repair tag comes from the shop's own paperwork. It fills in live, then gets a ticket number and a "Drop off" stamp, and swings once on its string (`1280-light-success`, `1280-dark-success`; the dark capture caught it mid-swing).
  - Reduced motion: 0 running animations right after send, with the same final content (`1280-reduced-motion-success.png`).
  - Tell scan:
    - **Floor:** none found.
    - **Reflex, justified:**
      - Numbered steps: a real sequence.
      - Tracked caps on the tag field labels only: they imitate printed form fields.
    - **Reflex, avoided:**
      - No cream + serif + terracotta. The wall is a cool green-grey, the face is a grotesque, and red appears only on the stamp and errors.
      - No card grid, no gradient hero, no "Submit" button.
      - The page title's middle dot was removed.

**Polish**
- **Craft: Pass with notes.**
  - Fixes made after rendering:
    - nested chip spans had inherited the chip border
    - the hidden return banner was still showing
    - the stamp covered the estimate text, so it now sits in its own space
    - a lone date on phones (grid changed to 2 columns)
    - a phone number broken across lines
    - orphaned "days." (now no-wrap)
  - Remaining minor issue: in a screenshot taken after the mouse moved, one repair row showed a faint hover tint (`360-light-errors-first-focused.png`). That is pointer hover, not a selected look; the radio dot stays empty.

## Fonts
- The display and text face is Bricolage Grotesque, a variable font under the SIL Open Font License. It is embedded as a woff2 data URI: latin subset, 1 file, about 78 KB, `font-display: swap`.
- The fallback face is "Bricolage Fallback": `local()` Arial, Helvetica or Liberation Sans, with metrics measured against the real font:
  - size-adjust 93.5%
  - ascent 99.4%
  - descent 28.9%
- **Fonts-blocked render** (`1280-light-fonts-blocked.png`): I removed the one @font-face rule that loads from a data: URL and kept the local() face (log: 2 rules before, 1 after; only "Bricolage Fallback" loaded). The layout holds: the line breaks and the tag column match the loaded-font render closely.
- **Not verified:** macOS and Linux fallbacks (Helvetica, Liberation Sans). I only rendered on Windows with Arial.

## Verified
- Every screenshot listed in `screenshots/`, at 1280, 640, 360 and 320, light and dark.
- Reduced motion, fonts blocked, keyboard focus, hover, errors, sending, failure, offline, success and returning visitor.
- Horizontal overflow checks, computed contrast for the token pairs, focus moves on submit and success.

## Not verified
- Screen reader output.
- Real touch devices.
- Safari and Firefox rendering (I only used Chromium).
- Non-English locales: dates use `Intl`, but I only tested en-US.

## Assumptions
- Brief guesses are listed in `PLAN.md`.
- The shop books drop-off windows, not fixed appointment times.
- Phone is the main contact channel.

## Suggestions beyond the deliverable
- Connect a real backend and real slot capacity.
- Send an SMS confirmation that shows the tag number.
- Add a shop-side view of the day's tags.
