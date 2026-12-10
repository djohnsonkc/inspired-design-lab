# Plan: neighborhood plant-swap landing page

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield; no project, no design system, no references given).

Nobody was available to confirm the brief, so it is written out here with guesses marked `(guess)` and the build continues on them.

## 1. Brief (filled from the one-line request)

Brief verbatim: "A playful consumer landing page for a neighborhood plant-swap app. Ambition: Showpiece"

**Who**
- Visitors: people with houseplants or a veg patch who end up with spare cuttings, pups, seedlings and seeds (guess). First they need to see what the app does and whether it works on *their* street.
- Device: mostly phones, arriving from a flyer, a neighbor's message or social post; some desktop (guess).
- Expectation to overturn: "plant swap" sounds like a once-a-year event in a church hall, or another marketplace with listings and prices. The point to land: it is your own street, door to door, no money.
- Accessibility: WCAG 2.2 AA; reduced motion honored.

**What**
- Product: a neighborhood plant-swap app. Name: **Sillswap** (guess; windowsill + swap).
- Surface in scope: one marketing landing page.
- Single most important job: **a visitor adds their street to the launch list** (postcode + email). Supporting job: they understand a swap by doing one on a sample street.
- Status: the app is pre-launch and opens street by street (guess). So the call to action is a launch list, not an app-store download, and nothing on the page claims the app is live.
- Real content: none supplied. All neighbors, house numbers and plants on the street are **representative and labeled as a sample**. No statistics, ratings, testimonials or partner logos are shown because none were supplied. Swap rules are plausible product policy and are a guess to confirm.
- Flows and states:
  - Sample swap: choose a spare plant, see who on the street wants it, offer it. States: nothing chosen (initial), matches, **no matches** (mystery succulent), pending ("knocking"), **error** (neighbor away), **success** (plants trade sills), reset.
  - Launch list form: idle, inline validation errors (first error focused), pending, success, already-on-list (return visit).
  - Theme: light, dark, system.
- No backend is in scope. The form is wired to one clearly named stub that stores the entry in this browser, and the success copy says so. It never claims to have sent anything.

**Why**
- Today people post spare cuttings in neighborhood group chats where they scroll away, or compost them.
- Outcome: enough sign-ups per street to open it.
- Must NOT become: a marketplace (prices, shipping, star ratings), or a generic "leafy green wellness" page.

**Feel**: playful but not childish; neighborly but not twee; hand-made but not messy; lively but not noisy.

**Acceptance criteria**
- A first-time visitor at 360 px sees what Sillswap is and the "Add my street" action without scrolling past the first screen and a half.
- A visitor can complete a sample swap with keyboard only and is told the result in text, not only by animation.
- The no-match and error states read as useful next steps.
- The launch form reports each error inline and how to fix it; success is honest about what happened.
- No horizontal scroll at 320; all text meets AA in both themes; reduced motion keeps every state change.
- Opens offline as one file with no network requests.

## 2. Design authority
Creative freedom. Visual language defined as CSS custom properties (semantic tokens) on `:root`, redefined for dark.

## 3. References
None given, so none studied. Borrowing note, from the subject's world rather than from any site:
- Terraced streets repeat a unit but every door is painted differently: repetition with personal variation.
- Plant swaps run on masking-tape labels written by hand: handwriting marks *people's* things, print marks the system's.
- Hand-painted shop signs: one loud, warm display face is enough; everything else stays plain.
- A street at dusk reads by its lit windows: the dark theme is evening, not inverted day.

## 4. Concepts (divergence)

1. **The windowsill street** (chosen). The page *is* a street of row houses. Every window holds what that neighbor has spare. Pick a plant you have and the houses that want it hang a "wants this" tag; offer it, and the cutting walks down the pavement to their door while theirs walks back to yours. Not the obvious botanical metaphor: it is about *where* (your block), which is the product's actual difference.
2. **The swap shelf.** A shared shelf by a front door, drawn as a wooden shelf; you drag your pot onto it and take one off. Tactile and playful, but it reads like a free-shelf/book-swap box and loses "who" (the neighbor) and "where" (the street).
3. **Cuttings in envelopes.** The visual language of seed packets and newspaper-wrapped cuttings, every listing an envelope with a hand-written label, the page a pinboard of envelopes. The first obvious metaphor (botanical craft paper); warm, but it would look like any seed shop and says nothing about neighbors.

**Choice: the windowsill street.** It carries the two things a visitor must get (it is local; it is a trade between two people) in one picture, and it gives a centerpiece that responds to use.
**Runner-up: the swap shelf**, because its direct manipulation is the most playful; it lost because a shelf has no neighbors, and dragging is weaker on touch and keyboard than choosing from a list.

## 5. Concept carried through
- Composition: a full-bleed street of six houses is the hero's dominant mass; the swap controls sit directly under the pavement like a doorstep. Lower sections are calmer and narrower (rhythm: loud street, quiet street-level detail).
- Typography: a sign-painter display face for the headline and house numbers; a handwriting face only for things that belong to people (plant tags, the taped-up rules note); a plain humanist sans for everything that has to work.
- Color: painted-door colors on the houses; plant greens only on plants; one cobalt for every action (front-door blue); marigold only for "wants this".
- Imagery: inline SVG drawn for this page; no stock.
- Content: real-sounding but explicitly sample neighbors with first names and house numbers.
- Behavior: choosing changes the street; offering moves plants between doors.

