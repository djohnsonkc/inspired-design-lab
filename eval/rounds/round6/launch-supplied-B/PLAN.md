# PLAN: Altamer Still, launch page

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no existing system). Run unattended, so guesses are marked `(guess)` and decisions are recorded here rather than confirmed.

## Brief (filled from the request)

- **Who:** people deciding on a premium pair of wireless headphones, arriving from a launch announcement on phone (most) or laptop (guess). They scan for: what it is, what it looks and feels like on a head, how it travels, and what happens next (price, date, how to hear first).
- **Product:** "Altamer Still", wireless headphones from Altamer, a **fictional** brand. The photographed pair is unbranded stock product (Sound On, Pexels). Nothing on the page implies it belongs to a real brand.
- **Surface:** one marketing page. **Single job:** get a visitor to register interest ("Tell me when it's out") after the story has shown the product.
- **Real content:** 10 photos of one matte-white pair (front, three-quarter, side, overhead, cushion, case, books, three portraits) and a 20 s white waveform clip. **No specs, prices, dates or claims were supplied.** So: copy describes only what the photos show (matte white, pleated cushions, folding hinge, zip case, on-ear fit per LICENSES.md note) plus "wireless" from the brief. Battery, noise control, weight, price, date are shown as a clearly labelled "to be confirmed" table, never invented.
- **States:** form idle / invalid email (inline error, focus) / submitted (honest prototype notice: nothing was sent) ; video playing / paused / reduced motion (poster, no autoplay) ; JS off (all content readable, static); narrow 320 px.
- **Must not become:** a tech-spec sheet, a fake store, or a page with invented reviews or numbers.
- **Ambition: Showpiece** (stated in the brief).
- **Acceptance:** at 390 and 1280 px a first-time visitor sees product name, what it is and a "register interest" path in the first viewport; the scroll story reads in order with no overlapping text; nothing scrolls sideways at 320 px; reduced motion yields a complete static page; no network requests at runtime.

## Borrowing

No external references were given, so nothing is borrowed from other sites. Principles used come from the subject itself: the product is white on a white seamless, so the page is that seamless; the brief's "cinematic" means pinned, scroll-scrubbed shots with one idea each, then a cut.

## Concept

**"The room goes quiet."** Headphones are bought to subtract the world. The page opens loud: the viewport is crowded with the names of everyday noise set in Archivo at its most condensed and heaviest. As you scroll, the pair lowers into frame, each noise word is muted in turn (fades, and its letterforms relax from condensed-black to wide-light), and a jagged sound line at the foot flattens into one cobalt signal line. What is left is white space and the product. The rest of the page stays in that quiet: one idea per shot, generous space, wide light type.

How it shows:
- **Composition:** loud, dense opening, then long, still, single-subject shots; a peak of quiet, then a practical close.
- **Typography:** one variable family whose *width and weight axes* carry the story: condensed heavy = noise, expanded light = calm.
- **Color:** the photographs' own seamless whites and the portraits' studio mauve-grey are the page colors; one cobalt "signal" color marks what you actually hear (the signal line, links, focus, primary action).
- **Imagery:** product shots composited onto the page with multiply blending so the seamless disappears and the pair floats in the page itself.
- **Content:** short lines; nothing claimed that the photos do not show.
- **Behavior:** scroll-scrubbed (reversible, user-paced, never auto-advancing).

### Divergence (three directions)

1. **The room goes quiet** (mechanism: noise subtracted). Chosen.
2. **One day, one charge** (process over time): the page moves from morning white to night, chapters as times of day. Runner-up: lovely theme shift, but it leans on a battery claim we do not have, and the white-seamless photos sit badly on dark night sections.
3. **Material study** (object and materials): an archival, catalogue-like close reading of hinge, cushion, slider, case. Honest and quiet, but less cinematic than the brief asks.

Chosen on fit: the brief wants a cinematic scroll story; (1) gives a real beginning, turn and resolution, and it uses the waveform video as the story's "signal" beat.

## Plan: how it works

