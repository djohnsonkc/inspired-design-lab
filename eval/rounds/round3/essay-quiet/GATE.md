# Quality gate

Built: `index.html`, one self-contained file (243 KB). Rendered with Playwright 1.65 Chromium through the shared `shoot.js` and `kb.js` tools. Screenshots are in `screenshots/`; `recording-1280.mp4` (23 s) shows reading, marking two passages, the marks list, erase and undo, jumping back to a passage, and the theme switch. No page errors and no EXTERNAL REQUEST lines were printed in any run.

## Foundation

- **Purpose: Pass.** At 1280 and 360 the collection line, title, author and provenance come first and the essay's first line is on screen at 1280 (`1280.png`); at 360 the opening is one short scroll below the epigraph (`360.png`, `360-full.png`). Nothing else competes.
- **Hierarchy: Pass.** Levels visible in the render: title (60 px), byline (italic), body (21 px), notes and labels (15 px, quieter ink). Squint test on `1280.png`: title, then the text block, then the margin notes. Margin notes never outweigh the column.
- **Composition: Pass.** Three shared edges: pencil gutter, text column, notes margin (`1280-full.png`). Header, column, "Your marks" and colophon share one left edge. Measure: about 66 characters per line at 1280, about 68 at 768, about 38 at 360 (counted from `1280.png`, `768.png`, `360.png`). Containers: only the resume notice and the open note at narrow widths have a surface, each because it is a separate object the reader acts on. The pencil gutter collapses below 704 px and the notes margin below 1024 px (recomposed, not shrunk: notes become inline disclosures, mark controls move under each passage).
- **Affordance: Pass.** Interactive elements are green underlined text (links, text buttons, note numerals at narrow) or pencil-grey small-caps controls (mark, unmark, theme). Notes at 1280 are not interactive and their superscripts are grey, not green, so nothing informational looks clickable. "mark" is styled the same beside every passage; "unmark" matches it in the list.
- **Workflow: Pass,** with one state not verifiable here (copy success, see below). Verified by rendering:
  - first visit (`1280.png`), return visit with resume offer naming the opening words (`1280-resume-return-visit.png`, `360-resume-return-visit.png`), resume taken (`1280-resume-continued.png`);
  - mark drawing (`1280-marked-drawing-midway.png`), marked (`1280-marked.png`, `360-marked.png`);
  - "Your marks" empty (`1280-your-marks-empty.png`, `360-your-marks-empty.png`) and filled (`1280-your-marks.png`, `360-your-marks.png`);
  - erase with Undo (`1280-erased-undo.png`) and restored (`1280-undo-restored.png`);
  - copy blocked: headless Chromium refused clipboard access, so the real failure path rendered: message plus a selected text box to copy from (`1280-copy-result.png`);
  - storage blocked: `localStorage.setItem` made to throw, then a passage marked: a dismissable notice at the point of action (`1280-storage-error-at-mark.png`) and a standing explanation in "Your marks" (`1280-storage-error.png`);
  - note open at narrow width (`360-note-open.png`, `360-dark-note-open.png`).
  - Loading: not applicable as a state; the page is one static file. While web fonts decode, text shows at once in the metric-matched fallback.
- **Accessibility: Pass** for what was checked; screen reader not tested.
  - axe-core: 0 violations at 1280 and 360, light and dark.
  - Keyboard (`kb.js`): order is skip link, theme, then each mark control in essay order (with note buttons interleaved at 360); every stop has a 2 px solid outline (`1280-focus-skip.png`, `1280-focus-mark.png`). Note buttons close with Escape; the storage notice closes with Escape and does not trap focus. Erase moves focus to Undo; Undo returns focus to "Copy marked passages"; removing a mark from the list moves focus to the next "unmark" or to the list's status line.
  - Names: mark controls read "mark the passage beginning “Just now, when every one is”" (visible label first); note buttons read "Note 1" with `aria-expanded`; mark state uses `aria-pressed` and the visible word changes to "marked", so state is never colour alone.
  - Contrast (computed from the tokens): light ink 14.3:1, quiet ink 6.3:1, pencil 5.1:1, link 7.2:1 on paper; on the wash surface, the lowest is pencil at 4.6:1. Dark: ink 11.5:1, quiet 6.8:1, pencil 7.0:1, link 8.5:1; lowest on wash 5.9:1. Rules (1.5:1) are decorative separators, not component boundaries.
  - Reflow: scrollWidth equals viewport at 320 and 640 (`kb.js`); `320.png`.
  - Text at 200%: root font size doubled at 1280 and 360; text rewraps with no loss or overlap (`1280-text-200pct.png`, `360-text-200pct.png`).
  - Target size: mark controls 54 x 28 px at 1280 and 59 x 36 at 360, theme 99 x 44. Note numerals are inline in a sentence (the SC 2.5.8 inline exception) and carry a 32 px invisible hit area.
  - Motion: no auto-moving content. Reduced motion: the pencil line appears whole at once (`1280-reduced-motion-marked-instantly.png`, captured 60 ms after the click); note reveal and smooth scrolling are off.
