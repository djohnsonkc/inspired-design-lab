# Plan: Stoopling, a neighborhood plant-swap landing page

Skill: inspired-design. Mode: **Create**. Policy: **Creative freedom** (greenfield, no project, no design system).

No one was available to confirm the brief, so the brief below is filled from the one-line request. Everything marked (guess) is an assumption I proceeded on.

## Brief (filled from the request)

- **Request, verbatim:** "A playful consumer landing page for a neighborhood plant-swap app."
- **Who:** houseplant owners living in dense neighborhoods (flats, terraces, row houses) who already have spare cuttings, pups and offshoots (guess). Mostly on phones, often browsing casually in the evening (guess). First thing they scan for: is it free, is it near me, how does a swap actually happen.
- **Wrong expectation to overturn:** that plant swapping means selling rare plants online or posting them. Here it is free, local and on the doorstep.
- **Surface:** one marketing landing page. No app screens in scope.
- **Single most important job:** get a visitor to **join the waitlist for their street** (postcode plus email). Secondary job: understand a swap in under a minute by trying one.
- **Real content:** no copy was supplied. I wrote it from real horticulture (which common houseplants produce shareable cuttings, pups and babies; the Pilea's reputation as the "pass-it-on plant") and real swap etiquette. Product name "Stoopling" is invented (guess). Listings on the stoop are **labeled as example listings**. No user counts, ratings, testimonials or press logos anywhere.
- **Shipped vs future:** the app is presented as opening street by street; the page offers a waitlist, not a download, so nothing future is shown as available (guess at product status).
- **States that matter:** waitlist form (empty, invalid, sending, failed with retry, success, return visit already joined); swap demo (choose, mismatch, sending, swapped, reset); theme (light, dark, system); reduced motion; 360 to 1280 widths.
- **Ambition:** field blank. Inferred **Showpiece** from the brief's own words: "playful" and "consumer landing page" call for rich visual material and a centerpiece that people play with, not a quiet tool surface.
- **Personality:** playful but not childish; neighborly but not twee; handmade but not messy; honest but not dry.
- **Acceptance criteria:**
  - A first-time visitor at 360 px sees what Stoopling is and the "Join your street" action without scrolling.
  - A visitor can complete a pretend swap on the stoop with keyboard only, in under 30 seconds.
  - The waitlist form validates inline, shows sending, failure with retry, and success, and remembers a returning visitor.
  - No horizontal scroll at 320 px; all text at or above AA contrast in both themes; axe reports no violations.
  - The page makes no network requests.

## Information hierarchy and flows

1. Header: wordmark, two section links, theme toggle, "Join your street" button.
2. Hero: headline, one-paragraph promise, primary action "Join your street", plus the **stoop** (interactive demo) directly beside it.
3. Your windowsill: three of "your" spare plants, the other half of the demo.
4. How a swap works: a real three-step sequence (numbered because it is a sequence).
5. "Your plants are already making extras": what common plants give off and how to share each. Real, useful content and the reason the app exists.
6. Stoop rules: swap etiquette as a hand-written sign.
7. Join your street: the waitlist form with all states.
8. Footer: prototype note.

**Flow A, try a swap:** tap a plant on the stoop, its tag opens as a dialog (name, what it is, light, what the neighbor wants back). Pick one of your windowsill plants, press "Offer this swap". Sending, then either a gentle mismatch ("Mira is after something trailing") or success: the dialog closes and **the two pots trade places** between the stoop and your windowsill, and the tag is stamped "Swapped". A "Put everything back" control resets.

**Flow B, join:** postcode plus email, "Add me to my street". Inline errors focus the first bad field. Sending state, then success, or a failure with "Try again" that keeps the input. Return visits show "You're on the list for <postcode>" with a "Change details" option.

## Divergence: three concepts

1. **Grow (the obvious metaphor).** The page is a growing plant: a seedling at the top grows leaves as you scroll, green gradient, phone mockup of the app. Familiar, safe, says "plants" but nothing about neighbors or swapping. It is what any plant app would get.
2. **The block map.** The page is a hand-drawn street map; every listing is a pot sitting at an address, and you walk the block to see what neighbors offer. Strong on "neighborhood", weaker on "swap": a map shows where, not the trade itself, and maps are the default for any local app.
3. **The stoop (chosen).** In real neighborhoods, people put spare plants out on the front step with a hand-written tag: "Free, take one" or "Swap for anything trailing". The page *is* that stoop. Plants sit on concrete steps in the containers swaps really happen in (jam jar of water, yogurt tub, mug, takeaway tub, an old terracotta pot), each with a manila tag written in marker. Your own windowsill sits below. Swapping moves a pot from one to the other. Not the first obvious metaphor for "plants": it comes from the act of swapping, not from botany.

**Choice: The stoop.** It is the only one where the signature moment *is* the product's core action (a trade), it carries the neighborly, handmade personality without cuteness, and it gives honest, real content a home (reused containers, care tags, etiquette).
**Runner-up: The block map.** Clear for "near me", but it explains location rather than swapping, would need invented addresses and counts to feel real, and is the default composition for local apps.

## Concept, expressed

- **Composition:** the hero is split between a short sign-like headline and a stack of three stoop steps rising to the right, plants on each step. Below the steps, a windowsill ledge. Later sections step down the page like steps (left-aligned blocks with offsets), not centered bands.
- **Typography:** marker lettering for anything that would be hand-written in the real world (headline sign, plant tags, stoop rules). A highly legible sans for everything people must read carefully.
- **Color:** sidewalk chalk-grey ground, concrete steps, manila tags, plant greens, and a chalk-pink "sticker" reserved for actions.
- **Imagery:** inline SVG illustrations of six real swap plants in reused containers. No stock photos.
- **Content:** plant names, how each propagates, real etiquette, honest prototype labeling.
- **Behavior:** tags open, pots trade places.

## Palette (light, "afternoon stoop")

| Token | Value | Role and reason |
|---|---|---|
| `--ground` | #E8ECE3 | Page background: pale chalky sidewalk, cool so plants and tags pop. Avoids the cream-and-terracotta reflex. |
| `--surface` | #F7F8F3 | Form and dialog surfaces. |
| `--ink` | #18231B | Text, 13.5:1 on ground. Green-black, from leaf shadow. |
| `--ink-soft` | #45524A | Secondary text, 6.9:1. |
| `--leaf` / `--leaf-ink` | #3E9A4B / #256B31 | Plant illustration; leaf-ink for green text on light. |
| `--action` | #B92D57 | Chalk-pink "sticker" color, only for actions. White text 5.9:1. |
| `--tag` | #F2DFA7 | Manila tags and the rules sign. Ink on tag 12.3:1. |
| `--chalk` | #FFD23F | Chalk-yellow highlight for the "Swapped" stamp and focus halo accent. |
| `--step` / `--riser` | #B9C2B8 / #8C978D | Concrete steps. Decorative. |

Dark ("evening stoop"): ground #0F1A1F (blue-green night, not tinted black: it is the color of a street under a sodium lamp), surface #172630, ink #EEF2E8, ink-soft #B5C2BA, action #FF7FA3 with dark text #2A0A15 (7.7:1), tags stay manila as if lit by the streetlamp.

## Type

- **Permanent Marker** (Apache 2.0), one weight: headline, section titles, plant tags, rules sign. Reason: tags and stoop signs are literally written with a marker. Kept to short lines only.
- **Atkinson Hyperlegible Next** (OFL), 400 and 700: body, form, buttons. Reason: neighbors of every age and eyesight; distinct letterforms, friendly rather than corporate.
- Scale: 16 / 18 / 22 / 30 / 44 / clamp(44 to 84) px. Loaded as base64 WOFF2 inside the HTML with `font-display: swap`, so the page makes no network requests. Fallbacks: "Segoe Print", "Comic Sans MS" for marker (hand-written character survives), system-ui for body.

## Layout

One sentence: a sign on the left, a stoop full of tagged plants rising on the right, your windowsill below, and the rest of the page stepping down like the stairs.

```
+------------------------------------------------------------+
| Stoopling   How swaps work  Stoop rules  [theme] [Join]    |
+------------------------------------------------------------+
| SPARE A CUTTING,          |            [tag][tag]           |
| TAKE A CUTTING.           |      [pot][pot]_______          |
| para                      |  [pot][pot]______|              |
| [Join your street]        | [pot][pot]____|  (example)      |
|                           |  your windowsill: [p][p][p]     |
+------------------------------------------------------------+
| How a swap works   1 tag -- 2 tag -- 3 tag   (on twine)     |
| Your plants are already making extras  (list, 2 columns)   |
|        +-- STOOP RULES sign (manila, taped) --+            |
| Join your street   [postcode][email][Add me to my street]  |
| footer: prototype note                                      |
+------------------------------------------------------------+
```

At 360 px: sign, then action, then stoop with two plants per step, then windowsill. Steps recompose, they do not shrink.

## Ambition, signature moment, theme

- **Ambition: Showpiece**, inferred from "playful" and "consumer landing page" (the field was blank).
- **Signature moment: the stoop swap.** Comes from the real ritual of leaving plants on a front step. Response: tap a plant, its tag swings open; offer one of yours; the pots physically trade places between the stoop and your windowsill (FLIP animation along an arc), and a chalk "Swapped" stamp lands on the tag. A short orchestrated entrance sets the plants down on the steps one by one on first load (under a second, once). **Reduced motion:** no entrance, the trade becomes a crossfade in place, and the stamp appears without movement; the live region still announces "Swapped: you gave the pothos, you got the Pilea".
- **Theme:** light by default ("afternoon stoop"), dark offered ("evening stoop") because people browse plant content in the evening on phones (guess). Initial appearance follows the system `prefers-color-scheme`; a header toggle overrides it and the choice is saved in localStorage (wrapped in try/catch, page works without it).

## Default check ("would I make this for another product?")

- Marker headline: would not suit another product; it is the tag on the stoop. Kept, limited to short lines.
- Three numbered steps: a three-column reflex risk. Kept because swapping is a real sequence, but drawn as tags hanging on one piece of twine, not icon tiles. Changed from equal cards.
- Pink action color: checked against the reflex list (not purple gradient, not acid green on black). Comes from sidewalk chalk. Kept.
- Email sign-up block at the bottom: here it is the page's primary job, not an afterthought, and it is also in the hero. Kept with reason.
- Hover lift on cards: none. Plants respond on hover by a small leaf tilt only on the stoop (it is the thing to play with).
- Fade-up on scroll: not used. Only one orchestrated entrance, on the stoop.
- Eyebrow labels, gradient text, glow blobs, stats hero: none.

## Assumptions

- Product name, status (waitlist, opening street by street), audience and evening browsing habit are guesses.
- No backend: the waitlist saves to this browser only, which the page says plainly. A `?fail=1` query forces the network failure state for testing.
- Example listings and neighbor first names are representative and labeled as examples.
