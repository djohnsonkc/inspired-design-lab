# Passalong: plan

Brief (verbatim): "A playful consumer landing page for a neighborhood plant-swap app."

Nobody was available to confirm the brief, so I filled it from the request, marked guesses `(guess)`, and continued. The product name "Passalong" is mine (gardeners call shared plants "pass-along plants"). There is no real product, so every listing and neighborhood is sample data and is labeled that way on the page.

## 1. Brief (filled from the request)

**Who**
- Plant keepers with too many cuttings and pups, who want variety and somewhere for their extras to go. They scan for: is it near me, is it free, how fast can I post. (guess)
- Curious beginners who want a free first plant but worry they have nothing to offer. They scan for: what a swap involves, whether they need to give something back, whether it is safe to meet. (guess)
- Mostly phones, often in the evening, no time pressure, casual reading. (guess)
- Wrong expectation to overturn: that this is a marketplace with prices and shipping. It is free, local, hand to hand.

**What**
- Surface in scope: one marketing landing page. No app screens.
- Single most important job: check whether your block has a swap shelf (enter a ZIP code), then browse it or start one.
- Secondary job: see what is actually on a shelf and ask to swap for one plant.
- Real content: none was supplied. I wrote the product copy; listings are representative sample data, labeled "Sample".
- States: ZIP empty, invalid, checking, failed (network), found, not found leading to "start a shelf", started (and the return visit after that), shelf filter with no results, listing detail dialog, swap request error, sending and sent, evening theme, reduced motion, web fonts blocked, 320 px reflow.

**Why**
- Today people post on general neighborhood boards or leave pots on the curb with a sign; nobody knows what is nearby or where a plant came from.
- Outcome: a first-time visitor finds their block or starts one in under a minute.
- Must NOT become: an e-commerce grid with prices, a gamified social feed, or a generic app landing page with three feature cards.

**Feel**
- Playful but not childish. Neighborly but not twee. Handmade but not messy. Generous but not salesy.
- Ambition: not stated (see decision below).

**Acceptance criteria**
- A first-time visitor at 360 px can see what Passalong is and reach the ZIP field without scrolling past more than one screen.
- Entering a ZIP gives a clear answer (shelf found, or start one) with loading and error states that say what to do.
- A visitor can filter the sample shelf, open a listing, and send a swap request with inline validation, all by keyboard.
- Dialog moves focus in, contains it, closes with Escape and returns focus.
- No external requests; fonts embedded; renders acceptably with web fonts blocked; no horizontal scroll at 320 px; WCAG 2.2 AA contrast in both themes.

## 2. Mode and design authority
- Mode: Create. Empty output folder, no existing system.
- Policy: Creative freedom. Visual language expressed as CSS custom properties (semantic tokens) in one place.

## 3. References
None were given. No inspiration sites studied, so there is no Borrowing note. The visual language comes only from the brief and the subject: windowsills seen across a street, plant tags written in marker, cuttings rooting in jars.

## 4. Plan

### Hierarchy
1. Headline that says what it is: pass cuttings between neighbors.
2. The ZIP check (primary action, the only yellow button on the page).
3. The street illustration with "Snip a cutting" (signature, secondary).
4. How a swap works, the sample shelf, the swap rules, footer.

### Flows and states
- ZIP check: empty or malformed gives an inline error and focus stays in the field. Valid gives a "Checking 11216..." pending state (indicator delayed 150 ms), then: found (sample shelf, real count of sample listings, "Browse the Maple Row shelf"), or not found ("No shelf near 10001 yet", with a two-field form to start one). Simulated network failure (`?fail=1`) gives "Couldn't reach the swap map" with "Try again". Starting a shelf validates name and email, saves on this device only (said plainly), and a return visit remembers it.
- Shelf: filter buttons (All, Cuttings, Rooted, Seeds, Wanted) plus a search field; filter state written to the URL. No results shows what was searched and a "Clear search" button.
- Listing: opens a modal dialog with lineage, pickup and an "Ask to swap" form. Missing offer gives an inline error. Sending shows progress, then "Request sent to Ines", saved on this device only; the tag then shows "Requested".

### Three concepts
A. **The pass-along line (chosen).** Organizing idea: every plant on the block has a family tree. One mother pothos at No. 14 has sent cuttings to No. 9 and No. 22, and the next one can go to your window.
- Composition: a row of house fronts seen from across the street; dashed arcs carry cuttings from sill to sill; the same line runs through "How a swap works".
- Typography: marker-like lettering for plant names, tags and house numbers; a plain system sans for reading.
- Color: painted house fronts (coral, cobalt, lilac, mint) against a pale leaf-tinted sky; marigold only for the main action.
- Imagery: drawn windowsills, pots, jars, heart-shaped pothos leaves. No stock photos.
- Content: each listing says where it came from ("3rd generation, from No. 14").
- Behavior: "Snip a cutting for your window" sends a leaf along the arc into a jar on your empty sill, where it roots.

B. **The stoop shelf (runner-up).** The page is a free shelf on a front step; listings are objects you pull off it. Browse-first, very concrete and fast for plant keepers. It lost because it explains the swap poorly to beginners, turns the hero into a catalog, and misses what makes plant swapping different from swapping books: plants multiply and carry a history.

