# Quality gate: "Walking Tours" reading page

What was rendered and run (Chromium via Playwright 1.65, axe-core 4, in this session):
- Screenshots in `screenshots/` at 360, 640, 768 and 1280 wide, light and dark, plus states (listed per dimension below).
- axe (WCAG 2 A/AA, 2.1 AA, 2.2 AA, best practice) on five page states: 1280 light, 1280 dark, 360 with a note open, 360 dark return visit, 1280 after continuing to the saved place. Zero violations in each.
- Keyboard focus order (`kb.js`) at 1280 and 360, and scrollWidth at 320 and 640.
- A functional script (`track.js`, in my temp folder) that scrolls, reloads and clicks to check place keeping, theme persistence and note toggling by keyboard.
- A render with `localStorage` blocked (`nostore.js`, in my temp folder).
- `recording-1280.mp4` (24 s): scrolling the opening, a return visit, Continue from there, switching to Dark and back to Auto, scrolling to the colophon.
- The capture tool reported no page errors and no external requests in any run. The file contains no http or https URLs.

## Foundation

- **Purpose: Pass.** Title, author and "About 14 minutes to read" are in the first viewport at 360 and 1280, and the essay begins in the first viewport at 1280 (`1280.png`, `360.png`). On a return visit the panel is the first thing below the byline and names one action (`1280-return-visit.png`, `360-return-visit.png`).
- **Hierarchy: Pass.** Squinting at `1280.png` gives, in order, the italic title, the text block, then the small margin and top bar. Levels in the render: title, colophon heading, body, byline, meta and UI, milestones; none ambiguous. The page's own voice (sans, ink-2) is clearly secondary to Stevenson's (serif, ink).
- **Composition: Pass.** One left edge shared by title, byline, panel, paragraphs and colophon at every width (`1280-full.png`, `360-full.png`). Margins carry information (time left, notes, resting place); the only rule separates text from apparatus. At wide widths each margin note is set level with its reference by script (`1280-reading.png`: note 2 sits on the line of its reference); this is approximate to within a few pixels.
- **Affordance: Pass.** Two control styles only: the pill for the Appearance choice and the one primary action, underlined text for links and the secondary "Start from the beginning". Milestones and margin notes are plain text and do not look clickable. Note references are buttons only where they do something (narrow widths); at wide widths the note is already beside the text, so the reference is a plain superscript.
- **Workflow: Pass.** First visit, return visit, continue (`1280-return-continued.png`, `360-return-continued.png`), clear saved place with a visible and announced confirmation (`1280-place-cleared.png`), reaching the end clears the place (verified by `track.js`: storage value becomes null after the colophon is reached), storage blocked with an honest message in the colophon (`1280-storage-blocked.png`), note open and close by keyboard (`360-note-open.png`, `360-dark.png`, `track.js`). Theme choice survives reload; Auto removes the saved choice (`track.js`). Deep links to `#p-n` suppress the resume panel. Loading, empty, error and no-results states do not apply: the page makes no requests and has fixed content.
- **Accessibility: Pass for what was tested; screen reader Not verified.**
  - axe: zero violations in five states, both themes, including text on the heather-wash panel and the open note.
  - Keyboard: order is skip link, Appearance radio group, (return visit) Continue, Start from the beginning, (narrow) note buttons, Back to the beginning. All show a 2px heather outline (`1280-focus-resume.png`). Continue moves focus to the resumed paragraph; clearing moves focus to the title.
  - Reflow: scrollWidth equals viewport at 320 and 640.
  - Resize: 200% page zoom at 1280 is the 640 layout (`640-as-1280-at-200pct-zoom.png`), single column, nothing lost. Text-only zoom in Firefox was not tested.
  - Target size: Appearance options 54x32, Continue 40px tall, Back link padded to about 30px tall. Note buttons have a visible glyph of about 10x13 but an invisible hit area of about 28x32, and sit inline in a sentence, which SC 2.5.8 also exempts.
  - Motion: nothing moves on its own. The only animation is the 420ms stroke when you continue to your place; with reduced motion it appears instantly and scrolling jumps (`1280-reduced-motion-continued.png`).
  - Not verified: NVDA, VoiceOver or TalkBack. The structure is semantic (h1, article, aside notes with labels, role=note for inline notes, live status region), but I did not listen to it.
