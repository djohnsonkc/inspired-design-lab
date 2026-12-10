# Plan: neighborhood plant-swap landing page

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no project, no design system).
Nobody was available to confirm the brief, so the brief below was filled from the one-line request. Guesses are marked `(guess)` and listed again under Assumptions.

## Brief (filled from the request)

**Who**
- Neighbors in a dense area (terraced streets, flats, blocks) who keep a few houseplants or grow on a balcony, and who have spare cuttings, pups or seedlings they would hate to bin. (guess)
- People who want more plants but not more spending. (guess)
- First thing each scans for: what is this, is it free, is it near me, is it safe to meet a stranger.
- Device: phone first, arriving from a flyer, group chat or a friend's link; desktop second. (guess)
- Wrong expectation to overturn: "this is another plant marketplace" or "another big classifieds app". It is free and limited to your street.

**What**
- Product: a plant-swap app scoped to a neighborhood. Name: **Swapling** (guess; placeholder name, sapling plus swap).
- Surface: one marketing landing page. No app screens.
- Single most important job: **a visitor checks whether their street is swapping and joins its list** (street plus email).
- Real content: none was supplied. All copy is written for this page; the street in the hero is a clearly labeled example street with representative listings. No statistics, testimonials, ratings, store badges or logos.
- Flows: browse the example street (open a window, read the listing, close it); learn how a swap works; read the house rules; check your street (validation error, pending, network error with retry, success).
- States: empty window (no listing yet), long plant name and long note (overflow), form idle, inline errors, pending, failure, success, reduced motion, evening (dark) theme, 320 to 1440 px.

**Why**
- Today people post spare cuttings in group chats or leave them on a wall with a "free" sign and hope. Swapling makes the spare plants on a street visible and arranges a doorstep handover.
- Outcome: sign-ups grouped by street, so streets can open when enough neighbors join. (guess: the launch model is "streets open one at a time", which is why the call to action is a waitlist, not a download.)
- Must NOT become: a marketplace (no prices, no "deals"), a generic green leafy wellness page, or a page that fakes traction.

**Feel**
- Playful but not childish. Neighborly but not twee. Hand-made but not messy. Warm but not beige.
- Unmistakably this product: the street itself. Neighbors' windows, each with something growing, that you can open.

**Acceptance criteria**
- A first-time visitor at 360 px can tell what Swapling is, that it is free and that it is about their street, without scrolling past the first screen.
- A visitor can open any window on the example street by mouse, touch or keyboard, read the listing and close it with Escape, returning focus to that window.
- The street check shows inline errors, a pending state, a recoverable failure that keeps the input, and a success that repeats the street name.
- No sideways scroll at 320 px; text holds at 200% zoom; AA contrast in both themes; reduced motion keeps every state change.
- The page makes no network requests and opens from disk.

## References

None were given. Nothing was fetched or studied, so there is no Borrowing note. Every direction below comes from the brief and the subject.

## Concept: divergence

Three concepts that differ in organizing idea, not in color or type.

**A. The propagation jar (first obvious metaphor).** Everything is about a cutting growing roots. The page is a jar of water; as you scroll, roots grow down the page and each section hangs off a root. Green, botanical, leaf illustrations, a growth animation.
- Strength: instantly reads as "plants". Scroll growth is a ready-made signature.
- Weakness: it is about botany, not neighbors. It would suit any plant shop, care app or nursery. The thing that makes this product different (your street, free, doorstep) is invisible. Scroll-driven root growth is also a long decoration with little information.

**B. The trading cards.** Plants as collectible swap cards with playful stats (light, thirst, how hard to kill, how many babies it makes). The hero is a fanned hand of cards you flip and "trade".
- Strength: swapping is native to card culture, and it is very playful. Stats teach care at a glance.
- Weakness: implies rarity, value and collecting, which pushes toward the marketplace feel the brief must avoid. It also says nothing about place. A grid of cards risks the "identical cards" tell by design.

**C. The street of windows (not the obvious metaphor).** The page is a street. The hero is a row of illustrated house fronts, and each window shows what that neighbor is giving away. Open a window and the shutters swing back to show the listing and the neighbor's handwritten note. The rest of the page is the street's own furniture: the doorstep (how a swap is handed over), the notice board on the corner (house rules), and the "your street" sign (the check form).
- Strength: puts "neighborhood" first, which is what separates this product. The signature moment (opening a window) is also the product's real interaction (look at what a neighbor offers), so playfulness carries information. An evening version of the street, with lit windows, gives the dark theme a reason to exist.
- Weakness: more illustration to build; must recompose carefully on a phone.

