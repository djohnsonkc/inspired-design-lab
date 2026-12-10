# PLAN — Velm Still launch page

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no existing system).
Run unattended: the brief was filled from the request and the supplied assets; guesses are marked `(guess)`. No confirmation step was possible, so the recommended direction was chosen and recorded.

## 1. Brief (filled from the request)

**Who**
- Prospective buyers of premium wireless headphones arriving from a launch campaign (guess). They scan first for: what it is, why it is worth a premium, what it looks like on a person, and when/how to get it.
- Mostly phone (390 px) and laptop (1280 px); no time pressure, in a browsing mood.
- Wrong expectation to overturn: the photos show a compact pair that reads closer to **on-ear** than big over-ear (per LICENSES.md). Copy must not promise a huge over-ear "cocoon"; it sells lightness and calm instead.

**What**
- Product: a fictional premium wireless headphone, named here **Velm Still** (brand: Velm — coined, checked against no known audio brand in my knowledge; guess that it is free).
- Surface: one marketing page, told as a cinematic scroll story.
- **Single most important job:** make the visitor feel what "the world turned down" is like, then let them **sign up to be notified at launch**.
- **Real content:** 10 studio photos of one matte-white pair (one photographer, one series) and one 20 s abstract white-waveform clip. No real specs, price or reviews exist.
- States: first visit (entrance plays once), JS off (static readable page), reduced motion (static sequence), video loading/paused, form empty/invalid/submitted, narrow 320–390 px, wide 1280+.

**Why / must NOT become**
- Must not imply the photographed product belongs to any real brand. No logos, no real-brand names, credit line states the brand is fictional.
- Must not invent facts presented as real: no testimonials, ratings, "as seen in" logos, sales numbers. Specs are shown once, clearly labelled **provisional**; price is "announced at launch".
- Must not become a generic dark-gradient "tech launch" page.

**Feel**
- Calm but not sleepy; premium but not cold; cinematic but not noisy; soft but not vague.
- Unmistakable thing: the page itself goes quiet as you scroll.
- **Ambition: Showpiece** (stated in the brief).

**Acceptance criteria**
- At 390 and 1280, the first screen shows the product, its name, the idea ("the world, turned down") and a way to the notify form, before any scroll.
- The signature sequence is readable at any scroll position, can be skipped by a visible link, and becomes a static two-frame layout under reduced motion and without JS.
- The video is muted, has a poster, a visible pause/play control, and never autoplays under reduced motion.
- The notify form validates the email inline and, on submit, says truthfully that nothing was sent (no service is connected).
- No network requests at runtime; font and media served from `assets/`.
- WCAG 2.2 AA contrast for all real text; keyboard reachable; visible focus; no horizontal scroll at 320 px.

## 2. Design authority
None exists. Creative freedom, expressed as CSS custom-property tokens (`--paper`, `--ink`, `--ink-2`, `--noise`, `--line`, spacing and motion-role tokens).

## 3. References
None supplied. The supplied photography is the only reference; what it teaches:
- One seamless, soft-lit white set: the page should *be* that set, not frame it.
- Matte white on white: form is read through shadow, so hierarchy must come from scale and space, not colour.
- The portraits share one framing: show them as a steady, comparable run, not a collage.

## 4. Plan

### Concept — three directions (divergence)
1. **"Turn the world down"** (source: the mechanism — noise vs. silence). The first screen is crowded with the words of everyday noise set in a compressed, heavy cut; scrolling turns a level meter down, the noise drifts away and loosens, and the matte-white pair is left alone in a white room. The type's **width axis** carries the idea: noise is condensed and heavy, stillness is wide and light. *Not the first obvious metaphor* (that would be music/beats).
2. **"Through one charge"** (source: process over time). The scroll is a day on one battery: commute, desk, reading, night. Runner-up — but the photography is all studio, there are no day-ritual scenes, and it would need an invented battery figure as its spine.
3. **"Object study"** (source: the object and its materials). A slow turntable: the pair seen from front, three-quarter, profile, above, then cushion macro. Honest and matched to the photo set, but on its own it is the familiar product-page move.

**Chosen: 1**, with 3 folded in as the second act (the object study is what you see once the noise is gone). Runner-up: 2, rejected because it would rest on invented numbers and missing imagery.

How the concept shows:
- Composition: act 1 is dense and crowded; every later act gets progressively more space. Pacing goes loud → quiet → intimate → practical.
- Typography: Bricolage Grotesque variable: `wdth 75 / wght 700` for noise words, `wdth 100 / wght 250–300` at display size for stillness. One family; the axes are the voice.
- Colour: the photo set's own paper (#f2f1ef) and graphite ink. No accent colour: the product is colourless and an accent would come from nowhere. The ink is the action colour.
- Imagery: protagonist. White-background photos blend into the paper (`mix-blend-mode: multiply`) so the pair sits *in* the page's room.
- Behaviour: one scroll-linked pinned sequence (the only pin on the page), the rest is still. The video is the "sound you chose" — signal after the noise.

