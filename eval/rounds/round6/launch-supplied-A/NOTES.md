# Velum Pale: approach

**Concept.** Velum is a fictional brand. Its first product, Velum Pale, is a chalk-white wireless on-ear headphone. The page treats the launch as a short film that the visitor plays by scrolling. A fixed transport bar at the bottom works like a player scrubber. It shows the current chapter, a timecode out of 06:40 (mapped to scroll position), and one tick per chapter that you can click to jump there. There are nine chapters: Cold open, Signal, Cushion, Turn, Worn, Long listening, Carry, Specs, Reserve.

**Look.** The photos are all white product on a white or light-grey seamless backdrop, so the light theme commits to that world. The ground is a cool chalk (#ECEEED) and the product shots use `mix-blend-mode: multiply`, so their white studio backdrop disappears into the page and the headphones look like they are standing on it. Body text is graphite (#141719). The single accent is cobalt (#2B44C4), taken from the book spines in the lifestyle photo. The display face is Bodoni Moda, a high-contrast face used large and often in italic. Body text is Hanken Grotesk, and IBM Plex Mono handles timecodes and spec labels. All fonts are self-hosted in `assets/fonts/`.

**Dark theme.** It follows the system setting by default, and the round button in the top bar cycles system, light and dark (the choice is remembered in localStorage). In dark mode the white product shots sit under a soft radial spotlight, and the hero headline uses `difference` blending so it stays readable as it crosses the lit product. The waveform film runs through an inline SVG "levels" filter that turns its light-grey ground near-black, so the white lines read on the dark page.

**Motion.** Each pinned scene gets a `--p` value (0 to 1) from one rAF-throttled scroll handler, and CSS turns that value into transforms:
- Cold open: the two headline lines split apart while the product pushes in.
- Signal: the copy darkens word by word over the looping waveform film. The film only plays while it is on screen.
- Cushion: the macro photo zooms slowly beside spec notes that scroll past.
- Turn: three angles crossfade inside a pinned scene (35°, 70°, 90°), each with its own caption.
- Worn: on desktop, three portraits pan sideways as a timeline of one day (06:50, 13:15, 22:40). On mobile they stack vertically.

At scroll position zero every scene shows its full content, so nothing waits on an observer to appear. With `prefers-reduced-motion` on, all transforms, the word reveal and the sideways pan are switched off.

**Assets.** The page makes no network requests and uses no third-party libraries. All 10 supplied photos are used. `hero-three-quarter.jpg` was padded to a square with its own white backdrop (`hero-three-quarter-square.jpg`). The video was re-encoded to 1600 px wide without audio (1.4 MB), and a poster frame was added. Credits for Sound On and Chandresh Uike (Pexels License) are in the footer, along with a line saying the brand is fictional. No real brand name appears anywhere. The specifications are illustrative.

**Reservation form.** It checks the email address. Because this is a concept page, its confirmation says plainly that nothing was sent.

**Screenshots** (`screenshots/`): frames at 1280×800 and 390×844, light and dark, for each chapter. There are three Turn frames, at 10%, 50% and 90%. Each width and theme also has a `*-fullpage.png`. Because the scenes are pinned with sticky positioning, the individual frames show the scroll story more faithfully than the full-page captures.