- **Responsiveness: Pass.** Rendered at 320, 360, 768 and 1280, light and dark, plus 200% text. No horizontal scroll at any width tried.
- **Content: Pass.** The essay is real and complete (Project Gutenberg #386, public domain in the US), with Stevenson's spelling, italics and punctuation, including his own em dashes, the only ones on the page. The 15 margin notes are this edition's factual glosses and are labelled as such in the header. No invented figures; "3,691 words" is counted by the build script from the page text. One date I stated from memory and did not check against a source: first printing in The Cornhill Magazine in 1877.
- **Engineering: Pass.** No dependencies at runtime; one HTML file; data URIs only. Build is a Python script in the temp folder that inlines the text, notes and fonts.

## Identity

- **System fidelity:** not applicable; greenfield, Creative freedom. All colours are semantic custom properties with one dark redefinition.
- **Distinctiveness: Pass.** Tell scan on the build:
  - Floor: none found.
  - Reflex, each with its reason: serif on a light page (long reading; the light paper is a grey-green from the essay's lanes, not cream, and there is no terracotta accent); small-caps labels (five uses, never as a tracked eyebrow over every heading); hairline rules (under the header, above "Your marks", and between items in the marks list, where they separate excerpts that are otherwise all italic); the storage notice uses a dark surface and shadow because it must float over text. No cards, pills, gradients, stats, arrows on links, middle-dot meta, decorative icons beside headings.
  - Signature moment at Quiet: the graphite pencil line that draws itself beside a passage you mark, unsteady and the same each time for that passage, with an instant version under reduced motion. It is small, noticeable on use, and comes from the reader's own habit with a printed book. A patterns-this-skill-repeats check: a "margin as reader's space" idea could recur on other reading briefs; here it is tied to this essay's density of allusion, so I kept it.
  - Element audit: the theme dot, resume notice, epigraph, rules and colophon each carry information or a function; the short rule under the header was kept as the only break between front matter and text.

## Polish

- **Craft: Pass,** with two minor notes.
  - Curly quotes and a real ellipsis throughout; hanging opening quotes in the epigraph and the Bunyan-style dialogue (`1280-dialogue.png`); old-style figures in text, lining figures in note numbers; balanced title wrap; non-breaking spaces in "3,691 words" and "eBook 386".
  - Motion: pencil draw 620 ms (a larger, deliberate movement); state colour changes 160 ms ease-out; note reveal 160 ms; only `opacity`, `transform` and `stroke-dashoffset` animate; no `transition: all`.
  - Minor: at 1280 a margin note sits one line below its reference when the reference falls late in a line (float behaviour, `1280-marked.png`, note 3). Left as is; it stays beside the right paragraph.
  - Minor: opening a note at 360 splits the paragraph at that point (`360-note-open.png`). Chosen over putting notes at the end of these very long paragraphs, where they would be far from their reference.

## Fonts

- Alegreya (variable, roman and italic, latin) and Alegreya SC 500 (latin), SIL OFL 1.1, from the `@fontsource-variable/alegreya` and `@fontsource/alegreya-sc` npm packages, embedded as base64 woff2 with `font-display: swap`. Budget: 3 files, about 119 KB raw (about 160 KB base64).
- Fallbacks with measured metric overrides. Widths measured in Chromium on 6,000 characters of the essay: `size-adjust` Georgia 91.51%, Times New Roman 100.14%, Noto Serif 84.63% (Noto measured from its own woff2, fetched only for measuring), ascent and descent overrides scaled from Alegreya's 1.016 and 0.345 em.
- Rendered with every web font blocked (`1280-fallback-fonts.png`, `360-fallback-fonts.png`): Georgia took over with line breaks close to the Alegreya render, and the small-caps labels are kept by synthesised small caps when Alegreya SC is missing.
- Not verified: the Times New Roman and Noto Serif fallbacks (Georgia is installed here and wins first), and rendering on macOS, iOS and Android.

## Verified

Rendered screenshots at 320, 360, 768 and 1280; light, dark (system) and dark via the button; reduced motion; 200% text; web fonts blocked; every state listed under Workflow; axe-core in four configurations; keyboard order and focus outlines with `kb.js`; reflow at 320 and 640; token contrast by calculation; no external requests during any run.

## Not verified

- Copy success: headless Chromium denied clipboard permission, so only the blocked path was rendered. The success message ("Copied 3 passages.") is in the code and untested.
- Screen readers (NVDA, VoiceOver) were not run.
- Real touch devices, Safari and Firefox were not tested; only Chromium.
- Fallback fonts other than Georgia, and non-Windows platforms.
- The Cornhill 1877 date was stated from memory.

## Assumptions

- The brief named no essay, so I chose a real public-domain one (Stevenson, 1877) rather than writing filler.
- Readers read in one or more sittings on phone and laptop; marks and place are kept per browser only, which the colophon says.
- Light and dark both justified for long reading; the system setting decides first, the button overrides and is remembered.
- The storage-error screenshots were produced by making `localStorage.setItem` throw in the page, which is how a blocked or full store behaves; there is no test switch in the page.

## Changes made after rendering

- Measure moved from a fixed rem width to 29 em, after `768.png` showed about 80 characters per line.
- Note numerals placed after following punctuation, after `360-note-open.png` showed a stranded comma.
- Mark icon no longer collapses beside "marked".
- Dialogue first line now hangs its quote like the others.
- Added the at-the-point storage notice, because the first storage-error render showed the explanation only at the end of the page, far from the action.
- Added synthesised small caps when the SC face is unavailable, after the fallback render lost them.
- Passages keep 2.5 rem above them when resumed or jumped to, after `1280-resume-continued.png` showed text flush with the top edge.