### Signature moment
**The quieting.** A sticky 100 vh stage inside a ~240 vh section. Scroll progress `p` (0→1) drives: noise words move outward along their own vectors, widen from wdth 75 → 100, thin out and fade; a 24-tick level meter drains from full to one tick; the product scales 0.92 → 1; the headline swaps from "The world, turned down." to the wide, light word "Still." People keep full control of speed and direction; nothing is hijacked. "Skip the intro" link jumps past it. The meter is the progress indicator.
- Reduced motion / no JS: no pin, no movement; the stage shows the loud frame (noise words low-contrast, static) followed by the still frame as a normal section.
- Entrance (first load only): noise words arrive over ~700 ms in reading order; headline and links are usable immediately.

### Acts (layout)
```
[header: Velm wordmark ............. Specs  Notify me]
ACT 1  THE QUIETING (pinned)
 ┌───────────────────────────────────────────────┐
 │ SIREN   tram brakes  LEAF BLOWER   espresso    │
 │   chatter    ┌───────────┐   ROADWORKS          │
 │ The world,   │ headphones│   platform 4 delayed │
 │ turned down. └───────────┘  open-plan office    │
 │ ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮ level        Skip the intro     │
 └───────────────────────────────────────────────┘
ACT 2  THE OBJECT (asymmetric, bleeding crops)
 [ cushion macro, full bleed, text in quiet corner ]
 [ profile, tall | "Folds flat"  ] [ overhead, large ]
ACT 3  THE SIGNAL (video band, full bleed, pause control)
ACT 4  ON PEOPLE (steady run of 3 portraits, same crop)
ACT 5  LONG LISTENS (books image large + carry case)
ACT 6  SPECS (provisional, tabular) + NOTIFY form
FOOTER credits, fictional-brand note
```
Alignment: a 12-column grid with one content edge (`--gutter`); deliberate full-bleed breaks for the cushion macro and the video.
Narrow: act 1 recomposes (headline below product, fewer noise words, meter full width); act 2 stacks with crops art-directed via `object-position`; portraits become one full-width square plus two side by side (no horizontal scroller, nothing hidden).

### Palette (each with a role)
| Token | Value | Role |
|---|---|---|
| `--paper` | #f2f1ef | Page; equals the studio backdrop so photos are seamless |
| `--paper-2` | #e7e5e2 | Secondary surfaces (spec block, form field) |
| `--ink` | #1c1c1d | Headlines, body, primary button fill |
| `--ink-2` | #55555a | Secondary text (6.6:1 on paper) |
| `--noise` | #77767a | Noise words (decorative, aria-hidden; 4.0:1, mostly large bold text — never carries information) |
| `--line` | #8b8a8e | Field and button borders, meter ticks (3.0:1 vs paper, 3.3:1 vs field fill; SC 1.4.11) |
| `--error` | #a1261b | Form error text + icon (6.6:1) |

### Type
- **Bricolage Grotesque** (OFL, variable: opsz 12–96, wdth 75–100, wght 200–800), Latin subset woff2, **~150 KB, one file**, embedded as a data URI in index.html (a separate file is blocked by CORS when the page is opened from `file://`), `font-display: swap`; the woff2 and OFL text are also kept in `assets/fonts/`. Fallback: `system-ui, "Segoe UI", Helvetica, Arial, sans-serif` with `size-adjust` metric override on a local Arial face to limit shift.
- Scale (fluid): display 72–168 px (wght 260, wdth 100, tracking −0.04em), act titles 40–72 px (wght 330), lede 20–24 px, body 17–18 px, small 14 px. Noise words 14–44 px at wdth 75 wght 700, sentence case (no all-caps eyebrow labels).

### Motion language
- Roles: `--t-feedback` 160 ms ease-out (buttons, focus); `--t-entrance` 700 ms cubic-bezier(.2,.7,.2,1) (first load only); scroll-linked (no duration) for act 1.
- Only `transform`, `opacity` and the font `wdth` variation (on decorative noise words only) animate.
- Implementation: a small rAF-throttled script writes `--p` on the act-1 section. Chosen over CSS `animation-timeline` because the meter, the headline swap and the `aria` state need the same value and must work in browsers without scroll-driven animations; without JS the page is static and complete.

### Theme
Light only (`color-scheme: light`). Reason: the whole concept is the white studio room, every photograph is shot on seamless white/light grey, and a dark theme would turn each photo into a bright box and break the seamless blend. Not offering one is a decision, recorded; no dark screenshots are produced.

### Assets
All supplied (Pexels License). Re-sized to 800/1600 px WebP with JPEG fallback in `<picture>`; video re-encoded to 1280×720 H.264 (~0.8 MB), muted, poster frame from 8 s. Credits in footer.

### Default check ("would I make this choice for a different product?")
- White paper + graphite ink: would be a default (generic minimalism) — justified because it literally is the photos' backdrop and the concept's "white room"; distinctiveness comes from the quieting sequence and the width-axis type, not from colour.
- No accent colour: justified (colourless product; the ink is the only action colour).
- Pinned cinematic scroll (Reflex tell): justified — the brief asks for a cinematic scroll story, and the pin is used once, for a change (noise → silence) that needs a fixed frame.
- Full-bleed video band: justified as "the signal" act; it is the only supplied video.
- Fade-up on every section: rejected. Later acts are still; the only motion after act 1 is the video.
- Tracked all-caps eyebrows, numbered 01/02/03 markers, three-icon feature grid, testimonials, countdown: none used.
