# Plan: Stoopswap landing page

Brief (verbatim): "A playful consumer landing page for a neighborhood plant-swap app."

No one was available to confirm the brief, so I filled it myself. Every `(guess)` below is an assumption I acted on.

## 1. Brief, filled (mode: Create)

**Who**
- Neighbors who keep houseplants and have spare cuttings, pups or seedlings (guess). What they need first: is this for my street, and is it free?
- Beginners who want plants without buying them (guess). What they need first: what can I get, and do I have to know anything?
- Most arrive on a phone from a shared link, a flyer QR code or a group chat (guess). They are curious, not in a hurry.
- They expect a marketplace with prices and shipping. Overturn: no money, no shipping, it is your actual street and handoffs happen on the stoop.

**What**
- Product: Stoopswap (placeholder name, guess), an app for swapping plant cuttings with people on your own street.
- Surface: one marketing landing page. Single most important job: **check your ZIP and join the list for your street.**
- Product status (guess): early access, not yet live in any city. The page must not present it as available.
- Real content: none was supplied. I wrote the product copy (rules, FAQ, how a swap works) as the product's own voice. Plant listings in the street are clearly labeled as example listings. No user counts, ratings, testimonials or press logos.
- Flows: ZIP check (loading, invalid, not-open-yet, already on list), join form (email validation error, sending, success, remove me), example listing detail dialog, Offering or Wanted filter on the street, theme toggle.

**Why**
- Today people post spare cuttings in neighborhood groups, leave them on the curb with a "free" sign, or compost them. Swaps die in group-chat noise.
- Outcome: people join for their street, and streets open once enough neighbors join.
- Must not become: a plant shop (prices, carts), or a social network (feeds, followers).

**Feel**
- Friendly but not childish. Handmade but not messy. Neighborly but not twee. Bright but still readable.
- Unmistakable thing: the product is your street, so the page is a street.
- Ambition: blank in the brief. Inferred **Showpiece** from the brief's own words: "playful" asks for rich visual material, and "landing page" is a first-visit, persuade-on-arrival surface where an orchestrated entrance is justified.

**Acceptance criteria**
- A first-time visitor at 360 px can see what this is and reach the ZIP check within one screen.
- A visitor can open an example listing with keyboard alone, read it, and close it with Escape with focus returned to the window they opened.
- Invalid ZIP, invalid email, loading, success and already-joined states all render real UI.
- No network requests; fonts embedded. Fallback fonts still give a readable, intentional page.
- Contrast AA in both themes; reflow at 320 px; reduced motion keeps meaning.

**Design authority:** greenfield, no system. Policy: **Creative freedom**, expressed as CSS custom-property tokens.

**References:** none supplied. Borrowing: none. I did not browse any site.

## 2. Hierarchy and flows

1. Header: wordmark, three anchors (How it works, House rules, Questions), theme toggle. No header CTA: the ZIP check is right below and repeating it adds nothing.
2. Hero: headline, one sentence, ZIP check (dominant action).
3. The street (signature): a row of illustrated houses. Windows with plants are buttons; each opens an example listing. A toggle switches the windows between "Offering" (plants on the sill) and "Wanted" (handwritten signs taped inside).
4. How a swap works: a true sequence, so numbered: post it, someone asks, leave it on the stoop.
5. House rules: four short rules (no money, say if it has pests, label it, pick up in 48 hours).
6. Questions: native details/summary.
7. Footer: second ZIP check anchor link back to the hero form, plus status line ("Early access. Not live in any city yet.").

States per flow
- ZIP check: empty submit, invalid ZIP, checking (pot spinner after 150 ms delay), street not open yet (shows join form), already on list for that ZIP (from localStorage).
- Join: invalid email inline, sending, success ("You're on the list for 11215"), and "Take me off the list" undo.
- Listing dialog: open, preview of the ask message, close (button, Escape, backdrop).
- Prototype honesty: there is no backend. The form saves to this browser's localStorage and says so in the success message. It never pretends an email was sent.

## 3. Concept and divergence

Three candidate concepts that differ in organizing idea:

**A. The street is the page** (chosen). The product's whole point is proximity, so the page is drawn as one block of row houses. Windows are listings. Plants sit on sills; wanted signs are taped to the glass; numbers on the doors give "3 doors down" its meaning. Composition: a long horizontal band of facades. Type: chunky sign-painter display for the headline, handwriting for window tags. Color: painted house fronts. Behavior: windows light up and plants appear as you arrive; tapping a window opens what is on that sill. Not the obvious plant metaphor: it leads with the neighborhood, not leaves.

**B. Swap tags** (not chosen). Everything is a paper luggage tag tied to a pot, as at an in-person swap table: sections are tags, the listing flips to show the back. Good tactility, but it is about the object and loses the "your street" point, and tags quickly become cards in disguise.

**C. The cutting's journey** (runner-up). A scroll-driven story of one cutting: snipped, rooted in a jar (roots grow as you scroll), carried two doors down, potted. Strong motion moment and it explains the process well. It lost because it explains how propagation works, which plant people already know, and says nothing about who is near you. It is also the most "plant app" of the three and depends on scrolling for meaning, which is weaker with reduced motion.

