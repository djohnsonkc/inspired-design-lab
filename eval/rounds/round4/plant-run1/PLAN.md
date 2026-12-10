# Offshoot: plan

Skill: inspired-design. Mode: **Create**. Design authority: **Creative freedom** (greenfield, no project, no system).
Run unattended: every point where the skill says to confirm was decided here and recorded. Guesses are marked `(guess)`.

## Brief (filled from the one-line request)

Request, verbatim: "A playful consumer landing page for a neighborhood plant-swap app."

**Who**
- Neighbors with houseplants who have more cuttings than windowsills (guess). They scan first for: is anyone near me, what is on offer, does it cost money.
- People new to plants who want free starts and are nervous about etiquette (guess). They need: how a swap works, what to bring.
- Mixed ages, mostly phones, casual browsing, no time pressure (guess). Older gardeners are a real part of plant-swap culture, so legibility matters (guess).
- Wrong expectation to overturn: that this is a marketplace with prices and shipping. It is local, money-free, on foot.

**What**
- Product: Offshoot (name chosen here; an offshoot is a side shoot you cut and root, and it is a playful word for something that grows from a neighborhood).
- Surface: one marketing landing page. No app screens.
- **Single most important job:** a visitor enters their ZIP code and sees the plants up for swap near them, then joins their neighborhood.
- Real content: the copy on the page is written for the product; listings are **representative sample data, labeled as such on the page**. No ratings, member counts, testimonials or logos (none exist).
- Flows: (1) ZIP lookup, (2) open a listing tag for details, (3) join with email and ZIP, optionally carrying the plant you were looking at.
- States: lookup idle, loading, invalid ZIP error, network error with retry, empty (no swaps nearby yet), results; listing dialog open; join validation error, sending, success, saved-already; reduced motion; dark theme; fonts blocked.

**Why**
- Today people post in neighborhood groups, leave boxes on the stoop with a cardboard sign, or compost spare cuttings.
- Outcome: more cuttings change hands within walking distance.
- Must NOT become: a shop (no prices, no carts), a social feed, or a generic green "eco" startup page.

**Feel**
- Playful but not childish. Handmade but not messy. Neighborly but not twee. Clear but not corporate.
- Unmistakable: the paper swap tag.
- **Ambition: Balanced.** The brief has no word about stakes or scale (no "quiet", "minimal", "launch", "flagship", "showcase"). "Playful" and "consumer" are personality and audience words, which set personality, never ambition. With no signal, the skill says Balanced.

**How**
- Deliverable: one self-contained index.html, production-quality prototype. No network requests from the page.
- No backend exists. Assumption: forms run real client-side validation and a simulated request against local sample data; the join form saves to this browser only and says so in its success message. Nothing pretends to send email.

**Inspiration:** none given. No references fetched; nothing borrowed from any site. The "Borrowing" note below is from the subject's own world, not from products.

**Acceptance criteria**
- A first-time visitor at 360 px can find the ZIP field without scrolling and see nearby swaps (or an honest empty state) within two actions.
- Every listing opens as a real dialog: focus moves in, is contained, Escape closes, focus returns to the tag.
- The join form validates inline, shows sending and success, and is honest that it is a prototype.
- No horizontal scroll at 320 px; text 16 px or larger; contrast AA in both themes; keyboard pass with visible focus; reduced motion keeps meaning.
- Page renders acceptably with web fonts blocked.

## Borrowing (principles from the subject's world, no products)
- A swap is a two-sided note: what I have, what I would like. The tag front and back carry that structure.
- Handwriting is for people's voices (the listings); print is for the product's instructions. Two voices, never mixed.
- Proximity is measured in minutes on foot, not miles.
- Etiquette is part of the product: say the rules plainly, like a sign taped to a door.

## Divergence: three concepts

