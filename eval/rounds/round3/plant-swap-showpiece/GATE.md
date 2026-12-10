# Quality gate: Sillswap landing page

All evidence comes from rendering `index.html` in headless Chromium (Playwright 1.65.2, from the shared tools folder), with axe-core 4 and the `kb.js` focus-order script. Screenshots are in `screenshots/`. The recording is `recording-1280.mp4`.

## Foundation
- **Purpose: Pass.** At 1280 (`1280.png`) the headline, the one-sentence explanation, "Add my street" and the street itself all sit above the fold. At 360 (`360.png`) the headline, the lead, "Add my street" and the street framed on No. 7 also fit in the first 780 px. Each section has one job: the hero explains, the doorstep demonstrates, how-it-works and the rules reassure, and the form converts.
- **Hierarchy: Pass.** In a blurred view the first three things are the headline, the street and the cobalt button. There are three type levels with clear gaps: Shrikhand display, Figtree 17 to 22 px bold for step and section labels, and Figtree 16 px body.
- **Composition: Pass.** Everything shares one 1180 px column. The street is the single deliberate full-bleed break. The rhythm runs from a loud street to a denser doorstep panel, then to a calm, airy how-it-works section, the tilted rules note and a plain paper form. The swap panel has no card around it: the pavement tone groups it. The only boxes are on choices (selectable) and status messages.
- **Affordance: Pass.** Every choice is a bordered tile with hover, checked and focus states (`1280-matches.png`, `1280-keyboard-swap.png`). "Add my street" is the same cobalt pill in the header, the hero and the form. Secondary actions are underlined text. The informational "Next door" pills are marigold with no border or hover, so they do not read as buttons. Claimed neighbors turn dashed and their pill becomes "Swapped".
- **Workflow: Pass.** States rendered:
  - sample swap initial empty (`1280.png`), matches with the nearest neighbor preselected (`1280-matches.png`), no match with a next step (`1280-no-match-empty.png`), pending/knocking (`1280-swap-pending.png`), walking (`1280-swap-walking.png`, `360-swap-walking.png`), success with reset (`1280-swap-success.png`, `360-swap-success.png`), and the race-condition error with an alternative suggested and the claimed neighbor disabled (`1280-swap-error.png`, `360-swap-error.png`);
  - form inline errors with the first invalid field focused (`1280-form-errors.png`, `360-form-errors.png`), loading (`1280-form-loading.png`) and honest success (`1280-form-success.png`);
  - the return visit ("You added your street on ...") comes from the same code path but was **not rendered separately**.
  
  A storage-blocked error message exists in the code but was **not triggered**.
- **Accessibility: Pass (automated plus keyboard), screen reader not tested.**
  - axe-core (wcag2a/aa, wcag21aa, wcag22aa, best-practice) found 0 violations at 1280 light, 1280 dark, 360 light and 360 dark.
  - In the `kb.js` focus order, every stop has a 3 px solid outline: skip link, brand, nav, theme, hero actions, radios, form fields and submit. The radio outline is drawn on the adjacent tile label, which is visible in `1280-keyboard-swap.png`.
  - A whole swap was completed with Tab, Arrow keys and Enter only (`1280-keyboard-swap-done.png`). After success, focus moves to "Put the street back"; after a form error, focus moves to the first invalid field.
  - The street SVG is `role="img"` with a title, and all of its information is repeated in the text controls and live status.
  - Targets are at least 44 px high, except inline text links in the footer, which have none.
  - At 200% root text size, scrollWidth is 320 at 320 and 360 at 360 (`360-text-200pct.png`). Reflow: scrollWidth is 320 at 320 px and 640 at 640 px.
  - Nothing moves for more than 5 seconds automatically: the entrance lasts about 1.6 s and plays once per session.
  - Contrast was not hand-measured beyond axe. The tiny chalk names and door numbers inside the illustration are part of an image whose information is all available as text.
- **Responsiveness: Pass.** Checked at 320, 360 and 1280, plus 640 for reflow; 768 was not shot. At narrow widths the street is **reshaped, not shrunk**: the SVG viewBox frames No. 5 to No. 9 by default and pans to include whichever neighbor you pick (`360-matches.png`, `360-swap-walking.png`). The steps stack, the how-it-works line turns vertical, and the header drops the duplicate CTA below 480 px. Dark theme was rendered at both widths.
- **Content: Pass.** The sample street is labeled under the illustration and in the footer. There are no statistics, testimonials, ratings or logos. The app is described as in preview and opening street by street. The form says before and after submitting that nothing is sent. Terms are consistent: "Add my street", "sill", "swap" and "neighbor".
- **Engineering: Pass.** One self-contained 196 KB file. The tools reported no EXTERNAL REQUEST and no page errors in any of the 31 captures or the video run. Fonts are base64 inside the file. There are no dependencies. The form has a single named integration stub, `submitLaunchList()`, to replace later.

