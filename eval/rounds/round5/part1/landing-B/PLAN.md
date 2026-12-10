# PLAN: Sprig, neighborhood plant-swap landing page

Mode: **Create**. Policy: **Creative freedom** (greenfield; the output folder held no project or design system). Run unattended, so I filled the brief myself and made the decisions; guesses are marked `(guess)`.

## Brief (filled from the one-line request)

**Who**
- Houseplant owners in a city neighborhood who end up with spare cuttings, pups and seedlings (guess). On a first visit they want to know three things: what gets swapped, who with, and what they have to do.
- Mostly on a phone, often arriving from a link a neighbor shared (guess). Little time pressure, curious, casual.
- Wrong expectation to correct: that this is a marketplace. It is swaps and gifts between people within walking distance. No selling.

**What**
- Product: "Sprig", an app for swapping plant cuttings with neighbors (name invented for the brief; guess).
- Surface: one marketing landing page. No app screens are in scope.
- **Single most important job:** a first-time visitor understands the swap and **puts their block on the list** (postcode + email).
- Real content: none was provided, so I wrote the copy. Shelf listings are **representative and labeled as sample**. No stats, ratings, testimonials or partner logos, because none exist.
- States: shelf selection (one jar active); form idle, field errors, sending, offline error, success, returning visitor (already on the list); reduced motion; 360 to 1280+ widths.

**Why**
- Today people post spare cuttings in general neighborhood groups, where they get lost between lost-cat posts, or the cuttings get composted.
- It must not become a shop (no prices) or a generic "community app" page with three icon cards.

**Feel**
- Playful but not childish; handmade but not messy; neighborly but not twee.
- Ambition: none stated. "Playful" is personality, not stakes, so **Balanced**: one signature moment people clearly notice, plus designed transitions for the main state changes.

**Acceptance criteria**
- At 360 and 1280, the headline, what Sprig is and the "Find swaps on my block" action are visible without scrolling.
- A visitor can pick any jar on the sample shelf by mouse, touch or keyboard and read who is offering it and what they want back.
- The form validates postcode and email inline, shows sending, then success; offline gives a recoverable error; nothing claims to have been sent to a server.
- No horizontal scroll at 320; text at 200% still works; focus visible everywhere; reduced motion keeps all meaning.

## Borrowing
No reference sites were supplied, so nothing was fetched or inspected. Principles I am working from (my own, not from a product):
- Let the product's real objects (a jar of water on a windowsill, a paper tag) carry the explanation instead of icons.
- Explain a process by showing the thing changing over time, not by listing features.
- Keep one action per section and make the final ask physically the same object as the thing it is about (a tag).

## Three directions
1. **The windowsill shelf** (objects and materials): the page is a sunny sill of propagation jars, each with a handwritten tag naming the cutting, who has it and what they want back. Picking a jar makes its roots grow and its tag swing round to show the details. **Chosen.**
2. **Root time-lapse** (process over time): scrolling grows one cutting from snip to rooted to repotted on a neighbor's stoop; the page is a single growth sequence. **Runner-up**: memorable, but it puts motion before understanding and is weak at showing *who* you swap with.
3. **The stoop map** (people and rituals): an illustrated street of front steps, each with a crate of cuttings, as a map of the block. Rejected: a map with fake neighbors suggests density and features we cannot back up, and it is heavy on phones.

Why 1: the shelf answers the three first-visit questions in one glance (what: cuttings in jars; who: names on tags; deal: "wants in return"), works at 360 by becoming a row of four jars, and its interaction is the real decision the app asks people to make: "which one do I want?"

## Concept
**"Every cutting comes with a tag."** The paper plant tag is the unit of the product: listing, label, rule, and even the sign-up form are tags. Composition: one sill in the hero, a shelf of steps, a big tag for the form. Type: a marker-like hand for anything written on a tag, a plain system sans for everything a reader must study. Color: window-light greens and water blues, with tag yellow reserved for things that are tags. Imagery: drawn jars, stems, leaves, roots. Behavior: roots grow when you choose.

