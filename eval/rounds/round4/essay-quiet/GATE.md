# Quality gate

Rendered with Playwright 1.65.2 (Chromium) from the shared tools folder. Screenshots are in `screenshots/`; each name gives the width and state. Contrast ratios were computed from the token values.

## Foundation

- **Purpose: Pass.** At 1280 and 360 (`1280.png`, `360.png`), the title, author, reading time and opening lines are on the first screen. On return (`1280-return-notice.png`, `360-return-notice.png`), the next step, "Return to my place", is the only bordered control on screen.
- **Hierarchy: Pass.** Blurring `1280.png` leaves the title first, the body text second and the running head third. There are five type levels (title, byline, body, verse and notes, meta) and they are separated by size and style rather than colour. The return note is a step below the title and above the body.
- **Composition: Pass.** Everything sits on one left edge inside a 33.5 rem block. Verse is the one deliberate indent and the ribbon is the one element in the margin (`1280-returned-ribbon.png`). The page has two hairline rules, one under the running head and one above the colophon, and each separates chrome from text. There are no cards or boxes. The only filled surface is an open note, which is an object the reader opened.
- **Affordance: Pass.** The primary action is a bordered button. Secondary actions ("Start from the beginning", "Close note") are underlined text buttons, styled the same everywhere. Note references are green numbers that turn into a tinted chip when their note is open. Informational text never looks clickable.
- **Workflow: Pass.** These flows were exercised by script (`func.js` in the temp folder):
  - Scrolling to paragraph 12 saved `{"i":12,...}`. After a reload the note read "You stopped about 44 per cent of the way through... About 10 minutes left."
  - A short scroll with the note still unanswered did not overwrite the place.
  - "Return to my place" scrolled to paragraph 12, moved focus there and hung the ribbon.
  - Reaching the end saved `done:true`, and the next visit shows the finished state (`1280-finished.png`).
  - Theme choice persisted across a reload.

  States are captured in screenshots: start over (`1280-start-over-success.png`), storage blocked (`*-storage-blocked-error.png`, simulated with `?storage=off`) and note open (`*-note-open.png`). Loading, empty and no-results do not apply because the whole text ships in the page.
- **Accessibility: Pass, with limits.**
  - axe-core found no violations at 1280 light, 360 dark and 1280 with a note open.
  - Keyboard: the skip link comes first. Theme radios are 44 px tall. Note buttons open with Enter, and Escape closes them and returns focus to the reference (scripted).
  - Focus is visible as a 2 px green outline (`360-focus-return-button.png`).
  - Contrast in light: ink 15.2:1, secondary 7.3:1, links 8.0:1, ribbon 7.2:1. In dark: 12.9, 7.5, 9.2 and 6.5. Notes measured on their tint are all at least 6.7:1.
  - Reflow: scrollWidth is 320 at 320 px and 640 at 640 px. With text at 200% in a 640 px viewport there is still no sideways scroll.
  - Target size: note references show 12 by 18 px, but each carries a 24 by 24 px hit area through a pseudo-element, and they are inline in a sentence, which is an exception in any case.
  - Reduced motion: the ribbon does not animate and the scroll jumps (`1280-reduced-motion-returned.png`).
  - Screen reader not tested.
- **Responsiveness: Pass.** The page was checked at 360 and 1280, and reflow at 320 and 640. At narrow widths the page is recomposed rather than shrunk: the running head wraps onto two lines, body text steps down to 19 px, verse indents less, and the ribbon narrows to 6 px so it fits the 22 px gutter (`360-returned-ribbon.png`). Dark was checked at both widths (`1280-dark*.png`, `360-dark-note-open.png`), and so was a manual Dark choice on a light system.
- **Content: Pass.** The essay and its two notes are the real public-domain text, and the colophon names the source. Reading times are computed from the word count and labelled "about". No claims, metrics or features are invented.
- **Engineering: Pass.** The page is one file of about 139 KB with no external requests (the shoot script and a request listener reported none). There are no dependencies, and the page builds from `build.js` plus `template.html` in the temp folder. No page errors were reported.

## Identity

- **System fidelity:** Not applicable; there is no design system (Creative freedom).
- **Distinctiveness: Pass.** The signature moment is the ribbon marker and the place note. It comes from the ritual of setting a book down, it is still and small as Quiet asks, and it works with reduced motion. I re-ran the tell scan on the build:
  - Warm cream with terracotta: avoided with a cool paper and a green that is used three times.
  - Centered column: justified by the single focal point, and text is left-aligned.
  - No eyebrows, pills, cards, numbered markers, arrows, fade-ups, progress bars, middle-dot meta or sign-up block.
  - The ribbon is a margin object with a swallowtail end, not a left-border callout.

  A pattern this skill tends to repeat is a single serif column on off-white. Here it is driven by the task, and the identity comes from the ribbon and the green, not from the column.

## Polish

- **Craft: Pass.**
  - Curly quotes, a real ellipsis and balanced title wrapping are in place, with non-breaking spaces in "20 minutes" and "44 per cent".
  - Hyphenation is on for justified-feeling ragged text at narrow widths.
  - Lining figures are used in note references.
  - Transitions are listed explicitly, never `transition: all`.
  - The element check passes: each element is either text, orientation (running head, colophon) or the place-keeping function, and no decoration was found without a role.
  - Minor issue: Gutenberg's ":--" before a verse quotation renders as ": –". It is faithful to the source but looks slightly odd. I left it as it is.

## Fonts

- **Embedded fonts: Pass.** Newsreader 400, 400 italic and 500 (SIL OFL) are embedded as woff2. That is 3 files, about 70 KB raw and about 94 KB encoded, with `font-display: swap`.
- **Fallback with web fonts blocked: Pass, with a caveat.** `1280-nofonts.png` and `1280-nofonts-reading.png` render in plain Georgia, and the hierarchy, small-caps opening and verse indents survive. The tool removes every `@font-face`, including my size-adjusted local fallbacks. So that render shows unadjusted Georgia, a little wider than Newsreader.
- **Metric matching: measured, not rendered.** I measured it by canvas text width over four paragraphs: Georgia at 95.5%, Georgia Italic at 87.5%, Times New Roman at 104.3%.
- **Platform fallbacks: Not verified.** macOS and Linux fallbacks (Georgia on Mac, Liberation Serif or other serif on Linux) were not rendered.

## Summary

Verified:
- renders at 360 and 1280 in light, dark, reduced motion and no web fonts
- all reading-place states, plus the notes opening and closing
- axe at three configurations
- a keyboard focus order run
- reflow at 320 and 640, and 200% text
- the external-request check
- computed contrast

Not verified:
- screen readers
- browsers other than Chromium
- real devices and touch
- the macOS and Linux font fallbacks
- the size-adjusted fallback faces in a render, since the tool strips them
- a throttled-network font check, which does not apply because the fonts are embedded and nothing is loaded over the network

Assumptions:
- No essay was supplied, so a public-domain essay stands in as real content.
- Readers read across sittings.
- Place-keeping in localStorage is acceptable and is disclosed in the colophon.

Suggestions beyond the deliverable (not built):
- a text-size control
- a print stylesheet review
- a ribbon that also syncs across devices, which would need an account
