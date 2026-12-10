# The Shape of the World: approach notes

**What it is.** A one-page online exhibition of the 18 supplied maps (c. 700 to 1800). The maps are hung in five chronological "rooms", with a "Which way is up?" interlude between Rooms II and III. Open `index.html` straight from disk. It makes no network requests: fonts, images and scripts are all under `assets/`.

**Idea.** Every map makes choices: what goes at the centre, which way is up, and what is worth naming. The page puts orientation in front of the reader:
- A compass in the sticky bar turns its needle as you scroll, so it always shows where north lies on the map in view (east for Hereford, south for al-Idrisi, southeast for Turgot). For the star chart, the portolan and Cellarius, which have no north at the top, the needle swings free.
- The interlude turns four maps to modern north in one move.
- The viewer has a "North up" control for each map that has a known orientation.

**Immersive storytelling.**
- The hero is the portolan chart with a live wind-rose network drawn on canvas. The central rose follows the pointer, and 16 secondary roses sit on a hidden circle around it, the way real portolans were built. The lines follow the chartmakers' colour convention: black for the eight winds, green for the half-winds and red for the quarter-winds.
- Each room opens with a short essay. Each map gets a wall label covering date, catalogue number, maker, a one-line thesis, two paragraphs of story, medium, holder and orientation.
- A timeline drawn to scale (650 to 1850) runs along the bar. You can click its dots to jump to a map.

**Interactive discovery.**
- Clicking a map opens a full-screen viewer. You can drag to pan, use the wheel or pinch to zoom, double-click to zoom in, rotate the sheet, turn it north-up, and step to the previous or next map. Keyboard: Esc, +/-, 0, R and the arrow keys.
- 94 hand-placed details (4 to 7 per map) appear as markers. Choosing one flies the view to that spot and shows its story.
- The "Look for" chips on each label open the viewer directly at a detail.
- A field notebook counts what you have found. The count is kept in localStorage, and the page works without it.
- I placed each marker by reading a gridded copy of its image. I left out claims I could not tie to a specific spot.

**Design.**
- Type: IM Fell English, a 17th-century face from Oxford, used for display; Alegreya for body text; Alegreya Sans for labels and UI.
- Light theme: grey-green chart paper with iron-gall ink, verdigris (the green of rhumb lines) as the accent, and portolan red kept for dates and discoveries.
- Dark theme ("chart room at night"): uses the same tokens. It follows the system setting, and the sun/moon button overrides it (the choice is remembered).
- Layout and behaviour: plates alternate sides, extra-wide maps (Peutinger, Rogeriana, Cheonhado) span the full width, and tall ones are narrower. The layout works down to 390 px. Reduced-motion is respected.

**Assets.**
- `assets/web` (1400 px) is used for the page and `assets/thumb` (560 px) for the interlude. `assets/maps` holds the full supplied resolution, which the viewer loads.
- The Hereford scan had white margins, which looked wrong in dark mode, so I converted it to WebP with a transparent background. No other image was altered beyond resizing.
- Credits and Commons source links for every image are in the colophon, taken from `supplied/LICENSES.md`.

**Screenshots** (`screenshots/`):
- Top of page, a mid-page plate and the viewer, at 390 and 1280 px, light and dark.
- Full-page captures: 1280 light and dark, 390 light. These are stitched from viewport slices because Chromium drops images in very tall single captures.
- Also: the Rogeriana turned north-up, the notebook, and the interlude after turning.
