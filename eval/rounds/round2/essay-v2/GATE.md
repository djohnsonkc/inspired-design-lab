# essay-v2 quality gate

Skill: inspired-design @ f196f55. Ambition: Balanced (default). Rendered in Chromium (Playwright 1.65.2) at 1280 and 360, light and dark, with and without reduced motion.

## Foundation
- Purpose: Pass. Title, dek and the first paragraph are visible at 1280 and 360 with nothing above them but the notes toggle (`screenshots/1280.png`, `360.png`).
- Hierarchy: Pass. Squint test holds: title, then body column, then graphite notes. Section heads use italic and space, not size jumps.
- Composition: Pass. One text edge and one margin edge at 1280; the empty right margin above the first note is deliberate (it is the page's margin). Notes align to their passage and never overlap (`1280-note-linked.png`, `1280-full.png`).
- Affordance: Pass. The only controls are the notes toggle, the narrow-width note buttons and one footer link. The underlined passages are not clickable and do not look like links (pencil line, not a text-decoration link style).
- Workflow: Pass. Notes can be hidden and shown; the choice is remembered on the device (`1280-notes-hidden.png`). At 360 each note opens under its paragraph with `aria-expanded` (`360-note-open.png`).
- Accessibility: Pass with limits. axe-core 4 (wcag2a/aa, 2.1aa, 2.2aa, best-practice): 0 violations at 1280 and 360, light and dark. Keyboard pass: skip link, toggle, note buttons, footer link in reading order, all with a visible 2px outline. Note buttons are 32x32 (above the 24px minimum). Graphite #54524C on #F3F3EF is about 7:1; dark graphite #A8A49B on #17171A about 7.2:1. Screen reader not tested.
- Responsiveness: Pass. No horizontal scroll at 320 or 640 (640 stands in for 1280 at 200% zoom). At narrow widths the margin recomposes into disclosures rather than shrinking.
- Content: Pass. The essay and notes are original, labeled as written for this sample. The one historical reference (Fermat's margin note, the three-century search) is accurate; the scribes' complaints are described without invented quotations.
- Engineering: Pass. Single self-contained file, no external requests, no console errors during capture.

## Identity
- System fidelity: Not applicable (greenfield, Creative freedom).
- Distinctiveness: Pass. Signature moment is the pencil arriving: the underline draws under each annotated passage once, then the handwritten note fades in beside it; hover links the two (`recording-1280.mp4`, `1280-note-linked.png`). Reduced motion shows both immediately (`1280-reduced-motion.png`). Tell scan: no cream, no terracotta, no eyebrows, no middle dots, no scroll fade-ups on sections. Handwriting font kept to notes, justified by the subject. Pattern this skill may repeat: a left-weighted text column with a side margin; here it is the subject itself.

## Polish
- Craft: Pass. Curly quotes, balanced headings, pretty wrapping, `transition` lists explicit properties, only background-size and opacity animate. Minor: at 360 the pencil underline runs under the note button because the button sits inside the passage to stay on its line; left as is.

Verified: rendering at 1280 and 360 in light, dark and reduced motion; note toggle; narrow disclosures; keyboard order and focus; axe; overflow at 320 and 640; a 20s recording at 1280.
Not verified: screen readers, Safari and Firefox, real 200% browser zoom (approximated by a 640px viewport), print layout (styles written, not rendered).
Assumptions: the essay content and reading context listed in PLAN.md.
