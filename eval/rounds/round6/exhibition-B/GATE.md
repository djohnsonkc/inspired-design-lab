# GATE: "Which Way Is Up?"

The page was served over a local HTTP server and rendered in headless Chromium (Playwright) at 1280×800 and 390×844, in light and dark, with extra checks at 320 px, at 200% root text size, with reduced motion, keyboard-only and with a failed image load. Screenshots are in `screenshots/` (60 files, named `<width>-<theme>-<nn>-<state>.png`).

## Quality gate
**Foundation**
- **Purpose: Pass.** In the entrance render at both widths you can see the question, a one-sentence explanation of the exhibition, a main action ("Begin the turn") and a second action ("Browse all 18 maps") above the fold (`*-01-entrance.png`).
- **Hierarchy: Pass.** Blurring the entrance render leaves three things in order: the title, the compass, then the main button. In the story, the map is the main mass and the text panel is clearly second. In the map room, the order is heading, then timeline, then filters, then prints.
- **Composition: Pass.** The map room and the sources section share one 1240 px column. The story leaves that column on purpose and runs full bleed. On a phone the layout is rearranged, not shrunk: the stage fills the screen, the text panel sits at the bottom, the compass readout moves to the top-right, and the station ruler is hidden there because scrolling already gives the order. Gallery mats have no borders or shadows. Every decoration (rhumb lines, needles, loupe) carries meaning.
- **Affordance: Pass.** Filter chips, prints, timeline needles, ruler stations and "Look closer" items are all real `<button>`s. Selected states use fill or a border plus `aria-pressed`. The same action, opening a map, opens the same dialog from four places (print, needle, story link, deep link).
- **Workflow: Pass.** Filters write to the URL (`?up=…&kind=…`), and the viewer writes to the hash (`#view-id`), so Back closes the viewer (verified). A deep link opened the Washington plan with the filters restored (verified). The no-results state names the problem and offers "Show all 18 maps" (`*-05-no-results.png`). Image loading shows a status line. A blocked full-size image produces a visible fallback message and a smaller copy (verified by aborting the request).
- **Accessibility: Pass with limits.** Contrast was computed from the tokens. Text pairs range from 4.74 to 15.4:1 (the lowest is verdigris on the stage colour, used for focus and links). The rule colour (control borders) is 3.07 to 4.92:1. Detail-button borders were raised from a hairline to the rule colour after checking. Keyboard checks: the skip link is first in the tab order and jumps to the map room. Enter on a print opens the modal and moves focus to Close. Tab stays inside the dialog, apart from Chromium's normal stop on browser UI. The canvas accepts arrows, + and −, 0 and R. Escape closes the dialog and returns focus to the print that opened it. That last step was broken at first because the browser focused the `#room` fragment after `history.back()`; it is fixed and verified. Hidden controls are no longer focusable: a global `[hidden]` fix stopped `.btn` from overriding it. Focus uses `:focus-visible` with a 3 px verdigris outline. Reflow: no horizontal scroll at 320, 390 or 1280 px (`scrollWidth` equals the viewport width). At 200% text there is no horizontal scroll and the panels grow. At that size the story's station ruler can sit under the bottom of a long panel; the panel draws on top and stays readable. Nothing moves on its own for longer than 5 s: the entrance runs about 2.9 s, once. Screen reader: **Not verified**. No assistive technology was run, so roles, names and `aria-live` were checked only in the code.
- **Responsiveness: Pass.** Inspected at 320, 390 and 1280 px in both themes. Touch targets are at least 40 px (chips) and 44 px for the main controls. The timeline stacks needles into lanes so none overlap at any width.
- **Content: Pass.** All images and metadata come from `supplied/LICENSES.md`, and every image has a credit on the page with its licence, edits and a source link. Claims are limited to well-established facts. Anything I could not confirm by looking at the image was left out: for example, the orientation of the Tenochtitlan city plan is not stated; only the Gulf chart's is, inferred from its own labels. Detail positions were placed by looking at gridded previews of each image. Terms are consistent: "Top of the sheet" and "Look closer" are used everywhere.
- **Engineering: Pass.** Vanilla HTML, CSS and JS; no libraries. Across all four contexts there were zero external requests at runtime, zero page errors and zero console errors. Fonts are self-hosted, with their OFL licences in `assets/fonts/`.

**Identity**
- **System fidelity: N/A.** This is greenfield work. Tokens live on `:root`, with dark overrides for both the system preference and an explicit choice.
- **Distinctiveness: Pass.** The signature is the needle, and it comes from the subject. On the stage the map turns (Hereford a quarter turn so Europe appears, al-Idrisi half a turn, the portolan freely) while the needle swings and the label changes (`*-02-turn-step02/06.png`). The same needle appears on every print and on the timeline. With reduced motion, the turns crossfade instead, the needle jumps, and the entrance renders already drawn (verified at 200 ms; the label reads North after the Hereford turn). Tell scan: Floor: none found. Reflex items kept, each with a reason: a serif display face with a red accent (IM Fell is from the maps' own era; the red is the portolan and rubrication red and means only "north / you are here"); the damped needle swing (real compass behaviour, entrance only, removed under reduced motion). Removed during the scan: a hover-scale on gallery images.

**Polish**
- **Craft: Pass.** Curly quotes, an ellipsis character and tabular figures on dates and counts. Headings use `text-wrap: balance`. Hereford and Piri Reis were given transparent backgrounds, so they no longer show white corners on the stage. The loupe strokes were made stronger on phones after a render showed them too faint. Gallery thumbnails were fixed after a render showed tall maps cropped.

## Verified
Renders at 320, 390 and 1280 px in light and dark; reduced motion; 200% text; keyboard path through the dialog and focus return; Back-button close; deep link and URL filters; image-error state; no-results state; no external requests; token contrast maths.

## Not verified
- Screen readers.
- Safari and Firefox: only Chromium was run, and `100svh`/`dvh` and WebP alpha were not tested elsewhere.
- Real touch pinch: the code handles two pointers, but this was not exercised.
- Platform font fallbacks: only the loaded fonts were rendered.
- Throttled-network font swap.

## Assumptions
The audience is general museum visitors (a guess). There were no inspiration references, so there is no Borrowing note. Image weight is about 21 MB on disk; story images load station by station and viewer images on demand.

## Suggestions beyond the deliverable
- A deep-zoom tile set for the very large originals.
- Audio narration for each station.
- A "draw your own north" activity for classrooms.
