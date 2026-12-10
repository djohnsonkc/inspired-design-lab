# essay-quiet quality gate

Skill: inspired-design @ f196f55. Ambition: Quiet (stated). Rendered in Chromium (Playwright 1.65.2) at 1280 and 360, light and dark, reduced motion, first and return visits.

## Foundation
- Purpose: Pass. Title, dek and the opening paragraph are above the fold at both widths (`screenshots/1280.png`, `360.png`). Nothing competes with the text.
- Hierarchy: Pass. Modest centered title, small-caps section heads, small-caps first line of each section, notes one step down in size and tone. Squint test: the text block dominates, which is the point.
- Composition: Pass. Title, running head and text share one axis; at 1280 the column shifts left so the notes fit in the right margin and the running head shifts with it (`1280-running-head.png`).
- Affordance: Pass. The only interactive elements are the skip link, the resume link (return visits) and the numbered note buttons at narrow widths, which are underlined. Note marks at wide widths are plain text and not focusable, because the note is already visible beside them.
- Workflow: Pass. Reading position is saved per section on this device; a return visit shows "You left off in Writing back. Continue reading" (`1280-return-visit.png`, `360-return-visit.png`); reaching the end clears it. Running head names the current section once the title has scrolled away.
- Accessibility: Pass with limits. axe-core 4 (wcag2a/aa, 2.1aa, 2.2aa, best-practice): 0 violations at 1280 (return visit) and 360 (note open), light and dark. Keyboard: skip link, resume link, note buttons in reading order, visible 2px outline. Note buttons are 24x24, the minimum; inline in text, so also covered by the inline exception. Quiet #66625B on #FAFAF7 is 5.8:1; dark #9F998E on #1B1A18 is 6.2:1. Running head is `aria-hidden` because it repeats the headings. Sections have `scroll-margin-top` so the running head never covers a jumped-to heading. Screen reader not tested.
- Responsiveness: Pass. No horizontal scroll at 320 or 640. Long section names truncate with an ellipsis in the running head.
- Content: Pass. Same original sample essay as essay-v2, labeled as written for the sample.
- Engineering: Pass. Single self-contained file, no external requests, no console errors.

## Identity
- System fidelity: Not applicable.
- Distinctiveness: Pass. Signature is still: the book-style running head and the resume line, both from the printed-book world the essay is about, both without motion. Reduced motion is identical by design (`1280-reduced-motion.png`). Identity comes from Palatino's old-style figures, small caps and indented paragraphs with no gaps, not from effects. Tell scan: centered title block (book convention, justified in the plan), small caps are the headings themselves, superscript numbers are a real sequence; no hand font, no animation, no toggles.

## Polish
- Craft: Pass. Curly quotes, old-style figures in text, lining figures in note numbers, balanced headings, end mark after the last paragraph. Nothing animates, so there is no motion to check.

Did it stay quiet? Yes. The only change the reader sees while scrolling is the running head appearing and its section name changing, both instantly. The recording (`recording-1280.mp4`) shows scrolling, the running head and a return visit, because there is nothing else to show.

Verified: renders above, axe, keyboard order and focus, overflow at 320 and 640, return-visit state, note disclosures.
Not verified: screen readers, Safari and Firefox, real browser zoom, print (styles written, not rendered).
