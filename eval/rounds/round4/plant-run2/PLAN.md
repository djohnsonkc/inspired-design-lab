# Offshoot: plan

Brief (verbatim): "A playful consumer landing page for a neighborhood plant-swap app."

Run unattended. Where the skill says to confirm a brief or directions with the person, I chose and recorded the choice here. Guesses are marked `(guess)`.

## 1. Brief, filled from the request

- **Mode:** Create. **Policy:** Creative freedom (greenfield, no project, no design system).
- **Who:** people who keep a few houseplants or a balcony garden and live near each other (guess); first-time visitors on a phone, often arriving from a flyer, a group chat or a friend's link (guess). What they need first: what this is, whether anyone near them is on it, and whether it is safe and free.
- **Wrong expectations to overturn:** that it is a marketplace (it is plant for plant, no money) and that meeting a stranger means giving out your address.
- **Product:** a neighborhood plant-swap app. The brief gives no name, so I named it **Offshoot** (guess): an offshoot is both a plant baby and a small branch of a neighborhood.
- **Surface:** one marketing landing page. Its single job: **check what is being swapped near you and join your block** (ZIP lookup in the hero, join dialog).
- **Real content:** the brief supplies none. All product facts (no money, address privacy, meeting spots) are placeholder product copy to confirm with the client (guess). Listings and neighbors are representative examples, labeled on the page as examples, with ZIPs used only as demo keys. No ratings, user counts, testimonials or store badges.
- **States that matter:** ZIP lookup idle, invalid ZIP, loading, results, filtered no-results, empty neighborhood, load error, offline; listing detail dialog with request validation, sending and sent; join dialog with validation and success; light and dark; reduced motion; 360 to 1280 px.
- **Must not become:** a generic green "jungle" SaaS page, or a store.
- **Acceptance criteria:** a first-time visitor can tell what Offshoot is and look up their ZIP without scrolling at 360 and 1280; a visitor can open a listing and send a demo swap request by keyboard alone; every async action shows pending and result; no request leaves the page; no horizontal scroll at 320.
- **Deliverable:** a single self-contained clickable prototype (index.html). Because there is no backend, the page says so: requests and sign-ups are kept in this browser only, and the success messages say "demo".

## 2. Design authority

Creative freedom. Tokens defined once on `:root` (color roles, type, spacing, radius, motion durations) and reused.

## 3. References

None given, none fetched. Borrowing note, from the subject's own world rather than other sites:
- Hand-lettered tags tied to things left on a stoop: identity can come from the label, not the container.
- A street map reads in one glance as "near you": show proximity as geography, not as a number.
- Swaps are a short real sequence (snip, offer, meet, pass on): this is one place where numbered steps are honest.

## 4. Concepts (divergence)

| | Concept | Source |
|---|---|---|
| A | **The cutting jar windowsill.** The page is a sill of propagation jars, each jar a listing with roots growing as you scroll. | The subject's objects and materials. The first obvious metaphor. |
| B | **The stoop table.** The page is a front-step table of things left out with masking-tape labels; you browse tags as you would walk past a free box. | Its people and rituals. |
| C | **One cutting's walk.** A hand-drawn map of a few blocks shows a single pothos cutting traveling from house to house: snipped, offered, swapped on a stoop, rooted, passed on again. The listings below are tags on the same streets. | Its process over time. Not the obvious metaphor. |

**Choice: C, one cutting's walk.** The landing page has to answer "how does this work" and "is it near me" at the same moment. A map with a traveling cutting does both: the walk explains the four steps and the geography says "neighborhood", which is the word that separates this from any plant shop. It also gives a signature moment that people drive themselves.

**Runner-up: B, the stoop table.** Its tags are lovely and I kept them as the listing treatment, but on its own it shows what is on offer, not how a swap happens or that it is a few doors away. A was rejected as decoration: jars say "plants", not "swap" or "neighbors".

