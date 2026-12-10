# PLAN — Arden One launch page

## 1. Brief (filled from a one-line request; guesses marked)

- **Request:** "A launch page for a premium pair of wireless headphones, told as a cinematic scroll story. Ambition: Showpiece."
- **Mode:** Create. **Policy:** Creative freedom (greenfield, no existing system, no supplied assets).
- **Product:** a fictional over-ear noise-cancelling headphone, named **Arden One** by **Arden Acoustics** (guess; invented so no real brand is implied). Page carries a visible "concept product" note.
- **Audience (guess):** people who commute, travel or work in open offices and are weighing a premium (~$400+) purchase. They scan first for: what it is, what it does differently, what it costs, when they can get it. Most arrive on a phone.
- **Single most important job (one surface, a marketing page):** make the visitor *feel* what the headphones do and reserve a pair in their chosen finish.
- **Real content:** none supplied. All copy written here; product specs, price and ship window are **representative** and labeled so on the page. No testimonials, ratings, press logos or usage statistics.
- **States that matter:** first visit vs. reload mid-page, jump link to specs, reduced motion, motion paused, narrow phone (320–390), wide desktop, light/dark, font not yet loaded, JavaScript off (content must still read).
- **Must not become:** a spec sheet with parallax glued on; a dark page with one neon accent; a page that hides content until you scroll to an exact spot.
- **Acceptance criteria**
  - The first screen, before any scroll, shows the product, its name, the idea ("turn the world down"), the price and a reserve action, at 390 and 1280.
  - Scrolling demonstrates active noise cancellation honestly (the real mechanism: an inverted wave summed with the noise).
  - Every chapter's text is readable at any scroll position, with reduced motion, and with JS off.
  - Ambient motion has a visible pause control.
  - Visitor can choose a finish by keyboard and the reserve action carries that choice.
  - No horizontal scroll at 320 px; text survives 200% zoom.

## 2. Divergence — three organizing ideas

1. **The object (materials).** An exploded, disassembling product view; chapters per part. *Source: the subject's objects.* The obvious metaphor for a hardware launch.
2. **The quiet spreads (mechanism over time).** The page opens inside city noise, drawn as a field of agitated contour lines. The only calm place is the space between the ear cups. As you scroll, that calm spreads outward until the whole field is flat, then the page demonstrates *why*: the noise wave meets its inverted twin and the sum goes flat. *Source: the mechanism and its effect.*
3. **A day in sound (ritual).** Commute, office, flight, night; lighting and soundscape shift by hour. *Source: people and rituals.*

**Chosen: 2, "The quiet spreads."** It shows the one thing the product is *for* (subtracting the world) instead of describing it, it explains the real mechanism, and the idea lands on the first screen (flat lines between the cups, agitation everywhere else). **Runner-up: 1** — strongest for showing craftsmanship; its best part (material close-ups) is kept as Act III. **3** rejected: needs photography of people we do not have, and weak illustration must not stand in for it.

## 3. Concept in every layer

- **Composition:** one pinned stage (the only pin) holds the noise field, the headphones and a level readout; chapter text scrolls over it in a left column (desktop) / lower band (phone). After the stage, the page "exhales" into calm, spacious sections.
- **Typography:** one variable family, **Archivo** (OFL, self-hosted, wght 100–900, wdth 62–125). *Volume = weight.* Chapter headings get lighter and narrower as the world gets quieter (Act I 800/125 wide → Act III 200/100). The level readout numeral drops in weight as the number drops.
- **Color:** a story arc, not decoration. Noise = **sodium**: warm sodium-lamp orange lines on a deep umber night. Quiet = **pine**: the lines cool to a pale grey-green on deep pine. After the story the page settles into the "felt" palette (light) or "pine" palette (dark).
- **Imagery:** made, not photographed — the headphones are drawn in SVG (front view, plus a cup-face close-up with machined rings), recolored live by the finish picker. No stock, no fake photography.
- **Motion language:** scroll-linked (calm radius, wave phase, readout) because it shows change across a range; ambient drift of the noise only (pausable); nothing fades-up on reveal.

