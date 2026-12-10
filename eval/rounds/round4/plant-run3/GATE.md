# Quality gate: Stoopswap landing page

Rendered with the shared Playwright (Chromium) tools at 320, 360 and 1280 px, light and dark, reduced motion, and with web fonts blocked. axe-core run on three renders. Keyboard order checked with kb.js. Screenshots are in `screenshots/`.

## Foundation

- **Purpose: Pass.** At 1280x800 (`1280.png`, `1280-results.png`) the headline, the street lookup and the street drawing are all on the first screen; after a lookup the jars and their tape labels sit at the fold edge, with the status line ("4 jars out on Larch Street") above them. At 360x780 (`360.png`) the headline, lookup field, button and sample streets fit without scrolling, which was the acceptance criterion; the street itself sits below the fold on phones.
- **Hierarchy: Pass.** Squint order in `1280-results.png`: headline, blue lookup button, the row of painted doors. Body text is system UI 17 to 18 px; display type is rationed to headings and the street sign.
- **Composition: Pass.** One 1120 px column with a shared left edge; the sky band of the street is the one deliberate full-bleed break. The street recomposes from 8 houses (1100 px and up) to 6 to 3 by 2 on phones (`360-results.png`), so jars stay at least 78 px tall as targets instead of shrinking. Removed during the build: an empty right column in the first hero draft, which pushed the street off the first screen.
- **Affordance: Pass.** Jars are real buttons with focus rings and hover (jar tilts, label underlines). The only other tape-styled element, the note on the door, is not interactive and has no hover. One primary button style everywhere, one quiet style for "Not now". The street sign is decorative (aria-hidden) and has no button styling; it sits on a pole.
- **Workflow: Pass.** States rendered: idle (`1280.png`), validation error (`1280-error.png`), loading with spinner and "Knocking on doors" status (`1280-loading.png`), jars being put out mid-sequence (`1280-putting-out-jars.png`), results (`1280-results.png`), street with no jars and a next step (`1280-empty-street.png`), label dialog (`1280-dialog.png`, `360-dialog.png`), request sent with the jar marked "Asked" (`1280-dialog-sent.png`), notify validation errors (`1280-notify-error.png`), notify success (`1280-notify-success.png`). The empty street hands its name to the notify form. Nothing claims to send: confirmations say the preview keeps data in the browser.
  - Bug found and fixed: the request form stayed visible under its success message because `.ask { display: grid }` overrode `[hidden]` (seen in the first `1280-dialog-sent.png`).
- **Accessibility: Pass (automated and keyboard), screen reader Not verified.** axe-core: zero violations on `1280`, `360-dark` and `1280-results` (after moving the preview note into the header landmark, which axe first flagged as "region"). kb.js at 1280 with results: skip link, logo, nav, theme toggle, input, button, sample streets, then the four jars in street order, all with a 3 px solid outline; targets 44 px or larger except the inline sample-street links (32 px tall, well spaced, so SC 2.5.8 holds). Dialog is a native modal `<dialog>`: focus moves into it, Escape closes it, focus returns to the jar (scripted). Status messages use `role="status"`. Errors are text with an icon, not color alone. Reduced motion: doors stay shut and jars appear with a short fade (`1280-reduced-motion.png`). Text resize to 200% was not tested.
- **Responsiveness: Pass.** document scrollWidth equals viewport at 320 and 640 (kb.js). `320.png`, `360.png`, `360-full.png`, `360-results.png`, `360-dialog.png`, `360-dark.png` inspected. Header nav links hide below 720 px (they are in-page anchors; the content follows in order); the theme toggle becomes a 44 px icon button with an accessible name.
- **Content: Pass.** No testimonials, user counts, ratings, logos or store badges. A "Design preview" note under the header and the footer both say the streets and neighbors are samples. Long name test: "Marguerite-Louise" and "Tomato seedlings" wrap inside labels without breaking the row. Product rules on the door note (free swaps only, two-day take-back) are assumptions recorded in PLAN.md.
- **Engineering: Pass.** One self-contained `index.html` (about 140 KB, of which about 92 KB is the two embedded fonts). No URLs in the file; the capture tool reported no external requests. No page errors printed. No dependencies.

## Identity

- **System fidelity: not applicable.** Greenfield, Creative freedom; values are CSS custom properties.
- **Distinctiveness: Pass.** The signature moment (doors open one after another and a labeled jar is set on each stoop that has an offer) comes from the app's own ritual and is captured mid-sequence in `1280-putting-out-jars.png`. Reduced-motion version keeps the meaning. Tell scan on the build:
  - Reflex "email sign-up at the bottom": present, justified in PLAN.md (pre-launch product; it is the real outcome for unopened streets and is reached from the empty state).
  - Reflex "numbered markers": the hopscotch numbers mark a true four-step sequence.
  - Reflex "one word of the headline in the accent color": the second sentence is in door blue. Reason: it is the other half of the swap (give, then take), not a decorative highlight. Kept.
  - Reflex "everything in cards", "three feature columns", "eyebrow labels", "arrows on links", "emoji icons", "gradient text", "cream plus serif plus terracotta": absent.
  - Dark theme is a dusk blue with lit windows, designed on its own terms (`1280-dark.png`, `1280-dark-full.png`), not a tinted near-black. Fixed during the gate: the door panel behind the house rules turned pale lavender in dusk because it used the action token; it now keeps its painted blue.
  - Pattern this skill may repeat across projects: a big rounded display face plus a handwritten accent face. Here each has a subject role (painted sign, marker on tape), but it is worth watching across runs.

## Polish

- **Craft: Pass, with minor notes.** Curly quotes and a real ellipsis in dynamic copy; balanced heading wrap; transitions list properties explicitly (no `transition: all`); only transform and opacity animate. Minor: in the fallback-font render the preview note shows slightly wider word spacing after "Design preview."; static footer copy uses straight quotes in the "would like" sentence.

## Fonts

- Gluten (variable, latin, 49 KB) and Gochi Hand (latin, 20 KB), SIL OFL 1.1, from Fontsource npm packages, embedded as base64 with `font-display: swap`. Body is the system UI stack.
- Fallback render with web fonts blocked: `1280-fallback-fonts.png`. Headings fall to Arial Black (kept heavy and wide, the key quality of Gluten), tape labels fall to Comic Sans MS (still reads as handwritten). The first fallback (Trebuchet MS) lost the weight and was replaced.

Verified: everything listed above, in Chromium on Windows.
Not verified: macOS, iOS and Android fallback fonts (only Windows fallbacks were rendered); text resize to 200%; a screen reader pass; font swap on a throttled connection; Safari and Firefox rendering of `<dialog>` and the SVG door transform.
Assumptions: see PLAN.md section 9 (name, pre-launch status, sample data, house rules).
Suggestions beyond the deliverable: a real "list a cutting" flow, map view for larger neighborhoods, and real app-store links once the app ships.
