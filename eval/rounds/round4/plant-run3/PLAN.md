# Plan: Stoopswap landing page

Skill: inspired-design. Run unattended, so every point where the skill says "confirm" or "show first" was decided here and recorded instead.

## 1. Brief (filled from one line; guesses marked)

Brief as given: "A playful consumer landing page for a neighborhood plant-swap app."

- **Mode:** Create. **Policy:** Creative freedom (greenfield, no project, no design system).
- **Who:** people who keep houseplants and live close together (streets, blocks, flats) (guess). They arrive from a flyer, a friend or a local group on a phone first (guess), curious but unsure how a swap with a stranger actually works.
- **Wrong expectation to overturn:** that swapping means a marketplace, shipping or haggling. It is a walk down the street.
- **Surface:** one marketing landing page.
- **Single most important job:** a visitor checks whether neighbors on their street are already swapping, and either sees what is on offer nearby or asks to be told when their street opens.
- **Product name:** "Stoopswap" (guess). The brief names no product.
- **Status of the product:** treated as pre-launch, in testing on a few streets (guess). The brief does not say it ships, so the page does not claim app-store availability, user counts or reviews.
- **Real content:** none supplied. All neighbors, plants and streets are representative and labeled as sample data on the page. No testimonials, logos or statistics.
- **States that matter:** street lookup idle, validation error, loading, results, no results (street not open yet), plant detail dialog, request sent, notify-me sent, reduced motion, dark theme, narrow phone.
- **Feel:** playful but not childish; neighborly but not twee; hand-made but not messy.
- **Acceptance criteria:**
  - A first-time visitor on a 360 px phone sees what the app does and the street lookup without scrolling.
  - Typing a sample street shows its offers within about a second; an unknown street gives a clear next step (notify me), never a dead end.
  - Every interactive element is keyboard reachable with visible focus; the dialog traps focus, closes on Escape and returns focus.
  - No horizontal scroll at 320 px; text AA contrast in both themes.
  - The page makes no network requests.

## 2. Design authority

No existing system. Creative freedom, expressed as CSS custom properties (semantic tokens) for color, type, space, radius and motion.

## 3. References

The brief gives no inspiration references, so none were studied. **Borrowing:** nothing from outside sources. Principles are drawn from the subject itself:
- The swap is a ritual of the doorstep: put something out, a neighbor takes it.
- Hand labels on masking tape are how people actually mark cuttings in jars.
- Chalk hopscotch is the street's own way of showing a sequence.

## 4. Concepts (divergence)

| # | Concept | Source | One line |
|---|---|---|---|
| A | **The stoop** | People and rituals | The page is a street elevation; each neighbor's offer is a jar of cuttings on their front step with a masking-tape label. Looking up your street fills the stoops. |
| B | **Windowsill of jars** | Objects and materials | Glass propagation jars on a sill, roots visible in the water; every section is a jar, the water level rises as you read. |
| C | **Plant passport** | Process over time | One pothos's lineage: the homes it has lived in, stamped like a passport, showing a plant passed hand to hand over years. |

Not the first obvious metaphor: none of the three is "leaves and greenery"; C (lineage) is the furthest from it.

- **Choice: A, the stoop.** The brief's distinguishing word is *neighborhood*. The stoop puts the neighbor, the street and the pickup ritual in one picture, and it makes the primary job (check my street) literal: you name your street and see its doorsteps.
- **Runner-up: C, plant passport.** It is the most original and carries warmth, but it sells one plant's history rather than the neighbor-to-neighbor action the page needs, and it would lean on invented histories presented as real. Its idea survives as a small detail: each listing notes where the cutting came from.
- B was dropped: lovely material, but it is about plant care, not about neighbors, so it would fit any plant app.

## 5. Concept carried through

- **Composition:** a full-bleed street drawing anchors the hero; the lookup sits directly above "your" street. Below, sections are paced like walking down the block: the street (dense, interactive), the hopscotch (a sequence), a note taped on a door (house rules), the porch light (notify).
- **Typography:** a sign-painter display face for headings (Gluten, bouncy and rounded like a hand-lettered shop sign); a marker hand (Gochi Hand) used only on tape labels, where people really write by hand; the system UI face for reading text.
- **Color:** painted front doors give the playful multi-color set (cobalt, sunflower, tomato, mint, lilac); masking-tape buff for labels; leaf green appears only in the plants themselves. Action color is cobalt "front door blue", one meaning: things you can press.
- **Imagery:** inline SVG houses, doors, steps and jars, drawn for this page. No stock photos, no icons beside headings.
- **Behavior:** jars are real buttons; each opens a detail dialog with the tape label enlarged.
- **Content:** plain, warm, specific copy about cuttings, jars, steps.