Choice: A over C because the brief's distinctive word is "neighborhood": the street explains the product, holds the example listings, and works fully when still.

How the concept shows
- Composition: the hero sits on the street; the street band runs edge to edge; later sections are the "sidewalk" below.
- Typography: hand-painted shop-sign display for headings (Bagel Fat One), handwriting for notes in windows (Gochi Hand), a friendly readable sans for everything else (Figtree).
- Color: painted row-house fronts (mint, butter, pink, periwinkle) with ink-green text and actions.
- Imagery: CSS and inline SVG houses, windows, pots and plants drawn for this page. No stock.
- Content: listings say how far away ("2 doors down"), what is offered and what the neighbor wants in return.
- Behavior: windows are the interactive objects; the theme toggle turns the street to night with lit windows.

## 4. Visual language (Creative freedom)

Palette (light)
- `--sky` #E4F0F6: page background, daylight sky. A cool sky rather than a warm cream so it reads as outdoors.
- `--ink` #15322B: text and primary button fill. Deep leaf-ink, 13:1 on sky.
- `--ink-soft` #3D5A52: secondary text (AA on sky and house fronts).
- `--house-mint` #A8DCC4, `--house-butter` #F5D77A, `--house-pink` #F3B3C0, `--house-peri` #B5C1F2: house fronts only. Each house a different paint, as on a real row.
- `--leaf` #2E8A57 and `--leaf-dark` #1E6B41: plant drawings.
- `--sun` #FFD34E: focus ring halo and lit windows in the night theme.
- `--error` #A3271F with an icon and text, never color alone.

Palette (dark, night street)
- `--sky` #162447 navy night (a real color, not tinted black), text #F3F1E7, house fronts dimmed versions, windows glow `--sun`.

Type
- Bagel Fat One 400: h1 and section headings only, sign-painter weight. Scale: h1 clamp(2.6rem, 7vw, 5.2rem), h2 clamp(1.9rem, 4vw, 2.8rem).
- Gochi Hand 400: window notes, wanted signs and the house numbers. Not for paragraphs.
- Figtree variable 400 to 800: body 1.0625rem, labels and buttons 650 to 700.
- Loading: all three embedded as base64 woff2 (Latin subset, OFL, fetched from npm @fontsource) with font-display: swap. Fallback stacks: "Arial Black", Impact for display; "Comic Sans MS", "Segoe Print" for notes; system-ui for body.

Layout (1280)
```
[Stoopswap]              How it works  House rules  Questions   [moon]
Swap plants with the street you live on.
one-line pitch                          | Check your street
                                        | [ZIP     ] [Check my street]
[ Offering | Wanted ]   example listings on an example block
 _____  _____  _____  _____  _____  _____
| # 12| | # 14| | # 16| | # 18| | # 20| | # 22|   <- windows are buttons
|[w][w]| |[w]  | ...
|__[d]_| |_[d]_|
========== sidewalk ==========
How a swap works: 1 post  2 someone asks  3 leave it on the stoop
House rules (4)        Questions (details)
footer
```
At 360: hero stacks, ZIP form full width; houses wrap into a 2-column block (three rows), not shrunk.

Alignment: one 1120 px content column, left-aligned text; only the street band breaks out to full width, deliberately.

## 5. Ambition, signature, theme

- **Ambition: Showpiece** (inferred, see above).
- **Signature moment: the street wakes up.** On arrival, plants pop onto the sills house by house and the tags flutter in; in night theme the windows light up one by one. Then the street is interactive: switching Offering to Wanted swaps plants for handwritten signs with a quick flip, and opening a window grows the listing out of that window. Reduced motion: everything is present immediately; the Offering or Wanted switch and dialog crossfade with no movement. The entrance lasts under 2 seconds, so SC 2.2.2 does not apply.
- **Theme:** light (day street) and dark (night street) are both justified: night is part of the street concept, not a skin. Initial appearance follows `prefers-color-scheme`; the toggle overrides it and the choice is saved in localStorage (wrapped in try/catch). With nothing saved, system changes are followed live.

## 6. Default check

- Pastel house colors: would I use these for another product? Only for a street. Tied to "neighborhood".
- Ink-green primary: plants and leaf ink, the only action color. Kept.
- Bagel Fat One: chosen for a sign-painted shopfront; not a face I default to.
- Numbered steps: the swap really is a sequence. Kept with that reason.
- Rejected: three feature cards with icons, a stats hero, testimonials, a bottom email block (the join form lives once, in the hero).
- Changed: first draft had a sticky "Join" button in the header; removed because it duplicated the hero action with a second style.

Tell scan of the plan: no Floor issues planned. Reflex items with reasons: rounded pastel shapes (they are house fronts), handwriting font (window notes, in-world only), all sections left-aligned except the street. No eyebrows, no gradient text, no hover-lift on cards, no bounce easing (ease-out only).
