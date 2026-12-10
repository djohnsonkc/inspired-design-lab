# plant-swap-v2 plan

Skill: inspired-design @ f196f553f03d66fae9e239b94a58239e0219ee4b
Brief (verbatim): "A playful consumer landing page for a neighborhood plant-swap app."
Ambition: Balanced (no Ambition field; skill default).

## Brief, filled (guesses marked)
- Who: people with houseplants that keep growing, mostly on phones, arriving from a flyer or a neighbor's link (guess). First question: what is this and is it near me?
- Product name (guess): Windowsill. Not launched everywhere; opens one neighborhood at a time (guess).
- Single job: leave an email and postcode to hear when Windowsill opens nearby.
- Real content: how propagation works for common houseplants (general, widely agreed guidance, given as typical ranges), swap etiquette, FAQ. Sample neighbors and plants are labeled as illustrations. No user counts, ratings, testimonials or press logos.
- States: form idle, invalid email, missing postcode, saving, saved (prototype: stored in this browser only, and it says so), already on the list; swap demo before and after; reduced motion; 360 and 1280.
- Must not become: a generic green startup page with stats and testimonials.
- Mode: Create. Policy: Creative freedom.

## Palette (a sunny windowsill)
| Role | Color | Why |
|---|---|---|
| Leaf ink | #163A2B | Text and primary button; deep plant green reads as ink |
| Sill light | #FFE27A | Hero and highlight; the sun on a windowsill |
| Glass | #DDF1EC / #9ED8CF | Jars and water |
| Polka pink | #D2336A | Accents from the polka-dot plant: tags, the swap path, focus on dark |
| Paper | #FFFDF7 | Content sections, near white |
| Leaf greens | #3E8E4E, #7DB86A | Illustration only |
Playful through color blocks and illustration, not gradients.

## Type
- Segoe UI Variable Display at 800 to 900 weight, tight tracking, for big friendly headlines (fallback: system-ui heavy). Body in Segoe UI Variable Text 18px.
- Segoe Print only on masking-tape labels on jars and step numbers, because swappers label cuttings with tape and marker.

## Layout
Concept: the page is a windowsill. The hero pairs the pitch and sign-up with an illustrated pair of sills ("Your sill" and "Two doors down") that you can swap. Then a short three-step sequence, a filterable "what swaps well" guide on a deep green band, swap etiquette, FAQ.
```
[Windowsill]                         How it works  What swaps well  FAQ
| Your pothos won't stop.       |   ___jar___        ___jar___      |
| Your neighbor wants a piece.  |   Your sill   ~~>  Two doors down |
| [email] [postcode] [Notify me]|        [Swap them] [Another pair] |
 1 Snip   2 Post   3 Hand off   (tape-number steps, a real sequence)
 What swaps well: [All][Roots in water][Roots in soil][Pups]  list
 Swap etiquette | FAQ (details)
```
At 360 the sills sit under the form; the sequence stacks; the guide filters scroll horizontally inside their own row.

## Signature moment
The swap. Press "Swap them" and the two jars trade sills along an arc (one high, one low so they pass), labels update to "New to you". "Another pair" brings different cuttings. It is the app's whole idea in one gesture. Reduced motion: the jars crossfade in place. Plus designed transitions for the guide filter and form states.

## Tell check
- No hero stats, no testimonials, no three icon tiles; steps are numbered because they are a sequence.
- Handwritten tape font is limited to labels and step numbers, from the subject.
- Sign-up appears once (hero), plus one footer link back to it, not a repeated block.
- Different-product test: two sills and a jar swap only make sense for a swap app.