**Choice: C, the street of windows.** It traces to the words "neighborhood" and "swap" and makes "playful" do work. **Runner-up: B, trading cards**, because it is the most playful and teaches plant care, but it drags the product toward value and collecting, which the brief rules out. A lost because it would fit any plant product.

### How the concept shows
- Composition: the hero is a street, house fronts sitting on a shared pavement line; sections below are things you meet walking down it. Sections vary in height and shape instead of repeating one block.
- Typography: a sturdy, slightly quirky grotesque for the "signage" (headlines, house numbers, street sign); a handwriting face used only where a neighbor wrote something (window notes, notice-board pins).
- Color: painted house fronts in a few saturated pastels with darker painted front doors; a strong raspberry is kept for actions only.
- Imagery: hand-built SVG plants in pots and jars, drawn for this page.
- Content: a sample street with a real mix of what people actually swap (cuttings, pups, divisions, seedlings), including one empty window.
- Behavior: windows open; the street can switch from day to evening.

## Hierarchy and flows

- Primary action: **Check your street** (header button and hero button both scroll and focus the form; the form button says "Add me to my street").
- Secondary: "Open a window" (the street itself), "How a swap works" link.
- Order: what it is and that it is free (headline, one line) -> the example street (try it) -> how a swap works (a real sequence of three steps, so numbering is earned) -> house rules (notice board) -> check your street (form) -> two questions people ask -> footer with the prototype note.

## Layout

One sentence: a street you walk down, from the house fronts at the top to the street sign where you add yourself.
Why not the obvious structure (hero, three feature tiles, testimonials, sign-up): the tiles would say "free, local, easy" without showing it; the street shows all three at once.

```
1280
+--------------------------------------------------------------+
| Swapling      How a swap works  House rules  [Evening] [Check your street] |
|                                                              |
|  Your street is already          (headline left, 6 cols)    |
|  a greenhouse.                                               |
|  One line: free, your street, doorsteps.  [Check your street] How a swap works |
|                                                              |
|  /\ No.3 /\  /\ No.5 /\  /\ No.7 /\  /\ No.9 /\             |
|  [win][win]  [win][win]  [win][win]  [win][win]   <- buttons |
|  [win][door] [win][door] [win][door] [win][door]            |
|  ===================== pavement ======================       |
|  Example street. Tap a window to see what is on offer.       |
+--------------------------------------------------------------+
|  How a swap works: window -> knock -> doorstep (1 2 3)       |
|  three illustrated scenes along one pavement line            |
+--------------------------------------------------------------+
|  House rules: pinned notes on a notice board (4 notes)       |
+--------------------------------------------------------------+
|  [street sign]  Check your street: street, email, button     |
+--------------------------------------------------------------+
|  Questions (2 details) | footer + prototype note             |
+--------------------------------------------------------------+

360: headline, line, button; houses two per row (two short rows of
the same street, like a street on a hill); steps stacked; notes
stacked; form full width.
```
Alignment: one 1160 px content column, left aligned; the street and notice board are the deliberate full-bleed breaks.

## Palette (Creative freedom)

| Token | Day | Evening | Role and reason |
|---|---|---|---|
| --sky | #dcecf5 | #1c2748 | Page top, the sky above the street. Dusk blue in the evening, not tinted black, because it is a street at dusk. |
| --paper | #f7f8f3 | #151d36 | Body background below the street. Cool white rather than cream to avoid the cream and clay look. |
| --ink | #1c2a25 | #eef1f6 | Text. A green-black so it belongs to the plants. |
| --ink-soft | #46564f | #b9c2d4 | Secondary text (checked at AA on both backgrounds). |
| --door | #b0185a | #ff7fb0 | The one action color: buttons, step numbers, focus ring. Raspberry stands out against green leaves and pastel fronts. (Changed during build: the plan first painted the illustrated front doors raspberry too, as a "knock on the door" pun. Doors are not clickable, so the pun would make illustration look like a button; doors now use their own deep colors, --frontdoor-1..4.) |
| --house-1..4 | butter #f3cf57, mint #8fd3b6, pink #f6b3c4, sky #9cc3ec | deeper versions of the same hues | House fronts. Painted terraces; four colors so the street reads as many households. Decorative, so not used for meaning. |
| --leaf, --leaf-2 | #2f8a4f, #5fb36b | same, slightly brighter | Plants only. Green never means "action" here. |
| --glow | n/a | #ffd77a | Lit windows in the evening. |
| --error | #b3261e | #ff8a80 | Inline errors, always with text and an icon. |

## Type

