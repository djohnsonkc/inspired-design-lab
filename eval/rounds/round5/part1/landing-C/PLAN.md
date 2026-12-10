# PLAN: Swapling landing page

Skill: inspired-design. Run unattended, so the brief below is filled from a one-line request; guesses are marked `(guess)` and nothing was confirmed with the person.

## 1. Brief (filled from "A playful consumer landing page for a neighborhood plant-swap app.")

**Who**
- Houseplant owners in dense neighborhoods with a plant that keeps outgrowing its pot (guess). First need: "what is this, and is it for people near me?"
- Curious beginners who want more plants without buying them (guess). First need: "what could I even swap?"
- Mostly phone, casual browsing, no time pressure (guess).
- Wrong expectation to overturn: that it is a marketplace. It is swaps between neighbors, no money (guess).

**What**
- Product: "Swapling" (invented working name, guess), an app for trading cuttings and pups with people within walking distance.
- Surface: one marketing landing page. No app screens.
- Single most important job: **ask for an invite for your neighborhood** (pre-launch waitlist, guess).
- Real content: practical propagation guidance (how to take a cutting, rough rooting times), swap etiquette, FAQ. Any neighbor names or listings are labeled as sample.
- States: invite form empty / invalid / pending / success / already-on-list; demo swap idle / swapping / done; reduced motion; 360 to 1280 widths.

**Why**: people overgrow plants and give cuttings away ad hoc (group chats, stoop boxes); this makes it local and two-way.
**Must not become**: a shop, a social feed, or a generic SaaS page with stats and testimonials.

**Feel**: playful but not childish; hand-made but not twee; neighborly but not cutesy-small-town; useful but not a manual.
Ambition: **Balanced** (inferred: "playful" is personality, not stakes; no launch/showcase words).

**Acceptance criteria**
- A first-time visitor at 360px sees what the app does and the invite action without scrolling past one screen height.
- A visitor can run the demo swap by keyboard and understands that a cutting goes one way and another comes back.
- The invite form validates inline, shows pending and success, and says honestly that this preview stores details in the browser only.
- No horizontal scroll at 320px; text at 200% does not break; reduced motion keeps meaning.

## 2. Design authority
Greenfield, no project system in the output folder. Policy: **Creative freedom**, expressed as CSS custom-property tokens.

## 3. References
None given. Borrowing: nothing external. Principles drawn only from the subject: cuttings rooting in jars on a windowsill, kraft paper tags tied with twine, hand-written plant names.

## 4. Plan

**Hierarchy**: headline (what) > invite button (do) > demo swap (feel it) > how it works > what swaps well > etiquette > FAQ > invite form (repeat target of the hero button).

**Divergence**
1. *Objects and materials* - "Jar and tag": every cutting sits in a water jar with a kraft tag on twine; the page is a windowsill shelf. Signature: two jars trade places and the tags swing.
2. *Process over time* - "Rooting calendar": scrolling grows roots from a node, sections are Day 0 / Week 2 / Week 4.
3. *People and place (not the obvious plant metaphor)* - "The block": an illustrated street strip of stoops and windows, swaps drawn as paths between doors.
- **Chosen: 1.** It shows the actual exchange (one cutting goes, one comes back), which is the idea a visitor must grasp; the swap itself is the demo. Runner-up: 3, strong on "neighborhood" but needs a map-like illustration that reads poorly at 360px and risks looking like a delivery app. 2 is about propagation, not swapping.

**Concept**: "A windowsill of jars with tags." Composition: a shelf line runs under the hero demo; steps hang from a twine line. Typography: chunky rounded display for headlines, marker hand only on tags (where hand-writing is real), a hyper-legible sans for reading. Color: leaf greens, kraft tag, one pink taken from variegated leaves for the "swap" action moment. Content: real propagation tips. Behavior: the swap.

**Palette** (tokens)
- `--paper #f1f6ec` page, a pale leaf tint (not warm cream: avoids the cream/serif/terracotta reflex; reads as daylight through leaves).
- `--ink #15301d` text, deep leaf.
- `--leaf #1d6a33` primary action and links (white text 6.5:1+).
- `--sprout #c7e86a` highlight fills behind ink text (new growth).
- `--kraft #dcbf8f` / `--kraft-ink #4a3418` tags (real tag material).
- `--pink #b8326a` swap accent, from pink-variegated leaves; used only for the swap arc/motion and the demo "swapped" state.
- `--water #d7ece6` jar water. `--line #8aa68f` rules and inputs boundary (3:1 checked on paper).

**Type**
- Lilita One 400: display headings. Rounded, heavy, friendly, compact enough for big words at 360px. Fallback: Arial Black / Impact with size-adjust calibrated by measurement.
- Atkinson Hyperlegible 400/700: body and UI. Readable for beginners, distinct letterforms, not the usual default sans.
- Gochi Hand 400: only on tags and plant labels, as if written in marker.
- Embedded base64 woff2 latin subsets, about 65 KB total (4 files), `font-display: swap`; fallbacks metric-adjusted.
- Scale: 16/18 body, 22 tag, 28 h3, clamp(36-56) h2, clamp(44-88) h1.

**Layout**
```
[Swapling]                    How it works  What swaps  FAQ  [Ask for an invite]
------------------------------------------------------------------------------
Trade cuttings with           |   I have: (Pothos)(Spider)(Tradescantia)(Monstera)
the people on your street.    |    _jar_  ~~pink arc~~  _jar_
sub                           |   [tag]                [tag]
[Ask for an invite] See a swap|   ==========shelf=========== [Swap cuttings]
------------------------------------------------------------------------------
How a swap works:  ~~~~twine~~~~ tag1 ~~ tag2 ~~ tag3 (hanging at varied drops)
What swaps well:   table (plant | how to take it | roots in | fuss)
Swap manners: 2-col list beside a big pull line  | FAQ (details)
Invite form on a sprout panel
footer
```
Left-aligned hero text against the demo on the right (asymmetric: the demo is the counterweight). At 360 the demo stacks under the CTA; the table reshapes into stacked rows; the twine goes vertical.

**Ambition**: Balanced. **Signature moment**: the jar swap. Pick what you have; press "Swap cuttings"; your jar and a sample neighbor's jar arc past each other along a pink path, the tags swing on their strings and settle, roots grow in the new water, and a live region says "Your pothos is off to Ines two doors down; her pilea pup is coming to you." Reduced motion: the jars crossfade in place, roots appear at full length, same text announcement.

**Theme**: light only. Reason: a daylight windowsill subject and a one-page marketing surface; a dark theme would double the illustration and contrast work for little user value. `color-scheme: light` declared so form controls stay consistent.

**Default check** ("would I choose this for another product?")
- Three-step "how it works" is a real sequence (post, match, meet), so numbering is earned; rendered as tags on twine, not icon tiles.
- Waitlist block at the bottom: it is the page's single job, not a reflex; the hero button anchors to it.
- Swinging tag easing is overshoot; reason: tags on string physically swing. Used only on that element.
- Headline accent: none (no single highlighted word).
- No stats, testimonials or logos (product is pre-launch and nothing is known).

Tells scanned: no gradient, no cream+serif, no glass, no card grid, no eyebrows, no arrows on buttons, no emoji, no middle-dot meta, no hover-lift, no `transition: all`.
