# GATE: Swapling landing page

Rendered with Playwright Chromium (`shoot.js`) at 1280 and 360, plus checks at 320 and with 200% root text. All screenshots are in `screenshots/`. `index.html` is built from `src.html` by `build.js` (fonts embedded as base64, fallback `size-adjust` filled in from `calibrate.js` measurements).

## Quality gate

**Foundation**
- Purpose: **Pass.** At 1280 the headline, lede, "Ask for an invite" and the demo all sit above the fold (`1280-hero.png`). At 360 the headline, lede and both hero buttons fit in the first screen, and the demo starts just below (`360-hero.png`).
- Hierarchy: **Pass.** Blurring the 1280 render, the first three things I see are the headline, the pink swap button with the jars, and the green invite button. That matches the plan. The demo's pink is a deliberate second focus because it is the signature moment.
- Composition: **Pass.** The hero is asymmetric (text on the left, arched window on the right as the counterweight). How-it-works hangs from a twine line with varied drops. The guide is a real table. Manners and FAQ sit in two columns, and the invite form sits on a full-bleed sprout band. Sections share the 1180 wrap edges. One fix was made: the twine SVG ran past the wrap and ended short of the last tag, so it is now contained.
- Affordance: **Pass.** Buttons are pills. The tags, table and manners list are not interactive and do not look clickable. The primary action "Ask for an invite" is styled the same in the header, the hero and the form. The swap button is pink because it is a different action.
- Workflow: **Pass.** Demo states are idle, in flight (button `aria-disabled`, picker disabled), done with a live-region sentence, and "Swap with someone else" to cycle sample neighbors. Changing the chip resets the demo. Form states were all rendered: empty errors (`*-form-errors.png`, with the first invalid field focused), pending with a spinner and "Adding you" (`*-form-pending.png`), success (`*-form-success.png`), already on the list (`1280-form-already-on-list.png`), and a storage-blocked error path (written in code, not rendered).
- Accessibility: **Pass, with limits.**
  - Skip link, landmarks, heading order and labeled inputs are in place. The radio group uses fieldset and legend, the FAQ uses native `details`, and the swap and form results go to polite live regions.
  - `:focus-visible` uses a 3px blue ring (`1280-focus-nav.png`, `1280-focus-chip-monstera.png`). Arrow keys change the chip selection.
  - Contrast was computed for these pairs: ink/paper 13:1, secondary text 7.2:1, white/leaf 6.6:1, white/pink 5.7:1, tag text 7.5:1, error/sprout 5.3:1, focus ring 5.2 to 6.5:1.
  - Chip borders were 2.98:1 against the window pane, which fails 3:1. The `--line` token was darkened, giving 3.7:1 on the pane and 4.0:1 on paper.
  - No horizontal scroll at 320, 360 or 1280. With 200% root text the 1280 page has no loss or overlap (`1280-text-200pct.png`).
  - Targets are at least 44px.
  - Not verified: screen reader pass, and true browser text zoom (only a root font-size emulation was used).
- Responsiveness: **Pass.** At 360 the layout recomposes: the hero stacks with the CTA first, the twine becomes a vertical dashed line, and the table turns into labeled stacked rows. One bug was found and fixed: the mobile caption was squeezed into a narrow column and is now a full-width note below the rows. Light theme only, by plan decision.
- Content: **Pass.** No stats, logos, ratings or testimonials. Neighbors are labeled "made-up samples". Rooting times are labeled as a rough guide. The form says honestly that details stay in this browser and are not sent. Terms are consistent throughout ("cutting", "swap", "porch drop", "invite").
- Engineering: **Pass.** A single self-contained file of about 134 KB. No external requests and no dependencies. No console errors in any run.

**Identity**
- System fidelity: N/A. Greenfield, under the creative-freedom policy. Tokens are defined on `:root`.
- Distinctiveness: **Pass.** The signature moment is the jar swap. Two jars arc past each other along a dotted pink path, then the tags swing on their strings and the roots regrow (`1280-swap-midflight.png`, `1280-swap-done.png`). Under reduced motion it becomes a 120ms crossfade with the same result and announcement (`*-reduced-motion-swap-*.png`).

  Reflex tells that remain, each with a reason:
  - Pill chips: a real single-choice control.
  - Numbered steps: a true sequence.
  - Invite block at the bottom: it is the page's one job.
  - Overshoot swing on tags: these are physical tags on string, and the swing is used nowhere else.

  Tells looked for and not present: gradients, the cream/serif/terracotta look, card grids, eyebrows, arrows on buttons, emoji, middle-dot meta, hover lift, `transition: all`.

**Polish**
- Craft: **Pass, with notes.**
  - Curly apostrophes were not used: the copy uses straight `'`, a Finish tell left as is.
  - At 360 the tags cover most of the jar body. This is acceptable because the plant and roots stay visible.

## Fonts
- The faces are Lilita One (display), Atkinson Hyperlegible 400/700 (body) and Gochi Hand (tags). All are SIL OFL and embedded as latin-subset woff2, about 65 KB total, with `font-display: swap`.
- The local fallbacks are size-adjusted from measured widths: Arial Black 76.7%, Arial 99.6% and 101% bold, Comic Sans MS / Segoe Print 88.3%.
- `1280-fonts-blocked*.png` was rendered with every url()/data: `@font-face` removed and the local() faces kept. Line breaks in the hero match the loaded version. One fix came from this check: `ch`-based measures changed with the fallback font, so they were converted to `em`.
- Not verified: fallback rendering on macOS, iOS or Android, since only Windows Chromium was rendered.

## Verified
- Chromium renders at 1280, 360 and 320, plus 200% root text.
- Demo: mid-flight and done states, plus reduced motion at 1280 and 360.
- Keyboard focus on the nav and the chips.
- Hover state, plus open and hover states in the FAQ.
- Form: errors, pending, success, and already on the list.
- Fonts-blocked render.
- Console errors: none.
- Contrast computed for the token pairs listed above.

## Not verified
- Screen readers.
- Firefox and Safari.
- Real OS text zoom.
- Fallback fonts on non-Windows platforms.
- The storage-blocked error path, which was not rendered.

## Assumptions
These come from the one-line brief:
- "Swapling" is an invented name.
- The product is pre-launch, with a waitlist by neighborhood.
- It is free and swaps only, with no sales.
- Porch drops and a walking radius are product features.

## Suggestions beyond the deliverable
- Connect the form to a real endpoint.
- Add a dark theme if analytics show demand.
- Add real neighborhood launch status once it exists.