- **Bricolage Grotesque** (variable, OFL, weight 200 to 800, width 75 to 100, optical size): headlines at 800 weight and 85% width, like painted shop signage; body at 400 to 500, 17 px; house numbers at 700. One family for signage and reading keeps the page calm under a busy illustration. Chosen because its slightly irregular, ink-trap shapes feel hand-made without becoming a novelty face.
- **Caveat** (OFL, 600 only): only for words a neighbor wrote by hand (window notes, notice-board notes). Never for UI or headings, so it always means "a person wrote this".
- Scale: 64 / 40 / 26 / 20 / 17 / 15 px at desktop; headline drops to 40 at 360.
- Loading: both fonts are embedded in index.html as base64 woff2 `@font-face` with `font-display: swap`, so the file opens with no network. Fallback stack: system-ui, "Segoe UI", Roboto, sans-serif; and "Segoe Print", "Bradley Hand", cursive for the notes.

## Ambition: **Showpiece**

Inferred from the brief's own words: "playful" and "consumer landing page", a page whose whole job is a first impression on a casual visitor. No word in the brief asks for quiet.
Avenues used: imagery and illustration (the street and plants), interaction craft (opening windows), content and storytelling (the street as the page's spine), and meaningful motion (shutters, entrance).

## Signature moment

**Opening a neighbor's window.** On arrival the shutters of the street open one by one in a short staggered entrance (about 1.2 s total, plays once, never loops). Every window is a button: hover or focus nudges the shutters ajar and the plant leans toward you; click, tap or Enter opens a dialog that grows from that window, showing the plant, what the neighbor would like in return, and their handwritten note on a plant tag. Closing shrinks it back to the window and returns focus there. One window is empty and says "This window's free. Yours could be next.", which leads to the form.
Where it comes from: walking down a street and seeing plants on windowsills, which is exactly where swappable plants live.
Reduced motion: no entrance, shutters are drawn already open, the dialog appears with a short crossfade, no plant lean. Every state change still happens.

Second, smaller moment: the **Evening** switch turns the street to dusk and the windows light up warm. It is the dark theme, so it has a job.

Transitions: form pending state (spinner on the button after a short delay), result panel crossfades in; the dialog opens from its window.

## Theme

- Two themes, Day (light) and Evening (dark). Justified because the subject has a natural night version (lit windows), and many people browse in dark mode on phones in the evening.
- Initial appearance follows `prefers-color-scheme`. A header toggle ("Evening" with aria-pressed) overrides it; the choice is saved in localStorage (wrapped in try/catch) and restored on return. Removing the saved choice returns to the system setting.

## Plan check: "would I make this choice for another product?"

- Green as the action color: yes, it would be the default for any plant product. **Changed** to raspberry front-door color; green is kept for plants only.
- Cream background with a serif headline: would appear for any "warm, hand-made" brief (Reflex tell). **Changed** to a cool sky and a grotesque.
- Three feature tiles: default. **Replaced** by the street, a real three-step sequence and a notice board.
- Numbered 1 2 3 steps: kept, because a swap is a real sequence (list, knock, hand over).
- Handwriting font: could be a default "friendly" choice. **Kept with a rule**: only for neighbor-written text.
- Slightly rotated notice-board notes: kept because it is a real notice board; limited to that one section.
- Testimonials, user counts, app store badges: not used. No product exists to quote, and the call to action is a waitlist.
- Email sign-up at the bottom (Reflex tell): kept because joining a street list is the page's single job, not an add-on; it is also reachable from the header and hero.
- Hover lift on every card: not used. Only windows respond, because they open.
- Tell scan of the plan against tells.md: no Floor tells planned. Reflex tells present with reasons: rotated notes (subject), sign-up section (primary job), numbered steps (real sequence). Avoided: gradient text, glow blobs, cream and clay, identical icon tiles, eyebrow labels over every heading, arrows on every link, middle-dot meta, emoji icons, "Get started".

## Assumptions

1. The product name "Swapling" is a placeholder.
2. Streets open one at a time once enough neighbors join; so the call to action is a waitlist by street, not a download. No threshold number is stated on the page because none was given.
3. Features described (listing a plant in your "window", asking to swap, agreeing a doorstep handover, free only) are the launch feature set the page is selling. Nothing is described as live today beyond joining the street list.
4. There is no backend. The form validates, shows pending, then succeeds after a short simulated delay; nothing is sent. The page footer says so plainly. Adding `?demo=error` to the URL makes the first submit fail, to show the failure state.
5. The example street and its listings are representative content, labeled as an example on the page.
6. English, UK-leaning street vocabulary ("pavement", "flat") is fine; postcode or street both accepted.