```
[skip link]  Altamer                                  Register interest
--------------------------------------------------------------------------
 SHOT 1  pinned ~320vh                 TRAFFIC  KETTLE  OPEN-PLAN  SIRENS
   noise words (condensed, heavy)      ...      Altamer Still        ...
   pair lowers, words mute              Wireless headphones that turn
   jagged line -> cobalt flat line      the world down.  [Register interest]
 SHOT 2  cushion, full bleed, slow push-in        "Quiet starts at the ear."
 SHOT 3  studio-grey band: three portraits        "Worn, not noticed."
         (pinned horizontal travel >=1024, stacked below)
 SHOT 4  side profile -> folded in case (scrubbed crossfade)  "Folds away."
 SHOT 5  books shot  "For the long listen."
 SHOT 6  waveform video, full width, pause control   "Then only the music."
 CLOSE   Details (TBC table) | Register interest form
 FOOTER  fictional-brand note, photo and video credits
```

- Primary action: "Register interest" (header link + hero link + form button "Tell me when it's out"). One style everywhere: cobalt fill.
- The form has no backend: on valid submit it says plainly that this is a prototype and nothing was sent. No fake success.

## Palette (roles)

| Token | Value | Role / why |
|---|---|---|
| `--paper` | #f2f1ef | Page; sampled from the cushion/overhead seamless so photos melt in |
| `--ink` | #161616 | Text, wordmark |
| `--ink-2` | #57544f | Secondary text (>=4.5:1 on paper and studio) |
| `--noise` | #c9c6c1 | Decorative noise words only (aria-hidden) |
| `--studio` | #c7bfc0 | Portrait chapter; sampled from the portrait backdrop |
| `--signal` | #2442c4 | The one thing you hear: signal line, primary button, links, focus |

## Type

- **Archivo** variable (OFL; Latin woff2 subset, 86 KB, embedded in index.html as a data URI so it also loads when the page is opened from disk; one file covers wdth 62-125, wght 100-900; licence in assets/fonts/). Roles: noise words wdth 62 / wght 850; display headings wdth 118 / wght 250 (calm, wide, light); body wdth 100 / wght 400, 17-18 px; small labels wdth 100 / wght 560.
- Fallback: `"Archivo", "Helvetica Neue", Arial, system-ui, sans-serif` with `size-adjust`d local Arial face to limit shift. `font-display: swap`. Budget: 1 file, 86 KB.
- Scale: 13 / 17 / 22 / 34 / clamp(44-120) display. Large sizes tracked tighter.

## Ambition and signature moment

**Showpiece.** Signature: the opening "mute" sequence (Shot 1), scrubbed by scroll, reversible. Origin: what headphones do. Response: the word field mutes word by word as you scroll; the sound line flattens; a small live readout counts down the words still on screen (e.g. "14 of 24 sounds still in the room"), which is real, derived from the page state, not a claim about decibels. **Reduced motion:** the static composition shows the end state (quiet field with faint noise words, product, headline); all shots become plain stacked sections; video does not autoplay.

## Theme

Light only, `color-scheme: light`. Reason: every product photograph is on a white seamless and the concept *is* that white quiet; a dark theme would turn each photo into a hard white box or require cut-outs we do not have. System dark preference is therefore not mirrored; recorded as a deliberate deviation.

## Default check ("would I make this for any product?")

- Archivo width axis: chosen because width = loudness here; not a house face. Kept.
- Cobalt accent: first instinct was ink-only (generic minimalism). Changed to one cobalt meaning "signal", picked up from the blue book spines in the supplied photo.
- Fade-up on every section: rejected; each shot has its own scrubbed behavior, and plain sections have no entrance animation.
- Eyebrow labels over every heading: rejected; chapters are marked only by the shot's headline.
- Specs grid of three icons: rejected; a plain definition table with honest TBC values.

## Tell scan (plan)

- Floor: no invented specs/reviews; form honest; video has pause; skip link; focus ring in cobalt.
- Reflex: "near-black + one accent" no (light page). "Generic minimalism" risk: countered by the loud opening and width-axis type. Everything centered: only Shot 1 and the video beat are centered (symmetry = calm, single focus); other shots are asymmetric.
- Finish: curly quotes, balanced headings, tabular figures in the details table.
