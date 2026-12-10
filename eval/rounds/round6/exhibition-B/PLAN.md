# PLAN: "Which Way Is Up?" an online exhibition on the history of mapmaking

## Brief (filled from the request; guesses marked)
- **Who:** curious general visitors (guess: museum-site audience, phone and laptop, first visit, no time pressure). Secondary: students and teachers who want one map's facts and source fast (guess).
- **Surfaces:** one page with two parts. (1) *The turn*, a guided scroll story: its job is to make people **see** that "up" and "the middle" were choices. (2) *The map room*: its job is to let people **open any of the 18 maps and look closely**.
- **Real content:** the 18 supplied public-domain maps (c. 700 to 1800) and LICENSES.md (title, date, maker, source, license, edits). No invented facts; claims kept to well-established ones, and anything uncertain left out.
- **States:** image loading and load failure in the viewer, filter no-results, no-JS, reduced motion, light/dark, 390 to 1440 px widths, long titles.
- **Ambition:** Showpiece (stated in the brief).
- **Mode / policy:** Create; greenfield, so Creative freedom, expressed as tokens on `:root`.
- **Acceptance criteria:** a first-time visitor sees within one screen what the exhibition is about and how to start; scrolling the story turns at least one map to a new orientation; any map can be opened, zoomed, panned, turned north-up and inspected at listed details by mouse, touch and keyboard; filters show counts and a no-results state; credits for every image are on the page; works offline (no network requests).
- **References:** none supplied, so no Borrowing note; the direction comes from the maps themselves.

## Concept: divergence
1. **Which way is up? (chosen).** Source: the subject's *mechanism*. Every map is an argument about what goes at the top and what sits in the middle: east (Hereford), south (al-Idrisi), no top at all (portolan), China at the centre (Kangnido), the Sun at the centre (Cellarius), north and a self-declared zero meridian (Washington, 1792). Not the obvious metaphor.
2. **The map table (runner-up).** Source: *objects and materials*. Vellum, stone, silk, gazelle skin, woodblock, laid on a pannable curator's table. Rich, but it is about surfaces, and gives people less to *understand*. Its materials survive as a "Made of" line on each map.
3. **The voyage.** Source: *process over time*. A horizontal journey along a Peutinger-like road. The first obvious metaphor; chronology alone does not explain why the maps look strange.

Chosen 1 because the brief asks for storytelling *and* discovery, and orientation gives both a single interaction: turning the map.

**How the concept shows up:** composition (a sticky stage where maps turn and zoom); typography (Fell types, the 17th-century letter that map engravers' contemporaries read); color (the portolan's own rhumb-line inks: red for north and "you are here", green for what you can operate); imagery (the maps only, no decoration but rhumb lines); content (each station answers "what is up, what is in the middle"); behavior (a compass needle that always points to the map's real north as the map turns).

## Signature moment
**The needle.** A compass needle on the stage always points to where north lies on the sheet as you see it. As you scroll, the Hereford map turns a quarter turn and Europe suddenly appears; al-Idrisi's turns half way; the portolan turns freely. The needle swings with each turn and a label reads "Top of the sheet: East". The same needle appears on every map in the map room and in a needle timeline that shows maps converging on north over eleven centuries. The entrance draws a portolan rhumb network and the needle settles (damped swing, justified: it is how a real compass needle comes to rest).
**Reduced motion:** no swing or draw-in; map changes crossfade, turns happen instantly behind the fade; the needle jumps to its angle.

## Palette (roles)
| Token | Light | Dark | Role |
|---|---|---|---|
| ground | #E4E5E1 stone | #131922 slate | page; neutral so the maps' own colours read true (not cream: the maps are already warm) |
| surface | #F2F2EF | #1C2430 | text panels over the stage, mats, dialog |
| ink / ink-2 | #1A1C1E / #464B4F | #ECE9E2 / #B5B8BC | text / secondary text |
| rule | #767B7F | #737C88 | meaningful lines and control borders (3:1) |
| vermilion | #A82B1A | #F2785F | north, the needle, "you are here" (portolan red, rubrication) |
| verdigris | #1D6858 | #6CC4AE | interactive: links, selected filters, focus ring (portolan green) |

Dark is a deep slate-blue (oceans of Kangnido and Ortelius), so parchment reads as lit objects; it is a reading room at night, not an inverted page.

## Type
- **IM Fell English** (OFL, regular and italic, self-hosted, ~118 KB): display, station dates and map titles. Rough letterpress texture echoes engraved lettering. Fallback: Georgia / "Times New Roman" with size-adjust.
- **Public Sans** variable (OFL, ~27 KB): body, labels, controls; tabular figures for dates. Fallback: system-ui stack.
- Scale: 16/18 body, 14 labels, 22, 32, 48, 96 to 160 (entrance). Budget: 3 font files, under 150 KB; text shows in fallback immediately (`font-display: swap`).

## Layout
```
ENTRANCE  [rhumb network ......... needle ......]
          Which way is up?          (h1, 96-160px Fell)
          lede · [Begin the turn] [Go to the map room]
THE TURN  ┌ text column ┐┌──── sticky stage (map turns/zooms) ───┐
          │ station 1   ││                         (needle) N    │
          │  step a/b/c ││       [map image, loupe ring]         │
          └─────────────┘└── date ruler: c.1300 1154 ... 1792 ──┘
  (phone: stage full screen, text panel docked at bottom)
MAP ROOM  needle timeline 700 ≈ 1100 ── 1800 (each needle = a map)
          filters: Which way is up [All North East South South-east Turns Sky]
                   Kind [All World Sea Lands City Sky]   "18 maps"
          gallery: matted prints, auto-fill columns, caption under each
VIEWER    <dialog>: pan/zoom canvas | panel: title, facts, "Look closer" list,
          Turn north up, zoom, source and license
SOURCES   credits table from LICENSES.md
```
Alignment: one content column (max 1200 px) for map room and sources; the story breaks it deliberately to full bleed.

## Theme
Light and dark. Initial = saved choice, else system `prefers-color-scheme`; toggle in the header saved to localStorage (guarded).

## Tell scan of the plan
- Cream + serif + terracotta (Reflex): avoided cream; serif and red kept, justified (Fell is the subject's era; red is the portolan/rubrication red with one meaning: north).
- Damped needle swing could read as "bounce easing": justified as literal compass physics, entrance only, removed under reduced motion.
- Cards everywhere: the gallery uses mats without borders or shadows; one card type for one kind of object.
- Fade-up on every section: not used. Motion only where a map turns or zooms.
- Numbered markers: none; dates are the real sequence.
- "Would I choose this for another product?" Needle, rhumb network, turn-to-north, Fell: no, all come from the maps.