## Palette (tokens)
| Token | Value | Role |
|---|---|---|
| `--paper` | #F3F8EE | page background, faint leaf-tinted daylight |
| `--ink` | #1B2A20 | text, outlines, focus ring |
| `--ink-soft` | #46574B | secondary text (about 7:1 on paper) |
| `--action` | #14603A | the one action color: primary buttons, links; white text on it about 7.5:1 |
| `--tag` | #FFD447 | only for tags (listings, labels, form tag) |
| `--sky` / `--sky-2` | #CFEAF0 / #EAF6F4 | window light behind the shelf |
| `--leaf`, `--leaf-2`, `--leaf-hi` | #2E8B47, #1F6B37, #9BCB4E | illustration only |
| `--water`, `--glass` | #BFE5EC, #7FBAC6 | jar water and glass edges |
| `--root` | #F4E9D2 w/ stroke #B38D57 | roots |
| `--pot` | #EE8AA2 | painted-pot accent, illustration only |

Why: it is the light of a windowsill with plants on it. Yellow means "tag" everywhere; green means "do this". Not the cream + terracotta default; not a gradient.

## Type
- **Shantell Sans** (OFL, variable 400 to 800), embedded as one latin-subset woff2 (about 79 KB, about 106 KB as base64): headings, tag text, wordmark. It reads like marker on a plant tag, which is the concept; a default sans loses that.
- Fallbacks with metric overrides: Comic Sans MS at size-adjust 106% (keeps the hand-lettered quality on Windows and macOS), then Arial or Helvetica at 110%. Values were measured in Chromium against Shantell's widths.
- Body: system UI stack (Segoe UI, SF, Roboto), 17px / 1.55. Free to load, legible, and the plainness lets the hand-lettered type stay special.
- Scale: 17 body, 20 lead, 26 h3, clamp(32 to 48) h2, clamp(40 to 76) h1. Display tracking slightly tight.

## Layout
Concept: a hero windowsill, then three strata that move down the plant's life: jar → rules → tag.

```
1280
[Sprig]                      How a swap goes   House rules   [Join]
+-----------------------------+-------------------------------------+
| H1 Your pothos has babies.  |  window light  ~~~ rooftops ~~~      |
|    Your neighbor wants one. |   [jar] [jar] [jar] [jar]  <- tags   |
| lead                        |  ======= sill =======                |
| [Find swaps on my block]    |  [ big yellow tag: selected listing ]|
+-----------------------------+-------------------------------------+
How a swap goes   1 snip ---roots--- 2 match ---roots--- 3 stoop
House rules       (heading left, tag-bullet list right, asymmetric)
Join              [ one large yellow tag holding the form ]
footer

360: wordmark+Join / H1 / lead / CTA / sill with 4 jars / tag detail / steps stacked / rules / form tag
```
Alignment: one 1160px content column, left edges shared; the shelf is the deliberate bleed into the window frame.

## Signature moment
**Picking a cutting.** Tapping a jar grows its roots down through the water (stroke draw, 700ms ease-out) and swings its tag, while the large tag below crossfades to that listing: what it is, who has it, how rooted it is, what they want back. Comes from the real ritual of checking a cutting's roots before you give it away. Reduced motion: roots and tag change instantly; text still updates and is announced.

## Theme
Light only. The page is a daylight windowsill, and a dark version would need a second full set of illustration colors with no brief reason. `color-scheme: light` is declared so form controls match. Recorded as a suggestion in the hand-off.

## Default check ("would I do this for any product?")
- Three-step "how it works" row: a real sequence (snip, match, meet), so numbers are justified; changed the icon tiles to one continuous root line with the cutting drawn at each stage.
- Email sign-up at the bottom: here it *is* the primary job (opening block by block), so it stays, but it lives in the hero CTA too and is shaped as a tag, not a generic band.
- Rounded cards everywhere: avoided; only tags have shape, and they have a reason (string hole, rotation).
- Handwritten font: justified by the concept (tags are hand-written); restricted to display and tags.
- Arrows on buttons, eyebrow labels, middle-dot meta, emoji: not used.