## 4. Palette (roles)

| Token | Value | Role / reason |
|---|---|---|
| `--night` | #231812 | Story background at full noise: sodium-lit night, warm umber, not a neutral near-black |
| `--sodium` | #E8873A | Noise lines and the level readout at high level |
| `--pine-deep` | #13231F | Story background at quiet; dark-theme page background |
| `--quiet-line` | #A9BDB4 | Noise lines once calm |
| `--felt` | #DFE3DE | Light-theme page: acoustic felt, cool pale grey-green (deliberately not cream) |
| `--ink` | #15201D | Light-theme text |
| `--oxide` | #A8431F | The one action color (Reserve), also the Oxide finish |
| `--paper-on-dark` | #EDE8E1 | Text on night/pine |

## 5. Type scale

Archivo only. Display: clamp(3rem, 9vw, 8.5rem) wide; H2 clamp(2.25rem, 5.5vw, 4.5rem); H3 1.375rem; body 1.0625rem/1.6; small 0.875rem. Tabular figures for readout, specs and price.

## 6. Layout (desktop / phone)

```
┌──────── header: Arden ─ skip to specs ─ theme ─ Reserve ────────┐
│ PINNED STAGE (100vh, inside a ~420vh story)                      │
│  ~~~~~~~~~~ agitated contour lines ~~~~~~~~~~~~~~~~~~~~~~~~~~~   │
│  Turn the        ~~~~~  ╭──────╮  ~~~~~                          │
│  world down.     ~~~~~  │ ──── │  ~~~~~      82 dB  (readout)    │
│  $449 [Reserve]  ~~~~~ [▮]────[▮] ~~~~~                          │
│  [Pause motion]                                                  │
├──────────────────────────────────────────────────────────────────┤
│ Act I Noise → Act II How → Act III Quiet (text over stage)       │
├──────────────────────────────────────────────────────────────────┤
│ The dial (interactive: how much world comes in)                  │
│ Materials: cup face, cropped huge  │ three notes                 │
│ Finishes: big headphone  │ radio: Pine / Felt / Oxide           │
│ Specs (representative)                                           │
│ Reserve: finish + $449 + mailto action      footer + concept note│
└──────────────────────────────────────────────────────────────────┘
Phone: headline top, headphones centered under it, readout small top-right,
chapter text in a lower band with a scrim.
```

## 7. Ambition, signature moment, theme

- **Ambition: Showpiece** (stated in the brief).
- **Signature moment:** *the quiet spreads from the headphones.* On load, the contour lines writhe everywhere except between the ear cups, where they are flat. Scrolling widens that calm until the whole field is still, then the field collapses into one noise wave, its inverted twin slides into phase, and their sum draws flat. Responds to scroll position (both directions, any speed). **Reduced motion:** no ambient drift; the stage still reflects scroll position as still frames, and the three acts render as a readable static sequence. **JS off:** the stage shows a static drawing and the acts read as normal text.
- **Theme:** the story stage has a fixed narrative color arc (it is the content, not chrome). Sections after it follow the system preference, with a header toggle (Light / Dark / System) saved in localStorage. Reason: shoppers browse at night on phones; the quiet sections should not glare.

## 8. Default check

- Dark cinematic opening → justified: it is a *night city* scene, and it is warm umber with a sodium hue derived from street lighting, and it turns into pine. Not near-black + one acid accent.
- Pinned scroll story → justified by the brief ("cinematic scroll story") and because the change shown (noise → silence) is a range, which is what scroll-linking is for. Only one pin.
- Act I/II/III labels → the content *is* a sequence (noise, mechanism, quiet), so numbering is earned.
- Specs as a table, not icon tiles; no three-column feature grid; no testimonials.
- CTA "Reserve a pair" (specific verb). Reserve opens an email with the chosen finish, so the action really does something without faking a checkout.
