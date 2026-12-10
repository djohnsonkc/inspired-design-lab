# PLAN: "Which Way Is Up?" — an online exhibition on the history of mapmaking

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no design system in the working folder). Ambition: **Showpiece** (stated in the brief). Run unattended, so no confirmation round: the brief below is filled from the request and the supplied assets, guesses marked `(guess)`, and the direction was chosen and recorded rather than offered.

## 1. Brief (filled from the request)

**Who**
- General online visitors with curiosity but no specialist knowledge (guess): need the idea of the exhibition in one glance, then something to *do* with the maps, not just look at them.
- Students and teachers (guess): need dates, makers, sources and licences they can cite, and a way to find a specific map quickly.
- Returning visitors (guess): need to jump straight to a map or the collection index without sitting through the opening again.
- Devices: phone (390 px) and desktop (1280 px+). Keyboard and screen-reader users must reach every map and every detail.
- Wrong expectation to overturn: "maps have always had north at the top and show the world as it is."

**What**
- One surface: a single-page exhibition (`index.html`) with a map viewer dialog.
- Single most important job: **let a visitor look closely at real historical maps and understand the choices their makers made.**
- Real content: 18 public-domain maps in `supplied/` (c. 700 to c. 1800, China, Korea, Japan, the Arabic and Ottoman worlds, Europe, Mesoamerica through European eyes) with title, date, maker, source and licence in `supplied/LICENSES.md`. All curatorial text is written from well-established facts about each object; every "look closer" detail was placed by inspecting the actual image, not guessed.
- Flows: (a) read the story room by room; (b) open any map, zoom, pan, jump to annotated details, turn the sheet; (c) filter the whole collection by which direction is at the top and by tradition, then open a map.
- States: image loading, image failure, filters with no results, reduced motion, dark and light theme, deep link to a map (URL hash), narrow screens, keyboard-only use, long titles.

**Why / must not become**
- Not a slideshow of pretty pictures, and not a timeline of "progress toward accuracy" (a misleading story). Not a scroll-jacked experience that hides content.

**Feel**: scholarly but not stuffy; immersive but not theatrical; playful in the interaction, never in the facts.

**Acceptance criteria**
- A first-time visitor understands the organizing question ("which way is up?") on the first screen, before scrolling.
- Any map can be opened, zoomed, panned and explored by detail with mouse, touch and keyboard alone.
- Filtering the collection always shows a count; an impossible combination shows an empty state with a one-click reset.
- Every image has a source, maker, date and licence visible in the viewer and in the credits.
- No network requests at runtime. No horizontal page scroll at 320 px. Text contrast meets 4.5:1 in both themes. Reduced motion gives a complete, still version.

## 2. Design authority
No existing system, no references supplied. The supplied maps themselves are the only "reference": the palette, type and motion are derived from them (pigments, engraved lettering, the act of turning a sheet). Borrowing note: none (no inspiration references were given; nothing external was consulted).

## 3. Concept and divergence