C. **Circulation cards (not the obvious metaphor).** Each plant has a library-style card stamped by every home it passed through; the page is a card drawer. Distinctive, but it reads quiet and archival rather than playful, and paper, stamps and rules drift toward newspaper pastiche.

Choice: A. It is the only one that makes the beginner's worry ("I have nothing to give") answerable: a cutting from what you get is what you give later.

### Palette (Day / Evening)
| Role | Day | Evening | Why |
|---|---|---|---|
| Page (sky) | #EEF4EA leaf-tinted paper | #16233A dusk blue | Sky behind the street; evening is a real time of day, not an inverted theme |
| Ink | #16302A | #F1F4E6 | Deep pothos green, not black |
| Secondary text | #3F564D | #C3CCD9 | |
| Leaf / links | #2A6E45 | #8FD6A6 | Vines, links, success |
| Action | #FFC83D marigold, ink text | same | One meaning: the main action |
| House fronts | coral #EF7B63, cobalt #3A57C9, lilac #B9A0E6, mint #9ED8BF | dimmed versions, lit windows #FFD66B | Painted doors on a mixed block; playful without being a rainbow UI |
| Tags | #FFFFFF | #22314F | Plastic nursery tags |
| Error | #B42318 | #FF9C8F | |

### Type
- **Shantell Sans** (SIL OFL, Arrow Type), variable, subset to Latin, weights 400 to 800, Informal axis kept. Role: headings, wordmark, plant names on tags, house numbers. Its marker-pen letterforms are what nursery tags are written in, so it carries the playful voice where people expect handwriting. Embedded as base64 woff2 (one file, 73 KB; budget 80 KB), `font-display: swap`.
- **System sans** (system-ui, Segoe UI, Roboto, Helvetica Neue, Arial) for body and forms. Free to load, very legible, and keeps the handwriting rationed to where it means something.
- Fallback for Shantell: a metric-adjusted `local("Comic Sans MS")` face (present on Windows and macOS), then system sans.
- Scale: display 88/56/40 px (clamped), tag names 22 px, body 17 px, small 14 px. Wide steps; weight 800 for display, 700 for tags.

### Layout
Concept: a street you look across, with one line passing cuttings from house to house.
Why not the obvious split hero (text left, phone mockup right): there is no app to show, and the street is the product's idea.

```
1280                                              360
[Passalong]  How it works  Shelf  Rules [Evening][Find my block]   [Passalong][Eve][Find]
Pass a cutting                                    Pass a cutting
down the block.                                   down the block.
Swap app for one neighborhood...                  copy
[ZIP_____][Find swaps on my block]                [ZIP_____]
                                                  [Find swaps on my block]
~~~~ arcs ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~          ~~ arcs ~~~~~
[No.9 ][No.14 ][No.22 ][your window]              [14][22][you]   (No. 9 cropped)
status text                 [Snip a cutting]      status / [Snip]
How a swap works: 4 stops on a wavy line           stops stacked on a vertical line
Sample shelf: filters + search                    filters scroll, search
tags in a staggered grid                          tags one column
Swap rules: big heading left, list right          stacked
footer
```
Alignment: one 1200 px content column, left edge shared by every section; the street bleeds to the viewport edges on purpose.

### Ambition: Showpiece
The field was blank. The brief says "playful" and "consumer landing page": a persuasive first-visit page whose personality is the point. That points past Balanced. Avenues: illustration, interaction craft, content and storytelling.

### Signature moment
The street with the pass-along line. On load the arcs draw from No. 14 outward (about 1.2 s, once). "Snip a cutting for your window" snips a leaf at No. 22, carries it along a new arc to your empty sill, drops it in a jar, grows roots and a second leaf, and the caption updates ("Your window: 3rd generation pothos, from No. 22"). It comes from how plants are really shared: a cutting, water, roots. Reduced motion: no drawing or travel; the jar and rooted cutting crossfade in and the caption updates, so the meaning stays.

### Theme
Day and Evening. Initial appearance follows `prefers-color-scheme`; a header toggle overrides it and the choice is saved in localStorage (wrapped in try/catch, so the page still works without storage). Justified because people browse this kind of app in the evening on phones, and the evening version is a real scene (lit windows), not an inversion.

### Default check ("would I make this choice for another product?")
- Yellow primary button: it would appear anywhere. Kept, because marigold is the one warm flower color on a green-and-painted street and it is used for one action only. Changed from my first thought (leaf green) because green is also the vines and links.
- Rotated tag cards: from the subject (stakes are never straight in soil); rotation is at most 1.5 degrees so text stays readable, and it is removed on hover and focus.
- System sans body: a choice for reading, not a fallback.
- Numbered steps: kept, because a swap is a real sequence.
- Cream-and-serif, purple gradients, glows: avoided. Terracotta appears only as pots in the drawing, never as an accent.

### Tell scan of the plan
- Floor: covered by the states list, embedded fonts, real buttons, native dialog with focus return, sample labels.
- Reflex with reasons: rotated tags (subject); numbered steps (sequence); filter chips (one row, they are the filter, not decoration). Avoided: three-feature grid, eyebrow labels on every heading, email block at the bottom, fade-up on scroll, hover lift on every card, bounce easing, arrows on every link.
