# Quality gate: Stoopswap landing page

All evidence comes from rendering `index.html` in Playwright Chromium with the round3 tools (`shoot.js`, `kb.js`), plus two small Playwright probes run from my temp folder. Screenshots are in `screenshots/`; the recording is `recording-1280.mp4`.

## Foundation

- **Purpose: Pass.** At 1280x800 (`1280.png`) the headline, the pitch, the ZIP check and the top half of the street are all above the fold. At 360x780 (`360.png`) the headline, pitch and the full ZIP check fit on the first screen.
- **Hierarchy: Pass.** Squint test on `1280.png`: the headline, then the boxed ZIP check with its hard offset shadow, then the street band. Only one filled dark button per decision (Check my street, then Join the list, then Write an ask in the dialog). Secondary actions are outline (Try again) or underlined text (Take me off the list).
- **Composition: Pass.** One 1120 px column with left-aligned text; the street band is the one deliberate full-width break. The street recomposes from 6 houses in a row (1280) to 3 (768 to 1000) to 2 (360), not shrunk (`360-full.png`). No card grids: steps sit on open ground, rules are one taped notice, questions are a ruled list.
- **Affordance: Pass.** Windows with plants are real `<button>`s with hover tint and a visible focus ring; windows with curtains are decorative and `aria-hidden`. House plaques and tags are not interactive and do not look like buttons (no fill change on hover). Offering or Wanted is a radio group styled as a segmented control.
- **Workflow: Pass.** ZIP and join flow covers: empty ZIP (`360-zip-error-empty.png`), invalid ZIP (`360-zip-error-invalid.png`), checking with delayed sprout spinner (`360-zip-loading.png`), street not open plus join form (`360-not-open.png`), invalid email (`360-email-error.png`), joining (`360-joining.png`), joined with a very long email (`360-success.png`), already on the list after reload (`360-already-on-list.png`), removed (`360-removed.png`), network failure with retry and input kept (`360-network-error.png`, via `?fail=1`; also triggered when `navigator.onLine` is false). Focus moves to each result. The success state says plainly that this prototype saves in the browser and sends no email, so the form does not fake success. Footer "Check your street" focuses the ZIP field.
- **Accessibility: Pass, with limits.** axe-core: 0 violations at 1280 light, 360 dark, 1280 with the dialog and ask box open, and 360 with the join error showing. Keyboard (`kb.js` at 1280 and 360): skip link first, logical order through header, ZIP, mode radios, the 8 listing windows, then FAQ summaries; every stop has a 3 px solid outline plus a halo. Dialog probe: Enter on a window opens the native modal dialog with focus on Close; Tab cycles Close and Write an ask (Chromium also lets focus reach the browser chrome, its native modal behavior); Escape closes and returns focus to the exact window. Mode change via arrow keys updates every window's accessible name and announces the change in a polite live region. Target sizes: smallest interactive targets are the brand link (34 px tall) and the hidden radio inputs, whose labels are 40 px tall; everything else is 44 px or more. Reflow: `document.scrollWidth` is 320 at 320 px (after fixing a header overflow, see below). Text resize: root font size set to 200% gives no horizontal overflow at 640 or 1280 (after a fix). Contrast: axe passed in both themes; tags, signs and the notice use fixed ink on paper in both themes. Screen reader not tested.
- **Responsiveness: Pass.** Inspected at 360 and 1280 in light and dark (`360-full.png`, `360-dark-full.png`, `1280-full.png`, `1280-dark.png`, `1280-dark-street.png`), plus scrollWidth checks at 320 and 640. 768 checked only through the 3-houses breakpoint in the CSS, not screenshotted.
- **Content: Pass.** No user counts, ratings, testimonials or logos. Every listing is labeled "Example listing" and the street is introduced as "an example block, drawn for this page: every listing below is made up". Status is honest everywhere: "early access", "Not open on any street yet". In-app features described in How it works and the FAQ (Left it / Got it, chat, flyers "on the way") are product copy I wrote under the guess that the app is in early access; see assumptions. Terms are consistent: street, list, stoop, neighbor, no. 18.
- **Engineering: Pass.** One file, 143 KB, fonts embedded as base64 woff2. No dependencies at runtime. The tools reported no page errors and no EXTERNAL REQUEST on any run; my probe also counted 0 non-file requests. The only `http` string is the SVG namespace. localStorage reads and writes are wrapped in try/catch.

