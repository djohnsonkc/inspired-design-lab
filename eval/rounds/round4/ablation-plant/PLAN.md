# Plan: Offshoot, a neighborhood plant-swap landing page

Brief (verbatim): "A playful consumer landing page for a neighborhood plant-swap app."

This run is unattended. Where the skill says to confirm the brief or show the plan first, I made the call myself; every guess is marked `(guess)` and listed under Assumptions.

## 1. Brief (filled from the request)

**Who**
- Houseplant owners in a city neighborhood with spare cuttings, pups and seedlings. Scanning first for: what is this, is it near me, what does it cost me. (guess)
- People curious about plants with nothing to offer yet. They need to know they can join with very little. (guess)
- Mostly phones, often while standing next to an overgrown pothos; some laptop browsing. No time pressure. (guess)
- Wrong expectation to overturn: "swap apps are for rare plant collectors" and "I'd have to ship plants". This one is a short walk, and a pothos counts.

**What**
- Product: a neighborhood plant-swap app. I named it **Offshoot** (guess; a cutting is an offshoot, and so is a small local group).
- Surface in scope: one marketing landing page. No app screens.
- Single most important job: get a visitor to **put their street on the list** (postcode plus email), so they hear when swaps open nearby.
- Secondary job: let them **try a pretend swap** so they understand the mechanism in seconds.
- Real content: none was supplied. Copy is written for this page. Neighbors and listings in the demo are clearly labeled as made-up examples. No user counts, ratings, testimonials, store badges or partner logos.
- States: join form (empty, invalid postcode, invalid email, submitting, success, returning visitor already on the list, offline); demo (nothing picked yet, picked with matches, picked with no match nearby, match dialog open).

**Why**
- Today people post "free cuttings" in group chats or leave jars on the stoop, and most offers never meet the person who wanted them.
- Outcome: interest by postcode, so the team knows which streets to open first. (guess)
- Must NOT become: a marketplace page with prices, a growth-hack page with fake counters, or a generic green leaf template.

**Feel**: playful but not childish; neighborly but not twee; plant-literate but not snobbish.

**How**: Create mode. Deliverable: production-quality single HTML file, no network requests.

**Acceptance criteria**
- A first-time visitor can say what Offshoot does and see the join action within the first screen at 360 and 1280.
- A visitor can complete a pretend swap by keyboard alone in three presses or fewer after reaching the demo.
- The join form validates inline, shows progress, success and offline states, and says honestly what it saved.
- No horizontal scroll at 320; WCAG 2.2 AA contrast in light and dark; reduced motion keeps every state change.

## 2. Design authority

Greenfield, no project files or design system. Policy: **Creative freedom**, expressed as CSS custom properties (semantic tokens) in one place.

## 3. References

None were given, so I studied none and borrowed nothing from outside the brief. The concepts below each come from a word in the brief itself, not from another product.

## 4. Concepts (divergence)

| # | Concept | Source | Organizing idea |
|---|---|---|---|
| A | **The stoop table** | "neighborhood" + "swap": the real-world habit of leaving a box of free cuttings on a front step | Page reads like a hand-lettered cardboard sign and masking-tape labels on a stoop. Copy as handwritten tags. |
| B | **The cutting jar shelf** | "plant-swap": the propagation jar, the first image anyone has for "cuttings" | A windowsill of jars; each section is a jar, roots grow as you scroll. The first obvious metaphor. |
| C | **Roots under the street** | "neighborhood" + "app": what an app adds is the hidden connection between houses that cannot see each other's windowsills | A cross-section of one street: houses and windows above ground, soil below. A swap is a root growing underground from your house to a neighbor's. Not the obvious plant metaphor; it shows the matching mechanism. |

**Choice: C, Roots under the street.** It explains the product (nearby matching) instead of decorating it, it gives an interactive signature that is also the demo, and it is the least likely to look like any other plant page. It works at night too: windows light up.

**Runner-up: A, The stoop table.** Warmest and most honest to how swaps happen today, and very playful. It lost because it is static (it shows the old way, not what the app adds), and kraft cardboard plus handwriting slides toward the cream-and-craft Reflex look. Its best idea survives in C's voice: the "house rules" are written like a note taped to a door.

B was rejected as the first obvious metaphor; it says "propagation", not "neighbors".

How C shows up:
- Composition: a full-width street cross-section is the hero's lower half; a soil band splits sky from page. Later sections sit "below ground" in the soil color, then return to daylight for the join form (a seedling surfacing).
- Typography: a bouncy, tendril-like display face (curly terminals echo roots); a plain, friendly sans for reading.
- Color: sky, soil, leaf, and a root color that turns pink when a match is made.
- Imagery: simple inline SVG houses, windows and pots drawn for this page.
- Content: the copy talks in street terms ("three doors down", "your block").
- Behavior: picking what you have grows a root under the street to the neighbor who wants it.

## 5. Visual language (Creative freedom)

