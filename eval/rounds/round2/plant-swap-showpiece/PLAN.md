# plant-swap-showpiece plan

Skill: inspired-design @ f196f553f03d66fae9e239b94a58239e0219ee4b
Brief (verbatim plus ambition): "A playful consumer landing page for a neighborhood plant-swap app." Ambition: Showpiece.

## Brief, filled (guesses marked)
- Who: houseplant owners with more cuttings than space, phone-first, arriving from a neighbor's link or a flyer (guess).
- Product name (guess): Offshoot. Opening neighborhood by neighborhood (guess).
- Single job: join the list for your neighborhood (email and postcode).
- Real content: what actually happens to a cutting in a jar (snip below a node, roots in a couple of weeks, new growth after), which plants share easily, swap manners, FAQ. Typical ranges only; no counts, ratings, testimonials or logos. Prototype sign-up says it saves in this browser only.
- States: entrance first load, scroll sequence at every point, reduced motion, form errors, saving, saved, returning visitor, 360 and 1280.
- Must not become: spectacle for its own sake, or a page where the motion hides the sign-up.
- Mode: Create. Policy: Creative freedom.

## Palette (sage paper, greenhouse night, glowing water)
| Role | Color | Why |
|---|---|---|
| Sage paper | #EEF2E4 | Hero and light sections; leaf-tinted, not cream |
| Greenhouse | #123826 | The sequence band; deep green so the jar's water and roots read as light |
| Ink | #10291D | Text on light |
| Water | #8EE3D3 | Water in the jar, the brightest thing in the sequence |
| Root | #F4EDD3 | Roots and the day counter on dark |
| Polka pink | #FF7AA2 on dark, #C42A5F on light | Accents: new leaf veins, focus, the "next door" handoff |
| Leaf | #3F9A52, #86C46F | Illustration |
Richer than a single accent: the sequence is about color relationships (dark green, glowing aqua, warm root white).

## Type
- Segoe UI Variable Display 900 at very large sizes for "Grow some. Give some." and the day counter (fallback: system-ui heavy). The counter is the expressive type: a huge numeral that ticks with scroll.
- Segoe UI Variable Text for body, 18px.
- No handwritten face this time: the illustration carries the playfulness.

## Layout
Concept: the page is a cutting's life, told in one long scroll. Hero with a vine that grows across the headline, then a pinned sequence where one jar goes from snip to roots to new leaf to a neighbor's door, then the practical part (what swaps well, manners, questions).
```
HERO (sage)     GROW SOME.  ~~vine draws across~~
                GIVE SOME.   [email][postcode][Put me on the list]
SEQUENCE (dark, pinned stage, 4 chapters scroll past)
  | DAY 14            |   Day 1  Snip below a node...
  |   [ big jar ]     |   Day 8  First roots...
  |   roots grow      |   Day 15 A new leaf...
  |                   |   Day 22 Next door.
WHAT SWAPS WELL (sage) grouped by method, three uneven lists
MANNERS + QUESTIONS, footer
```
At 360 the stage pins to the top 55% of the screen and chapters scroll beneath it.

## Signature moment (the centerpiece)
Twenty-two days on a windowsill, scroll-driven. Scrolling the sequence scrubs a real propagation timeline: the day counter climbs from 1 to 22, roots draw down into the water, a new heart-shaped leaf unfurls at the tip, then the jar slides out to a neighbor's door with the line "Day 22: next door." Supported by one orchestrated entrance: on first load the pothos vine draws across the hero and its leaves open in sequence (about 1.6s, once). Reduced motion: no entrance; the vine is simply there. The sequence still follows scroll position but changes state in steps per chapter, without interpolated motion, and every chapter's text carries the same information.

## Tell check
- Not dark mode with neon glows: the dark band is one section with flat colors, no blur, no glow.
- Not fade-up on every section: one entrance, one scroll sequence, nothing else moves on scroll.
- No stats or testimonials; numbers on the page are days in a cutting's life.
- Different-product test: the timeline only makes sense for cuttings.