## Identity

- **System fidelity: Not applicable.** Greenfield, Creative freedom; tokens are CSS custom properties for both themes.
- **Distinctiveness: Pass.** The signature is the street: listings live in windows, wanted signs are taped to the glass, the house numbers give "two doors from you" its meaning, and the night theme lights the windows (`1280-dark-street.png`). It responds to use: plants pop onto the sills house by house on arrival (`1280-entrance-midway.png`), Offering or Wanted flips plants to signs (`1280-wanted.png`, recording), a window opens its listing. Reduced motion: everything is present at first paint (`1280-reduced-motion.png`, taken 150 ms after load) and changes crossfade without movement. Fallback fonts (`1280-fallback-fonts.png`): Arial Black and Segoe Print stand in and the page stays readable and in character.
  - Reflex tells re-scanned: no gradient text, no glow blobs, no eyebrow labels, no stats hero, no three icon cards, no bottom sign-up block, no hover lift, no bounce easing, no `transition: all`, no arrows on buttons. Kept with reasons: numbered markers on How a swap works (it is a real sequence); a handwriting face (window notes and the rules notice only, in-world); pastel fills (house paint, tied to "neighborhood"); a sky-blue page rather than cream, which avoids the cream-and-terracotta tell. Terracotta pots appear only on some plants because pots are terracotta.
  - Self-repeat check: the hard offset shadow on the ZIP panel is a recurring move of mine; kept because it makes the single form read as a sign hung on the street, but it is the one element closest to a habit.

## Polish

- **Craft: Pass, with notes.** Curly apostrophes and a real ellipsis in UI strings; balanced heading wraps; durations named by role (feedback 160 ms, transition 240 ms, entrance 520 ms) with ease-out. Notes: the dialog's "grow from the window" origin is approximated from the window position and is subtle; the "Spider plant babies" title breaks as "Spider / plant babies" at narrow widths because of balanced wrapping and the Close button, which reads fine but is not ideal.

## Fixes made after the first render

1. Window tags were truncated ("Spider pl...") at 1280 and 360: shortened tag names, centered tags under the sill, allowed wrapping.
2. Hero pushed the street below the fold at 1280: smaller h1 (3 lines), wider text column; the street now shows in the first screen.
3. ZIP placeholder "11215" looked like a typed value in the empty-error state: removed both placeholders and moved the example into the hint.
4. 320 px reflow: header overflowed to 353 px; the theme button drops "street" under 400 px.
5. 200% text: tags overflowed by 9 px; they now wrap.
6. Dialog plant art had no sill and floated: added a sill.

## Verified
Screenshots at 360 and 1280, light, dark, reduced motion, fallback fonts, mid-entrance, Wanted mode, both dialogs, FAQ open, and all ten form states; axe on four page states; keyboard order at 1280 and 360; dialog focus in, Escape and focus return; theme persistence across reload; reflow at 320; 200% text at 640 and 1280; zero external requests; recording of entrance, mode flip, dialog, ZIP and join flow and the theme switch.

## Not verified
Screen reader output; real browser zoom (I scaled root font size instead); 768 px screenshots; Safari and Firefox (`:has()` styles the segmented control; without it the radios still work but the selected pill would not fill); touch devices; behavior with system dark mode changing live while the page is open.

## Assumptions
Product name "Stoopswap" is a placeholder; the app is in early access, US only; streets open at five neighbors; house-number-only privacy, Left it / Got it handoff, chat and flyers are product behavior I wrote, not facts given in the brief; the waitlist has no backend, so the prototype stores sign-ups in localStorage and says so.

## System gaps
None; no design system.