| | Concept | Source | One line |
|---|---|---|---|
| A | **The propagation shelf** | The subject's objects and materials | A windowsill of mismatched jars with cuttings rooting in water; each listing is a jar, and roots lengthen as a cutting gets closer to "ready". |
| B | **The stoop tag** (chosen) | The subject's people and rituals | The ritual of leaving a plant on your front step with a tie-on tag: front says what it is, back says what you would like in return. The page is made of tags on string; each tag turns over. |
| C | **The block walk** | The process over time (a cutting's trip) | A hand-drawn street map where a cutting travels door to door; the page follows one cutting's walk from a crowded sill to a neighbor's empty one. |

A is the first obvious metaphor (glass jars and leaves). B and C are not.

**Choice: B, the stoop tag.** It fits the job best: the tag's front and back literally explain the have/want mechanism that makes this a swap and not a giveaway or a shop, so the signature moment is also the explanation. It scales from the hero to every listing card to the detail dialog with one consistent object.

**Runner-up: C, the block walk.** It expresses "neighborhood" most strongly, but a landing page built around a map invents geography it does not have (sample data on a fake map reads as real), and a map is a tool view that competes with the ZIP lookup. What survives from C: distances are shown as minutes on foot on every tag.

## Concept, shown in each channel
- **Composition:** tags hang from a string across a deep green band; tags sit at slight, varied angles like real tags; everything else stays on a plain grid so the tags carry the play.
- **Typography:** marker handwriting (Caveat Brush) for what neighbors write on tags and for big headlines; a highly legible print face (Atkinson Hyperlegible) for instructions, forms and body.
- **Color:** kraft-paper tags and black marker on a fern-green band; daylight page ground; one fern green for actions; a highlighter pink only for "new" stickers.
- **Imagery:** no stock photos. Drawn SVG elements only: string, tag eyelets, a simple leaf doodle per plant family.
- **Content:** listings read like real tags ("3 rooted cuttings, take the jar too"); a "stoop etiquette" sign replaces feature marketing.
- **Behavior:** tags turn over to show the "would love" side; opening a tag lifts it into a dialog.

## Hierarchy and flows
1. Header: wordmark, three anchors (How it works, Near you, Join), theme toggle.
2. Hero (dominant): headline, one-sentence explanation, **ZIP lookup** (primary action), and the big hanging tag (signature).
3. Near you: results of the lookup as tags on a string. States: idle prompt, loading (tag-shaped skeletons), invalid ZIP, network error with retry, empty with "be the first" join path, results with a "sample data" label.
4. How a swap works: one annotated tag (front, back, string) instead of a three-card feature row.
5. Stoop etiquette: the house rules, written as a sign.
6. Join: email + ZIP, carries the plant you opened ("You were looking at Ruth's pothos"). States: errors inline, sending, success, already joined.
7. Footer: prototype note, font credits.

## Creative freedom: palette
| Token | Light | Dark | Role, why |
|---|---|---|---|
| --ground | #F3F6EF leaf-tinted daylight | #0F2219 deep evening green | Page. Faint green tint ties neutrals to plants; not cream. |
| --band | #1E4D36 fern | #163A29 | The stoop band the tags hang on; makes kraft tags pop. |
| --kraft | #EBCB8B kraft tag | #E2C080 | The tag. Stays paper in both themes because it is an object. |
| --ink | #1C1A15 marker black | #ECF2E8 | Text. On tags always marker black. |
| --action | #1E6B43 fern green | #8BD3A8 | Buttons and links only. One meaning. |
| --sticker | #FF4F98 highlighter pink | same | "New" stickers only, always with text. |
| --danger | #A3261A | #FF9C8F | Errors only, always with text and icon. |

## Creative freedom: type
- **Caveat Brush 400** (OFL): headlines and tag handwriting. Marker-on-kraft is the identity. Sizes 28 to 72 px.
- **Atkinson Hyperlegible 400/700** (OFL): body, labels, forms, buttons. Chosen for character recognition at all ages, which suits a neighbors-of-every-age audience, and its slightly quirky forms sit well next to handwriting. 16 to 20 px.
- Loading: both embedded as base64 woff2 (latin subset) inside index.html, `font-display: swap`. Budget: 3 files, about 102 KB raw, about 136 KB inline. Fallbacks: metric-adjusted `local()` faces (Segoe Print / Marker Felt / Comic Sans MS for the marker; Arial / Helvetica for Atkinson), then system stacks.

## Layout
Concept: tags on a string across a green band, with the plain page around them.
```
[Offshoot]                How  Near you  Join  (theme)
+------------------------------------------------------+
| Swap cuttings with        |   ~~~string~~~           |
| the neighbors you         |      [  TAG  ]  turn it  |
| haven't met yet.          |      [ front ]           |
| one-line how              |                          |
| [ZIP ______] [See swaps]  |                          |
+------------------------------------------------------+
 Near 11215 (sample data)
 ~~~~~~~~~~~~~ string ~~~~~~~~~~~~~~~~~~~~~
  [tag] [tag] [tag] [tag]      (wraps)
 How a swap works: one big tag with three callouts
 Stoop etiquette (sign)        |  Join: email, ZIP, [Join]
```
At 360: headline, ZIP field, then the tag below; listing tags in one column; etiquette and join stack.
Alignment: one 1120 px container, two edges, hero split 7/5 (deliberately unequal: the words lead, the tag answers).

## Signature moment
The hero tag hangs on a string and **turns over** when you press "Turn the tag", revealing the "would love in return" side; it settles with a small swing, as paper on string does. Every listing tag uses the same turn on its own button. From the subject: the physical tag left on a stoop. Response to use: it swings when pressed. Reduced motion: no swing and no 3D turn; the sides crossfade instantly, the button label and `aria-pressed` still change.

## Theme
Light by default (tags on a stoop in daylight is the image). Dark offered as "evening" because people browse plants on the couch at night (guess), designed separately: deep green ground, tags stay kraft. Initial appearance follows `prefers-color-scheme`; a toggle in the header overrides it and the choice is saved in localStorage (wrapped in try/catch).

## Default check ("would I make this choice for another product?")
- Deep green + kraft: from the subject (leaves, paper tags). Kept.
- Handwritten headline face: could be a reflex for "playful". Justified because handwriting is what is literally on swap tags; rationed to headlines and tag text, never forms. Kept.
- Three steps "how it works" with numbers: changed to one annotated tag; the swap really is a sequence, so the callouts are numbered 1 to 3.
- Join form at the bottom: the "sign-up block at the bottom" reflex; justified because joining is the conversion for this page, and it is also reachable from the header, the empty state and every listing.
- Card grid for listings: replaced by tags hanging on a string at varied angles.

## Tell scan of the plan
- Floor: none planned. Watch: kraft contrast with marker ink, pink sticker text contrast, dialog focus, form honesty.
- Reflex: handwriting face (justified above); "Join" at the bottom (justified); slight rotation on tags is decoration with a reason (they hang). No gradients, no glows, no eyebrow labels, no emoji, no arrows on every button.
- Finish: curly quotes, non-breaking "3 min", balanced headings.

## Assumptions
- Product name "Offshoot", ZIP codes (US), sample neighborhoods 11215, 60647, 97214 with representative listings, plus 94110 where every tag is still rooting (exercises the filtered no-results state); every other valid ZIP returns the empty state; ZIP 00000 simulates a network failure for testing the error state.
- No backend: lookup latency simulated (~700 ms); join saves to localStorage only and says so.
- Suggestions beyond the deliverable (not built): real app screens, a "post a tag" flow, map view (concept C) inside the app.