How C shows up:
- **Composition:** hero is an asymmetric split, copy and ZIP lookup on the left, the map larger on the right and bleeding to the edge. Below, listings sit as loose tags, then house rules, FAQ.
- **Typography:** a marker-handwriting face for headings, map labels and tags (as if written on the tag); a plain system sans for reading.
- **Color:** map paper, ink green, a pink cutting, marigold tape. At night the streetlamps come on.
- **Imagery:** one inline SVG map, no photos, no stock.
- **Content:** a named example (Rosa's pothos) followed through four steps.
- **Behavior:** "Pass it on" walks the cutting to the next stop; the path behind it fills in.

## 5. Visual language

**Palette (light, "map paper")**

| Token | Value | Role and reason |
|---|---|---|
| --paper | #F1F4EA | Page. Cool green-grey map paper, deliberately not cream. |
| --block | #E1E8D5 | City blocks on the map, surfaces. |
| --street | #FFFFFF | Streets on the map. |
| --ink | #17311F | Text, lines, primary button. Dark green ink instead of black, tied to the subject. |
| --ink-soft | #45594B | Secondary text. |
| --leaf | #2E7D46 | Trees and plant marks on the map (graphics only). |
| --pink | #D6336F | The traveling cutting, the walked path, selected step. The one "this one" color. |
| --tape | #FFD24C | Masking-tape labels on tags and the map. Always with ink text. |
| --focus | #A3124F | Focus ring. |
| --danger | #A3261B | Error text and icons. |

Dark ("streetlights on"): night teal #12272B page, #1B3A3F blocks, #29484C streets, #ECF3E8 ink, #FF8CB4 pink, the same tape yellow, and lamp pools that only appear at night. Designed on its own terms, not inverted.

**Type**
- **Shantell Sans** (OFL, variable, wght 400 to 800 plus its Bounce axis). Headings, map labels, tag titles, step names. It is a marker hand: the page reads as labels written by neighbors. The Bounce axis is set per tag so no two tags are lettered quite alike.
- **System sans** (system-ui, Segoe UI, Roboto, Helvetica Neue, Arial) for body, forms and FAQ. Neutral, free to load, readable at 17 px.
- Scale: 17 body, 14 small, 20 lead, 22 / 30 / clamp(40 to 72) display. Tight 1.02 leading on the display.

**Font loading and budget:** one woff2 file, Latin subset, Spacing axis removed and Informal axis pinned, 92 KB, embedded as base64 in the page. `font-display: swap`. Fallback face "Shantell Fallback" built from local Comic Sans MS with size-adjust 103.5 %, ascent 98.6 %, descent 30.9 % (measured in Chromium against the real face). Further fallbacks: Chalkboard SE (macOS), Comic Neue, then system sans. The fallback keeps the handwritten quality. Chalkboard SE and Android fallbacks were not rendered.

**Layout**

Concept in a sentence: the page is a walk around the block, starting with one cutting and ending at your own door.

```
1280                                         360
+--------------------------------------------+   +------------------+
| Offshoot   How it works  Near you  Rules   |   | Offshoot  [J][m] |
|            FAQ          [moon] [Join block]|   | Every plant here |
+---------------------+----------------------+   | is somebody's    |
| Every plant here is |  street map  ~~~>    |   | offshoot.        |
| somebody's offshoot.|  (houses, path,      |   | lead             |
| lead                |   pink cutting)      |   | [ZIP][Show]      |
| [ZIP_____][Show me] |  Step 1 of 4: Snip   |   | map              |
| Try 11215 or 97214  |  [1][2][3][4] [Pass] |   | steps, Pass on   |
+---------------------+----------------------+   | Near you: tags   |
| Near you: result status, filters           |   | rules            |
| tag tag tag  (loose wrap, slight rotations)|   | FAQ              |
+--------------------------------------------+   +------------------+
| House rules: heading left | 4 rules 2x2    |
| FAQ                                        |
| Footer: prototype note                     |
+--------------------------------------------+
```

Alignment: one 1200 px content column with a 12-column grid; hero splits 5/7 and the map bleeds right. Listings and rules share the same left edge.

## 6. Ambition, signature, theme

- **Ambition: Balanced.** The brief has no word about stakes or scale (no "launch", "flagship", "quiet"). "Playful" is personality, which sets tone but not ambition, so with no signal the default applies.
- **Signature moment:** the cutting's walk. Press "Pass it on" (or a step) and the pink cutting walks along the street to the next house, the path behind it inks in pink, it gives a small arrival wiggle, and the caption changes. It comes from the subject (cuttings literally travel between neighbors), it responds only to the person, and it never auto-plays, so nothing moves on its own beyond a short entrance of under 2 seconds. **Reduced motion:** the cutting and path jump straight to the new stop, the caption crossfade is removed, the meaning is the same.
- **Designed transitions:** results replace the skeleton with a short fade; dialogs scale up slightly from 96 %; tags tilt on hover like a tag on a string. All off under reduced motion.
- **Theme:** light and dark. A neighborhood app is opened in the evening, and night gives the map a reason to change (lamps on). Initial appearance follows the system setting; a toggle in the header overrides it and is saved in this browser (localStorage, wrapped in try/catch).

## 7. Default check ("would I make this choice for another product?")

- Split hero with an image on the right: would be a default. Kept because the image is the mechanism (the walk), larger than the copy and interactive; changed from a 50/50 split to a bleeding 7-column map.
- Hard offset shadow on buttons: dropped; buttons are solid ink with a tape-yellow focus/active change, so the only "sticker" objects are the tags, where it means something.
- Green everywhere because "plants": limited green to ink and map trees; pink is the cutting, yellow is tape.
- Numbered steps: kept, because snip, offer, meet, pass on is a real sequence.
- Listing grid of cards: replaced by tags with a punched hole and tape label, loose and slightly rotated, keyed to the stoop ritual.
- Tells scan of the plan: no gradients, no glass, no eyebrow labels, no stats hero, no three-icon feature row, no emoji, no arrows on every link, no "Get started" (buttons say "Show swaps near me", "Join your block", "Send swap request"). Bottom email sign-up: not repeated in a footer block; joining is one dialog reached from the header and the empty state.

## 8. Demo switches (for screenshots and review)

- ZIP 11215: eight example listings. ZIP 97214: three. Any other valid ZIP: empty neighborhood.
- `?demo=error` forces the lookup to fail; going offline shows the offline message.
- `?zip=11215` runs the lookup on load.