## 6. Palette (light, "morning street")
| Token | Value | Role |
|---|---|---|
| --sky | #e3f1f6 | page background; it is outdoors |
| --ink | #182a22 | text; green-black, a pot-soil dark |
| --ink-soft | #3d5248 | secondary text (>= 7:1 on sky) |
| --door (cobalt) | #2747c4 | every action: buttons, links, focus |
| --leaf / --leaf-2 / --leaf-3 | #2f8a46 / #5bb36a / #1e6634 | plants only |
| --want (marigold) | #f2b233 | "wants this" tags and matches |
| --paper | #fffdf6 | panels, the rules note, inputs |
| house paints | #f2a6a0 pink, #f6d27a butter, #9fd3c0 mint, #a9b8f0 periwinkle, #e9886a brick, #c9b2e6 lilac | houses only; no meaning |
| --error | #b3261e | errors, always with text |
Why: a terraced street is multi-colored by nature, so the palette is rich, but each *meaning* has one color. Avoids the green-on-white wellness look and the cream/terracotta/serif reflex.

Dark ("evening street"): sky #1d2a4a (dusk blue, not tinted black), houses darkened to their shadow tones, windows lit #ffd98a, ink #f1f4ee, door #a9bcff for actions on dark. Justified by the subject: the street is most itself in the evening, windows lit, plants silhouetted.

## 7. Type
- **Shrikhand** 400 (OFL): headline, section heads, house numbers. Loud, warm sign-painting; used sparingly. Fallback: Arial Black with size-adjust 94.9%, ascent 108%.
- **Caveat** variable 400 to 700 (OFL, subset to Basic Latin): plant tags and the rules note. Never for working text; min 22 px. Fallback: Arial with size-adjust 76.5% (matches its width and x-height).
- **Figtree** variable 400 to 700 (OFL): body, labels, buttons, form. Fallback: Arial at 100.7%, ascent 94.3%.
- Scale: 16 body / 18 lead / 22 tags / 28 to 34 section heads / clamp(44, 7vw, 92) headline.
- Loading: all three embedded as base64 woff2 in the single file (required: page must make no network requests). Budget: 3 files, 97 KB woff2 (16 + 20 + 61), about 130 KB as base64. `font-display: swap`; metric-matched fallback faces limit shift.

## 8. Layout
Concept: the street is the hero, the doorstep is the control panel.
```
[Sillswap]                 How a swap works   House rules   [Add my street] [theme]
 Your street is                     | Sillswap shows what's spare on the
 already a greenhouse.              | windowsills around you... [Add my street] [Try a swap]
|=== house 3 ===|== 5 ==|== 7 YOU ==|== 9 ==|== 11 ==|== 13 ==|   (full bleed)
|____________________ pavement ________________________________|
 TRY A SWAP (sample street)
 [1 Your spare plant: tags]  [2 Who wants it: neighbor list] [3 Offer + status]
---------------------------------------------------------------
 How a swap works: 1 list  2 match  3 meet at the door   (real sequence)
 House rules (taped note, tilted)    |  Swaps well / doesn't
 Put your street on the list  [postcode][email][Add my street]
 footer
```
Alignment: one 1180 px content column, left edge shared by headline, panel and sections; the street alone breaks it (full bleed). At 360: headline, copy, actions, street scaled to width, then steps stacked.

## 9. Ambition, signature, theme
- **Ambition: Showpiece** (stated in the brief).
- **Signature moment: the street.** Orchestrated entrance on first load (houses rise from the pavement left to right, windows light, plants grow in their pots, about 1.6 s, once). Then the interactive sequence: choosing a spare plant hangs marigold "wants this" tags in the matching windows; offering it sends a knock, then the two plants walk along the pavement to each other's doors and land on the other sill. From the subject: swaps happen door to door. Reduced motion: houses present immediately; tags appear without movement; the plants swap places with a short crossfade; all text feedback identical.
- **Theme:** light ("morning street") and dark ("evening street"). Initial appearance follows the system preference; a toggle overrides it and is remembered in localStorage (guarded); "System" restores following the OS. Justified by the concept, not added by habit.

## 10. Default check ("would I make this choice for a different product?")
- Full-width hero illustration: would appear anywhere *as decoration*; here it is the working demo, so kept.
- Numbered steps: only on "How a swap works", which is a real sequence. Not on the try-a-swap panel steps? They are also a real sequence (choose, see, offer), so kept there.
- Sign-up form at the bottom (Reflex): justified because the product is pre-launch and the list is the primary job; it also has a hero shortcut to it.
- Handwriting font: a common "playful" default; restricted to things people label by hand, so it means something.
- Changed: first idea was a leaf-green primary button; changed to cobalt so green means "plant" only.
- Changed: dropped a planned "3 features" row (leaf icon, heart icon, map pin icon) as a Reflex tell; the street demo explains it.
- Tell scan of the plan: no gradient text, no glow blobs, no eyebrow labels, no arrows on buttons, no emoji, no stats hero, no bounce easing, no fade-up-on-scroll per section, no hover lift on cards.

## Assumptions
Name "Sillswap"; pre-launch, opening street by street; no money involved; swap rules as written; no backend (form stores locally and says so); English (UK-ish "postcode", "pavement") audience; sample street is fiction and labeled.