- **Responsiveness: Pass.** 360, 640, 768 and 1280 rendered. Narrow is recomposed, not shrunk: margins fold away, only the milestones where time left drops below 10 and 5 minutes remain, notes open beneath their reference instead of in a margin (`360-reading.png`, `360-note-open.png`). Both themes inspected at 360 and 1280. Real touch devices not tested.
- **Content: Pass.** The essay is verbatim from Project Gutenberg #386, with the one case change stated in the colophon. Notes are factual glosses and are labeled as written for this page. No invented claims, ratings or brand. Reading times are computed from the real word count (3,149 at 230 a minute) and the method is stated.
- **Engineering: Pass.** Single self-contained `index.html` (168 KB), no external resources, no dependencies at runtime. No page errors in any run. Built from a template by a small script in my temp folder; nothing pre-existing to preserve.

## Identity

- **System fidelity: Not applicable.** Greenfield, Creative freedom; values are expressed as custom properties.
- **Distinctiveness: Pass.** The resting place (quoted sentence, one action, a drawn heather mark "You stopped here") and the roadside milestones come from the essay's subject and do real work. At Quiet ambition this is noticeable without performing. Reduced-motion version verified.
  - Reflex tells checked and justified: serif on light paper (sustained reading; paper is grey stone, accent is heather, not cream and terracotta); centered reading column (reading, with working margins); pill controls (only the two real controls).
  - Not present: gradients, cards, eyebrow labels, middle-dot meta, numbered markers on non-sequences, icons or emoji, scroll fade-ups, hover lifts, transition: all, newsletter block, arrows on links.
  - Pattern I watch for in my own work: a tinted near-black for dark mode. The dark paper here is a slate with warm, slightly dimmed text chosen for night reading, and it was checked on its own terms (`1280-dark-reading.png`, `360-dark.png`).

## Polish

- **Craft: Pass, with two small notes.** Curly quotes and a real ellipsis in the page's own copy; old-style figures in running text, lining tabular figures in milestones; balanced wrapping on the title; one rule; consistent sentence case. Hover states darken or fill, and are more visible than rest. Notes: (1) the resume excerpt cuts at a comma or word, so a long first sentence ends with an ellipsis mid-phrase; (2) a margin note can sit a few pixels above its reference line.

## Element check

Each element kept because removing it would lose something the brief needs: top bar (source and the one setting), meta line (time to read), milestones (how far is left), notes (context for a 150-year-old text), resume panel (the return visit), colophon rule and text (source, method and privacy, stated honestly). Removed during the build: a colored bar beside the resumed paragraph, which duplicated the margin mark.

## Fonts

- Alegreya 400 roman and italic, Alegreya Sans 400 and 500 (Huerta Tipográfica, SIL OFL 1.1), Latin subsets from the Fontsource npm packages 5.3.1, embedded as base64 WOFF2: 4 files, 93 KB before encoding. `font-display: swap`; fallback faces with size and metric overrides on Georgia, Times New Roman and Arial.
- With all web fonts removed (`1280-fallback-fonts.png`, `1280-fallback-fonts-top.png`), the page falls back to Georgia and Segoe UI on this Windows machine. The italic title, measure, margins and hierarchy hold; text sets a little larger and looser. The tool strips my metric-override faces too, so this shows the raw fallback.
- Not verified: fallbacks on macOS, iOS and Android (no such machines here). Android has no Georgia and would use its default serif.

## Verified, not verified, assumptions

- Verified: everything listed at the top, by rendering and scripted interaction in Chromium on Windows.
- Not verified: screen readers; Firefox and Safari rendering (subgrid and `text-wrap: balance` are assumed from current support); text-only zoom; real touch devices; non-Windows font fallbacks; print stylesheet.
- Assumptions: see PLAN.md section 8.
- System gaps: none (no system).
