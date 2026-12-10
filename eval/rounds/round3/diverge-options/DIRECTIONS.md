# Swapling: three directions

Brief: "A playful consumer landing page for a neighborhood plant-swap app. Show me three directions before building; then build the one you recommend."

Nobody was available to review these before building, so I picked the recommended one and built it. The other two are written up so you can still choose differently.

Working assumptions (all guesses, listed again in PLAN.md): the app is called **Swapling**, it is not launched everywhere yet, it is US-first (ZIP codes), and swaps are card-for-card or free, never paid. Every plant, person and street on the page is sample data and is labeled that way.

The three directions differ in their organizing idea, not just in color or type.

---

## A. The Stoop Box

**Idea:** the page is the cardboard box of free cuttings people leave on their front step, with handwritten tags.

- **Composition:** one long front step, read from top to bottom. Jars, pots and tagged cuttings sit along a shelf line, and every section is "something left out for you."
- **Type:** a handwriting face for the tags, set against a plain sans for the instructions.
- **Color:** kraft paper, brick and window-box greens.
- **Signature moment:** you pull a tag off a cutting, it flips over and shows who left it and what they would like back.
- **Strength:** instantly familiar and very warm. It shows the real-world behavior the app formalizes.
- **Risk:** this is the first metaphor anyone would reach for. Kraft and brick drift toward the warm cream and terracotta default, and handwriting faces hurt legibility at body sizes. It sells the vibe better than the app.

## B. One Cutting, Five Windowsills

**Idea:** follow a single pothos cutting as it passes from hand to hand down one block. The page is the story of that cutting's journey.

- **Composition:** a scroll-driven street drawn in elevation. Windows open as you scroll, the cutting moves from sill to sill, and each window holds one stage (list it, get a request, meet, it roots, it gets cut again).
- **Type:** a warm book serif for the story, with small captions for each neighbor.
- **Color:** dusk street tones, with the cutting as the only saturated green.
- **Signature moment:** the cutting travels along the street as you scroll and grows a new leaf at every stop.
- **Strength:** best at the "why": one plant becomes the whole neighborhood's plant. It is emotionally strong and memorable.
- **Risk:** it is heavy to build and heavy to use on phones, the main action is buried under the story, and scroll-driven narrative fights reduced motion. It explains the feeling more than how swapping works.

## C. Swap Cards (recommended)

**Idea:** every plant on Swapling is a trading card. You swap plants the way kids swap cards across a playground table: "got it, got it, need it."

- **Composition:** a trade table in the hero with your card on one side and a neighbor's card on the other. Below it, a nine-pocket binder page holds this week's cards on a sample street, then the steps, then a ZIP check.
- **Type:** a chunky, slanted retro display face (Shrikhand) for card names and headlines, like old card-game logos, with a friendly readable sans (Figtree) for everything else.
- **Color:** bright card stock with thick ink outlines and hard offset shadows, as if printed. Each card's art window is colored by the light the plant needs (sun, bright indirect, shade). The color always carries a meaning, and a word label always appears next to it.
- **Signature moment:** pick one of your three cards and press "Swap these". The two cards arc across the table and change places, a "Swapped" stamp lands, and a pickup slip appears. If you offered the plant the neighbor asked for, the table says so before you swap.
- **Strength:** the metaphor *is* the product. A card's stats (light, water, fuss, pet-safe, what the owner wants) are exactly what you need to decide on a swap. That makes it playful and informative at once, and it shows how the app works instead of only how it feels.
- **Risk:** "collectible" could suggest rarity and resale, which goes against the swap spirit. I handle this with a house rule ("Swaps and gifts only. No selling.") and a "Free" filter. Cards are the core object, so the page outside the hero and binder avoids card boxes.

---

## Recommendation: C, Swap Cards

The brief asks for *playful* and *consumer*, and it is a landing page, so the page has to persuade a stranger in seconds. Swap Cards is the only direction where the playful idea and the explanation are the same thing. The card format teaches the app's data model (what a listing contains), and the hero demo shows the core action (offer one, get one) without a word of instruction. It also works on a phone as a single column of cards and degrades cleanly under reduced motion: the cards change places instantly and the stamp still appears.

**Runner-up: B, One Cutting, Five Windowsills.** It has the strongest emotional story, but it buries the main action, costs the most on mobile, and leans heavily on scroll motion. Its best idea, that one plant spreads through a block, survives in C as the step copy and in the "Wants" line on each card.

A was set aside because it is the obvious metaphor, its palette slides toward a known default look, and it sells the mood more than the mechanism.