### Palette (light)
| Token | Value | Role |
|---|---|---|
| --pavement | #EDEFEA | page background, a cool sidewalk grey, not cream |
| --ink | #1A2420 | text |
| --ink-soft | #4A5650 | secondary text (7:1 on pavement) |
| --door-blue | #2443B8 | actions, links, focus |
| --sunflower | #F3B23A | door, highlight on the hopscotch |
| --tomato | #D9472F | door, error marker paired with text |
| --mint | #7CCDAA | door |
| --lilac | #B5A2E6 | door |
| --tape | #F0DDA4 | masking-tape labels |
| --leaf | #2F8A4C | plants in drawings only |
| --brick | #C9C3B8 | house walls (warm stone, low key) |

### Palette (dark: the same street at dusk)
Background a considered dusk blue (#17203A), not tinted near-black; windows lit sunflower; text #F2F0E8; action color lifts to #9DB3FF for contrast.

### Type scale
Display 44/60/84 px (360/768/1280), H2 32 to 48 px, body 17 px system UI, labels 20 px marker. Weights: Gluten 500 and 750; system 400 and 600.

### Layout
Concept: you are standing on your own street; everything else is down the block.

```
[Stoopswap]                        [theme] [How it works]
------------------------------------------------------------
 Leave a cutting on your step.        (preview ribbon)
 Take one from theirs.
 [ Which street are you on? ______ ] [See my street]
 Try: Larch Street . Mill Row . Quay Lane
 /\   /\    /\   /\    /\   /\       <- houses, painted doors
 |[]| |[]|  |[]| |[]|  |[]| |[]|     <- jars appear on stoops
 ============ sidewalk ============
 [ status line / results list for screen readers too ]
------------------------------------------------------------
 How a swap works: hopscotch 1 > 2 > 3 > 4 (true sequence)
------------------------------------------------------------
 House rules: a note taped to a door      | what swaps well
------------------------------------------------------------
 Porch light: tell me when my street opens (notify form)
------------------------------------------------------------
 footer
```
Alignment: one 1120 px content column with a left text edge; the street drawing bleeds full width as a deliberate break.

## 6. Ambition, signature moment, theme

- **Ambition: Balanced.** Inferred: the brief has no words about stakes or scale (no "launch", "flagship", "quiet"). "Playful" is personality, not ambition. So Balanced, by default.
- **Signature moment:** "Putting out the jars". When you look up a street, the doors open one after another and a jar with a tape label is set on each stoop that has an offer, then the door closes. Comes from the actual ritual of the app. It responds to use (it only happens when you look up your street) and each jar is then a button to open its label. Reduced motion: jars appear at once with a short crossfade, doors stay shut; the status message is the same.
- **Designed transitions:** dialog opens from the jar (scale from origin), request and notify forms swap to their confirmation with a short crossfade.
- **Theme:** light and dark both justified from the subject: the dark theme is the same street at dusk with porch lights on, not an inversion. Initial appearance follows `prefers-color-scheme`; a toggle in the header overrides it and is remembered in localStorage (wrapped in try/catch; page works without it).

## 7. Default check

- Would I pick Gluten for another product? Only for something hand-lettered; here it stands for a painted shop sign on the street. Kept.
- Cobalt action color: from painted front doors, and it keeps green free for plants. Kept.
- Hopscotch numbers 1 to 4: the content is a true sequence, so numbering is information. Kept.
- Email sign-up near the bottom (a Reflex tell): justified, because the product is pre-launch and "tell me when my street opens" is the real outcome for most visitors. It is the empty state of the main flow, repeated once at the bottom, not a generic newsletter block.
- First draft had three feature cards ("Local", "Free", "Green"). Changed: removed; those points live in the hopscotch and the rules note.
- First draft headline was "Grow your neighborhood". Changed: generic. Now names the actual act.

## 8. Fonts and budget

- Gluten (variable weight, latin subset, 49 KB woff2) and Gochi Hand (latin, 20 KB woff2), both SIL OFL 1.1, from the Fontsource npm packages, embedded as base64 in the HTML. Total about 69 KB of font, about 92 KB as base64.
- `font-display: swap`; fallback faces with `size-adjust` on local Arial Black (display; Trebuchet MS was tried first and lost the weight) and Comic Sans MS / Segoe Print (marker), so a render without web fonts keeps a heavy rounded heading and a hand-written label.
- Body text uses the system UI stack, free to load.

## 9. Assumptions

- Product name, pre-launch status, sample streets and all neighbors are invented for the preview and labeled on the page as sample data. Nothing is sent anywhere: requests and notify sign-ups are kept in this browser only, and the page says so.
- Sample streets: Larch Street, Mill Row (have offers), Quay Lane (none yet). Any other street gives the "not open yet" state.