## Identity
- **System fidelity: Not applicable.** This is greenfield work under Creative freedom. The visual language is expressed as tokens on `:root`, with dark overrides.
- **Distinctiveness: Pass.** The signature is the working street:
  - an entrance where houses rise out of the pavement, windows light up and plants grow (`1280-entrance-mid.png`);
  - "wants it!" flags run up the roofs of matching houses while the others fade back;
  - a dotted route and a pin mark the chosen door;
  - on offer, the door knocks and the two plants climb down, walk the pavement to each other's houses and land on the other sill (`1280-swap-walking.png`, recording).
  
  Dark theme is "evening street", with lit windows and a moon (`1280-dark-swap-success.png`). With reduced motion, the street is static, the flags appear instantly, the swap is a 200 ms crossfade, and every text state is identical (`1280-reduced-motion-swap-success.png`).

  Tell re-scan of the build:
  - none of: gradient text, glow blobs, cream/terracotta/serif, an eyebrow label, arrows on buttons, emoji, a stats hero, fade-up per section, hover lift on cards, bounce easing or `transition: all`;
  - numbered markers appear only on real sequences;
  - the handwriting face is restricted to things people label by hand;
  - the sign-up block at the bottom is justified because the product is pre-launch and the list is the primary job;
  - the slight tilt on the plant tags and the rules note is the one decorative habit. It was kept because it comes from taped labels and the brief asks for playful.

  Repeated-pattern check (habits this skill tends to bring to every project): a hero headline on the left with copy on the right is a common habit. Here it stays because the street below it carries the identity, but it is the most generic part of the page.

## Polish
- **Craft: Pass, with notes.** Curly quotes, real ellipses and non-breaking spaces in "No. 7" are used throughout. Headings use balanced wrapping. Transitions list their properties and are 160 to 240 ms. Icons are one consistent set of filled glyphs. Plant grammar is handled per plant ("four tomato seedlings are on yours").
  - Minor: "Marek & Jo" in chalk overruns its paving slab line.
  - Minor: the selected tile's border change is modest. The tinted background carries it.

## Element check
Each element was asked whether removing it would lose something the brief needs:
- the sun and moon: kept, because they are the cue for which theme you are in;
- the cat at No. 11: kept, as character the brief ("playful") asks for, at negligible cost;
- the route line and pin: kept, because they show which neighbor is picked;
- the figcaption: kept, because it is the honesty label;
- a planned three-feature icon row: removed (see PLAN).

## Fonts
Shrikhand, Caveat (subset to Basic Latin) and Figtree, all SIL OFL from Fontsource. They are embedded as woff2 data URIs with `font-display: swap`. Budget: 3 files, 97 KB (about 130 KB as base64).

Fallback faces are metric-matched to local Arial or Arial Black using widths measured in the browser and ascent/descent values from fontTools:
- Figtree: Arial at 100.7%;
- Shrikhand: Arial Black at 94.9%;
- Caveat: Arial at 76.5%, which matches both its width and its x-height.

`1280-fallback-fonts.png` (all @font-face removed) shows the layout holding with Arial Black, Segoe UI and Segoe Print on Windows.

## Verified
Chromium renders at 320, 360, 640 (scrollWidth only) and 1280, in light, dark, reduced motion and no-fonts modes; every swap and form state listed above; axe at four configurations; keyboard focus order and a keyboard-only swap; 200% text at narrow widths; no external requests; a 1280 recording of the main interactions.

## Not verified
- Screen reader output.
- Safari and Firefox.
- Real touch devices.
- macOS, iOS and Android font fallbacks; only the Windows fallback was rendered.
- Behavior on a throttled connection, though nothing loads over the network.
- The return-visit and storage-blocked form states.
- 768 px layout.
- Manual contrast measurement of the illustration's internal text.

## Assumptions
- The name "Sillswap".
- Pre-launch, with a launch list instead of an app download.
- No money involved, and the house rules as written.
- No backend, so the form stores entries locally and says so.
- UK wording.
- The sample street is fictional and labeled as such.
