# Vael Oort Architects: approach

**Studio and story.** A fictional six-person practice. The 15 supplied photos are one house, so the site is built around it as a featured project ("014 Water House"), with the rest of the practice's work given as a text index rather than padding the portfolio with the same building under different names. The photos are sequenced as a walk: approach, garden, canal edge, threshold, hall, rooms, then details (V01 to V15).

**Direction.** The page is laid out like a drawing sheet. A faint 12-column structural grid runs behind everything, with axis bubbles (A to N) at the top, as on a general-arrangement plan, and every photograph and text block snaps to it. Office conventions are used as content: a title block under the hero (project, view, completed, scale), view numbers on every photograph, a finishes schedule with reference codes (T-01, S-01, C-01, O-01) and sample swatches cropped from the photos, and a scale bar in the footer.

**Type.** Archivo (variable width) in its widest, lightest cut for display, Newsreader for reading text, IBM Plex Mono for captions, data and labels. The one orchestrated motion: on load the studio name opens out from condensed to extended width (font-stretch animation), and the hero photo settles. Both are off under `prefers-reduced-motion`.

**Colour.** Cool board-marked-concrete grey ground, near-black ink, and one cedar accent taken from the pine cladding, used only for view numbers, codes and a single italic phrase. The photographs carry the colour. Dark theme is a graphite version with the same roles. It follows the OS setting, and a toggle (saved in localStorage) overrides it.

**Interaction.** Every photograph opens a full-screen viewer (`<dialog>`) with Prev/Next, arrow keys and Esc. The email address has a copy button.

**Build.** Single `index.html`, no libraries. Fonts (woff2, Latin subset) and images are local in `assets/`. Images were resized with ffmpeg to 900 and 1800 px wide and served via `srcset`. There are no network requests at runtime (checked with Playwright: 0 non-file requests). No horizontal overflow at 390 or 1280 px.

**Credits.** All photographs by Max Vakhtbovych (Pexels License). See `supplied/LICENSES.md`. The footer states that the practice is fictional.

**Screenshots** in `screenshots/`: `{390,1280}-{light,dark}-{top,full}.png`.