**Palette** (each color has one job)
| Token | Light | Dark (night street) | Role |
|---|---|---|---|
| `--sky` | #CDEBF3 | #14233D | Hero sky, above ground |
| `--paper` | #F4FAF3 | #0E1A17 | Reading sections (greenish white, deliberately not cream) |
| `--ink` | #1A2420 | #EAF3EC | Text |
| `--soil` | #33212C | #1B1119 | Below-ground band and "how it works" |
| `--root` | #F2D2B6 | #E9C8AA | Idle roots, text on soil |
| `--match` | #FF5C9E | #FF7AB0 | A made match, the primary button. Pink, like a polka-dot plant, so "swap" never reads as generic plant green |
| `--leaf` | #1E7B45 | #5FD08F | Plant drawings, success state |
| `--window` | #FFE6A0 | #FFD166 | Windows; lit at night |
| `--alert` | #B3261E | #FF8A80 | Errors only, always with text |

Why: soil and sky are literally the two halves of the concept. Pink as the action color keeps green for the plants themselves, and gives the page its playful voice without a gradient.

**Type**
- Display: **Gluten** (variable, OFL), weights 600 to 800. Its curled, rounded terminals look like tendrils, which fits roots; used only for headings, the wordmark and house numbers. Scale 72 / 44 / 28 px at 1280, 44 / 32 / 24 at 360.
- Text: **Figtree** (variable, OFL), 400 / 600 / 700, 18px body at 1280, 17px at 360. Open, round and plain, so the display face can be the character.
- Both embedded as base64 woff2 (latin subset) inside index.html with `font-display: swap`. Fallbacks: `"Segoe UI", system-ui, sans-serif` at heavier weight for display.

**Layout**: The hero is a street seen in section, not a split hero with a phone mockup, because the street is the product's idea and the demo at once.

```
1280                                           360
+------------------------------------------+   +--------------+
| Offshoot   How it works  Rules  [Join]   |   | Offshoot [Join]
| Your neighbors have too many plants.     |   | Headline     |
| So do you.          (sub) [Put my street]|   | sub          |
|  I have: (pothos)(spider)(monstera)...   |   | [Put my street]
|  _[#2]__[#4]__[#6 you]__[#8]__[#10]____  |   | I have chips |
|  ~~~~~ soil ~~~ root grows ~~~~~~~~~~~~  |   | |#2  house   |
|  match card                              |   | |#4  house   |
+------------------------------------------+   | |#6 you      |
| below ground: how a swap works (3 stages)|   |root column   |
| house rules (note taped to door)         |   | how it works |
| surface: join form (postcode, email)     |   | rules / join |
| questions                                |   | questions    |
+------------------------------------------+   +--------------+
```
Alignment: one 1160px content column, left aligned; the street bleeds full width. At narrow widths the street recomposes into a vertical column of houses with the soil and roots running down the left edge, rather than shrinking the row.

## 6. Ambition, signature, theme

**Ambition: Showpiece**, inferred from the brief's words "playful" and "consumer landing page": a first-visit, persuasion surface with an expressive personality and no word asking for restraint. Avenues used: interaction craft and meaningful motion (the root), imagery (drawn street), expressive typography.

**Signature moment**: the root under the street. Pick a plant you have; a root grows through the soil from your house (number 6) to the neighbor who asked for it, their window lights up pink, and a match card names the trade. Pick one nobody nearby wants and the root wanders and stops, with a plain "no one on this example street wants that yet" message. It comes from the subject (cuttings grow roots; neighbors are connected by what you cannot see). Reduced motion: the root appears complete with a short crossfade; every state and message is identical.

**Theme**: Light (day street) and dark (night street, lit windows), because people browse plant content in the evening and the night street is part of the concept, not an inverted palette. Initial appearance follows `prefers-color-scheme`; a Day/Night toggle in the header overrides it and is saved in localStorage (wrapped in try/catch, page works without it).

## 7. Default check ("would I choose this for another product?")

- Pink action color: no, tied to "match". Kept.
- Hero with headline and a big illustration: familiar, kept because the illustration is the working demo.
- Three "how it works" steps: this is a real sequence (snip, list, meet), so numbering is information; drawn as growth stages in one soil band, not three icon cards. Changed from cards.
- Email sign-up at the bottom: it is the page's primary job, so it stays, and it asks for a postcode because that is the actual decision data. Moved to sit right after the demo ("surface") rather than trailing the footer.
- Gluten display: chosen for tendril terminals; would not suit a different product.
- Rounded cards: only the match card and form are surfaces; everything else is grouped by space and the soil band.

Tell scan of the plan: no gradient, no cream and terracotta, no eyebrows, no stat hero, no arrows on buttons, no emoji icons, specific button verbs ("Put my street on the list", "Propose this swap"). Bounce easing avoided; the root uses ease-out.

## Assumptions
- Product name "Offshoot", the copy, the house rules and the FAQ answers are mine; the brief gave none.
- Pre-launch: the page collects interest by postcode. It does not claim the app exists in any store.
- Swaps are trades, no money in the app (stated as how it works, a guess at the model).
- No backend exists: the join form validates, simulates the request, and saves to this browser only, and says so on the page in a visible "Prototype note".
- Postcode format: accepts US ZIP and UK and Canadian style codes (letters, digits, space, 3 to 10 characters).
