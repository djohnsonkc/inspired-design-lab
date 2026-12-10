# PLAN: Quell One launch page

## Brief (filled from the request; guesses marked)
- **Product:** a premium pair of wireless noise-cancelling headphones. No brand was given, so the product is a fictional one, *Quell One* (guess). Every spec is representative, and the page says so near the specs and in the footer.
- **Audience:** (guess) people thinking about buying premium headphones, coming from a launch announcement on a phone or laptop. First they want what the product is, why it's different and what it costs. Then the details.
- **Surface:** one marketing page, Create mode, Creative freedom (no existing system; working folder was empty).
- **Single most important job:** carry a first-time visitor through the story of *why it's quiet*, then let them pick a finish and reserve.
- **Deliverable:** static `index.html` + `assets/`, no runtime network.
- **Ambition:** Showpiece (stated in the brief). "Cinematic scroll story" sets the form: a scroll-driven sequence is the centerpiece.
- **Must not become:** a spec sheet with a hero, a stock-photo gadget page, or a story that makes claims the product can't back.
- **Acceptance criteria:**
  - Within one screen at 390 and 1280, a first-time visitor can tell what the product is and that the page is a story to scroll.
  - Scrolling the story shows noise, then its mirror image, then silence, then music, with no jumps.
  - With reduced motion, the same four states show as discrete stills with no scrubbing.
  - A visitor can choose a finish (the illustration updates) and reach a reserve form that is honest about what it does.
  - Keyboard: skip link, visible focus, theme toggle, finish radios and form all work. No horizontal scroll at 320.

## Divergence (three organizing ideas)
1. **Objects and materials: "The teardown."** Scrolling pulls the headphone apart layer by layer (driver, foam, frame). This is the first obvious metaphor.
2. **Process over time: "A day of quiet."** The scroll runs through 24 hours (commute, office, flight, night) while the battery drains.
3. **Mechanism: "Wave + mirror = nothing."** The page starts as a loud field of city-noise waves. As you scroll, the headphone's anti-noise, the mirror wave, arrives and the two sum to a flat line. Then music rises out of the silence.

**Chosen: 3.** Active noise cancellation is the reason to buy, and the mechanism is beautiful and easy to show. Showing it explains the product instead of decorating it. **Runner-up: 1.** It's spectacular, but every headphone launch does it, and it explains the parts rather than the benefit. A short, still "anatomy" section borrows from it.

## Concept in every avenue
- **Composition:** one sticky full-viewport stage. Chapters are scroll distance, not boxes. Each chapter has one wave state and one sentence. After the stage, the page calms into a narrower reading layout (anatomy, finishes, specs), so the shape of the page follows the story from noise to quiet.
- **Typography:** one variable family, Bricolage Grotesque (OFL, self-hosted, 152 KB woff2 subset; wght 200–800, wdth 75–100, opsz). The stage headline's weight and width follow the noise level: 800 condensed when it's loud, 200 normal width when it's silent. The type gets quieter as the sound does.
- **Color:** noise is **sodium amber** (streetlight, the color of the city at night). Anti-noise is its complement, **ice blue**. Complementary colors mix to neutral just as opposite waves sum to silence, so the color metaphor and the physics match. Music is the neutral ink color. Amber and ice never carry text below 4.5:1.
- **Imagery:** waves drawn live on a canvas, and the headphone drawn as an SVG illustration (no stock photos and no fake product photos). The finish picker recolors the SVG through CSS variables.
- **Content:** short declarative chapter lines. The physics is stated correctly (destructive interference). Specs are labeled representative.
- **Behavior:** scroll scrubs the wave phase, the mirror's amplitude and the headline's weight. An optional, user-started "Play the city" button synthesizes brown noise (Web Audio, no file), and its volume follows the cancellation as you scroll. The sound is opt-in and has a clear Stop.

## Palette (tokens, both themes)
| Role | Night (dark) | Day (light) | Why |
|---|---|---|---|
| `--bg` stage/page | #0E1116 graphite-blue | #EEF0F2 cool paper | the quiet room; slight cool cast because silence is the ice side |
| `--ink` text / music wave | #E9ECEF | #14171C | neutral, the "sum" color |
| `--ink-2` secondary | #A3ABB5 | #4A525C | ≥4.5:1 on bg |
| `--noise` amber | #F0A33A | #B5650F (lines) | sodium streetlight |
| `--mirror` ice | #8CC8E6 | #1F6F96 | complement of amber |
| `--line` hairlines | #2A3038 | #CDD2D8 | grouping in specs only |
Dark is justified because the story is about silence, like a cinema going dark. Light is offered because the page is also a product page people read in daylight. **Initial theme:** the system preference. A toggle stores the choice in localStorage, and the stored choice wins over the system.

## Type scale
Stage headline clamp(3rem, 11vw, 9.5rem), variable wght/wdth · section heads clamp(2rem, 5vw, 3.5rem) at 600 · body 1.0625rem/1.55 at 400 · small 0.875rem · specs use tabular figures.

## Layout
```
[skip] [Quell One ............ Theme | Reserve]
+----------------------------------------------+  sticky stage, 5 chapters
| THE CITY NEVER                    ~~^v~^v~~~ |  canvas: noise / mirror / sum
| LOWERS ITS VOICE.     (headline weight=noise)|
| ~^v~^v~^vv^~^v~^v~^v~^v~~^vv~^v~^v~^ (canvas)|
| chapter line            [Play the city]  1/5 |
+----------------------------------------------+
| Anatomy: SVG headphone + 4 callouts (grid)    |
| Finishes: 3 radios -> SVG recolors | price    |
| Specs (representative) two-col dl, tnum       |
| Reserve form (honest prototype result)        |
| Footer: fictional-product note, font credit   |
```
Mobile: same stage. The headline sits on top, the wave fills the middle, the chapter line goes at the bottom. Anatomy callouts become a list under the drawing.

## Signature moment
**The cancellation:** scrolling brings in the mirror wave, the jagged amber noise and the ice mirror fold into one flat line, and the headline thins to a hairline. Then a clean wave rises and the headphone appears. It comes from the subject's own mechanism. It responds to scroll position (scrubbed, reversible) and, optionally, to sound. **Reduced motion:** the stage snaps between five still states (a crossfade only), with no scrubbing and no phase drift. The audio still works and follows the chapter.

## Default check
- Dark + single accent → we have *two* complementary accents that mean noise and anti-noise, and a light theme. Kept with that reason.
- Fade-up on every section → not used. Only the stage moves.
- Three-feature icon grid → replaced by annotated callouts on the drawing.
- Big-number hero → not used.
- Email sign-up at the bottom → the reserve form *is* the brief's call to action. It's kept, and it is honest that it's a prototype.
- CTA copy "Reserve Quell One", not "Get started".