Three directions, from different sources:
1. **"Which way is up?"** (from the maps' *mechanism*): every map is an argument about what goes on top, what goes in the middle and what gets measured or left out. Visitors physically turn maps to the maker's "up".
2. **"The cartographer's table"** (from *objects and materials*): rooms by medium — stone, skin, woodblock, copper — with raking-light and material close-ups.
3. **"The long road"** (from *process over time*): the whole exhibition as one horizontal strip, like the Roman road map, scrolling from 700 to 1800. This is the first obvious metaphor (a timeline).

**Chosen: 1.** It turns the brief's "interactive discovery" into a single act that carries meaning (turning a map to see how its maker saw the world) and it overturns the wrong expectation directly. **Runner-up: 2**, which is lovely but leans on material photography we do not have (the scans are flat 2D reproductions). Direction 3 rejected: it implies a march of progress and forces horizontal scrolling.

How the concept shows:
- **Composition**: three "rooms" answering three questions — *What goes on top? What goes in the middle? What gets measured, and what is left out?* Each room has one lead object explored inline and a hang of further objects in alternating, aspect-led sizes.
- **Typography**: IM Fell English (digitised 17th-century Fell types) for display, the lettering of the era of printed maps; Alegreya Sans for reading and UI, a humanist sans with calligraphic roots that pairs with it without imitating it.
- **Colour**: painted gallery walls in three pigments that occur on the maps themselves — ultramarine (Catalan Atlas and Ptolemy seas), vermilion (rubrication, Kangnido and Cellarius reds), verdigris (portolan rhumb lines). Lobby surfaces are neutral grey so the maps' own parchment colours are not tinted.
- **Imagery**: the supplied maps are protagonists; no decorative illustration. One consistent treatment: unframed scans on the wall colour with a thin shadow, captions as museum wall labels.
- **Behavior**: turning, zooming to a detail and returning. A compass dial shows which way is up on the sheet in front of you.

## 4. Plan

**Hierarchy (first screen)**: al-Idrisi's world map, south at the top, filling the screen; the title "Which way is up?"; one sentence saying this map has south on top; a "Turn it north-up" button. The idea lands before the first scroll.

**Flows and states**
- Story: hero → intro (three questions) → Room I → Room II → Room III → Collection index → Credits.
- Viewer (`<dialog>`): opened from any map; zoom +/−, fit, drag/pinch/arrow-key pan, wheel zoom, numbered details list (each zooms to its spot and reads a note into a polite live region), "turn" controls (to maker's up / north-up, or quarter turns for sea charts read from all sides), previous/next map, credit and licence. Escape closes; focus returns to the opener; URL hash `#map=<id>` deep-links.
- Collection: two radio groups (Top of the sheet; Tradition), result count, empty state with reset, time strip showing where the selected maps fall between 700 and 1800. Filters reflected in the URL query.
- Image loading: low-res image shown first, high-res swapped in when loaded; error message if an image fails.

**Palette (roles)**
| Token | Light | Dark | Role |
|---|---|---|---|
| `--ground` | #ececea | #141516 | lobby surfaces, neutral so map colours stay true |
| `--ink` | #17181b | #ecebe7 | text |
| `--ink-2` | #4a4c52 | #b4b3ae | secondary text (≥ 4.5:1) |
| Room I wall | #dbe2ee | #172340 | ultramarine wall |
| Room II wall | #f0dfd9 | #3b1815 | vermilion wall |
| Room III wall | #d6e7df | #0f2f29 | verdigris wall |
| `--gold` | #b8860b on dark discs | same | active detail marker (Catalan gilding); never text on light |
| `--focus` | ink-coloured 3 px ring with ground halo | — | focus |

**Type**: IM Fell English roman + italic (display: hero, room titles, object titles; ~66 KB each woff2, Latin subset) and Alegreya Sans 400/500/700 + italic (~23 KB each). Total font budget ≈ 225 KB; `font-display: swap`; metric-adjusted fallbacks (Georgia for IM Fell, Arial/Helvetica for Alegreya Sans) measured in Chromium. Scale: body 1.125rem; display sizes clamp() from ~2.6rem to ~8rem, shrinking most at narrow widths. Tabular lining figures for dates in the index.

**Layout**
```
[ Which Way Is Up?        Rooms I II III   Collection   Theme ]
+-------------------------------------------------------------+
|  (sticky, 220vh)  al-Idrisi map, rotating 180° with scroll   |
|  WHICH WAY IS UP?                          ( compass dial )  |
|  south is at the top of this map...  [Turn it north-up]      |
+-------------------------------------------------------------+
| Every map makes three choices.    | 1 on top  2 middle  3 ... |
+============ ROOM I  (ultramarine wall) =====================+
| Room I  What goes on top?                                    |
| [ Hereford explorer, 7 cols      ] [ details list 4 cols ]   |
|   [map]  label        label  [map]       [map]  label        |
+============ ROOM II (vermilion) / ROOM III (verdigris) ======+
| Collection: [Top: All N S E SE all-sides sky] [Tradition]    |
| 700 |---.----.-.--..-.......-.---.---| 1800   (time strip)   |
| 1136  [thumb] Yu ji tu ... maker            [N]               |
+-------------------------------------------------------------+
| Credits & licences table                                    |
```
Alignment: one 12-column grid with a shared max width (76rem); hero and wall bands bleed full width deliberately.

**Ambition: Showpiece.** Avenues: content and storytelling (three questions), interaction craft (explorer and turning), imagery (18 maps as protagonists), colour (pigment walls).

**Signature moment: turning the map.** From the subject's world: makers chose their own "up" and readers physically turned sheets (portolan charts, the Catalan Atlas). On the first screen al-Idrisi's south-up world turns 180° as you scroll (scroll-linked, never hijacked; the sequence is short and skippable), a compass dial turns with it and the caption reports "Top of the sheet: South → North". The same act recurs in every viewer ("Turn to north-up" / "Turn a quarter"). **Reduced motion**: no scroll link; the hero shows the map as drawn with a button that swaps instantly to north-up; viewer zooms jump without animation.

**Motion language**: one lead (the turning). Explorer zoom-to-detail uses a 650 ms ease-out transform so people see where the detail sits on the whole sheet; fit/reset reverses it. Dialog crossfade 180 ms. No reveal-on-scroll, no parallax, no hover lifts.

**Theme**: light and dark. Initial = system preference; a header button cycles System → Light → Dark and the choice is saved (localStorage, wrapped in try/catch). Justified: long reading sessions in the evening and museum-like dark walls both suit this subject; the walls are re-mixed for dark rather than inverted.

## 5. Default check ("would I choose this for another product?")
- Grey lobby ground: chosen because maps need colour-neutral surroundings — kept.
- Serif display + sans body: a common pairing, but the specific faces are period-specific (Fell types) — kept with reason.
- Room numbers I, II, III: real sequence (rooms in order) — kept; no decorative numbering elsewhere.
- Initially I planned a warm parchment background: that is the "cream + serif" Reflex tell and it would tint the maps — **changed** to neutral grey lobby with pigment walls.
- Initially planned fade-up reveals for each object: Reflex tell, adds nothing — **removed**.
- Cards for the collection: replaced by a catalogue list (dense, comparable rows) because people scan it by date.

## 6. Tell scan of the plan
Floor: none planned. Reflex: serif display (justified above), dark theme (justified, neutral dark not tinted near-black with neon), one accent per room (role = room identity, not decoration). Finish: curly quotes, en dashes for ranges, non-breaking spaces in "c. 700", balanced headings.
